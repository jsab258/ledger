// The whole man: clothes, hands, boots, head, crate, on the quay. One set of clothes a movement; only one movement is worn at a time.
import * as THREE from './three.module.min.js'; import { readBox } from './lib.js'; import { Garment, open } from './cloth.js'; import { Stage } from './stage.js'; import { picture } from './pics.js'; import * as G from './glsl.js'; import { Place, Seat } from './place.js'; import { Limbs } from './limbs.js'; import { Head } from './head.js';
const u = v => ({ value: v });
export const LOOK = { 'low-sun': { exposure: 2.15, contrast: 1.07, saturation: 1., white: [.85, 1, 1.29], grain: .008 }, 'grey-shade': { exposure: 2.2, contrast: 1.13, saturation: .84, white: [1.02, 1, .96], grain: .009 }, 'street-lamp': { exposure: 5.6, contrast: 1.05, saturation: 1., fill: 2.2, grain: .013 } };
// where on the quay he does it (metres, and a turn in degrees); under the lamp he stands so that it falls on his back
export const SHIFT = { walk: [-.08, -.10], stand: [-.28, .05], reach: [.27, -.05], sit: [-.17, .13], 'street-lamp walk': [-.95, .55], 'street-lamp stand': [-.10, .22, 241.7], 'street-lamp reach': [-.23, .70, 247] };
export const CLOTHES = { jacket: { tiles: ['wool.png', 'yoke.png'], size: [.08, .07], fuzz: .16, nap: .8, grain: .5, fold: .8 }, trousers: { tiles: ['drill.png', 'yoke.png'], size: [.07, .07], fuzz: .05, nap: .7, grain: .5, fold: .5 } };
export class Docker {
  constructor(r, o = {}) { this.r = r; this.o = o; this.st = new Stage(r, { shadow: o.shadow || 2048 }); this.sets = {}; this.pics = {}; this.now = null; this.shift = o.shift || SHIFT; }
  pic(n, rep) { return this.pics[n] ||= picture(this.r, n, rep); }
  async start(tick) { const { r, st } = this; this.place = new Place(r, st); this.limbs = await Limbs.make(r, st, await readBox('limbs.bin', tick)); this.seat = await Seat.make(r, st, this.place); return this; }
  async wearHead(o = {}) { this.head = await Head.make(this.r, this.st, this.limbs.bones, { eyes: this.limbs.eyes, ...o }); return this; }
  async wear(clip, only = ['jacket', 'trousers'], tick) {
    if (!this.sets[clip]) this.sets[clip] = (async () => { const out = []; for (const w of only) { const g = new Garment(this.r, await open(await readBox(`${w}-${clip}.bin`, tick))), C = CLOTHES[w]; g.what = w; g.K = u(new THREE.Vector4(g.m.side, C.fuzz, 1, C.fold || 0)); g.W = u(new THREE.Vector4(C.size[0], C.size[1], C.nap, C.grain)); const at = this.st.scene.children.length, ac = this.st.cast.children.length; this.st.add(g, G.CLOTH_F, { uK: g.K, uW: g.W, tSheetC: u(await this.pic(w + '-c.png')), tSheetS: u(await this.pic(w + '-s.png')), tA: u(await this.pic(C.tiles[0], true)), tB: u(await this.pic(C.tiles[1], true)) }); g.meshes = [this.st.scene.children[at], this.st.cast.children[ac]]; g.meshes.forEach(m => m.visible = false); out.push(g); } return out; })();
    return this.sets[clip];
  }
  async light(name, look) { this.lit = name; await this.place.set(name, { ...LOOK[name], ...(look || {}) }); }
  // t: seconds in the movement ; life: seconds of the head's own clock
  async pose(clip, t, life = t) {
    const set = await this.wear(clip, this.o.only); if (this.now !== set) { for (const g of this.now || []) g.meshes.forEach(m => m.visible = false); for (const g of set) g.meshes.forEach(m => m.visible = true); this.now = set; } this.st.parts = [...set]; return this.move(clip, t, life);
  }
  move(clip, t, life = t) {
    const { st } = this, set = this.now, c = set[0].clips[clip], f = ((t * 30) % c.n + c.n) % c.n, a = Math.floor(f), b = (a + 1) % c.n, s = f - a; let h0 = c.go[a * 3], h1 = c.go[b * 3]; h1 += 2 * Math.PI * Math.round((h0 - h1) / 2 / Math.PI); const d = this.shift[this.lit + ' ' + clip] || this.shift[clip] || [0, 0]; const q0 = (d[2] || 0) * Math.PI / 180, cq = Math.cos(q0), sq = Math.sin(q0), px = c.go[a * 3 + 1] * (1 - s) + c.go[b * 3 + 1] * s, pz = c.go[a * 3 + 2] * (1 - s) + c.go[b * 3 + 2] * s; const pl = this.at = { h: h0 + (h1 - h0) * s + q0, x: px * cq + pz * sq + d[0], z: -px * sq + pz * cq + d[1] };
    for (const p of set) p.pose([{ clip, t, w: 1 }], pl); const B = set[0].B; const hm = c.hem; this.limbs.follow(B, hm && [0, 1].map(i => hm[a * 2 + i] * (1 - s) + hm[b * 2 + i] * s)); this.head?.pose(B, life); const q = clip === 'sit' ? { ...this.limbs.seat, x: this.limbs.seat.x + d[0], z: this.limbs.seat.z + d[1] } : null; this.seat.put(q); this.place.shade(B, this.limbs.balls, q); st.centre.set(pl.x, .92, pl.z); st.aim(); st.turn(pl.h); st.shade(); return pl;
  }
  get triangles() { return (this.now || []).reduce((s, g) => s + g.triangles, 0) + this.limbs.triangles + (this.head?.m.meta.jumperTriangles || 0); }
  camera(o, w, h) { const { yaw = 180, pitch = 4, dist = 2.4, fov = 30, look = 1.15, side = 0 } = o, pl = o.pin || this.at, y = yaw * Math.PI / 180 + (o.free ? 0 : pl.h), q = pitch * Math.PI / 180, cam = new THREE.PerspectiveCamera(fov, w / h, .05, 60), lx = pl.x + side * Math.cos(y), lz = pl.z - side * Math.sin(y); cam.position.set(lx + dist * Math.sin(y) * Math.cos(q), look + dist * Math.sin(q), lz + dist * Math.cos(y) * Math.cos(q)); cam.lookAt(lx, look, lz); if (o.tilt) cam.rotateZ(o.tilt * Math.PI / 180); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); // like any camera left to itself: more light when it looks against the sun, and when dark cloth fills the picture
    const k = this.st.L.key, D = this.st.U.uKeyD.value, F = new THREE.Vector3(lx, look, lz).sub(cam.position).normalize(), ease = x => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); }; const near = 1 - ease((dist - 1) / 1.5), sun = k && k.kind !== 'lamp' ? F.dot(D) : null; this.st.ev = (o.ev || 1) * (sun === null ? 1 + .85 * near : 1 + (.5 + 1.1 * near) * ease(-sun) + (.25 * near) * (1 - Math.abs(sun)) - .10 * ease(sun));
    this.place.U.uFocus.value.set(dist, fov * Math.PI / 180 / h, o.lens ?? .030, 0); return cam; }
}

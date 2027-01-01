// show.js - draws one try: the yard, the people, the guns, smoke and light, and where the camera stands.
import * as THREE from 'three';
import { N } from '../sim/num.js';
import { D2R, clamp, mix, smooth, ease } from '../sim/util.js';
import { plainYard } from './plain.js';
import { dressYard } from './dress.js';
import { GunMesh } from './gunmesh.js';
import { Man } from './clothes.js';
import { Fx } from './fx.js';
import { PropMesh } from './propmesh.js';
import { bagMesh } from './bag.js';
import { Motor, Doors } from './motors.js';
import { hung } from './dress.js';
import { VOICE } from '../sim/lines.js';
import { J } from '../../src/body.js';

export class Show {
  constructor(canvas, o = {}) {
    this.o = o; const R = this.R = new THREE.WebGLRenderer({ canvas, antialias: o.aa !== false, preserveDrawingBuffer: !!o.keep, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.2; this.cam = new THREE.PerspectiveCamera(56, 16 / 9, 0.05, 220); this.figs = new Map(); this.film = null; this.shake = { p: 0, v: 0, r: 0, rv: 0, q: 0, qv: 0 };
  }
  size(w, h, ratio = 1) { this.R.setPixelRatio(ratio); this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  begin(game) {
    this.game = game; if (!this.sc) this.build(game.map); for (const f of this.figs.values()) { this.sc.remove(f.man.root); if (f.bag) this.sc.remove(f.bag); if (f.round) this.sc.remove(f.round); for (const k in f.guns) this.sc.remove(f.guns[k].root); } this.figs.clear(); for (const p of this.pm || []) this.sc.remove(p.root); for (const m of this.im?.values() || []) this.sc.remove(m.root); this.im = new Map(); this.pm = game.props.map(p => { const m = new PropMesh(p); this.sc.add(m.root); return m; }); this.t = 0; this.fx.clear(); this.yard?.begin(); for (const m of Object.values(this.pool)) m.root.visible = false; this.hold = null;
  }
  build(map) {
    const sc = this.sc = new THREE.Scene(); if (this.o.plain) { sc.background = new THREE.Color(0x5b6884); sc.fog = new THREE.FogExp2(0x5b6884, 0.008); sc.add(new THREE.HemisphereLight(0xb9c8e8, 0x5a5044, 2.0)); const sun = new THREE.DirectionalLight(0xffb27a, 2.2); sun.position.set(-30, 16, -14); sun.target.position.set(18, 0, 13); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 26, bottom: -26, near: 1, far: 90 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sc.add(sun, sun.target); sc.add(this.plain = plainYard(map)); } else this.yard = dressYard(sc, map, this.R, this.o); this.fx = new Fx(sc); this.fx.soft = this.soft ? 0.35 : 1; this.doors = new Doors(map); sc.add(this.doors.root); this.pool = {};
  }
  fig(who) { let f = this.figs.get(who); if (!f) { f = { man: new Man(who.look || who.body.kind, who.body.b, this.o.cheap || /^(m1|w1)$/.test(VOICE[who.kind] || '') ? 0.02 : 0.0135), guns: {} }; this.sc.add(f.man.root); this.figs.set(who, f); } return f; }
  people(dt) {
    const g = this.game; for (const w of [g.frank, ...g.men]) { const f = this.fig(w); if (w.gone) { f.man.root.visible = false; if (f.bag) f.bag.visible = false; for (const k in f.guns) f.guns[k].root.visible = false; continue; } f.man.root.visible = true; f.man.show(w.body, w); if (w.bag || f.bag) { if (!f.bag) { f.bag = bagMesh(); this.sc.add(f.bag); } f.bag.visible = !!w.bag; if (w.bag) { const P = w.body.P, h = 3 * J.handL; f.bag.position.set(P[h] - 0.0, P[h + 1] - 0.03, P[h + 2]); f.bag.rotation.set(0, w.yaw, 0.04 * Math.sin(w.t * 3)); } } for (const k of ['revolver', 'sawnoff']) { const has = w.gun === k; if (!has && !f.guns[k]) continue; const m = f.guns[k] ||= (() => { const m = new GunMesh(k); this.sc.add(m.root); return m; })(); m.root.visible = has; if (has) m.set(w.body.gun, w.guns?.[k], dt, w.t - (w.fired ?? -9), w.trig != null ? 1 - clamp(w.trig / N[k].hammer, 0, 1) : 0); } if (w.G || f.round) this.pinch(w); }
  }
  /** the round between his fingers while he loads */
  pinch(w) {
    const f = this.figs.get(w), b = w.body, on = b.pinch && w.gun && w.G?.busy, big = w.gun === 'sawnoff'; let m = f?.round; if (!on) { if (m) m.visible = false; return; } if (!m) { m = f.round = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 10), new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.7 })); this.sc.add(m); } m.visible = true; m.material.color.set(big ? 0x9a3426 : 0xc79a48); const h = big ? 0.021 : 0.0115; m.scale.set(h, big ? 0.065 : 0.036, h); const Q = b.Q, i = 4 * J.handL, q = (this.q0 ||= new THREE.Quaternion()).set(Q[i], Q[i + 1], Q[i + 2], Q[i + 3]), P = b.P, k = 3 * J.handL, v = (this.v0 ||= new THREE.Vector3()).set(-0.012, -0.118, 0.045).applyQuaternion(q); m.position.set(P[k] + v.x, P[k + 1] + v.y, P[k + 2] + v.z); m.quaternion.copy(q).multiply(this.q1 ||= new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0, 0.5)));
  }
  /** guns that lie about */
  lying() { const L = this.im ||= new Map(), I = this.game.items; for (const [i, m] of L) if (!I.includes(i)) { this.sc.remove(m.root); L.delete(i); } for (const i of I) { let m = L.get(i); if (i.kind === 'bag') { if (!m) { m = { root: bagMesh() }; this.sc.add(m.root); L.set(i, m); } m.root.visible = true; m.root.position.set(i.x, i.y + 0.33, i.z); m.root.rotation.set(0, i.a, 0); continue; } if (!m) { m = new GunMesh(i.kind); this.sc.add(m.root); L.set(i, m); } const c = Math.cos(i.a), s = Math.sin(i.a), k = i.tip || 0; m.root.visible = true; m.set({ k: i.kind, x: i.x, y: i.y + 0.02, z: i.z, d: [s, 0.02, c], u: [c * k, 1 - k * 0.97, -s * k], open: 0 }, i.gun, 1 / 60, 9, 0); } }
  /** with something low at his back (a car, a wall, crates) the eye goes up and looks over it, rather than be squeezed against him: 0 to 1 */
  over(F, d, dt) { const pl = this.game.place, h = mix(1.62, 1.22, clamp(F.cr, 0, 1)), cy = Math.cos(F.vy), sy = Math.sin(F.vy), x = F.x - cy * 0.3, z = F.z + sy * 0.3, free = y => pl.ray(x, y, z, -d[0], -d[1], -d[2], 2.4, pl.solid), a = Math.min(free(h), free(h - 0.45)), b = free(h + 0.62), want = a < 1.5 && b > Math.max(a + 0.4, 1.3) ? 1 : a > 1.8 || b < 1.1 ? 0 : this.hiTo || 0; this.hiTo = want; return this.hi = ease(this.hi || 0, want, dt, 4.5); }
  /** behind his right shoulder; with the gun up, on the line of its sights */
  camera(dt) {
    const F = this.game.frank, c = this.cam, A = N.aim, k = smooth(F.up), ld = this.ld = ease(this.ld || 0, F.G?.busy ? 1 : 0, dt, 6), cy = Math.cos(F.vy), sy = Math.sin(F.vy), cp = Math.cos(F.vp), sp = Math.sin(F.vp), d = [sy * cp, sp, cy * cp]; const h = (this.ph = ease(this.ph ?? 1.62, mix(1.62, 1.22, clamp(F.cr, 0, 1)), dt, 10)) + 0.62 * this.over(F, d, dt) * (1 - k), right = Math.min(0.48 + 0.13 * ld, Math.max(0.04, this.game.place.ray(F.x, h, F.z, -cy, 0, sy, 0.95, this.game.place.solid) - 0.20)), piv = [F.x - cy * right, h, F.z + sy * right], far = 2.15 - 1.12 * ld; let D = Math.min(far, Math.max(0.10, this.game.place.ray(piv[0], piv[1], piv[2], -d[0], -d[1], -d[2], far + 0.25, this.game.place.solid) - 0.22)); const y0 = piv[1] - d[1] * D; if (y0 < 0.25) D = Math.max(0.3, (piv[1] - 0.25) / Math.max(1e-3, d[1])); this.D = ease(this.D ?? D, D, dt, D < (this.D ?? 9) ? 30 : 5); const E = F.eyeAt, s = this.shake;
    const p = [0, 1, 2].map(i => mix(piv[i] - d[i] * this.D, E[i], k)), pl = this.game.place, q = [F.x, h, F.z], v = p.map((a, i) => a - q[i]), l = Math.hypot(...v) || 1e-6;
    // in a corner or a shed the eye comes close to him rather than stand in the wall or behind it, and then he is thinned out, so that one sees past him
    { const r = pl.ray(q[0], q[1], q[2], v[0] / l, v[1] / l, v[2] / l, l + 0.16, pl.solid); if (r < l + 0.15) for (let i = 0; i < 3; i++) p[i] = q[i] + v[i] / l * Math.max(0, r - 0.15); const o = { x: p[0], z: p[2] }; pl.push(o, 0.11, p[1] - 0.05, 0.1); p[0] = o.x; p[2] = o.z; } const close = smooth(clamp((0.95 - Math.hypot(p[0] - F.x, p[2] - F.z)) / 0.45, 0, 1));
    c.position.set(...p); c.up.set(0, 1, 0); c.lookAt(p[0] + d[0], p[1] + d[1], p[2] + d[2]); s.v += (-900 * s.p - 34 * s.v) * dt; s.p += s.v * dt; s.rv += (-700 * s.r - 26 * s.rv) * dt; s.r += s.rv * dt; s.qv += (-81 * s.q - 18 * s.qv) * dt; s.q += s.qv * dt; c.rotateX(s.p + s.q - 0.13 * (this.hi || 0) * (1 - k)); c.rotateZ(s.r); const wide = clamp(this.cam.aspect / (16 / 9), 0.6, 1); this.st = ease(this.st || 0, F.up > 0.9 && F.speed < 0.25 && F.set > 0.15 ? 1 : 0, dt, 2.6); c.fov = mix(A.fovFree - 13 * ld, mix(A.fov, A.fovSteady, this.st), k) / wide; c.updateProjectionMatrix(); this.figs.get(F)?.man.near(Math.max(close, smooth(clamp((F.up - 0.35) / 0.5, 0, 1))) * (this.film ? 0 : 1)); if (this.film) this.film(c, this);
  }
  events(ev) { for (const e of ev) { if (e.kind === 'shot' && e.who === this.game.frank && !this.still) { const K = N[e.gun].kick; this.shake.v += 0.5 * K.body; this.shake.qv += 0.36 * Math.sqrt(K.body); this.shake.rv += (Math.random() - 0.5) * 0.5 * K.body; } if (e.kind === 'hit' && e.who === this.game.frank) { const k = e.out === 'sting' ? 0.5 : 1; this.shake.v -= 0.9 * k; this.shake.qv -= 0.9 * k; this.shake.rv += (Math.random() < 0.5 ? -1 : 1) * 1.6 * k; } if (e.kind === 'shot' && this.yard) for (const id in this.yard.cars) { const h = e.s.hits.filter(h => h.box?.car === id && !h.out); if (h.length) this.yard.cars[id].userData.hit(e.s.d, Math.min(0.24, 0.075 + 0.02 * h.length)); } this.fx?.event(e, this); } }
  /** the cars that come and go; built once each, kept for the next try */
  motors(dt) { this.police = null; for (const c of this.game.cars) { let m = this.pool[c.kind]; if (!m) { m = this.pool[c.kind] = new Motor(c, this.o); this.sc.add(m.root); } if (m.c !== c) { m.c = c; m.v0 = c.v; } m.set(dt, this.soft); if (c.kind === 'police' && !c.gone) this.police = m; } }
  /** the gate: shut and chained, shaken by blows, or flown open against its stops */
  gates() {
    const g = this.game; let L = this.yard?.gates || this.leaves; if (!L) { const m = new THREE.MeshStandardMaterial({ color: 0x4c5a52, roughness: 0.8 }); L = this.leaves = [[20.79, 1], [26.89, -1]].map(([x, s]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 2.94), m); b.position.set(x, 1.1, 24.4); b.castShadow = b.receiveShadow = true; const G = hung(x, 25.86, s, [b]); this.sc.add(G); return G; }); }
    if (!this.chain) { this.chain = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.13), new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: 0.45, metalness: 0.7 })); this.chain.position.set(23.84, 1.12, 25.86); this.sc.add(this.chain); } const shut = !g.place.open; this.chain.visible = shut; L.forEach((G, i) => { let k = 0; if (shut) { const u = g.t - (g.shookAt ?? -9); k = 1 - (u < 1 ? 0.035 * Math.exp(-u * 6) * Math.abs(Math.cos(u * 34)) : 0); } else if (g.gateAt != null) { const u = g.t - g.gateAt, T = 0.34 + 0.07 * i; k = u < T ? 1 - Math.pow(u / T, 1.5) : 0.13 * Math.abs(Math.sin((u - T) * 4.6)) * Math.exp(-(u - T) * 1.9); } G.userData.turn(k); });
  }
  /** the quay door, on its hinges */
  door(dt) { let d = this.leaf; if (!d) { d = this.leaf = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.08, 1.18), new THREE.MeshStandardMaterial({ color: 0x3e5a4c, roughness: 0.6, metalness: 0.3 })); m.position.set(0, 1.04, -0.59); m.castShadow = m.receiveShadow = true; d.add(m); d.position.set(45.31, 0, 2.09); } if (d.parent !== this.sc) this.sc.add(d); const on = this.game.place.door.gone; this.dk = ease(this.dk ?? (on ? 1 : 0), on ? 1 : 0, dt, 7); d.rotation.y = 1.85 * this.dk; }
  frame(dt) { if (!this.game) return; this.t += dt; this.door(dt); this.gates(); this.people(dt); this.lying(); this.motors(dt); this.doors.set(dt); for (const p of this.pm) p.set(); this.camera(dt); this.yard?.tick(dt, this); this.plain?.userData.tick(); this.fx?.step(dt, this); }
  draw() { this.R.render(this.sc, this.cam); }
  ready() { return this.R.compileAsync(this.sc, this.cam); }
  softer(on) { this.soft = on; if (this.fx) this.fx.soft = on ? 0.35 : 1; }
  /** where a point of the yard lies on the picture: x, y from 0 to 1, and whether it is behind the eye */
  project(x, y, z) { const v = this.pv ||= new THREE.Vector3(); this.cam.updateMatrixWorld(); v.set(x, y, z).applyMatrix4(this.cam.matrixWorldInverse); const back = v.z > -0.05; v.applyMatrix4(this.cam.projectionMatrix); return [(v.x + 1) / 2, (1 - v.y) / 2, back]; }
}

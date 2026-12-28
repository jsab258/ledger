// Floor, light, camera and things for the grey figures. Used by the film tool and by the page.
import * as THREE from 'three';
import { Figure, NF } from './figure.js';
import { NP } from './skel.js';
import { makeThing } from './things3d.js';
import { viewOf } from './view.js';
export class Stage {
  constructor(canvas, body) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); this.r.setPixelRatio(1); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.body = body;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(.74, .75, .76); this.scene.fog = null;
    this.cam = new THREE.PerspectiveCamera(30, 4 / 3, .1, 60);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 1.9)); const s = this.sun = new THREE.DirectionalLight(0xffffff, 2.1); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -.002; s.shadow.normalBias = .008; const q = s.shadow.camera; q.left = q.bottom = -3.2; q.right = q.top = 3.2; q.near = .5; q.far = 14; this.scene.add(s, s.target);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshLambertMaterial({ color: 0xa9aaab })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; this.scene.add(g);
    const grid = new THREE.GridHelper(40, 40, 0x949596, 0x9b9c9d); grid.position.y = .001; this.scene.add(grid); this.live = new THREE.Group(); this.scene.add(this.live); this.size(640, 480);
  }
  size(w, h) { this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  // m: { T, bodies: [{ off, pose, fingers, eyes, girth }], things: [{ kind, size, path (7 per frame) | at }], view: { yaw, pitch, dist } }
  load(m) {
    this.m = m; for (const c of [...this.live.children]) this.live.remove(c);
    this.figs = m.bodies.map((b, i) => { const f = new Figure(this.body, b.off, { tones: i ? [.56, .30, .24, .14] : [.70, .56, .44, .26], girth: b.girth }); this.live.add(f.group); return f; });
    this.things = (m.things || []).map(t => { const o = makeThing(t); this.live.add(o); return o; });
    this.aim();
  }
  aim() {
    // look square to the line between two people, or from three quarters before one; far enough that all of it stays in the picture
    const m = this.m, T = m.T, B = m.bodies; const pts = []; const step = Math.max(1, Math.floor(T / 60)); this.track = null;
    for (let t = 0; t < T; t += step) for (const b of B) pts.push([b.pose[t * NP], b.pose[t * NP + 1], b.pose[t * NP + 2], t]);
    // big things that are moved belong into the picture as well as the people
    const big = (m.things || []).filter(t => t.path && t.size && Math.max(t.size[0], t.size[2]) > .45).map(t => ({ p: t.path, r: .45 * Math.hypot(t.size[0], t.size[2]), n: t.path.length / 7 })), at = (g, t) => 7 * Math.min(g.n - 1, t); for (const g of big) for (let t = 0; t < T; t += step) { const o = at(g, t), x = g.p[o], z = g.p[o + 2]; pts.push([x + g.r, .9, z, t], [x - g.r, .9, z, t], [x, .9, z + g.r, t], [x, .9, z - g.r, t]); }
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of pts) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
    let yaw; const v = m.view || {};
    if (v.yaw !== undefined) yaw = v.yaw;
    else yaw = viewOf(m).yaw;
    this.yaw = yaw; const side = [Math.cos(yaw), -Math.sin(yaw)], dep = [Math.sin(yaw), Math.cos(yaw)]; let w0 = 1e9, w1 = -1e9, d0 = 1e9, d1 = -1e9; for (const p of pts) { const s = p[0] * side[0] + p[2] * side[1], d = p[0] * dep[0] + p[2] * dep[1]; w0 = Math.min(w0, s); w1 = Math.max(w1, s); d0 = Math.min(d0, d); d1 = Math.max(d1, d); }
    let wide = w1 - w0 + 1.25; const pitch = v.pitch ?? .16; let c = [(w0 + w1) / 2 * side[0] + (d0 + d1) / 2 * dep[0], .93, (w0 + w1) / 2 * side[1] + (d0 + d1) / 2 * dep[1]];
    const f = Math.tan(this.cam.fov * Math.PI / 360);
    if (wide > 3.6) { // long ways: the camera goes along, slowly
      const n = Math.ceil(T / 10) + 1, C = []; for (let i = 0; i < n; i++) { const t = Math.min(T - 1, i * 10); let x = 0, z = 0; const all = B.length + .8 * big.length; for (const b of B) { x += b.pose[t * NP] / all; z += b.pose[t * NP + 2] / all; } for (const g of big) { const o = at(g, t); x += .8 * g.p[o] / all; z += .8 * g.p[o + 2] / all; } C.push([x, z]); }
      const S = C.map((_, i) => { let x = 0, z = 0, s = 0; for (let k = -12; k <= 12; k++) { const w = Math.exp(-k * k / 40), c = C[Math.max(0, Math.min(n - 1, i + k))]; x += c[0] * w; z += c[1] * w; s += w; } return [x / s, z / s]; }); this.track = S; let sp = 0; for (let t = 0; t < T; t += step) { const g = S[Math.min(n - 1, Math.round(t / 10))]; for (const b of B) sp = Math.max(sp, Math.abs((b.pose[t * NP] - g[0]) * side[0] + (b.pose[t * NP + 2] - g[1]) * side[1])); for (const q of big) { const o = at(q, t); sp = Math.max(sp, Math.abs((q.p[o] - g[0]) * side[0] + (q.p[o + 2] - g[1]) * side[1]) + q.r - .35); } } wide = Math.min(wide, 2 * sp + 1.5); }
    this.dist = v.dist ?? Math.max(1.02 / f, wide / 2 / f / this.cam.aspect) + Math.max(0, (d1 - d0) / 2) * .8; this.pitch = pitch; this.c = c; this.place(0);
  }
  place(t) { let c = this.c; if (this.track) { const i = Math.min(this.track.length - 1.001, t / 10), k = Math.floor(i), f = i - k, a = this.track[k], b = this.track[k + 1] || a; c = [a[0] + (b[0] - a[0]) * f, .93, a[1] + (b[1] - a[1]) * f]; }
    const y = this.yaw, p = this.pitch, d = this.dist; this.cam.position.set(c[0] + Math.sin(y) * Math.cos(p) * d, c[1] + Math.sin(p) * d, c[2] + Math.cos(y) * Math.cos(p) * d); this.cam.lookAt(c[0], c[1], c[2]); this.sun.position.set(c[0] + 2.2 * Math.sin(y + .7), 5.5, c[2] + 2.2 * Math.cos(y + .7)); this.sun.target.position.set(c[0], 0, c[2]); this.sun.target.updateMatrixWorld(); }
  draw(t) { const m = this.m; t = Math.max(0, Math.min(m.T - 1, Math.round(t))); this.figs.forEach((f, i) => { const b = m.bodies[i]; f.set(b.pose, t, b.fingers, b.eyes); }); this.things.forEach((o, i) => { const p = m.things[i].path; if (p) { const a = Math.min(t, p.length / 7 - 1) * 7; o.position.set(p[a], p[a + 1], p[a + 2]); o.quaternion.set(p[a + 3], p[a + 4], p[a + 5], p[a + 6]); } o.userData.frame?.(t); }); this.place(t); this.r.render(this.scene, this.cam); }
}

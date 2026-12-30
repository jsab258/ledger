// show.js - puts the game on the screen: the two men, the camera, what he calls. Knows nothing of keys; app.js, the films and
// the hand tool all feed it the same `hands`.
import { Stage, THREE } from './stage.js';
import { Person } from './people.js';
import { Game, DT, HANDS, harden } from '../sim/game.js';
import { roomAt } from '../sim/map.js';
import { clamp, wrap, mix } from '../sim/geom.js';

const RINGS = { step: 1, rattle: 1, drawer: 1, door: 1, sash: 1, sheet: 1, glass: 1, stone: 1, crack: 1, blow: 1, thud: 1, tin: 1, coal: 1, roof: 1, key: 1, click: 1, handle: 1, tear: 1, lock: 1 };
export class Show {
  constructor(canvas, o = {}) { this.o = o; this.stage = new Stage(canvas, o); this.view = { yaw: 0, pitch: 0.24, free: 0 }; this.eye = null; this.calls = []; this.snd = o.sound || null; this.hooks = o.hooks || {}; }
  size(w, h, r) { this.w = w; this.h = h; this.stage.size(w, h, r); }
  start(o = {}) {
    this.game = new Game(o); this.stage.build(this.game); const g = this.game, s = g.p; this.frank = new Person('frank', { x: s.x, z: s.z, yaw: s.yaw }); this.man = new Person('watch', { x: g.man.x, z: g.man.z, yaw: g.man.yaw }); this.f1 = { F: snap(this.frank), M: snap(this.man) }; this.f0 = { F: snap(this.frank), M: snap(this.man) };
    if (!this.fF) { this.fF = this.o.figure('frank', this.frank.b); this.fM = this.o.figure('watch', this.man.b); } this.stage.sc.add(this.fF.root, this.fM.root); this.view.yaw = s.yaw; this.view.pitch = 0.22; this.view.free = 0; this.eye = null; this.endT = 0; this.calls = []; this.t = 0; return g;
  }
  /** one sixtieth of a second */
  step(h) {
    const g = this.game, ev = g.step(DT, h); this.t += DT; g.p.view = this.view.yaw; const a = this.f0; this.f0 = this.f1; this.f1 = a; this.frank.frank(DT, g.p, h); this.man.watch(DT, g.man, this.frank); take(this.f1.F, this.frank); take(this.f1.M, this.man); this.f1.torch = { x: this.man.hand[0], y: this.man.hand[1], z: this.man.hand[2], yaw: g.man.face, pitch: g.man.pitch, on: g.man.torch, d: g.man.gazeAt?.d ?? 8 }; this.f0.torch ||= this.f1.torch; this.f1.cr = g.p.crouch || g.p.on ? 1 : 0;
    for (const e of ev) { if (e.type === 'sound' && RINGS[e.kind] && e.reach > 2.2 && e.by !== 'man') this.stage.ring(e.x, e.z, e.reach, (e.y > 1.5 && e.kind !== 'stone' ? 0.03 : 0.03) + g.pl.ground(e.x, e.z)); if (e.type === 'say') { this.call = { ...e, t: 0 }; } this.hooks.event?.(e, g); this.snd?.event(e, g, this); }
    if (this.call && (this.call.t += DT) > this.call.dur + 0.5) this.call = null; for (const [q, who] of [[this.frank, 'player'], [this.man, 'man']]) for (const i of [0, 1]) if (q.land[i]) this.snd?.foot(who, q, g);
    this.camera(DT, h); return ev;
  }
  // ---- the camera: behind him, a little to the right, high enough to look over a crate when he crouches
  camera(dt, h) {
    const g = this.game, p = g.p, v = this.view, pl = g.pl; v.free = Math.max(0, v.free - dt); const spd = Math.hypot(p.vx, p.vz); if (v.free <= 0 && spd > 0.6 && !h.aim && !p.lean) { const d = wrap(Math.atan2(p.vx, p.vz) - v.yaw), k = 0.9 * Math.max(0, Math.cos(d * 0.5)) * Math.min(1, spd / 2); v.yaw += d * k * dt * 1.3; v.pitch += (0.24 - v.pitch) * dt * 0.5; }
    const low = p.crouch || p.on ? 1 : 0, e = this.eye ||= { x: p.x, y: 1.4, z: p.z, d: 3.6, side: 0.4, fov: 0, first: true }; const k = e.first ? 1 : 1 - Math.exp(-dt * 13), aim = h.aim ? 1 : 0; e.x += (p.x - e.x) * k; e.z += (p.z - e.z) * k; const ty = p.y * (p.act?.kind === 'vault' ? 0.5 : 1) + (low ? 1.12 : 1.48); e.y += (ty - e.y) * (e.first ? 1 : 1 - Math.exp(-dt * 8));
    let peek = 0; if (p.lean) { const L = p.lean, s = Math.sign(Math.sin(v.yaw) * -L.nz + Math.cos(v.yaw) * L.nx) || 1; if (L.edge) peek = L.edge * 0.75 * (Math.cos(v.yaw) * -L.nz - Math.sin(v.yaw) * -L.nx > 0 ? 1 : -1); }
    const room = roomAt(p.x, p.z), inside = room === 'office' || room === 'shed'; const want = (aim ? 2.1 : inside ? 2.6 : low ? 3.3 : spd > 3 ? 4.1 : 3.6); e.side += ((aim ? 0.55 : inside ? 0.12 : 0.34) + peek - e.side) * (1 - Math.exp(-dt * 7)); const cp = Math.cos(v.pitch), dx = -Math.sin(v.yaw) * cp, dz = -Math.cos(v.yaw) * cp, dy = Math.sin(v.pitch), rx = -Math.cos(v.yaw), rz = Math.sin(v.yaw);
    // step aside, then back: walls stop both
    let side = Math.abs(e.side), sg = Math.sign(e.side) || 1; for (let s = 0; s <= side + 0.2; s += 0.08) if (!freeAt(pl, e.x + rx * s * sg, e.y, e.z + rz * s * sg, 0.14)) { side = Math.max(0, s - 0.24); break; } const ox = e.x + rx * side * sg, oz = e.z + rz * side * sg; let d = want; const lid = room === 'office' ? 2.75 : room === 'shed' ? 2.85 : 99; for (let s = 0.15; s <= want + 0.2; s += 0.07) { const y = e.y + dy * s; if (!freeAt(pl, ox + dx * s, y, oz + dz * s, 0.16) || y < 0.15 + pl.ground(ox + dx * s, oz + dz * s) || y > lid) { d = Math.max(0.55, s - 0.22); break; } }
    e.d += (d - e.d) * (e.first ? 1 : 1 - Math.exp(-dt * (d < e.d ? 22 : 3.2))); e.first = false; const near = clamp((1.9 - e.d) / 1.2, 0, 1); e.fov += (near * 16 + aim * -6 - e.fov) * (1 - Math.exp(-dt * 6)); this.cam = { x: ox + dx * e.d, y: e.y + dy * e.d, z: oz + dz * e.d, lx: ox - dx * 6, ly: e.y - dy * 6, lz: oz - dz * 6, fov: e.fov };
  }
  /** what the middle of the picture points at: the ground, a thing, a lamp */
  target(aiming) {
    const g = this.game, c = this.cam, p = g.p; if (!c) return { tx: p.x, ty: 0, tz: p.z + 8 }; let dx = c.lx - c.x, dy = c.ly - c.y, dz = c.lz - c.z; const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l; for (const a of g.map.lamps) { if (a.broken) continue; const ax = a.x - c.x, ay = a.y - c.y, az = a.z - c.z, q = Math.hypot(ax, ay, az), cs = (ax * dx + ay * dy + az * dz) / q; if (cs > Math.cos(0.055) && Math.hypot(a.x - p.x, a.z - p.z) < HANDS.throwMax) return { tx: a.x, ty: a.y, tz: a.z, lamp: a }; }
    if (!aiming) dy = Math.min(dy, -0.02); for (let s = 1; s < 34; s += 0.25) { const x = c.x + dx * s, y = c.y + dy * s, z = c.z + dz * s; if (y <= 0.02) return cap(p, x, 0, z); if (Math.hypot(x - p.x, z - p.z) > 1.2 && s > Math.hypot(c.x - p.x, c.z - p.z) + 0.6) for (const b of g.pl.near(x, z)) if (b.kind !== 'under' && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && y > b.y0 && y < b.y1) return { tx: x, ty: y, tz: z }; } return cap(p, c.x + dx * 40, 0, c.z + dz * 40);
  }
  arc(h) { const p = this.game.p, D = Math.min(HANDS.throwMax, Math.hypot(h.tx - p.x, h.tz - p.z)), T = 0.30 + D / 17, y0 = p.y + (p.crouch ? 1.1 : 1.6), vx = (h.tx - p.x) / T, vz = (h.tz - p.z) / T, vy = (h.ty - y0) / T + 4.905 * T, o = []; for (let i = 1; i <= 22; i++) { const t = T * i / 22; o.push([p.x + vx * t, y0 + vy * t - 4.905 * t * t, p.z + vz * t]); } return o; }
  draw(alpha = 1, dt = DT) {
    const g = this.game, a = this.f0, b = this.f1; this.fF.show(blend(a.F, b.F, alpha), g.p); this.fM.show(blend(a.M, b.M, alpha), g.man); this.stage.dyn(g, dt, this.man, this.frank); this.stage.ripples(dt); const t = b.torch, u = a.torch || t; if (t) this.stage.shine(t.on, mix(u.x, t.x, alpha), mix(u.y, t.y, alpha), mix(u.z, t.z, alpha), u.yaw + wrap(t.yaw - u.yaw) * alpha, mix(u.pitch, t.pitch, alpha), t.d + 1);
    const c = this.cam, cam = this.stage.cam; if (this.film) this.film(cam, this); else if (c) { cam.position.set(c.x, c.y, c.z); cam.lookAt(c.lx, c.ly, c.lz); const f = this.stage.fov + c.fov; if (Math.abs(f - cam.fov) > 0.05) { cam.fov = f; cam.updateProjectionMatrix(); } } const hide = g.p.held == null && this.eye && this.eye.d < 0.75 && !this.film; this.fF.root.visible = !hide; this.stage.draw();
  }
  /** where on the screen something stands: [x, y, behind] in parts of the picture */
  project(x, y, z) { const v = this.pv ||= new THREE.Vector3(); v.set(x, y, z).project(this.stage.cam); return [(v.x + 1) / 2, (1 - v.y) / 2, v.z > 1]; }
}
const cap = (p, x, y, z) => { const d = Math.hypot(x - p.x, z - p.z), m = HANDS.throwMax; if (d > m) { x = p.x + (x - p.x) * m / d; z = p.z + (z - p.z) * m / d; } return { tx: x, ty: y, tz: z }; };
function freeAt(pl, x, y, z, r) { for (const b of pl.near(x, z)) { if (b.kind === 'rail' || b.kind === 'under' || y < b.y0 - r || y > b.y1 + r) continue; if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return false; } return true; }
const snap = q => ({ P: Float64Array.from(q.P), Q: Float64Array.from(q.Q) }), take = (o, q) => { o.P.set(q.P); o.Q.set(q.Q); };
const OUT = {}; function blend(a, b, f) { const n = a.P.length, M = OUT[n] ||= { P: new Float64Array(n), Q: new Float64Array(n / 3 * 4) }; for (let i = 0; i < n; i++) M.P[i] = a.P[i] + (b.P[i] - a.P[i]) * f; for (let o = 0; o < n / 3 * 4; o += 4) { let d = 0; for (let k = 0; k < 4; k++) d += a.Q[o + k] * b.Q[o + k]; const s = d < 0 ? -1 : 1; let l = 0; for (let k = 0; k < 4; k++) { const v = a.Q[o + k] * (1 - f) * s + b.Q[o + k] * f; M.Q[o + k] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let k = 0; k < 4; k++) M.Q[o + k] *= l; } return M; }
export { harden, DT, wrap, clamp, mix, THREE };

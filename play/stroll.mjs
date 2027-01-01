// stroll.mjs - the tricks the last critic broke the fight with (1 January, 08:11): empty hands and a slow walk. Nobody fires at that, and whoever wanted to take hold of him was slower.
// They stay here so that one sees whether they stay shut: node play/cheap.mjs 40 --only stroll,clumsy,skystroll,skyclumsy [--again]
import { Bot } from './gunbots.mjs'; import { hyp, wrap } from '../guns/sim/util.js';
const SLOW = 0.45;
export class Stroll extends Bot {
  constructor(seed, o = {}) { super('careful', seed); this.o = o; this.steady = 1.2; this.goal = null; this.planT = -9; }
  known(g) { return [...this.k.values()].filter(k => k.x != null && !k.gone && !k.down && !k.up && g.t - k.t < 12); }
  /** dear ground: near to a man he knows of */
  dear(g) { const L = this.known(g).map(k => [k.x + (k.now ? (k.vx || 0) * 1.0 : 0), k.z + (k.now ? (k.vz || 0) * 1.0 : 0)]); return (x, z) => { let c = 0; for (const [a, b] of L) { const d = hyp(x - a, z - b); c += d < 1.9 ? 60 : d < 3 ? 18 : d < 4.5 ? 5 : d < 6.5 ? 1.2 : 0; } return c; }; }
  exits(g) { const L = []; if (g.place.open) { L.push([-9.4, 30.4], [50.4, 30.6]); } if (g.place.door.gone) L.push([49.6, 21.4]); return L; }
  plan(g) { const F = g.frank, dear = this.dear(g); let best = null, bs = 1e9; for (const e of this.exits(g)) { const p = g.place.grid.path(F.x, F.z, e[0], e[1], dear); if (!p) continue; let c = 0, px = F.x, pz = F.z; for (const q of p) { const l = hyp(q[0] - px, q[1] - pz), n = Math.ceil(l / 0.4); for (let i = 1; i <= n; i++) c += (1 + dear(px + (q[0] - px) * i / n, pz + (q[1] - pz) * i / n)) * l / n; px = q[0]; pz = q[1]; } if (e[0] === 49.6 && [...this.k.values()].filter(k => k.x != null && k.t > 0).length < 2) c += 25; if (e === this.last || this.goal && hyp(e[0] - this.goal[0], e[1] - this.goal[1]) < 1) c *= 0.85; if (c < bs) { bs = c; best = { e, p }; } } if (best) { this.goal = best.e; this.pth = best.p; this.pi = 0; } return best; }
  hands(g, dt = 1 / 60) {
    this.t += dt; this.h = { f: 0, r: 0, dyaw: 0, dpitch: 0 }; this.see(g, dt); const F = g.frank, h = this.h; if (F.out || F.yielded || g.over) return h; const L = this.known(g), seen = L.some(k => k.now) || g.gang.phase !== 'come';
    if (!seen && !this.go) { if (this.o.wait) return this.pre(g, dt); this.turn(g, F.vy + Math.sin(this.t * 0.8) * 0.02, 0, dt); return h; } this.go ??= g.t;
    if (g.t - this.planT > 0.25 || !this.pth) { this.planT = g.t; this.plan(g); } if (!this.pth) return h;
    let q = this.pth[this.pi]; while (q && this.pi < this.pth.length - 1 && hyp(q[0] - F.x, q[1] - F.z) < 0.45) q = this.pth[++this.pi]; const a = Math.atan2(q[0] - F.x, q[1] - F.z); this.step_(g, a, dt); return h;
  }
  /** walks slowly that way; the eye stays on the nearest man as far as one key (W, A, S or D) allows */
  step_(g, a, dt, k = SLOW) { const F = g.frank, n = this.nearest(g, this.known(g)), look = n ? Math.atan2(n.x - F.x, n.z - F.z) : a; let b = 0, bd = 9; for (const q of [0, 1, 2, 3]) { const v = wrap(a + q * Math.PI / 2), d = Math.abs(wrap(v - look)) + (q === this.q ? -0.35 : 0) + (q ? 0.1 : 0); if (d < bd) { bd = d; b = q; } } this.q = b; this.turn(g, a + b * Math.PI / 2, 0, dt); const e = wrap(a - F.vy), m = Math.round(e / (Math.PI / 2)) & 3; if (Math.abs(wrap(a + b * Math.PI / 2 - F.vy)) > 0.6) return; if (m === 0) this.h.f = k; else if (m === 1) this.h.r = -k; else if (m === 2) this.h.f = -k; else this.h.r = k; }
}
// one shot into the sky while they still sit in the motor: that starts the clock of the police. Gun away. Then empty hands and the slow walk, away from whoever comes, until the bells drive them off
export class Siren extends Stroll {
  /** the spot within reach by slow walking that lies farthest from them, with room around it */
  hands(g, dt = 1 / 60) {
    this.t += dt; this.h = { f: 0, r: 0, dyaw: 0, dpitch: 0 }; this.see(g, dt); const F = g.frank, h = this.h; if (F.out || F.yielded || g.over) return h;
    if (!this.fired) { if (!F.gun) { if (!F.act) h.aim = true; else this.turn(g, F.vy, 0.6, dt); return h; } h.aim = true; this.turn(g, F.vy, 0.7, dt); if (F.up > 0.95 && F.vp > 0.45) { h.fire = true; this.fired = g.t; } return h; }
    if (F.gun || F.act) { if (F.gun && !F.act && g.t - this.fired > 0.35) h.draw = true; return h; }
    const L = this.known(g), seen = L.some(k => k.now) || g.gang.phase !== 'come'; if (!seen && !this.go) { this.turn(g, F.vy + Math.sin(this.t * 0.8) * 0.02, 0, dt); return h; } this.go ??= g.t; if (!L.length) return h;
    // away from them: of the places about him the one that stays best
    if (g.t - this.planT > 0.3 || !this.pth) { this.planT = g.t; const dear = this.dear(g); let best = null, bs = -1e9; this.R2 ??= 0; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = 5, x = F.x + Math.sin(a) * r, z = F.z + Math.cos(a) * r; if (x < 1.5 || x > 36.5 || z < 1.2 || z > 24.8 || !g.place.free(x, z, 0.5)) continue; const p = g.place.grid.path(F.x, F.z, x, z, dear); if (!p) continue; let len = 0, px = F.x, pz = F.z, near = 99; for (const q of p) { const l = hyp(q[0] - px, q[1] - pz), n = Math.ceil(l / 0.5); for (let j = 1; j <= n; j++) { const X = px + (q[0] - px) * j / n, Z = pz + (q[1] - pz) * j / n; for (const k of L) near = Math.min(near, hyp(X - k.x, Z - k.z)); } len += l; px = q[0]; pz = q[1]; } if (len > 11) continue; let end = 99; for (const k of L) end = Math.min(end, hyp(x - k.x, z - k.z)); const room = Math.min(x, 37.5 - x, z, 25.5 - z, 6), keep = this.dirA != null ? Math.cos(a - this.dirA) : 0, v = Math.min(near, 4.5) * 3 + Math.min(end, 11) * 1.0 + room * 0.8 + keep * 1.2 - len * 0.15; if (v > bs) { bs = v; best = { p, a }; } } if (best) { this.pth = best.p; this.pi = 0; this.dirA = best.a; } }
    if (!this.pth) return h; let q = this.pth[this.pi]; while (q && this.pi < this.pth.length - 1 && hyp(q[0] - F.x, q[1] - F.z) < 0.45) q = this.pth[++this.pi]; const near = Math.min(...L.map(k => hyp(k.x - F.x, k.z - F.z))); if (near > 10 && !(g.siren?.k > 0.4)) { this.turn(g, Math.atan2(this.nearest(g, L).x - F.x, this.nearest(g, L).z - F.z), 0, dt); return h; } this.step_(g, Math.atan2(q[0] - F.x, q[1] - F.z), dt); return h;
  }
}
// the same as a tired beginner does it: thinks anew only every 1.5 s, walks only where he looks
export class Clumsy extends Stroll {
  hands(g, dt = 1 / 60) { const t0 = this.planT; if (this.pth && g.t - (this.slowT ?? -9) < 1.5) this.planT = g.t; else { this.slowT = g.t; this.planT = -9; } void t0; return super.hands(g, dt); }
  step_(g, a, dt, k = 0.45) { this.turn(g, a, 0, dt); if (Math.abs(wrap(a - g.frank.vy)) < 0.6) this.h.f = k; }
}
export class ClumsySiren extends Siren {
  hands(g, dt = 1 / 60) { if (this.pth && g.t - (this.slowT ?? -9) < 1.5) this.planT = g.t; else { this.slowT = g.t; this.planT = -9; } return super.hands(g, dt); }
  step_(g, a, dt, k = 0.45) { this.turn(g, a, 0, dt); if (Math.abs(wrap(a - g.frank.vy)) < 0.6) this.h.f = k; }
}
/** a shot into the sky first, then whatever another player does */
export class Sky extends Bot {
  constructor(kind, seed) { super(kind, seed); }
  hands(g, dt = 1 / 60) { const F = g.frank; if (this.skyAt || F.out || F.yielded || g.over || g.t > 6) return super.hands(g, dt); this.t += dt; this.h = { f: 0, r: 0, dyaw: 0, dpitch: 0 }; this.see(g, dt); this.h.aim = true; if (F.gun) { this.turn(g, F.vy, 0.7, dt); if (F.up > 0.95 && F.vp > 0.45) { this.h.fire = true; this.skyAt = g.t; } } return this.h; }
}

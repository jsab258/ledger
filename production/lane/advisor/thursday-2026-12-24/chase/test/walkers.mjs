// Stick men for the tests: they walk the pavement ways of the layout and do what folk.js wishes. The game has its own (people.js).
import { seeded } from '../game/src/util.js';
const { hypot, atan2, min, max } = Math;
export class Walkers {
  constructor(T, n, seed) {
    this.T = T; this.rnd = seeded(seed + 77); this.list = []; const W = T.layout.WALKS; for (let i = 0; i < n; i++) { const w = W[i % W.length], P = w.pts, k = Math.floor(this.rnd() * P.length); this.list.push({ id: 'w' + i, way: P, k, x: P[k][0], z: P[k][1], yaw: 0, vx: 0, vz: 0, v: 1.2 + this.rnd() * .4, r: .28, down: false, downT: 0, knows: i % 5 === 0, side: (this.rnd() - .5) * .8 }); } this.struck = []; this.hurt = 0; this.byPolice = 0;
  }
  step(dt, folk, cars) {
    this.struck.length = 0; const W = this.T.W; for (const p of this.list) {
      if (p.downT > 0) { p.downT -= dt; p.vx *= .97; p.vz *= .97; p.x += p.vx * dt; p.z += p.vz * dt; const q = { x: p.x, z: p.z }; W.pushCircle(q, .28); p.x = q.x; p.z = q.z; if (p.downT <= 0) p.down = false; continue; }
      const w = folk?.wish.get(p.id), t = p.way[(p.k + 1) % p.way.length], dx = t[0] - p.x, dz = t[1] - p.z, l = hypot(dx, dz) || 1; if (l < .6) p.k = (p.k + 1) % p.way.length; let vx = dx / l * p.v, vz = dz / l * p.v; if (w) { if (w.mode === 'jump') { vx = w.dx * 4.8; vz = w.dz * 4.8; } else if (w.mode === 'aside') { vx = w.dx * 1.8; vz = w.dz * 1.8; } else if (w.mode === 'freeze' || w.mode === 'wait' || w.mode === 'point') vx = vz = 0; else if (w.mode === 'hurry') { vx *= 2.2; vz *= 2.2; } else if (w.mode === 'after') { vx *= .2; vz *= .2; } }
      const k = min(1, dt * (w?.mode === 'jump' ? 9 : 5)); p.vx += (vx - p.vx) * k; p.vz += (vz - p.vz) * k; p.x += p.vx * dt; p.z += p.vz * dt; const q = { x: p.x, z: p.z }; W.pushCircle(q, .28, null); p.x += max(-.05, min(.05, q.x - p.x)); p.z += max(-.05, min(.05, q.z - p.z)); p.yaw = w && w.x !== undefined && w.mode !== 'hurry' ? atan2(w.x - p.x, w.z - p.z) : atan2(p.vx, p.vz);
      for (const c of cars) { if (Math.abs(c.x - p.x) > 4 || Math.abs(c.z - p.z) > 4) continue; const v = hypot(c.vx, c.vz), h = W.circle(c.shell, p.x, p.z, .26); if (!h || v < 1.2) continue; const into = c.vx * h.nx + c.vz * h.nz; if (into < 1) continue; const mph = into / .447; if (mph > 6) { p.down = true; p.downT = mph < 10 ? 1.5 : mph < 25 ? 5 : 15; p.vx = c.vx * .8 + h.nx; p.vz = c.vz * .8 + h.nz; if (c.police) this.byPolice++; else { this.hurt++; this.struck.push({ id: p.id, x: p.x, z: p.z, v: into }); } } else { p.x += h.nx * .1; p.z += h.nz * .1; } }
    }
  }
}

// Where can he be now? A handful of possible Franks who drive on from the place he was last seen: at every corner some go left, some right, a few pull into a yard and wait.
// Whoever would have been seen by now is struck out. The policeman goes where most of the rest are: that is all he knows. Plain numbers only, so it can be saved.
import { hyp, clamp, wrap } from './small.js';
const { abs, atan2, max, min } = Math;

/** at = { x, z, vx, vz }, wide: how unsure of the place (m) */
export function begin(net, at, wide, luck, n, man = false) { /* man: on his feet, some run and some walk */
  const o = net.near(at.x, at.z, {}), e = net.edges[o.e], v = hyp(at.vx || 0, at.vz || 0), dot = (at.vx || 0) * o.hx + (at.vz || 0) * o.hz, L = [];
  for (let i = 0; i < n; i++) { const sure = v > 1.5 && luck.next() < .93, dir = sure ? (dot >= 0 ? 1 : -1) : luck.next() < .5 ? 1 : -1; L.push({ e: o.e, s: clamp(o.s + luck.bell() * wide * .6, 0, e.len), dir, v: man ? luck.between(1.2, 5) : v > 1.5 ? v * luck.between(.75, 1.2) : luck.between(0, 9), hold: 0 }); }
  return { man, L, x: at.x, z: at.z, cold: 0, t: 0 };
}
/** they drive on */
export function roll(net, g, dt, luck) {
  g.t += dt; for (const q of g.L) { if (q.hold) continue; if (!g.man) q.v += (12 - q.v) * min(1, dt * .25); let d = q.v * dt; const e = net.edges[q.e]; if (e.yard) d = min(d, 4 * dt);
    q.s += d * q.dir; if (q.s < 0 || q.s > e.len) { const n = net.end(q.e, q.dir), X = net.exits(q.e, q.dir); if (!X.length) { q.s = clamp(q.s, 0, e.len); if (n.end) { q.hold = 2; continue; } if (e.yard || luck.next() < .5) q.hold = 1; else q.dir = -q.dir; continue; }
      let sum = 0; const W = X.map(o => { const b = net.edges[o.e], a = net.at(b, o.dir > 0 ? 0 : b.len, {}), c = net.at(e, q.dir > 0 ? e.len : 0, {}), straight = (a.hx * o.dir) * (c.hx * q.dir) + (a.hz * o.dir) * (c.hz * q.dir); const w = (b.yard ? .22 : b.dead ? .3 : 1) * (b.narrow ? .75 : 1) * (straight > .7 ? .8 : straight < -.3 ? .3 : 1.1); sum += w; return w; });
      let r = luck.next() * sum, k = 0; while (k < X.length - 1 && (r -= W[k]) > 0) k++; const b = net.edges[X[k].e]; q.e = X[k].e; q.dir = X[k].dir; q.s = q.dir > 0 ? .1 : b.len - .1; } }
}
/** strikes out whoever would have been seen: seen(x, z) says whether that place lies open to the eye. Returns how many are left */
export function strike(net, g, seen, luck, miss) {
  const o = {}, keep = g.L.filter(q => { net.at(q.e, q.s, o); return !(seen(o.x, o.z) && luck.next() < miss); }), n = g.L.length; if (keep.length === n) return n; if (!keep.length) return 0;
  while (keep.length < n) { const q = keep[Math.floor(luck.next() * keep.length)]; keep.push({ ...q, s: clamp(q.s + luck.bell() * 5, 0, net.edges[q.e].len) }); } g.L = keep; return n;
}
/** the place worth driving to: many of them near it, not too far off, not behind him. me = { x, z, yaw, e, s, dir } */
export function best(net, g, me, old) {
  const P = g.L.map(q => net.at(q.e, q.s, {})); let top = null, tv = -1; for (let i = 0; i < P.length; i += 4) { let n = 0; for (const p of P) { const d = hyp(p.x - P[i].x, p.z - P[i].z); n += Math.exp(-(d * d) / 900); } const dx = P[i].x - me.x, dz = P[i].z - me.z, d = hyp(dx, dz), back = d > 12 && abs(wrap(atan2(dx, dz) - me.yaw)) > 1.9 ? (g.man ? 2 : 6) : 0; let v = n / (d / 11 + 5 + back); if (old && hyp(old.x - P[i].x, old.z - P[i].z) < 35) v *= 1.35; if (v > tv) { tv = v; top = { x: P[i].x, z: P[i].z, e: g.L[i].e, s: g.L[i].s, dir: g.L[i].dir }; } } return top;
}
/** how far they have spread (m): the middle distance from their middle */
export function spread(net, g) { const P = g.L.map(q => net.at(q.e, q.s, {})); let x = 0, z = 0; for (const p of P) { x += p.x / P.length; z += p.z / P.length; } const D = P.map(p => hyp(p.x - x, p.z - z)).sort((a, b) => a - b); return D[D.length >> 1]; }

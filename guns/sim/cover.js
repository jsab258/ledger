// cover.js - the places where a man can stand behind something: worked out once from the boxes, judged anew for every danger.
import { N } from './num.js';
import { toWorld } from './geom.js';
import { hyp, clamp, wrap } from './util.js';

export function makeSpots(map, place) {
  const o = []; for (const c of map.covers) for (const [nx, nz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    const along = nx ? [c.z0, c.z1] : [c.x0, c.x1], len = along[1] - along[0], n = Math.max(1, Math.round((len - 0.5) / 0.8) + 1), face = nx ? (nx < 0 ? c.x0 : c.x1) : (nz < 0 ? c.z0 : c.z1); if (!c.low && len < 0.5) continue;
    for (let i = 0; i < n; i++) { const k = n === 1 ? (along[0] + along[1]) / 2 : along[0] + 0.25 + (len - 0.5) * i / (n - 1), lx = nx ? face + nx * 0.43 : k, lz = nx ? k : face + nz * 0.43, [x, z] = toWorld(c.g, lx, lz), edge = Math.min(k - along[0], along[1] - k); if (!c.low && edge > 0.45) continue; if (!place.free(x, z, 0.27) || map.wet(x, z) || z > 26.2 || x > 45 || x < 0.3) continue; const [wx, wz] = toWorld(c.g ? { ...c.g, x: 0, z: 0 } : null, nx, nz); o.push({ id: o.length, x, z, c, nx: wx, nz: wz, low: c.low, hard: c.hard === true || Array.isArray(c.hard) && k >= c.hard[0] - 0.2 && k <= c.hard[1] + 0.35, name: c.name }); } }
  // the wall beside the gate, from the street: only for one who is still outside
  for (const [e, x0] of [[-1, 20.8], [1, 26.9]]) for (const d of [0.45, 0.9, 1.35, 1.9, 2.5, 3.2]) { const x = x0 + e * d, z = 26.84; if (place.free(x, z, 0.27)) o.push({ id: o.length, x, z, c: { id: e < 0 ? 'pierW' : 'pierE', name: 'the gate' }, nx: 0, nz: 1, low: false, hard: true, name: 'the gate', out: true }); }
  return o;
}
/** is somebody at this spot hidden from an eye at T? low spots: when he crouches */
export function hides(place, s, T, h = 1.55) { const y = s.low ? 0.72 : 1.25; return !!place.blocked(T.x, h, T.z, s.x, y, s.z, place.sight) && !!place.blocked(T.x, h, T.z, s.x, 0.45, s.z, place.sight); }
/** could one shoot from there at T, when one rises or leans? */
export function opens(place, s, T, y = 1.1) { if (s.low) return !place.blocked(s.x, 1.42, s.z, T.x, y, T.z, place.sight); const dx = T.x - s.x, dz = T.z - s.z, l = hyp(dx, dz) || 1, px = -dz / l, pz = dx / l; for (const k of [0.6, -0.6]) if (place.free(s.x + px * k * 0.8, s.z + pz * k * 0.8, 0.14) && !place.blocked(s.x + px * k, 1.4, s.z + pz * k, T.x, y, T.z, place.sight)) return true; return false; }
/** the best spot for him against danger at T. o: { within, want: how far from T, taken: [spots], from: a side to come from, angle: other man, press } */
export function choose(g, m, T, o = {}) {
  const pl = g.place, within = o.within ?? N.men.coverWithin; let best = null, bs = 1e9; const near = [];
  const out = m.z > 25.4 && T.z < 25.4; for (const s of g.spots) { if (s.out && !out) continue; const walk = hyp(s.x - m.x, s.z - m.z); if (walk > within) continue; const d = hyp(s.x - T.x, s.z - T.z); if (d < (o.least ?? 3)) continue; if (o.taken?.some(q => q && hyp(q.x - s.x, q.z - s.z) < 1.3)) continue; near.push([s, walk, d]); }
  for (const [s, walk, d] of near) {
    let v = walk * (o.haste ?? 0.45) + (out && !s.out && !o.in ? 5 : 0) + (s.hard ? 0 : 1.4) + Math.abs(d - (o.want ?? 9)) * (o.pull ?? 0.22) + m.R() * (o.whim ?? 0.8); if (v > bs) continue;
    if (o.angle) { const a = Math.abs(wrap(Math.atan2(s.x - T.x, s.z - T.z) - Math.atan2(o.angle.x - T.x, o.angle.z - T.z))); v += clamp(1.5 - a, 0, 1.5) * 3.2; if (v > bs) continue; }
    if (o.show && !(g.shieldless(s, T))) v += o.show; if (v > bs) continue; if (!hides(pl, s, T)) { v += o.must === false ? 2.5 : 9; if (v > bs) continue; } if (!opens(pl, s, T)) v += o.opens ?? 2.2; if (v > bs) continue;
    if (o.length) { const L = pl.length(m.x, m.z, s.x, s.z); if (L > o.length) continue; v += (L - walk) * 0.3; } if (v < bs) { bs = v; best = s; }
  } return best ? { ...best, score: bs } : null;
}

// echo.js - the echo of a shot, worked out from the walls round it (SOLVED.md, 6). Rays go out in the flat from the muzzle against
// the same boxes a man walks into, two bounces; what comes back comes as single delays, from its own side, duller and quieter with
// its length; and the share of rays that never meet a wall says how long and how loud the rest rolls. One reckoning a shot.
import { N } from '../sim/num.js';
import { clamp, hyp } from '../sim/util.js';

const KEEP = { masonry: 0.9, heavy_metal: 0.7, plate_steel: 0.85, sheet_metal: 0.75, car_body: 0.6, board: 0.55, heavy_timber: 0.5, packed: 0.3, glass: 0.7, windscreen: 0.7 };
/** m: muzzle {x,y,z}; e: ear {x,z}. Gives { early: [{ t, g, x, z, len, dull }], tail: { g, len }, open, mean } ; t is seconds after the bang has reached the ear */
export function echo(place, m, e) {
  const E = N.echo, C = N.sound.speed, y = clamp(m.y, 0.5, 1.6), out = [], direct = hyp(m.x - e.x, m.z - e.z); let open = 0, sum = 0, met = 0; const list = place.stop;
  const next = (x, z, dx, dz, skip) => { let b = null, t = E.far, f = 0; for (const q of list) { if (q === skip || q.y1 < y || q.y0 > y || q.x1 - q.x0 < 0.3 && q.z1 - q.z0 < 0.3) continue; const h = place.slab(q, x, y, z, dx, 0, dz, t); if (h && h[1] > 0.02 && h[0] > 0.02 && h[0] < t) { t = h[0]; b = q; f = h[2]; } } return b && [b, t, place.normal(b, f)]; };
  for (let i = 0; i < E.rays; i++) {
    const a = (i + 0.5) / E.rays * Math.PI * 2; let x = m.x, z = m.z, dx = Math.sin(a), dz = Math.cos(a), way = 0, k = 1, skip = null; for (let n = 0; n < E.bounces; n++) {
      const h = next(x, z, dx, dz, skip); if (!h) { if (n === 0) open++; break; } const [b, t, nm] = h; if (n === 0) { sum += t; met++; } x += dx * t; z += dz * t; way += t; k *= KEEP[b.cls] ?? 0.6; const back = hyp(e.x - x, e.z - z), dn = dx * nm[0] + dz * nm[2], rx = dx - 2 * dn * nm[0], rz = dz - 2 * dn * nm[2], ux = (e.x - x) / (back || 1), uz = (e.z - z) / (back || 1), face = ux * nm[0] + uz * nm[2]; skip = b;
      if (face > 0.02 && !place.blocked(x + nm[0] * 0.05, y, z + nm[2] * 0.05, e.x, 1.5, e.z, place.sight)) { const len = way + back, mirror = Math.max(0, rx * ux + rz * uz), wide = clamp((b.x1 - b.x0) * Math.abs(nm[2]) + (b.z1 - b.z0) * Math.abs(nm[0]), 0.4, 8) / 8, high = clamp((b.y1 - b.y0) / 2.4, 0.3, 1.6); out.push({ t: (len - direct) / C, len, g: k * (0.22 + 0.78 * mirror ** 5) * (0.35 + 0.65 * wide) * high * 3 / (3 + len), x, z, n: n + 1, b }); }
      dx = rx; dz = rz; x += nm[0] * 0.01; z += nm[2] * 0.01; }
  }
  out.sort((p, q) => q.g - p.g); const early = []; for (const q of out) { if (early.length >= E.keep) break; if (early.some(p => Math.abs(p.t - q.t) < 0.006 && hyp(p.x - q.x, p.z - q.z) < 6)) continue; q.dull = clamp(9000 / (1 + q.len * 0.055), 700, 9000); early.push(q); } early.sort((p, q) => p.t - q.t);
  open /= E.rays; const mean = met ? sum / met : 99, roof = place.all.some(b => b.kind === 'shedroof' && m.x > b.x0 && m.x < b.x1 && m.z > b.z0 && m.z < b.z1);
  return { early, open, mean, roof, tail: { len: clamp(roof ? 0.22 : 0.35 + mean * 0.062, 0.2, 2.1), g: (roof ? 1.5 : 1) * (1 - open * 0.72) * clamp(1.25 - mean * 0.022, 0.35, 1.2) } };
}

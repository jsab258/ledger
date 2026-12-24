// The ground of the Hook as numbers: kerbs, height, surface. No three.js. Called some thousand times a second by the wheels, so: a grid of buckets, no lists made.
import { DRIVES, LANES, CORNER, PLOTS, WATER, DOORS, EVENING, STRETCH, plot, front, at } from './fit.js';
import { ALLEYS, PASSAGES } from './backs.js';
import { MADE } from './made.js';
import * as NOW from '../layout0.js';   // the present street, as long as it is kept
/** the paving of lanes, alleys and passages goes on this far under the walls beside them: no strip of grass at the foot of a house */
export const UNDER = .45;
export const SURF = { ROAD: 0, PAVING: 1, SETTS: 2, CONCRETE: 3, GRAVEL: 4, GRASS: 5 };
export const K = { KERB: .115, KERB_W: .05, CROWN: .06, FALL: .02, WATER: -3.2, BED: -5.2, LAND: 40 };
const { hypot, min, max, floor, sqrt, abs } = Math, sm = (a, b, v) => { const t = (v - a) / (b - a); return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- buckets: what lies near each square of 8 m
export const BOX = { x0: -152, x1: 344, z0: -196, z1: 486 }; const C = 8, NX = Math.ceil((BOX.x1 - BOX.x0) / C), NZ = Math.ceil((BOX.z1 - BOX.z0) / C);
const seg = (r, i) => { const [ax, az] = r.P[i], [bx, bz] = r.P[i + 1], l = hypot(bx - ax, bz - az); return { r, i, ax, az, ux: (bx - ax) / l, uz: (bz - az) / l, l, s: r.S[i], half: r.half, lw: r.half + r.l, rw: r.half + r.r }; };
const SEGS = DRIVES.flatMap(r => r.P.slice(1).map((_, i) => seg(r, i))), FOOT = LANES.flatMap(r => r.P.slice(1).map((_, i) => seg(r, i)));
const segDist = (g, x, z) => { let t = (x - g.ax) * g.ux + (z - g.az) * g.uz; t = t < 0 ? 0 : t > g.l ? g.l : t; return hypot(x - g.ax - g.ux * t, z - g.az - g.uz * t); };
/** metres outside a polygon (below 0: inside) */
export const polyDist = (P, x, z) => { let d = 1e9, ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j], ex = bx - ax, ez = bz - az, t = max(0, min(1, ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez || 1))); d = min(d, hypot(x - ax - ex * t, z - az - ez * t)); if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) ins = !ins; } return ins ? -d : d; };
const cells = Array.from({ length: NX * NZ }, (_, k) => { const x = BOX.x0 + (k % NX + .5) * C, z = BOX.z0 + (floor(k / NX) + .5) * C, far = C * .71; let r = 4, q = 1e9; for (const [a, b, e] of CORNER) { const d = hypot(a - x, b - z); if (d < q) { q = d; r = e; } }
  // roads that can matter here: the carriageway or its pavement within 14 m
  const by = new Map(); for (const s of SEGS) if (segDist(s, x, z) - s.half < 14 + far) { if (!by.has(s.r)) by.set(s.r, []); by.get(s.r).push(s); } return { roads: [...by.values()], feet: FOOT.filter(s => segDist(s, x, z) - s.half < 4 + far), rad: r, drops: [], dips: [], areas: [], wet: WATER.filter(w => polyDist(w.P, x, z) < far + .5) }; });
export const cell = (x, z) => { const i = floor((x - BOX.x0) / C), j = floor((z - BOX.z0) / C); return i < 0 || j < 0 || i >= NX || j >= NZ ? null : cells[j * NX + i]; };
const each = (x0, x1, z0, z1, f) => { for (let j = max(0, floor((z0 - BOX.z0) / C)); j <= min(NZ - 1, floor((z1 - BOX.z0) / C)); j++) for (let i = max(0, floor((x0 - BOX.x0) / C)); i <= min(NX - 1, floor((x1 - BOX.x0) / C)); i++) f(cells[j * NX + i]); };

// ---------------------------------------------------------------- kerb, pavement, lanes
/** signed distance to the nearest kerb: below 0 on a carriageway, above 0 on the pavement and behind it (exact to 14 m, then 20) */
export function kerbDist(x, z) {
  const c = cell(x, z); if (!c) return 20; let d = 20; const L = c.roads, r = c.rad;
  for (let i = 0; i < L.length; i++) { const S = L[i]; let e = 1e9; for (let k = 0; k < S.length; k++) { const q = segDist(S[k], x, z); if (q < e) e = q; } e -= S[0].half; if (d < r && e < r) { const a = r - d, b = r - e; d = r - sqrt(a * a + b * b); } else if (e < d) d = e; }
  return d;
}
/** signed distance to the outer edge of the pavements (where the houses begin). out: the road and side it is measured to */
export function bandDist(x, z, out) {
  const c = cell(x, z); if (!c) return 20; let d = 20; const L = c.roads;
  for (let i = 0; i < L.length; i++) { const S = L[i]; let e = 1e9, b = null, lat = 0; for (let k = 0; k < S.length; k++) { const g = S[k], dx = x - g.ax, dz = z - g.az; let t = dx * g.ux + dz * g.uz; t = t < 0 ? 0 : t > g.l ? g.l : t; const q = hypot(dx - g.ux * t, dz - g.uz * t); if (q < e) { e = q; b = g; lat = dx * g.uz - dz * g.ux; } } // lat > 0: left of the road
    const w = lat > 0 ? b.lw : b.rw; if (e - w < d) { d = e - w; if (out) { out.r = b.r; out.left = lat > 0; out.lat = lat; out.w = w - b.half; } } }
  return d;
}
/** signed distance to the edge of the nearest foot way: lanes, alleys behind the yards, passages between the houses */
export function laneDist(x, z, out) { const c = cell(x, z); let d = 20; if (!c) return d; for (let i = 0; i < c.feet.length; i++) { const g = c.feet[i], e = segDist(g, x, z) - g.half; if (e < d) { d = e; if (out) { out.lane = g.r; } } } for (let i = 0; i < c.areas.length; i++) { const a = c.areas[i]; if (!a.way) continue; const e = polyDist(a.P, x, z) - a.grow; if (e < d) { d = e; if (out) out.lane = a; } } return d; }
const KO = {};
/** how far the paving of a pavement reaches under the houses beside it; at the water it ends under the timber */
export const under = (x, z) => { KO.r = null; const b = bandDist(x, z, KO), k = KO.r && (KO.left ? KO.r.lk : KO.r.rk); return b - (k === 'quay' || k === 'bridge' ? .16 : UNDER); };
/** below 0: ground a person may walk on without opening a gate */
export const walkDist = (x, z) => min(bandDist(x, z), laneDist(x, z));

// ---------------------------------------------------------------- areas: { P, surf, way: open to all }
export const AREAS = []; const area = (P, surf, way = false, id = '') => { const a = { P, surf, way, id, grow: way && !/^(way|alley)_/.test(id) ? .16 : 0 /* such a place joins the pavement without a slit */ }; AREAS.push(a); const xs = P.map(p => p[0]), zs = P.map(p => p[1]); each(min(...xs) - 6, max(...xs) + 6, min(...zs) - 6, max(...zs) + 6, c => c.areas.push(a)); return a; };
for (const a of ALLEYS) area(a.P, SURF.SETTS, true, a.id); for (const a of PASSAGES) area(a.P, SURF.CONCRETE, true, a.id);
export const OPEN = ['lot', 'quay_boxing_forecourt', 'chapel_forecourt'];   // plots without a fence to the street
for (const p of PLOTS) { if (p.present) continue; if (OPEN.includes(p.id)) area(p.P, p.id === 'lot' ? SURF.GRAVEL : SURF.CONCRETE, true, p.id); else if (p.notch) area(p.notch, SURF.CONCRETE, true, p.id + '_yard'); else if (!p.building && !p.on_quay_apron && p.id !== 'tea_stall') area(p.P, { allotments: SURF.GRASS, iveson_yard: SURF.GRAVEL }[p.id] ?? SURF.CONCRETE, false, p.id); }
for (const [id, , deep, , garden] of MADE.homes) { const F = front(plot[id]), q = (u, w) => [F.x + F.rx * u + F.nx * w, F.z + F.rz * u + F.nz * w]; if (deep > 1 && !garden) area([q(-.1, -F.d - deep - .1), q(F.w + .1, -F.d - deep - .1), q(F.w + .1, -F.d + .3), q(-.1, -F.d + .3)], SURF.CONCRETE, false, 'yard_' + id); }   // yards of the terraces are paved, gardens of the villas are not
{ const a = front(plot.bp_chippy), b = front(plot.bp_house_5), q = (F, u, w) => [F.x + F.rx * u + F.nx * w, F.z + F.rz * u + F.nz * w]; area([q(a, -.6, 0), q(a, -.6, -9), q(b, b.w, -9), q(b, b.w, 0)], SURF.CONCRETE, false, 'bp_sides'); }   // the slits between the houses of Back Parade
if (!plot.dock_gate.present) area([[99.6, 455], [112.2, 455], [112.2, 459], [99.6, 459]], SURF.SETTS, true, 'dock_mouth');
// the corner of pavement between Quay Street's last house and Back Parade
area((EVENING ? [[127.2, 54.6], [127.2, 56.4], [154, 60], [154, 58.24]] : [[125.0, 50.5], [125.0, 52.4], [133.125, 54.3], [133.125, 50.5]]).map(p => at(...p)), SURF.PAVING, true, 'corner');
// on the map the houses at the foot of Quay Street stand a metre behind The Quay's pavement: that metre is paved too
for (const q of [[[62.6, 6.4], [EVENING ? 94.5 : 115, 6.4], [EVENING ? 94.5 : 115, 7.5], [63.353, 7.5]], EVENING ? [[161.7, 6.4], [162.6, 6.4], [162.6, 7.5], [161.7, 7.5]] : [[125, 6.4], [149.6, 6.4], [148.75, 7.5], [125, 7.5]]]) area(q.map(p => at(...p)), SURF.PAVING, true, 'margin');
area([[-105.6, 458.9], [-98, 458.9], [-98, 459.4], [-105.6, 459.4]], SURF.SETTS, false, 'dock_corner');

// ---------------------------------------------------------------- dropped kerbs: where a car or a barrow goes in
export const DROPS = []; { const drop = (x, z, w, why) => { const o = { x, z, w, why }; DROPS.push(o); each(x - w - 5, x + w + 5, z - w - 5, z + w + 5, c => c.drops.push(o)); };
  for (const d of DOORS) if (d.vehicle_access || /loading|garage|yard_gate/.test(d.kind)) { const b = bandDist(d.x, d.z); if (b < 1.2 || d.id === 'd_cold_yard') { const y = d.id === 'd_cold_yard' ? [256.5, 248] : [d.x, d.z]; drop(...y, d.id === 'd_cold_yard' ? 5.5 : d.id === 'd_lot_gate' ? 4 : /yard_gate/.test(d.kind) && !d.vehicle_access ? 1.2 : 2.6, d.id); } }
  for (const g of FOOT) for (const [x, z] of [[g.ax, g.az], [g.ax + g.ux * g.l, g.az + g.uz * g.l]]) if (kerbDist(x, z) < 3) drop(x, z, g.half + .1, g.r.id); }

// ---------------------------------------------------------------- hollows where the rain stands: along the gutters, seeded, none in a junction
export const DIPS = []; { let s = 19901015; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (const g of SEGS) for (let t = 9 + rnd() * 9; t < g.l - 9; t += 13 + rnd() * 16) { const side = rnd() < .5 ? 1 : -1, gutter = rnd() < .72, o = side * (gutter ? g.half - .62 : g.half * (.2 + .4 * rnd())), rx = gutter ? 2.6 + 3 * rnd() : 1.8 + 1.8 * rnd(), rz = gutter ? .7 + .25 * rnd() : .4 + .25 * rnd(), dep = gutter ? .017 + .012 * rnd() : .011 + .005 * rnd(), x = g.ax + g.ux * t + g.uz * o, z = g.az + g.uz * t - g.ux * o; if (CORNER.some(q => hypot(q[0] - x, q[1] - z) < 14) || EVENING && x > STRETCH.x0 - 8 && x < STRETCH.x1 + 6 && abs(z - 28) < 8) continue; const d = [x, z, rx, rz, dep, g.ux, g.uz]; DIPS.push(d); each(x - rx, x + rx, z - rx, z + rx, c => c.dips.push(d)); } }
export function dip(x, z) { const c = cell(x, z); if (!c) return 0; let v = 0; for (let i = 0; i < c.dips.length; i++) { const d = c.dips[i], X = x - d[0], Z = z - d[1], a = (X * d[5] + Z * d[6]) / d[2], b = (X * d[6] - Z * d[5]) / d[3], r = 1 - a * a - b * b; if (r > 0) v += d[4] * r * r; } return v; }

// ---------------------------------------------------------------- the lie of the land: every road brings its own heights, the ground between takes them by nearness. Laid down once on a 2 m net
const prof = (r, s) => { let v = 0; for (let k = -2; k <= 2; k++) { const q = max(0, min(r.S[r.S.length - 1], s + k * 1.6)), H = r.H; let i = 1; while (i < H.length - 1 && q > H[i][0]) i++; const [a, p] = H[i - 1], [b, e] = H[i]; v += p + (e - p) * max(0, min(1, (q - a) / (b - a || 1))); } return v / 5; };
const G = 2, GX = Math.round((BOX.x1 - BOX.x0) / G) + 1, GZ = Math.round((BOX.z1 - BOX.z0) / G) + 1, NET = new Float32Array(GX * GZ);
{ const extra = EVENING ? [{ ax: -85, az: -2, ux: 1, uz: 0, l: 43, h: 1.15, half: 2 }] : []; // the back lane of the present street lies 1.2 m up
  for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const x = BOX.x0 + i * G, z = BOX.z0 + j * G; let a = 0, w = 0; for (const g of SEGS) { let t = (x - g.ax) * g.ux + (z - g.az) * g.uz; t = t < 0 ? 0 : t > g.l ? g.l : t; const d = max(0, hypot(x - g.ax - g.ux * t, z - g.az - g.uz * t) - g.half - 2.1), k = 1 / ((d * d + 2) * (d * d + 2)); a += k * prof(g.r, g.s + t); w += k; } for (const g of extra) { const t = max(0, min(g.l, x - g.ax)), d = max(0, hypot(x - g.ax - t, z - g.az) - g.half), k = 1 / ((d * d + 2) * (d * d + 2)); a += k * g.h; w += k; } NET[j * GX + i] = a / w; } }
export function base(x, z) { let a = (x - BOX.x0) / G, b = (z - BOX.z0) / G; a = a < 0 ? 0 : a > GX - 1.001 ? GX - 1.001 : a; b = b < 0 ? 0 : b > GZ - 1.001 ? GZ - 1.001 : b; const i = floor(a), j = floor(b), k = j * GX + i, u = a - i, v = b - j; return (NET[k] * (1 - u) + NET[k + 1] * u) * (1 - v) + (NET[k + GX] * (1 - u) + NET[k + GX + 1] * u) * v; }

const CUT = EVENING && area([[-93.1, 18.9], [-91.1, 21], [-93.1, 21]], SURF.PAVING, true, 'way_cut_corner');   // before the door in the cut corner of the shop at the foot of the present street
/** in the kept piece of the present street its own numbers count; along its two open ends 2 m of passing over */
const kept = (x, z) => { if (!(EVENING && z > STRETCH.z0 - 1 && z < STRETCH.z1 && x > STRETCH.x0 && x < STRETCH.x1 + 2)) return 0; const w = min(1, (x - STRETCH.x0) / 1.5, (STRETCH.x1 + 2 - x) / 2, z - STRETCH.z0 + 1); if (x > -49.8 && z > 62.2) return 0; return z > 35.5 && x > -46.3 + (z - 35.5) * .1374 ? w * max(0, 1 - (z - 35.5) / 3) : w; };   // beside the store's long wall the pavement already climbs with Back Parade
/** the present street's height; where its pavement lies in the road of the Hook now (the rounded corners) its road goes on at the level it had at the kerb */
const old = (x, z, d) => { const n = NOW.bare(x, z); if (d >= K.KERB_W || NOW.surface(x, z) === SURF.ROAD || abs(z - 28) > 9) return n; const r = NOW.bare(x, z < 28 ? 23.56 : 32.44); return d <= 0 ? r : (z < 28 ? z < 23.28 : z > 32.72) ? r + (n - r) * sm(0, K.KERB_W, d) : n; };
/** the street line without crown, kerb and dips */
export const streetH = (x, z) => base(x, z);
const OUT = {};
/** height without anything built on it. In the water: the bed */
export function bare(x, z) {
  const c = cell(x, z); if (c) for (let i = 0; i < c.wet.length; i++) if (polyDist(c.wet[i].P, x, z) < 0) return K.BED;
  let y = base(x, z) + .006 * Math.sin(.62 * x + 1.1 * Math.sin(.21 * z)) + .005 * Math.sin(.93 * x - .41 * z + 2); const d = kerbDist(x, z); let v;
  if (d <= 0) { const u = d < -3 ? 0 : 1 + d / 3; v = K.CROWN * (1 - u * u) - dip(x, z); }
  else { let k = K.KERB; if (c) for (let i = 0; i < c.drops.length; i++) { const q = c.drops[i], e = hypot(x - q.x, z - q.z); if (e < q.w + 5) { bandDist(x, z, OUT); const r = OUT.r, s = r ? along(r, x, z) - along(r, q.x, q.z) : e; k = min(k, .025 + (K.KERB - .025) * sm(q.w, q.w + 1, abs(s))); } }
    if (d < K.KERB_W) v = k * sm(0, K.KERB_W, d) - dip(x, z); else { const f = min(1, (d - K.KERB_W) / 2), top = K.KERB + K.FALL * 2; v = k + (top - k) * f; const l = d > 2.6 ? laneDist(x, z) : 9; if (l < 0) v -= .03 * min(1, -l / .4); } }
  y += v; const w = kept(x, z); return w > 0 ? y + (old(x, z, d) - y) * w : y;
}
const along = (r, x, z) => { const [ax, az] = r.P[0], [bx, bz] = r.P[r.P.length - 1], l = hypot(bx - ax, bz - az); return ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l; };
/** what feet and wheels stand on. Steps and floors that are built come in here (layout.js) */
export function height(x, z) { const w = kept(x, z); if (w >= 1 && kerbDist(x, z) >= K.KERB_W) return NOW.height(x, z); for (let i = 0; i < RAISED.length; i++) { const q = RAISED[i]; if (abs(x - q.x) < q.r && abs(z - q.z) < q.r) { const h = q.f(x, z); if (h !== null) return h; } } return bare(x, z); }
/** places built up over the ground: { x, z, r = half the box it is in, f(x, z) = height or null } */
export const RAISED = [];
export function surface(x, z) {
  if (CUT && x < -91 && z > 18.8 && z < 21.1 && polyDist(CUT.P, x, z) < UNDER) return SURF.PAVING; if (kept(x, z) > .5) return NOW.surface(x, z); if (kerbDist(x, z) < 0) return SURF.ROAD; OUT.lane = null; if (laneDist(x, z, OUT) < UNDER && bandDist(x, z) > 0) return OUT.lane.surf ?? (OUT.lane.id === 'ginnel' ? SURF.PAVING : OUT.lane.id === 'yards_lane' ? SURF.SETTS : SURF.CONCRETE);
  if (under(x, z) < 0 && (bandDist(x, z, OUT), true)) return (OUT.left ? OUT.r.lk : OUT.r.rk) === 'quay' ? SURF.SETTS : SURF.PAVING; const c = cell(x, z); if (c) for (let i = 0; i < c.areas.length; i++) if (polyDist(c.areas[i].P, x, z) < 0) return c.areas[i].surf; return SURF.GRASS;
}
const E = .012;
export function ground(x, z, out) { const h = height(x, z); let nx = (height(x - E, z) - height(x + E, z)) / (2 * E), nz = (height(x, z - E) - height(x, z + E)) / (2 * E); const l = 1 / sqrt(nx * nx + 1 + nz * nz); out.h = h; out.nx = nx * l; out.ny = l; out.nz = nz * l; out.s = surface(x, z); return out; }

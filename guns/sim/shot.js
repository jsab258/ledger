// shot.js - where a shot goes and what it does on its way. No dice about hitting: a bullet flies along the barrel until something
// stops it. What a wall lets through is COVER.md's table (guns.json, cover); a man is the same bones one sees (body/).
import { N } from './num.js';
import { D2R, clamp, hyp } from './util.js';
import { J } from '../../src/body.js';

const [ph, pe, ch, nk, hd, cr] = [J.pelvis, J.spine, J.chest, J.neck, J.head, J.crown];
/** which bones carry which zone: [zone, from joint, to joint, radius, side shift at a, side shift at b, lift a, lift b] */
const PARTS = [
  ['head', hd, cr, 0.098, 0, 0, 0.03, -0.085], ['neck', nk, hd, 0.062, 0, 0, 0.02, 0],
  ['body', ph, ch, 0.108, 0.082, 0.074, -0.08, 0.03], ['body', ph, ch, 0.108, -0.082, -0.074, -0.08, 0.03], ['body', ch, nk, 0.088, 0.07, 0.045, 0.02, -0.03], ['body', ch, nk, 0.088, -0.07, -0.045, 0.02, -0.03],
  ['armL', J.armL, J.foreL, 0.047], ['armL', J.foreL, J.handL, 0.043], ['armL', J.handL, J.fingL, 0.042], ['armR', J.armR, J.foreR, 0.047], ['armR', J.foreR, J.handR, 0.043], ['armR', J.handR, J.fingR, 0.042],
  ['legL', J.thighL, J.shinL, 0.106, 0.030, 0.018], ['legL', J.shinL, J.footL, 0.064, 0.012, 0], ['legL', J.footL, J.toeL, 0.045], ['legR', J.thighR, J.shinR, 0.106, -0.030, -0.018], ['legR', J.shinR, J.footR, 0.064, -0.012, 0], ['legR', J.footR, J.toeR, 0.045],
];
const PART = { head: 'head', neck: 'head', body: 'body', armL: 'arm', armR: 'arm', legL: 'leg', legR: 'leg' };
export const part = z => PART[z] || z;
/** the zones of a body as it stands this moment, out of its joints */
export function zones(P) {
  const ax = P[3 * J.armL] - P[3 * J.armR], ay = P[3 * J.armL + 1] - P[3 * J.armR + 1], az = P[3 * J.armL + 2] - P[3 * J.armR + 2], l = hyp(ax, ay, az) || 1, ux = ax / l, uy = ay / l, uz = az / l, o = [];
  for (const [z, a, b, r, sa = 0, sb = 0, la = 0, lb = 0] of PARTS) { let bx = P[3 * b] - P[3 * a], by = P[3 * b + 1] - P[3 * a + 1], bz = P[3 * b + 2] - P[3 * a + 2]; const L = hyp(bx, by, bz) || 1; bx /= L; by /= L; bz /= L; o.push([z, P[3 * a] + ux * sa + bx * la, P[3 * a + 1] + uy * sa + by * la, P[3 * a + 2] + uz * sa + bz * la, P[3 * b] + ux * sb + bx * lb, P[3 * b + 1] + uy * sb + by * lb, P[3 * b + 2] + uz * sb + bz * lb, r]); }
  return o;
}
/** how far along a ray it enters a round-ended rod; -1 when it passes by */
export function rod(ox, oy, oz, dx, dy, dz, q) {
  const ax = q[1], ay = q[2], az = q[3], bx = q[4] - ax, by = q[5] - ay, bz = q[6] - az, r = q[7], mx = ox - ax, my = oy - ay, mz = oz - az, bb = bx * bx + by * by + bz * bz, bd = bx * dx + by * dy + bz * dz, bm = bx * mx + by * my + bz * mz, dm = dx * mx + dy * my + dz * mz, mm = mx * mx + my * my + mz * mz;
  let best = -1; const a = bb - bd * bd, b = bb * dm - bm * bd, c = bb * mm - bm * bm - r * r * bb; if (a > 1e-9) { const h = b * b - a * c; if (h >= 0) { const t = (-b - Math.sqrt(h)) / a, y = bm + t * bd; if (t >= 0 && y > 0 && y < bb) return t; } }
  for (const [x, y, z] of [[mx, my, mz], [mx - bx, my - by, mz - bz]]) { const B = x * dx + y * dy + z * dz, C = x * x + y * y + z * z - r * r, h = B * B - C; if (h >= 0) { const t = -B - Math.sqrt(h); if (t >= 0 && (best < 0 || t < best)) best = t; } } return best;
}
/** a limb cut only at its rim: it stings, but the hand keeps what it holds and the leg still carries */
const rim = (P, zone, ox, oy, oz, dx, dy, dz, q) => { let m = 9; for (let i = 0; i <= 16; i++) { const k = i / 16, x = q[1] + (q[4] - q[1]) * k, y = q[2] + (q[5] - q[2]) * k, z = q[3] + (q[6] - q[3]) * k; m = Math.min(m, passes(ox, oy, oz, dx, dy, dz, 99, x, y, z)); } return m > q[7] * 0.86; };
/** nearest a straight piece (o + t d, t 0..L) comes to a point */
export const passes = (ox, oy, oz, dx, dy, dz, L, x, y, z) => { const t = clamp((x - ox) * dx + (y - oy) * dy + (z - oz) * dz, 0, L); return hyp(ox + dx * t - x, oy + dy * t - y, oz + dz * t - z); };
/** nearest the line comes to the middle line of the chest and head: how bad a hit in the trunk is */
function core(P, ox, oy, oz, dx, dy, dz, zone) {
  const a = zone === 'head' ? hd : pe, b = zone === 'head' ? cr : nk, ax = P[3 * a], ay = P[3 * a + 1], az = P[3 * a + 2], bx = P[3 * b] - ax, by = P[3 * b + 1] - ay, bz = P[3 * b + 2] - az; let best = 9; for (let i = 0; i <= 12; i++) { const k = i / 12, x = ax + bx * k, y = ay + by * k, z = az + bz * k; best = Math.min(best, passes(ox, oy, oz, dx, dy, dz, 99, x, y, z)); } return best;
}
const along = (T, d) => { if (d <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (d <= T[i][0]) { const [a, u] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (d - a) / (b - a); } return T[T.length - 1][1]; };
const unit = d => { const l = hyp(d[0], d[1], d[2]); d[0] /= l; d[1] /= l; d[2] /= l; return d; };
/** bends a direction by a bell-shaped angle of spread a (radians) */
function bend(d, a, R) { if (!a) return d; const e = [R.bell() * a * 0.6, R.bell() * a * 0.6], h = hyp(d[0], d[2]) || 1e-6, rx = -d[2] / h, rz = d[0] / h, ux = -rz * d[1], uy = rz * d[0] - rx * d[2], uz = rx * d[1]; return unit([d[0] + rx * e[0] + ux * e[1], d[1] + uy * e[1], d[2] + rz * e[0] + uz * e[1]]); }

/** one bullet (or one bundle of pellets). w: { place, bodies, props, R }. Gives { path, hits, body } */
function fly(w, o, d, who, shot, max = 140) {
  const R = w.R, r = { path: [[...o]], hits: [], body: null, prop: [], d0: d }; let str = 3, gone = 0, last = null, n = 0; let x = o[0], y = o[1], z = o[2];
  for (; n < 9; n++) { // from one thing to the next; every bend starts a new straight piece
    const L = max - gone, things = w.place.through(x, y, z, d[0], d[1], d[2], L); let first = null; for (const t of things) { if (t.b === last || t.t1 < 0.004 || t.b.gone) continue; if (t.f < 0 && !t.b.hollow) { if (t.t1 < 0.3) continue; } first = t; break; }
    let tb = first ? first.t0 : L, body = null; for (const b of w.bodies) { if (b === who) continue; const P = b.P; if (passes(x, y, z, d[0], d[1], d[2], L, P[0], P[1], P[2]) > 1.25) continue; for (const q of b.zones()) { const t = rod(x, y, z, d[0], d[1], d[2], q); if (t >= 0 && t < tb) { tb = t; body = [b, q[0], q]; } } }
    let prop = null; for (const p of w.props) { if (p.gone || p === last) continue; const t = p.hit(x, y, z, d[0], d[1], d[2], tb); if (t >= 0 && t < tb) { tb = t; prop = p; body = null; } }
    let tg = d[1] < -1e-5 ? y / -d[1] : 1e9; if (tg < tb && tg < L) { x += d[0] * tg; z += d[2] * tg; y = 0; const cls = w.wet?.(x, z) ? 'water' : 'ground:' + (w.floor?.(x, z) || 'gravel'); r.path.push([x, 0, z]); r.hits.push({ x, y: 0, z, n: [0, 1, 0], cls, d: [...d], str, stop: true, far: gone + tg, flat: Math.abs(d[1]) < 0.17 }); return r; }
    x += d[0] * tb; y += d[1] * tb; z += d[2] * tb; gone += tb; r.path.push([x, y, z]); if (gone >= max - 0.01) return r;
    if (body) { r.body = { who: body[0], zone: body[1], str, x, y, z, d: [...d], far: gone, core: core(body[0].P, x - d[0] * tb, y - d[1] * tb, z - d[2] * tb, d[0], d[1], d[2], body[1]), graze: /^(arm|leg)/.test(body[1]) && rim(body[0].P, body[1], x - d[0] * tb, y - d[1] * tb, z - d[2] * tb, d[0], d[1], d[2], body[2]) }; return r; }
    if (prop) { r.prop.push({ prop, x, y, z, d: [...d], str, far: gone }); r.hits.push({ x, y, z, n: [-d[0], -d[1], -d[2]], cls: prop.cls, d: [...d], str, prop, far: gone }); last = prop; if (prop.stops) return r; str -= prop.less || 0; if (str <= 0) return r; continue; }
    // a wall of some kind
    const b = first.b, nm = first.f < 0 ? [-d[0], -d[1], -d[2]] : w.place.normal(b, first.f), C = N.cover[b.cls] || N.cover.masonry, sin = Math.abs(nm[0] * d[0] + nm[1] * d[1] + nm[2] * d[2]), hit = { x, y, z, n: nm, cls: b.cls, box: b, d: [...d], str, far: gone, face: first.f }; r.hits.push(hit); const g10 = sin < Math.sin(10 * D2R), g30 = !g10 && C.glance && sin < Math.sin(30 * D2R);
    if (g10) { hit.stop = true; hit.glance = true; const k = 2 * (nm[0] * d[0] + nm[1] * d[1] + nm[2] * d[2]); hit.off = unit([d[0] - nm[0] * k, d[1] - nm[1] * k, d[2] - nm[2] * k]); return r; }
    let go = true, less; const layers = b.hollow ? 2 : 1; for (let q = 0; q < layers && go; q++) {
      if (shot) { less = C.shot[gone <= 3 ? 0 : gone <= 5 ? 1 : 2]; if (less == null) go = false; } else { let p = C.rev; less = C.less; if (C.thick) { const k = b.thick ?? 40; if (k > C.thick[1]) p = 0; else if (k > C.thick[0]) { p = 0.5; less = 2; } } if (g30) { p /= 2; less++; } if (!(R() < p)) go = false; } if (go) { str -= less; if (str <= 0) go = false; } }
    if (!go) { hit.stop = true; if (!shot && b.cls === 'heavy_metal') hit.sparks = true; return r; }
    // out on the other side
    const out = Math.max(first.t1 - tb, 0.004); x += d[0] * out; y += d[1] * out; z += d[2] * out; gone += out; r.path.push([x, y, z]); r.hits.push({ x, y, z, n: [d[0], d[1], d[2]], cls: b.cls, box: b, d: [...d], str, out: true, far: gone }); d = bend([...d], C.bend * D2R * (shot ? 0.4 : 1), R); last = b; x += d[0] * 0.003; y += d[1] * 0.003; z += d[2] * 0.003;
  } return r;
}

/** fires: from the muzzle o along d. kind 'revolver' | 'sawnoff'. Says everything that came of it; changes nothing */
export function fire(w, o, d, kind, who = null) {
  const s = { kind, o: [...o], d: [...d], who, rays: [], hits: [], props: [], bodies: [], near: [] }, W = N.wounds; d = unit([...d]);
  if (kind === 'revolver') {
    const r = fly(w, o, d, who, false); s.rays.push(r); s.hits = r.hits; s.props = r.prop; const b = r.body; if (b) { const mortal = b.str >= 3 && (b.zone === 'body' && b.core < W.mortalRound || part(b.zone) === 'head' && b.core < W.headRound); s.bodies.push({ who: b.who, zone: b.zone, str: b.graze ? 1 : b.str, graze: b.graze, core: b.core, mortal, x: b.x, y: b.y, z: b.z, d: b.d, far: b.far }); }
  } else {
    const G = N.sawnoff, sum = new Map(), h = hyp(d[0], d[2]) || 1e-6, rx = -d[2] / h, rz = d[0] / h, ux = -rz * d[1], uy = rz * d[0] - rx * d[2], uz = rx * d[1], seen = new Set();
    for (let i = 0; i < G.pellets; i++) { // spread grows from the first metre on: offset a at 1 m beyond it
      const sd = G.spread / 4, a = w.R.bell() * sd, c = w.R.bell() * sd, ex = rx * a + ux * c, ey = uy * c, ez = rz * a + uz * c, r = fly(w, [o[0] - ex * G.from, o[1] - ey * G.from, o[2] - ez * G.from], unit([d[0] + ex, d[1] + ey, d[2] + ez]), who, true, 60); s.rays.push(r);
      for (const q of r.hits) { q.pellet = true; s.hits.push(q); } for (const p of r.prop) if (!seen.has(p.prop)) { seen.add(p.prop); p.count = 1; s.props.push(p); } else s.props.find(q => q.prop === p.prop).count++;
      if (r.body) { const b = r.body, k = along(W.shotPush, b.far) * (b.str >= 3 ? 1 : b.str === 2 ? 0.45 : 0.16); let e = sum.get(b.who); if (!e) sum.set(b.who, e = { z: {}, x: 0, y: 0, zz: 0, n: 0, far: b.far, d: b.d }); const q = part(b.zone) === 'head' ? 'head' : b.zone; e.z[q] = (e.z[q] || 0) + k; e.x += b.x; e.y += b.y; e.zz += b.z; e.n++; }
    }
    for (const [b, e] of sum) { const T = (e.z.body || 0) + (e.z.head || 0) * 1.6; let zone = 'body', v = T; for (const k in e.z) if (k !== 'body' && k !== 'head' && e.z[k] > v * 1.15) { zone = k; v = e.z[k]; } if (zone === 'body' && (e.z.head || 0) * 1.6 > (e.z.body || 0)) zone = 'head'; const str = v >= W.shotDown ? 3 : v >= W.shotHurt ? 2 : v >= W.shotSting ? 1 : 0; if (!str) continue;
      const mid = core(b.P, o[0], o[1], o[2], d[0], d[1], d[2], 'body'), mortal = str === 3 && (zone === 'body' || zone === 'head') && mid < along(W.mortalShot, e.far); s.bodies.push({ who: b, zone, str, mortal, x: e.x / e.n, y: e.y / e.n, z: e.zz / e.n, d: e.d, far: e.far, load: v }); }
  }
  // whom it went close by
  const path = kind === 'revolver' ? s.rays[0].path : [[...o], s.rays.reduce((m, r) => { const e = r.path[r.path.length - 1]; const l = hyp(e[0] - o[0], e[1] - o[1], e[2] - o[2]); return l > m[1] ? [e, l] : m; }, [o, 0])[0]]; s.path = path;
  for (const b of w.bodies) { if (b === who || s.bodies.some(q => q.who === b)) continue; let m = 9, side = 0; for (let i = 1; i < path.length; i++) { const A = path[i - 1], B = path[i], l = hyp(B[0] - A[0], B[1] - A[1], B[2] - A[2]); if (l < 1e-6) continue; const e = [(B[0] - A[0]) / l, (B[1] - A[1]) / l, (B[2] - A[2]) / l]; for (const j of [hd, ch]) m = Math.min(m, passes(A[0], A[1], A[2], e[0], e[1], e[2], l, b.P[3 * j], b.P[3 * j + 1], b.P[3 * j + 2])); } if (m < N.men.missFarAt) s.near.push({ who: b, m }); }
  return s;
}
export { along };

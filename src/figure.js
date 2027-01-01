// figure.js - the plain grey figure. A clay body grown round a table of joints: rounded cones melted together,
// turned into one skin, and hung on the joints. Same figure for the code and for a recording.
import { J, NJ, PARENT } from './body.js';
import { ypr, mul, rot } from './walker.js';

const D2R = Math.PI / 180;

/** Pose in which the skin is made: arms and legs a little apart so that nothing melts together that should not. */
export function bindPose(b) {
  const P = new Float64Array(NJ * 3), Q = new Float64Array(NJ * 4), q = new Float64Array(4), v = new Float64Array(3);
  for (let j = 0; j < NJ; j++) {
    let roll = 0; if (j >= J.armL && j <= J.fingL) roll = 42; if (j >= J.armR && j <= J.fingR) roll = -42;
    if (j === J.thighL || j === J.shinL) roll = 7; if (j === J.thighR || j === J.shinR) roll = -7;
    ypr(q, 0, 0, roll * D2R); Q.set(q, 4 * j);
    const p = PARENT[j]; if (p < 0) { P[1] = b.standH; continue; }
    rot(v, Q.subarray(4 * p, 4 * p + 4), b.off[3 * j], b.off[3 * j + 1], b.off[3 * j + 2]); for (let k = 0; k < 3; k++) P[3 * j + k] = P[3 * p + k] + v[k];
  }
  return { P, Q };
}

/** The shape: rounded cones in the frame of a joint: from a to b, thickness ra to rb, flattened by fx (sideways) and fz (depth). */
function shape(b, o = {}) {
  const g = o.girth ?? 1, bel = o.belly ?? 0, hips = o.hips ?? 1, sh = o.shoulders ?? 1, bust = o.bust ?? 0, m = o.limb ?? 1, H = b.height / 1.8, hw = b.hipHalf, off = b.off;
  const L = [], k3 = j => [off[3 * j], off[3 * j + 1], off[3 * j + 2]];
  const cone = (j, a, c, ra, rb, fx = 1, fz = 1, k = 0.022) => L.push({ j, a, b: c, ra, rb, fx, fz, k });
  const sp = k3(J.spine), lo = k3(J.loin), ch = k3(J.chest), nk = k3(J.neck), hd = k3(J.head);
  // trunk
  const w = g * H;
  cone(J.pelvis, [-0.058 * hips * H, 0.030, -0.012], [0.058 * hips * H, 0.030, -0.012], 0.104 * w, 0.104 * w, 1, 1, 0.04);
  for (const s of [1, -1]) cone(J.pelvis, [s * 0.062 * hips * H, -0.020, -0.045], [s * 0.060 * hips * H, 0.045, -0.040], 0.080 * w * hips, 0.074 * w, 1, 1, 0.03);
  cone(J.spine, [-0.050 * H, 0.055, 0.006 + bel * 0.02], [0.050 * H, 0.055, 0.006 + bel * 0.02], (0.100 + bel * 0.030) * w, (0.100 + bel * 0.030) * w, 1, 1, 0.05);
  if (bel) cone(J.spine, [0, 0.035, 0.050 + bel * 0.045], [0, 0.120, 0.045 + bel * 0.035], (0.085 + bel * 0.045) * w, (0.080 + bel * 0.035) * w, 1.15, 1, 0.05);
  cone(J.loin, [-0.054 * H * sh, 0.070, 0.004], [0.054 * H * sh, 0.070, 0.004], (0.100 + bel * 0.018) * w, (0.100 + bel * 0.018) * w, 1, 1, 0.05);
  cone(J.chest, [-0.070 * H * sh, 0.030, 0.004], [0.070 * H * sh, 0.030, 0.004], 0.108 * w, 0.108 * w, 1, 1, 0.05);
  cone(J.chest, [-0.090 * H * sh, 0.092, -0.010], [0.090 * H * sh, 0.092, -0.010], 0.078 * w, 0.078 * w, 1, 1, 0.05);
  for (const s of [1, -1]) {
    cone(J.chest, [s * 0.070 * H * sh, 0.035 - bust * 0.02, 0.058 + bust * 0.022], [s * 0.060 * H * sh, 0.050 - bust * 0.02, 0.050 + bust * 0.020], (0.056 + bust * 0.012) * w, (0.056 + bust * 0.012) * w, 1, 1, 0.04);
    cone(J.chest, [0, nk[1] + 0.010, nk[2] - 0.012], [s * 0.125 * H * sh, 0.118, -0.022], 0.050 * w, 0.034 * w, 1, 1, 0.04);       // from neck to shoulder
    const jc = s > 0 ? J.clavL : J.clavR, a = k3(jc + 1);
    cone(jc, [a[0] * 0.45, a[1] - 0.030, a[2] * 0.6], [a[0] * 0.94, a[1] - 0.014, a[2] * 0.9], 0.060 * w, 0.050 * w, 1, 1, 0.04);
  }
  // neck and head
  cone(J.neck, [0, -0.012, -0.004], [0, hd[1] * 0.9, hd[2] * 0.9 - 0.004], 0.060 * H * (1 + (g - 1) * 0.6), 0.055 * H * (1 + (g - 1) * 0.5), 1, 1, 0.03);
  const hs = (o.head ?? 1) * Math.pow(H, 0.5);
  cone(J.head, [0, 0.098 * hs, 0.012 * hs], [0, 0.092 * hs, 0.034 * hs], 0.084 * hs, 0.082 * hs, 0.92, 1, 0.02);
  cone(J.head, [0, 0.050 * hs, 0.040 * hs], [0, 0.002 * hs, 0.066 * hs], 0.062 * hs, 0.036 * hs, 0.94, 1, 0.03);
  cone(J.head, [0, 0.070 * hs, 0.112 * hs], [0, 0.042 * hs, 0.126 * hs], 0.007 * hs, 0.011 * hs, 1, 1, 0.010);
  for (const s of [1, -1]) cone(J.head, [s * 0.077 * hs, 0.072 * hs, 0.014 * hs], [s * 0.079 * hs, 0.040 * hs, 0.018 * hs], 0.013 * hs, 0.009 * hs, 0.6, 1.1, 0.008);
  if (o.hair) { cone(J.head, [0, 0.105 * hs, 0.000], [0, 0.050 * hs, -0.022 * hs], 0.094 * hs, 0.080 * hs, 1, 1, 0.02); }
  // arms
  const ua = b.uarm, fa = b.farm;
  for (const s of [1, -1]) {
    const j = s > 0 ? J.armL : J.armR, t = m * H;
    cone(j, [0, 0.004, 0], [s * 0.004, -ua * 0.42, 0], 0.052 * t, 0.046 * t); cone(j, [s * 0.004, -ua * 0.42, 0.002], [0, -ua, 0], 0.046 * t, 0.037 * t);
    cone(j + 1, [0, 0, 0], [0, -fa * 0.28, 0.003], 0.037 * t, 0.041 * t); cone(j + 1, [0, -fa * 0.28, 0.003], [0, -fa, 0], 0.041 * t, 0.026 * t, 0.94, 1.06);
  }
  // legs and shoes
  for (const s of [1, -1]) {
    const j = s > 0 ? J.thighL : J.thighR, t = (0.5 + 0.5 * g) * H * (o.leg ?? 1), a = b.thigh, c = b.shin;
    cone(j, [s * 0.000, -0.020, -0.004], [0, -a * 0.45, 0.004], 0.084 * t, 0.070 * t, 1, 1, 0.03); cone(j, [0, -a * 0.45, 0.004], [0, -a, 0.004], 0.070 * t, 0.050 * t, 1, 1, 0.03);
    cone(j + 1, [0, 0, 0.004], [0, -c * 0.30, -0.014], 0.050 * t, 0.055 * t, 1, 1, 0.03); cone(j + 1, [0, -c * 0.30, -0.014], [0, -c * 0.97, -0.004], 0.055 * t, 0.036 * t, 1, 1, 0.03);
    const A = b.ankle, hb = b.heelBack, bl = b.ball, q = H;
    cone(j + 2, [0, -0.010, -0.006], [0, -A + 0.040 * q, -hb + 0.040 * q], 0.040 * q, 0.036 * q, 0.95, 1, 0.02);
    cone(j + 2, [0, -A + 0.034 * q, -hb + 0.036 * q], [s * 0.004, -A + 0.034 * q, bl], 0.034 * q, 0.036 * q, 1.12, 1, 0.02);
    cone(j + 2, [0, -0.020, 0.010], [s * 0.003, -A + 0.044 * q, bl * 0.86], 0.036 * q, 0.028 * q, 1.1, 1, 0.03);
    const u = b.ballH; cone(j + 3, [s * 0.004, -u + 0.032 * q, 0], [s * 0.000, -u + 0.026 * q, b.toeLen - 0.030 * q], 0.035 * q, 0.028 * q, 1.2, 1, 0.015);
  }
  return L;
}

export function coneDist(p, x, y, z) {                       // rounded cone, flattened in its joint's frame
  const { a, b, ra, rb, fx, fz } = p; const ix = 1 / fx, iz = 1 / fz; x *= ix; z *= iz;
  const ax = a[0] * ix, ay = a[1], az = a[2] * iz, bx = b[0] * ix - ax, by = b[1] - ay, bz = b[2] * iz - az, px = x - ax, py = y - ay, pz = z - az;
  const l2 = bx * bx + by * by + bz * bz, rr = ra - rb, a2 = l2 - rr * rr, il = 1 / Math.max(l2, 1e-9), yy = px * bx + py * by + pz * bz, zz = yy - l2;
  const qx = px * l2 - bx * yy, qy = py * l2 - by * yy, qz = pz * l2 - bz * yy, x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2, k = Math.sign(rr) * rr * rr * x2;
  let d; if (Math.sign(zz) * a2 * z2 > k) d = Math.sqrt(x2 + z2) * il - rb; else if (Math.sign(yy) * a2 * y2 < k) d = Math.sqrt(x2 + y2) * il - ra; else d = (Math.sqrt(x2 * a2 * il) + yy * rr) * il - ra;
  return d * Math.min(fx, fz, 1);
}

/** Skin: { pos, nor, idx, si, sw, bind } */
export function makeSkin(b, build = {}, cell = 0.0125) {
  const { P, Q } = bindPose(b), prims = shape(b, build), iq = [];
  for (let j = 0; j < NJ; j++) iq.push([-Q[4 * j], -Q[4 * j + 1], -Q[4 * j + 2], Q[4 * j + 3]]);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], v = new Float64Array(3);
  for (const p of prims) {
    p.box = [[1e9, 1e9, 1e9], [-1e9, -1e9, -1e9]]; const R = Math.max(p.ra, p.rb) * Math.max(p.fx, p.fz, 1) + 0.035;
    for (const e of [p.a, p.b]) { rot(v, Q.subarray(4 * p.j, 4 * p.j + 4), e[0], e[1], e[2]); for (let k = 0; k < 3; k++) { const w = P[3 * p.j + k] + v[k]; p.box[0][k] = Math.min(p.box[0][k], w - R); p.box[1][k] = Math.max(p.box[1][k], w + R); } }
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p.box[0][k]); hi[k] = Math.max(hi[k], p.box[1][k]); }
  }
  lo[1] = Math.max(lo[1], -0.03);
  const n = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / cell) + 2), F = new Float32Array(n[0] * n[1] * n[2]).fill(1), id = (x, y, z) => x + n[0] * (y + n[1] * z);
  const loc = new Float64Array(3), distP = (p, x, y, z) => { const j = p.j; rot(loc, iq[j], x - P[3 * j], y - P[3 * j + 1], z - P[3 * j + 2]); return coneDist(p, loc[0], loc[1], loc[2]); };
  const smin = (a, d, k) => { const h = Math.max(k - Math.abs(a - d), 0) / k; return Math.min(a, d) - h * h * k * 0.25; };
  for (const p of prims) {
    const a = [0, 1, 2].map(k => Math.max(0, Math.floor((p.box[0][k] - lo[k]) / cell))), c = [0, 1, 2].map(k => Math.min(n[k] - 1, Math.ceil((p.box[1][k] - lo[k]) / cell)));
    for (let z = a[2]; z <= c[2]; z++) for (let y = a[1]; y <= c[1]; y++) for (let x = a[0]; x <= c[0]; x++) { const i = id(x, y, z); F[i] = smin(F[i], distP(p, lo[0] + x * cell, lo[1] + y * cell, lo[2] + z * cell), p.k); }
  }
  // flat soles
  for (let y = 0; y < n[1]; y++) { const h = lo[1] + y * cell; if (h > 0.02) break; for (let z = 0; z < n[2]; z++) for (let x = 0; x < n[0]; x++) { const i = id(x, y, z); F[i] = Math.max(F[i], -(h - 0.001)); } }
  // skin through the zero of the field: one point a cell, joined over every edge that crosses it
  const vi = new Int32Array(F.length).fill(-1), pos = [], idx = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], cf = new Float64Array(8);
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) {
    let m = 0; for (let q = 0; q < 8; q++) { cf[q] = F[id(x + (q & 1), y + ((q >> 1) & 1), z + (q >> 2))]; if (cf[q] < 0) m++; } if (!m || m === 8) continue;
    let sx = 0, sy = 0, sz = 0, c = 0; for (const [a, d] of E) { const fa = cf[a], fd = cf[d]; if ((fa < 0) === (fd < 0)) continue; const t = fa / (fa - fd); sx += (a & 1) + t * ((d & 1) - (a & 1)); sy += ((a >> 1) & 1) + t * (((d >> 1) & 1) - ((a >> 1) & 1)); sz += (a >> 2) + t * ((d >> 2) - (a >> 2)); c++; }
    vi[id(x, y, z)] = pos.length / 3; pos.push(lo[0] + (x + sx / c) * cell, lo[1] + (y + sy / c) * cell, lo[2] + (z + sz / c) * cell);
  }
  const quad = (a, c, d, e, f) => { if (a < 0 || c < 0 || d < 0 || e < 0) return; if (f) idx.push(a, c, d, a, d, e); else idx.push(a, d, c, a, e, d); };
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) {
    const i = id(x, y, z), s = F[i] < 0;
    if (s !== F[id(x + 1, y, z)] < 0) quad(vi[id(x, y - 1, z - 1)], vi[id(x, y, z - 1)], vi[id(x, y, z)], vi[id(x, y - 1, z)], s);
    if (s !== F[id(x, y + 1, z)] < 0) quad(vi[id(x - 1, y, z - 1)], vi[id(x - 1, y, z)], vi[id(x, y, z)], vi[id(x, y, z - 1)], s);
    if (s !== F[id(x, y, z + 1)] < 0) quad(vi[id(x - 1, y - 1, z)], vi[id(x, y - 1, z)], vi[id(x, y, z)], vi[id(x - 1, y, z)], s);
  }
  // smooth: a few rounds of averaging with the neighbours, volume kept
  const nv = pos.length / 3, X = Float64Array.from(pos), S = new Float64Array(nv * 3), C = new Float64Array(nv);
  const near = new Set(); for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k], c = idx[i + (k + 1) % 3]; near.add(a < c ? a * nv + c : c * nv + a); }
  const ed = [...near].map(e => [Math.floor(e / nv), e % nv]);
  for (const lam of [0.5, -0.52, 0.5, -0.52, 0.5, -0.52]) { S.fill(0); C.fill(0); for (const [a, c] of ed) { for (let k = 0; k < 3; k++) { S[3 * a + k] += X[3 * c + k]; S[3 * c + k] += X[3 * a + k]; } C[a]++; C[c]++; } for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) X[3 * i + k] += lam * (S[3 * i + k] / C[i] - X[3 * i + k]); }
  const nor = new Float32Array(nv * 3); for (let i = 0; i < idx.length; i += 3) { const a = 3 * idx[i], c = 3 * idx[i + 1], d = 3 * idx[i + 2], ux = X[c] - X[a], uy = X[c + 1] - X[a + 1], uz = X[c + 2] - X[a + 2], wx = X[d] - X[a], wy = X[d + 1] - X[a + 1], wz = X[d + 2] - X[a + 2], nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; for (const e of [a, c, d]) { nor[e] += nx; nor[e + 1] += ny; nor[e + 2] += nz; } }
  for (let i = 0; i < nv; i++) { const l = Math.hypot(nor[3 * i], nor[3 * i + 1], nor[3 * i + 2]) || 1; nor[3 * i] /= l; nor[3 * i + 1] /= l; nor[3 * i + 2] /= l; }
  // which joints carry each point of the skin
  const by = Array.from({ length: NJ }, () => []); prims.forEach(p => by[p.j].push(p));
  const hop = (a, c) => { if (a === c) return 0; const up = j => { const r = [j]; while (PARENT[j] >= 0) r.push(j = PARENT[j]); return r; }; const A = up(a), B = up(c); for (let i = 0; i < A.length; i++) { const k = B.indexOf(A[i]); if (k >= 0) return i + k; } return 99; };
  const H = []; for (let a = 0; a < NJ; a++) { H.push([]); for (let c = 0; c < NJ; c++) H[a].push(hop(a, c)); }
  const si = new Uint16Array(nv * 4), sw = new Float32Array(nv * 4), D = new Float64Array(NJ);
  for (let i = 0; i < nv; i++) {
    let m = 1e9, mj = 0; for (let j = 0; j < NJ; j++) { D[j] = 1e9; for (const p of by[j]) D[j] = Math.min(D[j], distP(p, X[3 * i], X[3 * i + 1], X[3 * i + 2])); if (D[j] < m) { m = D[j]; mj = j; } }
    const c = []; for (let j = 0; j < NJ; j++) { const e = D[j] - m; if (e < 0.075 && H[mj][j] <= 2) { const limb = mj >= J.thighL || (mj > J.clavL && mj < J.clavR) || mj > J.clavR; const sg = limb ? 0.013 : 0.024; c.push([j, Math.exp(-e / sg)]); } }
    c.sort((p, q) => q[1] - p[1]); let t = 0; for (let k = 0; k < 4 && k < c.length; k++) t += c[k][1]; for (let k = 0; k < 4; k++) { si[4 * i + k] = c[k] ? c[k][0] : 0; sw[4 * i + k] = c[k] ? c[k][1] / t : 0; }
  }
  return { pos: Float32Array.from(X), nor, idx: Uint32Array.from(idx), si, sw, bind: { P, Q } };
}

/** Hands as such: palm, thumb and four fingers of three parts, hanging half closed, each a little more than the one before. Rounded sticks, one mesh a hand. */
export function handSticks(b, side) {
  const H = b.height / 1.8, w = [], hd = Math.hypot(b.off[3 * J.fingL], b.off[3 * J.fingL + 1], b.off[3 * J.fingL + 2]) || 0.1;
  // [joint offset (0 palm, 1 fingers), a, b, ra, rb]; x = towards the back of the hand is outward (side), z = thumb side
  const s = side; const out = [];
  const k = hd / 0.1; const F = [[0.030, 0.043, 0.026, 0.0086, 0.020], [0.0105, 0.047, 0.030, 0.0089, 0.021], [-0.0095, 0.043, 0.028, 0.0084, 0.020], [-0.0275, 0.034, 0.020, 0.0075, 0.018]];
  out.push({ j: 0, a: [0, 0.004 * H, 0], b: [0, -hd * 0.35, 0.002], ra: 0.025 * H, rb: 0.027 * H, fx: 0.80, fz: 1.12 });
  out.push({ j: 0, a: [0, 0.022 * H, 0], b: [0, -0.012 * H, 0], ra: 0.0245 * H, rb: 0.0250 * H, fx: 0.88, fz: 1.08 }, { j: 0, a: [0, -hd * 0.34, 0], b: [s * 0.001, -hd * 0.86, 0.001], ra: 0.0195 * H, rb: 0.0185 * H, fx: 0.68, fz: 1.75 });      // wrist, and the flat of the hand
  for (const [z, l1, l2, r] of F) { out.push({ j: 0, a: [0, -hd * 0.22, z * 0.55 * H], b: [s * 0.002, -hd, z * H], ra: 0.0150 * H, rb: 0.0112 * H, fx: 0.85, fz: 1 }); }
  out.push({ j: 0, a: [-s * 0.004, -hd * 0.20, 0.020 * H], b: [-s * 0.012, -hd * 0.62, 0.044 * H], ra: 0.015 * H, rb: 0.0112 * H, fx: 1, fz: 1 });
  out.push({ j: 0, a: [-s * 0.012, -hd * 0.62, 0.044 * H], b: [-s * 0.020, -hd * 0.98, 0.050 * H], ra: 0.0108 * H, rb: 0.0088 * H, fx: 1, fz: 1 });
  F.forEach(([z, l1, l2, r, l3], i) => {
    let p = [s * 0.002, 0, z * H], w = -10 + 4 * i; const seg = [[l1, 0, 1.12, 1], [l2, 34 + 4 * i, 1, 0.93], [l3, 16 + 2 * i, 0.93, 0.80]];
    for (const [l, d, r0, r1] of seg) { w += d; const q = [p[0] - s * Math.sin(w * D2R) * l * H, p[1] - Math.cos(w * D2R) * l * H, p[2] * 0.97]; out.push({ j: 1, a: p, b: q, ra: r * r0 * H, rb: r * r1 * H, fx: 1, fz: 1 }); p = q; } });
  return out;
}

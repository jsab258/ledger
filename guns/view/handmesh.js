// handmesh.js - a hand with joints of its own: three in every finger, three in the thumb, under one smooth skin.
// Its own frame: x out of its back, -y from the wrist to the finger tips, z to the thumb's side; metres, for a man of 1.80.
// It is built once as a left hand; the right one is its mirror. What the fingers do is a grip: see GRIP.
import * as THREE from 'three';
import { coneDist } from '../../src/figure.js';
import { J } from '../../src/body.js';

const D = Math.PI / 180, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = x => (x = cl(x)) * x * (3 - 2 * x);
/** index, middle, ring, little: the knuckle; how far it stands off to the side in the mould; the three lengths; the four radii */
export const FIN = [
  { k: [0.001, -0.097, 0.0290], fan: 10, L: [0.0410, 0.0240, 0.0200], r: [0.0098, 0.0087, 0.0080, 0.0068] },
  { k: [0.003, -0.100, 0.0095], fan: 2.5, L: [0.0455, 0.0275, 0.0215], r: [0.0100, 0.0089, 0.0082, 0.0070] },
  { k: [0.002, -0.096, -0.0095], fan: -5.5, L: [0.0420, 0.0265, 0.0210], r: [0.0096, 0.0085, 0.0079, 0.0067] },
  { k: [-0.002, -0.088, -0.0265], fan: -14, L: [0.0330, 0.0195, 0.0190], r: [0.0086, 0.0076, 0.0071, 0.0060] }];
/** the thumb: where it grows; the plane it lies in (0: beside the hand, 90: before the palm); how far it stands off; lengths, radii */
export const THU = { k: [-0.006, -0.022, 0.016], phi: 38, beta: 44, L: [0.044, 0.033, 0.027], r: [0.0145, 0.0112, 0.0102, 0.0078] };
const out = (phi, beta) => { const f = phi * D, b = beta * D; return [-Math.sin(b) * Math.sin(f), -Math.cos(b), Math.sin(b) * Math.cos(f)]; }, along = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l];

/** What fingers do, in degrees. f: index to little: [knuckle, middle joint, last joint, to the side]. t: the thumb: [plane, standing off, bend, bend of the tip] */
export const GRIP = {
  rest: { f: [[14, 24, 12, 2], [20, 30, 15, 0], [26, 34, 17, -2], [32, 36, 18, -5]], t: [44, 30, 12, 14] },
  run: { f: [[48, 62, 30, 1], [54, 68, 32, 0], [58, 70, 34, -1], [60, 68, 34, -3]], t: [62, 38, 26, 26] },
  fist: { f: [[78, 92, 50, 0], [82, 94, 52, 0], [84, 94, 52, 0], [84, 90, 50, 0]], t: [74, 48, 46, 34] },
  open: { f: [[2, 8, 5, 7], [2, 7, 4, 2], [4, 9, 5, -4], [6, 11, 7, -11]], t: [30, 46, 2, 2] },
  cup: { f: [[30, 38, 20, 1], [34, 42, 22, 0], [36, 44, 23, -1], [36, 42, 22, -3]], t: [58, 46, 10, 14] },
  /** flat on a wound */
  press: { f: [[8, 14, 9, 3], [7, 13, 8, 0], [9, 14, 9, -2], [12, 16, 10, -5]], t: [26, 40, 6, 8] },
  // these were not guessed: a program closed each finger round the real gun until it touched (the seat of the hand in person.js belongs to them)
  /** round the wood of a grip, the first finger at the trigger */
  pistol: { f: [[1, 87, 17, 8], [68, 81, 46, -5], [67, 79, 44, -3], [49, 71, 40, -4]], t: [70, 66, 48, 22] },
  /** the same, and the first finger lies along the frame: nobody is meant yet */
  carry: { f: [[-6, 30, 16, 20], [68, 81, 46, -5], [67, 79, 44, -3], [49, 71, 40, -4]], t: [70, 66, 48, 22] },
  shotgun: { f: [[10, 50, 28, 14], [62, 75, 41, -7], [61, 72, 40, -5], [50, 60, 34, -6]], t: [75, 70, 37, 35] },
  shotcarry: { f: [[-6, 22, 14, 20], [62, 75, 41, -7], [61, 72, 40, -5], [50, 60, 34, -6]], t: [75, 70, 37, 35] },
  /** the left hand over the fingers of the right one */
  support: { f: [[34, 76, 41, 1], [53, 65, 35, 0], [61, 73, 41, -1], [59, 71, 39, -3]], t: [-8, 37, 9, 19] },
  /** under the wood of the barrels */
  fore: { f: [[14, 70, 39, 1], [44, 61, 36, 0], [48, 59, 32, -1], [47, 57, 32, -3]], t: [40, 60, 24, 14] },
  /** a cartridge between the tips of thumb and two fingers */
  pinch: { f: [[70, 15, 12, 0], [60, 34, 31, 8], [70, 42, 38, -2], [75, 44, 41, -4]], t: [83, 49, -4, 11] },
  /** the same with the fat shell of the shotgun */
  shell: { f: [[39, 47, 17, -12], [34, 57, 39, -7], [42, 67, 47, -2], [44, 72, 51, -4]], t: [95, 38, -5, -10] },
};

let MOULD = null;
/** the skin of a left hand, stretched out: points, faces, and which joints carry each point */
export function mould() {
  if (MOULD) return MOULD; const cone = (a, b, ra, rb, fx = 1, fz = 1) => ({ a, b, ra, rb, fx, fz }), G = [];
  G.push({ k: 0.012, s: [cone([0, 0.050, 0], [0, -0.008, 0], 0.0235, 0.0240, 0.86, 1.06), cone([0, -0.002, 0], [0, -0.040, 0.001], 0.0240, 0.0245, 0.74, 1.24), cone([0, -0.036, 0], [0.001, -0.082, 0.0005], 0.0205, 0.0185, 0.64, 1.80), ...FIN.map(f => cone([0, -0.026, f.k[2] * 0.6], [f.k[0], f.k[1], f.k[2]], 0.0128, 0.0108, 0.88, 1)), cone([-0.006, -0.018, -0.017], [-0.005, -0.064, -0.022], 0.0145, 0.0118), cone([-0.006, -0.020, 0.010], [-0.009, -0.052, 0.017], 0.0165, 0.0120)] });
  for (const f of FIN) { const d = [0, -Math.cos(f.fan * D), Math.sin(f.fan * D)], s = []; let p = f.k; f.d = d; f.p = [p]; f.L.forEach((l, i) => { const q = along(p, d, l - (i === 2 ? f.r[3] : 0)); s.push(cone(p, q, f.r[i] * 1.03, f.r[i + 1])); if (i < 2) { const c = along(p, d, l); f.p.push(c); s.push(cone([c[0] + 0.0006, c[1], c[2]], along(c, d, 0.0005), f.r[i + 1] * 1.07, f.r[i + 1] * 1.07)); p = c; } }); G.push({ k: 0.004, s }); }
  { const d = THU.d = out(THU.phi, THU.beta), s = []; let p = THU.k; THU.p = [p]; THU.L.forEach((l, i) => { const q = along(p, d, l - (i === 2 ? THU.r[3] : 0)); s.push(cone(p, q, THU.r[i], THU.r[i + 1])); p = along(p, d, l); if (i < 2) THU.p.push(p); }); G.push({ k: 0.005, s }); }
  G.palm = G[0].s; const c = 0.0033, lo = [-0.062, -0.214, -0.078], n = [33, 86, 56], id = (x, y, z) => x + n[0] * (y + n[1] * z), M = n[0] * n[1] * n[2], smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
  for (const g of G) { g.F = new Float32Array(M).fill(1); for (const s of g.s) { const R = Math.max(s.ra, s.rb) * 1.9 + 0.016, a = [0, 1, 2].map(i => Math.max(0, Math.floor((Math.min(s.a[i], s.b[i]) - R - lo[i]) / c))), b = [0, 1, 2].map(i => Math.min(n[i] - 1, Math.ceil((Math.max(s.a[i], s.b[i]) + R - lo[i]) / c))); for (let z = a[2]; z <= b[2]; z++) for (let y = a[1]; y <= b[1]; y++) for (let x = a[0]; x <= b[0]; x++) { const i = id(x, y, z); g.F[i] = smin(g.F[i], coneDist(s, lo[0] + x * c, lo[1] + y * c, lo[2] + z * c), g.k); } } }
  const F = new Float32Array(M); for (let i = 0; i < M; i++) { let v = 1; for (let f = 1; f < 5; f++) v = Math.min(v, smin(G[0].F[i], G[f].F[i], 0.009)); F[i] = smin(v, G[5].F[i], 0.013); }
  const vi = new Int32Array(M).fill(-1), pos = [], idx = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], q = new Float64Array(8);
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) { let m = 0; for (let i = 0; i < 8; i++) { q[i] = F[id(x + (i & 1), y + ((i >> 1) & 1), z + (i >> 2))]; if (q[i] < 0) m++; } if (!m || m === 8) continue; let a = 0, b = 0, d = 0, k = 0; for (const [i, j] of E) { if ((q[i] < 0) === (q[j] < 0)) continue; const t = q[i] / (q[i] - q[j]); a += (i & 1) + t * ((j & 1) - (i & 1)); b += ((i >> 1) & 1) + t * (((j >> 1) & 1) - ((i >> 1) & 1)); d += (i >> 2) + t * ((j >> 2) - (i >> 2)); k++; } vi[id(x, y, z)] = pos.length / 3; pos.push(lo[0] + (x + a / k) * c, lo[1] + (y + b / k) * c, lo[2] + (z + d / k) * c); }
  const quad = (a, b, d, e, f) => { if (a < 0 || b < 0 || d < 0 || e < 0) return; if (f) idx.push(a, b, d, a, d, e); else idx.push(a, d, b, a, e, d); };
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) { const s = F[id(x, y, z)] < 0; if (s !== F[id(x + 1, y, z)] < 0) quad(vi[id(x, y - 1, z - 1)], vi[id(x, y, z - 1)], vi[id(x, y, z)], vi[id(x, y - 1, z)], s); if (s !== F[id(x, y + 1, z)] < 0) quad(vi[id(x - 1, y, z - 1)], vi[id(x - 1, y, z)], vi[id(x, y, z)], vi[id(x, y, z - 1)], s); if (s !== F[id(x, y, z + 1)] < 0) quad(vi[id(x - 1, y - 1, z)], vi[id(x, y - 1, z)], vi[id(x, y, z)], vi[id(x - 1, y, z)], s); }
  const nv = pos.length / 3, X = Float64Array.from(pos), S = new Float64Array(nv * 3), C = new Float64Array(nv), ed = new Set(); for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k], b = idx[i + (k + 1) % 3]; ed.add(a < b ? a * nv + b : b * nv + a); } const L = [...ed].map(e => [Math.floor(e / nv), e % nv]);
  for (const g of [0.5, -0.52, 0.5, -0.52]) { S.fill(0); C.fill(0); for (const [a, b] of L) { for (let k = 0; k < 3; k++) { S[3 * a + k] += X[3 * b + k]; S[3 * b + k] += X[3 * a + k]; } C[a]++; C[b]++; } for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) X[3 * i + k] += g * (S[3 * i + k] / C[i] - X[3 * i + k]); }
  const nor = new Float32Array(nv * 3); for (let i = 0; i < idx.length; i += 3) { const a = 3 * idx[i], b = 3 * idx[i + 1], d = 3 * idx[i + 2], u = [0, 1, 2].map(k => X[b + k] - X[a + k]), v = [0, 1, 2].map(k => X[d + k] - X[a + k]), w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const e of [a, b, d]) for (let k = 0; k < 3; k++) nor[e + k] += w[k]; } for (let i = 0; i < nv; i++) { const l = Math.hypot(nor[3 * i], nor[3 * i + 1], nor[3 * i + 2]) || 1; for (let k = 0; k < 3; k++) nor[3 * i + k] /= l; }
  // which joints carry a point: along its own finger, one joint hands over to the next; the thumb takes its share of the ball of the hand
  const si = new Uint16Array(nv * 4), sw = new Float32Array(nv * 4), tone = new Float32Array(nv * 3); for (let i = 0; i < nv; i++) {
    const p = [X[3 * i], X[3 * i + 1], X[3 * i + 2]], dist = g => { let m = 1; for (const s of g.s) m = Math.min(m, coneDist(s, ...p)); return m; }, df = [1, 2, 3, 4].map(f => dist(G[f])), f = df.indexOf(Math.min(...df)), dt = dist(G[5]), dp = Math.min(dist({ s: G[0].s.slice(0, -1) }), df[f]), W = new Map(), add = (b, w) => { if (w > 1e-3) W.set(b, (W.get(b) || 0) + w); }, chain = (b, a, L, w, s) => { let left = w, at = 0; for (let k = 0; k < 3; k++) { const g = ss((a - at) / (2 * s[k]) + 0.5); add(k ? b + k - 1 : 0, left * (1 - g)); left *= g; at += L[k]; } add(b + 2, left); };
    const B = FIN[f], a = (p[1] - B.k[1]) * B.d[1] + (p[2] - B.k[2]) * B.d[2], t = (p[0] - THU.k[0]) * THU.d[0] + (p[1] - THU.k[1]) * THU.d[1] + (p[2] - THU.k[2]) * THU.d[2], wt = ss((dp - dt) / 0.014 + 0.5) * ss(t / 0.022); chain(1 + 3 * f, a - 0.007 * cl(-p[0] / 0.008), B.L, 1 - wt, [0.010, 0.0075, 0.0065]); if (wt) { let left = wt, at = 0; for (let k = 0; k < 3; k++) { const g = k ? ss((t - at) / 0.018 + 0.5) : 1; if (k) add(12 + k, left * (1 - g)); left *= g; at += THU.L[k]; } add(15, left); }
    { const wf = ss((p[1] + 0.005) / 0.025); if (wf) { for (const [b, v] of W) W.set(b, v * (1 - wf)); add(32, wf); } }                 // the skin of the wrist goes with the forearm, into the cuff
    const w = [...W].sort((x, y) => y[1] - x[1]).slice(0, 4), T = w.reduce((s, x) => s + x[1], 0); w.forEach(([b, v], k) => { si[4 * i + k] = b; sw[4 * i + k] = v / T; });
    // nails, the folds under the joints, redder knuckles
    let c = [1, 1, 1]; const up = nor[3 * i], mix3 = (k, r, g, b) => { c = [c[0] * (1 + (r - 1) * k), c[1] * (1 + (g - 1) * k), c[2] * (1 + (b - 1) * k)]; }; if (wt < 0.5) { const e = B.L[0] + B.L[1], tip = a - e, side = Math.abs((p[2] - B.k[2]) * -B.d[1] + (p[1] - B.k[1]) * B.d[2]); if (up > 0.55 && tip > B.L[2] * 0.42 && side < B.r[3] * 0.80) mix3(1, 1.16, 1.20, 1.22); for (const j of [0.004, B.L[0], e]) { const near = Math.exp(-(((a - j) / 0.0030) ** 2)); if (up < -0.3) mix3(near * 0.8, 0.84, 0.76, 0.74); else if (up > 0.3) mix3(Math.exp(-(((a - j) / 0.006) ** 2)) * 0.7, 1.02, 0.88, 0.86); } } else { const e = THU.L[0] + THU.L[1], tip = t - e, r = [Math.sin(THU.beta * D), 0, 0], o = nor[3 * i] * 0.8 + nor[3 * i + 2] * 0.5; void r; if (o > 0.6 && tip > THU.L[2] * 0.35) mix3(1, 1.16, 1.20, 1.22); for (const j of [THU.L[0], e]) mix3(Math.exp(-(((t - j) / 0.004) ** 2)) * 0.5, 0.92, 0.82, 0.80); } tone.set(c, 3 * i);
  }
  return MOULD = { palm: G.palm, X: Float32Array.from(X), nor, idx, si, sw, tone, nv };
}

const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), XX = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1);
/** where every joint of a hand lies and how it is turned, in the hand's frame, for 20 numbers: four to a finger, four for the thumb */
export function bend(g, put) {
  put(0, 0, 0, 0, q1.identity()); FIN.forEach((f, i) => { const [a, b, c, s] = [0, 1, 2, 3].map(k => g[4 * i + k]), R = q2.setFromAxisAngle(Z, -a * D).multiply(q1.setFromAxisAngle(XX, -(s - f.fan) * D)), ax = v1.set(0, Math.sin(f.fan * D), Math.cos(f.fan * D)).clone(), p = new THREE.Vector3(...f.k), d = new THREE.Vector3(...f.d); [0, b, c].forEach((w, k) => { if (k) { p.add(v2.copy(d).applyQuaternion(R).multiplyScalar(f.L[k - 1])); R.multiply(q1.setFromAxisAngle(ax, -w * D)); } put(1 + 3 * i + k, p.x, p.y, p.z, R); }); });
  { const [phi, beta, a, b] = [16, 17, 18, 19].map(k => g[k]), turn = q2.setFromAxisAngle(Y, -(phi - THU.phi) * D).clone(), ax = new THREE.Vector3(Math.cos(THU.phi * D), 0, Math.sin(THU.phi * D)), p = new THREE.Vector3(...THU.k), d = new THREE.Vector3(...THU.d); let w = beta; [0, a, b].forEach((e, k) => { const R0 = k ? q3.clone() : null; if (k) p.add(v2.copy(d).applyQuaternion(R0).multiplyScalar(THU.L[k - 1])); w -= e; q3.copy(turn).multiply(q1.setFromAxisAngle(ax, -(w - THU.beta) * D)); put(13 + k, p.x, p.y, p.z, q3); }); }
}
const flat = g => [...g.f.flat(), ...g.t];

/** both hands of one man: one mesh, sixteen joints in each, and one for each forearm */
export class Hands3 {
  constructor(b, tint, mat) {
    const M = mould(), H = this.H = b.height / 1.8, n = M.nv, pos = new Float32Array(6 * n), nor = new Float32Array(6 * n), col = new Float32Array(6 * n), si = new Uint16Array(8 * n), sw = new Float32Array(8 * n), idx = []; for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const k = s * n + i, m = s ? -1 : 1; pos[3 * k] = M.X[3 * i] * m; pos[3 * k + 1] = M.X[3 * i + 1]; pos[3 * k + 2] = M.X[3 * i + 2]; nor[3 * k] = M.nor[3 * i] * m; nor[3 * k + 1] = M.nor[3 * i + 1]; nor[3 * k + 2] = M.nor[3 * i + 2]; for (let q = 0; q < 3; q++) col[3 * k + q] = Math.min(1, tint[q] * M.tone[3 * i + q]); for (let q = 0; q < 4; q++) { si[4 * k + q] = M.si[4 * i + q] === 32 ? 32 + s : M.si[4 * i + q] + 16 * s; sw[4 * k + q] = M.sw[4 * i + q]; } } for (const a of M.idx) idx.push(a); for (let i = 0; i < M.idx.length; i += 3) idx.push(M.idx[i] + n, M.idx[i + 2] + n, M.idx[i + 1] + n);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('stay', new THREE.BufferAttribute(new Float32Array(2 * n).fill(1), 1)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.setIndex(idx);
    this.bones = []; this.root = new THREE.Group(); const inv = Array.from({ length: 34 }, () => new THREE.Matrix4()); for (let i = 0; i < 34; i++) { const o = new THREE.Bone(); this.root.add(o); this.bones.push(o); }
    const rest = [...FIN.flatMap(f => [0, 0, 0, f.fan]), THU.phi, THU.beta, 0, 0]; bend(rest, (j, x, y, z) => { inv[j].makeTranslation(-x, -y, -z); inv[16 + j].makeTranslation(x, -y, -z); });
    this.skel = new THREE.Skeleton(this.bones, inv); const o = this.mesh = new THREE.SkinnedMesh(g, mat); o.castShadow = o.receiveShadow = true; o.bindMode = 'detached'; o.bind(this.skel, new THREE.Matrix4()); o.userData.keep = o.userData.body = true; this.root.add(o); this.now = [flat(GRIP.rest), flat(GRIP.rest)]; this.t = null;
  }
  /** P, Q: the body's joints. grips: what each hand does: [left, right], a name or the twenty numbers */
  set(P, Q, grips, t) {
    const dt = this.t == null ? 1 : Math.min(0.2, Math.max(0, t - this.t)), e = this.t == null ? 1 : 1 - Math.exp(-dt * 16), H = this.H; this.t = t; for (let s = 0; s < 2; s++) {
      const h = s ? J.handR : J.handL, to = typeof grips[s] === 'string' ? flat(GRIP[grips[s]] || GRIP.rest) : grips[s], g = this.now[s]; for (let i = 0; i < 20; i++) g[i] += (to[i] - g[i]) * e; const hq = new THREE.Quaternion(Q[4 * h], Q[4 * h + 1], Q[4 * h + 2], Q[4 * h + 3]), hx = P[3 * h], hy = P[3 * h + 1], hz = P[3 * h + 2];
      bend(g, (j, x, y, z, q) => { const b = this.bones[16 * s + j]; b.position.set(s ? -x : x, y, z).multiplyScalar(H).applyQuaternion(hq); b.position.x += hx; b.position.y += hy; b.position.z += hz; if (s) b.quaternion.set(q.x, -q.y, -q.z, q.w).premultiply(hq); else b.quaternion.copy(q).premultiply(hq); b.scale.setScalar(H); });
      { const f = 4 * (s ? J.foreR : J.foreL), b = this.bones[32 + s], from = v1.set(0, 1, 0).applyQuaternion(hq), to = v2.set(0, 1, 0).applyQuaternion(q1.set(Q[f], Q[f + 1], Q[f + 2], Q[f + 3])); b.position.set(hx, hy, hz); b.quaternion.setFromUnitVectors(from, to).multiply(hq); b.scale.setScalar(H); }
    } this.root.updateMatrixWorld(true); this.skel.update();
  }
}


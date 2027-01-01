// shoes.js - a pair of laced shoes: upper, welt, sole, heel, laces. One mesh for both feet, bent at the ball of the foot.
// Measured for the left foot of a man of 1.80 m, in metres: x to its outer side, z to the toes, heights from the ground.
import * as THREE from 'three';
import { J } from '../../src/body.js';
import { rot } from '../../src/walker.js';

const mix = (a, b, t) => a + (b - a) * t, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const EDGE = [[0, -0.071], [0.025, -0.062], [0.036, -0.036], [0.036, 0.000], [0.040, 0.040], [0.049, 0.085], [0.052, 0.125], [0.046, 0.164], [0.029, 0.195], [0.004, 0.209], [-0.020, 0.203], [-0.038, 0.176], [-0.045, 0.135], [-0.042, 0.095], [-0.033, 0.050], [-0.030, 0.010], [-0.034, -0.036], [-0.025, -0.062]];
const TOP = [[-0.080, 0.112], [0.022, 0.118], [0.045, 0.104], [0.075, 0.083], [0.110, 0.067], [0.150, 0.058], [0.190, 0.053], [0.215, 0.048]], line = (T, z) => { let i = 0; while (i < T.length - 2 && z > T[i + 1][0]) i++; const [a, b] = [T[i], T[i + 1]]; return mix(a[1], b[1], ss(a[0], b[0], z)); };
const N = 56, RING = [1, 0.985, 0.95, 0.88, 0.76, 0.58, 0.34, 0];
/** the outline, point i of N, closed and smooth */
const edge = i => { const n = EDGE.length, t = i / N * n, k = Math.floor(t), f = t - k, [a, b, c, d] = [k + n - 1, k, k + 1, k + 2].map(q => EDGE[q % n]); return [0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * f + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * f * f + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * f * f * f)); }, LINE = Array.from({ length: N }, (_, i) => edge(i));
/** the under side: a heel, a hollow, the tread, and the toe a little off the ground */
const under = z => 0.011 * ss(-0.012, -0.006, z) * (1 - ss(0.040, 0.064, z)) + 0.010 * ss(0.150, 0.212, z), WELT = 0.0215;
/** how wide the sole is at z, and where it is looked at */
const span = z => { let a = 9, d = -9; for (let i = 0; i < N; i++) { const p = LINE[i], q = LINE[(i + 1) % N]; if ((p[1] - z) * (q[1] - z) > 0 || p[1] === q[1]) continue; const x = mix(p[0], q[0], (z - p[1]) / (q[1] - p[1])); a = Math.min(a, x); d = Math.max(d, x); } return a > d ? [0, 0] : [a, d]; }, ZS = [-0.0705, -0.067, -0.058, -0.046, -0.034, -0.022, -0.0125, -0.0055, 0.006, 0.018, 0.030, 0.042, 0.053, 0.064, 0.076, 0.088, 0.100, 0.112, 0.124, 0.136, 0.148, 0.160, 0.172, 0.184, 0.194, 0.202, 0.2085];

export function shoes(b, bind, T, laced = true) {
  const pos = [], col = [], si = [], sw = [], idx = [], stay = [], k = (b.ball + b.toeLen) / 0.2016, h = b.ankle / 0.084, o = [0, 0, 0], dark = (c, q) => c.map(v => v * q);
  for (let s = 0; s < 2; s++) {
    const j = s ? J.footR : J.footL, m = s ? -1 : 1, q = Array.from({ length: 4 }, (_, i) => bind.Q[4 * j + i]);
    const v = (x, y, z, c) => { rot(o, q, m * x * k, y * h - b.ankle, z * k); pos.push(bind.P[3 * j] + o[0], bind.P[3 * j + 1] + o[1], bind.P[3 * j + 2] + o[2]); col.push(...c); stay.push(1); const w = ss(b.ball - 0.022, b.ball + 0.022, z * k); si.push(j, j + 1, 0, 0); sw.push(1 - w, w, 0, 0); return pos.length / 3 - 1; }, tri = (a, c, d) => s ? idx.push(a, d, c) : idx.push(a, c, d), band = (A, B) => { for (let i = 0; i < N; i++) { const n = (i + 1) % N; tri(A + i, B + i, A + n); tri(A + n, B + i, B + n); } };
    // upper: a dome over the sole, steep at the heel where it goes up into the trousers, low over the toes
    let was = -1; for (const r of RING) { const at = pos.length / 3; for (let i = 0; i < N; i++) { const [ex, ez] = LINE[i], cz = Math.min(0.150, Math.max(-0.018, ez)), x = mix(0.001, ex * 0.945, r), z = mix(cz, ez * 0.965 + 0.002, r), n = mix(4.6, 2.5, ss(0.0, 0.10, z)), y = WELT + (line(TOP, z) - WELT) * Math.pow(Math.max(0, 1 - Math.pow(r, n)), 1 / n); const cap = Math.abs(z - 0.148) < 0.0035 && y > 0.03 ? 0.62 : 1, open = z > 0.018 && z < 0.088 && Math.abs(x) < 0.0105 ? 0.55 : 1, scuff = 0.92 + 0.08 * Math.sin(x * 190 + z * 77) * Math.sin(z * 131 + y * 90); v(x, y, z, dark(T.shoe, Math.min(cap, open) * scuff * mix(0.82, 1.08, ss(WELT, 0.06, y)))); } if (was >= 0) band(was, at); was = at; }
    // welt and sole
    const ring = (out, y, c) => { const at = pos.length / 3; for (let i = 0; i < N; i++) { const [ex, ez] = LINE[i], a = LINE[(i + 1) % N], d = LINE[(i + N - 1) % N], tx = a[0] - d[0], tz = a[1] - d[1], l = Math.hypot(tx, tz); v(ex + tz / l * -out * -1, typeof y === 'function' ? y(ez) : y, ez - tx / l * out, c); } return at; };
    const w0 = ring(-0.006, WELT + 0.0012, dark(T.shoe, 1.25)), w1 = ring(0.0018, WELT + 0.0012, dark(T.shoe, 1.25)); band(w1, w0); const a0 = ring(0.0022, WELT + 0.0008, T.sole), a1 = ring(0.0012, z => under(z), dark(T.sole, 0.85)); band(a1, a0); { const at = pos.length / 3, n = ZS.length; for (const z of ZS) { const [a, d] = span(z); for (const t of [0, 0.5, 1]) v(mix(a, d, t), under(z), z, dark(T.sole, 0.55 + 0.25 * (Math.round(z / 0.0115) & 1))); } for (let i = 0; i < n - 1; i++) for (let t = 0; t < 2; t++) { const p = at + i * 3 + t; tri(p, p + 1, p + 3); tri(p + 3, p + 1, p + 4); } }
    // laces: five bars across the opening
    if (laced) for (let n = 0; n < 5; n++) { const z = 0.027 + n * 0.0135, hw = 0.0135 - n * 0.0006, c = dark(T.sole, 0.9), at = pos.length / 3, top = (x, dz) => { const e = Math.abs(x) / 0.045; return WELT + (line(TOP, z + dz) - WELT) * Math.pow(1 - Math.pow(e, 2.6), 1 / 2.6); }; for (const x of [-hw, -hw * 0.35, hw * 0.35, hw]) for (const [dz, up] of [[-0.0030, 0.0002], [0, 0.0030], [0.0030, 0.0002]]) v(x, top(x, dz) + up, z + dz, c); for (let a = 0; a < 3; a++) for (let d = 0; d < 2; d++) { const p = at + a * 3 + d; tri(p, p + 1, p + 3); tri(p + 3, p + 1, p + 4); } }
  }
  const g = new THREE.BufferGeometry(), F = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); F('position', pos, 3); F('color', col, 3); F('skinWeight', sw, 4); F('stay', stay, 1); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

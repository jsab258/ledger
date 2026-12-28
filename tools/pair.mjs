// pair.mjs - the code walks the way a recorded person walked: same path, same speed, same proportions; for measuring and for the blind test.
//   follow(real, {seed, sheet}) -> frames of the code;  real = loadReal(dir, clip)
import { NJ, J } from '../src/body.js'; import { Walker, wrap, sm } from '../src/walker.js';
const gauss = (A, s) => { const n = A.length, r = Math.ceil(3 * s), o = new Float64Array(n); for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let k = -r; k <= r; k++) { const j = i + k; let v; if (j < 0) v = 2 * A[0] - A[Math.min(n - 1, -j)]; else if (j >= n) v = 2 * A[n - 1] - A[Math.max(0, 2 * n - 2 - j)]; else v = A[j]; const e = Math.exp(-k * k / (2 * s * s)); a += e * v; w += e; } o[i] = a / w; } return o; };
/** how many pictures a stride takes: where the feet stand to each other again as before */
export function period(F) {
  const n = F.length, d = gauss(F.map(f => { const x = f[3 * J.footL] - f[3 * J.footR], z = f[3 * J.footL + 2] - f[3 * J.footR + 2], [a, b, c, w] = [0, 1, 2, 3].map(k => f[NJ * 3 + k]), y = Math.atan2(2 * (a * c + b * w), 1 - 2 * (a * a + b * b)); return x * Math.sin(y) + z * Math.cos(y); }), 2); let best = 1e9, at = 66;
  for (let k = 38; k < Math.min(100, n * 0.7); k++) { let s = 0, c = 0; for (let i = 0; i + k < n; i++) { s += (d[i] - d[i + k]) ** 2; c++; } s /= c; if (s < best * 0.92) { best = s; at = k; } } return at;
}
/** where the person went, how fast, which way the hips faced: the step's own sway taken out */
export function pathOf(F) {
  // the swing of the hips belongs to the stride, not to the way: a mean over exactly one stride takes it out, and what that mean blurs is given back once
  const n = F.length, T = period(F), box = A => { const m = T / 2, o = new Float64Array(n), at = i => i < 0 ? 2 * A[0] - A[Math.min(n - 1, -i)] : i > n - 1 ? 2 * A[n - 1] - A[Math.max(0, 2 * n - 2 - i)] : A[i]; for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let k = -Math.ceil(m); k <= Math.ceil(m); k++) { const e = Math.max(0, Math.min(1, m + 0.5 - Math.abs(k))); a += e * at(i + k); w += e; } o[i] = a / w; } return gauss(o, 3); };
  const level = A => { const b = box(A), r = box(A.map((x, i) => x - b[i])); return b.map((x, i) => x + r[i]); };
  const X = level(F.map(f => f[0])), Z = level(F.map(f => f[2])), turn = j => { const o = []; let last = null; for (const f of F) { const [x, y, z, w] = [0, 1, 2, 3].map(k => f[NJ * 3 + 4 * j + k]); let a = Math.atan2(2 * (x * z + y * w), 1 - 2 * (x * x + y * y)); if (last != null) a = last + wrap(a - last); o.push(a); last = a; } return o; };
  // hips and chest turn against each other in every stride: between the two lies the way he faces
  const yh = turn(0), yc = turn(J.chest), off = yh.reduce((s, a, i) => s + wrap(yc[i] - a), 0) / n, yaw = yh.map((a, i) => { const p = Math.max(0, i - 3), q = Math.min(n - 1, i + 3), v = Math.hypot(X[q] - X[p], Z[q] - Z[p]) / (q - p) * 60; return a + 0.55 * sm((v - 0.3) / 0.4) * (wrap(yc[i] - a) - off); });
  const Y = gauss(yaw, 14), vx = [], vz = []; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); vx.push((X[b] - X[a]) / (b - a) * 60); vz.push((Z[b] - Z[a]) / (b - a) * 60); }
  return { n, X, Z, Y, vx, vz };
}
/** a man who looks about him: turns the head one way, waits, the other way, back; his own times, not the recording's */
function lookRound(t, w) { if (!w.lr) { w.lr = []; let a = 0.3, s = w.rnd() < 0.5 ? 1 : -1; while (a < 40) { w.lr.push([a, w.rnd() < 0.25 ? 0 : s * (0.45 + 0.55 * w.rnd()), 0.05 + 0.12 * w.gauss()]); a += 0.9 + 1.7 * w.rnd(); s = -s; } } let q = [0, 0, 0.1]; for (const x of w.lr) if (t >= x[0]) q = x; return { yaw: w.th + q[1], pitch: q[2] }; }
/** which foot is in front, and when: the moment (s) of the first landing and whose it is (0 left, 0.5 right) */
export function firstStep(F, Y) {
  const d = gauss(F.map((f, i) => (f[3 * J.footL] - f[3 * J.footR]) * Math.sin(Y[i]) + (f[3 * J.footL + 2] - f[3 * J.footR + 2]) * Math.cos(Y[i])), 1.5); for (let i = 3; i < Math.min(d.length - 3, 100); i++) { if (d[i] > 0.22 && d[i] >= d[i - 1] && d[i] > d[i + 1]) return { t: i / 60, ph: 0 }; if (d[i] < -0.22 && d[i] <= d[i - 1] && d[i] < d[i + 1]) return { t: i / 60, ph: 0.5 }; } return null;
}
export function follow(real, o = {}) {
  const p = pathOf(real.F), n = p.n, v0 = Math.hypot(p.vx[0], p.vz[0]), still = v0 < 0.22, lead = o.lead ?? 0.27, leadY = o.leadY ?? 0.25, pre = 6, foot = o.free ? null : firstStep(real.F, p.Y);
  const at = (A, t) => { const i = Math.max(0, Math.min(n - 1.0001, t * 60)), k = i | 0; return A[k] + (A[Math.min(n - 1, k + 1)] - A[k]) * (i - k); };
  // he walks in at the speed the recording begins with; wherever he is then, there the path is laid
  const w = new Walker(real.body, o.sheet || {}, { seed: o.seed ?? 1, x: p.X[0] - (still ? 0 : p.vx[0] * pre), z: p.Z[0] - (still ? 0 : p.vz[0] * pre), yaw: p.Y[0], ground: o.ground && ((x, z) => o.ground(x - dx, z - dz)), how: o.how }), inp = { vx: 0, vz: 0, gait: o.gait }, out = []; let dx = 0, dz = 0;
  for (let i = 0; i < pre * 60; i++) { inp.vx = still ? 0 : p.vx[0]; inp.vz = still ? 0 : p.vz[0]; inp.face = p.Y[0]; w.step(1 / 60, inp); }
  // both begin with the same foot in front
  if (foot && !still && !o.ground) for (let i = 0; i < 90; i++) { const to = foot.ph - w.rate * foot.t, a = w.ph - to; if (a - Math.floor(a) < w.rate / 60) break; w.step(1 / 60, inp); }
  dx = w.bx - p.X[0]; dz = w.bz - p.Z[0]; if (o.ground) dx = dz = 0;
  // the wish at any moment ahead: the recorded path, and back to it where he has strayed. He knows his way, as the person did
  // standing or going? a body that sways or leans is still standing: he sets off half a second before the hips are really under way
  const G = new Uint8Array(n); { let g = !still; for (let i = 0; i < n; i++) { const s = j => { j = Math.min(n - 1, i + j); return Math.hypot(p.vx[j], p.vz[j]); }; if (g ? s(16) < 0.12 && s(40) < 0.25 : s(30) > 0.30) g = !g; G[i] = g ? 1 : 0; } } const going = t => G[Math.max(0, Math.min(n - 1, Math.round(t * 60)))];
  let now = 0; const wish = (dt, x, z, o) => { const t = now + dt; let vx = at(p.vx, t + lead), vz = at(p.vz, t + lead), ex = at(p.X, t) + dx - x, ez = at(p.Z, t) + dz - z; const e = Math.hypot(ex, ez), sp = Math.hypot(vx, vz); if (sp < 0.12) { vx = vz = 0; if (e < 0.16) ex = ez = 0; } const k = Math.min(0.9, 0.45 / Math.max(e, 1e-3)); if (!going(t)) { o[0] = o[1] = 0; o[2] = at(p.Y, t + leadY); return; } o[0] = vx + k * ex; o[1] = vz + k * ez; o[2] = at(p.Y, t + leadY); }, W = [0, 0, 0];
  if (!o.noplan) inp.plan = wish;
  for (let i = 0; i < n; i++) {
    const t = now = i / 60; wish(0, w.bx, w.bz, W); inp.vx = W[0]; inp.vz = W[1]; inp.face = W[2]; if (/looking around/.test(o.what || '')) inp.look = lookRound(t, w); w.step(1 / 60, inp);
    const a = new Float32Array(NJ * 7); a.set(w.P); a.set(w.Q, NJ * 3); for (let j = 0; j < NJ; j++) { a[3 * j] -= dx; a[3 * j + 2] -= dz; } out.push(a);
  }
  return { F: out, w, path: p };
}

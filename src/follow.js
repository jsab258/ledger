// follow.js - the code walks the way a recorded person walked: same path, same speed, same proportions; for measuring and for the blind test.
//   follow(real, {seed, sheet}) -> frames of the code;  real = loadReal(dir, clip)
import { NJ, J } from './body.js'; import { Walker, wrap, sm } from './walker.js';
const TAU = Math.PI * 2;
const gauss = (A, s) => { const n = A.length, r = Math.ceil(3 * s), o = new Float64Array(n); for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let k = -r; k <= r; k++) { const j = i + k; let v; if (j < 0) v = 2 * A[0] - A[Math.min(n - 1, -j)]; else if (j >= n) v = 2 * A[n - 1] - A[Math.max(0, 2 * n - 2 - j)]; else v = A[j]; const e = Math.exp(-k * k / (2 * s * s)); a += e * v; w += e; } o[i] = a / w; } return o; };
/** how many pictures a stride takes: where the feet stand to each other again as before */
export function period(F) {
  const n = F.length, d = gauss(F.map(f => { const x = f[3 * J.footL] - f[3 * J.footR], z = f[3 * J.footL + 2] - f[3 * J.footR + 2], [a, b, c, w] = [0, 1, 2, 3].map(k => f[NJ * 3 + k]), y = Math.atan2(2 * (a * c + b * w), 1 - 2 * (a * a + b * b)); return x * Math.sin(y) + z * Math.cos(y); }), 2); let best = 1e9, at = 66;
  for (let k = 38; k < Math.min(100, n * 0.7); k++) { let s = 0, c = 0; for (let i = 0; i + k < n; i++) { s += (d[i] - d[i + k]) ** 2; c++; } s /= c; if (s < best * 0.92) { best = s; at = k; } } return at;
}
/** at the first and last half stride there is nothing on one side to take the mean over: there the way (a gentle bow) and the sway (once and twice a stride) are told apart by least squares */
function ends(A, B, T, gate) {
  const n = A.length, h = Math.min(Math.round(T * 0.62), n >> 1), m = Math.min(Math.round(T * 1.3), n - 1), o = B.slice(); if (n < T * 1.1) return o;
  for (const side of [0, 1]) {
    const go = gate[side]; if (go < 0.01) continue; const at = side ? k => n - 1 - k : k => k; const N = 7, M = Array.from({ length: N }, () => new Float64Array(N + 1)), w0 = TAU / T, f = k => { const u = k / m; return [1, u, u * u, Math.cos(w0 * k), Math.sin(w0 * k), Math.cos(2 * w0 * k), Math.sin(2 * w0 * k)]; };
    for (let k = 0; k <= m; k++) { const b = f(k), g = 1 - 0.75 * k / m; for (let i = 0; i < N; i++) { for (let j = 0; j < N; j++) M[i][j] += g * b[i] * b[j]; M[i][N] += g * b[i] * A[at(k)]; } }
    for (let i = 2; i < N; i++) M[i][i] += i === 2 ? 3 : 0.4;                                              // a bow or a sway only as far as it is really there
    for (let i = 0; i < N; i++) { let p = i; for (let r = i + 1; r < N; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]]; for (let r = 0; r < N; r++) if (r !== i) { const q = M[r][i] / M[i][i]; for (let j = i; j <= N; j++) M[r][j] -= q * M[i][j]; } }
    const c = M.map((r, i) => r[N] / r[i]); for (let k = 0; k < h; k++) { const u = k / m, e = go * (1 - sm((k - h * 0.35) / (h * 0.65))); o[at(k)] = o[at(k)] * (1 - e) + (c[0] + c[1] * u + c[2] * u * u) * e; }
  }
  return o;
}
/** A mean over a whole stride blurs the start and the stop: he would begin too soon and get going too slowly. There the course of the speed is found anew:
    one soft rise (or fall) whose way agrees best with the way the hips really went. X, Z are moved along their own line. */
function crisp(X, Z, rx, rz, T) {
  const n = X.length, S = new Float64Array(n), sp = new Float64Array(n), raw = new Float64Array(n); for (let i = 1; i < n; i++) S[i] = S[i - 1] + Math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]);
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - 4), b = Math.min(n - 1, i + 4), dx = X[b] - X[a], dz = Z[b] - Z[a], m = Math.hypot(dx, dz) || 1; sp[i] = m / (b - a) * 60; raw[i] = S[i] + ((rx[i] - X[i]) * dx + (rz[i] - Z[i]) * dz) / m * sm((sp[i] - 0.03) / 0.12); }
  const W = Float64Array.from(S), I = x => x <= 0 ? 0 : x < 1 ? x * x * x - x * x * x * x / 2 : x - 0.5, H = Math.round(T * 1.25);
  const edge = (dir, at) => {                                        // dir 1: he sets off at about picture `at`; -1: he comes to rest there
    const f = k => at + dir * k, lo = -Math.round(T * 0.8), ok = k => f(k) >= 0 && f(k) < n; if (!ok(Math.round(T * 0.9))) return; let best = null; const hi = Math.min(H, dir > 0 ? n - 1 - at : at); let c0 = 0, m0 = 0; for (let k = lo; k <= -Math.round(T * 0.35); k++) if (ok(k)) { c0 += raw[f(k)]; m0++; } if (m0 < 3) { c0 = raw[ok(-3) ? f(-3) : at]; m0 = 1; } c0 /= m0;
    for (let t0 = -Math.round(T * 0.45); t0 <= T * 0.5; t0++) for (let r = 14; r <= 64; r += 2) { let a = 0, b = 0; for (let k = t0; k <= hi; k++) { if (!ok(k)) continue; const u = r * I((k - t0) / r), y = dir * (raw[f(k)] - c0); a += u * y; b += u * u; } if (b < 1e-9) continue; const v = a / b; let e = 0; for (let k = lo; k <= hi; k++) if (ok(k)) { const d = v * r * I((k - t0) / r) - dir * (raw[f(k)] - c0); e += d * d; } e *= 1 + 0.0006 * Math.abs(r - 34); if (!best || e < best.e) best = { e, t0, r, v }; }
    if (!best || best.v * 60 < 0.25) return; const q = best; for (let k = lo; k <= hi; k++) if (ok(k)) { const y = c0 + dir * q.v * q.r * I((k - q.t0) / q.r), z = k < 0 ? 1 : 1 - sm((k - q.t0 - q.r * 0.8) / Math.max(hi - q.t0 - q.r * 0.8, 6)); W[f(k)] = W[f(k)] * (1 - z) + y * z; }
  };
  let go = sp[Math.min(3, n - 1)] > 0.2; for (let i = 0; i < n; i++) { if (!go && sp[i] > 0.32 && sp[Math.min(n - 1, i + 20)] > 0.4) { go = true; edge(1, i); } else if (go && sp[i] < 0.2 && sp[Math.min(n - 1, i + 24)] < 0.15) { go = false; edge(-1, i); } }
  for (let i = 1; i < n; i++) W[i] = Math.max(W[i], W[i - 1]); const w = gauss(W, 2), ox = Float64Array.from(X), oz = Float64Array.from(Z); let j = 0; for (let i = 0; i < n; i++) { const y = Math.max(0, Math.min(S[n - 1], w[i])); while (j > 0 && S[j] > y) j--; while (j < n - 2 && S[j + 1] < y) j++; const u = S[j + 1] > S[j] ? Math.max(0, Math.min(1, (y - S[j]) / (S[j + 1] - S[j]))) : 0; X[i] = ox[j] + (ox[j + 1] - ox[j]) * u; Z[i] = oz[j] + (oz[j + 1] - oz[j]) * u; }
}
/** where the person went, how fast, which way the hips faced: the step's own sway taken out */
export function pathOf(F, o = {}) {
  // the swing of the hips belongs to the stride, not to the way: a mean over exactly one stride takes it out, and what that mean blurs is given back once
  const n = F.length, T = period(F), box = (A, m = T / 2) => { const o = new Float64Array(n), at = i => i < 0 ? 2 * A[0] - A[Math.min(n - 1, -i)] : i > n - 1 ? 2 * A[n - 1] - A[Math.max(0, 2 * n - 2 - i)] : A[i]; for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let k = -Math.ceil(m); k <= Math.ceil(m); k++) { const e = Math.max(0, Math.min(1, m + 0.5 - Math.abs(k))); a += e * at(i + k); w += e; } o[i] = a / w; } return gauss(o, 3); };
  const level = (A, m) => { const b = box(A, m), r = box(A.map((x, i) => x - b[i]), m); return b.map((x, i) => x + r[i]); };
  const turn = j => { const o = []; let last = null; for (const f of F) { const [x, y, z, w] = [0, 1, 2, 3].map(k => f[NJ * 3 + 4 * j + k]); let a = Math.atan2(2 * (x * z + y * w), 1 - 2 * (x * x + y * y)); if (last != null) a = last + wrap(a - last); o.push(a); last = a; } return o; };
  // only where he really walks, and straight on: one stride later he faces the same way
  const yh0 = turn(0), yc0 = turn(J.chest), gate = [0, 1].map(e => { const a = e ? n - 1 : 0, b = e ? Math.max(0, n - 1 - T) : Math.min(n - 1, T), m = (a + b) >> 1, v = Math.hypot(F[b][0] - F[a][0], F[b][2] - F[a][2]) / Math.max(1, Math.abs(b - a)) * 60, vh = Math.hypot(F[m][0] - F[a][0], F[m][2] - F[a][2]) / Math.max(1, Math.abs(m - a)) * 60, d = Math.abs(yh0[a] - yh0[b] + yc0[a] - yc0[b]) / 2; return sm((Math.min(v, vh) - 0.45) / 0.25) * (1 - sm((d - 0.12) / 0.14)); });
  const X = ends(F.map(f => f[0]), level(F.map(f => f[0])), T, gate), Z = ends(F.map(f => f[2]), level(F.map(f => f[2])), T, gate);
  // who throws himself round at a run is round in less than a stride: there the mean over half a one must do
  { const gx = gauss(F.map(f => f[0]), 11), gz = gauss(F.map(f => f[2]), 11), hx = level(F.map(f => f[0]), T / 4), hz = level(F.map(f => f[2]), T / 4), g = new Float64Array(n); for (let i = 0; i < n; i++) { const k = Math.max(4, Math.min(n - 5, i)), v = Math.hypot(gx[k + 2] - gx[k - 2], gz[k + 2] - gz[k - 2]) * 15, a = Math.hypot(gx[k + 4] - 2 * gx[k] + gx[k - 4], gz[k + 4] - 2 * gz[k] + gz[k - 4]) * 225; g[i] = sm((v - 1.4) / 0.5) * sm((a - 0.6) / 0.8); } const q = gauss(g.map((x, i) => { let m = 0; for (let k = Math.max(0, i - T); k <= Math.min(n - 1, i + T); k++) m = Math.max(m, g[k]); return m; }), 8); for (let i = 0; i < n; i++) { X[i] += (hx[i] - X[i]) * q[i]; Z[i] += (hz[i] - Z[i]) * q[i]; } }
  crisp(X, Z, gauss(F.map(f => f[0]), 3), gauss(F.map(f => f[2]), 3), T);
  // hips and chest turn against each other in every stride: between the two lies the way he faces
  const yh = yh0, yc = yc0, off = yh.reduce((s, a, i) => s + wrap(yc[i] - a), 0) / n, yaw = yh.map((a, i) => { const p = Math.max(0, i - 3), q = Math.min(n - 1, i + 3), v = Math.hypot(X[q] - X[p], Z[q] - Z[p]) / (q - p) * 60; return a + 0.55 * sm((v - 0.3) / 0.4) * (wrap(yc[i] - a) - off); });
  const soft = gauss(yaw, o.gl ?? 12), sharp = gauss(yaw, o.gs ?? 4), qk = gauss(sharp.map((a, i) => sm((Math.abs(sharp[Math.min(n - 1, i + 2)] - sharp[Math.max(0, i - 2)]) * 15 - 0.9) / 1.0)), 6), Y = ends(yaw, soft.map((a, i) => a + (sharp[i] - a) * qk[i]), T, gate), vx = [], vz = []; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); vx.push((X[b] - X[a]) / (b - a) * 60); vz.push((Z[b] - Z[a]) / (b - a) * 60); }
  return { n, X, Z, Y, vx, vz };
}
/** a man who looks about him: turns the head one way, waits, the other way, back; his own times, not the recording's */
function lookRound(t, w) { if (!w.lr) { w.lr = []; let a = 0.3, s = w.rnd() < 0.5 ? 1 : -1; while (a < 40) { w.lr.push([a, w.rnd() < 0.25 ? 0 : s * (0.45 + 0.55 * w.rnd()), 0.05 + 0.12 * w.gauss()]); a += 0.9 + 1.7 * w.rnd(); s = -s; } } let q = [0, 0, 0.1]; for (const x of w.lr) if (t >= x[0]) q = x; return { yaw: w.th + q[1], pitch: q[2] }; }
/** which foot is in front, and when: the moment (s) of the first landing and whose it is (0 left, 0.5 right) */
export function firstStep(F, Y) {
  const d = gauss(F.map((f, i) => (f[3 * J.footL] - f[3 * J.footR]) * Math.sin(Y[i]) + (f[3 * J.footL + 2] - f[3 * J.footR + 2]) * Math.cos(Y[i])), 1.5); for (let i = 3; i < Math.min(d.length - 3, 100); i++) { if (d[i] > 0.22 && d[i] >= d[i - 1] && d[i] > d[i + 1]) return { t: i / 60, ph: 0 }; if (d[i] < -0.22 && d[i] <= d[i - 1] && d[i] < d[i + 1]) return { t: i / 60, ph: 0.5 }; } return null;
}
export function follow(real, o = {}) {
  const p = pathOf(real.F, o), n = p.n, v0 = Math.hypot(p.vx[0], p.vz[0]), still = v0 < 0.22, lead = o.lead ?? 0.27, leadY = o.leadY ?? 0.04, pre = 6, foot = o.free ? null : firstStep(real.F, p.Y);
  const at = (A, t) => { const i = Math.max(0, Math.min(n - 1.0001, t * 60)), k = i | 0; return A[k] + (A[Math.min(n - 1, k + 1)] - A[k]) * (i - k); };
  // he walks in at the speed the recording begins with; wherever he is then, there the path is laid
  const w = new Walker(real.body, o.sheet || {}, { seed: o.seed ?? 1, x: p.X[0] - (still ? 0 : p.vx[0] * pre), z: p.Z[0] - (still ? 0 : p.vz[0] * pre), yaw: p.Y[0], ground: o.ground && ((x, z) => o.ground(x - dx, z - dz)), how: { turnMax: 4.5, turnAcc: 25, turnSpot: 3.5, turnAcc0: 25, ...(o.how || {}) } }), inp = { vx: 0, vz: 0, gait: o.gait }, out = []; let dx = 0, dz = 0;
  // the wish at any moment ahead: the recorded path, and back to it where he has strayed. He knows his way, as the person did
  // standing or going? a body that sways or leans is still standing: he sets off half a second before the hips are really under way
  const G = new Uint8Array(n); { let g = !still; for (let i = 0; i < n; i++) { const s = j => { j = Math.min(n - 1, i + j); return Math.hypot(p.vx[j], p.vz[j]); }; if (g ? s(16) < 0.12 && s(40) < 0.25 : s(o.set ?? 8) > 0.30) g = !g; G[i] = g ? 1 : 0; } } const going = t => G[Math.max(0, Math.min(n - 1, Math.round(t * 60)))];
  let now = -pre, coming = true; const wish = (dt, x, z, o) => { const t = now + dt; let vx = at(p.vx, t + lead), vz = at(p.vz, t + lead), ex = coming ? 0 : at(p.X, t) + dx - x, ez = coming ? 0 : at(p.Z, t) + dz - z; const e = Math.hypot(ex, ez), sp = Math.hypot(vx, vz); if (sp < 0.12) { vx = vz = 0; if (e < 0.16) ex = ez = 0; } const k = Math.min(0.9, 0.45 / Math.max(e, 1e-3)); if (!going(t)) { o[0] = o[1] = 0; o[2] = at(p.Y, t + leadY); return; } o[0] = vx + k * ex; o[1] = vz + k * ez; o[2] = at(p.Y, t + leadY); }, W = [0, 0, 0];
  if (!o.noplan) inp.plan = wish;
  for (let i = 0; i < pre * 60; i++) { now = still || o.ground ? -9 : i / 60 - pre - 1; inp.vx = still ? 0 : p.vx[0]; inp.vz = still ? 0 : p.vz[0]; inp.face = p.Y[0]; w.step(1 / 60, inp); }
  // both begin with the same foot in front
  if (foot && !still && !o.ground) for (let i = 0; i < 90; i++) { const to = foot.ph - w.rate * foot.t; let a = w.ph - to; a -= Math.floor(a); if (a < w.rate / 60) break; now = -(1 - a) / Math.max(w.rate, 0.3); w.step(1 / 60, inp); }      // he sees the bend that is coming already while he walks in
  dx = w.bx - p.X[0]; dz = w.bz - p.Z[0]; if (o.ground) dx = dz = 0;
  coming = false;
  for (let i = 0; i < n; i++) {
    const t = now = i / 60; wish(0, w.bx, w.bz, W); inp.vx = W[0]; inp.vz = W[1]; inp.face = W[2]; if (/looking around/.test(o.what || '')) inp.look = lookRound(t, w); w.step(1 / 60, inp);
    const a = new Float32Array(NJ * 7); a.set(w.P); a.set(w.Q, NJ * 3); for (let j = 0; j < NJ; j++) { a[3 * j] -= dx; a[3 * j + 2] -= dz; } out.push(a);
  }
  return { F: out, w, path: p };
}

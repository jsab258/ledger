// pair.mjs - the code walks the way a recorded person walked: same path, same speed, same proportions; for measuring and for the blind test.
//   follow(real, {seed, sheet}) -> frames of the code;  real = loadReal(dir, clip)
import { NJ } from '../src/body.js'; import { Walker, wrap } from '../src/walker.js';
const gauss = (A, s) => { const n = A.length, r = Math.ceil(3 * s), o = new Float64Array(n); for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let k = -r; k <= r; k++) { const j = i + k; let v; if (j < 0) v = 2 * A[0] - A[Math.min(n - 1, -j)]; else if (j >= n) v = 2 * A[n - 1] - A[Math.max(0, 2 * n - 2 - j)]; else v = A[j]; const e = Math.exp(-k * k / (2 * s * s)); a += e * v; w += e; } o[i] = a / w; } return o; };
/** where the person went, how fast, which way the hips faced: the step's own sway taken out */
export function pathOf(F) {
  const n = F.length, X = gauss(F.map(f => f[0]), 12), Z = gauss(F.map(f => f[2]), 12), yaw = []; let last = null;
  for (const f of F) { const [x, y, z, w] = [f[NJ * 3], f[NJ * 3 + 1], f[NJ * 3 + 2], f[NJ * 3 + 3]]; let a = Math.atan2(2 * (x * z + y * w), 1 - 2 * (x * x + y * y)); if (last != null) a = last + wrap(a - last); yaw.push(a); last = a; }
  const Y = gauss(yaw, 14), vx = [], vz = []; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); vx.push((X[b] - X[a]) / (b - a) * 60); vz.push((Z[b] - Z[a]) / (b - a) * 60); }
  return { n, X, Z, Y, vx, vz };
}
/** a man who looks about him: turns the head one way, waits, the other way, back; his own times, not the recording's */
function lookRound(t, w) { if (!w.lr) { w.lr = []; let a = 0.3, s = w.rnd() < 0.5 ? 1 : -1; while (a < 40) { w.lr.push([a, w.rnd() < 0.25 ? 0 : s * (0.45 + 0.55 * w.rnd()), 0.05 + 0.12 * w.gauss()]); a += 0.9 + 1.7 * w.rnd(); s = -s; } } let q = [0, 0, 0.1]; for (const x of w.lr) if (t >= x[0]) q = x; return { yaw: w.th + q[1], pitch: q[2] }; }
export function follow(real, o = {}) {
  const p = pathOf(real.F), n = p.n, v0 = Math.hypot(p.vx[0], p.vz[0]), still = v0 < 0.22, lead = o.lead ?? 0.27, leadY = o.leadY ?? 0.13, pre = 6;
  const at = (A, t) => { const i = Math.max(0, Math.min(n - 1.0001, t * 60)), k = i | 0; return A[k] + (A[Math.min(n - 1, k + 1)] - A[k]) * (i - k); };
  // he walks in at the speed the recording begins with; wherever he is then, there the path is laid
  const w = new Walker(real.body, o.sheet || {}, { seed: o.seed ?? 1, x: p.X[0] - (still ? 0 : p.vx[0] * pre), z: p.Z[0] - (still ? 0 : p.vz[0] * pre), yaw: p.Y[0], ground: o.ground && ((x, z) => o.ground(x - dx, z - dz)), how: o.how }), inp = { vx: 0, vz: 0, gait: o.gait }, out = []; let dx = 0, dz = 0;
  for (let i = 0; i < pre * 60; i++) { inp.vx = still ? 0 : p.vx[0]; inp.vz = still ? 0 : p.vz[0]; inp.face = p.Y[0]; w.step(1 / 60, inp); }
  dx = w.bx - p.X[0]; dz = w.bz - p.Z[0]; if (o.ground) dx = dz = 0;
  for (let i = 0; i < n; i++) {
    const t = i / 60; let vx = at(p.vx, t + lead), vz = at(p.vz, t + lead), ex = at(p.X, t) + dx - w.bx, ez = at(p.Z, t) + dz - w.bz; const e = Math.hypot(ex, ez), sp = Math.hypot(vx, vz), v0 = at(p.vx, t), v1 = at(p.vz, t);
    if (sp < 0.12) { vx = vz = 0; if (e < 0.16) ex = ez = 0; }
    const k = Math.min(0.9, 0.45 / Math.max(e, 1e-3)); inp.vx = vx + k * ex; inp.vz = vz + k * ez; inp.face = at(p.Y, t + leadY); if (/looking around/.test(o.what || '')) inp.look = lookRound(t, w); w.step(1 / 60, inp);
    const a = new Float32Array(NJ * 7); a.set(w.P); a.set(w.Q, NJ * 3); for (let j = 0; j < NJ; j++) { a[3 * j] -= dx; a[3 * j + 2] -= dz; } out.push(a);
  }
  return { F: out, w, path: p };
}

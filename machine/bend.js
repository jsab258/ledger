// The whole body gives way together. One pose is bent so that hands, feet, eyes and hips come where they must, and of all bodies
// that do so the likeliest is taken: the spread of joint changes was learned from the recordings (data/prior.json).
//   change d (hips 3, joints 23 x 3) ~ N(0, S);  wishes J d = r with their own looseness s   ->   d = S J' (J S J' + s2)^-1 r, repeated as the pose turns
import { NJ, NP, J, PARENT, fk } from './skel.js';
import { qmul, qexp, qlog, qinv, qrot, heading } from './math.js';
export const N = 72;
const CHAIN = []; for (let j = 0; j < NJ; j++) { const c = []; for (let k = j; k >= 0; k = PARENT[k]) c.push(k); CHAIN.push(c); }
export function openPrior(data) { const r = {}; for (const k in data) { const M = new Float64Array(N * N); let i = 0; for (let a = 0; a < N; a++) for (let b = 0; b <= a; b++) { M[a * N + b] = M[b * N + a] = data[k][i++]; } r[k] = M; }
  // the left hand working instead of the right: mirror
  const mir = []; const sgn = []; for (let k = 0; k < 3; k++) { mir.push(k); sgn.push(k === 0 ? -1 : 1); }
  const MJ = NJ; for (let j = 0; j < MJ; j++) for (let k = 0; k < 3; k++) { mir.push(3 + 3 * mirrorOf(j) + k); sgn.push(k === 0 ? 1 : -1); }
  const L = new Float64Array(N * N), R = r.one; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) L[a * N + b] = R[mir[a] * N + mir[b]] * sgn[a] * sgn[b]; r.R = R; r.L = L; r.B = r.both; r.S = r.sit;
  for (const k of ['R', 'L', 'B', 'S']) { // a little freedom everywhere, none in the collar bones (no recording moves them) and toes
    const M = r[k] = Float64Array.from(r[k]); for (let a = 0; a < N; a++) { const j = a < 3 ? -1 : (a - 3) / 3 | 0; if (j === J.LeftShoulder || j === J.RightShoulder || j === J.LeftToeBase || j === J.RightToeBase) { for (let b = 0; b < N; b++) M[a * N + b] = M[b * N + a] = 0; continue; } M[a * N + a] += a < 3 ? 2e-5 : HINGE.has(j) ? 0 : 2.5e-4; } }
  return r; }
const mirrorOf = j => { const L = [[1, 5], [2, 6], [3, 7], [4, 8], [15, 19], [16, 20], [17, 21], [18, 22]]; for (const [a, b] of L) { if (j === a) return b; if (j === b) return a; } return j; };
const D = Math.PI / 180;
// elbows and knees turn about one axis only (so in all recordings), and not beyond these angles
export const LIMB = [{ j: J.LeftForeArm, ax: [0, -.866, .5], lo: 6 * D, hi: 146 * D }, { j: J.RightForeArm, ax: [0, .866, -.5], lo: 6 * D, hi: 146 * D }, { j: J.LeftLeg, ax: [.94, .342, 0], lo: 2 * D, hi: 150 * D }, { j: J.RightLeg, ax: [.94, -.342, 0], lo: 2 * D, hi: 150 * D }];
const AXIS = {}; for (const h of LIMB) AXIS[h.j] = h.ax;
const HINGE = new Set([J.LeftLeg, J.RightLeg, J.LeftForeArm, J.RightForeArm]);
export class Bender {
  constructor(off) { this.off = off; this.P = new Float64Array(3 * NJ); this.Q = new Float64Array(4 * NJ); this.d = new Float64Array(N); this.q = new Float64Array(NP); const M = 60; this.Jm = new Float64Array(M * N); this.JS = new Float64Array(M * N); this.A = new Float64Array(M * M); this.r = new Float64Array(M); this.s2 = new Float64Array(M); this.Jr = new Float64Array(9 * NJ); }
  // base: pose array, at: offset; d0: change to start from or null. wishes: list. Leaves pose in this.q, change in this.d
  solve(S, base, at, wishes, { iters = 3, d0 = null, tol = 0 } = {}) {
    const { P, Q, d, q, Jm, JS, A, r, s2, Jr, off } = this; if (d0) d.set(d0); else d.fill(0); const y = heading([base[at + 3], base[at + 4], base[at + 5], base[at + 6]]), sy = Math.sin(y), cy = Math.cos(y); this.sy = sy; this.cy = cy;
    this.pose(base, at); if (!wishes.length) return q;
    const act = [0, 0, 0, 0], flex0 = LIMB.map(h => { const i = at + 3 + 4 * h.j, sg = base[i + 3] < 0 ? -1 : 1; return 2 * Math.atan2(sg * (base[i] * h.ax[0] + base[i + 1] * h.ax[1] + base[i + 2] * h.ax[2]), sg * base[i + 3]); });
    for (let it = 0; it < iters; it++) {
      let m = 0; Jm.fill(0);
      LIMB.forEach((h, i) => { const a = 3 + 3 * h.j, f = flex0[i] + d[a] * h.ax[0] + d[a + 1] * h.ax[1] + d[a + 2] * h.ax[2], lo = Math.min(h.lo, flex0[i]); if (f < lo - 1e-4 || act[i] < 0) { act[i] = -1; for (let k = 0; k < 3; k++) Jm[m * N + a + k] = h.ax[k]; r[m] = lo - f; s2[m] = 1e-6; m++; } else if (f > h.hi + 1e-4 || act[i] > 0) { act[i] = 1; for (let k = 0; k < 3; k++) Jm[m * N + a + k] = h.ax[k]; r[m] = h.hi - f; s2[m] = 1e-6; m++; } });
      for (let j = 0; j < NJ; j++) { const a = 3 + 3 * j, x = d[a], yv = d[a + 1], z = d[a + 2], th2 = x * x + yv * yv + z * z, o = 9 * j; if (th2 < 1e-8) { Jr[o] = Jr[o + 4] = Jr[o + 8] = 1; Jr[o + 1] = Jr[o + 2] = Jr[o + 3] = Jr[o + 5] = Jr[o + 6] = Jr[o + 7] = 0; continue; } const th = Math.sqrt(th2), c1 = (1 - Math.cos(th)) / th2, c2 = (th - Math.sin(th)) / (th2 * th); // I - c1 [d]x + c2 [d]x2
        Jr[o] = 1 - c2 * (yv * yv + z * z); Jr[o + 1] = c1 * z + c2 * x * yv; Jr[o + 2] = -c1 * yv + c2 * x * z; Jr[o + 3] = -c1 * z + c2 * x * yv; Jr[o + 4] = 1 - c2 * (x * x + z * z); Jr[o + 5] = c1 * x + c2 * yv * z; Jr[o + 6] = c1 * yv + c2 * x * z; Jr[o + 7] = -c1 * x + c2 * yv * z; Jr[o + 8] = 1 - c2 * (x * x + yv * yv); }
      for (const w of wishes) {
        const j = w.j; if (w.kind === 'pos') { const v = w.l ? qrot([Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]], w.l) : [0, 0, 0], px = P[3 * j] + v[0], py = P[3 * j + 1] + v[1], pz = P[3 * j + 2] + v[2];
          const e = [w.p[0] - px, w.p[1] - py, w.p[2] - pz], ax = w.axes || 7, el = Math.hypot(e[0], e[1], e[2]); if (el > .22) { const g = .22 / el; e[0] *= g; e[1] *= g; e[2] *= g; } let row = [-1, -1, -1]; for (let k = 0; k < 3; k++) if (ax >> k & 1) { row[k] = m; r[m] = e[k]; const s = w.s3 ? w.s3[k] : w.s; s2[m] = s * s; m++; }
          if (row[0] >= 0) { Jm[row[0] * N] = cy; Jm[row[0] * N + 2] = sy; } if (row[1] >= 0) Jm[row[1] * N + 1] = 1; if (row[2] >= 0) { Jm[row[2] * N] = -sy; Jm[row[2] * N + 2] = cy; }
          for (const k of CHAIN[j]) { if (k === j && !w.l) continue; const rx = px - P[3 * k], ry = py - P[3 * k + 1], rz = pz - P[3 * k + 2]; this.cols(k, (ux, uy, uz, c) => { if (row[0] >= 0) Jm[row[0] * N + c] = uy * rz - uz * ry; if (row[1] >= 0) Jm[row[1] * N + c] = uz * rx - ux * rz; if (row[2] >= 0) Jm[row[2] * N + c] = ux * ry - uy * rx; }); }
        } else if (w.kind === 'rot') { // whole turn of a joint in the room
          const e = qlog(qmul(w.q, qinv([Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]]))); for (let k = 0; k < 3; k++) { r[m + k] = e[k]; s2[m + k] = w.s * w.s; } for (const k of CHAIN[j]) this.cols(k, (ux, uy, uz, c) => { Jm[m * N + c] = ux; Jm[(m + 1) * N + c] = uy; Jm[(m + 2) * N + c] = uz; }); m += 3;
        } else if (w.kind === 'dir') { // one axis l of joint j shall point along w.v (unit)
          const a = qrot([Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]], w.l), v = w.v, e = [v[0] - a[0], v[1] - a[1], v[2] - a[2]]; for (let k = 0; k < 3; k++) { r[m + k] = e[k]; s2[m + k] = w.s * w.s; } for (const k of CHAIN[j]) this.cols(k, (ux, uy, uz, c) => { Jm[m * N + c] = uy * a[2] - uz * a[1]; Jm[(m + 1) * N + c] = uz * a[0] - ux * a[2]; Jm[(m + 2) * N + c] = ux * a[1] - uy * a[0]; }); m += 3;
        } else if (w.kind === 'com') { const c0 = this.com(); for (const [k, i] of [[0, 0], [2, 1]]) { r[m + i] = w.p[i] - c0[k]; s2[m + i] = w.s * w.s; } this.comRows(m); m += 2;
        } else if (w.kind === 'dof') { // one number of the change itself
          Jm[m * N + w.i] = 1; r[m] = w.v - d[w.i]; s2[m] = w.s * w.s; m++; }
        else if (w.kind === 'hinge') { const a = 3 + 3 * j; for (let k = 0; k < 3; k++) Jm[m * N + a + k] = w.ax[k]; r[m] = w.v - (d[a] * w.ax[0] + d[a + 1] * w.ax[1] + d[a + 2] * w.ax[2]); s2[m] = w.s * w.s; m++; }
      }
      // r + J d (so that the wish is about the whole change, not the step)
      for (let i = 0; i < m; i++) { let s = r[i]; const o = i * N; for (let k = 0; k < N; k++) s += Jm[o + k] * d[k]; r[i] = s; }
      for (let i = 0; i < m; i++) { const o = i * N; for (let k = 0; k < N; k++) JS[o + k] = 0; for (let a = 0; a < N; a++) { const g = Jm[o + a]; if (g === 0) continue; const so = a * N; for (let k = 0; k < N; k++) JS[o + k] += g * S[so + k]; } }
      for (let i = 0; i < m; i++) for (let k = 0; k <= i; k++) { let s = 0; const o = i * N, p = k * N; for (let a = 0; a < N; a++) { const g = Jm[p + a]; if (g !== 0) s += JS[o + a] * g; } A[i * m + k] = s + (i === k ? s2[i] : 0); }
      // Cholesky
      for (let i = 0; i < m; i++) for (let k = 0; k <= i; k++) { let s = A[i * m + k]; for (let a = 0; a < k; a++) s -= A[i * m + a] * A[k * m + a]; if (i === k) A[i * m + i] = Math.sqrt(Math.max(s, 1e-14)); else A[i * m + k] = s / A[k * m + k]; }
      for (let i = 0; i < m; i++) { let s = r[i]; for (let k = 0; k < i; k++) s -= A[i * m + k] * r[k]; r[i] = s / A[i * m + i]; } for (let i = m - 1; i >= 0; i--) { let s = r[i]; for (let k = i + 1; k < m; k++) s -= A[k * m + i] * r[k]; r[i] = s / A[i * m + i]; }
      const last = this.last ||= new Float64Array(N); last.set(d); d.fill(0); for (let i = 0; i < m; i++) { const g = r[i], o = i * N; for (let k = 0; k < N; k++) d[k] += JS[o + k] * g; }
      this.pose(base, at); if (tol) { let mx = 0; for (let k = 0; k < N; k++) mx = Math.max(mx, Math.abs(d[k] - last[k])); if (mx < tol) break; }
    }
    return q;
  }
  // columns of joint k: world axis for each of its three numbers
  cols(k, f) { const Q = this.Q, x = Q[4 * k], y = Q[4 * k + 1], z = Q[4 * k + 2], w = Q[4 * k + 3], o = 9 * k, Jr = this.Jr; const r0 = 1 - 2 * (y * y + z * z), r1 = 2 * (x * y - z * w), r2 = 2 * (x * z + y * w), r3 = 2 * (x * y + z * w), r4 = 1 - 2 * (x * x + z * z), r5 = 2 * (y * z - x * w), r6 = 2 * (x * z - y * w), r7 = 2 * (y * z + x * w), r8 = 1 - 2 * (x * x + y * y);
    for (let i = 0; i < 3; i++) { const a = Jr[o + i], b = Jr[o + 3 + i], c = Jr[o + 6 + i]; f(r0 * a + r1 * b + r2 * c, r3 * a + r4 * b + r5 * c, r6 * a + r7 * b + r8 * c, 3 + 3 * k + i); } }
  pose(base, at) { const { q, d, off, P, Q, sy, cy } = this; q[0] = base[at] + cy * d[0] + sy * d[2]; q[1] = base[at + 1] + d[1]; q[2] = base[at + 2] - sy * d[0] + cy * d[2];
    for (let j = 0; j < NJ; j++) { const a = 3 + 3 * j, i = 3 + 4 * j, dx = d[a], dy = d[a + 1], dz = d[a + 2], th = Math.sqrt(dx * dx + dy * dy + dz * dz); let s = .5, c = 1; if (th > 1e-9) { s = Math.sin(th / 2) / th; c = Math.cos(th / 2); } const bx = dx * s, by = dy * s, bz = dz * s, x = base[at + i], y = base[at + i + 1], z = base[at + i + 2], w = base[at + i + 3]; q[i] = w * bx + x * c + y * bz - z * by; q[i + 1] = w * by - x * bz + y * c + z * bx; q[i + 2] = w * bz + x * by - y * bx + z * c; q[i + 3] = w * c - x * bx - y * by - z * bz; }
    fk(off, q, 0, P, Q); }
  com() { const P = this.P; let x = 0, y = 0, z = 0; for (const [a, b, t, m] of MASS) { x += m * (P[3 * a] * (1 - t) + P[3 * b] * t); y += m * (P[3 * a + 1] * (1 - t) + P[3 * b + 1] * t); z += m * (P[3 * a + 2] * (1 - t) + P[3 * b + 2] * t); } return [x, y, z]; }
  comRows(m) { const { P, Jm, sy, cy } = this; Jm[m * N] = cy; Jm[m * N + 2] = sy; Jm[(m + 1) * N] = -sy; Jm[(m + 1) * N + 2] = cy; for (const [a, b, t, w] of MASS) for (const [j, f] of [[a, 1 - t], [b, t]]) { if (f < 1e-6) continue; const px = P[3 * j], py = P[3 * j + 1], pz = P[3 * j + 2], g = f * w; for (const k of CHAIN[j]) { if (k === j) continue; const ry = py - P[3 * k + 1], rx = px - P[3 * k], rz = pz - P[3 * k + 2]; this.cols(k, (ux, uy, uz, c) => { Jm[m * N + c] += g * (uy * rz - uz * ry); Jm[(m + 1) * N + c] += g * (ux * ry - uy * rx); }); } } }
}
// shares of the body's weight (from joint, to joint, where between, share)
export const MASS = [[J.Hips, J.Spine, .1, .142], [J.Spine, J.Spine1, .2, .139], [J.Spine1, J.Neck1, .1, .216], [J.Head, J.Head, 0, .081], ...['Left', 'Right'].flatMap(s => [[J[s + 'UpLeg'], J[s + 'Leg'], .433, .1], [J[s + 'Leg'], J[s + 'Foot'], .433, .0465], [J[s + 'Foot'], J[s + 'ToeBase'], .5, .0145], [J[s + 'Arm'], J[s + 'ForeArm'], .436, .028], [J[s + 'ForeArm'], J[s + 'Hand'], .43, .016], [J[s + 'Hand'], J[s + 'Hand'], 0, .006]])];
// the last centimetres: a limb of two bones brought exactly to a point; the end keeps its turn in the room (or takes qEnd)
export function closeLimb(off, pose, at, P, Q, a, b, c, p, qEnd = null) {
  const v3 = j => [P[3 * j], P[3 * j + 1], P[3 * j + 2]], q4 = j => [Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]], S = v3(a), E = v3(b), W = v3(c), sub = (x, y) => [x[0] - y[0], x[1] - y[1], x[2] - y[2]], len = x => Math.hypot(x[0], x[1], x[2]), cr = (x, y) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], dt = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2];
  const u = sub(E, S), f = sub(W, E), l1 = len(u), l2 = len(f); let D = sub(p, S), dl = len(D); const mx = (l1 + l2) * .9995, mn = Math.abs(l1 - l2) * 1.02; let miss = 0; if (dl > mx) { miss = dl - mx; D = D.map(x => x * mx / dl); dl = mx; } if (dl < mn) { miss = mn - dl; D = D.map(x => x * mn / dl); dl = mn; }
  // bend of the elbow: angle between u and f
  const hg = AXIS[b]; let n = hg ? qrot(q4(b), hg) : cr(u, f); const nl = len(n) || 1; n = n.map(x => x / nl); const cu = cr(u, f), now = Math.atan2(dt(cu, n), dt(u, f)), want = Math.acos(Math.max(-1, Math.min(1, (dl * dl - l1 * l1 - l2 * l2) / (2 * l1 * l2)))), rot = (ax, an) => { const s = Math.sin(an / 2); return [ax[0] * s, ax[1] * s, ax[2] * s, Math.cos(an / 2)]; };
  const r1 = rot(n, want - now); let Qb = qmul(r1, q4(b)); const f2 = qrot(r1, f), W2 = [E[0] + f2[0], E[1] + f2[1], E[2] + f2[2]], w = sub(W2, S); // swing the whole limb
  const c0 = cr(w, D), d0 = dt(w, D), lw = len(w) * dl; let r2 = [c0[0], c0[1], c0[2], lw + d0]; const rl = Math.hypot(...r2) || 1; r2 = r2.map(x => x / rl); const Qa = qmul(r2, q4(a)); Qb = qmul(r2, Qb); const Qc = qEnd || q4(c), pa = PARENT[a], par = pa < 0 ? [0, 0, 0, 1] : q4(pa);
  const set = (j, g, pq) => { const l = qmul(qinv(pq), g), i = at + 3 + 4 * j, k = Math.hypot(...l) || 1; pose[i] = l[0] / k; pose[i + 1] = l[1] / k; pose[i + 2] = l[2] / k; pose[i + 3] = l[3] / k; }; set(a, Qa, par); set(b, Qb, Qa); set(c, Qc, Qb); return miss;
}

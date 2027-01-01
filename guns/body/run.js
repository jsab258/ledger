// run.js - legs and arms for running. The walking man of src/ needs two steps to be at full speed; a man on a keyboard is there
// in a third of a second, and his legs trailed behind him. So when he runs his feet are laid anew every step: one stands still on
// the ground while the hips go over it, the other swings through, heel up, knee first. Worked out, not played off: no clip.
import { leg, clamp, mix, smooth, J } from './pose.js';

const FOOT = [J.footL, J.footR], TAU = Math.PI * 2;
/** a smooth line through points: K = [[when, a, b, c], ...] */
export function along(K, s, o) {
  let i = 0; while (i < K.length - 2 && s > K[i + 1][0]) i++; const A = K[i], B = K[i + 1], Z = K[i - 1] || A, C = K[i + 2] || B, h = B[0] - A[0], t = clamp((s - A[0]) / h, 0, 1), t2 = t * t, t3 = t2 * t;
  for (let n = 1; n < A.length; n++) { const m0 = K[i - 1] ? (B[n] - Z[n]) / (B[0] - Z[0]) * h : B[n] - A[n], m1 = K[i + 2] ? (C[n] - A[n]) / (C[0] - A[0]) * h : B[n] - A[n]; o[n - 1] = (2 * t3 - 3 * t2 + 1) * A[n] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * B[n] + (t3 - t2) * m1; } return o;
}
const O = [0, 0, 0, 0];
/** turns foot j (and the toes) flat along `yaw`, toes down by `a` */
export function sole(Q, j, yaw, a, k) { const y = yaw / 2, p = a / 2, sy = Math.sin(y), cy = Math.cos(y), sx = Math.sin(p), cx = Math.cos(p), T = [cy * sx, sy * cx, -sy * sx, cy * cx], o = 4 * j; let d = 0; for (let i = 0; i < 4; i++) d += Q[o + i] * T[i]; const s = d < 0 ? -1 : 1; let l = 0; for (let i = 0; i < 4; i++) { const v = Q[o + i] * (1 - k) + s * T[i] * k; Q[o + i] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let i = 0; i < 4; i++) Q[o + i] *= l; }

export class Run {
  constructor() { this.halt = null; this.w = 0; this.ph = 0; this.v = 0; this.acc = 0; this.hx = 0; this.hz = 1; this.land = [false, false]; this.f = [0, 1].map(() => ({ down: false, x: 0, z: 0, r: [0, 0.1, 0], th: 0, toe: 0, from: [0, 0.1, 0, 0] })); }
  /** he stops from a run: one foot goes down ahead of him and takes his weight, the other comes to it. to: where his feet shall stand */
  stop(P, y0, to, live = false) { const D = this.D || 0.35, up = [0, 1].map(i => this.part(i) >= D), ah = i => this.f[i].r[0] * this.hx + this.f[i].r[2] * this.hz, i = up[0] !== up[1] ? (up[0] ? 0 : 1) : ah(0) < ah(1) ? 0 : 1; this.halt = { t: 0, i, live, h: P[1] - y0, a: this.f.map(f => [P[0] + f.r[0], f.r[1], P[2] + f.r[2], f.th]), to }; }
  halting(b, P, dt, y0) {
    const H = this.halt; H.t += dt; this.w += (1 - this.w) * (1 - Math.exp(-dt * 25)); this.v = 0; this.acc += (-6 * (1 - smooth(H.t / 0.34)) - this.acc) * (1 - Math.exp(-dt * 12)); this.land[0] = this.land[1] = false;
    if (H.live) { this.acc *= Math.exp(-dt * 10); H.to = FOOT.map(j => [P[3 * j], P[3 * j + 2], P[3 * j + 1] - y0]); }                        // he only slows down: his feet run into those of the walking man
    for (let i = 0; i < 2; i++) { const F = this.f[i], one = i === H.i, t0 = one || H.live ? 0 : 0.13, T = one ? 0.17 : H.live ? 0.26 : 0.21, s = clamp((H.t - t0) / T, 0, 1), k = smooth(s), a = H.a[i], q = H.to[i], was = F.down; F.r[0] = mix(a[0], q[0], k) - P[0]; F.r[1] = mix(a[1], q[2] ?? b.ankle, smooth(s * 1.15)) + (one ? 0.03 : H.live ? 0.05 : 0.07) * Math.sin(Math.PI * s); F.r[2] = mix(a[2], q[1], k) - P[2]; F.th = a[3] * (1 - smooth(s * 1.4)) - (one ? 0.16 : 0.05) * Math.sin(Math.PI * s); F.toe = Math.min(0, F.th); F.down = s >= 1; F.go = null; if (F.down && !was) this.land[i] = true; }
    const up = mix(H.h, H.live ? P[1] - y0 : b.standH - 0.055 * Math.sin(Math.PI * clamp(H.t / 0.42, 0, 1)), smooth(H.t / 0.16)) + y0, dy = (up - P[1]) * this.w; for (let j = 1; j < P.length; j += 3) P[j] += dy; if (H.t > (H.live ? 0.27 : 0.36)) { this.halt = null; return true; } return false;
  }
  part(i) { return (this.ph + (i ? 0.5 : 0)) % 1; }
  /** want: runs or not; (vx, vz) how he goes; y0 the ground. Moves his hips up and down; the feet are laid later, by legs() */
  step(b, P, dt, want, vx, vz, yaw, y0) {
    const v = Math.hypot(vx, vz), L = this.land; if (want) this.halt = null; L[0] = L[1] = false; if (!want && this.w < 0.01) { this.w = 0; this.v = v; return; }
    if (this.w < 0.02) { const sx = Math.sin(yaw), sz = Math.cos(yaw), a = 3 * J.footL, c = 3 * J.footR; this.hx = sx; this.hz = sz; this.ph = (P[a] - P[c]) * sx + (P[a + 2] - P[c + 2]) * sz < 0 ? 0.14 : 0.64; this.f.forEach((f, i) => { const q = 3 * FOOT[i]; f.down = false; f.r = [P[q] - P[0], P[q + 1] - y0, P[q + 2] - P[2]]; f.th = 0; f.from = [(f.r[0]) * sx + f.r[2] * sz, f.r[1], 0.3]; f.go = this.part(i); }); this.w = 0.02; }                        // the foot that is behind pushes off, the other comes through
    this.w += ((want ? 1 : 0) - this.w) * (1 - Math.exp(-dt * (want ? 15 : 11))); this.acc += (clamp((v - this.v) / dt, -16, 16) - this.acc) * (1 - Math.exp(-dt * 12)); this.v = v;
    if (v > 0.7) { const k = 1 - Math.exp(-dt * 18); this.hx += (vx / v - this.hx) * k; this.hz += (vz / v - this.hz) * k; const l = Math.hypot(this.hx, this.hz); if (l < 0.05) { this.hx = vx / v; this.hz = vz / v; } else { this.hx /= l; this.hz /= l; } }
    const f = v > 1 ? 1.11 + 0.08 * v : 0.55 + 0.64 * v, D = this.D = clamp(0.42 - 0.025 * v, 0.28, 0.42), far = v * D / f, ahead = 0.42 * far, q = clamp((v - 2) / 3.5, 0, 1), was = [this.part(0), this.part(1)]; this.q = q; this.ph = (this.ph + f * dt) % 1; const hx = this.hx, hz = this.hz, lx = hz, lz = -hx, B = b.ball, A = b.ankle - b.ballH;
    for (let i = 0; i < 2; i++) {
      const F = this.f[i], p = this.part(i), side = (i ? -1 : 1) * mix(0.085, 0.055, q); let z, y, th, tx, tz;
      if (p < D) { // stands on the ball of the foot; the hips go over it
        if (!F.down || p < was[i]) { F.down = true; L[i] = true; F.x = P[0] + hx * (ahead + 0.01) + lx * side; F.z = P[2] + hz * (ahead + 0.01) + lz * side; if (F.go != null) { F.x = P[0] + F.r[0] + hx * B; F.z = P[2] + F.r[2] + hz * B; F.go = null; } } const s = p / D; th = 1.05 * smooth((s - 0.40) / 0.60) - 0.10 * (1 - smooth(s / 0.15)); let ox = F.x - P[0], oz = F.z - P[2], fw = ox * hx + oz * hz, sd = ox * lx + oz * lz; const m = 0.62; if (fw < -m) fw = -m; else if (fw > m) fw = m; sd = clamp(sd, -0.20, 0.20); F.x = P[0] + hx * fw + lx * sd; F.z = P[2] + hz * fw + lz * sd;
        z = -B * Math.cos(th) + A * Math.sin(th); y = b.ballH + A * Math.cos(th) + B * Math.sin(th); tx = F.x - P[0] + hx * z; tz = F.z - P[2] + hz * z; F.toe = Math.min(th, 0); F.from = [fw + z, y, th, sd];
      } else { // swings through: heel to the seat, knee ahead, down again
        F.down = false; const g = F.go != null ? F.go : D, s = clamp((p - g) / Math.max(0.05, 1 - g), 0, 1), R = F.from; const K = F.go != null && g > 0.5 ? [[0, R[0], R[1], R[2]], [0.45, 0.22 + 0.10 * q, 0.34 + 0.08 * q, 0.35], [0.78, 0.36 + 0.12 * q, 0.22, 0], [1, ahead - B, b.ankle + 0.015, -0.10]] : [[0, R[0], R[1], R[2]], [0.27, -0.36 - 0.10 * q, 0.34 + 0.22 * q, 1.20 + 0.25 * q], [0.55, 0.02 + 0.10 * q, 0.30 + 0.15 * q, 0.62], [0.80, 0.28 + 0.16 * q, 0.19 + 0.07 * q, 0.02], [1, ahead - B, b.ankle + 0.015, -0.10]]; along(K, s, O); z = O[0]; y = O[1]; th = O[2]; const sd = mix(R[3] ?? side, side, smooth(s * 1.6)); tx = hx * z + lx * sd; tz = hz * z + lz * sd; F.toe = th * 0.75;
      }
      // whatever happens, a foot comes to its place at a speed a foot can have
      { const r = F.r, dx = tx - r[0], dy = y - r[1], dz = tz - r[2], l = Math.hypot(dx, dy, dz), m = (F.down ? 13 : 15) * dt, k = l > m ? m / l : 1; r[0] += dx * k; r[1] += dy * k; r[2] += dz * k; F.th += clamp(th - F.th, -22 * dt, 22 * dt); }
    }
    const up = b.standH + b.hipDrop - 0.066 - 0.030 * q - 0.032 * Math.cos(2 * TAU * (this.ph - D / 2)) + y0, dy = (up - P[1]) * this.w; for (let j = 1; j < P.length; j += 3) P[j] += dy;
  }
  /** how far arm i swings: 1 before him, -1 behind. It goes with the other leg */
  swing(i) { return Math.cos(TAU * (this.part(1 - i) - 0.02)); }
  legs(b, P, Q, y0) {
    const w = this.w; if (w < 0.01) return; const yaw = Math.atan2(this.hx, this.hz); for (let i = 0; i < 2; i++) { const F = this.f[i], j = FOOT[i], a = 3 * j; sole(Q, j, yaw, F.th, w); sole(Q, j + 1, yaw, F.toe, w); leg(b, P, Q, i, mix(P[a], P[0] + F.r[0], w), mix(P[a + 1], y0 + F.r[1], w), mix(P[a + 2], P[2] + F.r[2], w), this.hx, 0.12, this.hz); }
  }
}

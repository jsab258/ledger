// pose.js - what the walking man cannot do by himself: crouch, reach, hold a torch, sit, climb, be held. Laid over the
// joints that src/walker.js works out, joint by joint, with weights that swell and fade. No clip here either.
import { J, NJ, PARENT } from '../../src/body.js';

const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
export const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const T = new Float64Array(4), V = new Float64Array(3);
/** turns joint j about a world axis by an angle */
export function turn(Q, j, x, y, z, a) { if (Math.abs(a) < 1e-6) return; const s = Math.sin(a / 2), w = Math.cos(a / 2); x *= s; y *= s; z *= s; const o = 4 * j, bx = Q[o], by = Q[o + 1], bz = Q[o + 2], bw = Q[o + 3]; Q[o] = w * bx + x * bw + y * bz - z * by; Q[o + 1] = w * by - x * bz + y * bw + z * bx; Q[o + 2] = w * bz + x * by - y * bx + z * bw; Q[o + 3] = w * bw - x * bx - y * by - z * bz; }
export function rot(Q, j, x, y, z) { const o = 4 * j, a = Q[o], b = Q[o + 1], c = Q[o + 2], d = Q[o + 3], ix = d * x + b * z - c * y, iy = d * y + c * x - a * z, iz = d * z + a * y - b * x, iw = -a * x - b * y - c * z; V[0] = ix * d + iw * -a + iy * -c - iz * -b; V[1] = iy * d + iw * -b + iz * -a - ix * -c; V[2] = iz * d + iw * -c + ix * -b - iy * -a; return V; }
/** frame from the axis up along the bone and the hinge axis (to his left) */
export function frame(Q, j, ux, uy, uz, lx, ly, lz) {
  let l = 1 / (Math.hypot(ux, uy, uz) || 1); ux *= l; uy *= l; uz *= l; let d = lx * ux + ly * uy + lz * uz; lx -= d * ux; ly -= d * uy; lz -= d * uz; l = 1 / (Math.hypot(lx, ly, lz) || 1); lx *= l; ly *= l; lz *= l; const fx = ly * uz - lz * uy, fy = lz * ux - lx * uz, fz = lx * uy - ly * ux, a = lx, b = ux, c = fx, e = uy, f = fy, h = uz, i = fz, dd = ly, g = lz, t = a + e + i; let x, y, z, w;
  if (t > 0) { const s = 0.5 / Math.sqrt(t + 1); w = 0.25 / s; x = (h - f) * s; y = (c - g) * s; z = (dd - b) * s; } else if (a > e && a > i) { const s = 2 * Math.sqrt(1 + a - e - i); w = (h - f) / s; x = 0.25 * s; y = (b + dd) / s; z = (c + g) / s; } else if (e > i) { const s = 2 * Math.sqrt(1 + e - a - i); w = (c - g) / s; x = (b + dd) / s; y = 0.25 * s; z = (f + h) / s; } else { const s = 2 * Math.sqrt(1 + i - a - e); w = (dd - b) / s; x = (c + g) / s; y = (f + h) / s; z = 0.25 * s; }
  T[0] = x; T[1] = y; T[2] = z; T[3] = w; return T;
}
export function lay(Q, j, k) { const o = 4 * j; let d = 0; for (let i = 0; i < 4; i++) d += Q[o + i] * T[i]; const s = d < 0 ? -1 : 1; let l = 0; for (let i = 0; i < 4; i++) { const v = Q[o + i] * (1 - k) + s * T[i] * k; Q[o + i] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let i = 0; i < 4; i++) Q[o + i] *= l; }

/** joints below j follow their parents again */
const ORDER = [[J.spine, J.loin, J.chest, J.neck, J.head, J.crown, J.clavL, J.armL, J.foreL, J.handL, J.fingL, J.clavR, J.armR, J.foreR, J.handR, J.fingR]];
export function follow(b, P, Q, list) { const o = b.off; for (const j of list) { const p = PARENT[j], v = rot(Q, p, o[3 * j], o[3 * j + 1], o[3 * j + 2]); P[3 * j] = P[3 * p] + v[0]; P[3 * j + 1] = P[3 * p + 1] + v[1]; P[3 * j + 2] = P[3 * p + 2] + v[2]; } }

/** two bones from S to T: where the joint between them sits. (kx,ky,kz) is the way it points */
const M = new Float64Array(3);
function knee(sx, sy, sz, tx, ty, tz, a, c, kx, ky, kz) { let dx = tx - sx, dy = ty - sy, dz = tz - sz, d = Math.hypot(dx, dy, dz) || 1e-6; const D = clamp(d, Math.abs(a - c) + 0.01, a + c - 0.002); dx /= d; dy /= d; dz /= d; const u = (a * a - c * c + D * D) / (2 * D), h = Math.sqrt(Math.max(0, a * a - u * u)); const q = kx * dx + ky * dy + kz * dz; kx -= q * dx; ky -= q * dy; kz -= q * dz; const l = 1 / (Math.hypot(kx, ky, kz) || 1); M[0] = sx + dx * u + kx * l * h; M[1] = sy + dy * u + ky * l * h; M[2] = sz + dz * u + kz * l * h; V[0] = sx + dx * D; V[1] = sy + dy * D; V[2] = sz + dz * D; return M; }

/** an arm reaches for a point: i 0 left, 1 right; k weight; (ex,ey,ez) where the elbow points; palm turn */
export function arm(b, P, Q, i, tx, ty, tz, k, ex, ey, ez, twist = 0) {
  if (k <= 0.001) return; const ja = i ? J.armR : J.armL, S = 3 * ja, sx = P[S], sy = P[S + 1], sz = P[S + 2], m = knee(sx, sy, sz, tx, ty, tz, b.uarm, b.farm, ex, ey, ez), mx = m[0], my = m[1], mz = m[2], wx = V[0], wy = V[1], wz = V[2];
  const ux = mx - sx, uy = my - sy, uz = mz - sz, fx = wx - mx, fy = wy - my, fz = wz - mz; let lx = fy * uz - fz * uy, ly = fz * ux - fx * uz, lz = fx * uy - fy * ux; if (Math.hypot(lx, ly, lz) < 1e-4) { lx = 1; ly = lz = 0; }
  frame(Q, ja, -ux, -uy, -uz, lx, ly, lz); lay(Q, ja, k); frame(Q, ja + 1, -fx, -fy, -fz, lx, ly, lz); lay(Q, ja + 1, k); lay(Q, ja + 2, k); if (twist) { const l = 1 / Math.hypot(fx, fy, fz); turn(Q, ja + 2, fx * l, fy * l, fz * l, twist * k); }
  for (let n = 0; n < 4; n++) if (n < 1) for (let q = 0; q < 4; q++) Q[4 * (ja + 3) + q] = mix(Q[4 * (ja + 3) + q], Q[4 * (ja + 2) + q], k); { const o = 4 * (ja + 3), l = 1 / Math.hypot(Q[o], Q[o + 1], Q[o + 2], Q[o + 3]); for (let q = 0; q < 4; q++) Q[o + q] *= l; } follow(b, P, Q, [ja + 1, ja + 2, ja + 3]);
}
/** a leg to a given ankle; the foot keeps its own turn */
export function leg(b, P, Q, i, tx, ty, tz, kx, ky, kz) { const jt = i ? J.thighR : J.thighL, o = 3 * jt, sx = P[o], sy = P[o + 1], sz = P[o + 2], m = knee(sx, sy, sz, tx, ty, tz, b.thigh, b.shin, kx, ky, kz), mx = m[0], my = m[1], mz = m[2], ax = V[0], ay = V[1], az = V[2]; const ux = mx - sx, uy = my - sy, uz = mz - sz, fx = ax - mx, fy = ay - my, fz = az - mz; let lx = uy * fz - uz * fy, ly = uz * fx - ux * fz, lz = ux * fy - uy * fx; if (Math.hypot(lx, ly, lz) < 1e-4) { lx = kz; ly = 0; lz = -kx; } frame(Q, jt, -ux, -uy, -uz, lx, ly, lz); lay(Q, jt, 1); frame(Q, jt + 1, -fx, -fy, -fz, lx, ly, lz); lay(Q, jt + 1, 1); P[3 * jt + 3] = mx; P[3 * jt + 4] = my; P[3 * jt + 5] = mz; P[3 * jt + 6] = ax; P[3 * jt + 7] = ay; P[3 * jt + 8] = az; follow(b, P, Q, [jt + 3]); }

/** lowers, bends and turns the trunk and keeps the feet where they are.
 *  o: { low m, back m, side m, pitch, twist, roll, head (extra nod), headYaw } all in metres and radians; f = the way he faces */
export function trunk(b, P, Q, yaw, o) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw), lx = fz, lz = -fx, F = [J.footL, J.footR].map(j => [P[3 * j], P[3 * j + 1], P[3 * j + 2]]), kn = [J.shinL, J.shinR].map((j, i) => { const h = 3 * (i ? J.thighR : J.thighL), a = 3 * (i ? J.footR : J.footL); return [P[3 * j] - (P[h] + P[a]) / 2, P[3 * j + 1] - (P[h + 1] + P[a + 1]) / 2, P[3 * j + 2] - (P[h + 2] + P[a + 2]) / 2]; });
  P[0] += -fx * (o.back || 0) + lx * (o.side || 0); P[1] -= o.low || 0; P[2] += -fz * (o.back || 0) + lz * (o.side || 0);
  const pit = o.pitch || 0, tw = o.twist || 0, ro = o.roll || 0, share = [[J.pelvis, 0.42, 0.25, 0.4], [J.spine, 0.62, 0.45, 0.6], [J.loin, 0.82, 0.7, 0.8], [J.chest, 1, 1, 1], [J.neck, 0.72, 1, 0.8], [J.head, 0.22, 1, 0.5], [J.crown, 0.22, 1, 0.5]];
  for (const [j, a, c, d] of share) { turn(Q, j, lx, 0, lz, pit * a); turn(Q, j, 0, 1, 0, tw * c); turn(Q, j, fx, 0, fz, ro * d); } if (o.head || o.headYaw) for (const j of [J.neck, J.head, J.crown]) { const k = j === J.neck ? 0.4 : 1; turn(Q, j, lx, 0, lz, (o.head || 0) * k); turn(Q, j, 0, 1, 0, (o.headYaw || 0) * k); }
  const hang = o.hang ?? 0.35; for (const s of [J.clavL, J.clavR]) { turn(Q, s, lx, 0, lz, pit); turn(Q, s, 0, 1, 0, tw); turn(Q, s, fx, 0, fz, ro); for (let n = 1; n < 5; n++) { turn(Q, s + n, lx, 0, lz, pit * hang); turn(Q, s + n, 0, 1, 0, tw); } }
  follow(b, P, Q, ORDER[0]); follow(b, P, Q, [J.thighL, J.thighR]);
  for (let i = 0; i < 2; i++) { const j = i ? J.thighR : J.thighL, h = 3 * j; let [ax, ay, az] = F[i]; if (o.feet) { ax = o.feet[i][0]; ay = o.feet[i][1]; az = o.feet[i][2]; } const L = b.thigh + b.shin - 0.004, d = Math.hypot(ax - P[h], ay - P[h + 1], az - P[h + 2]); if (d > L) { const q = L / d; ax = P[h] + (ax - P[h]) * q; ay = P[h + 1] + (ay - P[h + 1]) * q; az = P[h + 2] + (az - P[h + 2]) * q; } const w = i ? -1 : 1, out = 0.22 + 0.25 * clamp((o.low || 0) * 2.5, 0, 1); leg(b, P, Q, i, ax, ay, az, kn[i][0] * 3 + fx + lx * w * out, kn[i][1] * 3 + 0.05, kn[i][2] * 3 + fz + lz * w * out); }
}
/** nothing in a body jumps. What a change of pose turns a joint in one step, far quicker than the step before, is held back and given
 *  out again over a tenth of a second; the same for where the hips are. S is the memory of one body */
const LIST = Array.from({ length: NJ - 1 }, (_, i) => i + 1), A = new Float64Array(NJ * 3), B = new Float64Array(NJ * 3), QS = new Float64Array(NJ * 4);
export function soften(b, P, Q, S, dt) {
  if (!S.q) { S.q = Float64Array.from(Q); S.w = new Float64Array(NJ); S.d = new Float64Array(NJ * 4); for (let j = 0; j < NJ; j++) S.d[4 * j + 3] = 1; S.p = [P[0], P[1], P[2]]; S.v = [0, 0, 0]; S.e = [0, 0, 0]; return 0; }
  const k = Math.exp(-dt / 0.055); let on = 0;
  for (let j = 0; j < NJ; j++) {
    const o = 4 * j, x = Q[o], y = Q[o + 1], z = Q[o + 2], w = Q[o + 3], a = S.q[o], c = S.q[o + 1], e = S.q[o + 2], f = S.q[o + 3], ang = 2 * Math.acos(Math.min(1, Math.abs(x * a + y * c + z * e + w * f))), D = S.d;
    if (ang > 0.16 && ang > 2.0 * S.w[j] + 0.05) { // held back: D * old * inverse(new)
      const px = f * -x + a * w + c * -z - e * -y, py = f * -y - a * -z + c * w + e * -x, pz = f * -z + a * -y - c * -x + e * w, pw = f * w - a * -x - c * -y - e * -z, dx = D[o], dy = D[o + 1], dz = D[o + 2], dw = D[o + 3];
      D[o] = dw * px + dx * pw + dy * pz - dz * py; D[o + 1] = dw * py - dx * pz + dy * pw + dz * px; D[o + 2] = dw * pz + dx * py - dy * px + dz * pw; D[o + 3] = dw * pw - dx * px - dy * py - dz * pz;
    } else S.w[j] = ang;
    { let s = D[o + 3] < 0 ? -1 : 1, m = Math.hypot(D[o], D[o + 1], D[o + 2]); if (m > 0.004) { on++; const h = Math.atan2(m, D[o + 3] * s) * k, q = Math.sin(h) / m * s; D[o] *= q; D[o + 1] *= q; D[o + 2] *= q; D[o + 3] = Math.cos(h); } else { D[o] = D[o + 1] = D[o + 2] = 0; D[o + 3] = 1; } }
    S.q[o] = x; S.q[o + 1] = y; S.q[o + 2] = z; S.q[o + 3] = w;
  }
  const v = [P[0] - S.p[0], P[1] - S.p[1], P[2] - S.p[2]], j = Math.hypot(v[0] - S.v[0], v[1] - S.v[1], v[2] - S.v[2]); for (let i = 0; i < 3; i++) { S.p[i] = P[i]; if (j > 0.035) S.e[i] -= v[i] - S.v[i]; else S.v[i] = v[i]; S.e[i] *= k; } if (j > 0.035) for (let i = 0; i < 3; i++) S.v[i] *= 0.8;
  const far = Math.hypot(...S.e); if (far > 0.6) for (let i = 0; i < 3; i++) S.e[i] *= 0.6 / far; if (!on && far < 0.002) { S.e[0] = S.e[1] = S.e[2] = 0; return 0; }
  for (let i = 0; i < NJ * 4; i += 4) { const D = S.d, dx = D[i], dy = D[i + 1], dz = D[i + 2], dw = D[i + 3], x = Q[i], y = Q[i + 1], z = Q[i + 2], w = Q[i + 3]; QS[i] = dw * x + dx * w + dy * z - dz * y; QS[i + 1] = dw * y - dx * z + dy * w + dz * x; QS[i + 2] = dw * z + dx * y - dy * x + dz * w; QS[i + 3] = dw * w - dx * x - dy * y - dz * z; }
  A[0] = A[1] = A[2] = B[0] = B[1] = B[2] = 0; follow(b, A, QS, LIST); follow(b, B, Q, LIST); for (let i = 0; i < NJ * 3; i++) P[i] += A[i] - B[i] + S.e[i % 3]; Q.set(QS); return on || 1;
}
export { J, NJ, clamp, mix };

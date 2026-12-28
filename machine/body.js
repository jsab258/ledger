// A body of a given size, and recordings laid onto it.
import { NJ, NP, J, NAMES, PARENT, MIRROR, fk } from './skel.js';
import { qmul, qinv, qrot, qnorm, yawq, heading, qslerp, clamp } from './math.js';
// sole of the shoe under the ankle joint, and the ball of the foot (joint of the toes) over the floor when standing, for the mean body
export const ANKLE = .062, BALL = .022, HEIGHT = 1.70;
export function makeOff(mean, h = HEIGHT, legs = 1) { const s = h / HEIGHT, off = new Float64Array(3 * NJ); for (let j = 0; j < NJ; j++) for (let k = 0; k < 3; k++) off[3 * j + k] = mean[j][k] * s * (/Leg|Foot|UpLeg/.test(NAMES[j]) ? legs : 1); return off; }
const L = (off, j) => Math.hypot(off[3 * j], off[3 * j + 1], off[3 * j + 2]);
export const legLength = off => L(off, J.LeftLeg) + L(off, J.LeftFoot) + ANKLE * L(off, J.LeftLeg) / .4;
export const armLength = off => L(off, J.LeftForeArm) + L(off, J.LeftHand);
export function mirrorPose(src, at, dst, to) { dst[to] = -src[at]; dst[to + 1] = src[at + 1]; dst[to + 2] = src[at + 2]; for (let j = 0; j < NJ; j++) { const a = at + 3 + 4 * j, b = to + 3 + 4 * MIRROR[j]; dst[b] = src[a]; dst[b + 1] = -src[a + 1]; dst[b + 2] = -src[a + 2]; dst[b + 3] = src[a + 3]; } }
export function mirrorOff(off) { const o = new Float64Array(3 * NJ); for (let j = 0; j < NJ; j++) { const m = MIRROR[j]; o[3 * m] = -off[3 * j]; o[3 * m + 1] = off[3 * j + 1]; o[3 * m + 2] = off[3 * j + 2]; } return o; }
// a piece of a recording: { off, T, pose } in the recording's own room and size
export function cut(m, from, to, mirror) { from = Math.max(0, Math.round(from)); to = Math.min(m.T, Math.round(to)); const T = to - from, pose = new Float64Array(T * NP); if (mirror) for (let t = 0; t < T; t++) mirrorPose(m.pose, (from + t) * NP, pose, t * NP); else pose.set(m.pose.subarray(from * NP, to * NP)); return { id: m.id, from, mirror: !!mirror, T, off: mirror ? mirrorOff(m.off) : m.off, pose }; }
// lay it onto another body: turns stay, the way of the hips grows with the legs
export function onto(seg, off, anchor = null) { const k = legLength(off) / legLength(seg.off), pose = Float64Array.from(seg.pose), a = anchor || [seg.pose[0], seg.pose[2]]; for (let t = 0; t < seg.T; t++) { const i = t * NP; pose[i] = a[0] + (pose[i] - a[0]) * k; pose[i + 1] *= k; pose[i + 2] = a[1] + (pose[i + 2] - a[1]) * k; } return { ...seg, off, pose }; }
// turn about the vertical and shift: point c goes to p
export function place(seg, yaw, c, p) { const q = yawq(yaw), s = Math.sin(yaw), k = Math.cos(yaw), pose = seg.pose; for (let t = 0; t < seg.T; t++) { const i = t * NP, x = pose[i] - c[0], z = pose[i + 2] - c[1]; pose[i] = p[0] + k * x + s * z; pose[i + 2] = p[1] - s * x + k * z; const r = qmul(q, [pose[i + 3], pose[i + 4], pose[i + 5], pose[i + 6]]); pose[i + 3] = r[0]; pose[i + 4] = r[1]; pose[i + 5] = r[2]; pose[i + 6] = r[3]; } return seg; }
export const headingAt = (pose, t) => heading([pose[t * NP + 3], pose[t * NP + 4], pose[t * NP + 5], pose[t * NP + 6]]);
// joints of all frames: P (T x 69), Q (T x 92)
export function joints(m, step = 1) { const n = Math.ceil(m.T / step), P = new Float64Array(n * 3 * NJ), Q = new Float64Array(n * 4 * NJ); for (let i = 0; i < n; i++) fk(m.off, m.pose, i * step * NP, P.subarray(i * 69, i * 69 + 69), Q.subarray(i * 92, i * 92 + 92)); return { n, P, Q }; }
// when does each foot stand, and on what: ball still and low. Returns per side a list of { a, b, x, z, yaw, flat }
export function plants(m, F = joints(m)) {
  const res = []; const T = m.T;
  for (const S of ['Left', 'Right']) { const b = J[S + 'ToeBase'], f = J[S + 'Foot'], on = new Uint8Array(T);
    for (let t = 0; t < T; t++) { const a = Math.max(0, t - 3), c = Math.min(T - 1, t + 3), dt = (c - a) / 60, i = a * 69 + 3 * b, k = c * 69 + 3 * b, v = Math.hypot(F.P[k] - F.P[i], F.P[k + 1] - F.P[i + 1], F.P[k + 2] - F.P[i + 2]) / dt; on[t] = v < .24 && F.P[t * 69 + 3 * b + 1] < .085 ? 1 : 0; }
    const list = []; let s = -1; for (let t = 0; t <= T; t++) { if (t < T && on[t]) { if (s < 0) s = t; } else if (s >= 0) { list.push([s, t - 1]); s = -1; } }
    const mg = []; for (const [a, b2] of list) { const l = mg[mg.length - 1]; if (l && a - l[1] < 6) { const i = l[1] * 69 + 3 * b, k = a * 69 + 3 * b; if (Math.hypot(F.P[k] - F.P[i], F.P[k + 2] - F.P[i + 2]) < .05) { l[1] = b2; continue; } } mg.push([a, b2]); }
    const out = []; for (const [a, c] of mg) { if (c - a < 5 && a > 0 && c < T - 1) continue; let x = 0, z = 0, sx = 0, cx = 0, n = 0; for (let t = a; t <= c; t++) { x += F.P[t * 69 + 3 * b]; z += F.P[t * 69 + 3 * b + 2]; const q = [F.Q[t * 92 + 4 * f], F.Q[t * 92 + 4 * f + 1], F.Q[t * 92 + 4 * f + 2], F.Q[t * 92 + 4 * f + 3]], y = heading(q); sx += Math.sin(y); cx += Math.cos(y); n++; } out.push({ a, b: c, x: x / n, z: z / n, yaw: Math.atan2(sx, cx) }); }
    res.push(out); }
  return res;
}

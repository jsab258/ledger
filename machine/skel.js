// The skeleton of the recordings, 23 joints. A pose is 3 numbers (place of the hips) and 23 quaternions (local).
import { qrot, qmul } from './math.js';
export const NAMES = ['Hips','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase','LowerBack','Spine','Spine1','Neck','Neck1','Head',
  'LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand'];
export const PARENT = [-1,0,1,2,3,0,5,6,7,0,9,10,11,12,13,11,15,16,17,11,19,20,21];
export const NJ = 23, NP = 3 + 4 * NJ;
export const J = Object.fromEntries(NAMES.map((n, i) => [n, i]));
// mirror partner of each joint
export const MIRROR = NAMES.map(n => J[n.startsWith('Left') ? n.replace('Left', 'Right') : n.startsWith('Right') ? n.replace('Right', 'Left') : n]);
// places and turns in the room of one pose. off: 69 numbers. outP 69, outQ 92.
export function fk(off, pose, at, P, Q) {
  for (let j = 0; j < NJ; j++) {
    const p = PARENT[j], a = at + 3 + 4 * j, lx = pose[a], ly = pose[a + 1], lz = pose[a + 2], lw = pose[a + 3];
    if (p < 0) { P[0] = pose[at]; P[1] = pose[at + 1]; P[2] = pose[at + 2]; Q[0] = lx; Q[1] = ly; Q[2] = lz; Q[3] = lw; continue; }
    const q = 4 * p, x = Q[q], y = Q[q + 1], z = Q[q + 2], w = Q[q + 3], o = 3 * j, vx = off[o], vy = off[o + 1], vz = off[o + 2];
    const tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx);
    P[o] = P[3 * p] + vx + w * tx + y * tz - z * ty; P[o + 1] = P[3 * p + 1] + vy + w * ty + z * tx - x * tz; P[o + 2] = P[3 * p + 2] + vz + w * tz + x * ty - y * tx;
    const b = 4 * j;
    Q[b] = w * lx + x * lw + y * lz - z * ly; Q[b + 1] = w * ly - x * lz + y * lw + z * lx; Q[b + 2] = w * lz + x * ly - y * lx + z * lw; Q[b + 3] = w * lw - x * lx - y * ly - z * lz;
  }
}
export const vec = (P, j) => [P[3 * j], P[3 * j + 1], P[3 * j + 2]];
export const quat = (Q, j) => [Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]];
export const setq = (A, i, q) => { A[i] = q[0]; A[i + 1] = q[1]; A[i + 2] = q[2]; A[i + 3] = q[3]; };
// a point given in a joint's own axes, in the room
export const point = (P, Q, j, l) => { const v = qrot(quat(Q, j), l); return [P[3 * j] + v[0], P[3 * j + 1] + v[1], P[3 * j + 2] + v[2]]; };

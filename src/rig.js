// rig.js - the walker on another skeleton, by one table of joints.
// The table says which bone is which joint. Everything else is read out of the skeleton as it stands in its file (T-pose, A-pose, any bone axes, any
// lengths, any unit, bones between that are not in the table): from it the body table for the walker, and the turn that brings each bone to "standing, arms hanging".
import { J, NJ, NAMES, PARENT, finish } from './body.js';

/** joint -> name of the bone. A name may miss its "mixamorig:" or its dots: only letters and digits are compared, large = small. */
export const TABLE = {
  mixamo: { pelvis: 'Hips', spine: 'Spine', loin: 'Spine1', chest: 'Spine2', neck: 'Neck', head: 'Head', clavL: 'LeftShoulder', armL: 'LeftArm', foreL: 'LeftForeArm', handL: 'LeftHand', clavR: 'RightShoulder', armR: 'RightArm', foreR: 'RightForeArm', handR: 'RightHand', thighL: 'LeftUpLeg', shinL: 'LeftLeg', footL: 'LeftFoot', toeL: 'LeftToeBase', thighR: 'RightUpLeg', shinR: 'RightLeg', footR: 'RightFoot', toeR: 'RightToeBase',
    fingers: { L: ['LeftHandIndex1', 'LeftHandIndex2', 'LeftHandMiddle1', 'LeftHandMiddle2', 'LeftHandRing1', 'LeftHandRing2', 'LeftHandPinky1', 'LeftHandPinky2'], R: ['RightHandIndex1', 'RightHandIndex2', 'RightHandMiddle1', 'RightHandMiddle2', 'RightHandRing1', 'RightHandRing2', 'RightHandPinky1', 'RightHandPinky2'] } },
  vrm: { pelvis: 'hips', spine: 'spine', loin: 'chest', chest: 'upperChest', neck: 'neck', head: 'head', clavL: 'leftShoulder', armL: 'leftUpperArm', foreL: 'leftLowerArm', handL: 'leftHand', clavR: 'rightShoulder', armR: 'rightUpperArm', foreR: 'rightLowerArm', handR: 'rightHand', thighL: 'leftUpperLeg', shinL: 'leftLowerLeg', footL: 'leftFoot', toeL: 'leftToes', thighR: 'rightUpperLeg', shinR: 'rightLowerLeg', footR: 'rightFoot', toeR: 'rightToes', fingers: { L: [], R: [] } },
  unreal: { pelvis: 'pelvis', spine: 'spine_01', loin: 'spine_02', chest: 'spine_03', neck: 'neck_01', head: 'head', clavL: 'clavicle_l', armL: 'upperarm_l', foreL: 'lowerarm_l', handL: 'hand_l', clavR: 'clavicle_r', armR: 'upperarm_r', foreR: 'lowerarm_r', handR: 'hand_r', thighL: 'thigh_l', shinL: 'calf_l', footL: 'foot_l', toeL: 'ball_l', thighR: 'thigh_r', shinR: 'calf_r', footR: 'foot_r', toeR: 'ball_r', fingers: { L: [], R: [] } },
};
const plain = s => s.replace(/^.*[:|]/, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const inv = q => [-q[0], -q[1], -q[2], q[3]];
const rot = (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; };
const unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
/** the shortest turn that brings direction a to direction b */
const between = (a, b) => { a = unit(a); b = unit(b); const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (d < -0.9999) return [0, 0, 1, 0]; const q = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], 1 + d], l = Math.hypot(...q); return q.map(x => x / l); };
const DOWN = [0, -1, 0];

export class Rig {
  /** root: a three.js object that holds the bones, standing in its rest pose, feet on y = 0, face to +z (or say front: yaw in radians). table: one of TABLE or your own. */
  constructor(root, table = TABLE.mixamo, o = {}) {
    this.root = root; root.updateMatrixWorld(true); const by = {}; root.traverse(b => { if (b.isBone) by[plain(b.name)] ??= b; });
    const find = n => by[plain(n)], bone = this.bone = NAMES.map(n => table[n] ? find(table[n]) : null), miss = NAMES.filter((n, j) => !bone[j] && !['fingL', 'fingR', 'crown', 'loin', 'spine', 'toeL', 'toeR', 'clavL', 'clavR', 'neck'].includes(n));
    if (miss.length) throw new Error('no bone for: ' + miss.map(n => `${n} (${table[n]})`).join(', '));
    // the skeleton as it stands, in the frame of the root
    const im = root.matrixWorld.clone().invert(), V = root.position.constructor, Qt = root.quaternion.constructor, get = b => { const m = im.clone().multiply(b.matrixWorld), p = new V(), q = new Qt(), s = new V(); m.decompose(p, q, s); return { p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w], s: s.x }; }, turn = o.front ? [0, Math.sin(-o.front / 2), 0, Math.cos(-o.front / 2)] : [0, 0, 0, 1];
    const rest = bone.map(b => b && get(b)), P = rest.map(r => r && rot(turn, r.p)), H = NAMES.map(() => [0, 0, 0, 1]), low = o.floor ?? 0;
    // joints his skeleton does not have are put where they would be
    const mid = (a, b, t) => P[a].map((x, k) => x + (P[b][k] - x) * t), up = P[J.head]; if (!P[J.neck]) P[J.neck] = mid(J.chest, J.head, 0.6); if (!P[J.spine]) P[J.spine] = mid(J.pelvis, J.chest, 0.3); if (!P[J.loin]) P[J.loin] = mid(J.spine, J.chest, 0.5);
    const tall = o.height ?? (up[1] - low) * 1.125; for (const s of 'LR') { if (!P[J['clav' + s]]) P[J['clav' + s]] = mid(J.chest, J['arm' + s], 0.25); const f = P[J['foot' + s]]; if (!P[J['toe' + s]]) P[J['toe' + s]] = [f[0], low + 0.022, f[2] + 0.072 * tall]; }
    // the turn from his rest pose to standing straight with hanging arms, joint by joint
    const dir = (a, b) => P[b].map((x, k) => x - P[a][k]);
    for (const s of 'LR') {
      const a = J['arm' + s], f = a + 1, h = a + 2, g = a + 3, t = J['thigh' + s], q = t + 2; H[a] = between(dir(a, f), DOWN); H[f] = between(dir(f, h), DOWN); const fg = table.fingers?.[s]?.map(find).find(Boolean), tip = fg ? rot(turn, get(fg).p) : null; H[h] = H[g] = tip ? between(tip.map((x, k) => x - P[h][k]), DOWN) : H[f]; P[g] = P[h].map((x, k) => x + (tip ? tip[k] - x : (P[h][k] - P[f][k]) * 0.35));
      H[t] = between(dir(t, t + 1), DOWN); H[t + 1] = between(dir(t + 1, q), DOWN); const d = dir(q, q + 1), y = Math.atan2(d[0], d[2]); H[q] = H[q + 1] = [0, Math.sin(-y / 2), 0, Math.cos(-y / 2)];
    }
    P[J.crown] = [up[0], up[1] + 0.115 * tall, up[2]]; const off = new Float64Array(NJ * 3);
    for (let j = 1; j < NJ; j++) { const p = PARENT[j], v = rot(H[p], dir(p, j)); for (let k = 0; k < 3; k++) off[3 * j + k] = v[k]; }
    for (const [a, b] of [['thigh', 1], ['clav', 1], ['arm', 1]]) { const l = 3 * J[a + 'L'], r = 3 * J[a + 'R'], x = (off[l] - off[r]) / 2, y = (off[l + 1] + off[r + 1]) / 2, z = (off[l + 2] + off[r + 2]) / 2; off[l] = x; off[r] = -x; off[l + 1] = off[r + 1] = y; off[l + 2] = off[r + 2] = z; }
    const ankle = (P[J.footL][1] + P[J.footR][1]) / 2 - low; for (const s of 'LR') off[3 * J['toe' + s]] = 0;
    /** the body for `new Walker(rig.body, sheet)` */
    this.body = finish({ off, height: tall, ankle, heelBack: o.heelBack ?? 0.034 * tall, toeLen: o.toeLen ?? 0.04 * tall });
    // what each bone needs every picture: turn of the joint x this
    this.fix = rest.map((r, j) => r && Float64Array.from(mul(mul(H[j], turn), r.q))); this.back = inv(turn); this.scale = rest[J.pelvis].s;
    const parentOf = b => { let p = b.parent; while (p && p !== root && !bone.includes(p)) p = p.parent; return p && p !== root ? bone.indexOf(p) : -1; };
    // bones between two joints of the table keep their rest; their part of the chain is worked out once
    this.up = bone.map(b => b && parentOf(b)); this.via = bone.map((b, j) => { if (!b) return null; const p = this.up[j], a = p < 0 ? [0, 0, 0, 1] : rest[p].q, m = get(b.parent).q; return Float64Array.from(p < 0 && (b.parent === root) ? [0, 0, 0, 1] : mul(inv(a), m)); });
    this.order = bone.map((b, j) => j).filter(j => bone[j]).sort((a, b) => depth(bone[a]) - depth(bone[b])); this.W = new Float64Array(NJ * 4); this.curl = ['L', 'R'].map(s => (table.fingers?.[s] || []).map(find).filter(Boolean).map(b => ({ b, q: b.quaternion.clone(), ax: b.quaternion.clone().set(0, 0, 0, 1) })));
    const pb = bone[J.pelvis].parent; this.pin = pb === root ? null : pb; this.v = new V(); this.q = new Qt(); this.m = root.matrixWorld.clone();
    // the axis a finger bends about, in the frame of its own parent: across the hand
    ['L', 'R'].forEach((s, i) => { const h = J['hand' + s]; for (const c of this.curl[i]) { const q = get(c.b.parent).q, across = rot(inv(turn), rot(inv(H[h]), [s === 'L' ? 0 : 0, 0, 1])); const a = rot(inv(q), across); c.x = a[0]; c.y = a[1]; c.z = a[2]; c.s = s === 'L' ? -1 : 1; } });
  }
  /** once a picture, after w.step(): puts the pose of the walker on the bones */
  apply(w) {
    const Q = w.Q, P = w.P, W = this.W, bone = this.bone;
    for (const j of this.order) {
      const f = this.fix[j], a = 4 * j, qx = Q[a], qy = Q[a + 1], qz = Q[a + 2], qw = Q[a + 3];
      const x = qw * f[0] + qx * f[3] + qy * f[2] - qz * f[1], y = qw * f[1] - qx * f[2] + qy * f[3] + qz * f[0], z = qw * f[2] + qx * f[1] - qy * f[0] + qz * f[3], c = qw * f[3] - qx * f[0] - qy * f[1] - qz * f[2]; W[a] = x; W[a + 1] = y; W[a + 2] = z; W[a + 3] = c;
      const p = this.up[j], v = this.via[j]; let bx = v[0], by = v[1], bz = v[2], bw = v[3]; if (p >= 0) { const e = 4 * p, px = W[e], py = W[e + 1], pz = W[e + 2], pw = W[e + 3]; bx = pw * v[0] + px * v[3] + py * v[2] - pz * v[1]; by = pw * v[1] - px * v[2] + py * v[3] + pz * v[0]; bz = pw * v[2] + px * v[1] - py * v[0] + pz * v[3]; bw = pw * v[3] - px * v[0] - py * v[1] - pz * v[2]; }
      bone[j].quaternion.set(bw * x - bx * c - by * z + bz * y, bw * y + bx * z - by * c - bz * x, bw * z - bx * y + by * x - bz * c, bw * c + bx * x + by * y + bz * z);
    }
    const o = bone[J.pelvis]; this.v.set(P[0], P[1], P[2]); if (this.pin) { this.m.copy(this.root.matrixWorld).invert().multiply(this.pin.matrixWorld).invert(); this.v.applyMatrix4(this.m); } o.position.copy(this.v);
    for (let i = 0; i < 2; i++) { const l = this.curl[i]; if (!l.length) continue; const h = 4 * (i ? J.handR : J.handL), g = 4 * (i ? J.fingR : J.fingL), d = Math.abs(Q[h] * Q[g] + Q[h + 1] * Q[g + 1] + Q[h + 2] * Q[g + 2] + Q[h + 3] * Q[g + 3]), t = Math.acos(Math.min(1, d)) * 0.8; for (const c of l) { const n = Math.sin(t / 2) * c.s; this.q.set(c.x * n, c.y * n, c.z * n, Math.cos(t / 2)); c.b.quaternion.copy(this.q).multiply(c.q); } }
  }
}
const depth = b => { let n = 0; for (; b; b = b.parent) n++; return n; };

// body.js - the table of joints. One row a joint: name, parent, where it sits in the parent when a person
// stands straight with the arms hanging. Everything the walker needs to know about a body is in this table,
// so another skeleton is another table and nothing else.
// Axes: y up, z the way he faces, x to HIS left. Metres.

export const J = {
  pelvis: 0, spine: 1, loin: 2, chest: 3, neck: 4, head: 5, crown: 6,
  clavL: 7, armL: 8, foreL: 9, handL: 10, fingL: 11,
  clavR: 12, armR: 13, foreR: 14, handR: 15, fingR: 16,
  thighL: 17, shinL: 18, footL: 19, toeL: 20,
  thighR: 21, shinR: 22, footR: 23, toeR: 24,
};
export const NAMES = Object.keys(J);
export const PARENT = [-1, 0, 1, 2, 3, 4, 5, 3, 7, 8, 9, 10, 3, 12, 13, 14, 15, 0, 17, 18, 19, 0, 21, 22, 23];
export const NJ = NAMES.length;

/** A body from height and a few widths (all as parts of the height, after the usual tables of body segments). */
export function makeBody(o = {}) {
  const H = o.height ?? 1.80;
  const hip = (o.hipWidth ?? 0.0480) * H;          // half the distance between the hip joints
  const sho = (o.shoulderWidth ?? 0.1060) * H;     // half the distance between the shoulder joints
  const legs = o.legs ?? 1, arms = o.arms ?? 1;
  const th = 0.2430 * H * legs, sh = 0.2440 * H * legs;
  const ank = 0.0400 * H + 0.012;                  // ankle above the ground, shoe included
  const trunk = (H - (th + sh + ank)) ;            // hip joints to crown
  const k = trunk / 0.846;                         // 1.80 m: 0.846 above the hip joints
  const ua = 0.1700 * H * arms, fa = 0.1450 * H * arms, hd = 0.0560 * H;
  const row = [
    ['pelvis', 0, 0, 0],
    ['spine', 0, 0.095 * k, -0.018 * k],
    ['loin', 0, 0.125 * k, 0.000 * k],
    ['chest', 0, 0.140 * k, -0.012 * k],
    ['neck', 0, 0.165 * k, 0.004 * k],
    ['head', 0, 0.105 * k, 0.022 * k],
    ['crown', 0, 0.205 * k, 0.010 * k],
    ['clavL', 0.022 * H / 1.8, 0.118 * k, 0.030 * k],
    ['armL', sho - 0.022 * H / 1.8, 0.004 * k, -0.034 * k],
    ['foreL', 0, -ua, 0],
    ['handL', 0, -fa, 0],
    ['fingL', 0, -hd, 0],
    ['clavR', -0.022 * H / 1.8, 0.118 * k, 0.030 * k],
    ['armR', -(sho - 0.022 * H / 1.8), 0.004 * k, -0.034 * k],
    ['foreR', 0, -ua, 0],
    ['handR', 0, -fa, 0],
    ['fingR', 0, -hd, 0],
    ['thighL', hip, 0, 0],
    ['shinL', 0, -th, 0],
    ['footL', 0, -sh, 0],
    ['toeL', 0, -(ank - 0.022), 0.0720 * H],
    ['thighR', -hip, 0, 0],
    ['shinR', 0, -th, 0],
    ['footR', 0, -sh, 0],
    ['toeR', 0, -(ank - 0.022), 0.0720 * H],
  ];
  const off = new Float64Array(NJ * 3);
  row.forEach((r, i) => { off[3 * i] = r[1]; off[3 * i + 1] = r[2]; off[3 * i + 2] = r[3]; });
  return finish({ off, height: H, ankle: ank, heelBack: 0.0340 * H, toeLen: 0.0400 * H });
}

/** Lengths the walker uses, read back out of the table (works for any table). */
export function finish(b) {
  const o = b.off, L = i => Math.hypot(o[3 * i], o[3 * i + 1], o[3 * i + 2]);
  b.thigh = (L(J.shinL) + L(J.shinR)) / 2; b.shin = (L(J.footL) + L(J.footR)) / 2; b.leg = b.thigh + b.shin;
  b.uarm = (L(J.foreL) + L(J.foreR)) / 2; b.farm = (L(J.handL) + L(J.handR)) / 2;
  b.hipHalf = (o[3 * J.thighL] - o[3 * J.thighR]) / 2;
  b.hipDrop = -(o[3 * J.thighL + 1] + o[3 * J.thighR + 1]) / 2;   // hip joints below the pelvis origin
  b.hipFwd = (o[3 * J.thighL + 2] + o[3 * J.thighR + 2]) / 2;
  b.ball = o[3 * J.toeL + 2];                                      // ankle to ball of the foot, forward
  b.ballH = b.ankle + o[3 * J.toeL + 1];                           // joint of the toes above the ground
  b.trunkH = o[3 * J.spine + 1] + o[3 * J.loin + 1] + o[3 * J.chest + 1];
  b.standH = b.ankle + b.leg;
  return b;
}

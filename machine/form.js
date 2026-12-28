// Bends a ground movement to what the row asks: hands to their things, feet on their spots, the eyes' direction, balance. Whole body first, last centimetres at the end.
import { NJ, NP, J, fk } from './skel.js';
import { qmul, qinv, qrot, qlog, qexp, qslerp, clamp, smooth, minjerk, norm, sub, dist } from './math.js';
import { Bender, N, closeLimb, LIMB } from './bend.js';
import { footWay } from './track.js';
import { armLength } from './body.js';
const getq = (a, i) => [a[i], a[i + 1], a[i + 2], a[i + 3]];
export const HAND = [J.LeftHand, J.RightHand], SG = [1, -1];
const ARMJ = [[J.LeftArm, J.LeftForeArm, J.LeftHand], [J.RightArm, J.RightForeArm, J.RightHand]], LEGJ = [[J.LeftUpLeg, J.LeftLeg, J.LeftFoot], [J.RightUpLeg, J.RightLeg, J.RightFoot]];
// which parts of the body set out early: hips and legs first, then back and head, the arm last
const PARTLEAD = (() => { const a = new Int8Array(N).fill(1); for (let k = 0; k < 3; k++) a[k] = 0; for (let j = 0; j < NJ; j++) { const g = j === J.Hips || /[12345678]/.test('') || (j >= 1 && j <= 8) ? 0 : j >= 9 && j <= 14 ? 1 : 2; for (let k = 0; k < 3; k++) a[3 + 3 * j + k] = g; } return a; })();
/* touches: [{ side, t0, t1, a, b, l, goal(t) -> { p, q? }, s, sq }]  t0..t1 the hand is there, a: sets out, b: is home again
   looks: t -> { p, w } | null    seat: t -> { p, s } | null (hips)   lean: extra wishes(t, bender) */
export function form(tr, prior, touches, opt = {}) {
  const { off, T, pose } = tr, B = new Bender(off), way = opt.way || footWay(tr), F = way.F, out = new Float64Array(T * NP), D = new Float64Array(T * N), S = opt.S || prior[touches.length === 1 ? (touches[0].side ? 'R' : 'L') : touches.length ? (new Set(touches.map(t => t.side)).size > 1 ? 'B' : touches[0].side ? 'R' : 'L') : 'B'];
  const inWin = t => touches.filter(k => t >= k.t0 && t <= k.t1), wrist = (t, s) => [F.P[t * 69 + 3 * HAND[s]], F.P[t * 69 + 3 * HAND[s] + 1], F.P[t * 69 + 3 * HAND[s] + 2]];
  const zero = new Float64Array(NP), com0 = new Float64Array(T * 2); { const b = new Bender(off); for (let t = 0; t < T; t++) { b.P = F.P.subarray(t * 69, t * 69 + 69); const c = b.com(); com0[2 * t] = c[0]; com0[2 * t + 1] = c[2]; } }
  const feetW = t => { const w = []; for (const f of way.feet) { const on = f.on[t]; w.push({ kind: 'pos', j: f.j, p: [f.P[3 * t], f.P[3 * t + 1], f.P[3 * t + 2]], s: on ? .0015 : .006 }, { kind: 'rot', j: f.j, q: getq(f.Q, 4 * t), s: on ? .02 : .05 }); } return w; };
  const comW = t => { const a = way.feet[0].shift(t), b = way.feet[1].shift(t), sh = opt.shift ? opt.shift(t) : [0, 0]; return { kind: 'com', p: [com0[2 * t] + (a[0] + b[0]) / 2 + sh[0], com0[2 * t + 1] + (a[1] + b[1]) / 2 + sh[1]], s: opt.comS || .02 }; };
  const lookW = t => { const g = opt.looks && opt.looks(t); if (!g || !g.w) return []; const h = [B.P[3 * J.Head], B.P[3 * J.Head + 1] + .1, B.P[3 * J.Head + 2]], v = norm(sub(g.p, h)); return [{ kind: 'dir', j: J.Head, l: [0, -.05, 1], v, s: .35 / g.w }]; };
  const extra = t => opt.wishes ? opt.wishes(t, B) : [];
  // 1. the times of touch, one after another; each picture starts from the last
  const order = []; for (let t = 0; t < T; t++) if (inWin(t).length) order.push(t); let last = -9, d0 = new Float64Array(N);
  for (const t of order) { const fresh = t !== last + 1; const w = () => [...feetW(t), comW(t), ...inWin(t).flatMap(k => { const g = k.goal(t), r = [{ kind: 'pos', j: HAND[k.side], l: k.l, p: g.p, s: k.s || .002 }]; if (g.q) r.push({ kind: 'rot', j: HAND[k.side], q: g.q, s: k.sq || .3 }); return r; }), ...extra(t)];
    if (fresh) d0 = new Float64Array(N); B.solve(S, pose, t * NP, fresh ? [] : [], { d0 }); B.solve(S, pose, t * NP, [...w(), ...lookW(t)], { iters: fresh ? 12 : 3, d0 }); D.set(B.d, t * N); d0 = Float64Array.from(B.d); last = t; }
  // 2. between them the change grows and fades: hips lead, hand follows
  const wins = []; for (const t of order) { const l = wins[wins.length - 1]; if (l && t === l[1] + 1) l[1] = t; else wins.push([t, t]); }
  const prog = wins.map(([t0, t1]) => { const ks = touches.filter(k => k.t0 <= t1 && k.t1 >= t0), kin = ks.reduce((x, k) => k.t0 <= x.t0 ? k : x), kout = ks.reduce((x, k) => k.t1 >= x.t1 ? k : x); const a = Math.max(0, Math.round(kin.a ?? t0 - 36)), b = Math.min(T - 1, Math.round(kout.b ?? t1 + 40)), h0 = wrist(t0, kin.side), ha = wrist(a, kin.side), h1 = wrist(t1, kout.side), hb = wrist(b, kout.side), la = dist(h0, ha), lb = dist(h1, hb);
    const inA = new Float64Array(T), outA = new Float64Array(T); let m = 0; for (let t = a; t <= t0; t++) { const time = minjerk((t - a) / Math.max(1, t0 - a)), way = la > .12 ? 1 - Math.min(1, dist(wrist(t, kin.side), h0) / la) : time; m = Math.max(m, .5 * way + .5 * time); inA[t] = m; } for (let t = t0; t < T; t++) inA[t] = 1; if (m > 0) for (let t = a; t <= t0; t++) inA[t] /= m;
    m = 0; for (let t = b; t >= t1; t--) { const time = minjerk((b - t) / Math.max(1, b - t1)), way = lb > .12 ? 1 - Math.min(1, dist(wrist(t, kout.side), h1) / lb) : time; m = Math.max(m, .5 * way + .5 * time); outA[t] = m; } for (let t = 0; t <= t1; t++) outA[t] = 1; if (m > 0) for (let t = t1; t <= b; t++) outA[t] /= m;
    const body = (lead, lag) => t => t <= t0 ? minjerk((t - (a - lead)) / Math.max(6, t0 - lead * .4 - (a - lead))) : t <= t1 ? 1 : 1 - minjerk((t - t1 - lag * .3) / Math.max(8, b + lag - t1 - lag * .3)); return { t0, t1, f: [body(9, 12), body(5, 7), t => t <= t0 ? inA[t] : t <= t1 ? 1 : outA[t]] }; });
  const base2 = new Float64Array(NP), mean = new Float64Array(N);
  for (let t = 0; t < T; t++) { if (inWin(t).length) continue; mean.fill(0); let W = [0, 0, 0]; prog.forEach(g => { const e = t < g.t0 ? g.t0 : g.t1, w = g.f.map(f => clamp(f(t), 0, 1)); for (let i = 0; i < N; i++) mean[i] += D[e * N + i] * w[PARTLEAD[i]]; w.forEach((x, i) => W[i] += x); }); for (let i = 0; i < N; i++) if (W[PARTLEAD[i]] > 1) mean[i] /= W[PARTLEAD[i]];
    B.solve(S, pose, t * NP, [], { d0: mean }); base2.set(B.q); B.solve(S, base2, 0, [...feetW(t), comW(t), ...lookW(t), ...extra(t)], { iters: 2 });
    // back to a change of the ground movement
    putChange(D, t, pose, B.q); }
  // 3. calm the seams between the two ways of working
  const D2 = new Float64Array(D.length), K = [.06, .12, .2, .24, .2, .12, .06]; for (let t = 0; t < T; t++) for (let i = 0; i < N; i++) { let s = 0; for (let d = -3; d <= 3; d++) s += K[d + 3] * D[clamp(t + d, 0, T - 1) * N + i]; D2[t * N + i] = s; }
  // 4. the last centimetres
  const miss = { hand: 0, foot: 0 }; for (let t = 0; t < T; t++) { B.solve(S, pose, t * NP, [], { d0: D2.subarray(t * N, t * N + N) }); out.set(B.q, t * NP); const P = B.P, Q = B.Q;
    way.feet.forEach((f, s) => { miss.foot = Math.max(miss.foot, closeLimb(off, out, t * NP, P, Q, ...LEGJ[s], [f.P[3 * t], f.P[3 * t + 1], f.P[3 * t + 2]], getq(f.Q, 4 * t))); });
    for (const k of touches) { const u = t < k.t0 ? smooth(1 - (k.t0 - t) / 8) : t > k.t1 ? smooth(1 - (t - k.t1) / 8) : 1; if (u <= 0) continue; const g = k.goal(clamp(t, k.t0, k.t1)), h = HAND[k.side]; let q = getq(Q, 4 * h); if (g.q && k.hard) q = qslerp(q, g.q, u); const v = qrot(q, k.l), want = [g.p[0] - v[0], g.p[1] - v[1], g.p[2] - v[2]], now = [P[3 * h], P[3 * h + 1], P[3 * h + 2]], to = [0, 1, 2].map(i => now[i] + (want[i] - now[i]) * u); const e = closeLimb(off, out, t * NP, P, Q, ...ARMJ[k.side], to, q); if (u === 1) miss.hand = Math.max(miss.hand, e); } }
  return { off, T, pose: out, miss, way, touches, D: D2 };
}
function putChange(D, t, pose, q) { const o = t * NP, y = Math.atan2(2 * (pose[o + 3] * pose[o + 5] + pose[o + 6] * pose[o + 4]), 1 - 2 * (pose[o + 3] ** 2 + pose[o + 4] ** 2)), s = Math.sin(y), c = Math.cos(y), dx = q[0] - pose[o], dz = q[2] - pose[o + 2]; D[t * N] = c * dx - s * dz; D[t * N + 1] = q[1] - pose[o + 1]; D[t * N + 2] = s * dx + c * dz; for (let j = 0; j < NJ; j++) { const v = qlog(qmul(qinv(getq(pose, o + 3 + 4 * j)), getq(q, 3 + 4 * j))); for (let k = 0; k < 3; k++) D[t * N + 3 + 3 * j + k] = v[k]; } }

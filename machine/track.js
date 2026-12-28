// From pieces of recordings to one unbroken ground movement of a body of any size: pieces are laid down foot on foot,
// the seams run out softly (position and speed carried over), and every foot that stands, stands on one spot.
import { NJ, NP, J, fk } from './skel.js';
import { qmul, qinv, qrot, qlog, qexp, qslerp, yawq, heading, wrap, clamp, smooth } from './math.js';
import { cut, onto, place, headingAt, joints, plants, BALL, ANKLE, legLength } from './body.js';
const getq = (a, i) => [a[i], a[i + 1], a[i + 2], a[i + 3]], putq = (a, i, q) => { a[i] = q[0]; a[i + 1] = q[1]; a[i + 2] = q[2]; a[i + 3] = q[3]; };
const plantCache = new Map();
function plantsOf(m) { const k = m.id; if (!plantCache.has(k)) plantCache.set(k, plants(m)); return plantCache.get(k); }
// one piece on this body: pose in its own room, standing places of the feet with it
export function piece(C, off, p) {
  const m = C.get(p.src), from = Math.round(p.from * 60), to = Math.min(m.T, Math.round(p.to * 60)), s0 = cut(m, from, to, p.mirror), s = onto(s0, off, [s0.pose[0], s0.pose[2]]), k = legLength(off) / legLength(m.off), a = [s0.pose[0], s0.pose[2]];
  let pl = plantsOf(m).map(L => L.filter(q => q.b >= from && q.a < to).map(q => ({ a: Math.max(0, q.a - from), b: Math.min(to - 1, q.b) - from, x: q.x, z: q.z, yaw: q.yaw, cutA: q.a < from, cutB: q.b >= to })));
  if (p.mirror) pl = [pl[1], pl[0]].map(L => L.map(q => ({ ...q, x: -q.x, yaw: -q.yaw }))); pl = pl.map(L => L.map(q => ({ ...q, x: a[0] + (q.x - a[0]) * k, z: a[1] + (q.z - a[1]) * k })));
  if (p.speed && p.speed !== 1) { const n = Math.max(2, Math.round(s.T / p.speed)), P2 = new Float64Array(n * NP); for (let t = 0; t < n; t++) { const u = Math.min(s.T - 1.0001, t * (s.T - 1) / (n - 1)), i = Math.floor(u), f = u - i; mixPose(s.pose, i * NP, s.pose, (i + 1) * NP, f, P2, t * NP); } const g = (n - 1) / (s.T - 1); s.pose = P2; s.T = n; pl = pl.map(L => L.map(q => ({ ...q, a: Math.round(q.a * g), b: Math.round(q.b * g) }))); }
  // a calm stretch gone through to and fro for as long as it takes (somebody sitting or standing about): from, there and back, soft at the turns
  if (p.loop) { const n = Math.round(p.loop * 60), L = s.T - 1.001, W = new Float64Array(n + 60), o0 = (p.start || 0) * 60; for (let t = 0; t < n + 60; t++) { const x = (o0 + t - 30) / L, m = ((x % 2) + 2) % 2; W[t] = L * (m < 1 ? m : 2 - m); } const us = new Float64Array(n); for (let t = 0; t < n; t++) { let a = 0, g = 0; for (let d = -30; d <= 30; d++) { const w = Math.exp(-d * d / 200); a += W[t + 30 + d] * w; g += w; } us[t] = Math.min(L, a / g); }
    const P2 = new Float64Array(n * NP), T0 = s.T; for (let t = 0; t < n; t++) { const i = Math.floor(us[t]); mixPose(s.pose, i * NP, s.pose, Math.min(T0 - 1, i + 1) * NP, us[t] - i, P2, t * NP); } pl = pl.map(L => { const O = []; let c = null; for (let t = 0; t < n; t++) { const q = L.find(q => us[t] >= q.a && us[t] <= q.b); if (q && c && c.q === q) c.o.b = t; else if (q) { c = { q, o: { a: t, b: t, x: q.x, z: q.z, yaw: q.yaw } }; O.push(c.o); } else c = null; } return O; }); s.pose = P2; s.T = n; }
  s.plants = pl; s.still = p.still; return s;
}
export function mixPose(A, a, B, b, f, O, o) { for (let k = 0; k < 3; k++) O[o + k] = A[a + k] + (B[b + k] - A[a + k]) * f; for (let j = 0; j < NJ; j++) { const i = 3 + 4 * j; let d = 0; for (let k = 0; k < 4; k++) d += A[a + i + k] * B[b + i + k]; const s = d < 0 ? -1 : 1; let l = 0; for (let k = 0; k < 4; k++) { const x = A[a + i + k] * (1 - f) + s * f * B[b + i + k]; O[o + i + k] = x; l += x * x; } l = 1 / Math.sqrt(l); for (let k = 0; k < 4; k++) O[o + i + k] *= l; } }
export function movePiece(s, yaw, c, p) { place(s, yaw, c, p); const sn = Math.sin(yaw), cs = Math.cos(yaw); for (const L of s.plants) for (const q of L) { const x = q.x - c[0], z = q.z - c[1]; q.x = p[0] + cs * x + sn * z; q.z = p[1] - sn * x + cs * z; q.yaw = wrap(q.yaw + yaw); } return s; }
const ballsAt = (s, t) => { const P = new Float64Array(69), Q = new Float64Array(92); fk(s.off, s.pose, t * NP, P, Q); return [J.LeftToeBase, J.RightToeBase].map(b => [P[3 * b], P[3 * b + 1], P[3 * b + 2]]).concat([[P[0], P[1], P[2]]]); };
const footSpot = (s, side, t) => { const q = s.plants[side].find(q => t >= q.a - 1 && t <= q.b + 1); return q ? [q.x, q.z] : null; };
// lay piece n against piece m so that the feet at the seam fall together; end: is n put before m?
function fit(m, tm, n, tn) {
  const a = ballsAt(m, tm), b = ballsAt(n, tn), fa = [0, 1].map(i => footSpot(m, i, tm) || [a[i][0], a[i][2]]), fb = [0, 1].map(i => footSpot(n, i, tn) || [b[i][0], b[i][2]]);
  const da = [fa[1][0] - fa[0][0], fa[1][1] - fa[0][1]], db = [fb[1][0] - fb[0][0], fb[1][1] - fb[0][1]], la = Math.hypot(...da), lb = Math.hypot(...db), hy = wrap(headingAt(m.pose, tm) - headingAt(n.pose, tn)); let yaw = hy;
  if (la > .1 && lb > .1) { const fy = wrap(Math.atan2(da[0], da[1]) - Math.atan2(db[0], db[1])); if (Math.abs(wrap(fy - hy)) < .6) yaw = hy + .6 * wrap(fy - hy); }
  const upA = [0, 1].map(i => footSpot(m, i, tm) ? 1 : .15), upB = [0, 1].map(i => footSpot(n, i, tn) ? 1 : .15), w = [0, 1].map(i => upA[i] * upB[i]), W = w[0] + w[1]; const ca = [0, 1].map(k => (fa[0][k] * w[0] + fa[1][k] * w[1]) / W), cb = [0, 1].map(k => (fb[0][k] * w[0] + fb[1][k] * w[1]) / W); movePiece(n, yaw, cb, ca);
}
// how unlike are two moments (for choosing seams): turn of joints weighted, and feet
const SW = (() => { const w = new Float64Array(NJ).fill(1); for (const n of ['LeftToeBase', 'RightToeBase', 'LeftHand', 'RightHand', 'Neck', 'Neck1', 'Head']) w[J[n]] = .3; for (const n of ['LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg']) w[J[n]] = 1.6; w[0] = 0; return w; })();
export function unlike(A, a, B, b) { let s = 0; for (let j = 1; j < NJ; j++) { const i = 3 + 4 * j; let d = 0; for (let k = 0; k < 4; k++) d += A[a + i + k] * B[b + i + k]; s += SW[j] * (1 - Math.min(1, d * d)); } const ua = qrot(qinv(yawq(heading(getq(A, a + 3)))), qrot(getq(A, a + 3), [0, 1, 0])), ub = qrot(qinv(yawq(heading(getq(B, b + 3)))), qrot(getq(B, b + 3), [0, 1, 0])); return s + 1.5 * ((ua[0] - ub[0]) ** 2 + (ua[2] - ub[2]) ** 2) + 3 * (A[a + 1] - B[b + 1]) ** 2; }
// a calm piece brings only its small life: how the body stood before (or stands afterwards) stays, as far as it is not too unlike
function stay(p, tp, q, tq) { let dy = q.pose[tq * NP + 1] - p.pose[tp * NP + 1]; dy *= 1 - smooth((Math.abs(dy) - .05) / .06); const D = []; for (let j = 0; j < NJ; j++) { const o = 3 + 4 * j, d = qlog(qmul(qinv(getq(p.pose, tp * NP + o)), getq(q.pose, tq * NP + o))), th = Math.hypot(...d), k = 1 - smooth((th - .25) / .45); D.push(k * th < 1e-3 ? null : qexp(d.map(x => x * k))); }
  for (let t = 0; t < p.T; t++) { p.pose[t * NP + 1] += dy; D.forEach((d, j) => { if (d) { const o = t * NP + 3 + 4 * j; putq(p.pose, o, qmul(getq(p.pose, o), d)); } }); } }
// pieces -> one track. main: index of the piece that is already placed; blends[i]: seconds the seam after piece i takes to run out
export function chain(pieces, main = 0, blends = []) {
  for (let i = main + 1; i < pieces.length; i++) if (!pieces[i].fixed) fit(pieces[i - 1], pieces[i - 1].T - 1, pieces[i], 0);
  for (let i = main - 1; i >= 0; i--) if (!pieces[i].fixed) fit(pieces[i + 1], 0, pieces[i], pieces[i].T - 1);
  for (let i = main + 1; i < pieces.length; i++) if (pieces[i].still) stay(pieces[i], 0, pieces[i - 1], pieces[i - 1].T - 1);
  for (let i = main - 1; i >= 0; i--) if (pieces[i].still) stay(pieces[i], pieces[i].T - 1, pieces[i + 1], 0);
  const T = pieces.reduce((s, p) => s + p.T, 0), off = pieces[0].off, pose = new Float64Array(T * NP), at = []; let t0 = 0; for (const p of pieces) { pose.set(p.pose, t0 * NP); at.push(t0); t0 += p.T; }
  // seams, running forward: what differs (place and speed) is added to the later piece and dies away
  for (let i = 1; i < pieces.length; i++) { const s = at[i], n = Math.max(4, Math.round((blends[i - 1] ?? .5) * 60)), A = (s - 1) * NP, B = s * NP, h = 1 / 60, X = [], V = [];
    if (s < 2) continue; for (let k = 0; k < 3; k++) { const va = pose[A + k] - pose[A - NP + k], vb = pose[B + NP + k] - pose[B + k]; X.push(pose[A + k] + va - pose[B + k]); V.push(va - vb); }
    const dq = [], dv = []; for (let j = 0; j < NJ; j++) { const o = 3 + 4 * j, qa = getq(pose, A + o), qa0 = getq(pose, A - NP + o), qb = getq(pose, B + o), qb1 = getq(pose, B + NP + o), wa = qlog(qmul(qinv(qa0), qa)), wb = qlog(qmul(qinv(qb), qb1)), pred = qmul(qa, qexp(wa)); dq.push(qlog(qmul(qinv(qb), pred))); dv.push([wa[0] - wb[0], wa[1] - wb[1], wa[2] - wb[2]]); }
    const end = Math.min(T - s, n); for (let t = 0; t < end; t++) { const u = t / n, u3 = u * u * u, f = 1 + u3 * (-10 + u * (15 - 6 * u)), g = n * (u + u3 * (-6 + u * (8 - 3 * u))); const o = (s + t) * NP; for (let k = 0; k < 3; k++) pose[o + k] += X[k] * f + clampV(V[k], .03) * g; for (let j = 0; j < NJ; j++) { const i2 = o + 3 + 4 * j, x = dq[j], v = dv[j]; putq(pose, i2, qmul(getq(pose, i2), qexp([x[0] * f + clampV(v[0], .12) * g, x[1] * f + clampV(v[1], .12) * g, x[2] * f + clampV(v[2], .12) * g]))); } } }
  // standing places over the seams
  const pl = [0, 1].map(side => { const L = []; pieces.forEach((p, i) => { for (const q of p.plants[side]) { const n = { a: q.a + at[i], b: q.b + at[i], x: q.x, z: q.z, yaw: q.yaw, w: i === main ? 2 : 1 }, l = L[L.length - 1]; const d = l ? Math.hypot(n.x - l.x, n.z - l.z) : 9; if (l && n.a - l.b <= 10 && at.includes(n.a) && d < .24 && Math.abs(wrap(n.yaw - l.yaw)) < .8 || l && n.a - l.b <= 8 && d < .05) { const keep = l.w >= n.w ? l : n; l.x = keep.x; l.z = keep.z; l.yaw = keep.yaw; l.w = keep.w; l.b = n.b; } else L.push(n); } }); return L; });
  // two spots one after the other with no way between them (a seam): a small step is made, never a slide
  const steps = [[], []]; pl.forEach((L, side) => { for (let i = 1; i < L.length; i++) { const l = L[i - 1], n = L[i], d = Math.hypot(n.x - l.x, n.z - l.z), g = n.a - l.b; if (g >= 16 || d < .025) continue; const need = Math.round(22 + 30 * Math.min(d, .5)), m = (l.b + n.a) / 2; l.b = Math.max(l.a, Math.round(m - need / 2)); n.a = Math.min(n.b, Math.round(m + need / 2)); steps[side].push({ a: l.b, b: n.a, h: .025 + .12 * d }); } });
  return { off, T, pose, plants: pl, at, steps };
}
const clampV = (x, m) => clamp(x, -m, m);
// the way of a body is led elsewhere: e(t) -> [x, z] metres. Each foot that stands gets one shift for the whole time it stands, the body goes along evenly
export function lead(tr, e) { const E = new Float64Array(tr.T * 2); for (let t = 0; t < tr.T; t++) E.set(e(t), 2 * t); for (const L of tr.plants) for (const p of L) { let x = 0, z = 0, n = 0; for (let t = Math.max(0, p.a); t <= Math.min(tr.T - 1, p.b); t++) { x += E[2 * t]; z += E[2 * t + 1]; n++; } if (n) { p.x += x / n; p.z += z / n; } } for (let t = 0; t < tr.T; t++) { tr.pose[t * NP] += E[2 * t]; tr.pose[t * NP + 2] += E[2 * t + 1]; } tr._F = null; return tr; }
// where each foot has to be, picture by picture: ankle place and turn of the shoe
export function footWay(tr) {
  const { off, T, pose } = tr, F = joints(tr), k = legLength(off) / .88, res = [];
  tr.plants.forEach((L, side) => { const S = side ? 'Right' : 'Left', f = J[S + 'Foot'], b = J[S + 'ToeBase'], toe = [off[3 * b], off[3 * b + 1], off[3 * b + 2]];
    const cx = new Float64Array(T), cy = new Float64Array(T), cz = new Float64Array(T), R = new Array(T), on = new Uint8Array(T); const bq = t => getq(F.Q, t * 92 + 4 * f), bp = t => [F.P[t * 69 + 3 * b], F.P[t * 69 + 3 * b + 1], F.P[t * 69 + 3 * b + 2]];
    // shoe flat on the ground when it nearly is
    const flat = (q, yaw) => { const y = yawq(yaw), l = qlog(qmul(qinv(y), q)), pitch = Math.abs(l[0]), w = 1 - (l[0] < 0 ? 0 : smooth((pitch - .08) / .13)); return qmul(y, qexp([l[0] * (1 - w), l[1] * .0, l[2] * (1 - w) * (pitch > .3 ? .6 : .15)])); };
    for (const p of L) for (let t = Math.max(0, p.a); t <= Math.min(T - 1, p.b); t++) { const q = bp(t); on[t] = 1; cx[t] = p.x - q[0]; cz[t] = p.z - q[2]; cy[t] = BALL * k - q[1]; R[t] = qlog(qmul(flat(bq(t), p.yaw), qinv(bq(t)))); }
    let t = 0; while (t < T) { if (on[t]) { t++; continue; } let e = t; while (e < T && !on[e]) e++; const a = t - 1, z = e; for (let i = t; i < e; i++) { const u = a < 0 ? 1 : z >= T ? 0 : smooth((i - a) / (z - a)); const A = a >= 0 ? a : z, Z = z < T ? z : a; if (A < 0 || Z < 0 || A >= T || Z >= T) { R[i] = [0, 0, 0]; continue; } cx[i] = cx[A] * (1 - u) + cx[Z] * u; cz[i] = cz[A] * (1 - u) + cz[Z] * u; cy[i] = cy[A] * (1 - u) + cy[Z] * u; R[i] = [0, 1, 2].map(n => R[A][n] * (1 - u) + R[Z][n] * u); } t = e; }
    for (const st of tr.steps?.[side] || []) for (let i = Math.max(0, st.a); i < Math.min(T, st.b); i++) { const u = (i - st.a) / (st.b - st.a); cy[i] += st.h * Math.sin(Math.PI * smooth(u)) ** 1.3; }
    const P = new Float64Array(T * 3), Q = new Float64Array(T * 4), sm = smoothRun(R, 4); for (let t = 0; t < T; t++) { let q = qmul(qexp(sm[t]), bq(t)); const p = bp(t); // toes never point higher than in a long stride, and the heel never goes through the floor
      const yq = yawq(heading(q)), l = qlog(qmul(qinv(yq), q)); if (l[0] < -.42) q = qmul(yq, qexp([-.42 - .25 * Math.tanh((-l[0] - .42) / .25), l[1], l[2]]));
      const v = qrot(q, toe); let y = Math.max(p[1] + cy[t], BALL * k * .9, ANKLE * k * .92 + v[1]); P[3 * t] = p[0] + cx[t] - v[0]; P[3 * t + 1] = y - v[1]; P[3 * t + 2] = p[2] + cz[t] - v[2]; putq(Q, 4 * t, q); }
    // the suit trembles by millimetres; a standing foot does not (and a straight knee makes much of little)
    { let a = -1; for (let t = 0; t <= T; t++) { if (t < T && on[t]) { if (a < 0) a = t; continue; } if (a < 0) continue; const z = t - 1, P0 = P.slice(3 * a, 3 * z + 3), Q0 = Q.slice(4 * a, 4 * z + 4), n = z - a + 1; for (let i = 0; i < n; i++) { const w = Math.min(i, n - 1 - i, 8); if (!w) continue; const p = [0, 0, 0], q = [0, 0, 0, 0]; let s = 0; const c = getq(Q0, 4 * i); for (let d = -w; d <= w; d++) { const g = Math.exp(-d * d / (.32 * (w + 1) * (w + 1))), u = i + d; for (let k = 0; k < 3; k++) p[k] += P0[3 * u + k] * g; let dt = 0; for (let k = 0; k < 4; k++) dt += c[k] * Q0[4 * u + k]; const sg = dt < 0 ? -g : g; for (let k = 0; k < 4; k++) q[k] += Q0[4 * u + k] * sg; s += g; } const l = Math.hypot(...q); for (let k = 0; k < 3; k++) P[3 * (a + i) + k] = p[k] / s; for (let k = 0; k < 4; k++) Q[4 * (a + i) + k] = q[k] / l; } a = -1; } }
    res.push({ P, Q, on, shift: t => [cx[t], cz[t]], j: f, ball: b, toe }); });
  return { F, feet: res };
}
function smoothRun(R, w) { const T = R.length, out = new Array(T); for (let t = 0; t < T; t++) { let s = [0, 0, 0], n = 0; for (let d = -w; d <= w; d++) { const u = clamp(t + d, 0, T - 1), g = Math.exp(-d * d / (w * w / 2)); for (let k = 0; k < 3; k++) s[k] += R[u][k] * g; n += g; } out[t] = s.map(x => x / n); } return out; }

// Tools with which the acts are put together: bodies, tracks, calm stretches, meeting points, forces, things in hands, fingers and eyes.
import { NJ, NP, J, fk } from './skel.js';
import { qmul, qinv, qrot, qlog, qexp, qslerp, qbasis, qnorm, yawq, heading, wrap, clamp, lerp, smooth, minjerk, norm, cross, dot, sub, add, mul, mad, mix, len, dist, rng } from './math.js';
import { makeOff, joints, headingAt, legLength, plants, HEIGHT } from './body.js';
import { plantsOf, piece, chain, movePiece, unlike, footWay } from './track.js';
import { form, HAND, gauss } from './form.js';
import { Bender, N, closeLimb } from './bend.js';
import { fingers, eyes, SHAPE } from './hands.js';
import { REACH, STAND, SIT, STEP, GROUND } from './book.js';
import { SPOTS, handPoint, handTurn } from './room.js';

export const F60 = s => Math.round(s * 60);
// ---- bodies
export function person(lib, w, i = 0) { const h = w.height, off = makeOff(lib.dims.off, h); return { i, height: h, off, k: h / HEIGHT, girth: w.girth || 1, side: w.hand === 'left' ? 0 : 1 }; }
// joints of a motion or track, kept
export const J3 = m => m._F && m._F.src === m.pose ? m._F : (m._F = Object.assign(joints(m), { src: m.pose }));
export const jp = (m, t, j) => { const F = J3(m), o = clamp(Math.round(t), 0, m.T - 1) * 69 + 3 * j; return [F.P[o], F.P[o + 1], F.P[o + 2]]; };
export const jq = (m, t, j) => { const F = J3(m), o = clamp(Math.round(t), 0, m.T - 1) * 92 + 4 * j; return [F.Q[o], F.Q[o + 1], F.Q[o + 2], F.Q[o + 3]]; };
export const at = (m, t, j, l) => add(jp(m, t, j), qrot(jq(m, t, j), l));
export const handAt = (m, t, side, l) => at(m, t, HAND[side], l);
export const face = (m, t) => at(m, t, J.Head, [0, .09, .1]);
export const headAt = (m, t) => { const o = clamp(Math.round(t), 0, m.T - 1); return headingAt(m.pose, o); };
export const fwd = y => [Math.sin(y), 0, Math.cos(y)], left = y => [Math.cos(y), 0, -Math.sin(y)];
// a spot on a body: place, way out of the skin. side: +1 owner's left, -1 owner's right, 0 middle; two: one of a pair of hands on a middle spot
export function spot(p, m, t, name, side = 1, two = false) { const s = SPOTS[name], sg = side < 0 ? -1 : 1, j = s.j[side < 0 ? 1 : 0], l0 = two && s.two ? s.two : s.p, mirrored = !s.mid || two, l = [(mirrored ? sg : 1) * l0[0] * p.k * (s.limb ? 1 : p.girth), l0[1] * p.k, l0[2] * p.k * (s.limb ? 1 : p.girth)], n = norm([(mirrored ? sg : 1) * s.n[0], s.n[1], s.n[2]]), q = jq(m, t, j); return { j, l, p: add(jp(m, t, j), qrot(q, l)), n: qrot(q, n), q, s }; }

// ---- tracks
// pieces laid end to end; T(i, seconds of the recording) -> picture of the track
// a seam lies where on both sides the same feet stand on the ground; up to a sixth of a second is given or taken for that
const stands = (m, t, mir) => { const P = plantsOf(m), on = P.map(L => L.some(p => p.a <= t && t <= p.b)); return mir ? [on[1], on[0]] : on; };
export function evenSeams(lib, list) { const L = list.map(p => ({ ...p })); for (let i = 0; i + 1 < L.length; i++) { const A = L[i], B = L[i + 1]; if (A.loop || B.loop || A.src === B.src && Math.abs(A.to - B.from) < .02 || A.fixed || B.fixed) continue; const a = lib.C.get(A.src), b = lib.C.get(B.src), ta = F60(A.to) - 1, tb = F60(B.from), same = (x, y) => { if (x < 0 || y < 0 || x > a.T - 2 || y > b.T - 2) return false; const p = stands(a, x, A.mirror), q = stands(b, y, B.mirror); return p[0] === q[0] && p[1] === q[1]; }; if (same(ta, tb)) continue;
    let done = false; for (let d = 1; d <= 10 && !done; d++) for (const [x, y] of [[-d, 0], [0, d], [d, 0], [0, -d]]) if (same(ta + x, tb + y) && ta + x - F60(A.from) > 15 && F60(B.to) - tb - y > 15) { A.to = (ta + x + 1) / 60; B.from = (tb + y) / 60; done = true; break; } } return L; }
export function seq(lib, off, list, main = 0) { list = evenSeams(lib, list); const ps = list.map(p => piece(lib.C, off, p)), tr = chain(ps, main, list.map(p => p.blend ?? .5)); tr.list = list; tr.when = (i, s) => tr.at[i] + Math.round((s - list[i].from) * 60 / (list[i].speed || 1)); return tr; }
export const move = (tr, yaw, c, p) => { movePiece(tr, yaw, c, p); tr._F = null; return tr; };
export const root = (tr, t) => { t = clamp(Math.round(t), 0, tr.T - 1); return [tr.pose[t * NP], tr.pose[t * NP + 2]]; };
// the calm stretch that goes on best from a pose (or leads best up to it)
// how the feet stand to each other: right foot from the left one, in the body's own directions, for a leg of one metre
const stP = new Float64Array(69), stQ = new Float64Array(92); const stance = (m, t, mir) => { fk(m.off, m.pose, t * NP, stP, stQ); const a = 3 * J.LeftToeBase, b = 3 * J.RightToeBase, y = headingAt(m.pose, t), dx = stP[b] - stP[a], dz = stP[b + 2] - stP[a + 2], k = legLength(m.off), f = (Math.sin(y) * dx + Math.cos(y) * dz) / k, s = (Math.cos(y) * dx - Math.sin(y) * dz) / k; return mir ? [-f, s] : [f, s]; };
export function calm(lib, off, pose, o, n, sitting, before, rnd = Math.random) { let best = null; const my = stance({ off, pose }, o, false); for (const [src, a, b] of sitting ? SIT : STAND) { const m = lib.C.get(src), A = F60(a), Z = F60(b); for (const mir of [false, true]) for (let t = A; t + 30 < Z; t += 9) { const have = before ? t - A : Z - t; if (have < Math.min(n, 60)) continue; const st = stance(m, t, mir), d = (unlikeM(pose, o, m.pose, t, mir) + 9 * ((st[0] - my[0]) ** 2 + (st[1] - my[1]) ** 2)) * (1 + .5 * rnd()) + (have < n ? .02 * (n - have) / 60 : 0); if (!best || d < best.d) best = { d, src, t, mir, have }; } } const len = Math.min(n, best.have); return before ? { src: best.src, from: (best.t - len) / 60, to: best.t / 60, mirror: best.mir, still: 1 } : { src: best.src, from: best.t / 60, to: (best.t + len) / 60, mirror: best.mir, still: 1 }; }
import { mirrorPose } from './body.js';
const tmp = new Float64Array(NP); export const unlikeM = (A, a, B, b, mir) => { if (!mir) return unlike(A, a * NP, B, b * NP); mirrorPose(B, b * NP, tmp, 0); return unlike(A, a * NP, tmp, 0); };
// pieces with calm added before and after until the track has what is asked (seconds)
export function calmed(lib, off, list, main, pre, post, sitting, rnd) { const C = lib.C; let L = [...list]; const get = (p, end) => { const m = C.get(p.src), t = clamp(end ? F60(p.to) - 1 : F60(p.from), 0, m.T - 1); if (!p.mirror) return [m.pose, t]; const o = new Float64Array(NP); mirrorPose(m.pose, t * NP, o, 0); return [o, 0]; };
  let n = F60(pre); while (n > 12) { const [P, t] = get(L[0], false), c = calm(lib, off, P, t, n, sitting, true, rnd); c.blend = Math.min(.8, (L[0].to - L[0].from) * .8); L.unshift(c); main++; n -= F60(c.to - c.from); }
  n = F60(post); while (n > 12) { const [P, t] = get(L[L.length - 1], true), c = calm(lib, off, P, t, n, sitting, false, rnd); L[L.length - 1] = { ...L[L.length - 1], blend: .9 }; L.push(c); n -= F60(c.to - c.from); }
  return { list: L, main }; }
export const trim = (tr, a, b) => { const T = b - a, r = { ...tr, T, steps: tr.steps?.map(L => L.map(q => ({ ...q, a: q.a - a, b: q.b - a })).filter(q => q.b > 0 && q.a < T)), pose: tr.pose.slice(a * NP, b * NP), plants: tr.plants.map(L => L.filter(q => q.b >= a && q.a < b).map(q => ({ ...q, a: Math.max(0, q.a - a), b: Math.min(T - 1, q.b - a) }))), _F: null }; r.at = tr.at?.map(x => x - a); r.when = (i, s) => tr.when(i, s) - a; return r; };
// one arm of a track taken from another track (a calm one): the arm that has nothing to do
export function graft(tr, side, other, from = 0, to = tr.T, fade = 20) { const js = side ? [J.RightArm, J.RightForeArm, J.RightHand] : [J.LeftArm, J.LeftForeArm, J.LeftHand]; const s0 = J.Spine1; for (let t = Math.max(0, from); t < Math.min(tr.T, to); t++) { const u = Math.min(t, other.T - 1), w = Math.min(smooth((t - from + 1) / fade) || 0, smooth((to - t) / fade) || 0, 1), ww = from <= 0 ? smooth((to - t) / fade) : to >= tr.T ? smooth((t - from) / fade) : w; for (const j of js) { const a = t * NP + 3 + 4 * j, b = u * NP + 3 + 4 * j, q = qslerp([tr.pose[a], tr.pose[a + 1], tr.pose[a + 2], tr.pose[a + 3]], [other.pose[b], other.pose[b + 1], other.pose[b + 2], other.pose[b + 3]], clamp(from <= 0 && to >= tr.T ? 1 : ww, 0, 1)); for (let k = 0; k < 4; k++) tr.pose[a + k] = q[k]; } } tr._F = null; return tr; }

// ---- forces: a body gives way where real bodies are loose (the learned spread is its softness), as a mass on a spring; the free arms and the head lag behind
//   forces: [{ j, l, f(t) -> [x, y, z] newton }]   soft: how much it yields (1 = a relaxed adult), quick: turns per second of the spring
export function yieldTo(tr, prior, forces, { soft = 1, quick = 1.5, damp = .55 } = {}) {
  const B = new Bender(tr.off), T = tr.T, d = new Float64Array(N), v = new Float64Array(N), S = prior.B, g = new Float64Array(N), goal = new Float64Array(N), out = new Float64Array(T * NP), W = new Float64Array(N); for (let i = 0; i < N; i++) { const j = i < 3 ? -1 : (i - 3) / 3 | 0; W[i] = 2 * Math.PI * quick * (j < 0 ? .8 : j <= 8 ? .9 : j <= 11 ? 1 : j <= 14 ? 1.5 : 1.15); }
  let moved = false; for (let t = 0; t < T; t++) { B.solve(S, tr.pose, t * NP, [], { d0: d }); B.jac(); g.fill(0); let any = false; for (const F of forces) { const f = F.f(t); if (!f || !(f[0] || f[1] || f[2])) continue; any = true; const q = [B.Q[4 * F.j], B.Q[4 * F.j + 1], B.Q[4 * F.j + 2], B.Q[4 * F.j + 3]], r = qrot(q, F.l || [0, 0, 0]), p = [B.P[3 * F.j] + r[0], B.P[3 * F.j + 1] + r[1], B.P[3 * F.j + 2] + r[2]]; const { sy, cy } = B; g[0] += cy * f[0] - sy * f[2]; g[1] += f[1]; g[2] += sy * f[0] + cy * f[2]; for (let k = F.j; k >= 0; k = PAR[k]) { const a = [p[0] - B.P[3 * k], p[1] - B.P[3 * k + 1], p[2] - B.P[3 * k + 2]], m = cross(a, f); B.cols(k, (x, y, z, c) => { g[c] += x * m[0] + y * m[1] + z * m[2]; }); } }
    goal.fill(0); if (any) { moved = true; for (let a = 0; a < N; a++) { const x = g[a]; if (x === 0) continue; const o = a * N; for (let k = 0; k < N; k++) goal[k] += S[o + k] * x; } const c = soft * SOFT; let mx = 0; for (let k = 0; k < N; k++) { goal[k] *= c; if (k > 2) mx = Math.max(mx, Math.abs(goal[k])); } if (mx > .9) for (let k = 0; k < N; k++) goal[k] *= .9 / mx; }
    for (let s = 0; s < 4; s++) for (let k = 0; k < N; k++) { const h = 1 / 240, a = W[k] * W[k] * (goal[k] - d[k]) - 2 * damp * W[k] * v[k]; v[k] += a * h; d[k] += v[k] * h; }
    B.solve(S, tr.pose, t * NP, [], { d0: d }); out.set(B.q, t * NP); }
  tr.pose = out; tr._F = null; return tr; }
import { PARENT as PAR } from './skel.js';
const SOFT = .011;
export const pulse = (t0, rise, hold, fall, peak) => t => t < t0 ? 0 : t < t0 + rise ? peak * smooth((t - t0) / rise) : t < t0 + rise + hold ? peak : peak * (1 - smooth((t - t0 - rise - hold) / fall));

// ---- things in hands. holds: [{ t, kind: 'rest', p, q } | { t, kind: 'hand', m, side, l, g, q?: turn wanted at the end (t2) } | { t, kind: 'two', path }]
//   g: the point of the thing (its own axes) that the hand's point l holds
export function thingPath(T, holds) { const path = new Float32Array(T * 7); let cur = null, rel = null; const tq = holds.map(h => h.t); let i = -1;
  for (let t = 0; t < T; t++) { let changed = false; while (i + 1 < holds.length && tq[i + 1] <= t) { i++; changed = true; } const h = holds[Math.max(0, i)]; let p, q; if (h.kind === 'rest') { p = h.p; q = h.q; if (h.settle && t < h.t + h.settle && cur) { const u = smooth((t - h.t + 1) / h.settle); p = mix(h._p || (h._p = cur.p), h.p, u); q = qslerp(h._q || (h._q = cur.q), h.q, u); } }
    else if (h.kind === 'hand') { const hp = handAt(h.m, t, h.side, h.l), hq = jq(h.m, t, HAND[h.side]); if (changed || !h._r) { h._r = h.rel || qmul(qinv(hq), cur ? cur.q : h.q0 || [0, 0, 0, 1]); } q = qmul(hq, h._r); if (h.turn) { const w = h.turn(t, q, hq); q = w; } p = sub(hp, qrot(q, h.g)); if (changed && cur) { h._dp = sub(cur.p, p); h._dq = qmul(cur.q, qinv(q)); h._t = t; } if (h._dp) { const u = smooth((t - h._t + 1) / (h.over || 14)); if (u < 1) { p = add(p, mul(h._dp, 1 - u)); q = qmul(qslerp(h._dq, [0, 0, 0, 1], u), q); } } } // taken over without a jump
    else if (h.kind === 'path') { const o = h.f(t); p = o.p; q = o.q; if (h.settle && t < h.t + h.settle && cur) { h._p ||= cur.p; h._q ||= cur.q; const u = smooth((t - h.t + 1) / h.settle); p = mix(h._p, p, u); q = qslerp(h._q, q, u); } }
    cur = { p, q }; path.set([...p, ...q], 7 * t); } return path; }
export const pathAt = (path, t) => { t = clamp(Math.round(t), 0, path.length / 7 - 1); return { p: [path[7 * t], path[7 * t + 1], path[7 * t + 2]], q: [path[7 * t + 3], path[7 * t + 4], path[7 * t + 5], path[7 * t + 6]] }; };
// between two pictures
export const pathOn = (path, t) => { const a = Math.floor(t), A = pathAt(path, a), B = pathAt(path, a + 1), u = t - a; return u ? { p: mix(A.p, B.p, u), q: qslerp(A.q, B.q, u) } : A; };
// what lets go still goes along a little, ever slower
export const trailing = (i, off, w = 9) => i > off ? off + w * (1 - Math.exp(-(i - off) / w)) : i;

// ---- a hand that goes from one place to the next without coming home: parts [{ t, goal, over }], each begun at t and reached after 'over' pictures
export const glide = parts => { const at = (n, i) => { const P = parts[n]; if (n === 0 || i >= P.t + P.over) return P.goal(i); const u = minjerk((i - P.t) / P.over), a = at(n - 1, Math.min(i, P.t)), b = P.goal(i); return { p: mix(a.p, b.p, u), q: a.q && b.q ? qslerp(a.q, b.q, u) : b.q || a.q }; }; return i => { let n = 0; while (n + 1 < parts.length && parts[n + 1].t <= i) n++; return at(n, i); }; };

// ---- somebody sits for n seconds on a seat of height H, or on the ground
export function sitting(lib, P, n, rnd, H = .46) { const [src, a, b] = [['18_12a', 2.9, 10.0], ['13_04', 13.2, 17.8], ['13_04', 4.8, 7.6]][Math.floor(rnd() * 3)], tr = seq(lib, P.off, [{ src, from: a, to: b, mirror: rnd() < .5, loop: n, start: rnd() * (b - a) * 2 }], 0); let m = 0; for (let t = 0; t < tr.T; t++) m += tr.pose[t * NP + 1] / tr.T; for (let t = 0; t < tr.T; t++) tr.pose[t * NP + 1] += H + .095 * P.k - m; return tr; }
export function onGround(lib, P, n, rnd) { const [src, a, b] = GROUND.sit[0]; return seq(lib, P.off, [{ src, from: a, to: b, mirror: rnd() < .5, loop: n, start: rnd() * (b - a) * 2 }], 0); }
// the seat of a recording is made lower or higher: what the hips lack to standing grows alike, the legs follow
export function lowerSeat(tr, P, h) { const ys = []; for (let i = 0; i < tr.T; i++) ys.push(tr.pose[i * NP + 1]); const hi = Math.max(...ys) - .008, lo = [...ys].sort((a, b) => a - b)[Math.floor(tr.T * .05)], want = h + .095 * P.k, f = (hi - want) / (hi - lo); for (let i = 0; i < tr.T; i++) if (ys[i] < hi) tr.pose[i * NP + 1] = hi - (hi - ys[i]) * f; tr._F = null; return tr; }
// ---- where somebody looks: [{ t, to(t) -> point, w }]; the eyes go first, the head follows in form()
export const gaze = list => { const L = [...list].sort((a, b) => a.t - b.t); return t => { let g = L[0]; for (const x of L) if (x.t <= t) g = x; return g && g.to ? { p: g.to(t), w: t < L[0].t ? 0 : g.w ?? .6 } : { p: [0, 0, 0], w: 0 }; }; };
export function finish(lib, p, m, look, fl, fr, seed) { const F = J3(m); return { off: p.off, girth: p.girth, pose: Float32Array.from(m.pose), fingers: fingers(m.T, fl, fr, seed), eyes: eyes(m.T, t => ({ P: F.P.subarray(t * 69, t * 69 + 69), Q: F.Q.subarray(t * 92, t * 92 + 92) }), look ? t => { const g = look(t + 5); return g && g.w ? g.p : null; } : null, seed + 7) }; }
export { form, HAND, gauss, footWay, piece, chain };

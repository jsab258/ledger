// A hand on another person's body, and what that body does then.
import { NJ, NP, J, PARENT } from './skel.js';
import { qmul, qinv, qrot, qlog, qexp, qslerp, qfromto, qbasis, yawq, heading, norm, cross, dot, add, sub, mul, mix, len, dist, smooth, minjerk, clamp, wrap } from './math.js';
import { at, jp, jq, headAt, root, move, spot, HAND, fwd, left, handAt, gauss, J3 } from './make.js';
import { SPOTS, handPoint, handTurn } from './room.js';
import { Bender, N } from './bend.js';
import { legLength } from './body.js';
const UP = [0, 1, 0];

// which spot of the other is meant: sg +1 his left, -1 his right, 0 the middle
export const isMid = name => !!SPOTS[name].mid;
// the place on the body for a hand: l the point of the hand (its own axes) that is there, p(t) where it has to be, turn(t, q) the hand's turn nearest to q that suits the spot
const OUTER = new Set(['arm', 'elbow', 'forearm', 'sleeve']);
export function grasp(PB, mb, name, sg, PA, side, two = false) {
  const s = SPOTS[name], kA = PA.k, kB = PB.k, m = { ...mb };
  if (s.limb) { const j = s.j[sg < 0 ? 1 : 0], sx = sg < 0 ? -1 : 1, X = sx * s.p[0] * kB, R = s.limb * kB, lb = [X, 0, 0], l = [(side ? -1 : 1) * .078 * kA, -(.017 * kA + R), .004]; let flip = 0; const axis = t => qrot(jq(mb, t, j), [sx, 0, 0]);
    return { j, lb, l, limb: R, shape: s.shape, open: 'open', p: t => at(mb, t, j, lb), axis, turn: (t, q, slack = .5) => { const z = qrot(q, [0, 0, 1]); let a = axis(t); if (!flip) flip = dot(z, a) < 0 ? -1 : 1; a = mul(a, flip); q = lean(q, z, a, slack); if (!OUTER.has(name)) return q;
      // an arm is taken from its outer side or from the front, never from between it and the trunk
      const c = at(mb, t, j, lb), b = jp(mb, t, J.Spine1), n0 = [c[0] - b[0], 0, c[2] - b[2]], n1 = sub(n0, mul(a, dot(n0, a))), ln = len(n1); if (ln < .03) return q; const n = mul(n1, 1 / ln), y = qrot(q, [0, 1, 0]), y1 = sub(y, mul(a, dot(y, a))), ly = len(y1); if (ly < .05) return q; const u = mul(y1, 1 / ly), ang = Math.atan2(dot(cross(u, n), a), dot(u, n)), over = Math.abs(ang) - .3; return over > 0 ? qmul(qexp(mul(a, Math.sign(ang) * over)), q) : q; } }; }
  const g = t => spot(PB, mb, t, name, sg || 1, two);
  if (s.shape === 'grip') { const l = handPoint('grip', side, kA); return { j: s.j[sg < 0 ? 1 : 0], lb: g(0).l, l, shape: 'fistgrip', open: 'pinchopen', p: t => { const c = g(t); return add(c.p, mul(c.n, .022)); }, n: t => g(t).n, turn: (t, q, slack = .45) => { const x = qrot(q, [side ? -1 : 1, 0, 0]); return lean(q, x, mul(g(t).n, -1), slack); } }; } // cloth taken in the fist
  if (s.shape === 'fist') { const l = handPoint('knuckles', side, kA); return { j: s.j[sg < 0 ? 1 : 0], lb: g(0).l, l, shape: 'fist', open: 'fist', p: t => g(t).p, n: t => g(t).n, turn: (t, q, slack = .5) => { const x = qrot(q, [side ? -1 : 1, 0, 0]); return lean(q, x, mul(g(t).n, -1), slack); } }; }
  const l = handPoint('palm', side, kA); return { j: s.j[sg < 0 ? 1 : 0], lb: g(0).l, l, shape: s.shape, open: 'open', p: t => add(g(t).p, mul(g(t).n, .004)), n: t => g(t).n, turn: (t, q, slack = .25) => lean(q, qrot(q, [0, 1, 0]), g(t).n, slack) }; }
// turns q so that its axis v comes to within 'slack' of w
export const lean = (q, v, w, slack) => { const r = qlog(qfromto(v, w)), a = Math.hypot(...r); if (a <= slack) return q; const k = (a - slack) / a; return qmul(qexp(r.map(x => x * k)), q); };
// goals for form(): the hand follows the body it holds
export const follow = (g, tr, side, slack) => t => ({ p: g.p(t), q: g.turn(t, jq(tr, t, HAND[side]), slack) });
// a hand that rests on somebody is not nailed there: it moves a little along the cloth and comes to rest again.  a, b: from when to when it lies
export const astray = (goal, g, a, b, rnd, much = .007) => { const u = [rnd() * 6, rnd() * 6, 1.6 + rnd(), 1.2 + rnd()]; return t => { const x = goal(t), w = much * smooth((t - a - 12) / 40) * (1 - smooth((t - b + 14) / 14)); if (w < 1e-5) return x; const n = g.n(t), e = norm(cross(n, Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), f = cross(n, e), s = t / 60; return { ...x, p: add(x.p, add(mul(e, w * Math.sin(u[0] + s * u[2])), mul(f, w * Math.sin(u[1] + s * u[3])))) }; }; };

// b is turned and set so that a's hand falls on the spot: 'front', 'behind', 'left', 'right' (a stands there, seen from b)
export const BEARING = { front: Math.PI, behind: 0, left: Math.PI / 2, right: -Math.PI / 2 };
export function setTo(ta, tb, t, hand, place, bearing, { near = .5, far = 1.3, askew = 0 } = {}) {
  const ya = headAt(ta, t); move(tb, wrap(ya + bearing + askew - headAt(tb, t)), root(tb, t), root(tb, t)); const h = hand(t), p = place(t); let d = [h[0] - p[0], h[2] - p[2]]; const ra = root(ta, t), rb = root(tb, t); let v = [rb[0] + d[0] - ra[0], rb[1] + d[1] - ra[1]]; const n = Math.hypot(...v), m = clamp(n, near, far); if (n > .01) v = v.map(x => x * m / n); move(tb, 0, rb, [ra[0] + v[0], ra[1] + v[1]]); return m; }
// where the hands of a would meet a spot of b: as far out as in the recording, but no further than an arm reaches up or down to it (more: what the hand adds to the arm)
export const atReach = (ta, A, sides, hand, spot, more = .06) => { const SH = [J.LeftArm, J.RightArm], L = .955 * (.553 * A.k + more * A.k); return i => { const H = hand(i), p = spot(i), c = sides.map(s => jp(ta, i, SH[s])).reduce((a, q) => add(a, mul(q, 1 / sides.length)), [0, 0, 0]), v = [H[0] - c[0], H[2] - c[2]], h = Math.hypot(...v), far = Math.sqrt(Math.max(.03, L * L - (p[1] - c[1]) ** 2)), n = Math.min(Math.max(h, .38 * A.k) /* nearer than that two bodies have no room for the arms between them */, far), f = h > .02 ? clamp(n / h, .4, 1.8) : 1; return [c[0] + v[0] * f, H[1], c[2] + v[1] * f]; }; };
// the side of the other that a hand comes to by itself
export function nearSide(PB, tb, t, name, from) { if (isMid(name)) return 0; const s = SPOTS[name], P = sg => { const g = s.limb ? at(tb, t, s.j[sg < 0 ? 1 : 0], [(sg < 0 ? -1 : 1) * s.p[0] * PB.k, 0, 0]) : spot(PB, tb, t, name, sg).p; return g; }; return dist(P(1), from) < dist(P(-1), from) ? 1 : -1; }

// a body is struck, shoved or tugged at one point: that point goes 'amp' metres along dir, the rest of the body as real bodies go along with it (learned spread);
// the blow runs through the body: near parts first, head and arms later; then it swings back.  o: { t, j, l, dir, amp, up (s to the peak), back (s) , stay: share that remains }
const HEADJ = new Set([J.Neck, J.Neck1, J.Head]), ARMS = new Set([J.LeftArm, J.LeftForeArm, J.LeftHand, J.RightArm, J.RightForeArm, J.RightHand]), LEGS = new Set([1, 2, 3, 4, 5, 6, 7, 8]);
export function knock(tr, S, o) {
  const B = new Bender(tr.off), t0 = clamp(Math.round(o.t), 0, tr.T - 1); B.solve(S, tr.pose, t0 * NP, [], { d0: new Float64Array(N) }); B.jac(); const g = new Float64Array(N), d = new Float64Array(N), q = [B.Q[4 * o.j], B.Q[4 * o.j + 1], B.Q[4 * o.j + 2], B.Q[4 * o.j + 3]], r = qrot(q, o.l || [0, 0, 0]), p = [0, 1, 2].map(k => B.P[3 * o.j + k] + r[k]), f = o.dir, { sy, cy } = B;
  g[0] = cy * f[0] - sy * f[2]; g[1] = f[1]; g[2] = sy * f[0] + cy * f[2]; for (let k = o.j; k >= 0; k = PARENT[k]) { const a = [p[0] - B.P[3 * k], p[1] - B.P[3 * k + 1], p[2] - B.P[3 * k + 2]], m = cross(a, f); B.cols(k, (x, y, z, c) => { g[c] += x * m[0] + y * m[1] + z * m[2]; }); }
  let s = 0; for (let a = 0; a < N; a++) { if (!g[a]) continue; for (let k = 0; k < N; k++) d[k] += S[a * N + k] * g[a]; } for (let k = 0; k < N; k++) s += d[k] * g[k]; const c = o.amp / Math.max(s, 1e-9); for (let k = 0; k < N; k++) d[k] = clamp(d[k] * c, -.75, .75);
  const near = o.j, up = (o.up || .09) * 60, back = (o.back || .5) * 60, stay = o.stay || 0, wave = (u, n) => u <= 0 ? 0 : u < n ? (o.quick ? Math.sin(Math.PI / 2 * u / n) : minjerk(u / n)) : stay + (1 - stay) * Math.exp(-(((u - n) / back) ** 1.4) * 2.2) * Math.cos((u - n) / back * 1.35);
  const until = o.until ?? 1e9, gone = u => stay ? 1 - smooth((u - until) / 50) : 1; for (let t = Math.max(0, t0 - 1); t < (stay || o.wave ? tr.T : Math.min(tr.T, t0 + 60 * 3)); t++) { const o2 = t * NP; for (let j = -1; j < NJ; j++) { const late = j < 0 || LEGS.has(j) ? 2.5 : HEADJ.has(j) ? (HEADJ.has(near) ? 0 : 5) : ARMS.has(j) ? (ARMS.has(near) ? 0 : 4) : j === near ? 0 : 1.5, w = o.wave ? o.wave(t - late) : wave(t - t0 - late, up * (j < 0 || LEGS.has(j) ? 1.5 : 1)) * gone(t); if (Math.abs(w) < 1e-4) continue;
    if (j < 0) { tr.pose[o2] += (cy * d[0] + sy * d[2]) * w; tr.pose[o2 + 1] += d[1] * w; tr.pose[o2 + 2] += (-sy * d[0] + cy * d[2]) * w; continue; } const i = 3 + 3 * j, x = [d[i] * w, d[i + 1] * w, d[i + 2] * w]; if (Math.abs(x[0]) + Math.abs(x[1]) + Math.abs(x[2]) < 1e-5) continue; const a = o2 + 3 + 4 * j, n = qmul([tr.pose[a], tr.pose[a + 1], tr.pose[a + 2], tr.pose[a + 3]], qexp(x)); for (let k = 0; k < 4; k++) tr.pose[a + k] = n[k]; } }
  tr._F = null; return tr; }
// nobody is a statue under a hand: the touched place gives under it at once; then who likes it leans into the hand, who does not leans away from it, and never holds quite still; let go, it comes back slowly.  o: { on, off, j, l, n: outward there, will, force, rnd }
export function answer(tr, S, o) { const { on, off, will, force, rnd } = o, k = legLength(tr.off) / .88, a = [rnd() * 6, rnd() * 6], late = will > 0 ? .2 + .3 * rnd() : -.12 + .2 * rnd(), rise = (will > 0 ? 50 : 30) + 20 * rnd(), slow = t => 1 + .22 * Math.sin(a[0] + t / 60 * 2.3) + .12 * Math.sin(a[1] + t / 60 * 4.1), from = on + 60 * late, back = off - 6 + 8 * rnd();
  knock(tr, S, { t: Math.max(0, on), j: o.j, l: o.l, dir: mul(o.n, -1), amp: (.004 + .009 * force) * k, wave: t => smooth((t - on) / 9) * (1 - .5 * smooth((t - on - 12) / 40)) * (1 - smooth((t - back) / 26)) });
  const amp = (will > 0 ? .007 + .021 * will : -.01 - .032 * -will) * (o.much ?? 1) * k; if (Math.abs(amp) > .003) knock(tr, S, { t: Math.max(0, Math.min(tr.T - 1, on + 20)), j: o.j, l: o.l, dir: mul(o.n, Math.sign(amp)), amp: Math.abs(amp), wave: t => smooth((t - from) / rise) * slow(t) * (1 - smooth((t - back) / 54)) }); return tr; }
// the way two points go when each gives way a little: share w of the second one, calmed
export function between(pa, pb, T, w, sig = 4) { const a = new Float64Array(T * 3); for (let i = 0; i < T; i++) a.set(mix(pa(i), pb(i), w), 3 * i); const g = gauss(a, T, 3, sig); return i => { i = clamp(Math.round(i), 0, T - 1); return [g[3 * i], g[3 * i + 1], g[3 * i + 2]]; }; }
// the other hand of somebody seated comes to rest on its own thigh and props the trunk that leans out; one that lies near there already stays where it is
export function lapHand(tr, P, s, from, rnd) { const k = P.k, up = s ? J.RightUpLeg : J.LeftUpLeg, kn = s ? J.RightLeg : J.LeftLeg, i0 = clamp(Math.round(from), 0, tr.T - 1), a = jp(tr, i0, up), b = jp(tr, i0, kn), h = jp(tr, i0, HAND[s]), d = sub(b, a), n = dot(d, d), at0 = clamp(dot(sub(h, a), d) / n, 0, 1), near = Math.hypot(...sub(h, mix(a, b, at0))) < .2 * k, u = near ? clamp(at0, .35, .85) : .5 + .3 * rnd(), out = (rnd() - .35) * .03, inw = .25 + .5 * rnd(), l = handPoint('palm', s, k), sg = s ? -1 : 1; return { side: s, t0: from + 34 + 8 * rnd(), t1: tr.T + 40, a: from - 4, b: tr.T + 90, l, sq: 1.2, s: .02, ease: 30, goal: i => { const a = jp(tr, i, up), b = jp(tr, i, kn), y = headAt(tr, i), f = norm(sub(b, a)), o = mul(left(y), sg), top = norm(sub(UP, mul(f, dot(UP, f)))); return { p: add(add(mix(a, b, u), mul(top, (u < .5 ? .07 : .062) * k)), mul(o, out)), q: handTurn(s, norm(add(f, mul(o, -inw))), norm(add(top, mul(o, .25)))) }; } }; }

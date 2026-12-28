// Two people out of one recording, laid onto two bodies of any size: how one answers the other is the recorded answer.
import { NP, J } from './skel.js';
import { calmed, seq, trim, F60, move, headAt, root, handAt, jp, jq, J3, gauss, fwd, left } from './make.js';
import { WALKIN, STOP } from './book.js';
import { unlikeM } from './make.js';
import { clamp, wrap, smooth, mix, add, sub, mul, len, lerp } from './math.js';
// by: who of the recording acts (a or b).  hand: which hand he acts with (0 left, 1 right), of: with what the other is held or takes (side of the body).
// parts: the stretches used, seconds.  set/on/off/home of the hand that acts, set2/home2 of the other's hand, give: the other gives way
export const DUO = {
  pass: [
    { id: '22_13', by: 'a', hand: 0, of: 1, parts: [[1.52, 4.22]], set: 1.66, set2: 1.78, on: 2.24, off: 2.6, home: 3.2, home2: 3.3 },
    { id: '18_01', by: 'a', hand: 1, of: 1, parts: [[0, 2.53]], set: -.2, set2: -.1, on: .74, off: 1.55, home: 2.1, home2: 2.1, walk: 1 },
    { id: '18_01', by: 'b', hand: 1, of: 1, parts: [[0, 2.53]], set: -.2, set2: -.1, on: .74, off: 1.55, home: 2.1, home2: 2.1, walk: 1 },
    { id: '18_02', by: 'a', hand: 1, of: 1, parts: [[0, 1.1], [1.45, 2.52]], set: -.2, set2: -.1, on: .66, off: 1.76, home: 2.25, home2: 2.2, walk: 1 },
    { id: '18_02', by: 'b', hand: 1, of: 1, parts: [[0, 1.1], [1.45, 2.52]], set: -.2, set2: -.1, on: .66, off: 1.76, home: 2.2, home2: 2.25, walk: 1 }],
  shake: [
    { id: '18_01', by: 'a', hand: 1, of: 1, parts: [[0, 2.53]], set: -.2, set2: -.1, on: .66, off: 1.68, home: 2.1, home2: 2.1, walk: 1 },
    { id: '18_02', by: 'a', hand: 1, of: 1, parts: [[0, 2.52]], set: -.2, set2: -.1, on: .55, off: 1.82, home: 2.25, home2: 2.2, walk: 1 }],
  // hands held for a while: the shake goes on a little longer than recorded
  hands: [
    { id: '18_01', by: 'a', hand: 1, of: 1, parts: [[0, 1.5], [1.02, 2.53]], set: -.2, on: .66, off: 1.68, home: 2.1, spot: 'hand' },
    { id: '18_01', by: 'b', hand: 1, of: 1, parts: [[0, 1.45], [1.0, 2.53]], set: -.2, on: .66, off: 1.68, home: 2.1, spot: 'hand' },
    { id: '18_02', by: 'a', hand: 1, of: 1, parts: [[0, 1.6], [1.05, 2.52]], set: -.2, on: .6, off: 1.82, home: 2.25, spot: 'hand' },
    { id: '18_02', by: 'b', hand: 1, of: 1, parts: [[0, 1.55], [1.0, 2.52]], set: -.2, on: .6, off: 1.82, home: 2.25, spot: 'hand' }],
  pull: [
    { id: '18_04', by: 'a', hand: 1, of: 1, parts: [[.12, 3.4]], set: .2, set2: .2, on: .95, off: 9, give: 1.8, spot: 'hand', far: 1.55 },
    { id: '18_03', by: 'a', hand: 1, of: 1, parts: [[.15, 4.93]], set: .25, set2: .25, on: 1.0, off: 9, give: 4.0, spot: 'hand', far: 1.6 },
    { id: '18_06', by: 'a', hand: 1, of: 1, parts: [[.1, 3.4]], set: .4, on: .92, off: 9, give: 1.5, spot: 'arm', far: 1.1 },
    { id: '18_05', by: 'a', hand: 1, of: 0, parts: [[.1, 3.65]], set: .2, on: 1.05, off: 9, give: 1.6, spot: 'arm', far: 1.0, walk: 1 }],
  lead: [{ id: '18_07', by: 'a', hand: 1, of: 0, parts: [[.05, 2.4]], set: -1.25, on: -.5, off: 9, give: -.4, spot: 'arm', walk: 1, walkin: 2.1 }],
  help: [
    { id: '22_01', by: 'a', hand: 1, of: 1, parts: [[.9, 6.3]], set: 1.25, set2: 1.4, on: 1.85, up: 3.25, off: 4.62, home: 5.1, home2: 5.1 },
    { id: '22_02', by: 'b', hand: 1, of: 1, parts: [[0, 3.9]], set: .15, set2: .2, on: .72, up: 1.45, off: 2.75, home: 3.3, home2: 3.3 }],
  // somebody stands over a person on a seat: goes for him, bends over him, stands behind him
  over: [
    { id: '22_20', by: 'a', hand: 1, parts: [[.76, 3.05]], set: .95, on: 1.42, off: 9, kind: 'grab' },
    { id: '22_18', by: 'a', hand: 1, parts: [[.72, 4.45]], set: 1.1, on: 1.7, off: 3.55, home: 4.15, kind: 'hold' },
    { id: '22_19', by: 'b', hand: 1, parts: [[1.2, 3.95]], set: 1.35, on: 1.95, off: 3.3, home: 3.85, kind: 'hold' },
    { id: '22_09', by: 'a', hands: 2, parts: [[0, 4.5]], set: -.75, on: -.12, off: 3.95, home: 4.6, kind: 'behind' }],
  hold: [
    { id: '22_04', by: 'b', hand: 1, of: 0, parts: [[0, 4.3]], set: .1, on: .9, off: 4.4, spot: 'shoulder' },
    { id: '22_05', by: 'a', hands: 2, of: 0, parts: [[0, .42], [1.8, 4.35]], set: -.3, on: 1.98, off: 4.12, home: 4.6, spot: 'shoulder' },
    { id: '22_06', by: 'b', hands: 2, of: 0, parts: [[0, 4.18]], set: -.3, on: .68, off: 3.92, home: 4.4, spot: 'shoulder' }] };
// where the feet stand to the hips, and how fast the hips go, both seen along the way the body faces
export function gait(m, t, mir) { const F = J3(m), y = headAt(m, t), c = Math.cos(y), s = Math.sin(y), sg = mir ? -1 : 1, turn = (x, z) => [sg * (c * x - s * z), s * x + c * z], P = (u, j, k) => F.P[clamp(u, 0, m.T - 1) * 69 + 3 * j + k], B = [J.LeftToeBase, J.RightToeBase], v = turn((P(t + 4, 0, 0) - P(t - 4, 0, 0)) * 7.5, (P(t + 4, 0, 2) - P(t - 4, 0, 2)) * 7.5), feet = B.map(j => ({ at: turn(P(t, j, 0) - P(t, 0, 0), P(t, j, 2) - P(t, 0, 2)), w: Math.hypot(P(t + 2, j, 0) - P(t - 2, j, 0), P(t + 2, j, 2) - P(t - 2, j, 2)) < .02 ? 1 : .15 })); return { v, feet: mir ? [feet[1], feet[0]] : feet }; }
// how badly a moment of one recording goes over into a moment of another: pose, speed, and how the hips stand over the foot that carries them
export function seam(m, t, g, c, u, mir) { const h = gait(c, u, mir), W = [0, 1].map(i => g.feet[i].w * h.feet[i].w), dx = [0, 1].map(k => (W[0] * (g.feet[0].at[k] - h.feet[0].at[k]) + W[1] * (g.feet[1].at[k] - h.feet[1].at[k])) / (W[0] + W[1])); const wide = [0, 1].reduce((s, k) => s + (g.feet[0].at[k] - g.feet[1].at[k] - h.feet[0].at[k] + h.feet[1].at[k]) ** 2, 0) * Math.sqrt(W[0] * W[1]); /* both feet stand, but further apart: one would have to step */ return unlikeM(m.pose, t, c.pose, u, mir) + 9 * wide + 14 * (dx[0] ** 2 + dx[1] ** 2) + 1.1 * ((g.v[0] - h.v[0]) ** 2 + (g.v[1] - h.v[1]) ** 2); }
// the first steps out of standing that lead best into a pose of a walk
export function walkIn(lib, m, t, mirror, rnd) { let best = null; const g = gait(m, t, false); for (const w of WALKIN) { const c = lib.C.get(w.src); for (const mir of [false, true]) for (let u = F60(w.a); u <= F60(w.b); u += 2) { const d = seam(m, t, g, c, u, mir) * (1 + .25 * rnd()) + .012 * (u / 60 - w.from); if (!best || d < best.d) best = { d, w, u, mir }; } } return { src: best.w.src, from: best.w.from, to: best.u / 60, mirror: best.mir !== mirror, blend: .52 }; }
// which of several steps leads best into the start of the next piece, and where it is left (within its last 'span' seconds)
export function leadIn(lib, next, list, rnd, span = .55) { const m = lib.C.get(next.src), t = F60(next.from), g = gait(m, t, false); let best = null; for (const w of list) { const c = lib.C.get(w.src); for (const mir of [false, true]) for (let u = F60(Math.max(w.from + .45, w.to - span)); u <= F60(w.to); u += 3) { const d = seam(m, t, g, c, u, mir) * (1 + .5 * rnd()) + .02 * rnd(); if (!best || d < best.d) best = { d, w, u, mir }; } } return { src: best.w.src, from: best.w.from, to: best.u / 60, mirror: best.mir !== !!next.mirror }; }
// a piece that still moves at its end, between the seconds a and b: cut where a recorded stop takes over best -> [piece, stop]
export function halt(lib, piece, a, b, rnd) { const m = lib.C.get(piece.src); let best = null; for (let t = F60(a); t <= F60(b); t += 2) { const g = gait(m, t, false); for (const w of STOP) { const c = lib.C.get(w.src); for (const mir of [false, true]) for (let u = F60(w.a); u <= F60(w.b); u += 3) { const d = seam(m, t, g, c, u, mir) * (1 + .25 * rnd()); if (!best || d < best.d) best = { d, w, t, u, mir }; } } } return [{ ...piece, to: best.t / 60, blend: .45 }, { src: best.w.src, from: best.u / 60, to: best.w.to, mirror: best.mir !== !!piece.mirror, speed: 1, blend: .6 }]; }
// -> { ta, tb, at(s): seconds of the recording -> picture, y: from the one who acts to the other }
export function duo(lib, A, B, e, { mirror = false, speed = 1, pre = 0, post = 0, rnd = Math.random, parts = e.parts, walkin = 0, seated = false } = {}) {
  const wa = e.by === 'b' ? 'b' : 'a', wb = wa === 'a' ? 'b' : 'a', list = w => parts.map(([from, to]) => ({ src: e.id + w, from, to, mirror, speed, blend: .55 }));
  const begin = w => { const L = list(w); if (!walkin) return [L, 0, pre]; const m = lib.C.get(e.id + w), p = walkIn(lib, m, F60(parts[0][0]), mirror, rnd); L.unshift({ ...p, speed }); return [L, 1, Math.max(0, walkin - (p.to - p.from) / speed)]; }, [Pa, ia, pa] = begin(wa), [Pb, ib, pb] = begin(wb), la = calmed(lib, A.off, Pa, ia, pa, post, false, rnd), lb = calmed(lib, B.off, seated ? Pb.map(p => ({ ...p, seat: 1 })) : Pb, ib, pb, post, seated, rnd), ta = seq(lib, A.off, la.list, la.main), tb = seq(lib, B.off, lb.list, lb.main);
  const sa = ta.at[la.main], sb = tb.at[lb.main], n = Math.min(sa, sb), T = Math.min(ta.T - sa, tb.T - sb) + n, X = trim(ta, sa - n, sa - n + T), Y = trim(tb, sb - n, sb - n + T), at0 = parts.map((_, i) => ta.at[la.main + i] - sa + n);
  const at = s => { let i = 0; while (i + 1 < parts.length && s >= parts[i + 1][0]) i++; const u = clamp(s, parts[i][0] - 9, i + 1 < parts.length ? parts[i][1] : 1e9); return at0[i] + Math.round((u - parts[i][0]) * 60 / speed); };
  return { ta: X, tb: Y, at, T }; }
// B is shifted so that, over t0..t1, the point pb of B lies where the point pa of A is (seen from above), w of the way
export function closeUp(tb, pa, pb, t0, t1, off = [0, 0, 0]) { let x = 0, z = 0, n = 0; for (let t = t0; t <= t1; t += 2) { const a = pa(t), b = pb(t); x += a[0] - b[0]; z += a[2] - b[2]; n++; } move(tb, 0, [0, 0], [x / n + off[0], z / n + off[2]]); return tb; }
// how a point of a body goes, calmed: pictures -> place
export function smoothWay(f, T, sig = 3) { const a = new Float64Array(T * 3); for (let i = 0; i < T; i++) a.set(f(i), 3 * i); const g = gauss(a, T, 3, sig); return i => { i = clamp(Math.round(i), 0, T - 1); return [g[3 * i], g[3 * i + 1], g[3 * i + 2]]; }; }
// one common way for two hands: the first leads until t0, the second from t1 on; both are moved onto each other in the middle
export function sharedWay(wa, wb, t0, t1, room = .1) { const tm = (t0 + t1) / 2, M = mix(wa(tm), wb(tm), .5), da = sub(M, wa(tm)), db = sub(M, wb(tm)), soft = p => { const v = sub(p, M), n = len(v), m = room; return n > m ? add(M, mul(v, (m + m * Math.tanh((n - m) / m / 2)) / n)) : p; }; return { M, way: i => soft(mix(add(wa(i), da), add(wb(i), db), smooth((i - t0 + 3) / (t1 - t0 + 6)))) }; }

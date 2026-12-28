// The acts. Each takes the row in numbers and gives bodies, things and marks. All of them are made of the same parts: a ground movement
// out of recordings, places where hands have to be, looks, and what a thing does in a hand.
import { NP, J } from './skel.js';
import { qmul, qinv, qrot, qbasis, yawq, norm, cross, dot, add, sub, mul, mad, mix, dist, len, smooth, minjerk, clamp, wrap, rng, qslerp, hash, lerp } from './math.js';
import { person, seq, move, root, headAt, handAt, at, jp, jq, face, fwd, left, spot, glide, calmed, trim, graft, yieldTo, pulse, thingPath, pathAt, gaze, finish, form, HAND, F60, gauss } from './make.js';
import { reach, calmTrack } from './reach.js';
import { PLACES, SPOTS, thing, handPoint, handTurn } from './room.js';
import { single, restTurn, pair, carryPath } from './hold.js';
import { DUO, duo, closeUp, smoothWay, sharedWay } from './duo.js';
const UP = [0, 1, 0];
export const ACTS = {};
// where the piece of furniture stands for something that lies at p, seen from a person who looks along yaw y
const stands = (kind, h, p, y, deep = .16, more = {}) => { const f = fwd(y); return { kind, h, at: [p[0] - f[0] * deep, 0, p[2] - f[2] * deep], yaw: y, ...more }; };
export function furniture(place, p, y, t) { const pl = PLACES[place] || { h: place, kind: 'table' }, d = t ? t.size[2] / 2 : .05; if (pl.kind === 'table' || pl.kind === 'counter') return [stands(pl.kind, pl.h, p, y, Math.max(.13, d + .05))]; if (pl.kind === 'shelf') return [stands('shelf', pl.h, p, y, Math.max(.1, Math.min(.15, d + .02)), t && t.size[2] > .3 ? { d: .4 } : {})]; if (pl.kind === 'seat') return [{ kind: 'seat', h: pl.h, at: [p[0], 0, p[2]], yaw: y + Math.PI, back: true }]; if (pl.kind === 'bench') return [stands('bench', pl.h, p, y, .15)]; return []; }

// ---- take something up from a place / put it down at a place, with one hand or two
function atPlace(lib, r, up) {
  const P = person(lib, r.who), t = r.thing, rnd = rng(r.seed), place = up ? r.from : r.to, h = PLACES[place].h, two = t.grip === 'two' || r.who.hand === 'both', side = P.side, k = P.k, sz = t.size, heavy = clamp(t.kg / 14, 0, 1.4);
  const g = two ? null : single(t, side), hc = h + (two ? sz[1] / 2 : g.hangs ? sz[1] + .04 : g.upright ? sz[1] * .55 : sz[1] / 2 + .01);
  const R = reach(lib, P, { h: hc, both: two, side, rnd, hold: up ? .3 + .25 * heavy : .28, pre: up ? .55 : 1.0, post: up ? 1.3 : .75, load: two && t.kg > 3, seated: r.who.pose === 'sit', speed: 1.05 - .12 * heavy });
  const tr = R.tr, T = tr.T, y = headAt(tr, R.on), f = fwd(y), l = left(y), { on, off } = R;
  // the thing lies where the hand comes to by itself
  const ls = two ? pair(t, k) : null, lh = two ? null : (() => { const p = handPoint(g.point, side, k); return g.off ? add(p, mul(g.off, 1)) : p; })();
  const N = two ? mul(add(handAt(tr, on, 0, ls[0].l), handAt(tr, on, 1, ls[1].l)), .5) : handAt(tr, on, side, lh); const W = two ? null : restTurn(t, side, f, l, h);
  const restQ = two ? yawq(y) : W.thing, ctr = [N[0], h + sz[1] / 2, N[2]]; if (!two) { const e = qrot(restQ, g.g); ctr[0] -= e[0]; ctr[2] -= e[2]; }
  const things = [], fL = [], fR = [], touches = []; let path, looks;
  if (two) { const carry = carryPath(tr, P, t), mid = i => mul(add(handAt(tr, i, 0, ls[0].l), handAt(tr, i, 1, ls[1].l)), .5), m0 = mid(up ? off : on); const box = i => { if (up ? i <= off : i >= on) return { p: ctr, q: restQ }; const c = carry(i), w = up ? minjerk((i - off) / (R.home - off + 6)) : minjerk((on - i) / Math.max(20, on - R.set + 8)), n = add(ctr, sub(mid(i), m0)); return { p: mix(n, c.p, w), q: qslerp(restQ, c.q, w) }; };
    const lift = box; path = new Float32Array(T * 7); for (let i = 0; i < T; i++) { const b = box(i); path.set([...b.p, ...b.q], 7 * i); } const sm = gauss(path, T, 7, 2.2); for (let i = 0; i < T; i++) { const keep = up ? i <= off - 2 : i >= on + 2; if (!keep) { const w = up ? smooth((i - off + 2) / 6) : smooth((on + 2 - i) / 6); for (let q = 0; q < 3; q++) path[7 * i + q] += (sm[7 * i + q] - path[7 * i + q]) * w; } }
    for (const s of [0, 1]) { const goal = i => { const b = pathAt(path, i), o = up ? (on - i) : (i - off), away = o > 0 ? .05 * smooth(o / 14) : 0; const gp = add(b.p, qrot(b.q, [ls[s].g[0] + (s ? -1 : 1) * away, ls[s].g[1] + away * .4, ls[s].g[2]])); return { p: gp, q: qmul(b.q, ls[s].q) }; }; touches.push({ side: s, t0: up ? on : 0, t1: up ? T - 1 : off, a: up ? R.set - 4 : -30, b: up ? T + 30 : R.home, l: ls[s].l, goal, sq: .3, hard: .6, early: up, late: !up, ease: 22, easeOut: 22 }); (s ? fR : fL).push(...(up ? [{ t: (on - 26) / 60, shape: 'open', over: .3 }, { t: on / 60 - .05, shape: 'box', over: .18 }] : [{ t: -1, shape: 'box', over: .1 }, { t: off / 60, shape: 'open', over: .2 }, { t: off / 60 + .3, shape: 'rest', over: .5 }])); }
  } else { const tq = W.hand, gp = add(ctr, qrot(restQ, g.g)), lift = up ? 0 : 1; const goal = i => { const o = up ? on - i : i - off; const away = o > 0 ? smooth(o / 16) : 0; const v = g.upright ? add(mul(l, (side ? -1 : 1) * .05 * away), mul(f, -.05 * away)) : g.hangs ? mul(UP, .05 * away) : add(mul(UP, .06 * away), mul(f, -.02 * away)); return { p: add(gp, v), q: tq }; };
    // afterwards (or before) it is held in front and looked at, or it hangs from the hand
    const hold = holdFront(tr, P, side, g), way = Math.max(34, Math.min(52, R.home - off + 14)), come = Math.max(34, Math.min(56, on - R.set + 6));
    if (g.hangs) touches.push({ side, t0: on, t1: off, a: R.set, b: R.home + 6, l: lh, goal, sq: .28, early: true, late: true });
    else if (up) touches.push({ side, t0: on, t1: T - 1, a: R.set, b: T + 30, l: lh, goal: glide([{ goal }, { t: off, goal: hold, over: way }]), sq: .3, early: true });
    else touches.push({ side, t0: 0, t1: off, a: -30, b: R.home + 6, l: lh, goal: glide([{ goal: hold }, { t: on - come, goal, over: come - 4 }]), sq: .3, late: true });
    const fs = side ? fR : fL; if (up) fs.push({ t: R.set / 60 + .15, shape: g.open, over: .35 }, { t: on / 60 - .02, shape: g.shape, over: .24 }); else fs.push({ t: -1, shape: g.shape, over: .1 }, { t: off / 60 - .04, shape: g.open, over: .22 }, { t: off / 60 + .35, shape: 'rest', over: .5 }); }
  const lookAt = i => two ? pathAt(path, i).p : ctr;
  const M0 = { get m() { return this._m; } }; const lk = gaze([{ t: R.set - 16, to: i => up || i > on - 40 ? ctr : ctr, w: .75 }, ...(up ? [{ t: off + 22, to: i => two ? add(pathAt(path, i).p, mul(fwd(headAt(tr, i)), 1.6)) : hold2(tr, P, side, i), w: two ? .3 : .6 }] : [{ t: off + 16, to: i => add(face(tr, i), mul(fwd(headAt(tr, i)), 2)), w: .3 }])]);
  const shift = two && t.kg > 3 ? i => { const w = up ? smooth((i - off + 6) / 24) : 1 - smooth((i - on - 4) / 20), yy = headAt(tr, i), s = -.035 * clamp(t.kg / 10, 0, 2) * w; return [Math.sin(yy) * s, Math.cos(yy) * s]; } : g?.hangs ? i => { const w = up ? smooth((i - off + 6) / 24) : 1 - smooth((i - on - 4) / 20), ll = left(headAt(tr, i)), s = (side ? 1 : -1) * .03 * clamp(t.kg / 10, 0, 1.6) * w; return [ll[0] * s, ll[2] * s]; } : null;
  const m = form(tr, lib.prior, touches, { looks: lk, shift, S: R.seated ? lib.prior.S : null });
  if (!two) { const rel = g.q; const hangs = g.hangs ? (i, q, hq) => { const z = qrot(hq, [0, 0, 1]), yy = Math.atan2(z[0], z[2]); const a = qmul(yawq(yy), qbasis([0, 0, 1], UP, [-1, 0, 0])); return a; } : g.upright ? (i, q, hq) => { const z = qrot(hq, [0, 0, 1]), v = norm(add(mul(UP, 1), mul(z, .35))), x = norm(cross(v, qrot(q, [0, 0, 1]))); return qbasis(x, v, cross(x, v)); } : null;
    const hh = { kind: 'hand', m, side, l: lh, g: g.g, rel, turn: hangs }; path = up ? thingPath(T, [{ t: 0, kind: 'rest', p: ctr, q: restQ }, { ...hh, t: off - 4, turn: (i, q, hq) => { const want = hangs ? hangs(i, q, hq) : q, u = smooth((i - off + 4) / 22); return qslerp(restQ, want, u); } }]) : thingPath(T, [{ ...hh, t: 0, turn: (i, q, hq) => { const want = hangs ? hangs(i, q, hq) : q, u = smooth((i - on + 20) / 20); return qslerp(want, restQ, u); } }, { t: on + 6, kind: 'rest', p: ctr, q: restQ, settle: 5 }]); }
  things.push({ kind: 'thing', ...t, path }, ...furniture(place, ctr, y, t)); if (R.seated) things.push(seatFor(tr, P));
  return { T, bodies: [finish(lib, P, m, lk, fL, fR, r.seed)], things, marks: { on, off, contacts: touches.map(k => ({ who: 0, side: k.side, t0: k.t0, t1: k.t1 })) }, solved: [m], people: [P], touches: [touches], tracks: [tr] };
}
// a small thing held in front of the belly
export const holdFront = (tr, P, side, g) => i => { const y = headAt(tr, i), c = jp(tr, i, J.Hips), f = fwd(y), l = left(y), o = side ? -1 : 1; return { p: add(add(add(c, mul(f, .34 * P.k)), mul(l, o * .06 * P.k)), mul(UP, (g.upright ? .16 : .24) * P.k)), q: handTurn(side, norm(add(add(mul(f, .8), mul(l, -o * .45)), mul(UP, .25))), norm(add(mul(l, o * .85), mul(UP, g.upright ? .1 : .5)))) }; };
export const hold2 = (tr, P, side, i) => { const y = headAt(tr, i), c = jp(tr, i, J.Hips); return add(add(c, mul(fwd(y), .36 * P.k)), mul(UP, .24 * P.k)); };
export function seatFor(tr, P, back = true) { let x = 0, y = 0, z = 0, n = 0, sx = 0, sz = 0; for (let i = 0; i < tr.T; i += 5) { const p = jp(tr, i, J.Hips), h = headAt(tr, i); x += p[0]; y += p[1]; z += p[2]; sx += Math.sin(h); sz += Math.cos(h); n++; } return { kind: 'seat', h: Math.max(.2, y / n - .095 * P.k), at: [x / n, 0, z / n], yaw: Math.atan2(sx, sz) + Math.PI, back }; }
ACTS.pick = (lib, r) => atPlace(lib, r, true);
ACTS.place = (lib, r) => atPlace(lib, r, false);

// ---- two people meet: b is turned to look at a (turn 0: face to face) and set so that both hands come near each other by themselves
export function meet(ta, pa, tb, pb, t, { turn = 0, far = 1.2, side = .5, gap = 0 } = {}) {
  const ya = headAt(ta, t), yb = headAt(tb, t); move(tb, wrap(ya + Math.PI + turn - yb), root(tb, t), root(tb, t));
  const f = fwd(ya), l = left(ya), ra = root(ta, t), A = pa(), B = pb(), rb = root(tb, t); const da = [A[0] - ra[0], A[2] - ra[1]], db = [B[0] - rb[0], B[2] - rb[1]]; // hands from the own hips
  let along = (da[0] - db[0]) * f[0] + (da[1] - db[1]) * f[2] + gap, aside = (da[0] - db[0]) * l[0] + (da[1] - db[1]) * l[2]; along = Math.min(along, far); aside *= side;
  move(tb, 0, rb, [ra[0] + f[0] * along + l[0] * aside, ra[1] + f[2] * along + l[2] * aside]); return { along, aside, y: ya }; }
// the way from one person to the other, seen from above
export const towards = (ta, tb, t) => { const a = root(ta, t), b = root(tb, t); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
// something heavy lands in a pair of hands: they sink and come up again
export const dip = (kg, u) => u <= 0 ? 0 : -(.008 + .0042 * Math.min(kg, 16)) * (u / 8) * Math.exp(1 - u / 8);
// who carries leans against the load: metres backwards for so many kilograms held in front
export const against = (tr, kg, w) => i => { const y = headAt(tr, i), s = -.0045 * Math.min(kg, 18) * w(i); return [Math.sin(y) * s, Math.cos(y) * s]; };
// cuts two tracks so that two given pictures fall together and both end together
export function together(a, ta, b, tb, before) { const n = Math.min(ta, tb, before), A = trim(a, ta - n, a.T), B = trim(b, tb - n, b.T), T = Math.min(A.T, B.T); return [trim(A, 0, T), trim(B, 0, T), n, ta - n, tb - n]; }
// how the two come together to pass a thing: either as two real people did it, or each with a reach of his own
function passing(lib, r, A, B, t, rnd) {
  const sA = A.side, sB = B.side, two = t.grip === 'two', drop = t.grip === 'pinch', sitA = r.who.pose === 'sit', sitB = r.whom.pose === 'sit', slow = r.will < -.3, k = (A.k + B.k) / 2;
  const gA = two ? null : single(t, sA), gB = two ? null : single(t, sB), lA = two ? null : handPoint(gA.point, sA, A.k), lB = two ? null : drop ? handPoint('palm', sB, B.k) : handPoint(gB.point, sB, B.k), pA = two ? pair(t, A.k) : null, pB = two ? pair(t, B.k) : null;
  const midOf = (tr, p, i) => mul(add(handAt(tr, i, 0, p[0].l), handAt(tr, i, 1, p[1].l)), .5), hand = (tr, one) => i => two ? midOf(tr, one ? pB : pA, i) : one ? handAt(tr, i, sB, lB) : handAt(tr, i, sA, lA); const grip = t.grip === 'paper' ? t.size[0] - .044 : 0; let o;
  if (!two && t.grip !== 'handle' && !sitA && !sitB && !slow && rnd() < .6) { const L = DUO.pass.filter(e => (e.hand === e.of) === (sA === sB)), e = L[Math.floor(rnd() * L.length)], d = duo(lib, A, B, e, { mirror: e.hand !== sA, speed: .93 + .12 * rnd(), pre: e.walk ? 0 : .5, post: e.walk ? 0 : .3, rnd }); const take = d.at(e.on) + 3, off = Math.max(take + 9, d.at(e.off) - 2), ya = towards(d.ta, d.tb, take);
    closeUp(d.tb, hand(d.ta, 0), hand(d.tb, 1), take, off, mul(fwd(ya), grip)); o = { ta: d.ta, tb: d.tb, on: take - 5, take, off, setA: Math.max(0, d.at(e.set)), setB: Math.max(0, d.at(e.set2)), homeA: d.at(e.home), homeB: d.at(e.home2), real: e.id }; }
  else { const wait = F60(slow ? .7 : r.will > .5 ? .05 : .05 + .15 * rnd()), both = two ? F60(.32 + .012 * t.kg) : drop ? 7 : F60(.15 + .1 * rnd()), hA = A.height * (sitA ? .5 : .62), hB = B.height * (sitB ? .5 : .62), h = .5 * (hA + hB), stepA = !sitA && (r.will > .5 || rnd() < .45), stepB = !sitB && !stepA && !slow, keeps = !two && t.grip !== 'handle' && rnd() < .65;
    const ra = reach(lib, A, { h: clamp(h, hA - .2, hA + .2), both: two, side: sA, rnd, hold: (wait + both) / 60, linger: .1 * rnd(), pre: .9, post: 1.3, seated: sitA, upright: true, speed: r.will > .5 ? 1.05 : slow ? .72 : .9, step: stepA ? 1 : 0, leave: stepA && rnd() < .7 ? 'back' : null });
    const rb = reach(lib, B, { h: clamp(h, hB - .2, hB + .2), both: two, side: sB, rnd, hold: both / 60, linger: keeps || two ? .4 + .5 * rnd() : .05, pre: 1.4, post: 1.2, seated: sitB, upright: true, speed: slow ? .85 : 1, step: stepB ? 1 : 0, leave: stepA ? 'stay' : null });
    const [ta, tb, take, cutA, cutB] = together(ra.tr, ra.on + wait, rb.tr, rb.on, 115), off = take + both; meet(ta, () => hand(ta, 0)(take), tb, () => hand(tb, 1)(take), take, { turn: (rnd() - .5) * .6, far: (sitA || sitB ? 1.15 : two ? .98 : 1.04) * k + (two ? t.size[2] * .5 : 0), side: .55, gap: grip });
    o = { keeps, ta, tb, on: take - wait, take, off, setA: Math.max(0, ra.set - cutA), setB: Math.max(0, rb.set - cutB), homeA: off + ra.home - (ra.leaves ?? ra.off) + 4, homeB: off + rb.home - (rb.leaves ?? rb.off) + 6 }; }
  o.homeA = Math.max(o.homeA, o.off + 24); o.homeB = Math.max(o.homeB, o.off + 26); const S = sharedWay(smoothWay(hand(o.ta, 0), o.ta.T), smoothWay(hand(o.tb, 1), o.tb.T), o.take, o.off); return { ...o, T: Math.min(o.ta.T, o.tb.T), y: towards(o.ta, o.tb, o.take), way: S.way, M: S.M, gA, gB, lA, lB, pA, pB }; }

ACTS.give = (lib, r) => {
  const A = person(lib, r.who, 0), B = person(lib, r.whom, 1), t = r.thing, rnd = rng(r.seed), sA = A.side, sB = B.side, two = t.grip === 'two', drop = t.grip === 'pinch', sz = t.size, sitA = r.who.pose === 'sit', sitB = r.whom.pose === 'sit';
  const { ta, tb, on, take, off, setA, setB, homeA, homeB, y: ya, way: M1, gA, gB, lA, lB, pA, pB, T, real, keeps } = passing(lib, r, A, B, t, rnd), f = fwd(ya), l = left(ya);
  const fA = [[], []], fB = [[], []], touchA = [], touchB = []; let path, ma, mb;
  const looksA = gaze([{ t: 0, to: i => face(tb, i), w: real ? .2 : .35 }, { t: setA + 4, to: i => M1(i), w: real ? .35 : .55 }, { t: off + 16, to: i => face(tb, i), w: real ? .2 : .5 }]), looksB = gaze([{ t: 0, to: i => face(ta, i), w: real ? .2 : .35 }, { t: Math.max(1, setB - 14), to: i => M1(i), w: real ? .35 : .5 }, ...(real && !keeps ? [{ t: off + 34, to: null }] : [{ t: off + 40, to: i => r.will < -.3 ? face(ta, i) : hold2(tb, B, sB, i), w: .4 }])]);
  const S = s => s ? lib.prior.S : null;
  if (two) { // a box: from his belly to hers
    const cA = carryPath(ta, A, t), cB = carryPath(tb, B, t), qA = yawq(ya); path = new Float32Array(T * 7); for (let i = 0; i < T; i++) { const u = minjerk((i - setA) / (on - setA + 6)), v = minjerk((i - off + 4) / (homeB - off + 10)), c1 = cA(i), c2 = cB(i), q2 = qmul(c2.q, yawq(Math.PI)); const m = { p: M1(i), q: qA }; const p = i < take ? mix(c1.p, m.p, u) : mix(m.p, c2.p, v), q = i < take ? qslerp(c1.q, m.q, u) : qslerp(m.q, q2, v); path.set([...p, ...q], 7 * i); } path = Float32Array.from(gauss(path, T, 7, 3)); for (let i = 0; i < T; i++) path[7 * i + 1] += dip(t.kg, i - off + 3) + .3 * dip(t.kg, i - setA);
    for (const s of [0, 1]) { const goA = i => { const b = pathAt(path, i), o = i > off ? .05 * smooth((i - off) / 14) : 0; return { p: add(b.p, qrot(b.q, add(pA[s].g, [(s ? -1 : 1) * o, 0, -sz[2] * .2]))), q: qmul(b.q, pA[s].q) }; }; touchA.push({ side: s, t0: 0, t1: off, a: -30, b: homeA, l: pA[s].l, goal: goA, sq: .3, hard: .6, late: true }); const goB = i => { const b = pathAt(path, i), o = i < take ? .06 * smooth((take - i) / 16) : 0, sg = s ? -1 : 1; const qb = qmul(b.q, yawq(Math.PI)); return { p: add(b.p, qrot(qb, [sg * (sz[0] / 2 + o), pB[s].g[1] - .02, -sz[2] * .22])), q: qmul(qb, pB[s].q) }; }; touchB.push({ side: s, t0: take + (s === sB ? 0 : 3), t1: T - 1, a: setB, b: T + 30, l: pB[s].l, goal: goB, sq: .3, hard: .6, early: true }); fA[s].push({ t: -1, shape: 'box', over: .1 }, { t: off / 60, shape: 'open', over: .25 }, { t: off / 60 + .3, shape: 'rest', over: .5 }); fB[s].push({ t: setB / 60 + .1, shape: 'open', over: .35 }, { t: take / 60 - .04, shape: 'box', over: .22 }); }
    ma = form(ta, lib.prior, touchA, { looks: looksA, S: S(sitA), shift: against(ta, t.kg, i => 1 - smooth((i - off + 3) / 16)) }); mb = form(tb, lib.prior, touchB, { looks: looksB, S: S(sitB), shift: against(tb, t.kg, i => smooth((i - off + 4) / 14)) });
  } else {
    const up = drop ? .035 : 0, flat = t.grip === 'paper'; // where on the thing each hand is
    const outA = mul(l, sA ? -1 : 1), outB = mul(l, sB ? 1 : -1); let qa, qb, gAt, gBt, Q;
    if (flat) { qa = handTurn(sA, norm(add(mul(f, .85), mul(outA, -.25))), norm(add(mul(outA, .8), mul(UP, .6)))); qb = handTurn(sB, norm(add(mul(f, -.85), mul(outB, -.25))), norm(add(mul(outB, .75), mul(UP, .55)))); Q = qmul(qa, gA.q); gAt = gA.g; gBt = mul(gA.g, -1); }
    else if (drop) { qa = handTurn(sA, norm(add(mul(f, .7), mul(UP, -.6))), norm(add(mul(f, .65), mul(UP, .75)))); qb = handTurn(sB, norm(add(mul(f, -1), mul(UP, .1))), norm(add(mul(UP, -1), mul(f, -.15)))); Q = qmul(qa, gA.q); gAt = gA.g; gBt = [0, -.012, 0]; }
    else if (t.grip === 'round') { qa = handTurn(sA, norm(add(mul(f, .9), mul(outA, -.35))), outA); qb = handTurn(sB, norm(add(mul(f, -.9), mul(outB, -.35))), outB); Q = qbasis(cross(UP, f), UP, f); gAt = [0, -sz[1] * .2, 0]; gBt = [0, sz[1] * .2, 0]; }
    else if (t.grip === 'handle') { qa = handTurn(sA, norm(add(mul(UP, -.75), mul(f, .6))), outA); qb = handTurn(sB, norm(add(mul(UP, -.6), mul(f, -.75))), outB); Q = qbasis(f, UP, cross(f, UP)); gAt = add(gA.g, [-.03, 0, 0]); gBt = add(gB.g, [.05, 0, 0]); }
    else { qa = handTurn(sA, norm(add(mul(f, .9), mul(UP, .1))), norm(add(mul(UP, -.6), mul(outA, .8)))); qb = handTurn(sB, norm(add(mul(f, -.9), mul(UP, -.2))), norm(add(mul(UP, .8), mul(outB, .4)))); const zz = norm(add(mul(outA, .35), mul(f, .95))); Q = qbasis(norm(cross(UP, zz)), UP, zz); gAt = [0, 0, -sz[2] * .3]; gBt = [0, 0, sz[2] * .22]; }
    const offA = gA.off || [0, 0, 0], offB = gB.off || [0, 0, 0], LA = add(lA, offA), LB = drop ? lB : add(lB, offB), heavy = gA.hangs ? t.kg : 0;
    const goalA = i => ({ p: add(add(M1(i), mul(UP, up)), qrot(Q, gAt)), q: qa }), goalB = i => { const d = i < take ? smooth((take - i) / 18) : 0; return { p: add(add(M1(i), drop ? mul(UP, -.012) : qrot(Q, gBt)), add(mul(f, .05 * d), drop ? mul(UP, -.03 * d) : add(mul(outB, .02 * d), mul(UP, heavy ? dip(heavy, i - off + 2) : 0)))), q: qb }; };
    touchA.push({ side: sA, t0: on, t1: off, a: setA, b: homeA, l: LA, goal: goalA, sq: .35, ease: 30 }); touchB.push({ side: sB, t0: take, t1: off + 5, a: setB, b: homeB, l: LB, goal: goalB, sq: .35, early: true, ease: 28 });
    if (!gB.hangs && keeps) { const k = touchB[0]; k.t1 = T - 1; k.b = T + 30; k.goal = glide([{ goal: goalB }, { t: off + 4, goal: holdFront(tb, B, sB, gB), over: 46 }]); }
    ma = form(ta, lib.prior, touchA, { looks: looksA, S: S(sitA) }); mb = form(tb, lib.prior, touchB, { looks: looksB, S: S(sitB) });
    const hang = (m, side, base, w0) => gA.hangs ? (i, q, hq) => { const z = qrot(hq, [0, 0, 1]); return qslerp(qmul(yawq(Math.atan2(z[0], z[2])), qbasis([0, 0, 1], UP, [-1, 0, 0])), base, w0(i)); } : gA.upright ? (i, q, hq) => { const z = qrot(hq, [0, 0, 1]), v = norm(add(UP, mul(z, .3))), x = norm(cross(v, qrot(q, [0, 0, 1]))); return qslerp(qbasis(x, v, cross(x, v)), base, w0(i)); } : null;
    const nudge = i => { const u = i - take; return u > 0 && u < 24 ? .035 * Math.sin(u / 24 * Math.PI * 2) * (1 - u / 24) : 0; }; const inBoth = i => { const p = handAt(ma, i, sA, LA), q = qmul(jq(ma, i, HAND[sA]), qmul(qinv(jq(ma, take, HAND[sA])), Q)); const q2 = qmul(q, [0, 0, Math.sin(nudge(i) / 2), Math.cos(nudge(i) / 2)]); return { p: sub(p, qrot(q2, gAt)), q: q2 }; };
    const relA = qmul(qinv(jq(ma, take, HAND[sA])), Q); path = drop ? thingPath(T, [{ t: 0, kind: 'hand', m: ma, side: sA, l: LA, g: gAt, rel: relA }, { t: off, kind: 'hand', m: mb, side: sB, l: LB, g: gBt, turn: null, over: 7 }]) : thingPath(T, [{ t: 0, kind: 'hand', m: ma, side: sA, l: LA, g: gAt, rel: relA, turn: hang(ma, sA, Q, i => smooth((i - on + 26) / 24)) }, { t: take, kind: 'path', f: inBoth }, { t: off, kind: 'hand', m: mb, side: sB, l: LB, g: gBt, turn: hang(mb, sB, Q, i => 1 - smooth((i - off) / 24)) }]);
    fA[sA].push({ t: -1, shape: gA.shape, over: .1 }, { t: off / 60 - .05, shape: gA.open, over: .24 }, { t: off / 60 + .3, shape: 'rest', over: .6 }); fB[sB].push(drop ? { t: setB / 60 + .1, shape: 'flat', over: .4 } : { t: setB / 60 + .12, shape: gB.open, over: .4 }, { t: (drop ? off + 5 : take) / 60 - .1, shape: drop ? 'fistgrip' : gB.shape, over: drop ? .35 : .28 });
  }
  const things = [{ kind: 'thing', ...t, path }]; if (sitA) things.push(seatFor(ta, A)); if (sitB) things.push(seatFor(tb, B));
  return { T, bodies: [finish(lib, A, ma, looksA, fA[0], fA[1], r.seed), finish(lib, B, mb, looksB, fB[0], fB[1], r.seed + 3)], things, marks: { on: take, off }, solved: [ma, mb], people: [A, B], touches: [touchA, touchB], tracks: [ta, tb], real };
};

// How things are held, laid down and carried.
import { J, NP } from './skel.js';
import { qmul, qinv, qrot, qbasis, yawq, norm, cross, add, sub, mul, mad, mix, smooth, minjerk, clamp, qslerp, wrap } from './math.js';
import { fwd, left, root, headAt, handAt, jq, HAND, gauss, at, jp } from './make.js';
import { handPoint, handTurn } from './room.js';
const UP = [0, 1, 0];
// one hand and a thing: name of the hand's point, the thing's own point there, finger shape, and how the thing sits in the hand (left hand; right one mirrored)
export function single(t, side) { const s = t.size, sg = side ? -1 : 1; const col = (x, y, z) => qbasis(x, y, z);
  if (t.grip === 'paper') { const X = norm([sg * .9, -.35, 0]), n0 = [0, .55, .83], Z = norm(cross(X, n0)), Y = cross(Z, X); return { point: 'paper', g: [-(s[0] / 2 - Math.min(.022, s[0] * .2)), 0, 0], q: col(X, Y, Z), shape: s[1] > .02 ? 'book' : 'paper', open: 'pinchopen' }; }
  if (t.grip === 'pinch') { const X = norm([sg * .55, -.8, .1]), Z = norm(cross(X, [0, .4, .9])), Y = cross(Z, X); return { point: 'pinch', g: [-(s[0] / 2 - .012), 0, 0], q: col(X, Y, Z), shape: 'pinch', open: 'pinchopen' }; }
  if (t.grip === 'round') { const Y = [0, 0, 1], X = [sg, 0, 0], Z = cross(X, Y); return { point: 'grip', g: [0, 0, 0], q: col(X, Y, Z), shape: 'cup', open: 'cupopen', off: [0, -(s[0] / 2 - .028), 0], upright: 1 }; }
  if (t.grip === 'bar') { const Z = [0, 0, 1], X = [sg, 0, 0], Y = cross(Z, X); return { point: 'grip', g: [0, 0, -s[2] * (t.name === 'phone' ? 0 : .28)], q: col(X, Y, Z), shape: 'grip', open: 'cupopen' }; }
  if (t.grip === 'handle') { const Y = [-sg, 0, 0], X = [0, 0, 1], Z = cross(X, Y); return { point: 'grip', g: [0, s[1] / 2 + .036, 0], q: col(X, Y, Z), shape: 'fistgrip', open: 'hookopen', hangs: 1 }; }
  // big things in one hand: from above
  const Y = [0, 1, 0], X = [sg, 0, 0], Z = cross(X, Y); return { point: 'palm', g: [0, s[1] / 2, 0], q: col(X, Y, Z), shape: 'arm', open: 'open' }; }
// the turn of the hand that suits a thing lying or standing at rest, for a person who looks along f with the left at l
export function restTurn(t, side, f, l, h) { const sg = side ? -1 : 1, out = mul(l, sg), low = h < .6; // out: away from the middle of the body
  if (t.grip === 'paper') return { hand: handTurn(side, norm(add(add(mul(f, low ? .5 : .82), mul(UP, low ? -.9 : -.55)), mul(out, -.12))), norm(add(add(mul(f, low ? .85 : .5), mul(UP, .8)), mul(out, .25)))), thing: qbasis(f, UP, cross(f, UP)) };
  if (t.grip === 'pinch') return { hand: handTurn(side, norm(add(mul(f, .55), mul(UP, -.85))), norm(add(add(mul(f, .8), mul(UP, .55)), mul(out, .25)))), thing: qbasis(f, UP, cross(f, UP)) };
  if (t.grip === 'round') return { hand: handTurn(side, norm(add(add(mul(f, .95), mul(out, -.2)), mul(UP, -.12))), norm(add(out, mul(UP, .25)))), thing: qbasis(cross(UP, f), UP, f) };
  if (t.grip === 'bar') return { hand: handTurn(side, norm(add(mul(f, .8), mul(UP, -.6))), norm(add(mul(f, .55), mul(UP, .85)))), thing: qbasis(cross(UP, mul(l, -sg)), UP, mul(l, -sg)) };
  if (t.grip === 'handle') return { hand: handTurn(side, norm(add(mul(UP, -1), mul(f, .22))), out), thing: qbasis(f, UP, cross(f, UP)) };
  return { hand: handTurn(side, norm(add(mul(f, .8), mul(UP, -.5))), UP), thing: qbasis(cross(UP, f), UP, f) }; }
// two hands at a box whose x runs to the person's left: contact points and turns in the box's own axes
export function pair(t, k = 1) { const s = t.size, wide = s[0] / 2, tray = s[1] < .06; return [0, 1].map(side => { const sg = side ? -1 : 1; const g = tray ? [sg * (wide - .02), -s[1] / 2, -.02] : [sg * wide, clamp(-.18 * s[1], -.07, 0), -Math.min(.06, s[2] * .12)]; const fing = tray ? norm([-sg * .35, .0, 1]) : norm([-sg * .12, -.32, 1]), back = tray ? norm([sg * .15, -1, 0]) : norm([sg, -.18, .1]); return { g, q: handTurn(side, fing, back), l: tray ? handPoint('palm', side, k) : handPoint('palm', side, k) }; }); }
// a carried box goes with the hips, a little later and calmer than they
export function carryPath(tr, P, t, T = tr.T) { const A = new Float64Array(T * 5); let y0 = headAt(tr, 0); for (let i = 0; i < T; i++) { const p = jp(tr, i, J.Hips), y = headAt(tr, i); y0 += wrap(y - y0); A.set([p[0], p[1], p[2], y0, 0], 5 * i); } const S = gauss(A, T, 5, 5); const d = t.size[2] / 2, h = t.size[1]; return i => { i = clamp(Math.round(i), 0, T - 1) * 5; const f = fwd(S[i + 3]); return { p: [S[i] + f[0] * (.165 * P.k * P.girth + d), S[i + 1] + (h > .2 ? .06 : .1) * P.k, S[i + 2] + f[2] * (.165 * P.k * P.girth + d)], q: yawq(S[i + 3]) }; }; }

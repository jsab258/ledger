// Fingers and eyes, which no recording has. 16 numbers per hand: four fingers (knuckle bend, middle bend, spread), thumb (across, three bends).
import { clamp, smooth, minjerk, rng, qrot, qinv, norm, sub, lerp } from './math.js';
import { J } from './skel.js';
const F = (i, m, r, l, th) => Float32Array.from([...i, ...m, ...r, ...l, ...th]);
export const SHAPE = {
  rest: F([.38, .55, .03], [.46, .64, 0], [.52, .7, -.02], [.55, .7, -.07], [.35, .12, .22, .25]),
  open: F([.12, .16, .1], [.14, .18, .01], [.18, .2, -.07], [.2, .24, -.16], [.25, -.12, .05, .05]),
  flat: F([.04, .08, .06], [.04, .08, 0], [.05, .1, -.05], [.08, .12, -.12], [.1, -.1, .05, .1]),
  pinch: F([.72, .62, .0], [.78, .72, 0], [.86, .86, -.02], [.9, .92, -.05], [.95, .18, .28, .3]),
  paper: F([.78, .42, .0], [.8, .5, 0], [.86, .6, -.02], [.92, .7, -.05], [.92, .3, .3, .2]),
  grip: F([.85, 1.05, .02], [.9, 1.1, 0], [.95, 1.1, -.02], [.98, 1.1, -.05], [.95, .25, .45, .5]),
  arm: F([.62, .72, .06], [.66, .76, 0], [.7, .78, -.05], [.72, .8, -.1], [.75, .05, .3, .35]),
  hook: F([.35, 1.35, .0], [.4, 1.4, 0], [.42, 1.4, -.02], [.45, 1.35, -.04], [.7, .2, .5, .5]),
  fist: F([1.35, 1.6, .0], [1.4, 1.65, 0], [1.42, 1.65, -.02], [1.45, 1.6, -.04], [1.15, .35, .7, .6]),
  point: F([.08, .1, .0], [1.2, 1.5, 0], [1.3, 1.55, -.02], [1.35, 1.5, -.04], [1.05, .3, .6, .5]),
  cup: F([.35, .4, .03], [.38, .45, 0], [.42, .48, -.03], [.45, .5, -.07], [.55, .0, .2, .2]),
  book: F([.62, .3, .02], [.64, .34, 0], [.68, .42, -.02], [.74, .5, -.05], [.8, .1, .2, .15]),
  pinchopen: F([.45, .3, .03], [.52, .4, 0], [.62, .55, -.03], [.7, .65, -.06], [.75, -.1, .1, .1]),
  cupopen: F([.3, .3, .06], [.32, .34, 0], [.36, .38, -.05], [.4, .42, -.1], [.55, -.2, .05, .1]),
  hookopen: F([.35, .7, .03], [.38, .75, 0], [.42, .78, -.03], [.45, .78, -.06], [.5, 0, .15, .2]),
  fistgrip: F([1.1, 1.35, 0], [1.15, 1.4, 0], [1.18, 1.4, -.02], [1.2, 1.35, -.04], [1.05, .3, .55, .5]),
  lay: F([.15, .24, .05], [.17, .27, 0], [.21, .31, -.04], [.27, .36, -.1], [.24, -.04, .1, .15]),
  box: F([.1, .25, .08], [.1, .28, 0], [.12, .3, -.06], [.15, .32, -.13], [.3, -.05, .1, .1]) };
// list per hand: [{ t (s), shape, over (s) }] the hand is on its way to 'shape' from t on and there after 'over'
// A hand does not spread itself long before it touches: the fingers open out of their rest within the last .4 s, as far as the thing needs; once they have let go they only loosen and fall back
const half = (a, b, f) => { const A = SHAPE[a] || a, B = SHAPE[b] || b; return A.map((x, i) => lerp(x, B[i], f)); }, isOpen = x => typeof x === 'string' && /open$/.test(x);
function calmHand(list, r) { const L = [...list].sort((a, b) => a.t - b.t); return L.map((e, i) => { if (!isOpen(e.shape)) return i && e.shape === 'rest' && isOpen(L[i - 1].shape) ? { ...e, t: Math.max(L[i - 1].t + .1, e.t - .12), over: e.over * (1.2 + .5 * r()) } : e; const n = L[i + 1], w = e.shape === 'open' ? .62 : .88; if (!n || n.shape === 'rest') return { ...e, shape: half(i ? half('rest', L[i - 1].shape, .4) : 'rest', e.shape, w * .6) }; const t = Math.max(e.t, n.t - .4 - .12 * r()); return { ...e, t, shape: half('rest', e.shape, w), over: Math.max(.12, Math.min(e.over, n.t - t)) }; }); }
export function fingers(T, L, R, seed = 1) { const out = new Float32Array(T * 32), r = rng(seed); [L, R].forEach((list, h) => { list = calmHand(list, r); const own = Float32Array.from({ length: 16 }, (_, i) => (i < 12 && i % 3 === 2 ? .02 : .07) * (r() * 2 - 1)) /* no two hands lie alike */; const cur = Float32Array.from(SHAPE.rest), ph = Array.from({ length: 5 }, () => [r() * 6, .5 + r() * .5, r() * 6]); const st = [{ t: -1, shape: 'rest', over: .01 }, ...list].sort((a, b) => a.t - b.t); let from = Float32Array.from(SHAPE.rest), k = 0;
  for (let t = 0; t < T; t++) { const s = t / 60; while (k + 1 < st.length && st[k + 1].t <= s) { k++; from = Float32Array.from(cur); } const g = st[k], w = typeof g.shape === 'string' ? SHAPE[g.shape] : g.shape, held = /grip|pinch|hook|fist|point|paper|cup$|book/.test(g.shape), still = g.shape === 'rest' ? 1 : held ? .15 : .5, mine = held ? .35 : 1; for (let i = 0; i < 16; i++) { const fi = i < 12 ? i / 3 | 0 : 4, u = minjerk((s - g.t - (g.shape === 'rest' ? 0 : fi * .012)) / g.over); cur[i] = lerp(from[i], w[i], u); const n = i % 3 === 2 && i < 12 ? 0 : .035 * still * Math.sin(ph[fi][0] + s * ph[fi][1]) + .02 * still * Math.sin(ph[fi][2] + s * 1.7 * ph[fi][1]); out[t * 32 + h * 16 + i] = cur[i] + n + own[i] * mine; } } }); return out; }
// where the eyes look: at(t) -> point; they jump, the head follows slowly. P Q: joints per frame. Returns 2 per frame (turn, down)
export function eyes(T, Pq, at, seed = 2) { const out = new Float32Array(T * 2), r = rng(seed); let cur = [0, 0], goal = [0, 0], next = 0, jit = [0, 0]; for (let t = 0; t < T; t++) { const g = at ? at(t) : null, { P, Q } = Pq(t), h = J.Head, q = [Q[4 * h], Q[4 * h + 1], Q[4 * h + 2], Q[4 * h + 3]]; if (t >= next) { next = t + 20 + Math.floor(r() * 70); jit = [(r() - .5) * .08, (r() - .5) * .05]; } let w = jit; if (g) { const e = [P[3 * h], P[3 * h + 1], P[3 * h + 2]], up = qrot(q, [0, .155, .09]), v = qrot(qinv(q), norm(sub(g, [e[0] + up[0], e[1] + up[1], e[2] + up[2]]))); w = [clamp(Math.atan2(v[0], v[2]), -.6, .6) + jit[0] * .4, clamp(-Math.asin(clamp(v[1], -1, 1)), -.4, .55) + jit[1] * .4]; } const d = Math.hypot(w[0] - goal[0], w[1] - goal[1]); if (d > .07) goal = w; for (let i = 0; i < 2; i++) { cur[i] += (goal[i] + .0 - cur[i]) * .5; out[2 * t + i] = cur[i]; } } return out; }
// where the joints and tips of the fingers are, in the axes of the hand (left; the right one is the mirror in x). dims: { fingers, thumb } of data/body.json
import { qmul, qaxis, cross } from './math.js';
export function fingerPoints(dims, Fv, side, scale = 1) { const sg = side ? -1 : 1, res = []; for (let i = 0; i < 5; i++) { const th = i === 4, f = th ? dims.thumb : dims.fingers[i], dir = th ? f.d : [1, 0, 0]; let p = [sg * f.k[0], f.k[1], f.k[2]], q = [0, 0, 0, 1]; const pts = [p]; for (let s = 0; s < 3; s++) { let r; if (!th) { const fl = s === 0 ? Fv[3 * i] : s === 1 ? Fv[3 * i + 1] : Fv[3 * i + 1] * .62, sp = s === 0 ? Fv[3 * i + 2] : 0; r = qmul(qaxis([0, 1, 0], -sg * sp), qaxis([0, 0, 1], -sg * fl)); } else { const ax = Fv[12], t = [sg * dir[0], dir[1], dir[2]], nail = [sg * .35, .55, .76], axis = cross(t, nail); r = s === 0 ? qmul(qaxis([1, 0, 0], ax), qaxis(axis, -Fv[13])) : qaxis(axis, -(s === 1 ? Fv[14] : Fv[15])); } q = qmul(q, r); const v = qrot(q, [sg * dir[0] * f.l[s], dir[1] * f.l[s], dir[2] * f.l[s]]); p = [p[0] + v[0], p[1] + v[1], p[2] + v[2]]; pts.push(p); } res.push(pts.map(a => a.map(x => x * scale))); } return res; }

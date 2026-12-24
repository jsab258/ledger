// "Where has he to come by?" Any constable who knows his patch asks himself that, and it is the best thing the police have: they cannot drive faster, but they know the streets.
// From where he was last seen and which way he went (or from the places where he may be by now) this file follows every way he can take, corner by corner, as far as he can get in half a minute,
// and says at which mouth of a street a car would stand best: likely that he comes by, near enough to be there before him, and narrow enough to be worth something.
// In here stand only the streets, what was seen or told, and where the pandas themselves are. No chance: the same question gets the same answer.
import { hyp } from './small.js';
const { max, min, exp, abs } = Math;

/** how likely somebody who flees takes each way on from the end of e: the share of each exit. The same guess as in guess.js */
export function shares(net, e, dir) {
  const X = net.exits(e, dir); if (!X.length) return X; const E = net.edges[e], c = net.at(E, dir > 0 ? E.len : 0, {}); let sum = 0;
  const L = X.map(o => { const b = net.edges[o.e], a = net.at(b, o.dir > 0 ? 0 : b.len, {}), straight = (a.hx * o.dir) * (c.hx * dir) + (a.hz * o.dir) * (c.hz * dir), w = (b.yard ? .16 : b.dead && !net.end(o.e, o.dir).end ? .25 : 1) * (b.narrow ? .75 : 1) * (straight > .7 ? .9 : straight < -.3 ? .3 : 1.1); sum += w; return { e: o.e, dir: o.dir, w }; }); for (const q of L) q.w /= sum; return L;
}
/** every stretch of street he may drive through in the next `secs`: [{ e, dir, s, t, v, p }] = from s on along e in direction dir, at t seconds from now, with what likelihood. roots: [{ e, s, dir, v, p }] */
export function ways(net, roots, { secs = 38, least = .025 } = {}) {
  const out = [], Q = roots.map(r => ({ ...r, t: 0, been: [] })); let guard = 0; while (Q.length && guard++ < 500) {
    const q = Q.pop(), E = net.edges[q.e]; out.push({ e: q.e, dir: q.dir, s: q.s, t: q.t, v: q.v, p: q.p, again: q.been.includes(q.e) }); const t = q.t + (q.dir > 0 ? E.len - q.s : q.s) / (E.yard ? min(q.v, 5) : q.v) + .6; if (t > secs) continue; const n = net.end(q.e, q.dir); if (n.end) continue;
    const L = shares(net, q.e, q.dir); if (!L.length) { if (!E.yard && q.p * .6 > least) Q.push({ e: q.e, dir: -q.dir, s: q.dir > 0 ? E.len : 0, t: t + 6, v: q.v, p: q.p * .6, been: [...q.been, q.e] }); continue; }
    for (const o of L) if (q.p * o.w > least) Q.push({ e: o.e, dir: o.dir, s: o.dir > 0 ? 0 : net.edges[o.e].len, t, v: q.v, p: q.p * o.w, been: [...q.been, q.e] });
  } return out;
}
/** the mouths of streets where a car can stand: a little way in from every corner. Made once for a net */
export function posts(net) {
  if (net.posts) return net.posts; const L = []; for (const e of net.edges) { if (e.yard || e.len < 16) continue; for (const d of [1, -1]) { const n = net.nodes[d > 0 ? e.a : e.b]; if (n.dead && !n.end) continue; const at = min(n.end ? 16 : 13, e.len * .45), s = d > 0 ? at : e.len - at, o = net.at(e, s, {}); L.push({ i: L.length, e: e.i, s, d, node: n.i, x: o.x, z: o.z, hx: o.hx, hz: o.hz, w: e.w, narrow: e.narrow, out: !!n.end }); } } return net.posts = L;
}
/** how long (s) a car at { e, s, dir } needs to every corner, turning round included */
export function reach(net, at, { speed = 11.5, turn = 10 } = {}) {
  const N = net.nodes.length, T = new Array(N).fill(1e9), done = new Array(N).fill(false), E = net.edges[at.e]; if (E.narrow && !E.dead) turn += 30; const a = at.s / speed, b = (E.len - at.s) / speed; T[E.a] = a + (at.dir > 0 ? turn : 0); T[E.b] = b + (at.dir < 0 ? turn : 0);
  for (;;) { let n = -1; for (let i = 0; i < N; i++) if (!done[i] && T[i] < 1e9 && (n < 0 || T[i] < T[n])) n = i; if (n < 0) break; done[n] = true; for (const o of net.nodes[n].out) { const e = net.edges[o.e]; if (e.yard) continue; const m = net.end(o.e, o.dir).i, t = T[n] + e.len / speed * (e.narrow ? 1.5 : 1) + 1.4; if (t < T[m]) T[m] = t; } } return T;
}
/** how long to a post */
export function toPost(net, at, T, q, { speed = 11.5, turn = 10 } = {}) { const e = net.edges[q.e]; let t = min(T[e.a] + q.s / speed, T[e.b] + (e.len - q.s) / speed); if (at.e === q.e) { const d = q.s - at.s; if (abs(d) < 9) return 0; t = min(t, abs(d) / speed + (d * at.dir < 0 ? turn : 0)); } return t; }
/**
 * What each post is worth to a car at `at`. W: ways(). spare: seconds he wants to be there before him. worth(q): 0..1, how good the place is. taken: posts other cars stand at already or are on the way to: whoever comes by there is theirs.
 * Gives { q, v, p, mine, his } of the best, and in `late` the one where he comes least too late.
 */
export function choose(net, W, at, { spare = 2, worth = () => 1, taken = [], old = null, fade = 26, speed = 11.5, keep = 1.35 } = {}) {
  const T = reach(net, at, { speed }); let best = null, late = null; const mineOf = q => old && old.i === q.i && old.there ? 0 : toPost(net, at, T, q, { speed });
  const cut = taken.map(q => ({ e: q.e, s: q.s })); for (const q of posts(net)) { if (cut.some(c => c.e === q.e && abs(c.s - q.s) < 30 || hyp(q.x - (c.x ?? 1e9), q.z - (c.z ?? 1e9)) < 25)) continue;
    const mine = mineOf(q); let v = 0, p = 0, his = 0, all = 0, soon = 1e9; for (const w of W) { if (w.e !== q.e || (q.s - w.s) * w.dir <= 0 || w.again) continue; if (cut.some(c => c.e === w.e && (c.s - w.s) * w.dir > 0 && (q.s - c.s) * w.dir > 0)) continue; const t = w.t + abs(q.s - w.s) / w.v; all += w.p; soon = min(soon, t); if (t < mine + spare) continue; p += w.p; his += w.p * t; v += w.p * exp(-t / fade); }
    { const by = mine - soon, k = all / (1 + max(0, by + 2) / 6); if (all > .08 && (!late || k > late.k)) late = { q, by, p: all, k }; } if (p <= 0) continue; v *= worth(q); if (old && old.i === q.i) v *= keep; if (!best || v > best.v) best = { q, v, p: min(1, p), mine, his: his / p }; }
  return { best, late };
}

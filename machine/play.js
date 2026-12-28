// Plays a finished movement. It can be broken off at any moment and goes on into standing, sitting or walking without a jerk.
import { NP, NJ, J } from './skel.js';
import { clamp, smooth, qmul, qinv, qlog, qexp, rng } from './math.js';
import { piece, chain, unlike, mixPose } from './track.js';
import { calm, F60, trim, unlikeM } from './make.js';
import { form } from './form.js';
import { plants, legLength } from './body.js';
import { WALKIN, WALK } from './book.js';
// one body at time s (seconds): its pose, straight into out (hips place, 23 turns). Between two pictures it is mixed, so any picture rate will do
export function poseAt(body, T, s, out) { const u = clamp(s * 60, 0, T - 1.0001), i = Math.floor(u); mixPose(body.pose, i * NP, body.pose, (i + 1) * NP, u - i, out, 0); return out; }
// how a person goes on who stops doing what he does at picture t: into 'stand', 'sit' or 'walk'. -> { off, T, pose, join }: picture `join` is picture t of the old movement, what comes after is new
export function breakOff(lib, m, who, t, { into = null, seconds = 2.4, seed = 1, keep = 40 } = {}) {
  const old = m.solved[who], off = old.off, rnd = rng(seed), a = Math.max(0, t - keep), T0 = t - a + 1, low = seatedAt(old, t); into = into || (low ? 'sit' : 'stand');
  const raw = { off, T: T0, pose: Float64Array.from(old.pose.subarray(a * NP, (t + 1) * NP)), plants: standing(m, who, a, t), steps: [[], []] };
  const list = []; if (into === 'walk') { let best = null; for (const w of WALKIN) for (const mir of [false, true]) { const c = lib.C.get(w.src); for (let u = F60(w.from); u <= F60(w.a); u += 3) { const d = unlikeM(old.pose, t, c.pose, u, mir) * (1 + .3 * rnd()); if (!best || d < best.d) best = { d, p: { src: w.src, from: u / 60, to: Math.min(c.T / 60, u / 60 + seconds), mirror: mir } }; } } list.push(best); } else { const c = calm(lib, off, old.pose, t, F60(seconds), into === 'sit', false, rnd), s = lib.C.get(c.src); list.push({ d: unlikeM(old.pose, t, s.pose, F60(c.from), c.mirror), p: into === 'sit' ? { ...c, seat: 1 } : c }); }
  const blend = clamp(.5 + .17 * Math.sqrt(list[0].d), .5, 1.15), tr = chain([raw, piece(lib.C, off, list[0].p)], 0, [blend]), f = form(tr, lib.prior, [], { S: into === 'sit' ? lib.prior.S : null }), pose = f.pose;
  // the seam itself: exactly where the old movement was, with its speed; the hair's breadth of difference runs out
  const d0 = [], n = 24; for (let k = 0; k < 3; k++) d0.push(old.pose[t * NP + k] - pose[(T0 - 1) * NP + k]); const dq = []; for (let j = 0; j < NJ; j++) { const o = 3 + 4 * j, g = (P, i) => [P[i], P[i + 1], P[i + 2], P[i + 3]]; dq.push(qlog(qmul(qinv(g(pose, (T0 - 1) * NP + o)), g(old.pose, t * NP + o)))); }
  for (let i = 0; i < f.T; i++) { if (i < T0) { pose.set(old.pose.subarray((a + i) * NP, (a + i + 1) * NP), i * NP); continue; } const w = 1 - smooth((i - T0 + 1) / n); if (w <= 0) break; for (let k = 0; k < 3; k++) pose[i * NP + k] += d0[k] * w; for (let j = 0; j < NJ; j++) { const o = i * NP + 3 + 4 * j, q = qmul([pose[o], pose[o + 1], pose[o + 2], pose[o + 3]], qexp(dq[j].map(x => x * w))); for (let k = 0; k < 4; k++) pose[o + k] = q[k]; } }
  return { off, T: f.T, pose, join: T0 - 1, into, blend, plants: tr.plants }; }
const seatedAt = (s, t) => { const h = s.pose[t * NP + 1] / legLength(s.off), foot = J.LeftFoot; return h < .82 && h > .35 && sitsStill(s, t); };
const sitsStill = (s, t) => { let mx = 0; for (let d = -20; d <= 20; d++) { const u = clamp(t + d, 0, s.T - 1); mx = Math.max(mx, Math.hypot(s.pose[u * NP] - s.pose[t * NP], s.pose[u * NP + 1] - s.pose[t * NP + 1], s.pose[u * NP + 2] - s.pose[t * NP + 2])); } return mx < .05; };
const standing = (m, who, a, t) => (m._pl ||= m.solved.map(s => plants({ T: s.T, off: s.off, pose: s.pose })))[who].map(L => L.filter(q => q.b >= a && q.a <= t).map(q => ({ ...q, a: Math.max(0, q.a - a), b: Math.min(t, q.b) - a })));

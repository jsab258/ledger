// The machine at work beside the page: opens the recordings, makes movements from rows, finds the nearest real recording, breaks a movement off.
import { openClips } from '../machine/clips.js';
import { make, warm } from '../machine/rows.js';
import { breakOff } from '../machine/play.js';
import { nearestReal } from '../machine/like.js';
import { opened } from '../machine/lib.js';
import { NP, J, fk } from '../machine/skel.js';
import { qinv, qmul, qrot } from '../machine/math.js';
let lib = null, last = null;
const here = p => new URL('../' + p, import.meta.url), json = async p => { const r = await fetch(here(p)); if (!r.ok) throw new Error(p + ' did not load (' + r.status + ')'); return r.json(); };
async function open(say) {
  const [index, prior, real, dims] = await Promise.all(['clips', 'prior', 'real', 'body'].map(f => json(`data/${f}.json`)));
  const total = Math.max(...index.clips.map(c => c.at + c.T * (12 + 23 * 8))), all = new Uint8Array(total), size = index.parts ? index.parts.reduce((s, p) => s + p.bytes, 0) : total; let n = 0;
  const read = async (p, put) => { const r = await fetch(here(p)); if (!r.ok) throw new Error('The recordings did not load (' + r.status + ')'); const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) return; put(value); n += value.length; say({ type: 'load', part: Math.min(1, n / size), mb: n / 1e6 }); } };
  if (index.parts) await Promise.all(index.parts.map(async p => { const L = [], dec = new TextDecoder(); await read(p.f, v => L.push(dec.decode(v, { stream: true }))); for (const [at, s] of JSON.parse(L.join('') + dec.decode())) { const b = atob(s); for (let i = 0; i < b.length; i++) all[at + i] = b.charCodeAt(i); } })); else { let at = 0; await read('data/clips.bin', v => { all.set(v.subarray(0, total - at), at); at += v.length; }); }
  lib = opened(openClips(index, all.buffer), prior, real, dims); say({ type: 'warm' }); await rest(); warm(lib); say({ type: 'ready', recordings: new Set(index.clips.map(c => c.id)).size });
  // the rest of the recordings is opened while nobody waits
  for (const c of lib.C.list) { await rest(12); lib.C.get(c.id + c.s); } }
const rest = (ms = 0) => new Promise(r => setTimeout(r, ms));
// what the picture needs, and nothing else
const bare = m => ({ T: m.T, bodies: m.bodies.map(({ off, girth, pose, fingers, eyes }) => ({ off, girth, pose, fingers, eyes })), things: (m.things || []).map(t => Object.fromEntries(Object.entries(t).filter(([, v]) => typeof v !== 'function'))), view: m.view, marks: { on: m.marks?.on ?? null, off: m.marks?.off ?? null } });
const told = m => { const g = m.gauge || {}; return { hand: g.hand, slide: g.slide, inside: g.inside?.d, things: Math.max(g.things?.d || 0, g.edge?.d || 0), over: g.over?.length || 0, pull: g.pull, tries: m.tries, fault: m.fault, from: [...new Set((m.tracks || []).flatMap(t => t.srcs || []))] }; };
export async function serve(q, say) { try {
  if (q.type === 'open') return await open(say);
  if (q.type === 'make') { const t0 = performance.now(), m = make(lib, q.row, { time: 1400 }); last = m; m.act = q.row.act; const W = told(m); W.from = W.from.map(id => ({ id, what: lib.C.has(id) ? lib.C.get(id).what : lib.C.has(id + 'a') ? lib.C.get(id + 'a').what : '' })); return say({ type: 'made', n: q.n, m: bare(m), told: { ...W, ms: performance.now() - t0 } }); }
  if (q.type === 'near' && last) { const r = nearestReal(lib, last, last.act); return say({ type: 'near', n: q.n, ...r }); }
  if (q.type === 'break' && last) return say({ type: 'broken', n: q.n, ...broken(last, q.t, q.into) });
} catch (e) { say({ type: 'no', n: q.n, text: e.message || String(e), of: q.type }); } }
// the movement up to picture t, and from there whatever each body does instead. A thing that is held goes along with its hand
function broken(m, t, into) { const B = m.bodies.map((b, who) => ({ b, r: breakOff(lib, m, who, t, { into: into === 'walk' && who === 0 ? 'walk' : null, seconds: into === 'walk' ? 3 : 2.2 }) })), T = Math.min(...B.map(({ r }) => t + r.T - r.join));
  const bodies = B.map(({ b, r }) => { const grow = (A, n) => { const o = new Float32Array(T * n), last = Math.min(t, A.length / n - 1); for (let i = 0; i < T; i++) o.set(A.subarray(Math.min(i, last) * n, Math.min(i, last) * n + n), i * n); return o; }, pose = grow(b.pose, NP); for (let i = t + 1; i < T; i++) pose.set(r.pose.subarray((r.join + i - t) * NP, (r.join + i - t + 1) * NP), i * NP); return { ...b, pose, fingers: b.fingers && grow(b.fingers, b.fingers.length / m.T), eyes: b.eyes && grow(b.eyes, b.eyes.length / m.T) }; });
  const at = (who, side, i) => { const b = bodies[who], P = new Float64Array(69), Q = new Float64Array(92), h = side ? J.RightHand : J.LeftHand; fk(b.off, b.pose, i * NP, P, Q); return { p: [P[3 * h], P[3 * h + 1], P[3 * h + 2]], q: [Q[4 * h], Q[4 * h + 1], Q[4 * h + 2], Q[4 * h + 3]] }; };
  const things = (m.things || []).map(g => { if (!g.path) return g; const n = g.path.length / 7, u = Math.min(t, n - 1) * 7, p = [g.path[u], g.path[u + 1], g.path[u + 2]], q = [g.path[u + 3], g.path[u + 4], g.path[u + 5], g.path[u + 6]], path = new Float32Array(T * 7); let best = null; bodies.forEach((_, who) => { for (const s of [0, 1]) { const h = at(who, s, t), d = Math.hypot(h.p[0] - p[0], h.p[1] - p[1], h.p[2] - p[2]) - .5 * Math.max(...(g.size || [.1])); if (d < .14 && (!best || d < best.d)) best = { who, s, d, h }; } });
    const held = (m.marks?.holds || []).some(h => t >= h.t0 && t <= h.t1) || !m.marks?.holds, i0 = best && qinv(best.h.q), l = best && qrot(i0, p.map((x, k) => x - best.h.p[k])), lq = best && qmul(i0, q); for (let i = 0; i < T; i++) { if (i <= t || !best || !held) { path.set(g.path.subarray(Math.min(i, t, n - 1) * 7, Math.min(i, t, n - 1) * 7 + 7), i * 7); continue; } const h = at(best.who, best.s, i), v = qrot(h.q, l), w = qmul(h.q, lq); path.set([h.p[0] + v[0], h.p[1] + v[1], h.p[2] + v[2], ...w], i * 7); } return { ...g, path }; });
  return { m: bare({ ...m, T, bodies, things }), t }; }
// in a worker of its own
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) { self.onmessage = e => serve(e.data, x => self.postMessage(x)); }

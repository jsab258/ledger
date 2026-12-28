// The real recording that is most like a finished movement. Compared are the bodies (every joint, the lean, the height of the hips) at five moments about the touch,
// and with two people how they stand to each other. People alone are looked for among people alone, pairs among pairs.
import { NP } from './skel.js';
import { unlike } from './track.js';
import { unlikeM } from './make.js';
import { headingAt } from './body.js';
import { wrap } from './math.js';
const AT = [-54, -27, 0, 27, 54];
// where b stands seen from a: ahead, aside, turned
function between(A, a, B, b) { const h = headingAt(A, a), dx = B[b * NP] - A[a * NP], dz = B[b * NP + 2] - A[a * NP + 2]; return [dx * Math.sin(h) + dz * Math.cos(h), dx * Math.cos(h) - dz * Math.sin(h), wrap(headingAt(B, b) - h)]; }
export function nearestReal(lib, m, step = 6) { const two = m.bodies.length > 1, P = m.bodies.map(b => b.pose), on = m.marks?.give && !m.marks.on ? m.marks.give : m.marks?.on ?? Math.floor(m.T / 2), ts = AT.map(d => Math.max(0, Math.min(m.T - 1, on + d))), rel = two && ts.map(t => between(P[0], t, P[1], t)); let best = null;
  const ids = [...new Set(lib.C.list.filter(c => two === !!c.s).map(c => c.id))];
  for (const id of ids) for (const swap of two ? [false, true] : [false]) { const R = two ? (swap ? ['b', 'a'] : ['a', 'b']).map(w => lib.C.get(id + w)) : [lib.C.get(id)], T = Math.min(...R.map(r => r.T));
    for (let u = Math.min(30, T >> 1); u < T - 20; u += step) for (const mir of [false, true]) { let s = 0; for (let k = 0; k < ts.length; k++) { const v = Math.max(0, Math.min(T - 1, u + AT[k])), w = k === 2 ? 2 : 1; for (let i = 0; i < P.length; i++) s += w * (mir ? unlikeM(P[i], ts[k], R[i].pose, v, true) : unlike(P[i], ts[k], R[i].pose, v)); if (two) { const q = between(R[0].pose, v, R[1].pose, v), sg = mir ? -1 : 1; s += w * (.8 * ((q[0] - rel[k][0]) ** 2 + (sg * q[1] - rel[k][1]) ** 2) + .5 * (1 - Math.cos(sg * q[2] - rel[k][2]))); } if (best && s > best.s) break; } if (!best || s < best.s) best = { s, id, u, mir, swap }; } }
  const { id, u, swap, mir } = best, R = two ? (swap ? ['b', 'a'] : ['a', 'b']).map(w => lib.C.get(id + w)) : [lib.C.get(id)], T = Math.min(...R.map(r => r.T)), a = Math.max(0, u - on), b = Math.min(T, a + m.T);
  return { m: { T: b - a, bodies: R.map(r => ({ off: r.off, girth: 1, pose: Float32Array.from(r.pose.subarray(a * NP, b * NP)) })), things: [], marks: { on: u - a, off: null } }, id, what: R[0].what, seconds: [a / 60, b / 60], mirrored: mir, far: best.s }; }

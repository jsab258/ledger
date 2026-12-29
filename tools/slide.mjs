// slide.mjs [person] : does a planted foot stay where it is? Heel, ball and toe of the sole, from the moment each touches until it leaves (walker's own state, no guessing).
// Also the least height of the foot in the air. JSON: move -> [slide cm: middle, 95 of 100 below, worst, least height cm in the air: lowest, middle]
import { makeBody, J } from '../src/body.js'; import { Walker, rot } from '../src/walker.js'; import { MOVES } from './moves.mjs'; import { PEOPLE } from '../src/people.js';
export function slides(who, seeds = [1, 2, 3, 4, 5, 6], names = ['slow', 'walk', 'brisk', 'jog', 'run', 'start', 'startRun', 'stop', 'stopRun', 'turnL', 'turnBack', 'spotL', 'spotBack', 'stand']) {
  const p = PEOPLE[who], b = makeBody(p ? p.body : { height: 1.8 }), t3 = [0, 0, 0], out = {};
  for (const name of names) {
    const low = [], slide = []; for (const seed of seeds) {
      const [sec, ...W] = MOVES[name], w = new Walker(b, p ? p.sheet : {}, { seed }), inp = { vx: 0, vz: 0 }; Object.assign(inp, W[0][1]); if (inp.vz || inp.vx) for (let i = 0; i < 300; i++) w.step(1 / 60, inp); const ref = [{}, {}], m = [9, 9];
      for (let i = 0; i < sec * 60; i++) { const t = i / 60; for (const [a, q] of W) if (t >= a) Object.assign(inp, q); w.step(1 / 60, inp);
        w.f.forEach((f, k) => { const jt = k ? J.footR : J.footL, P = w.P, Q = w.Q, pts = [[jt, -b.ankle, -b.heelBack], [jt + 1, -b.ballH, 0], [jt + 1, -b.ballH, b.toeLen]].map(([j, y, z]) => { rot(t3, Q.subarray(4 * j, 4 * j + 4), 0, y, z); return [P[3 * j] + t3[0], P[3 * j + 1] + t3[1], P[3 * j + 2] + t3[2]]; });
          if (!f.down) { if (f.sw > 0.2 && f.sw < 0.85) for (const q of pts) m[k] = Math.min(m[k], q[1]); ref[k] = {}; }
          else { if (m[k] < 9) { low.push(m[k] * 100); m[k] = 9; } pts.forEach((q, n) => { if (q[1] < 0.003) { const r = ref[k][n] || (ref[k][n] = { x: q[0], z: q[2] }); slide.push(Math.hypot(q[0] - r.x, q[2] - r.z) * 100); } else delete ref[k][n]; }); } }); } }
    low.sort((a, b) => a - b); slide.sort((a, b) => a - b); const q = (A, z) => A.length ? +A[Math.min(A.length - 1, Math.floor(z * A.length))].toFixed(2) : null; out[name] = [q(slide, 0.5), q(slide, 0.95), +slide.at(-1).toFixed(2), q(low, 0), q(low, 0.5)];
  } return out;
}
if (process.argv[1] === new URL(import.meta.url).pathname) console.log(JSON.stringify(slides(process.argv[2])));

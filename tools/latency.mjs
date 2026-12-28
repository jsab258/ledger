// latency.mjs : how soon the pad is obeyed, and what a person costs.
// Two twins with the same seed walk side by side; one gets a new wish. The time until they differ - somewhere in the body by more than 1 cm or 2 degrees - is the delay.
import { makeBody, NJ, J } from '../src/body.js'; import { Walker } from '../src/walker.js'; import { MOVES } from './moves.mjs';
const b = makeBody({ height: 1.8 }), dt = 1 / 60, out = {};
const CASES = { 'standing, walk off': [{}, { vz: 1.3 }], 'standing, turn round': [{ face: 0 }, { face: 2.5 }], 'walking, turn left': [{ vz: 1.3 }, { vx: 1.3, vz: 0 }], 'walking, turn back': [{ vz: 1.3 }, { vx: 0.01, vz: -1.3 }], 'walking, stop': [{ vz: 1.3 }, { vz: 0 }], 'walking, run': [{ vz: 1.3 }, { vz: 5.5 }], 'running, stop': [{ vz: 5.5 }, { vz: 0 }], 'running, turn': [{ vz: 5.5 }, { vx: 5.5, vz: 0 }] };
for (const [n, [a, c]] of Object.entries(CASES)) {
  const first = [], half = []; for (let s = 1; s <= 12; s++) {
    const A = new Walker(b, {}, { seed: s }), B = new Walker(b, {}, { seed: s }), ia = { vx: 0, vz: 0, ...a }, ib = { ...ia }, N = 240 + s * 7; for (let i = 0; i < N; i++) { A.step(dt, ia); B.step(dt, ib); }
    Object.assign(ib, c); let hit = null; for (let i = 0; i < 90 && hit == null; i++) { A.step(dt, ia); B.step(dt, ib); for (let j = 0; j < NJ; j++) { const d = Math.hypot(A.P[3 * j] - B.P[3 * j], A.P[3 * j + 1] - B.P[3 * j + 1], A.P[3 * j + 2] - B.P[3 * j + 2]); let q = 0; for (let k = 0; k < 4; k++) q += A.Q[4 * j + k] * B.Q[4 * j + k]; const g = 2 * Math.acos(Math.min(1, Math.abs(q))) * 57.3; if (d > 0.01 || g > 2) { hit = (i + 1) * dt; first.push([hit, Object.keys(J)[j]]); break; } } }
  }
  out[n] = { ms: Math.round(first.reduce((x, y) => x + y[0], 0) / first.length * 1000), worst: Math.round(Math.max(...first.map(x => x[0])) * 1000), first: first[0][1] };
}
const cost = {}; for (const [n, i] of [['standing', {}], ['walking', { vz: 1.5 }], ['turning', { vz: 1.2, turn: 1 }], ['running', { vz: 5.5 }]]) { const w = new Walker(b, {}, { seed: 5 }), q = { vx: 0, vz: 0, ...i }; for (let k = 0; k < 3000; k++) w.step(dt, q); const t = process.hrtime.bigint(), N = 20000; for (let k = 0; k < N; k++) { if (i.turn) { q.vx = 1.2 * Math.sin(k / 90); q.vz = 1.2 * Math.cos(k / 90); } w.step(dt, q); } cost[n] = +(Number(process.hrtime.bigint() - t) / 1e6 / N).toFixed(4); }
console.log(JSON.stringify({ delay: out, cost }));

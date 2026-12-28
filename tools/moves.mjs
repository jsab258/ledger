// moves.mjs out.bin name [seed] [sheet json] : the code does one thing a person does; frames for the ruler. As a module: MOVES, act(name)
import fs from 'fs'; import { makeBody, NJ } from '../src/body.js'; import { Walker } from '../src/walker.js';
const Q = Math.PI / 2;
/** each: seconds, [t, wish] ... ; the wish holds until the next one */
export const MOVES = {
  start: [5, [0, { vx: 0, vz: 0 }], [2, { vz: 1.3 }]], startFast: [5, [0, {}], [2, { vz: 1.6 }]], startRun: [5, [0, {}], [2, { vz: 5.5 }]],
  stop: [6, [0, { vz: 1.3 }], [2.3, { vz: 0 }]], stopSlow: [6, [0, { vz: 0.9 }], [2.3, { vz: 0 }]], stopFast: [6, [0, { vz: 1.6 }], [2.3, { vz: 0 }]], stopRun: [6, [0, { vz: 3.4 }], [2.3, { vz: 0 }]], stopRunFast: [6, [0, { vz: 5.5 }], [2.3, { vz: 0 }]],
  turnL: [6, [0, { vz: 1.1 }], [2.3, { vx: 1.1, vz: 0 }]], turnR: [6, [0, { vz: 1.1 }], [2.3, { vx: -1.1, vz: 0 }]], turnBack: [6, [0, { vz: 1.1 }], [2.3, { vx: 0.01, vz: -1.1 }]],
  spotL: [6, [0, { face: 0 }], [2, { face: Q }]], spotR: [6, [0, { face: 0 }], [2, { face: -Q }]], spotBack: [6, [0, { face: 0 }], [2, { face: Math.PI - 0.01 }]], spotSmall: [6, [0, { face: 0 }], [2, { face: 0.6 }]],
  stand: [12, [0, {}]], walk: [8, [0, { vz: 1.3 }]], slow: [8, [0, { vz: 0.9 }]], brisk: [8, [0, { vz: 1.6 }]], run: [6, [0, { vz: 5.5 }]], jog: [6, [0, { vz: 3 }]], walkRun: [7, [0, { vz: 1.5 }], [2.3, { vz: 5 }], [4.8, { vz: 1.5 }]],
};
export function act(name, { seed = 3, sheet = {}, body, lead = 5, how, ground, look } = {}) {
  const [sec, ...W] = MOVES[name], w = new Walker(body || makeBody({ height: 1.8, ...(sheet.body || {}) }), sheet, { seed, how: how || (process.env.HOW ? JSON.parse(process.env.HOW) : undefined), ground }), inp = { vx: 0, vz: 0 }, F = [];
  Object.assign(inp, W[0][1]); if (inp.vz || inp.vx) for (let i = 0; i < lead * 60; i++) w.step(1 / 60, inp);
  for (let i = 0; i < sec * 60; i++) { const t = i / 60; for (const [a, q] of W) if (t >= a) Object.assign(inp, q); w.step(1 / 60, inp); const a = new Float32Array(NJ * 7); a.set(w.P); a.set(w.Q, NJ * 3); F.push(a); }
  return { F, w };
}
if (process.argv[1] === new URL(import.meta.url).pathname) { const [, , out, name, seed, sheet] = process.argv; const { F } = act(name, { seed: +(seed || 3), sheet: sheet ? JSON.parse(sheet) : {} }); fs.writeFileSync(out, Buffer.concat(F.map(f => Buffer.from(f.buffer)))); }

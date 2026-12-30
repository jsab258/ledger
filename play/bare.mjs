// bare.mjs - each of the five hearts alone, on plain boxes: a small fixed scene, written down as a run, to be filmed and looked at.
//   node play/bare.mjs states|calls|caught|hands|sound OUTDIR
import { Game, DT, NOHANDS } from '../yard/sim/game.js'; import { Log, even } from './log.mjs';
const goto = (g, x, z) => { const p = g.p, d = Math.hypot(x - p.x, z - p.z); return d < 0.15 ? [0, 0] : [(x - p.x) / d, (z - p.z) / d]; };
/** a little script: a list of [seconds, what the hands do (g, t) => {...}] */
export function play(opts, script, yaw = 0) { const g = new Game(opts), L = new Log(opts), says = []; let cam = yaw; for (const [T, f, c] of script) { const n = Math.round(T * 60); for (let i = 0; i < n; i++) { const h = even({ ...NOHANDS, ...f(g, i / 60, i) }); if (c != null) cam += ((typeof c === 'function' ? c(g) : c) - cam) * 0.08; L.add(h, cam, 0.25); for (const e of g.step(DT, h)) { if (e.type === 'say') says.push([g.t.toFixed(1), g.man.state, e.text]); if (['state', 'cue', 'near', 'giveup', 'tin', 'done', 'loose', 'grab', 'puffed', 'heard', 'turn'].includes(e.type)) says.push([g.t.toFixed(1), '  ', e.type, JSON.stringify({ ...e, type: undefined, t: undefined })]); } if (g.done && g.t > 3) break; } if (g.done) break; } return { g, L, says }; }
const S = {
  // he hears a step, he looks; he hears a stone, he goes; he sees a man, he runs; he loses him, he looks at the last place and two spots, he gives up
  states: () => play({ seed: 1, at: { x: 13.2, z: 26.6, yaw: 0 }, man: { at: { x: 22, z: 20.5, yaw: -2 } } }, [[2, () => ({})], [0.1, g => ({ fire: true, tx: 9, ty: 0, tz: 18 }), 3.0], [11, (g, t, i) => ({ crouch: i === 0 }), 2.6], [1.6, (g, t) => ({ mx: 0.5, mz: -1 }), 2.2], [2.2, g => ({ mx: -0.9, mz: 0.3, run: true }), -1.6], [1.6, g => { const [a, b] = goto(g, 8.7, 28.4); return { mx: a, mz: b, run: true }; }], [20, (g, t, i) => ({ crouch: i === 0 })]]),
};
const what = process.argv[2]; if (what && S[what]) { const r = S[what](); for (const s of r.says) console.log(...s); r.L.save(`${process.argv[3] || '.'}/${what}.run.gz`); console.log('steps', r.L.n, 'end', r.g.done, 'stats', JSON.stringify(r.g.stats)); }

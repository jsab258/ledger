// The old Wednesday with the town beside it, and then the rest of the seven weeks:
// node play/evening.mjs <seed> [one of its ten players] [ordinary|honest|careful|brute|boss] [from day] [to day]
// The evening is played by its own rules and its own ten players, untouched (../ground). The town's rules reach it only through rules/evening.js.
import { loadData } from '../../ground/check/load.mjs';
import { evening } from '../../ground/check/players.mjs';
import * as Old from '../../ground/rules/evening.js';
import { hold } from '../../ground/rules/minds.js';
import { flow } from '../../ground/rules/money.js';
import { whereIs, at } from '../../ground/rules/stage.js';
import { comes } from '../../ground/rules/constable.js';
import { numbersOn } from '../../ground/rules/push.js';
import { loadTown } from '../load.mjs';
import { save, load, next, answer } from '../rules/town.js';
import * as E from '../rules/evening.js';
import { decide } from './franks.mjs';
import { live } from '../run.mjs';
import { tellDays } from '../tell.mjs';
export const old = loadData();
// how the evening takes a call from somebody it does not know: the constable comes, as he comes to any other
const ring = (X) => { const F = X.S.officer; F.calls.push({ by: null, named: false, min: X.S.min }); if (!F.done && F.comesAt === null) { F.comesAt = comes({ calledMin: X.S.min }, X.N); at(X, F.comesAt, 'officer', 'call'); } };
export const HANDS = { D: old, hold, flow, whereIs, numbersOn, ring, offer: Old.offer };
// the town at five on that Wednesday, after two and a half days of a man who drives his cab and does nobody wrong
const towns = {}; export function townAt(D, seed) { const t = (towns[seed] ??= save(live(D, seed, 'honest', { until: D.evening.day * 1440 + D.evening.from }))); return load(D, t); }
// one evening: on = the names of the town's rules that may reach it
export function wednesday(D, kind, seed, o = {}) {
  const on = new Set(o.on ?? []), W = townAt(D, seed), r0 = Old.begin(old, seed, { opening: o.opening ?? 0 }), marks = []; let n = 0; if (o.look) looks(W, o.look); E.lend(W, D, r0.state); o.look?.watch?.(W);
  const after = (S, action, out) => { n++; for (const m of E.beside(W, D, S, HANDS, on, out)) marks.push({ ...m, step: n }); o.each?.(S, action, out, n); }, e = o.inputs ? null : evening(kind, seed, old, { opening: o.opening ?? 0, from: r0, each: after });
  if (e) return { S: e.S, outs: e.log.map((l) => l.out), stuck: e.stuck, W, marks }; let r = r0; const outs = [r.out]; for (const i of o.inputs) { r = Old.step(r.state, i, old); after(r.state, i, r.out); outs.push(r.out); } return { S: r.state, outs, stuck: null, W, marks };
}
// and the days after it: the town goes on with what the evening left
const looks = (W, o) => { if (o.watch) Object.defineProperty(W, 'watch', { value: o.watch, configurable: true }); if (o.learned) Object.defineProperty(W, 'learned', { value: (p, h) => o.learned(W, p, h), configurable: true }); o.watch?.(W); };
export function onward(D, q, style, o = {}) { const W = E.home(q.W, D, q.S); looks(W, o); let a; while ((a = next(W, D))) { answer(W, D, decide(style, a, W, D)); o.watch?.(W); } return W; }
if (process.argv[1]?.endsWith('evening.mjs')) { const [seed = '1', kind = 'helper', style = 'ordinary', from = '3', to = '6'] = process.argv.slice(2), D = loadTown(), q = wednesday(D, kind, Number(seed), { on: E.RULES(D) }), W = onward(D, q, style); console.log(tellDays(W, D, Number(from), Number(to))); }

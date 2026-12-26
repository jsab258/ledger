// One life: node run.mjs <seed> [style] [from day] [to day]. Runs all 49 days and tells the days asked for, dry.
import { loadTown } from './load.mjs';
import { begin, next, answer, save } from './rules/town.js';
import { decide } from './play/franks.mjs';
import { tellDays } from './tell.mjs';
export function live(D, seed, style, o = {}) { const W = begin(D, seed, o); if (o.watch) { Object.defineProperty(W, 'watch', { value: o.watch, configurable: true }); if (o.learned) Object.defineProperty(W, 'learned', { value: (p, h) => o.learned(W, p, h), configurable: true }); if (o.scared) Object.defineProperty(W, 'scared', { value: (p, by) => o.scared(W, p, by), configurable: true }); o.watch(W); } let a; const pickOne = o.decide ?? decide; while ((a = next(W, D))) { if (o.until && W.now >= o.until) break; answer(W, D, pickOne(style, a, W, D)); o.watch?.(W); } return W; }
if (process.argv[1]?.endsWith('run.mjs')) { const [seed = '1', style = 'ordinary', from = '1', to = '49'] = process.argv.slice(2), D = loadTown(), t = Date.now(), W = live(D, Number(seed), style); console.log(tellDays(W, D, Number(from), Number(to))); console.log(`\nLife ${seed}, ${style}: 49 days in ${((Date.now() - t) / 1000).toFixed(2)} s, ${W.log.length} entries, ${W.choices.length} answers, save ${(save(W).length / 1e6).toFixed(2)} MB`); }

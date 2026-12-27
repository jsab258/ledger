// A sixth Frank who decides by lot: node check/lot.mjs [seeds = 60] [workers = 5]. The five others have a taste, and so there are answers
// that none of them ever gives. This one takes three answers in five blindly out of whatever he is offered (he sleeps and eats when he must) and
// the others the way one of the five would. Asked: no crash, no fault in the record, and every kind of answer the town offers given at least once.
import path from 'node:path'; import fs from 'node:fs'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { HOME, loadTown } from '../load.mjs'; import { STYLES, decide } from '../play/franks.mjs'; import { truth } from './truth.mjs'; import { rnd } from '../rules/time.js'; import { wayOf } from '../rules/town.js';
const self = fileURLToPath(import.meta.url), Y = Object.keys(STYLES);
const way = (ask, o) => wayOf(ask, o).replace(/ [a-z]+_[a-z_]+$/, ' somebody').replace(/:[^:]*\d{3,}.*$/, '').replace(/^([a-z.]+):[a-z]+_[a-z_]+$/, '$1');
export const byLot = (seen = {}) => (style, ask, W, D) => {
  for (const o of ask.opts) (seen[way(ask, o)] ??= [0, 0])[0]++;
  const key = `lot|${W.seed}|${W.choices.length}`, must = ask.opts.find((o) => (o.f?.tag === 'sleep' && o.f.tired > 17) || (o.f?.tag === 'eat' && o.f.hungry > 12)), id = must ? must.id : rnd(key) < 0.6 ? ask.opts[Math.floor(rnd(key + '|which') * ask.opts.length)].id : decide(style, ask, W, D);
  seen[way(ask, ask.opts.find((o) => o.id === id))][1]++; return id;
};
if (!isMainThread && workerData?.lot) { const { where } = await import('../rules/people.js'), D = loadTown(); for (const s of workerData.lot) { const seen = {}, kinds = {}; try { const r = truth(D, s, Y[s % Y.length], { where, decide: byLot(seen), after: (W) => { for (const e of W.log) kinds[e.k] = (kinds[e.k] ?? 0) + 1; } }); parentPort.postMessage({ s, r, seen, kinds }); } catch (e) { parentPort.postMessage({ s, err: e.stack.split('\n').slice(0, 5).join('\n') }); } } }
else if (process.argv[1] && path.resolve(process.argv[1]) === self) {
  const n = Number(process.argv[2] ?? 60), k = Number(process.argv[3] ?? 5), seen = {}, kinds = {}, bad = {}; let lives = 0, clean = 0, crash = 0; const t0 = Date.now();
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { lot: Array.from({ length: n }, (_, j) => 500 + j).filter((_, j) => j % k === i) } }); w.on('message', (m) => { lives++; if (m.err) { crash++; console.log(`life ${m.s} broke off: ${m.err}`); return; } if (!Object.keys(m.r.bad).length) clean++; for (const q in m.r.bad) { const a = (bad[q] ??= { n: 0, lives: 0, ex: [] }); a.n += m.r.bad[q].n; a.lives++; if (a.ex.length < 4) a.ex.push(...m.r.bad[q].ex.slice(0, 2).map((x) => `[${m.r.life}] ${x}`)); } for (const q in m.seen) { const a = (seen[q] ??= [0, 0]); a[0] += m.seen[q][0]; a[1] += m.seen[q][1]; } for (const q in m.kinds) kinds[q] = (kinds[q] ?? 0) + m.kinds[q]; }); w.on('error', no); w.on('exit', ok); })));
  for (const [q, a] of Object.entries(bad).sort((x, y) => y[1].n - x[1].n)) console.log(`${q}: ${a.n} times in ${a.lives} lives\n    ${a.ex.join('\n    ')}`);
  const never = Object.keys(seen).filter((q) => !seen[q][1]), lines = Object.keys(JSON.parse(fs.readFileSync(path.join(HOME, 'data/tell.json'), 'utf8')).lines), dumb = lines.filter((q) => !kinds[q]); fs.mkdirSync(path.join(HOME, 'out'), { recursive: true }); fs.writeFileSync(path.join(HOME, 'out/lot.json'), JSON.stringify({ seen, kinds }));
  console.log(`${lives} lives by lot, ${crash} broke off, ${clean} without a fault. ${Object.keys(seen).length} kinds of answer offered, ${never.length} never given${never.length ? ': ' + never.join(', ') : ''}. Of ${lines.length} kinds of entry ${dumb.length} never written${dumb.length ? ': ' + dumb.join(' ') : ''}. ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(crash || clean < lives ? 1 : 0);
}

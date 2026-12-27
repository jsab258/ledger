// Does it matter what he answers? The ordinary Frank, but whenever a matter comes to a head he gives one and the same answer, if it is offered:
// `node check/answers.mjs [seeds = 8] [workers = 5]`. For each answer the middle of what became of him.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs';
import { live } from '../run.mjs';
import { decide } from '../play/franks.mjs';
import { worth } from '../rules/purse.js';
const SAYS = { 'as he thinks fit': null, pay: ['pay', 'by the week'], lie: ['lie'], 'own up': ['own', 'pay'], threat: ['threat'], strike: ['strike', 'threat'], no: ['no'], run: ['run', 'no'], 'give his word': ['give his word', 'do'] };
const self = fileURLToPath(import.meta.url);
if (!isMainThread) {
  const D = loadTown(), me = D.roles.me; for (const [a, s] of workerData.jobs) {
    const want = SAYS[a]; let heads = 0, given = 0; const W = live(D, s, 'ordinary', { decide: (y, ask, W, DD) => { if (ask.kind === 'head') { heads++; if (want) { const o = want.map((id) => ask.opts.find((q) => q.id === id)).find(Boolean); if (o) { given++; return o.id; } } } return decide(y, ask, W, DD); } });
    const l = W.log, n = (f) => l.filter(f).length, ps = D.ids.filter((p) => p !== me && W.knows[p]);
    parentPort.postMessage({ a, heads, given, cash: Math.round(worth(W) / 100), cells: n((e) => e.k === 'arrested'), back: n((e) => e.k === 'takes.back'), beaten: n((e) => ['beaten.up', 'laid.up', 'lays.hands', 'patched'].includes(e.k) && e.to === me), shut: Object.values(W.shut).filter((x) => x.until > W.now).length, like: ps.reduce((q, p) => q + W.regard[p], 0) / ps.length, fear: ps.filter((p) => W.fear[p] >= 0.4).length, foes: W.foes?.(W, D)?.length ?? 0, end: l.findLast((e) => e.k === 'verdict')?.n?.close ?? 'none' });
  }
} else {
  const N = Number(process.argv[2] ?? 8), K = Number(process.argv[3] ?? 5), jobs = Object.keys(SAYS).flatMap((a) => Array.from({ length: N }, (_, i) => [a, 201 + i])), out = {};
  await Promise.all(Array.from({ length: K }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { jobs: jobs.filter((_, j) => j % K === i) } }); w.on('message', (m) => (out[m.a] ??= []).push(m)); w.on('error', no); w.on('exit', ok); })));
  const av = (l, k, d = 1) => (l.reduce((s, x) => s + x[k], 0) / l.length).toFixed(d); console.log('answer            heads  given   £  arrests  taken back  laid hands on  doors shut  liked  afraid  enemies  end');
  for (const a in SAYS) { const l = out[a], e = {}; for (const x of l) e[x.end] = (e[x.end] ?? 0) + 1; console.log(`${a.padEnd(17)} ${av(l, 'heads').padStart(5)} ${av(l, 'given').padStart(6)} ${av(l, 'cash', 0).padStart(5)} ${av(l, 'cells').padStart(6)} ${av(l, 'back').padStart(9)} ${av(l, 'beaten').padStart(12)} ${av(l, 'shut').padStart(12)} ${av(l, 'like', 2).padStart(8)} ${av(l, 'fear').padStart(6)} ${av(l, 'foes').padStart(7)}   ${Object.entries(e).map(([k, v]) => `${k} ${v}`).join(', ')}`); }
}

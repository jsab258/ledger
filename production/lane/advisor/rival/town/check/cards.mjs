// What becomes of the owner's 65 cards in a life: reached, lost (and where he was instead), never come up: node check/cards.mjs [workers = 4] [seeds = 20] [style ...]
// It judges nothing and changes nothing; it is the measure behind what WHOLE-GAME.md says about them. "Said" holds what a card claims about the firm against what the firm has at that minute.
import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs'; import { live } from '../run.mjs'; import { STYLES } from '../play/franks.mjs';
const DAY = 1440, self = fileURLToPath(import.meta.url), cars = (W) => W.firm.cars.length, drivers = (W) => new Set(W.firm.cars.flatMap((c) => [c.day, c.night]).filter(Boolean)).size;
// what a card says as if it were so: how many cars he has, how many drive for him
const SAID = { S20: ['three cars', (W) => cars(W) === 3], S21: ['four cars at the gate', (W) => cars(W) >= 4], S44: ['five of them drive for him', (W) => drivers(W) === 5], F3: ['four cars stand behind it', (W) => cars(W) >= 4] };
function look(W, D) {
  const r = {}, out = (m) => { const s = W.me.segs.findLast((q) => q.a <= m && q.b >= m) ?? W.me.segs.findLast((q) => q.a <= m), y = s?.why ?? ''; return /custody|cell|inside/.test(y) ? 'in a cell' : /laid up/.test(y) ? 'laid up' : /asleep|sleeps/.test(y) ? 'asleep' : 'about his own business'; };
  for (const c of D.cards.cards) { const p = W.story.played[c.id], e = p?.e ? W.log[W.index[p.e]] : null; if (!p) { r[c.id] = ['never', W.log.some((x) => x.k === 'card.lapses' && x.n?.card === c.id) ? 'nobody could come' : 'not in this life']; continue; } r[c.id] = p.how ? ['reached', p.how] : ['lost', e?.k === 'card.lapses' ? 'the others were not there' : out(p.m)]; }
  return { r, close: W.flags.close?.v ?? null };
}
if (!isMainThread && workerData?.cards) {
  const D = loadTown(); for (const [s, y] of workerData.cards) { const said = {}; let i = 0; const W = live(D, s, y, { watch: (Q) => { for (; i < Q.log.length; i++) { const e = Q.log[i], id = e.n?.card; if (SAID[id] && !(id in said) && e.b?.some((b) => b.startsWith('choice:'))) said[id] = SAID[id][1](Q); } } }); const l = look(W, D); parentPort.postMessage([y, s, { ...l, said }]); }
} else if (process.argv[1] && path.resolve(process.argv[1]) === self) {
  const k = Number(process.argv[2] ?? 4), S = Number(process.argv[3] ?? 20), only = process.argv.slice(4), from = Number(process.env.FROM ?? 1), jobs = [], out = [], t0 = Date.now(), D = loadTown(); for (let s = from; s < from + S; s++) for (const y of only.length ? only : Object.keys(STYLES)) jobs.push([s, y]);
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { cards: jobs.filter((_, j) => j % k === i) } }); w.on('message', (r) => out.push(r)); w.on('error', no); w.on('exit', ok); })));
  const n = out.length, pc = (x) => String(Math.round(100 * x / n)).padStart(4); console.log('card   name'.padEnd(42) + 'reached lost never   lost, because he was'); let R = 0, L = 0;
  for (const c of D.cards.cards) { const l = out.map((o) => o[2].r[c.id]), re = l.filter((x) => x[0] === 'reached').length, lo = l.filter((x) => x[0] === 'lost'), w = {}; for (const x of lo) w[x[1]] = (w[x[1]] ?? 0) + 1; R += re; L += lo.length; const sd = out.map((o) => o[2].said[c.id]).filter((x) => x !== undefined); console.log(`${c.id.padEnd(6)} ${c.n.slice(0, 34).padEnd(34)} ${pc(re)}   ${pc(lo.length)} ${pc(n - re - lo.length)}   ${Object.entries(w).sort((a, b) => b[1] - a[1]).map(([q, v]) => `${q} ${Math.round(100 * v / n)}`).join(', ')}${sd.length ? ` | it says "${SAID[c.id][0]}": true ${sd.filter(Boolean).length} of ${sd.length}` : ''}`); }
  console.log(`a life reaches ${(R / n).toFixed(1)} of ${D.cards.cards.length} cards and loses ${(L / n).toFixed(1)} because he is somewhere else; ends: ${Object.entries(out.reduce((a, o) => { a[o[2].close] = (a[o[2].close] ?? 0) + 1; return a; }, {})).map(([q, v]) => `${q} ${pc(v).trim()}`).join(', ')} in 100`); console.log(`${n} lives in ${Math.round((Date.now() - t0) / 1000)} s`);
}

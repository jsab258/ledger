// With every switch off, is this the first town to the letter? node check/old.mjs [workers = 5] ["write" once, from the untouched rules].
// For each of 100 lives (20 seeds, five Franks) three prints stand in check/old.txt, taken from the rules of commit 99b8210a5 before anything was
// changed: the whole state as it is saved, the forty-nine days as they are told, and the Ledger on the last evening. One letter more or less anywhere shows.
// node check/old.mjs [workers] second: the same for the second round (its six switches on, the six of the third off), against check/second.txt, frozen on
// 30 December 2026 when the second round was done.
import path from 'node:path'; import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { HOME, loadTown } from '../load.mjs'; import { live } from '../run.mjs'; import { save } from '../rules/town.js'; import { STYLES } from '../play/franks.mjs'; import { tellDays, before } from '../tell.mjs'; import { ledger } from '../ledger.mjs'; import { SECOND } from '../rules/on.js';
const self = fileURLToPath(import.meta.url), TWO = workerData?.two ?? process.argv.includes('second'), FILE = path.join(HOME, 'check', TWO ? 'second.txt' : 'old.txt'), sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 24);
export function prints(D, seed, style) { const W = live(D, seed, style, { on: TWO ? SECOND : [] }); return [sha(save(W)), sha(tellDays(W, D, 1, 49) + before(W, D, true)), sha(ledger(W, D))]; }
if (!isMainThread) { const D = loadTown(); for (const [s, y] of workerData.jobs) parentPort.postMessage([y, s, ...prints(D, s, y)]); }
else if (process.argv[1] && path.resolve(process.argv[1]) === self) {
  if (process.argv.includes('write') && !TWO) throw new Error('check/old.txt is never written again'); const k = Number(process.argv[2] ?? 5), jobs = [], out = []; for (const y of Object.keys(STYLES)) for (let s = 1; s <= 20; s++) jobs.push([s, y]); const t0 = Date.now();
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { two: TWO, jobs: jobs.filter((_, j) => j % k === i) } }); w.on('message', (r) => out.push(r)); w.on('error', no); w.on('exit', ok); })));
  const text = out.map((r) => r.join(' ')).sort().join('\n') + '\n'; if (process.argv.includes('write')) { fs.writeFileSync(FILE, text); console.log(`${out.length} lives written to ${path.basename(FILE)}`); process.exit(0); }
  const was = new Map(fs.readFileSync(FILE, 'utf8').trim().split('\n').map((l) => { const [y, s, ...h] = l.split(' '); return [`${y} ${s}`, h]; })), now = text.trim().split('\n').map((l) => { const [y, s, ...h] = l.split(' '); return [`${y} ${s}`, h]; }), WHAT = ['the state', 'the telling', 'the Ledger'], bad = now.map(([n, h]) => [n, h.map((x, i) => (x === was.get(n)?.[i] ? null : WHAT[i])).filter(Boolean)]).filter(([, l]) => l.length);
  for (const [n, l] of bad.slice(0, 12)) console.log(`  ${n}: ${l.join(', ')} differs`); console.log(`${TWO ? 'The six new switches' : 'All switches'} off: ${now.length - bad.length} of ${was.size} lives are the ${TWO ? 'second round' : 'old town'} to the letter. ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(bad.length || now.length !== was.size ? 1 : 0);
}

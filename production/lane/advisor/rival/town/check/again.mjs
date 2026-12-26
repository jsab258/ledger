// Does a day repeat itself? node check/again.mjs [seeds per Frank = 6] [workers = 5]. Tells every day of the lives and counts sentences that are the
// same but for sums and hours: three times in one day, or five times in three days, is a loop somebody would laugh at. Fares are left out.
import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs'; import { live } from '../run.mjs'; import { STYLES } from '../play/franks.mjs'; import { tellDays } from '../tell.mjs';
const self = fileURLToPath(import.meta.url), FARE = /fares? until|^A fare|^\w+ fares|^Hanging over|^What he does not know|^In the street|^Elsewhere/;
const cut = (l) => l.replace(/^\s*\(?\d\d:\d\d\s+/, '').replace(/^\s+/, '').split(/(?<=[.?!])\s+/).map((s) => s.replace(/\)$/, '').trim()).filter((s) => s && !FARE.test(s));
const plain = (s) => s.replace(/ \([^)]*\)/g, '').replace(/£?[\d.,]+/g, '#').replace(/\b(today|tonight|yesterday|last night|tomorrow|this (morning|afternoon|evening))\b/g, '~');
if (!isMainThread) { const D = loadTown(); for (const [s, y] of workerData.jobs) { const W = live(D, s, y), days = tellDays(W, D, 1, 49).split(/\n(?=\n[A-Z]+ \d)/), per = days.map((t) => { const n = {}; for (const l of t.trim().split('\n').slice(1)) for (const x of cut(l)) { const k = plain(x); if (k.length > 24) n[k] = (n[k] ?? 0) + 1; } return n; }), out = []; per.forEach((n, i) => { for (const k in n) { if (n[k] >= 3) out.push(['a day', k, n[k], s, y, i + 1]); const w = n[k] + (per[i + 1]?.[k] ?? 0) + (per[i + 2]?.[k] ?? 0); if (w >= 5 && n[k] < 3) out.push(['three days', k, w, s, y, i + 1]); } }); parentPort.postMessage({ out, days: per.length }); } }
else if (process.argv[1] && path.resolve(process.argv[1]) === self) {
  const S = Number(process.argv[2] ?? 6), k = Number(process.argv[3] ?? 5), jobs = [], all = []; let days = 0; for (let s = 1; s <= S; s++) for (const y in STYLES) jobs.push([s, y]);
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { jobs: jobs.filter((_, j) => j % k === i) } }); w.on('message', (r) => { all.push(...r.out); days += r.days; }); w.on('error', no); w.on('exit', ok); })));
  const by = {}; for (const [how, s, n, seed, y, d] of all) { const b = (by[s] ??= { n: 0, max: 0, how, at: '' }); b.n++; if (n > b.max) { b.max = n; b.how = how; b.at = `${y} ${seed}, day ${d}`; } }
  for (const [s, b] of Object.entries(by).sort((a, b) => b[1].n - a[1].n).slice(0, 40)) console.log(`${String(b.n).padStart(4)} x  up to ${b.max} times in ${b.how} (${b.at}): ${s.slice(0, 170)}`);
  const bad = new Set(all.map((r) => `${r[3]}|${r[4]}|${r[5]}`)).size; console.log(`${days} days told; ${bad} of them say the same thing three times, or start three days that say it five times (${(100 * bad / days).toFixed(1)} in 100).`);
}

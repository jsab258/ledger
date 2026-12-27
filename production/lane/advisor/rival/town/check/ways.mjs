// What does each way of living bring? node check/ways.mjs [seeds = 12] [workers = 6] [which,which]. Robots who do one thing whatever happens:
// drive and nothing else, sit and wait, never go to bed, take the first answer or the last, lie to everybody, pay everybody, refuse, threaten, strike
// officers; beside them the five ordinary kinds. Asked: a crook ends with more than a cabman, no answer is always the best one, and nothing that ought
// to cost him something is free. (A critic's idea: he found that driving paid best, and that never sleeping cost nothing.)
import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs'; import { live } from '../run.mjs'; import { STYLES, decide } from '../play/franks.mjs'; import { estate } from '../rules/hold.js';
const has = (ask, f) => ask.opts.find(f), plain = (ask) => has(ask, (o) => ['plain', 'mild', 'pay'].includes(o.f?.tag)) ?? ask.opts[0];
// what a body needs comes first, so that a robot does not come to grief over something else than what it is there to show
const needs = (ask) => ask.opts.find((o) => o.f?.tag === 'sleep' && o.f.tired > 17) ?? ask.opts.find((o) => o.f?.tag === 'eat' && o.f.hungry > 12) ?? null, free = (ask, l) => { for (const d of l) { const o = has(ask, (q) => q.do === d); if (o) return o; } return ask.opts[0]; };
const heads = (what) => (st, ask, W, D) => { if (ask.kind === 'head') { const o = has(ask, (q) => q.id === what || q.id.startsWith(what + ':')); if (o) return o.id; } return decide('ordinary', ask, W, D); };
export const WAYS = {
  drives: (st, ask) => (needs(ask) ?? (ask.kind === 'free' ? free(ask, ['fares.work', 'life.sleep', 'life.wait']) : plain(ask))).id,
  waits: (st, ask) => (needs(ask) ?? (ask.kind === 'free' ? free(ask, ['life.wait']) : plain(ask))).id,
  awake: (st, ask, W, D) => { const l = ask.opts.filter((o) => o.f?.tag !== 'sleep'); return decide('ordinary', { ...ask, opts: l.length ? l : ask.opts }, W, D); },
  first: (st, ask) => ask.opts[0].id, last: (st, ask) => ask.opts.at(-1).id,
  lies: heads('lie'), pays: heads('pay'), refuses: heads('no'), threatens: heads('threat'), strikes: heads('strike'),
  hitsofficers: (st, ask, W, D) => { const o = D.roles.officers.includes(ask.who) && ask.opts.find((q) => q.f?.tag === 'blow' || /hit|strike|blow|swing/.test(q.id)); return o ? o.id : decide('brute', ask, W, D); },
};
export function life(D, way, seed) { const W = live(D, seed, STYLES[way] ? way : 'ordinary', WAYS[way] ? { decide: WAYS[way] } : {}), me = D.roles.me, E = estate(W, D), k = (r) => W.log.filter((e) => r.test(e.k) && (e.who === me || e.to === me)).length;
  return { way, seed, cash: E.cash / 100, all: E.all / 100, rung: W.name.rung, deeds: Object.values(W.deeds).filter((x) => x.by === me).length, cells: k(/^arrested$/), charges: W.law.charges.length, away: W.me.segs.filter((s) => ['in custody', 'laid up'].includes(s.why) && s.at).reduce((s, q) => s + q.b - q.a, 0) / 1440, matters: Object.values(W.matters).filter((q) => q.on === me).length, answers: W.log.filter((e) => e.k === 'answer').length, pressed: k(/^(foe.plans|pressure|threat.said|visit|shots.at.window|waits.for.him)$/), lost: k(/^(foe.takes|driver.leaves|flat.let|round.lost|post.lost|comes.back.no|poached|window.broken)$/), end: W.flags?.close?.v ?? '' }; }
if (!isMainThread && workerData?.ways) { const D = loadTown(); for (const [w, s] of workerData.ways) parentPort.postMessage(life(D, w, s)); }
else if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const n = Number(process.argv[2] ?? 12), k = Number(process.argv[3] ?? 6), names = process.argv[4]?.split(',') ?? [...Object.keys(STYLES), ...Object.keys(WAYS)], jobs = names.flatMap((w) => Array.from({ length: n }, (_, i) => [w, 700 + i])), out = {};
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { ways: jobs.filter((_, j) => j % k === i) } }); w.on("message", (m) => (out[m.way] ??= []).push(m)); w.on('error', no); w.on('exit', ok); })));
  const COL = ['cash', 'all', 'rung', 'deeds', 'cells', 'charges', 'away', 'matters', 'answers', 'pressed', 'lost'], av = (w, c) => out[w].reduce((s, m) => s + m[c], 0) / out[w].length; console.log('way'.padEnd(13) + COL.map((c) => c.padStart(9)).join('') + '  ends'); for (const w of names) { const e = {}; for (const m of out[w]) if (m.end) e[m.end] = (e[m.end] ?? 0) + 1; console.log(w.padEnd(13) + COL.map((c) => av(w, c).toFixed(['cash', 'all', 'deeds', 'matters', 'answers'].includes(c) ? 0 : 1).padStart(9)).join('') + '  ' + Object.entries(e).map(([a, b]) => `${a} ${b}`).join(', ')); }
}

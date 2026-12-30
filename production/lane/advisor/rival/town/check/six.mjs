// The third town measured against the second, in one command: node check/six.mjs [workers = 6] [seeds = 20] [style ...]. A hundred lives (20 seeds, five
// Franks) are lived twice, with the five switches of the second round and with all eleven, and the same things are counted in both by the same words.
//   ONLY=new skips the column "before"; TOWN=second,two,left compares the second round with these two only.
// What is counted, change by change, stands above each function. Everything is read from the record of a life; nothing is asked of the rules themselves.
import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs'; import { live } from '../run.mjs'; import { STYLES } from '../play/franks.mjs'; import { SECOND } from '../rules/on.js';
const DAY = 1440, self = fileURLToPath(import.meta.url), at = (W, id) => W.log[W.index[id]];
// does an entry go back to one of these, by what it came from
export function backTo(W, e, goals, deep = 8) { const seen = new Set(); let l = [e.id, ...(e.b ?? [])]; for (let i = 0; i < deep && l.length; i++) { const next = []; for (const b of l) { if (b !== e.id && goals.has(b)) return true; if (seen.has(b)) continue; seen.add(b); const q = at(W, b); if (q) next.push(...(q.b ?? []), ...(q.settles ? [W.dues[q.settles]?.from] : [])); } l = next.filter(Boolean); } return false; }
// ---- 1: an evening on which two want him: he has heard, before the hour, from two people whom he knows by name, that each of them wants him at an hour
// between five and midnight, not three quarters of an hour apart, at two different places, and for two different kinds of good ----
const goodOf = (D, e) => { const n = e.n, r = n.row && D.two?.rows.find((x) => x.id === n.row); if (r) return r.good; if (n.card) return D.two?.cards[n.card]?.good ?? 'story'; if (n.row) return 'liking'; if (n.job) return 'money'; return ['price', 'word'].some((k) => String(n.head).startsWith(k)) || n.price != null ? 'peace' : String(n.head); };
export function pairs(W, D) {
  const l = W.log.filter((e) => e.k === 'hears' && D.people[e.to] && e.n?.hour && e.n.place && e.n.hour > e.m).map((e) => ({ e, p: e.to, hour: e.n.hour, place: e.n.place, good: goodOf(D, e), word: e.b[0] })), out = [];
  for (let d = 1; d <= 47; d++) { const v = l.filter((x) => x.hour >= d * DAY + 1020 && x.hour < (d + 1) * DAY); for (const a of v) { const b = v.find((x) => x !== a && x.p !== a.p && x.place !== a.place && x.good !== a.good && Math.abs(x.hour - a.hour) <= 45); if (b) { out.push({ d, a, b }); break; } } } return out;
}
// ---- 2: of each such pair, whoever did not get him: is there anything that this one does about it before the next evening is out (not counting that he
// waited), and does Frank see it or hear of it by then ----
const WAITS = new Set(['two.vain', 'thread.vain', 'stayed.away', 'stands.waiting', 'waited.in.vain', 'lapses', 'word', 'hears', 'goes.home', 'mentions', 'greets', 'told.of']);
const NOT = new Set(['two.either', 'two.open', 'will.come', 'thread.starts', 'choice']);
export function leftOut(W, D) {
  const me = D.roles.me, out = [], here = (m, p) => W.me.segs.some((s) => s.a <= m && s.b > m && s.at === p);
  for (const { d, a, b } of pairs(W, D)) { // served: he, or one of his men in his place, was with that one about it, a little before the hour or up to three hours after it
    const got = (x) => { const due = Object.values(W.dues).find((u) => u.from === x.word), by = due?.by && at(W, due.by); if (by && ['stood.in', 'two.byman', 'ride.byman'].includes(by.k)) return true; return W.log.some((e) => e.m >= x.hour - 180 && e.m <= x.hour + 180 && (e.who === me || e.to === me || e.here?.includes(me)) && (e.who === x.p || e.to === x.p) && e.at && here(e.m, e.at) && !WAITS.has(e.k) && !NOT.has(e.k) && !e.k.startsWith('left.') && backTo(W, e, new Set([x.word, x.e.id]))); }; const ga = got(a), gb = got(b);
    for (const [x, was] of [[a, ga], [b, gb]]) { if (was) continue; const end = (d + 2) * DAY, goals = new Set([x.word, x.e.id]), l = W.log.filter((e) => e.m > x.e.m && e.m < end && e.who === x.p && !WAITS.has(e.k) && !(e.k === 'thread' && e.m < x.hour) && backTo(W, e, goals)), e = l[0] ?? null; const heard = e && W.log.some((z) => z.m >= e.m && z.m < end && ((z.k === 'told.of' && z.n?.of === e.id) || (z.k === 'hears' && z.b?.includes(e.id)) || (z.id === e.id && z.to === me && z.at && here(z.m, z.at)))); out.push({ p: x.p, d, kind: String(x.e.n.row ?? x.e.n.card ?? x.e.n.head).split('.')[0], does: e?.k ?? null, heard: !!heard }); } } return out;
}
export function count(W, D) { return { pairs: pairs(W, D).length, left: leftOut(W, D) }; }
if (!isMainThread) { const D = loadTown(), on = D.on; for (const [s, y, old] of workerData.jobs) { try { parentPort.postMessage([y, s, old, count(live(D, s, y, { on: old ? SECOND : on }), D)]); } catch (e) { parentPort.postMessage([y, s, old, null, e.stack.split('\n').slice(0, 4).join(' | ')]); } } }
else if (process.argv[1] && path.resolve(process.argv[1]) === self) {
  const k = Number(process.argv[2] ?? 6), S = Number(process.argv[3] ?? 20), only = process.argv.slice(4), list = [], out = [], t0 = Date.now(), from = Number(process.env.FROM ?? 1); for (let s = from; s < from + S; s++) for (const y of only.length ? only : Object.keys(STYLES)) for (const old of process.env.ONLY === 'new' ? [false] : [true, false]) list.push([s, y, old]);
  await Promise.all(Array.from({ length: k }, (_, i) => new Promise((ok, no) => { const w = new Worker(self, { workerData: { jobs: list.filter((_, j) => j % k === i) } }); w.on('message', (r) => out.push(r)); w.on('error', no); w.on('exit', ok); })));
  for (const r of out.filter((q) => !q[3])) console.log(`CRASH ${r[0]} ${r[1]} ${r[2] ? 'before' : 'after'}: ${r[4]}`);
  const sel = (old, y) => out.filter((r) => r[3] && r[2] === old && (!y || r[0] === y)), sum = (l, f) => l.reduce((a, r) => a + f(r[3], r), 0), r1 = (x) => (Number.isFinite(x) ? (Math.round(x * 10) / 10).toString() : '-'), pc = (a, b) => (b ? Math.round((100 * a) / b).toString() : '-');
  const row = (name, f, ask) => console.log(`  ${name.padEnd(88)} ${String(f(true)).padStart(16)}   ${String(f(false)).padStart(16)}   ${ask ?? ''}`), n = (o, y) => sel(o, y).length;
  console.log(`${' '.repeat(90)} ${'before'.padStart(16)}   ${'after'.padStart(16)}   asked`);
  console.log('1 TWO WANT HIM'); row('evenings on which two people want the same hours of him, for two reasons, in 100', (o) => pc(sum(sel(o), (c) => c.pairs), 47 * n(o)), '50 or more'); row('  by Frank', (o) => Object.keys(STYLES).filter((y) => n(o, y)).map((y) => `${y[0]}${y[1]} ${pc(sum(sel(o, y), (c) => c.pairs), 47 * n(o, y))}`).join(' ')); row('  the poorest life', (o) => (n(o) ? pc(Math.min(...sel(o).map((r) => r[3].pairs)), 47) : '-'));
  const L = (o) => sel(o).flatMap((r) => r[3].left); console.log('2 THE ONE LEFT OUT ANSWERS'); row('left out a life', (o) => r1(L(o).length / n(o))); row('of these, does something about it by the next evening, in 100', (o) => pc(L(o).filter((x) => x.does).length, L(o).length), '100'); row('of these, he sees it or hears of it by the next evening, in 100', (o) => pc(L(o).filter((x) => x.heard).length, L(o).length), '90 or more');
  for (const o of process.env.ONLY === 'new' ? [false] : [true, false]) { const f = {}, no = {}; for (const x of L(o)) { f[x.does ?? 'nothing'] = (f[x.does ?? 'nothing'] ?? 0) + 1; if (!x.heard) no[`${x.kind} ${x.does ?? 'nothing'}`] = (no[`${x.kind} ${x.does ?? 'nothing'}`] ?? 0) + 1; } const say = (z) => Object.entries(z).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([a, b]) => `${a} ${b}`).join(', '); console.log(`  ${o ? 'before' : 'after'}: ${say(f) || 'nobody'}; not heard of: ${say(no) || 'none'}`); }
  console.log(`${out.length} lives in ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(out.some((r) => !r[3]) ? 1 : 0);
}

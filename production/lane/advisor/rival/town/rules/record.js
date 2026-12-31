// The one record. Everything that happens is one entry: when, which rule, who, where, how much, and what caused it.
// Whatever is threatened or promised for an hour is a "due": it must be settled at that very minute, or lifted by an entry.
// Owns: now, log, dues, agenda, uses, met (when each rule was first met), last, index, kinds (when each kind of question was first put), ask.
import { rnd } from './time.js';
export const start = (W, m) => { W.now = m; W.log = []; W.dues = {}; W.agenda = []; W.uses = {}; W.index = {}; W.met = {}; W.last = {}; W.ask = null; W.kinds = {}; };
// what is put to him: the town stands still until it is answered. One question at a time; a second one waits its turn.
export const put = (W, a) => { W.ask = a; if (!a) return; use(W, 'record.ask'); if (W.kinds[a.kind] === undefined) { W.kinds[a.kind] = Math.round(W.now); a.first = true; use(W, 'record.first'); } };
export const setNow = (W, m) => { W.now = m; };
// a rule was really used: counted, so that a rule that never happens shows as nought
// (a rule that is named twice about one and the same entry is counted once)
export const use = (W, rule, k = 1) => { const n = W.log.length; if (W.last[rule] === n) return; W.last[rule] = n; W.uses[rule] = (W.uses[rule] ?? 0) + k; if (W.met[rule] === undefined) W.met[rule] = [Math.round(W.now), n]; };
const list = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
// e: r rule, k kind, who, to, at place, n numbers and words, b causes, c what it draws on or moves, v how loud (0 machinery, 1 daily, 2 a matter)
export function note(W, e) {
  let id = `${Math.round(W.now)}.${e.k}.${e.who ?? ''}.${e.to ?? ''}`; while (W.index[id] !== undefined) id += "'";
  const x = { id, m: W.now, r: e.r, k: e.k }; for (const k of ['who', 'to', 'at', 'n', 'mt', 'settles', 'lifts', 'here', 'knows']) if (e[k] != null && !(Array.isArray(e[k]) && !e[k].length)) x[k] = e[k];
  x.b = [...new Set(list(e.b).flat().filter(Boolean))]; x.c = [...new Set([...list(e.c), ...(e.who ? ['p:' + e.who] : []), ...(e.to ? ['p:' + e.to] : []), ...(e.n?.firm ? ['firm:' + e.n.firm] : [])])]; x.v = e.v ?? 1;
  use(W, 'record.entry'); const before = W.last[e.r] === W.log.length; W.index[id] = W.log.length; W.log.push(x); if (before) W.last[e.r] = W.log.length; else use(W, e.r); for (const s of list(e.settles)) close(W, s, id, 'kept'); for (const s of list(e.lifts)) close(W, s, id, 'lifted'); return id;
}
export const entry = (W, id) => W.log[W.index[id]];
const close = (W, due, by, how) => { const d = W.dues[due]; if (!d || d.by) return; d.by = by; d.how = how; d.done = W.now; };
// a word given for an hour: what, who gave it, to whom, where, and which entry said it. "run" is called at that minute.
export function promise(W, d) { let id = `due.${Math.round(d.at)}.${d.what}.${d.who}`; while (W.dues[id]) id += "'"; W.dues[id] = { id, at: Math.round(d.at), what: d.what, who: d.who, to: d.to ?? null, place: d.place ?? null, from: d.from, a: d.a ?? null, asks: !!d.asks, mt: d.mt ?? null }; plan(W, d.at, d.run, { due: id, ...(d.a ?? {}) }); return id; }
// he is on the road there when the hour strikes: whoever expects him waits the few minutes, and the hour is when he comes
export const lateBy = (W, id, at) => { const d = W.dues[id]; d.late = d.at; d.at = Math.round(at); use(W, 'record.waits'); };
export const openDue = (W, id) => W.dues[id] && !W.dues[id].by;
// the hour stays, the place moves: what was to be at a table that is no longer there
export function moveDue(W, id, to) { const d = W.dues[id], from = d.place; d.place = to; if (d.a?.at === from) d.a.at = to; for (const e of W.agenda) if (e.a.due === id && e.a.at === from) e.a.at = to; }
// the agenda: ordered by minute, then by content, so that the order never depends on what else was planned
export function plan(W, at, run, a = {}) { use(W, 'record.plan'); const e = { at: Math.max(Math.round(at), W.now), run, a, key: `${run}|${a.key ?? a.due ?? a.mt ?? a.who ?? ''}` }; let i = W.agenda.length; while (i > 0 && (W.agenda[i - 1].at > e.at || (W.agenda[i - 1].at === e.at && W.agenda[i - 1].key > e.key))) i--; W.agenda.splice(i, 0, e); }
export const drop = (W, test) => { W.agenda = W.agenda.filter((e) => !test(e)); };
export const nextEvent = (W) => W.agenda[0]; export const takeEvent = (W) => W.agenda.shift();
export const chance = (W, key) => rnd(`${W.seed}|${key}`);

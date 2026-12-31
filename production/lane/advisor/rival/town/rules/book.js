// The book is read. Much of what he does nobody ever says a word about: whoever lost by it does not know that it was he, or knows it and waits;
// whoever was helped has not thanked him. On the Sunday evening before the third, the sixth and the last week all that lies before him, and the three
// gravest things come back in the week that follows, each by somebody else: one has got tired of waiting, one has been asked and has kept quiet, one
// tells him, without knowing it, that nobody asks about it any more. What has been said is closed. And he need not wait until they come: he can go there
// and say it himself. What he did that was no crime counts as well: whatever has moved somebody noticeably, for him or against him.
// Owns: book.
import { DAY, minOf } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, alive, asleep, hold as holdUp } from './people.js';
import { like, tie, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Mt from './matters.js';
import * as Th from './threads.js';
import { brought } from './face.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, N = (D) => D.book.n, T = (D, p) => D.people[p].temper, officer = (D, p) => D.roles.officers.includes(p) || p === D.roles.detective, r2 = (x) => Math.round(x * 100) / 100;
const loser = (D, x) => (D.people[x.on] ? x.on : D.people[D.place[x.at]?.owner] ? D.place[x.at].owner : null);
export function start(W, D) { if (!on(W, 'book')) return; W.book = { acts: {}, said: {}, lists: {}, used: {} }; for (const w of D.book.weeks) plan(W, (w * 7 - 1) * DAY + N(D).hour, 'book.open', { key: String(w), w, n: 0 }); }
// ---- what he does that is no crime, and still weighs with somebody: a scene of any kind, by its name and the answer he gave in it ----
export function keyOf(D, e) {
  const n = e.n ?? {}, A = D.book.acts, k = e.k === 'thread.did' ? `T ${n.row}/${n.s}/${n.did}` : e.k === 'side' ? `S ${n.s}/${n.did}` : e.k === 'card' ? `C ${n.card}/${n.did}` : e.k === 'street' ? `H ${n.h ?? ''}/${n.did}` : `K ${e.k}/${n.how ?? ''}`, won = n.won === undefined ? '' : n.won ? '+' : '-';
  return A[k + won] ? k + won : A[k] ? k : null;
}
function weighs(W, D, e) {
  const key = keyOf(D, e); if (!key || Object.values(W.deeds).some((x) => x.e === e.id && x.by === me0(D))) return; let p = null, by = 0; for (const q in W.close) { let s = 0; for (const c of W.close[q]) if (c[2] === e.id) s += c[1]; if (Math.abs(s) > Math.abs(by)) { by = s; p = q; } }
  if (!p || Math.abs(by) < N(D).act) return; const n = e.n ?? {}, of = n.p && D.people[n.p] ? n.p : p; W.book.acts[e.id] = { key, p: of, q: n.q ?? undefined, by: r2(by), m: Math.round(e.m), th: n.th }; use(W, by > 0 ? 'book.kind' : 'book.hard');
}
const itemOf = (W, th) => { for (const w in W.book.lists) for (const z of W.book.lists[w].items) if (z.th === th) return z; return null; };
export function sees(W, D, e) {
  if (W.weeks && e.k === 'makes.good') for (const id in W.book?.acts ?? {}) { const a = W.book.acts[id]; if (a.key === 'K paid.short/' && a.p === e.to) a.ans ??= e.id; } // the wages that were missing are paid: that is off the list
  const B = W.book; if (!B) return; for (const [d] of brought(W, D, e)) B.said[d] ??= e.id;
  const th = e.n?.th; if (th && ['thread', 'thread.news', 'thread.after'].includes(e.k)) { const z = itemOf(W, th); if (z) { if (!z.how) closed(W, z, ['heard', 'gone'].includes(z.as) ? 'forgotten' : z.as === 'self' ? 'himself' : 'said', e); } else for (const id in B.acts) { const a = B.acts[id]; if (a.th === th && !a.ans && a.m < e.m) a.ans = e.id; } }
  if (e.who === me0(D)) weighs(W, D, e);
}
const closed = (W, z, how, e) => { z.how = how; z.m = Math.round(W.now); z.e = e?.id ?? undefined; if (z.a && W.book.acts[z.a]) W.book.acts[z.a].ans ??= e?.id ?? true; use(W, 'book.' + how); };
// ---- the list: everything that nobody has said a word to him about, the gravest first ----
const about = (W, D, p) => !officer(D, p) && !(D.people[p].kind === 'principal' && W.firmOf?.(W, D, p)) && D.people[p].kind !== 'rival_man';
export function open(W, D) {
  const B = W.book, old = W.now - N(D).age, l = Object.values(W.deeds).filter((x) => x.by === me0(D) && x.sev >= N(D).least && !x.what && !x.settled && !D.book.skip.includes(x.k) && x.m <= old && !B.said[x.id] && !(x.k === 'squeeze' && W.hold?.rounds[x.at])).map((x) => ({ id: 'd:' + x.id, d: x.id, w: x.sev, e: x.e, m: x.m, p: loser(D, x) }));
  // what he did to the same one a second time stands for the first as well
  for (let i = l.length - 1; i >= 0; i--) if (l[i].p && l.some((q) => q !== l[i] && q.p === l[i].p && W.deeds[q.d].k === W.deeds[l[i].d].k && q.m > l[i].m)) l.splice(i, 1);
  for (const id in B.acts) { const a = B.acts[id]; if (!a.ans && a.m <= old && about(W, D, a.p)) l.push({ id: 'a:' + id, a: id, w: r2(Math.min(0.95, Math.abs(a.by) * N(D).scale)), e: id, m: a.m, p: a.p }); }
  for (const w in B.lists) for (const z of B.lists[w].items) if (z.how) { const i = l.findIndex((q) => q.id === z.id); if (i >= 0) l.splice(i, 1); }
  // what he has done to people comes first, by its weight; what he has done for them stands there when there is nothing worse
  const rank = (q) => (q.d ? (q.w >= N(D).grave ? 2 : 1) : B.acts[q.a].by < 0 ? 1 : 0); return l.sort((a, b) => rank(b) - rank(a) || b.w - a.w || b.m - a.m || (a.id < b.id ? -1 : 1));
}
// three of them, each with somebody else: nobody stands there twice in one week
const gravest = (W, D, l) => { const had = new Set(), out = []; for (const q of l) if (out.length < N(D).items && !had.has(q.p ?? q.id)) { had.add(q.p ?? q.id); out.push(q); } return out; };
const over = (W, z) => { if (!z.how && ((z.d && W.book.said[z.d]) || (z.a && W.book.acts[z.a]?.ans))) { z.how = 'came'; z.m = Math.round(W.now); use(W, 'book.came'); } return !!z.how; };
// ---- what is left of it on the last page: the heaviest of everything, what the town makes of it, and never two of one kind with the same one ----
export function remembered(W, D, told) {
  const B = W.book, me = me0(D), knownBy = (d) => D.ids.filter((p) => p !== me && !W.crew?.men[p] && knows(W, p, d)), l = Object.values(W.deeds).filter((x) => x.by === me && x.sev >= N(D).least && !x.what && !D.book.skip.includes(x.k) && !told.has(x.id)).map((x) => { const k = knownBy(x.id), o = loser(D, x); return { id: 'd:' + x.id, w: x.sev + 0.02 * Math.min(5, k.length), of: `${x.k}|${o}`, k: x.k, as: x.settled || M.has(W, o, x.id)?.hush ? 'settled' : k.length ? 'held' : 'secret', m: x.m }; });
  for (const id in B.acts) { const a = B.acts[id]; l.push({ id: 'a:' + id, w: Math.min(0.95, Math.abs(a.by) * N(D).scale), of: 'act|' + a.p, k: a.key, as: a.by > 0 ? 'good' : 'hard', m: a.m }); }
  l.sort((a, b) => b.w - a.w || b.m - a.m || (a.id < b.id ? -1 : 1)); const had = {}, out = [], take = (q) => { if (had[q.of] || (had[q.k] ?? 0) >= 2) return false; had[q.of] = 1; had[q.k] = (had[q.k] ?? 0) + 1; out.push(q); return true; }; for (const q of l) if (out.length < N(D).names - 1) take(q);
  // one place is kept for what does not go with the rest: the one kindness of a hard autumn, the one night of an honest one
  const crime = (q) => q.id[0] === 'd', all = out.every(crime) ? true : out.every((q) => !crime(q)) ? false : null; l.filter((q) => all === null || crime(q) !== all).some(take) || l.some(take);
  const by = {}; for (const q of out.sort((a, b) => a.m - b.m)) (by[q.as] ??= []).push(q.id); return Object.entries(by).sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1));
}
// ---- who comes about it, and with what ----
const can = (W, D, p) => p && D.people[p] && p !== me0(D) && alive(W, p) && !where(W, D, p).kept && about(W, D, p);
const knows = (W, p, d) => { const h = M.has(W, p, d); return !!h && h.who === 4 && h.sure >= 0.4; };
const quiet = (W, D, p, d) => !W.deeds[d].rep?.[p] && !W.law.reports.some((r) => r.p === p && r.d === d) && !D.ids.some((k) => M.has(W, k, d)?.from === p && k !== p);
const kin = (W, D, p, q) => tie(D, p, q) >= N(D).tie || (D.people[p].home !== D.people[q].home && !!D.place[D.people[p].home]?.xy && !!D.place[D.people[q].home]?.xy && metres(D, D.people[p].home, D.people[q].home) < 110);
function fits(W, D, r, p, z, o) {
  const c = r.who, x = z.d ? W.deeds[z.d] : null; if (!Th.fits(W, D, p, c)) return false; if (c.fear && !((W.fear[p] ?? 0) >= c.fear[0] && W.fear[p] <= c.fear[1])) return false; if (c.cool != null && W.regard[p] > c.cool) return false; if (c.rich && (W.money['p:' + p] ?? 0) < c.rich) return false;
  if (c.old && W.now - (x?.m ?? W.book.acts[z.a].m) < c.old * DAY) return false; if (c.gift && D.book.trade.includes(W.book.acts[z.a]?.key)) return false; if (c.loud && /told nobody|asked nothing/.test(D.book.acts[W.book.acts[z.a]?.key] ?? '')) return false;
  if (c.left && W.dead[W.book.acts[z.a].p]) return false; if (c.loser && p !== o) return false; if (c.theft && !D.book.theft.includes(x?.k)) return false; if (c.firm && ![D.roles.bookkeeper, D.roles.dispatcher, D.roles.cleaner].includes(p)) return false; if (c.silent && !quiet(W, D, p, z.d)) return false;
  if ((c.other || c.kin) && !(o && o !== p && can(W, D, o) && !knows(W, o, z.d))) return false; return !(c.kin && !kin(W, D, p, o));
}
// has he done something to that one, or has that one a score to settle with him, since
const against = (W, D, p) => refuses(W, p) || W.regard[p] < -0.05 || Object.values(W.matters).some((q) => q.open && q.by === p && q.on === me0(D) && q.d.length);
const again = (W, D, p, m) => Object.values(W.deeds).some((x) => x.by === me0(D) && x.m > m && x.sev >= N(D).least && !x.what && loser(D, x) === p);
function cast(W, D, z, L) {
  const taken = new Set(L.items.filter((q) => q !== z).map((q) => q.p).filter(Boolean)), free = (p) => can(W, D, p) && !taken.has(p), x = z.d ? W.deeds[z.d] : null, o = x ? loser(D, x) : null, on1 = [], add = (p, as, more) => { if (free(p)) on1.push([p, as, more ?? 0]); };
  if (x) { const may = (p) => W.mayRaise?.(W, D, p, z.d) !== false, hold = D.ids.filter((p) => p !== me0(D) && M.has(W, p, z.d) && !M.has(W, p, z.d).hush && may(p)), who = hold.filter((p) => knows(W, p, z.d)); if (o && who.includes(o)) add(o, 'lost', 1); for (const p of who) if (p !== o && !refuses(W, p)) add(p, 'knows', 0.4 * W.regard[p]); if (!on1.length) { for (const p of hold) if (!who.includes(p) && !refuses(W, p)) add(p, 'heard', p === o ? 0.8 : 0.2); for (const p of [D.roles.bookkeeper, D.roles.dispatcher]) if (!hold.includes(p) && !on1.some((q) => q[0] === p)) add(p, 'heard', -0.2); } }
  else { const a = W.book.acts[z.a]; add(a.p, a.by <= 0 ? 'hard' : against(W, D, a.p) ? 'mixed' : 'kind', 1); if (!on1.length) for (const p of D.ids) if (p !== a.p && !refuses(W, p) && W.regard[p] > 0 && (tie(D, p, a.p) >= N(D).tie || p === D.roles.bookkeeper || p === W.near?.p)) add(p, 'gone', tie(D, p, a.p)); }
  const l = []; for (const [p, as, plus] of on1) for (const r of D.book.rows) if (r.for === as && fits(W, D, r, p, z, o)) l.push([plus + r.w * (0.5 + chance(W, `book|${r.id}|${p}|${z.id}`)) - 1.7 * (W.book.used[r.id] ?? 0), r, p, as]); l.sort((a, b) => b[0] - a[0] || (a[1].id + a[2] < b[1].id + b[2] ? -1 : 1)); if (!l.length) return null;
  const [, r, p, as] = l[0], gone = as === 'gone' ? W.book.acts[z.a].p : null; return { r, p, as, q: gone ?? (r.who.other || r.who.kin ? o : r.who.any ? anybody(W, D, p, [o, ...taken]) : null), f: { act: z.a ?? undefined, blow: (x && D.book.blow.includes(x.k)) || undefined, left: (gone && !alive(W, gone)) || undefined } };
}
// somebody else who comes into it without having anything to do with it
const anybody = (W, D, p, not) => D.ids.filter((k) => k !== p && !not.includes(k) && ['regular', 'minor'].includes(D.people[k].kind) && can(W, D, k) && tie(D, p, k) < 0.4).map((k) => [chance(W, `any|${p}|${k}|${Math.floor(W.now / DAY)}`), k]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1] ?? null;
// whoever is told that it is over has heard of it at least, as everybody has
const heardOf = (W, D, p, d) => { if (!M.has(W, p, d)) M.learn(W, D, p, { d, how: 'told', from: 'street', at: null, sure: 0.6, who: 0, e: W.deeds[d].e }); };
const begins = (W, D, z, c) => { if (z.d) heardOf(W, D, c.p, z.d); const t = Th.opens(W, D, c.r, { p: c.p, q: c.q, deed: z.d ?? null }, true, { f: Object.fromEntries(Object.entries(c.f).filter(([, v]) => v !== undefined)), stays: true }); z.th = t.id; z.p = c.p; z.as = c.as; W.book.used[c.r.id] = (W.book.used[c.r.id] ?? 0) + 1; use(W, 'book.row.' + c.r.id.slice(3)); return t; };
export const RUN = {
  'book.open': (W, D, a) => {
    const me = me0(D), w = W.me.where, held = Me.held(W); if (!held && a.n < 40 && (W.ask || !w.at || w.act === 'asleep' || Me.BUSY.test(w.act ?? ''))) { plan(W, W.now + 25, 'book.open', { ...a, key: a.key, n: a.n + 1 }); return; }
    const l = open(W, D), top = gravest(W, D, l), e = note(W, { r: 'book.open', k: 'book.open', who: me, at: w.at, n: { items: top.map((q) => q.id), w: a.w, more: l.length > top.length || undefined, good: top.filter((q) => q.a && W.book.acts[q.a].by > 0).length || undefined, where: held ? 'cell' : [D.roles.office, D.roles.flat].includes(w.at) ? 'ledger' : 'head' }, b: [...top.map((q) => q.e), `row:book:${a.w}`], v: 2 });
    W.book.lists[a.w] = { m: Math.round(W.now), e, all: l.length, items: top.map((q) => ({ id: q.id, d: q.d, a: q.a, w: q.w })) }; use(W, 'book.open'); if (!held) Me.stay(W, 6, 'goes over the book');
    top.forEach((q, i) => { const m = (a.w * 7 + N(D).days[i]) * DAY + N(D).from + Math.round(N(D).spread * chance(W, `book|${a.w}|${i}`)); plan(W, m, 'book.due', { key: `${a.w}|${i}`, w: a.w, i, n: 0 }); plan(W, Math.min(m + N(D).late * DAY, (a.w + 1) * 7 * DAY - 300), 'book.late', { key: `${a.w}|${i}`, w: a.w, i }); });
  },
  'book.due': (W, D, a) => { const L = W.book.lists[a.w], z = L.items[a.i]; if (over(W, z) || z.th) return; const c = cast(W, D, z, L); if (!c) { if (a.n < 4) plan(W, W.now + 0.35 * DAY, 'book.due', { ...a, key: a.key, n: a.n + 1 }); return; } const t = begins(W, D, z, c); t.prev = z.a ?? L.e; t.k = 0; Th.goes(W, D, t, '1'); },
  // whoever has not got to see him for two days writes it down
  'book.late': (W, D, a) => { const L = W.book.lists[a.w], z = L.items[a.i], t = z.th && Th.get(W, z.th); if (over(W, z) || (t && W.ask?.a?.id === t.id)) return; const c = t && can(W, D, t.p) ? null : cast(W, D, z, L), p = c?.p ?? t?.p; if (t && !t.end) Th.goes(W, D, t, 'end:written'); if (!p || !alive(W, p)) return; if (z.d) heardOf(W, D, p, z.d); z.p = p; const h = z.d && M.has(W, p, z.d), e = note(W, { r: 'book.writes', k: 'book.writes', who: p, to: me0(D), at: null, n: { deed: z.d, act: z.a, known: h?.who === 4 || undefined, lost: (z.d && loser(D, W.deeds[z.d]) === p) || undefined }, knows: z.d ? [z.d] : [], b: [L.e, z.a ?? W.deeds[z.d].e], v: 2 }); closed(W, z, 'wrote', W.log[W.index[e]]); },
  // he stands before the one it concerns, and says it
  'book.self': (W, D, a) => {
    const L = W.book.lists[a.w], z = L.items[a.i], p = a.p, me = me0(D), at = W.me.where.at; if (over(W, z) || W.ask) return; if (where(W, D, p).at !== at || asleep(W, D, p)) { note(W, { r: 'book.notthere', k: 'book.notthere', who: me, to: p, at, b: [a.b], v: 1 }); Me.stay(W, 4, 'stands before a door'); use(W, 'book.notthere'); return; } if (z.th) { const t0 = Th.get(W, z.th); if (t0 && !t0.end) Th.goes(W, D, t0, 'end:he was quicker'); }
    const knew = z.d ? knows(W, p, z.d) : true, e = note(W, { r: 'book.there', k: 'book.there', who: me, to: p, at, n: { deed: z.d, act: z.a }, knows: z.d ? [z.d] : [], b: [a.b, L.e], v: 1 }); holdUp(W, D, p, W.now + 20, 'talks with him'); const t = begins(W, D, z, { r: Th.rowOf(D, z.d ? 'bk.self' : 'bk.selfhard'), p, q: null, as: 'self', f: { act: z.a, self: true, known: knew || undefined, take: W.weeks && !knew ? takes(D, p) : undefined } }); if (!knew) M.learn(W, D, p, { d: z.d, how: 'told', from: me, at, sure: 1, who: 4, e }); t.prev = e; Th.asks(W, D, t, Th.rowOf(D, t.row).s['1'], p);
  },
  // it is told on, by whoever got no answer that was one
  'book.tells': (W, D, a) => { const { p, q, d } = a; if (!alive(W, p) || !alive(W, q) || !M.has(W, p, d) || M.has(W, p, d).hush || knows(W, q, d)) return; const e = note(W, { r: 'book.tells', k: 'book.tells', who: p, to: q, at: null, n: { deed: d }, knows: [d], b: [a.e], v: 0 }); M.learn(W, D, q, { d, how: 'told', from: p, at: null, sure: r2(M.has(W, p, d).sure * 0.9), who: M.has(W, p, d).who, hop: (M.has(W, p, d).hop ?? 0) + 1, e }); use(W, 'book.tells'); },
};
// ---- he can go there first ----
const within = (W, D, p) => { const w = where(W, D, p, W.now + 12); return w.at && !w.kept && !w.side && !D.place[w.at].off && !asleep(W, D, p, W.now + 12) ? w.at : null; };
// how somebody takes what he is told to his face: by temper
const takes = (D, p) => { const t = D.people[p].temper; return t.nerve >= 0.65 ? 'stands' : t.grudge >= 0.6 ? 'works' : t.mouth >= 0.6 ? 'laughs' : 'sits'; };
export const OFFERS = [(W, D) => {
  const x = minOf(W.now); if (!W.book || Me.held(W) || x < 480 || x > 1230 || W.nextWord(W) - W.now < 75) return []; const w = Object.keys(W.book.lists).at(-1), L = W.book.lists[w]; if (!L || W.now - L.m > 6.5 * DAY) return [];
  for (const [i, z] of L.items.entries()) { if (z.tried || over(W, z)) continue; const a = z.a && W.book.acts[z.a], p = z.d ? loser(D, W.deeds[z.d]) : a.by < 0 ? a.p : null; if (!p || p === me0(D) || !can(W, D, p) || !within(W, D, p) || (z.d && !M.has(W, p, z.d)) || again(W, D, p, L.m)) continue; const k = z.d ? knows(W, p, z.d) : null; return [{ id: `say it to ${p}`, do: 'book.self', a: { p, w: Number(w), i, d: z.d, act: z.a, known: k === false ? undefined : true }, f: { mins: 45, warm: 0.1, risk: z.d ? (k ? 0.04 : 0.2) : 0, tag: 'open' } }]; } return [];
}];
export const DO = { 'book.self': (W, D, a, b) => { const z = W.book.lists[a.w].items[a.i], at = within(W, D, a.p); z.tried = Math.round(W.now); if (at) holdUp(W, D, a.p, W.now + Me.eta(W, D, at) + 25, 'is there still'); Me.steps(W, [{ go: at ?? W.me.where.at }, { run: 'book.self', a: { ...a, b } }]); use(W, 'book.self'); } };
// ---- what his answers do ----
const tells = (W, D, p, q, d, e, mins) => { plan(W, W.now + mins, 'book.tells', { key: `${p}|${q}|${d}`, p, q, d, e }); };
const DOES = {
  // it rests: nobody comes back to it, also not with a demand
  rests: (W, D, t, e) => { const d = t.deed; if (!d) return; M.hush(W, t.p, d, e); for (const q of Object.values(W.matters)) if (q.open && q.by === t.p && q.on === me0(D) && q.d.includes(d)) Mt.shut(W, D, q, 'has been said', e); use(W, 'book.rests'); },
  // whoever had a score to settle with him lets it be: the one good thing has outweighed it
  lets: (W, D, t, e) => { for (const q of Object.values(W.matters)) if (q.open && q.by === t.p && q.on === me0(D)) Mt.shut(W, D, q, 'has been said', e); use(W, 'book.lets'); },
  // it does not rest: whoever keeps to the law goes there with it, everybody else to somebody who is near
  turns: (W, D, t, e) => { const p = t.p, d = t.deed, h = d && M.has(W, p, d); if (!h || h.who < 4) return; if (T(D, p).law >= 0.45 && W.deeds[d].sev >= 0.2 && !W.deeds[d].rep?.[p]) { plan(W, W.now + 45, 'law.tell', { key: `bk|${p}|${d}`, who: p, d, e }); use(W, 'book.turns.law'); return; } const q = D.ids.filter((k) => k !== p && k !== me0(D) && !officer(D, k) && alive(W, k) && !knows(W, k, d) && !where(W, D, k).kept).map((k) => [tie(D, p, k) + 0.3 * T(D, k).mouth + 0.2 * chance(W, `turns|${p}|${k}|${d}`), k]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1]; if (q) tells(W, D, p, q, d, e, 90); use(W, 'book.turns'); },
  owns: (W, D, t, e) => { if (t.deed && !knows(W, t.p, t.deed)) M.learn(W, D, t.p, { d: t.deed, how: 'told', from: me0(D), at: where(W, D, t.p).at === W.me.where.at ? W.me.where.at : null, sure: 1, who: 4, e }); use(W, 'book.owns'); },
  ownsq: (W, D, t, e) => { if (t.deed && t.q && alive(W, t.q) && !knows(W, t.q, t.deed)) M.learn(W, D, t.q, { d: t.deed, how: 'told', from: me0(D), at: where(W, D, t.q).at === W.me.where.at ? W.me.where.at : null, sure: 1, who: 4, e }); use(W, 'book.ownsq'); },
  hushq: (W, D, t, e) => { if (t.deed && t.q) M.hush(W, t.q, t.deed, e); }, tellsq: (W, D, t, e) => { if (t.deed && t.q) tells(W, D, t.p, t.q, t.deed, e, 120 + Math.round(120 * chance(W, `tellsq|${t.id}`))); },
  // whoever would stand up for him does so (rules/weeks.js keeps that); without that switch the one likes him the better for it
  favour: (W, D, t, e) => { if (W.weeks) W.weekDoes(W, D, t, e, 'favour'); else like(W, t.p, 0.04, e, true); },
};
export const WIRE = { bookDoes: (W, D, t, e, what, ...x) => { if (!DOES[what]) throw new Error('no such move of the book: ' + what); DOES[what](W, D, t, e, ...x); } };

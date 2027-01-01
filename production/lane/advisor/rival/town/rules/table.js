// The table with the head of a firm. An hour has been named, and until then there is something he can do towards it: find out what the head wants in truth,
// and have somebody sit beside him. At the table it is said first what lies on it, out of the record; only then it is said what it is to cost; and before he
// gets up it is said what holds from now on. What the firm does afterwards stands in rivals.js.
// Owns: table.
import { DAY, clamp } from './time.js';
import { note, use, chance, plan } from './record.js';
import { where, send, alive, asleep, hold, free as unbound } from './people.js';
import { owed, strike, worth } from './purse.js';
import { like, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Th from './threads.js';
import { on } from './on.js';
import * as Mt from './matters.js';
const me0 = (D) => D.roles.me, N = (D) => D.table.n, firm = (W, k) => W.rivals.firms[k], near = (D, p, q) => Math.max(D.tie[p]?.[q] ?? 0, D.tie[q]?.[p] ?? 0), rowOf = (D, id) => D.table.rows.find((r) => r.id === id), up = (x, to) => Math.ceil(x / to) * to;
export const start = (W) => { if (on(W, 'weeks')) W.table = { low: {}, knows: {}, side: {}, asked: {}, heard: {} }; };
// the hour that has been named, if he has said that he would come
const due = (W, D, k) => (W.table ? Object.values(W.dues).find((u) => !u.by && u.what === 'table' && u.a?.k && (!k || u.a.k === k) && W.me.keeps[u.id] && u.at - W.now > N(D).left && u.at - W.now < N(D).ahead) : null);
const free = (W, D, p) => { const k = W.firmOf?.(W, D, p); return !k && !D.roles.officers.includes(p); };
// what a head wants in truth: the hurt of one of theirs, or what was taken from them, as far as they know that it was he; or else his cars out of their sight
function lowOf(W, D, k) {
  const T = W.table; if (T.low[k]) return T.low[k];
  const l = (W.heldBy?.(W, D, k) ?? []).map((d) => W.deeds[d]).filter((x) => W.now - x.m < N(D).days * DAY && x.on && D.people[x.on] && alive(W, x.on) && W.firmOf(W, D, x.on) === k).sort((a, b) => b.sev - a.sev || b.m - a.m), hurt = l.find((x) => ['beating', 'shooting'].includes(x.k) && x.on !== firm(W, k).head), took = l.find((x) => (x.loss ?? 0) >= 1000), most = Math.max(2000, up(0.6 * W.tableAsks(W, D, k).once, 500)), g = D.rivals.firms[k].ground, at = D.roles.ranks.find((r) => r !== D.roles.rank_home && g.includes(r)) ?? D.roles.rank_ferry;
  return (T.low[k] = hurt ? { how: 'hurt', p: hurt.on, d: hurt.id, cash: clamp(up(hurt.sev * 6000, 500), 2000, most) } : took ? { how: 'took', d: took.id, cash: clamp(up(took.loss * 0.7, 500), 1500, most) } : { how: 'rank', at, cash: 0 });
}
// what stands in the words, now and here
// a good turn of these last days, to the head or to one of the firm
function goodTurn(W, D, k) { const l = Object.values(W.eve?.list ?? {}).filter((t) => t.thanks > W.now - 4 * DAY && W.firmOf(W, D, t.p) === k), h = firm(W, k).head; return l.find((t) => t.p === h)?.p ?? l[0]?.p; }
function facts(W, D, k, a) {
  const gp = goodTurn(W, D, k);
  const f = firm(W, k), T = W.table, at = W.me.where.at, here = (p) => !!p && alive(W, p) && where(W, D, p).at === at, l = (W.heldBy?.(W, D, k) ?? []).map((d) => W.deeds[d]).sort((x, y) => y.sev - x.sev || y.m - x.m), low = lowOf(W, D, k), can = worth(W) >= low.cash, side = here(T.side[k]) ? T.side[k] : undefined, owes = [f.lieutenant, ...f.men].find((p) => p !== f.head && here(p) && owed(W, p, me0(D), 'favour').length);
  return { self: true, k, good: !gp ? undefined : gp === f.head ? 'own' : 'his', goodp: gp, n: l.length || undefined, few: (l.length > 0 && l.length <= 10) || undefined, many: l.length > 10 || undefined, worst: l[0]?.id, war: f.war || undefined, low: low.how, rs: low.how !== 'rank' ? undefined : low.at && W.firm.cars.some((c) => c.rank === low.at) ? 1 : 2, lowp: low.p, lowd: low.d, rank: low.at, stands: (low.at && W.firm.cars.some((c) => c.rank === low.at)) || undefined, cash: low.cash || undefined, knows: (T.knows[k] && can) || undefined, short: (T.knows[k] && !can) || undefined, sorry: low.how !== 'rank' || undefined, heard: T.heard[k] || undefined, side, weighs: (side && 0.5 * near(D, side, f.head) + 0.5 * D.people[side].temper.nerve >= 0.35) || undefined, owes, head: f.head, b: behind(W, D, k) ?? undefined, ...a };
}
// a page of it: nobody comes up to him for it, he sits there already
function page(W, D, id, p, more, e) { const r = rowOf(D, id), t = Th.opens(W, D, r, { p }, true, { f: more, table: more.k, prev: e }); Th.asks(W, D, t, r.s['1'], null); if (e) t.e0 = e; use(W, 'table.' + id.split('.')[1]); return t; }
const behind = (W, D, k) => { const f = firm(W, k), at = W.me.where.at; return [...f.men, f.lieutenant].find((p) => p !== f.head && alive(W, p) && where(W, D, p).at === at) ?? null; };
// ---- at the table ----
// what lies on it comes first
function lays(W, D, a) {
  if (!W.table) return false; const f = firm(W, a.k), u = W.dues[a.due], e = note(W, { r: 'table.sits', k: 'table.sits', who: me0(D), to: f.head, at: a.at, n: { firm: a.k }, settles: a.due, b: [u.from], v: 1 }); use(W, 'table.sits'); hold(W, D, f.head, W.now + 70, 'sits at the table'); const q = behind(W, D, a.k); if (q) hold(W, D, q, W.now + 70, 'stands behind the chair'); const g = goodTurn(W, D, a.k); W.table.now = { ...a, e, ...(g ? { cut: 0.2 } : {}) }; W.table.sits = { at: a.at, till: W.now + 75 };
  page(W, D, 'tb.lays.' + a.k, f.head, facts(W, D, a.k), e); return true;
}
// what holds from now on is said before he gets up
function shuts(W, D, x) { const how = { no: 'no', 'a tenth of every week': 'tenth', 'all at once': 'once', 'the post is theirs': 'once', 'what they want in truth': 'truth', 'what he knows of them': 'hook', 'stand together': 'ally' }[x.how]; if (!W.table || !how) { if (W.table) W.table.now = null; return; } Me.steps(W, [{ run: 'table.last', a: { k: x.k, id: 'tb.last.' + how, e: x.e, f: { ...(x.later ? { later: true, low: 'later' } : {}), half: x.half, ok: x.ok, third: x.third, post: x.how === 'the post is theirs' || undefined } } }]); }
const done = (W, D, e, later) => { const a = W.table.now; W.table.now = null; if (a) W.tableSettles(W, D, { ...a, low: lowOf(W, D, a.k), later, b: e }); };
const DOES = {
  on: (W, D, t, e, cut) => { const a = W.table.now; if (a) Me.steps(W, [{ run: 'rivals.tableasks', a: { ...a, cut: (a.cut ?? 0) + cut, b: e, knows: W.table.knows[a.k] ? lowOf(W, D, a.k) : null } }]); },
  truth: (W, D, t, e) => done(W, D, e), promise: (W, D, t, e) => done(W, D, e, true),
  side: (W, D, t, e, x) => { if (t.f.side) like(W, t.f.side, x > 0 ? 0.05 : -0.05, e); use(W, 'table.side'); },
  owes: (W, D, t, e) => { const b = owed(W, t.f.owes, me0(D), 'favour')[0]; if (b) strike(W, b.id, e); use(W, 'table.owes'); },
  // the two days that the war leaves him are the rule of the war itself
  until: (W) => { use(W, 'table.until'); },
  // a paper with a name on it is something he holds
  paper: (W, D, t, e) => { const d = M.deed(W, { k: 'squeeze', by: t.p, on: me0(D), at: W.me.where.at, sev: 0.5, lvl: 2, e }); M.learn(W, D, me0(D), { d, how: 'felt', from: me0(D), at: W.me.where.at, sure: 1, who: 4, e }); M.markDeed(W, d, 'paper', true); use(W, 'table.paper'); },
  men: (W, D, t, e, x) => { for (const p of Object.keys(W.crew.men)) if (alive(W, p)) like(W, p, x, e); },
  // what the others have in mind, as far as this one has heard it
  others: (W, D, t, e) => { const k = W.nextOf?.(W, D, t.f.k); if (!k) return; const e1 = note(W, { r: 'table.others', k: 'table.others', who: t.p, to: me0(D), at: W.me.where.at, n: { firm: k.k, next: k.next, lt: k.lt }, b: [e], v: 1 }); W.tellHim?.(W, D, e1, t.p); use(W, 'table.others'); },
  talks: (W, D, t, e) => DOES.others(W, D, t, e),
  beside: (W, D, t) => sits(W, D, t.f.k, t.p),
};
// ---- before it ----
function sits(W, D, k, p) { const u = due(W, D, k); if (!u || send(W, D, p, u.place, u.at - 6, 75, 'sits beside him', 20) == null) return false; W.table.side[k] = p; use(W, 'table.beside'); return true; }
// whoever has something else on at that hour is not asked for it
const hasTime = (W, p, u) => !!u && unbound(W, p, u.at - 40, u.at + 190);
const found = (W, D, p) => { const w = where(W, D, p, W.now + 15); return !!w.at && !w.kept && !asleep(W, D, p, W.now + 15) && !D.place[w.at].off && w.at !== D.roles.station ? w.at : null; };
// who can say what the head wants: the man he has bought, whoever owes him something, whoever likes him; and if there is nobody like that, whoever is close to the head
const whoKnows = (W, D, k) => { const f = firm(W, k), T = W.table, b = W.rivals.turned[k]?.p, l = D.ids.filter((p) => p !== me0(D) && p !== f.head && alive(W, p) && !refuses(W, p) && !D.roles.officers.includes(p) && !(T.asked[k] ?? []).includes(p) && (p === b || near(D, p, f.head) >= N(D).close) && found(W, D, p)), s = (p) => (p === b ? 3 : 0) + (owed(W, p, me0(D), 'favour').length ? 1.5 : 0) + W.regard[p] + 0.3 * near(D, p, f.head); return l.sort((x, y) => s(y) - s(x) || (x < y ? -1 : 1))[0] ?? null; };
const well = (W, D, k, p) => p === W.rivals.turned[k]?.p || W.regard[p] >= N(D).warm || owed(W, p, me0(D), 'favour').length > 0;
export const OFFERS = [
  (W, D) => { const u = due(W, D); if (!u || W.table.knows[u.a.k] || W.nextWord(W) - W.now < 45) return []; const k = u.a.k, p = whoKnows(W, D, k); return p ? [{ id: `ask ${p} about the table`, do: 'table.asks', a: { who: p, k, q: firm(W, k).head, at: found(W, D, p), well: well(W, D, k, p) || undefined }, f: { mins: 30, know: 1.5, warm: 0.1, gain: 1500, risk: well(W, D, k, p) ? 0 : 0.08, tag: 'sly' } }] : []; },
  (W, D) => { const u = due(W, D); if (!u || W.table.side[u.a.k] || W.nextWord(W) - W.now < 45) return []; const k = u.a.k, p = D.ids.filter((q) => q !== me0(D) && alive(W, q) && W.regard[q] >= N(D).beside && !refuses(W, q) && free(W, D, q) && !(W.table.asked[k] ?? []).includes('by|' + q) && D.people[q].age < 75 && hasTime(W, q, u) && found(W, D, q)).sort((x, y) => W.regard[y] + 0.6 * near(D, y, firm(W, k).head) + 0.3 * D.people[y].temper.nerve - W.regard[x] - 0.6 * near(D, x, firm(W, k).head) - 0.3 * D.people[x].temper.nerve || (x < y ? -1 : 1))[0]; return p ? [{ id: `ask ${p} to sit beside him`, do: 'table.beside', a: { who: p, k, q: firm(W, k).head, at: found(W, D, p) }, f: { mins: 30, warm: 0.08, gain: 800, tag: 'open' } }] : []; },
];
export const DO = { 'table.asks': (W, D, a, b) => Me.steps(W, [{ go: a.at }, { run: 'table.asked', a: { ...a, b } }]), 'table.beside': (W, D, a, b) => Me.steps(W, [{ go: a.at }, { run: 'table.bidden', a: { ...a, b } }]) };
const gone = (W, D, a) => { if (where(W, D, a.who).at === W.me.where.at && !asleep(W, D, a.who)) return false; note(W, { r: 'table.seeks', k: 'nobody.there', who: me0(D), to: a.who, at: W.me.where.at, ...(W.nextAt ? { n: W.nextAt(W, D, a.who) } : {}), b: [a.b], v: 1 }); Me.stay(W, 4, 'looks for somebody'); return true; };
export const RUN = {
  'table.asked': (W, D, a) => {
    if (gone(W, D, a)) return; const p = a.who, k = a.k, f = firm(W, k), t = D.people[p].temper, T = W.table; (T.asked[k] ??= []).push(p); hold(W, D, p, W.now + 20, 'talks with him');
    const bought = W.rivals.turned[k]?.p === p, ok = bought || chance(W, `table|${k}|${p}`) < 0.3 + 0.7 * Math.max(0, W.regard[p]) + (owed(W, p, me0(D), 'favour').length ? 0.35 : 0) + 0.2 * t.mouth, tells = !ok && near(D, p, f.head) * (0.5 + 0.5 * t.mouth) > 0.3;
    const e = note(W, { r: 'table.asks', k: 'table.asks', who: me0(D), to: p, at: W.me.where.at, n: { q: f.head, firm: k, ok, tells: tells || undefined }, b: [a.b, due(W, D, k)?.from], v: 1 }); use(W, 'table.asks'); if (!ok) { if (tells) T.heard[k] = true; Me.stay(W, 12, 'asks about somebody'); return; }
    T.knows[k] = { p, m: W.now, e }; page(W, D, 'tb.knows', p, { ...facts(W, D, k), worst: undefined, free: (free(W, D, p) && !T.side[k] && hasTime(W, p, due(W, D, k))) || undefined }, e);
  },
  'table.bidden': (W, D, a) => { if (gone(W, D, a)) return; const p = a.who, t = D.people[p].temper, ok = chance(W, `beside|${a.k}|${p}`) < 0.2 + 0.7 * W.regard[p] + 0.25 * t.nerve && sits(W, D, a.k, p), e = note(W, { r: 'table.bids', k: 'table.bids', who: me0(D), to: p, at: W.me.where.at, n: { q: a.q, ok, hour: due(W, D, a.k)?.at }, b: [a.b, due(W, D, a.k)?.from], v: 1 }); (W.table.asked[a.k] ??= []).push('by|' + p); void e; use(W, 'table.bids'); Me.stay(W, 12, 'asks somebody for something'); },
  'table.last': (W, D, a) => { const f = firm(W, a.k); W.table.now = null; W.table.sits = { at: W.me.where.at, till: W.now + 2 }; if (a.id !== 'tb.last.no') for (const q of Mt.open(W)) if (q.by === f.head && q.on === me0(D)) Mt.shut(W, D, q, 'has been said', a.e); /* what the head had against him besides is settled with it */ if (!alive(W, f.head) || where(W, D, f.head).at !== W.me.where.at) return; page(W, D, a.id, f.head, { ...facts(W, D, a.k), lowd: undefined, ...(a.id === 'tb.last.no' ? {} : { worst: undefined }), ...a.f }, a.e); },
};
// what is known of it on a page of his own time
const line = (W, D) => { const u = due(W, D); if (!u) return null; const k = u.a.k, low = W.table.knows[k] ? lowOf(W, D, k) : null, x = W.tableAsks(W, D, k); return { k, hour: u.at, place: u.place, head: firm(W, k).head, tenth: x.tenth, once: x.once, all: worth(W), low: low?.how, lowp: low?.p, lowd: low?.d, rank: low?.at, cash: low?.cash, side: W.table.side[k] }; };
export const WIRE = { atTable: (W) => !!W.table?.sits && W.table.sits.till > W.now && W.me.where.at === W.table.sits.at, tableLays: lays, tableShuts: shuts, tableDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x), tableLine: line, tableLow: lowOf, tableRead: (W, D, k, e) => { if (W.table && !W.table.knows[k]) { W.table.knows[k] = { p: D.roles.fixer, m: W.now, e }; return lowOf(W, D, k); } return null; } };

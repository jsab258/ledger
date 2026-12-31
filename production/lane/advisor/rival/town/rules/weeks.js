// Every week its own job and its own end. From the first week to the sixth there is one bigger job a week, brought by somebody who has a reason of his own
// for it: a debt that falls due, another one who wants the same, a thing that belongs to somebody he gets on with, the last thing this one will bring.
// In the fifth week nobody brings anything: what he wants of the town he says himself. Whatever becomes of it, and also if he has said no, somebody
// comes at the end of the week and says how it stands: with that it is over. A week never has the same thing in it twice.
// Owns: weeks.
import { DAY, dayOf, minOf, wday } from './time.js';
import { isOpen } from './map.js';
import { note, use, chance, plan, promise, put, openDue } from './record.js';
import { where, send, alive, asleep, hold as holdUp } from './people.js';
import { move, owe, lower } from './purse.js';
import { like, meet, refuses, tie } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Dd from './deeds.js';
import * as B from './big.js';
import * as V from './ways.js';
import * as Th from './threads.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, tem = (D, p) => D.people[p].temper, weekOf = (m) => Math.floor(m / DAY / 7), r100 = (x) => Math.round(x / 100) * 100;
export function start(W, D) { if (!on(W, 'weeks')) return; W.weeks = { jobs: {}, rows: [], tries: {}, closed: {}, favour: {} }; for (let w = 0; w < 7; w++) plan(W, (w * 7 + 5) * DAY + D.weeks.n.end, 'weeks.end', { key: String(w), w, n: 0 }); }
const twistOf = (D, w) => D.weeks.twists[w] ?? null;
// ---- who brings it, and why just now ----
const about = (W, D, p) => alive(W, p) && !B.held(W, D, p) && !D.roles.officers.includes(p) && !['officer', 'principal'].includes(D.people[p].kind) && p !== me0(D);
const lender = (W, D, p, o) => D.ids.filter((q) => about(W, D, q) && q !== p && q !== o && tem(D, q).greed >= 0.5 && tem(D, q).nerve >= 0.4 && tem(D, q).law < 0.65 && (W.money['p:' + q] ?? 0) >= 6000 && !D.roles.firm.includes(q)).sort((a, b) => chance(W, `lends|${p}|${a}`) - chance(W, `lends|${p}|${b}`) || (a < b ? -1 : 1))[0] ?? null;
const racer = (W, D, p, o) => D.ids.filter((q) => about(W, D, q) && q !== p && q !== o && tem(D, q).law < 0.4 && tem(D, q).nerve >= 0.5 && W.regard[q] < 0.45 && !W.crew.men[q] && !D.roles.firm.includes(q) && tie(D, p, q) < 0.75).sort((a, b) => chance(W, `races|${W.big.n}|${a}`) - chance(W, `races|${W.big.n}|${b}`) || (a < b ? -1 : 1))[0] ?? null;
function finds(W, D, w, t) {
  const all = B.places(W, D), fresh = all.filter((x) => !W.weeks.rows.includes(x.r.id)), l0 = fresh.length ? fresh : all, c = [], l = D.ids.filter((p) => { const x = D.people[p], k = x.temper; return about(W, D, p) && x.kind !== 'rival_man' && !Object.values(W.rivals.firms).some((f) => f.head === p) && k.law < 0.55 && (k.greed >= 0.4 || B.thin(W, p)) && (W.knows[p] || W.regard[p] >= 0.1) && W.regard[p] > -0.12 && !refuses(W, p) && !(W.big.no[p] > W.now); });
  for (const p of l) { const s = B.rounds(W, D, p), k = tem(D, p); for (const x of l0) { if (x.o === p || tie(D, p, x.o) >= 0.7) continue; const y = B.whence(W, D, p, s, x.at); if (!y) continue; const v = 0.5 * k.greed + 0.4 * W.regard[p] + 0.4 * { works: 1, across: 0.7, eye: 0.45 }[y] + 0.8 * chance(W, `week|${w}|${p}|${x.at}|${x.r.id}`) + (t === 'debt' && B.thin(W, p) ? 0.4 : 0) + (t === 'friend' && D.people[x.o] ? 1.6 * Math.max(-0.4, W.regard[x.o]) : 0) + (t === 'last' ? x.r.worth[1] / 200000 : 0); c.push([v, p, x, y]); } }
  const q = c.sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]; return q ? { p: q[1], at: q[2].at, r: q[2].r, o: q[2].o, why: q[3] } : null;
}
// what lies there, from when on and until when; every week ends on its Sunday morning
function lies(W, D, w, t, q) {
  const c = chance(W, `lies|${q.at}|${W.big.n}|${w}`), end = (w * 7 + 6) * DAY + 300, d = dayOf(W.now) + 2, k = t === 'last' ? D.weeks.n.last : 1, x = { at: q.at, row: q.r.id, why: q.why, worth: Math.round((q.r.worth[0] + c * (q.r.worth[1] - q.r.worth[0])) * k / 1000) * 1000, from: Math.min(d * DAY + 1320, end - 540), until: end, twist: t };
  if (t === 'debt') { x.q = lender(W, D, q.p, q.o); x.owes = r100(6000 + 9000 * c); if (!x.q) x.twist = null; } if (t === 'race') { x.q = racer(W, D, q.p, q.o); if (!x.q) x.twist = null; } if (t === 'friend' && !(D.people[q.o] && W.regard[q.o] >= 0.2)) x.twist = null; return x;
}
const near1 = (W, D) => [W.near?.p && !W.near.lost ? W.near.p : null, D.roles.bookkeeper, D.roles.right_hand, D.roles.dispatcher, ...D.roles.friends].find((p) => p && alive(W, p) && !B.held(W, D, p) && !refuses(W, p) && W.regard[p] > -0.1) ?? null;
// no job is in hand: is it time for the one of this week?
function weekOpen(W, D) {
  const w = weekOf(W.now), X = W.weeks, d = dayOf(W.now) - 7 * w; if (w > 5 || X.jobs[w] || d > 3 || (w === 0 && W.now < W.big.next) || W.now < (X.next ?? 0)) return false; const t = twistOf(D, w); if (t === 'own') return idea(W, D, w, t);
  const q = finds(W, D, w, t); if (!q) return d >= 1 || (X.tries[w] ?? 0) >= 2 ? idea(W, D, w, t) : ((X.next = W.now + 300), (X.tries[w] = (X.tries[w] ?? 0) + 1), false); const x = lies(W, D, w, t, q), here = W.me.where.at;
  if (here && !D.place[here].off && B.awakeAt(W, D, q.p) === here) { tells(W, D, w, q.p, x, ['row:big:' + x.row]); return true; }
  const day0 = dayOf(W.now); for (const m of [1140, 1200, 1050, 960, 750, 1230].map((h) => day0 * DAY + h).concat([600, 750, 1140].map((h) => (day0 + 1) * DAY + h))) { if (m < W.now + 80 || Object.values(W.dues).some((u) => !u.by && u.asks && Math.abs(u.at - m) < 70)) continue; const at = isOpen(D, D.roles.caff, m) ? D.roles.caff : D.roles.office; let arr = null; if (where(W, D, q.p, m).at !== at && (arr = send(W, D, q.p, at, m - 4, 45, 'has something for him', 5)) == null) continue;
    const e = note(W, { r: 'big.word', k: 'word', who: q.p, to: me0(D), at: where(W, D, q.p).at, n: { head: 'something for him', place: at, hour: m, job: 'big' }, b: ['row:big:' + x.row], v: 0 }), due = promise(W, { at: m, what: 'job', who: q.p, to: me0(D), place: at, from: e, asks: true, run: 'weeks.comes', a: { p: q.p, x, at, arr, w } }); W.wordTo?.(W, D, { e, due, p: q.p, hour: m }); use(W, 'weeks.word'); X.next = m + 200; return false; }
  X.next = W.now + 200; return false;
}
const ghost = (W, D, x, p) => ({ at: x.at, row: x.row, why: x.why, tip: p, worth: x.worth, goal: Math.round(B.rowOf(D, x.row) ? B.brings(D, x) : x.worth), asked: [], shut: [], got: {}, know: [], turns: 0, m: W.now, from: x.from, until: x.until });
function tells(W, D, w, p, x, b, due) {
  const r = B.rowOf(D, x.row), at = W.me.where.at, o = B.owner(D, x.at), e = note(W, { r: 'weeks.tells', k: 'brings.job', who: p, to: me0(D), at, n: { what: r.what, place: x.at, worth: x.worth, cash: r.cash, from: x.from, until: x.until, owner: o, why: x.why, purse: B.thin(W, p) || undefined, twist: x.twist ?? undefined, q: x.q ?? undefined, owes: x.owes }, settles: due, b, v: 2 }); W.weeks.jobs[w] = { m: W.now, p, how: 'told', twist: x.twist, q: x.q ?? null, at: x.at, o, e, id: null, d: null, owes: x.owes }; W.weeks.rows.push(x.row); B.counts(W); use(W, 'weeks.tells'); use(W, 'weeks.is.' + (x.twist ?? 'plain')); if (!W.knows[p]) meet(W, p, 'brought him a job'); if (x.twist === 'debt') W.weeks.jobs[w].debt = owe(W, { who: p, to: x.q, what: 'money', pence: x.owes, why: 'owed until Saturday', from: e });
  const g = ghost(W, D, x, p), l = V.open(W, D, g); put(W, { kind: 'weektip', who: p, at, a: { e, x, w }, opts: [...l.map((k) => ({ id: k, a: { way: k }, f: feel(W, D, g, k, x, o) })), { id: 'say no', f: { gain: -300, tag: 'lawful' } }] });
}
// it is another thing to rob somebody whom he gets on with
const feel = (W, D, g, k, x, o) => { const f = V.FEEL(W, D, g, k); return x.twist === 'friend' && k !== 'owner' ? { ...f, warm: Math.round(-14 * W.regard[o]) / 100 } : f; };
// ---- what he wants for himself ----
function idea(W, D, w, t) {
  const X = W.weeks, me = me0(D), end = (w * 7 + 6) * DAY + 300, l = B.places(W, D).filter((x) => D.people[x.o] && !(W.regard[x.o] >= 0.35)), fresh = l.filter((x) => !X.rows.includes(x.r.id)), all = fresh.length ? fresh : l, opts = [], add = (id, x, f, a = {}) => opts.push({ id, a: { x, ...a }, f });
  const mk = (x) => lies(W, D, w, 'own', { at: x.at, r: x.r, o: x.o, why: 'own' }), foes = Object.values(W.matters).filter((q) => q.open && q.on === me && q.by !== me).sort((a, b) => (b.heat ?? 0) - (a.heat ?? 0)).map((q) => q.by), heads = Object.values(W.rivals.firms).filter((f) => !f.fallen).map((f) => f.head), sore = [...(W.foe?.plan ? [W.foe.plan.head] : []), ...foes, ...heads.filter((h) => W.regard[h] < 0)].filter(Boolean);
  const A = all.filter((x) => !sore.includes(x.o)).map((x) => [x.r.worth[1] / 300000 * (x.r.cash ? 3 : 1) + 0.8 * chance(W, `own|${w}|${x.at}|${x.r.id}`), x]).sort((a, b) => b[0] - a[0] || (a[1].at < b[1].at ? -1 : 1))[0]?.[1], Z = all.filter((x) => sore.includes(x.o)).sort((a, b) => sore.indexOf(a.o) - sore.indexOf(b.o) || (a.at < b.at ? -1 : 1))[0], C = offers(W, D, w)[0];
  if (Z) { const x = mk(Z); add('get something back', x, { gain: Math.round(Math.min(8000, B.brings(D, x) * 0.4)), risk: 0.3, heat: 0.4, wrong: 1, sore: 0.8, tag: 'bold' }, { on: Z.o }); } if (A) { const x = mk(A); add('what he has had his eye on', x, { gain: Math.round(Math.min(8000, B.brings(D, x) * 0.4)), risk: 0.27, heat: 0.4, wrong: 1, tag: 'deed' }, { on: A.o }); }
  if (C) add('an offer of his own', C, { gain: Math.round(C.pay * 1.6), risk: 0.03, warm: 0.02, tag: 'work' }, { on: C.o }); if (!opts.length) { X.next = W.now + 400; return false; }
  const e = note(W, { r: 'weeks.idea', k: 'week.idea', who: me, at: W.me.where.at, n: { w }, b: ['row:weeks:own'], v: 1 }); X.jobs[w] = { m: W.now, p: null, how: 'own', twist: 'own', q: null, at: null, o: null, e, id: null, d: null }; use(W, 'weeks.idea'); void end; void t; put(W, { kind: 'weekown', at: W.me.where.at, a: { e, w }, opts: [...opts, { id: 'nothing this week', a: {}, f: { gain: -200, tag: 'mild' } }] }); return true;
}
// who has people to be driven, week after week, and could have them driven by another
function offers(W, D, w) { const l = []; for (const at in D.place) { const P = D.place[at], o = P.owner, r = P.off || !o || !D.people[o] ? null : D.weeks.offers.find((q) => q.kinds.includes(P.kind)); if (!r || B.held(W, D, o) || refuses(W, o) || W.regard[o] < -0.25 || D.people[o].kind === 'rival_man' || W.hold?.fronts[at] || D.roles.firm.includes(o)) continue; const c = chance(W, `offer|${at}`), pay = r100(r.pay[0] + c * (r.pay[1] - r.pay[0])); l.push([0.6 * W.regard[o] + chance(W, `offer|${w}|${at}`), { at, row: 'offer', what: r.what, pay, worth: pay * Math.max(1, 7 - w), o, from: W.now, until: (w * 7 + 6) * DAY + 300, twist: 'own', why: 'own' }]); } return l.sort((a, b) => b[0] - a[0] || (a[1].at < b[1].at ? -1 : 1)).map((z) => z[1]); }
function begins(W, D, w, x, p, way, e, part) { const id = `job.${B.counts(W)}`, r = B.rowOf(D, x.row), Q = W.weeks.jobs[w]; B.takes(W, id, { ...ghost(W, D, x, p), id, what: r?.what ?? x.what, part, steps: ['tip'], next: W.now + 45, e, end: null, done: null, due: null, twist: x.twist, q: x.q ?? null, wk: w, seen: 0, way, plan: [], pay: x.pay, rival: x.row === 'offer' && alive(W, D.roles.other_firm) ? D.roles.other_firm : undefined }); if (way) V.ways(W.big.jobs[id], way); Object.assign(Q, { id, how: 'taken', at: x.at, o: x.o ?? B.owner(D, x.at) }); return id; }
export const ANSWER = {
  weektip: (W, D, ask, o, b) => {
    const p = ask.who, { x, w, e: e0 } = ask.a, me = me0(D), Q = W.weeks.jobs[w]; if (o.id === 'say no') { const e = note(W, { r: 'weeks.no', k: 'says.no.job', who: me, to: p, at: ask.at, n: { place: x.at, why: 'no' }, b: [e0, b], v: 1 }); Q.how = 'refused'; Q.e = e; B.saysNo(W, p, 16); Me.stay(W, 5, 'says no'); use(W, 'weeks.no'); without(W, D, w, x, p, e); return; }
    const e = note(W, { r: 'weeks.takes', k: 'job.taken', who: me, to: p, at: ask.at, n: { place: x.at, what: B.rowOf(D, x.row).what, way: o.a.way, owner: B.owner(D, x.at) }, b: [e0, b], v: 1 }); begins(W, D, w, x, p, o.a.way, e, o.a.way === 'owner' ? 0 : D.big.n.share); use(W, 'weeks.takes'); if (o.a.way !== 'owner') like(W, p, 0.02, e); Me.stay(W, 10, 'talks it over'); if (x.twist === 'race') races(W, D, w, x, e); if (o.a.way === 'owner') without(W, D, w, x, p, e, true); },
  weekown: (W, D, ask, o, b) => { const w = ask.a.w, Q = W.weeks.jobs[w], me = me0(D), x = o.a?.x; if (!x) { Q.how = 'nothing'; Q.e = note(W, { r: 'weeks.lets', k: 'week.nothing', who: me, at: ask.at, b: [ask.a.e, b], v: 1 }); use(W, 'weeks.lets'); return; } const e = note(W, { r: 'weeks.wants', k: 'week.wants', who: me, at: ask.at, n: { place: x.at, what: B.rowOf(D, x.row)?.what ?? x.what, on: o.a.on, how: o.id }, b: [ask.a.e, b], v: 1 }); W.weeks.rows.push(x.row); begins(W, D, w, x, null, x.row === 'offer' ? 'offer' : null, e, 0); Me.stay(W, 5, 'thinks it over'); use(W, 'weeks.wants'); use(W, 'weeks.wants.' + (x.row === 'offer' ? 'offer' : o.id === 'get something back' ? 'back' : 'eye')); },
};
// ---- what becomes of it without him: the other one is quicker, or whoever brought it goes alone ----
const night1 = (x) => Math.floor((x.until - DAY) / DAY) * DAY + 60;
function races(W, D, w, x, e) { plan(W, night1(x), 'weeks.goes', { key: String(w), w, x, p: x.q, e, n: 0 }); }
// whoever has been to the owner in vain has stopped nobody
const alone1 = (W, D, j, e) => { if (j.tip && alive(W, j.tip)) without(W, D, j.wk, { at: j.at, row: j.row, worth: j.worth, until: j.until, twist: j.twist, q: j.q, why: j.why }, j.tip, e); };
function without(W, D, w, x, p, e, told) { if (x.twist === 'race' && !told) { races(W, D, w, x, e); return; } if (!told && tem(D, p).nerve >= 0.35) plan(W, night1(x) - (chance(W, `sooner|${w}`) < 0.5 ? DAY : 0), 'weeks.goes', { key: String(w), w, x, p, e, n: 0 }); }
export const RUN = {
  'weeks.comes': (W, D, a) => { if (!openDue(W, a.due)) return; const p = a.p, me = me0(D), b = [W.dues[a.due].from], X = W.weeks; if (where(W, D, p).at !== a.at || B.held(W, D, p)) { note(W, { r: 'big.lapse', k: 'lapses', who: alive(W, p) ? p : null, to: null, n: { why: 'did not get there', of: p }, settles: a.due, b, v: 0 }); X.next = W.now + 300; return; }
    const ok = W.me.where.at === a.at && W.me.where.act !== 'asleep' && !Me.held(W); if (ok && !B.job(W)) { holdUp(W, D, p, W.now + 15, 'talks with him'); tells(W, D, a.w, p, a.x, b, a.due); return; } const e = note(W, { r: 'big.vain', k: 'waited.for.him', who: p, to: me, at: a.at, n: { place: a.at, held: Me.held(W) || undefined }, settles: a.due, b, v: 1 }); if (W.me.keeps[a.due] !== undefined) { like(W, p, -0.05, e); B.saysNo(W, p, 5); } X.next = W.now + 0.4 * DAY; use(W, 'weeks.vain'); },
  // whoever wanted it as well, or whoever he has turned down, goes there by night; if it is gone already he only sees a new lock
  'weeks.goes': (W, D, a) => { const j = W.weeks.jobs[a.w]?.id ? W.big.jobs[W.weeks.jobs[a.w].id] : null, p = a.p; if (!alive(W, p) || B.held(W, D, p) || !D.place[a.x.at] || (j && ['done', 'moved'].includes(j.end)) || Object.values(W.deeds).some((d) => d.at === a.x.at && d.sev >= 0.45 && W.now - d.m < 4 * DAY)) return; if (W.oftenDone?.(W, D, B.rowOf(D, a.x.row).row, [a.e])) return; const arr = send(W, D, p, a.x.at, W.now + 5, 25, 'has something to do there', 90); if (arr == null) { if (a.n < 3) plan(W, W.now + 60, 'weeks.goes', { ...a, n: a.n + 1 }); return; } plan(W, arr, 'weeks.does', { ...a, key: a.key }); },
  'weeks.does': (W, D, a) => { const j = W.weeks.jobs[a.w]?.id ? W.big.jobs[W.weeks.jobs[a.w].id] : null, p = a.p, r = B.rowOf(D, a.x.row); if (where(W, D, p).at !== a.x.at || (j && ['done', 'moved'].includes(j.end)) || W.me.where.at === a.x.at) return; const x = Dd.act(W, D, { row: r.row, by: p, on: B.owner(D, a.x.at), at: a.x.at, care: 'plain', b: [a.e], worth: r.cash ? undefined : a.x.worth, thing: r.cash ? undefined : r.what }); use(W, 'weeks.withouthim'); if (!x?.d) return; const Q = W.weeks.jobs[a.w]; Q.d = x.d; Q.other = p; Q.won = x.win || undefined; if (x.win && j && !j.end) { const t = j.tip && alive(W, j.tip) ? j.tip : null; if (t && !M.has(W, t, x.d)) M.learn(W, D, t, { d: x.d, how: 'told', from: 'street', at: null, sure: 0.6, who: 4, e: x.e }); B.over(W, D, j, 'hour', t ?? B.owner(D, j.at), [x.e, j.e], { why: 'first' }); } },
  // the end of the week: whoever it concerned says how it stands
  'weeks.end': (W, D, a) => { const X = W.weeks, Q = X.jobs[a.w], j = Q?.id ? W.big.jobs[Q.id] : null; if (X.closed[a.w]) return; if (j && !j.end && W.now >= j.until) B.over(W, D, j, 'hour', j.tip && alive(W, j.tip) ? j.tip : B.owner(D, j.at), j.lastE ?? j.e, { why: 'late' }); if (j && !j.end && a.n < 6) { plan(W, a.n ? W.now + 150 : (a.w * 7 + 6) * DAY + 560, 'weeks.end', { ...a, n: a.n + 1 }); return; } closes(W, D, a.w, Q, j); },
  // behind a locked door he is told it by whoever is let in to him, or by a letter
  'weeks.sits': (W, D, a) => { const t = Th.get(W, a.id); if (!t || t.asked || t.end || !Me.held(W)) return; const at = W.me.where.at, arr = D.place[at] && at === D.roles.station && !a.n ? send(W, D, t.p, at, W.now + 10, 15, 'is let in to him', 120) : null; if (arr != null) { plan(W, arr, 'weeks.sits', { ...a, n: 1, at }); return; } const here = where(W, D, t.p).at === at, e = note(W, { r: 'weeks.visit', k: 'week.visit', who: t.p, to: me0(D), at: here ? at : null, n: { th: t.id, row: t.row, p: t.p, q: t.q ?? undefined, f: { ...t.f }, letter: here ? undefined : true }, b: [t.e], v: 1 }); X1(W, t, e); use(W, 'weeks.visit'); Th.goes(W, D, t, 'end:said'); },
};
const X1 = (W, t, e) => { const w = t.f.w; W.weeks.closed[w] = e; };
// ---- the last word of a week, and not the same one twice running ----
const X0 = (W) => W.weeks;
function closes(W, D, w, Q, j) {
  const me = me0(D), can = (p) => p && D.people[p] && alive(W, p) && !B.held(W, D, p) && p !== me, x = Q ? { place: Q.at ?? undefined, named: j?.named || undefined, tried: !!(Q.d || j?.deed || j?.seen) || undefined } : {}, cast = (row, p, q, deed, more) => (can(p) ? { row, p, q: q && D.people[q] ? q : null, deed: deed ?? null, f: { w, ...x, ...more } } : null);
  let c = Q && !['told', 'nothing'].includes(Q.how) ? said(W, D, Q, j, cast) : null; const from = w * 7 * DAY;
  // nothing was meant this week, or whoever could say it is not about: then something else that has come to an end
  const S = (X0(W).said ??= {}), last = S.last; if (!c && last === 'wk.matter') { c = quiet(W, D, w, from, cast, Q); if (c?.row !== 'wk.story') c = null; } c ??= ended(W, D, from, cast); c ??= quiet(W, D, w, from, cast, Q); if (!c) return; const row = Th.rowOf(D, c.row), t = Th.opens(W, D, row, { p: c.p, q: c.q, deed: c.deed }, true, { f: c.f, stays: true, ...(row.vars ? { v: (S[c.row] ?? 0) % row.vars.length } : {}) }); S[c.row] = (S[c.row] ?? 0) + 1; S.last = c.row; t.prev = Q?.e && Q.how !== 'told' ? (j?.endE ?? Q.e) : undefined; t.k = 0; Th.goes(W, D, t, '1'); W.weeks.closed[w] = t.e; use(W, 'weeks.closes'); use(W, 'weeks.row.' + c.row.slice(3)); plan(W, (w * 7 + 6) * DAY + 840, 'weeks.sits', { key: t.id, id: t.id, n: 0 });
}
// who has something to say about the job of this week, and what
function said(W, D, Q, j, cast) {
  const t = Q.twist, tip = Q.p, done = j?.end === 'done', won = done ? j.deed : null, self = Q.won && Q.other === tip, who = (p, d) => { if (p && alive(W, p) && d && !(M.has(W, p, d)?.who === 4)) M.learn(W, D, p, { d, how: 'told', from: 'street', at: null, sure: 0.6, who: 4, e: W.deeds[d].e }); };
  if (j?.end === 'moved') return cast('wk.moved', Q.o, tip); if (j?.end === 'agreed') return cast('wk.agreed', Q.o, j.got.wheel?.p); if (j?.row === 'offer' && j.end === 'offer') return cast('wk.notagreed', Q.o, j.rival);
  if (t === 'debt') { const x = settles(W, D, Q, done || self); return cast(x.whole || (done || self) && x.pence ? 'wk.debt.done' : 'wk.debt.not', tip, Q.q, null, { short: x.short, whole: x.whole || undefined }); }
  if (t === 'race' && done) return cast('wk.race.done', Q.q, tip, won); if (t === 'race') { if (Q.won) who(tip, Q.d); return cast(Q.won ? 'wk.race.lost' : 'wk.race.not', tip, Q.q, Q.won ? Q.d : null); }
  if (t === 'friend' && done) return cast(M.has(W, Q.o, won)?.who === 4 ? 'wk.friend.knows' : 'wk.friend.done', Q.o, tip, won); if (t === 'friend') { if (Q.won) return cast('wk.friend.other', Q.o, Q.other, Q.d); const h = (W.holds[Q.o] ?? []).find((z) => W.deeds[z.d]?.job === j?.id && j && z.who === 4); return cast(h ? 'wk.friend.heard' : 'wk.friend.not', Q.o, tip, h?.d); }
  if (t === 'own') return cast(done ? 'wk.own.done' : 'wk.own.not', near1(W, D), j?.got.man?.p, won); if (self) return cast('wk.plain.self', tip, null, Q.d); return cast(`wk.${t === 'last' ? 'last' : 'plain'}.${done ? 'done' : 'not'}`, tip, null, won);
}
// the debt is paid out of the share, or it is taken out of what there is
function settles(W, D, Q, done) { const p = Q.p, q = Q.q, d = Q.debt; if (!alive(W, p) || !alive(W, q)) return { pence: 0, short: Q.owes }; const has = W.money['p:' + p] ?? 0, x = Math.floor(Math.min(has * (done ? 1 : 0.6), Q.owes) / 100) * 100, whole = x >= Q.owes, e = x >= 500 ? move(W, { r: 'weeks.pays', k: 'week.pays', who: p, to: q, at: null, n: { pence: x, whole: whole || undefined }, b: [Q.e], v: 0 }, [['p:' + p, 'p:' + q, x]]) : null; if (e && d) lower(W, d, x, e); use(W, whole ? 'weeks.pays' : 'weeks.short'); return { pence: e ? x : 0, short: Q.owes - (e ? x : 0), whole: whole && !!e }; }
function ended(W, D, from, cast) {
  const me = me0(D), l = Object.values(W.matters).filter((q) => !q.open && (q.on === me || q.by === me) && q.d?.length && W.deeds[q.d[0]] && (q.ends?.at(-1)?.[0] ?? 0) >= from).sort((a, b) => (b.ends.at(-1)[0] - a.ends.at(-1)[0]) || (a.id < b.id ? -1 : 1)); for (const q of l) { const p = q.by === me ? q.on : q.by; if (!D.people[p] || refuses(W, p) || D.roles.officers.includes(p) || !M.has(W, p, q.d[0]) || W.regard[p] < -0.45) continue; const c = W.mayRaise?.(W, D, p, q.d[0]) === false ? cast('wk.matter', p, null, null, { about: q.d[0] }) : cast('wk.matter', p, null, q.d[0], {}); if (c) return c; } return null;
}
function quiet(W, D, w, from, cast, Q) { const p = near1(W, D), l = Object.values(W.threads.list).filter((t) => t.end && t.done >= from && !/^wk\./.test(t.row) && Th.rowOf(D, t.row)?.n && t.row !== D.threads.cabs.id).sort((a, b) => b.done - a.done)[0]; return l && l.p && p !== l.p ? cast('wk.story', p, l.p, null, { over: Th.rowOf(D, l.row).n }) : cast(Q?.how === 'nothing' ? 'wk.nothing' : 'wk.quiet', p, null, null, {}); }
// ---- the small moves of these scenes ----
const DOES = {
  quiet: (W, D, t, e) => { const d = t.deed ?? t.f?.about; if (d && M.has(W, t.p, d)) M.hush(W, t.p, d, e); use(W, 'weeks.quiet'); },
  // a voice on the telephone: whoever was robbed has a name now
  owner: (W, D, t, e) => { const o = B.owner(D, t.f.place), d = t.deed; if (!d || !D.people[o] || !alive(W, o) || M.has(W, o, d)?.who === 4) return; M.learn(W, D, o, { d, how: 'told', from: me0(D), at: null, sure: 0.8, who: 4, e }); use(W, 'weeks.owner'); },
  favour: (W, D, t) => { W.weeks.favour[t.p] = W.now; use(W, 'weeks.favour'); },
  owns: (W, D, t, e) => { if (t.deed && !M.has(W, t.p, t.deed)) M.learn(W, D, t.p, { d: t.deed, how: 'told', from: me0(D), at: where(W, D, t.p).at === W.me.where.at ? W.me.where.at : null, sure: 1, who: 4, e }); use(W, 'weeks.owns'); },
  names: (W, D, t, e) => { const d = t.deed, h = d && M.has(W, me0(D), d); if (!d || M.has(W, t.p, d)?.who === 4) return; if (!(h?.who >= 4)) M.learn(W, D, me0(D), { d, how: 'told', from: 'street', at: null, sure: 0.7, who: 4, e }); M.learn(W, D, t.p, { d, how: 'told', from: me0(D), at: where(W, D, t.p).at === W.me.where.at ? W.me.where.at : null, sure: h?.sure ?? 0.7, who: 4, e }); use(W, 'weeks.names'); },
};
export const WIRE = { weekOpen, weekAlone: alone1, weekDue: (W, D, j, hour, e) => { const o = B.owner(D, j.at), alone = j.way === 'paper'; return promise(W, { at: hour, what: 'big', who: alone ? me0(D) : o, to: alone ? null : me0(D), place: j.at, from: e, asks: true, run: 'big.night', a: { id: j.id, way: j.way } }); }, weekDoes: (W, D, t, e, what, ...x) => { if (!DOES[what]) throw new Error('no such move of the week: ' + what); DOES[what](W, D, t, e, ...x); }, favourOf: (W, p) => !!W.weeks?.favour[p] };
void asleep; void minOf; void wday;

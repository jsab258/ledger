// The evening that was there before the town: from five on a Wednesday to the count on the Thursday, played by rules of its own. The town
// runs beside it. What he does in it is seen and heard by everybody else the town holds, and they tell, ring and think as on any other day.
// What of that reaches the people of the evening crosses here and nowhere else, each crossing under the name of the rule of the town that
// made it, and each can be switched off by that name. With all of them off nothing crosses, and the evening is what it was.
// Afterwards the town goes on from the hour the evening ends, with everything that came of it.
// Owns: lent.
import { DAY } from './time.js';
import { note, use, plan, put } from './record.js';
import { stood } from './people.js';
import { move, owe } from './purse.js';
import { like } from './bonds.js';
import { price } from './fares.js';
import { alongside } from './town.js';
import * as M from './memory.js';
import * as Me from './me.js';

const theirs = (D, p) => (p === D.evening.me ? D.roles.me : D.evening.people[p] ?? null), spot = (D, a) => D.evening.places[a] ?? null;
export const RULES = (D) => Object.keys(D.evening.rules);
// at five he and the eleven leave the town's own hours: he is out of everybody's reach, they are where the evening has them
export function lend(W, D, S) {
  const E = D.evening, from = E.day * DAY + E.from; put(W, null); Me.clearSteps(W); Me.away(W, E.day * DAY + E.until);
  W.lent = { from, until: E.day * DAY + E.until, at: {}, deeds: {}, back: {}, n: 0, f: 0, log: W.log.length, seen: {}, kept: [], asks: 0, was: {} };
  for (const p in E.people) { const q = E.people[p]; W.lent.at[q] = D.people[q].home; W.lent.was[p] = S.people[p].regard; }
  const over = W.money.pocket - S[E.me].pence; move(W, { r: 'evening.purse', k: 'puts.by', who: D.roles.me, at: null, n: { pence: Math.abs(over) }, b: ['row:evening:from'], v: 0 }, over > 0 ? [['pocket', 'tin', over]] : [['tin', 'pocket', -over]]); use(W, 'evening.purse'); return W;
}
// after every step of the evening the town comes up to the same minute. O holds the evening's own hands: how it writes, pays, calls and offers.
export function beside(W, D, S, O, on, out) {
  const E = D.evening, L = W.lent, me = D.roles.me, base = E.day * DAY, marks = [], eleven = Object.values(E.people), X = { S, D: O.D, N: O.numbersOn(S, O.D), out: [], eyes: null }, mark = (rule, what) => { marks.push({ rule, m: S.min, what }); use(W, 'evening.crosses'); };
  const upTo = (m) => { alongside(W, D, Math.min(L.until - 1, base + m), ([, d]) => !!L.back[d], L.kept); if (W.ask) { L.asks++; put(W, null); } }, evOf = (id) => S.events.find((x) => x.id === id), num = (id) => Number(String(id).slice(1));
  // what is new in it since the last step, in the order it came about
  const news = []; for (; L.n < S.events.length; L.n++) { const ev = S.events[L.n]; if (ev.min >= E.from) news.push([ev.min, num(ev.id), () => happens(ev)]); } for (const p in E.people) for (const h of S.holds[p] ?? []) { const key = `${h.id}|${h.by}`; if (L.seen[key] || h.how === 'guess') continue; L.seen[key] = 1; if (h.min >= E.from) news.push([h.min, num(h.id), () => holds(p, h)]); } for (; L.f < S.flows.length; L.f++) { const f = S.flows[L.f]; if (f.min >= E.from && f.why !== 'start') news.push([f.min, 1e9 + L.f, () => pays(f)]); }
  const happens = (ev) => { const by = theirs(D, ev.by), to = ev.on ? theirs(D, ev.on) : null, at = spot(D, ev.at) ?? (to ? L.at[to] : null), row = E.deeds[ev.kind];
    const e = note(W, { r: 'evening.was', k: 'was.' + ev.kind, who: by, to: to ?? undefined, at: null, n: { place: at, how: ev.how ?? undefined }, b: ['row:evening:' + ev.kind], v: row ? 3 : 1 }); use(W, 'evening.was');
    if (!row || by !== me || !at) return; const q = row.officer && D.roles.officers.includes(to) ? { ...row, ...row.officer } : row, d = M.deed(W, { k: q.k, by, on: to, at, sev: q.sev, lvl: q.lvl, e }); L.deeds[ev.id] = d; L.back[d] = ev.id; M.perceive(W, D, d, { noise: q.noise, quiet: q.quiet, open: q.quiet == null, but: eleven, felt: false, notrace: true }); };
  // what the evening gives its own people, they hold in the town too: by their own eyes and ears there, or from one of the others
  const holds = (p, h) => { const d = L.deeds[h.ev], q = theirs(D, p), x = d && W.deeds[d]; if (!d || x.by === q) return; const told = h.how === 'told', from = told ? theirs(D, h.from) : q, has = told && from ? M.has(W, from, d) : null; if (!from || (told && !has)) return; let who = h.by === E.me ? 4 : h.by ? 0 : h.rung >= 3 ? 2 : h.rung ? 1 : 0; if (told) who = Math.min(who, has.who);
    const e = note(W, { r: 'evening.gives', k: told ? 'was.told' : 'was.' + h.how, who: from, to: told ? q : undefined, at: null, n: { deed: d }, c: ['p:' + q], b: [x.e], v: 0 }); M.learn(W, D, q, { d, how: h.how === 'party' ? (x.on === q ? 'felt' : 'saw') : E.how[h.how], from, at: null, sure: h.sure, who, hop: h.hop, e }); use(W, 'evening.gives'); };
  const pays = (f) => { const ride = f.to === E.me && f.why.startsWith('fare.') ? E.rides[f.from] : null; if (ride && on.has('fares.price')) { const more = price(D, W, ...ride) - f.pence; if (more) { if (more > 0) O.flow(S, more, f.from, E.me, 'by the meter'); else O.flow(S, -more, E.me, f.from, 'by the meter'); out.push({ do: 'purse', pence: S[E.me].pence }); mark('fares.price', `${f.from} pays ${f.pence + more}`); } }
    const a = f.from === E.me ? 'pocket' : theirs(D, f.from) ? 'p:' + theirs(D, f.from) : 'town', b = f.to === E.me ? 'pocket' : theirs(D, f.to) ? 'p:' + theirs(D, f.to) : 'town'; move(W, { r: 'evening.pays', k: 'pays', who: a === 'pocket' ? me : theirs(D, f.from) ?? me, to: b === 'pocket' ? me : theirs(D, f.to) ?? undefined, at: null, n: { pence: f.pence, why: f.why }, b: ['row:evening:' + f.why], v: 1 }, [[a, b, f.pence]]); use(W, 'evening.pays'); };
  for (const [m, , f] of news.sort((a, b) => a[0] - b[0] || a[1] - b[1])) { upTo(m); f(); } upTo(S.min);
  // what the town's people told them, or what came to them from the street
  for (const p in E.people) for (const h of W.holds[theirs(D, p)] ?? []) { const id = L.back[h.d]; if (!id || h.from === theirs(D, p) || eleven.includes(h.from) || h.from === me) continue; const rule = h.from === 'street' ? 'memory.street' : 'memory.told', key = `${p}|${h.d}|${h.who}|${h.from}`; if (L.seen[key] || !on.has(rule)) continue; L.seen[key] = 1; const was = JSON.stringify(S.holds[p]), got = O.hold(S, p, evOf(id), { how: 'told', from: h.from, by: h.who === 4 ? E.me : null, rung: h.who, sure: h.sure, hop: h.hop, slots: {} }, X.N); L.seen[`${got.id}|${got.by}`] = 1; if (JSON.stringify(S.holds[p]) !== was) mark(rule, `${p} has it of ${id}`); }
  // somebody the noise woke has rung: the constable of the evening gets the call as he gets any other
  for (; L.log < W.log.length; L.log++) { const e = W.log[L.log]; if (e.k !== 'rings' || !L.back[e.n.deed] || !eleven.includes(e.to) || !on.has('call.rings') || S.min >= X.N.clock.thursdayFrom || S.over) continue; O.ring(X); mark('call.rings', 'the police are rung'); }

  // what he can now say and do may have changed with it
  if (marks.length && !S.over) { const i = out.findLastIndex((o) => o.do === 'choices'); O.offer(X); if (i >= 0) out.splice(i, 1); out.push(...X.out.filter((o) => o.do === 'choices')); }
  for (const p in E.people) { const a = O.whereIs(X, p); L.at[theirs(D, p)] = a === 'home' ? D.people[theirs(D, p)].home : spot(D, a); }
  return marks;
}
// the evening is over: he and the eleven are the town's again, and whatever was done to anybody is now a matter like any other
export function home(W, D, S) {
  const E = D.evening, L = W.lent, at = spot(D, S[E.me].at) ?? D.roles.office; W.lent = null; for (const p in L.at) if (L.at[p]) stood(W, p, L.at[p], 'comes from his evening'); Me.back(W, at); for (const k of ['woke', 'slept', 'ate']) Me.set(W, k, E.day * DAY + E[k]);
  for (const p in E.people) { const by = S.people[p].regard - L.was[p]; if (Math.abs(by) > 0.005) like(W, theirs(D, p), by, 'the evening'); }
  for (const o of S.owed) if (!o.paid) owe(W, { who: D.roles.me, to: theirs(D, o.to) ?? D.roles.garage_man, what: 'money', pence: o.pence, why: o.what, from: 'row:evening:' + o.what });
  for (const ev of S.events) if (ev.kind === 'signed') { const r = S.resolve[ev.by], d = r && L.deeds[r.ev]; if (d) plan(W, W.now + 20, 'law.tell', { key: `${d}|${ev.by}`, who: theirs(D, ev.by), d }); }
  M.refresh(W, L.kept); use(W, 'evening.over'); return W;
}

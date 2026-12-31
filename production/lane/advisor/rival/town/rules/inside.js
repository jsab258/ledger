// A day inside is a day as well. The door is shut, but whoever wants something of him knows where he sits: in the afternoon somebody is let in to him, every
// day somebody else, and brings a thing that only he can answer. The sergeant has work for whoever would like to be out sooner. And in the evening there is
// whoever has the watch. Who comes is read off what stands between them: money that he owes, a deed of his, a car that nobody drives, somebody who likes him.
// Owns: inside (this stay, who has been let in to him, which scenes have been and when, who drives his car).
import { DAY, dayOf, minOf } from './time.js';
import { note, use, chance, plan } from './record.js';
import { where, alive, asleep, send, hold as holdUp } from './people.js';
import { like, refuses } from './bonds.js';
import { move, owe, debt, lower, worth, out } from './purse.js';
import { metres } from './map.js';
import * as M from './memory.js';
import * as T from './things.js';
import * as Me from './me.js';
import * as Th from './threads.js';
import * as Dd from './deeds.js';
import { knowsOther, takeOther } from './law.js';
import { inPlay } from './known.js';
const me0 = (D) => D.roles.me, N = (D) => D.inside.n, S = (D) => D.roles.station, officer = (D, p) => D.roles.officers.includes(p) || p === D.roles.detective;
const shut = (W, D, e) => W.me.where.at === S(D) && W.me.where.act === 'in custody' && W.inside.e === e;
export function start(W) { if (W.weeks) W.inside = { e: null, seen: {}, used: {}, days: {}, wheel: null }; }
// the hours that a stay has: one in the afternoon, one in the evening, and the morning on which somebody is wanted for the corridor
function daysIn(W, D, a) {
  if (!W.inside || a.hours < N(D).least) return; const n = N(D), end = a.from + a.hours * 60, x = W.log[W.index[a.e]]; W.inside.e = a.e;
  for (let d = dayOf(a.from); d <= dayOf(end); d++) {
    const v = d * DAY + n.visit + Math.round(n.spread * chance(W, `visit|${a.e}|${d}`)), k = d * DAY + n.night + Math.round(n.nights * chance(W, `watch|${a.e}|${d}`)), w = d * DAY + n.work;
    if (v > a.from + n.after && v < end - 60) plan(W, v, 'inside.visit', { key: `${a.e}|${d}`, e: a.e }); if (k > a.from + n.after && k < end - 60) plan(W, k, 'inside.watch', { key: `${a.e}|${d}`, e: a.e }); if (x?.k === 'sentence' && w > a.from && w < end - 1300 && !W.agenda.some((q) => q.run === 'inside.work' && q.a.e === a.e)) plan(W, w, 'inside.work', { key: a.e, e: a.e });
  }
}
// ---- who has a reason to ask for him at the counter ----
const FOR = {
  hand: (W, D) => D.ids.filter((p) => W.hisMan?.(W, D, p)).map((p) => ({ p, q: p })),
  warm: (W, D) => D.ids.filter((p) => W.regard[p] >= 0.35 && D.people[p].kind !== 'rival_man').map((p) => ({ p })),
  true: (W, D) => D.ids.filter((p) => W.regard[p] >= 0.35 && D.people[p].kind !== 'rival_man').flatMap((p) => { const h = (W.holds[p] ?? []).filter((q) => { const x = W.deeds[q.d]; return x.by === me0(D) && q.how !== 'did' && x.on !== p && q.who >= 3 && !x.settled && x.sev >= 0.35 && W.now - x.m < 20 * DAY && W.mayRaise(W, D, p, q.d) !== false; }).sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev || (x.d < y.d ? -1 : 1))[0]; return h ? [{ p, deed: h.d }] : []; }),
  owed: (W, D) => W.debts.filter((d) => d.open && d.who === me0(D) && D.people[d.to] && d.pence >= 500 && worth(W) >= d.pence).map((d) => ({ p: d.to, f: { pence: d.pence, debt: d.id } })),
  lost: (W, D) => D.ids.flatMap((p) => { const h = (W.holds[p] ?? []).filter((q) => { const x = W.deeds[q.d]; return x.by === me0(D) && x.on === p && q.who === 4 && !x.settled && x.sev < 0.8 && W.now - x.m < 20 * DAY && W.mayRaise(W, D, p, q.d) !== false; }).sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev || (x.d < y.d ? -1 : 1))[0]; return h ? [{ p, deed: h.d }] : []; }),
  law: (W, D) => { const h = knowsOther(W, D), z = h && W.deeds[h.d], x = W.log[W.index[W.inside.e]]; return h && x?.k === 'sentence' && W.now - z.m < 10 * DAY && !where(W, D, z.by).kept ? [{ p: D.roles.detective, q: z.by, deed: h.d, f: { odeed: h.d } }] : []; },
  next: (W, D) => { const l = T.held(W, me0(D)).filter((q) => q.d && W.deeds[q.d]); return D.ids.filter((p) => metres(D, D.people[p].home, D.roles.office) < 260 && W.regard[p] >= 0).map((p) => { const t = l.find((q) => !W.face || W.mayRaise(W, D, p, q.d) !== false); return { p, f: t ? { hot: t.what, hotdeed: t.d } : {} }; }); },
  work: (W, D) => [{ p: D.roles.custody }], watch: (W, D) => D.roles.officers.filter((p) => p !== D.roles.custody || !here(W, D).length).map((p) => ({ p })),
  paper: (W, D) => (Object.values(W.why?.list ?? {}).some((z) => z.as === 'police' && !z.got && z.p && W.law.signed.some((s) => s.d === z.d) && !W.deeds[z.d]?.settled) ? FOR.watch(W, D) : []),
};
const here = (W, D) => D.roles.officers.filter((p) => p !== D.roles.custody && where(W, D, p).at === S(D) && !asleep(W, D, p));
const may = (W, D, p, on1) => p && p !== me0(D) && alive(W, p) && !where(W, D, p).kept && (on1 ? where(W, D, p).at === S(D) && !asleep(W, D, p) : !officer(D, p) || p === D.roles.detective) && !refuses(W, p) && !(W.inside.seen[p] > W.now - N(D).again * DAY);
function wants(W, D, kinds, on1) {
  const K = inPlay(W, D) ?? {}, l = []; for (const r of D.inside.rows) { if (!kinds.includes(r.for) || (W.inside.days[r.id] ?? []).filter((m) => m > W.now - 7 * DAY).length > 1) continue; for (const c of FOR[r.for](W, D)) if (may(W, D, c.p, on1) && Th.fits(W, D, c.p, r.who)) l.push({ row: r.id, ...c, w: r.w * (0.5 + chance(W, `in|${r.id}|${c.p}|${dayOf(W.now)}`)) + 0.4 * (K[c.p] ?? 0) - 1.3 * (W.inside.used[r.id] ?? 0) }); }
  // whoever likes him, or works for him, may come for no reason of his own: he asks what is to be done
  if (!on1) for (const p of D.ids) if (may(W, D, p) && (W.hisMan?.(W, D, p) || W.regard[p] >= 0.4) && D.people[p].kind !== 'rival_man' && W.bars.rang !== p) l.push({ row: null, p, w: 0.3 + 0.7 * chance(W, `asks|${p}|${dayOf(W.now)}`) + 0.4 * W.regard[p] - 0.8 * (W.inside.used.asks ?? 0) });
  return l.sort((a, b) => b.w - a.w || (`${a.row}${a.p}` < `${b.row}${b.p}` ? -1 : 1));
}
const again = (W, a, run) => { if ((a.t ?? 0) < 8) plan(W, W.now + 12, run, { ...a, t: (a.t ?? 0) + 1 }); };
const opens = (W, D, c) => { const r = D.inside.rows.find((q) => q.id === c.row), end = W.me.until, f = { out: end, early: evening(W, D), ...c.f }; W.inside.seen[c.p] = W.now; W.inside.used[c.row] = (W.inside.used[c.row] ?? 0) + 1; (W.inside.days[c.row] ??= []).push(Math.round(W.now)); use(W, `inside.${c.row.slice(3)}`); const t = Th.opens(W, D, r, { p: c.p, q: c.q ?? null, deed: c.deed ?? null }, true, { inside: true, f }); Th.asks(W, D, t, r.s['1'], c.p, undefined, S(D)); };
const evening = (W, D) => { void D; const at = dayOf(W.me.until - 1) * DAY - DAY + 1080; return at > W.now + 420 ? at : dayOf(W.now) * DAY + 1260; };
export const RUN = {
  'inside.visit': (W, D, a) => { if (!shut(W, D, a.e) || W.me.until - W.now < 110) return; if (W.ask) { again(W, a, 'inside.visit'); return; } let n = 0; for (const c of wants(W, D, ['hand', 'warm', 'true', 'owed', 'lost', 'law', 'next'])) { if (n++ > 7) return; const at = where(W, D, c.p).at === S(D), arr = at ? W.now + 1 : send(W, D, c.p, S(D), W.now + 5, 25, 'is let in to him', 70); if (arr == null) continue; plan(W, arr + 1, c.row ? 'inside.sits' : 'bars.sits', c.row ? { key: a.key, e: a.e, c } : { key: a.key, e: a.e, p: c.p, t: 0 }); if (!c.row) { W.inside.seen[c.p] = W.now; W.inside.used.asks = (W.inside.used.asks ?? 0) + 1; use(W, 'inside.asks'); } return; } },
  'inside.sits': (W, D, a) => { const c = a.c; if (!shut(W, D, a.e) || where(W, D, c.p).at !== S(D) || asleep(W, D, c.p)) return; if (W.ask) { holdUp(W, D, c.p, W.now + 16, 'waits to be let in'); again(W, a, 'inside.sits'); return; } if (c.f?.debt && !debt(W, c.f.debt)?.open) return; if (c.deed && c.row === 'in.name' && where(W, D, c.q).kept) return; opens(W, D, c); },
  'inside.watch': (W, D, a) => { if (!shut(W, D, a.e)) return; if (W.ask) { again(W, a, 'inside.watch'); return; } const c = wants(W, D, ['watch', 'paper'], true)[0]; if (c) opens(W, D, c); else again(W, a, 'inside.watch'); },
  'inside.work': (W, D, a) => { if (!shut(W, D, a.e) || W.me.until - W.now < 1200) return; if (W.ask) { again(W, a, 'inside.work'); return; } const c = wants(W, D, ['work'], true)[0]; if (c) opens(W, D, c); else again(W, a, 'inside.work'); },
  // what his car has brought in the meantime: half for whoever sat at the wheel
  'inside.wheel': (W, D, a) => { if (Me.held(W)) { plan(W, W.me.until + 25, 'inside.wheel', a); return; } if (!alive(W, a.p)) return; const days = Math.max(0.5, (W.now - a.m) / DAY), all = Math.round(days * N(D).wheel * (0.7 + 0.6 * chance(W, `wheel|${a.e}`)) / 50) * 50, his = Math.round(all / 100) * 50; move(W, { r: 'inside.wheel', k: 'in.takings', who: a.p, to: me0(D), at: null, n: { pence: all, his }, b: [a.e], v: 1 }, [['town', 'tin', his], ['town', 'p:' + a.p, all - his]]); use(W, 'inside.wheel'); },
  'inside.key': (W, D, a) => { const p = a.p, at = D.roles.flat; if (!alive(W, p) || where(W, D, p).at !== at) return; holdUp(W, D, p, W.now + 8, 'mops the floor'); const t = a.t && T.held(W, me0(D)).find((q) => q.d === a.t), e = note(W, { r: 'inside.key', k: t ? 'in.finds' : 'in.dry', who: p, to: me0(D), at, n: t ? { deed: t.d } : {}, b: [a.e], v: t ? 0 : 1 }); if (t && !M.has(W, p, t.d)) { M.learn(W, D, p, { d: t.d, how: 'read', from: p, at: null, sure: 0.8, who: 4, hop: 1, e }); /* it was in the paper, and here it lies */ use(W, 'inside.finds'); } },
};
// ---- what follows from an answer ----
const DOES = {
  wheel: (W, D, t, e) => plan(W, W.me.until + 25, 'inside.wheel', { key: e, e, p: t.p, m: W.now }),
  pays: (W, D, t, e) => { const d = debt(W, t.f.debt), l = d?.open && out(W, d.pence, 'p:' + t.p, { office: true, dirty: true, bank: true }); if (!l) return; const g = move(W, { r: 'inside.pays', k: 'pays.back', who: me0(D), to: t.p, n: { pence: d.pence }, b: [e, d.from], v: 0 }, l); if (g) { lower(W, d.id, d.pence, g); use(W, 'inside.pays'); } },
  owes: (W, D, t, e, x) => { owe(W, { who: me0(D), to: t.p, what: 'money', pence: x, why: 'his word to make it good', from: e }); use(W, 'inside.owes'); },
  firm: (W, D, t, e, x) => { for (const p of D.roles.firm) if (p !== t.p && alive(W, p)) plan(W, W.now + 1, 'hearsay.comes', { key: `${p}|${e}`, p, by: x, fear: 0, e, t: 0 }); },
  sooner: (W, D, t, e, when) => { const at = when === 'today' ? Math.max(W.now + 90, dayOf(W.now) * DAY + 1080) : t.f.early; W.lets(W, D, W.inside.e, at, e); },
  // whoever is named is taken in, and hears sooner or later from whom they had it
  names: (W, D, t, e) => { const x = W.deeds[t.deed], me = me0(D); if (!x) return; const told = Dd.newDeed(W, D, { k: 'named', by: me, on: t.q, at: S(D), sev: 0.48, e, quiet: 1 }); M.learn(W, D, t.p, { d: t.deed, how: 'told', from: me, at: S(D), sure: 0.9, who: 4, e }); takeOther(W, D, x, e); W.informed?.(W, D, t.q, e); if (chance(W, `named|${told}`) < 0.3 + 0.5 * D.people[D.roles.custody].temper.mouth) plan(W, W.now + 1500 + Math.round(chance(W, `when|${told}`) * 2 * DAY), 'inside.hears', { key: told, d: told, e, q: t.q }); use(W, 'inside.names'); },
  reads: (W, D, t, e) => { plan(W, W.now + 1, 'why.paper', { key: `book|${e}`, d: null, e, book: true }); use(W, 'inside.reads'); },
  key: (W, D, t, e) => { const at = D.roles.flat, arr = send(W, D, t.p, at, W.now + 8, 25, 'turns off a tap', 90); if (arr != null) plan(W, arr + 5, 'inside.key', { key: e, e, p: t.p, t: t.f.hotdeed }); },
};
// the sergeant on the day desk does not keep it to himself
RUN['inside.hears'] = (W, D, a) => { const c = D.roles.custody; if (!alive(W, a.q) || !M.has(W, D.roles.detective, a.d)) return; if (!M.has(W, c, a.d)) return; const at = where(W, D, a.q).at; if (at !== S(D) || where(W, D, c).at !== S(D)) { if ((a.n ?? 0) < 12) plan(W, W.now + 240, 'inside.hears', { ...a, n: (a.n ?? 0) + 1 }); return; } const e = note(W, { r: 'inside.hears', k: 'told.name', who: c, to: a.q, at, n: { deed: a.d }, knows: [a.d], b: [a.e], v: 0 }); M.learn(W, D, a.q, { d: a.d, how: 'told', from: c, at, sure: 0.9, who: 4, e }); like(W, a.q, -0.3, e); use(W, 'inside.hears'); };
export const WIRE = { daysIn, insideDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x) };
void minOf;

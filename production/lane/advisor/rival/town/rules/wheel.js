// What he sees from the wheel. Nobody is put there for him: he drives past, or stands on the rank, and whoever is there is there for a reason of his own. What
// makes it worth a look is what lies between them: money owed, a thing that was done, somebody who has seen it and stands beside a uniform, a man of his with a
// man of theirs, somebody before a door that is not his. He can stop, or he can drive on; either has its price, and most of it comes later.
// Owns: wheel (when which sight has been, and who it was; what he pays to stand on whose ground).
import { DAY, dayOf, minOf, clamp } from './time.js';
import { note, use, chance, plan, drop } from './record.js';
import { where, alive, asleep, send } from './people.js';
import { like } from './bonds.js';
import { move, debt, lower, owe, out } from './purse.js';
import { metres, isOpen, outdoors } from './map.js';
import * as M from './memory.js';
import * as T from './things.js';
import * as Me from './me.js';
import * as Th from './threads.js';
import * as Cr from './crew.js';
import * as Fa from './fares.js';
import { lendsHim } from './firm.js';
import { firmOf, nudge } from './rivals.js';
import { inPlay } from './known.js';
import { overLine } from './near.js';
const N = (D) => D.wheel.n, me0 = (D) => D.roles.me, xy = (D, p) => D.place[p]?.xy;
export function start(W) { if (W.weeks) W.wheel = { m: -DAY, days: {}, used: {}, seen: {}, toll: {}, free: {}, left: {}, stood: {}, marked: [] }; }
export const first = (W, D) => { if (W.wheel) plan(W, N(D).from * DAY + N(D).hours[0], 'wheel.looks', { key: 'looks' }); };
// where the car is at this minute, as the crow flies
export function whereabouts(W, D) {
  const s = W.me.segs.findLast((q) => q.a <= W.now + 0.01) ?? W.me.segs.at(-1); if (!s) return null; if (s.at) return D.place[s.at]?.off ? null : xy(D, s.at) ?? null;
  if (D.place[s.from]?.off || D.place[s.to]?.off) return null; const p = xy(D, s.from), q = xy(D, s.to); if (!p || !q) return null; const f = clamp((W.now - s.a) / Math.max(1, s.b - s.a), 0, 1); return [p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])];
}
// and whether he has his eyes free: on a road with nobody in the back, or on a rank
export function spot(W, D) {
  const s = W.me.segs.findLast((q) => q.a <= W.now + 0.01); if (!s || Me.held(W) || W.ask || W.me.steps[0]?.run === 'fares.paid') return null;
  if (s.at ? !/^waits on the (rank|radio)$/.test(W.me.where.act ?? '') || metres(D, s.at, W.me.carAt) > 45 : s.by !== 'car') return null; return whereabouts(W, D);
}
const by = (D, P, at, r) => { const q = xy(D, at); return !!q && !D.place[at].off && Math.hypot(q[0] - P[0], q[1] - P[1]) <= r; };
// who can be seen from there: whoever is out of doors not far off, and through a shop window whoever is close
const seen = (W, D, P) => D.ids.flatMap((p) => { if (p === me0(D) || !alive(W, p) || W.along?.[p]) return []; const w = where(W, D, p); if (!w.at || w.kept || D.place[w.at].off) return []; const o = outdoors(D, w.at); return by(D, P, w.at, o ? N(D).out : N(D).in) && (o || isOpen(D, w.at, W.now)) && !asleep(W, D, p) ? [{ p, at: w.at }] : []; });
const GOODS = /^(shoplift|till|window|radio|tyres|carlift|house|store|crate|lead|fire|pocket|brick|run|squeeze)$/, BLOWS = /^(beating|threat|mug)$/;
// what is about to be done there, by somebody who stands there already
const about = (W, D, P, kinds) => W.agenda.filter((e) => e.run === 'rivals.does' && kinds.test(e.a.kind) && e.at > W.now + 3 && e.at - W.now <= N(D).lurk && by(D, P, e.a.at, N(D).out) && where(W, D, e.a.by).at === e.a.at && !W.crew.men[e.a.by] && alive(W, e.a.by));
// what somebody holds against him: the gravest of it
const holds = (W, D, p, f) => (W.holds[p] ?? []).filter((h) => { const x = W.deeds[h.d]; return x.by === me0(D) && h.who === 4 && !x.settled && W.now - x.m < 14 * DAY && W.now - x.m > 300 && f(h, x) && W.mayRaise(W, D, p, h.d) !== false; }).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev || (a.d < b.d ? -1 : 1))[0]?.d;
const CARRY = { radio: 'under one arm, and a coat over it', shoplift: 'under one arm, and a coat over it', house: 'under one arm, and a coat over it', crate: 'on one shoulder' };
// who wears a uniform or sits at the station, and who belongs to one of the firms: with those it is another matter
const police = (D, p) => D.roles.officers.includes(p) || p === D.roles.detective, plain = (W, D, p) => !police(D, p) && D.people[p].kind !== 'officer' && !firmOf(W, D, p);
const person = (D, id) => (D.people[id] ? id : D.place[id]?.owner ?? null), other = (W, D, p, id) => { const q = person(D, id); return q && q !== p && q !== me0(D) && alive(W, q) ? q : null; };
// whose end of the Hook it is does not matter as long as they let him be: paid for the day, sent off by him, or friends with him
const calm = (W, k) => { const f = W.rivals.firms[k]; return f.fallen || !!W.rivals.allies[k] || Math.max(f.hold, f.truce) > W.now || W.wheel.free[k] > W.now; };
// how often he has said no to them in these seven days
const refused = (W, k) => (W.wheel.stood[k] ?? []).filter(([m]) => W.now - m < 7 * DAY);
const theirs = (W, D, k, p, at) => { const f = W.rivals.firms[k]; return { p, f: { again: refused(W, k).length || undefined, place: at, head: f.head, k, toll: Math.min(1600, W.wheel.toll[k] ?? 200) } }; };
const FOR = {
  lurks: (W, D, L, P) => about(W, D, P, GOODS).map((e) => ({ p: e.a.by, q: other(W, D, e.a.by, e.a.on ?? e.a.at), f: { place: e.a.at, aim: D.wheel.aims[e.a.kind], hour: e.at } })),
  waits: (W, D, L, P) => about(W, D, P, BLOWS).filter((e) => e.a.on && where(W, D, e.a.on).at === e.a.at).map((e) => ({ p: e.a.by, q: e.a.on, f: { place: e.a.at, hour: e.at, head: D.rivals.firms[firmOf(W, D, e.a.by)]?.head } })),
  law: (W, D, L) => L.filter((z) => police(D, z.p)).flatMap((o) => L.filter((z) => z.at === o.at && !police(D, z.p) && !W.hisMan?.(W, D, z.p) && W.near?.p !== z.p).flatMap((z) => { const d = holds(W, D, z.p, (h, x) => ['saw', 'felt'].includes(h.how) && !h.hush && x.sev >= 0.3 && !x.signedBy?.includes(z.p) && !W.law.reports.some((r) => r.d === h.d && r.p === z.p)); return d ? [{ p: z.p, q: o.p, deed: d, f: { place: z.at } }] : []; })),
  near: (W, D, L) => { const p = W.near?.p, z = p && !W.near.lost && L.find((y) => y.p === p); return z ? L.filter((y) => y.at === z.at && y.p !== p && D.people[y.p].kind !== 'officer').flatMap((y) => { const d = holds(W, D, y.p, (h, x) => x.sev >= 0.35 && !M.has(W, p, h.d) && !overLine(W, D, x)); return d ? [{ p, q: y.p, f: { place: z.at, over: d } }] : []; }) : []; },
  owes: (W, D, L) => L.flatMap((z) => { const d = W.debts.filter((y) => y.open && y.who === z.p && y.to === me0(D) && y.what === 'money' && y.pence >= 500 && W.now - y.m > 2 * DAY).sort((a, b) => b.pence - a.pence || (a.id < b.id ? -1 : 1))[0]; return d && (W.money['p:' + z.p] ?? 0) >= 500 ? [{ p: z.p, from: d.from, f: { place: z.at, owed: d.pence, since: d.m, debt: d.id } }] : []; }),
  hurt: (W, D, L) => L.filter((z) => plain(W, D, z.p)).flatMap((z) => { const d = holds(W, D, z.p, (h, x) => x.on === z.p && (x.lvl ?? 0) >= 2); return d ? [{ p: z.p, deed: d, f: { place: z.at } }] : []; }),
  shut: (W, D, L, P) => Object.keys(D.place).flatMap((at) => { const q = D.place[at].owner; if (!q || !D.people[q] || q === me0(D) || !alive(W, q) || !W.knows[q] || W.regard[q] < 0.05 || !by(D, P, at, 60) || !isOpen(D, at, W.now)) return []; const w = where(W, D, q); return w.kept && /hurt|laid|nfirmary|ill/.test(w.act ?? '') && !(W.weeks && W.log.findLast((e) => e.m > W.now - 2 * DAY && e.at === at && e.who === me0(D))) ? [{ p: q, gone: true, f: { place: at, ill: w.at === D.roles.infirmary || undefined } }] : []; }),
  thing: (W, D, L) => Object.values(W.things).flatMap((t) => { const x = t.d && W.deeds[t.d], z = x && !t.gone && CARRY[x.k] && t.at === 'with him' && t.by !== me0(D) && W.now - x.m < 5 * DAY && L.find((y) => y.p === t.by), q = z && other(W, D, z.p, t.owner ?? x.on ?? x.at); return z && q && t.worth >= 900 && !M.has(W, me0(D), t.d) ? [{ p: z.p, q, f: { place: z.at, what: t.what, how: CARRY[x.k], since: x.m, thing: t.id, hot: t.d, third: Math.max(200, Math.round(t.worth / 300) * 100) } }] : []; }),
  // he waits for a fare where one of the firms thinks that the road is theirs
  ground: (W, D, L) => { const at = W.me.where.at; if (!at) return []; return L.flatMap((z) => { const k = firmOf(W, D, z.p), f = k && W.rivals.firms[k]; return f && f.head !== z.p && !D.roles.firm.includes(z.p) && !W.crew.men[z.p] && !(W.weeks && kindly(W, D, z.p)) && f.rung <= 2 && !calm(W, k) && refused(W, k).length < 2 && D.rivals.firms[k].ground.includes(at) ? [theirs(W, D, k, z.p, at)] : []; }); },
  // what he has taken lies in the boot, and there stands a uniform
  hot: (W, D, L) => { const h = T.held(W, me0(D)).filter((t) => t.at === 'with him' && (t.worth ?? 0) >= 400).sort((a, b) => b.worth - a.worth)[0]; return h ? L.filter((z) => police(D, z.p)).map((z) => ({ p: z.p, f: { place: z.at, what: h.what, thing: h.id } })) : []; },
  // a man of his with one of theirs: mostly it is nothing, and he cannot know that
  man: (W, D, L) => L.filter((z) => W.hisMan?.(W, D, z.p) && metres(D, z.at, D.roles.office) > 60 && ((W.foe?.plan?.id === 'man' && W.foe.plan.man === z.p) || chance(W, `talk|${z.p}|${Math.floor(dayOf(W.now) / 4)}`) < 0.22)).flatMap((z) => L.filter((y) => y.at === z.at && !W.crew.men[y.p]).flatMap((y) => { const k = firmOf(W, D, y.p); return k && y.p !== z.p && !D.roles.firm.includes(y.p) && !W.rivals.firms[k].fallen && W.rivals.firms[k].rung >= 1 && W.rivals.firms[k].head !== y.p ? [{ p: z.p, q: y.p, f: { place: z.at, head: W.rivals.firms[k].head, crew: W.crew.men[z.p]?.wage ? true : undefined } }] : []; })),
};
// everything worth a look at this minute, whether it is his turn or not
export const sights = (W, D) => { const P = spot(W, D); if (!P) return []; const L = seen(W, D, P); return D.wheel.rows.filter((r) => FOR[r.for]).flatMap((r) => FOR[r.for](W, D, L, P).map((c) => ({ r, c }))); };
// whoever owes him something, is paid by him or likes him, does not come over to ask whose road it is
const kindly = (W, D, p) => W.regard[p] >= 0.3 || W.debts.some((d) => d.open && d.what === 'favour' && d.who === p && d.to === me0(D)) || Object.values(W.rivals.turned ?? {}).some((z) => z.p === p);
// there it is, and he has to do something about it, or nothing
// the same thing on the road comes twice within a week, not a third time
const worn = (W, id) => (W.wheel.used[id] ?? []).filter((m) => m > W.now - 7 * DAY).length >= 2;
// what somebody has held up to him already, or three others have, he is not shown from the wheel as well
const itsDeed = (c) => c.deed ?? c.f?.deed ?? c.f?.over, again = (W, D, c) => { const d = itsDeed(c); return !!W.weeks && !!W.deeds[d] && (!!W.face?.back[d]?.[c.p] || W.mayRaise?.(W, D, c.p, d) === false); };
function shows(W, D, r, c) {
  { const d0 = itsDeed(c); if (W.weeks && W.deeds[d0] && W.mayRaise?.(W, D, c.p, d0, true)) W.heldUp?.(W, D, c.p, d0); }
  const Z = W.wheel, d = dayOf(W.now); Z.m = W.now; Z.days[d] = (Z.days[d] ?? 0) + 1; (Z.used[r.id] ??= []).push(Math.round(W.now)); Z.seen[c.p] = Math.round(W.now); Th.noted(W, c.p); use(W, `wheel.${r.for}`);
  const t = Th.opens(W, D, r, { p: c.p, q: c.q ?? null, deed: c.deed ?? null }, true, { f: Object.fromEntries(Object.entries(c.f).filter(([, v]) => v !== undefined)) }); if (c.from && W.index[c.from] !== undefined) t.prev = c.from; Th.asks(W, D, t, r.s['1'], c.gone ? null : c.p, 'road');
  if (c.f.hot) M.learn(W, D, me0(D), { d: c.f.hot, how: 'read', from: c.p, at: null, sure: 0.75, who: 4, hop: 1, e: t.e }); /* it was taken from somebody, and there it goes */
}
// each firm has its own way of saying it a third time
function marks(W, D, a, e) {
  const [pence, mins] = D.wheel.marks[a.k], l = out(W, pence, 'town', { office: true }), b = { r: 'wheel.marks', k: 'wl.marks', who: me0(D), to: null, at: a.at, n: { place: a.at, how: a.k, pence: l ? pence : undefined }, b: [e], v: 2 }; if (l) move(W, b, l); else note(W, b);
  W.wheel.marked.push(Math.round(W.now)); W.wheel.left[a.k] = dayOf(W.now) + 2; /* for some days he has had enough of that end */ const { end, ...q } = W.me.plan; Me.set(W, 'plan', q); Me.stay(W, mins, 'sees to the car'); use(W, 'wheel.marks');
}
export const RUN = {
  'wheel.looks': (W, D) => {
    const n = N(D), x = minOf(W.now), Z = W.wheel, d = dayOf(W.now); plan(W, x + n.every > n.hours[1] ? (d + 1) * DAY + n.hours[0] : W.now + n.every, 'wheel.looks', { key: 'looks' });
    const z = W.choices.findLast((c) => c[1] !== 'free'), dull = z && W.now - z[0] >= n.dull; /* nothing has come up for a long while: he looks about him sooner */ if (W.spareNow?.(W)) return; if (W.now - Z.m < (dull ? n.dull : n.gap) || (Z.days[d] ?? 0) >= n.day + (dull ? 1 : 0) || W.nextWord(W) - W.now < n.sleeps) return; if (z && W.now - z[0] < 25) return; if (W.agenda.some((q) => q.run === 'fares.on' && q.a.who && q.at - W.now < 40)) return; /* somebody waits for him by name */ const K = inPlay(W, D) ?? {}, l = [];
    for (const { r, c } of sights(W, D)) { if (worn(W, r.id) || again(W, D, c)) continue; if ((Z.used[r.id]?.at(-1) ?? -1e9) > W.now - (r.rest ?? n.row) * DAY) continue; if (!((Z.seen[c.p] ?? -1e9) > W.now - n.person * DAY)) l.push({ r, c, w: r.w * (0.5 + chance(W, `wheel|${r.id}|${c.p}|${d}`)) + 0.4 * (K[c.p] ?? 0) - 0.15 * (Z.used[r.id]?.length ?? 0) }); }
    const b = l.sort((a, c) => c.w - a.w || (`${a.r.id}${a.c.p}${a.c.q}` < `${c.r.id}${c.c.p}${c.c.q}` ? -1 : 1))[0]; if (!b) return;
    shows(W, D, b.r, b.c);
  },
  // he stands where the better fares are, and it is noticed: one of them comes over and asks
  'wheel.comes': (W, D, a) => {
    const end = W.me.plan?.end, f = W.rivals.firms[a.k]; if (!end || end.at !== a.at || Me.held(W) || calm(W, a.k)) return; const later = () => { if (a.n < 9) plan(W, W.now + 13, 'wheel.comes', { ...a, n: a.n + 1 }); };
    if (W.weeks && W.me.steps.some((s) => s.run && !/^(fares|wheel)\./.test(s.run))) { later(); return; } /* he has come about something, and does that first */
    const no = refused(W, a.k); if (no.length >= 2) { if (W.me.where.at !== a.at || W.ask) { later(); return; } marks(W, D, a, no.at(-1)[1]); return; } /* twice is enough: after that nobody asks him any more */
    if ((W.wheel.used['wl.ground'] ?? []).filter((m) => W.now - m < 7 * DAY).length >= 3) { use(W, 'wheel.letbe'); return; } /* that they know by now */
    if (a.p && where(W, D, a.p).at === a.at) { if (W.me.where.at !== a.at || W.ask || W.nextWord(W) - W.now < 15) { later(); return; } if (worn(W, D.wheel.rows.find((r) => r.for === 'ground').id)) return; shows(W, D, D.wheel.rows.find((r) => r.for === 'ground'), theirs(W, D, a.k, a.p, a.at)); return; }
    if (W.me.where.at !== a.at) { later(); return; } const l = [...f.men, f.lieutenant].filter((p) => p && alive(W, p) && !W.crew.men[p] && !(W.weeks && kindly(W, D, p)) && !where(W, D, p).kept && where(W, D, p).at && !asleep(W, D, p)).sort((p, q) => chance(W, `goes|${p}|${dayOf(W.now)}`) - chance(W, `goes|${q}|${dayOf(W.now)}`));
    for (const p of l) { const arr = where(W, D, p).at === a.at ? W.now + 1 : send(W, D, p, a.at, W.now + 8, 45, 'has a look at who stands there', 60); if (arr == null) continue; plan(W, Math.max(arr, W.now + 1), 'wheel.comes', { ...a, p, n: 0 }); use(W, 'wheel.comes'); return; } use(W, 'wheel.nobodycomes');
  },
  // he has sat there until it was done, or until nothing came of it
  'wheel.saw': (W, D, a) => { const me = me0(D), x = Object.values(W.deeds).find((z) => z.by === a.p && z.at === a.at && Math.abs(z.m - a.hour) <= 1), T1 = x && T.ofDeed(W, x.id).reduce((s, t) => s + (t.worth ?? 0), 0); if (Me.held(W)) return; const P = whereabouts(W, D), away = !P || !by(D, P, a.at, 130);
    const e = note(W, { r: 'wheel.saw', k: away ? 'wl.missed' : x ? 'wl.saw' : 'wl.nothing', who: me, to: null, at: null, n: { deed: away ? undefined : x?.id, q2: a.p, place: a.at, share: a.share || undefined }, b: [a.e, away ? null : x?.e], c: ['p:' + me, 'p:' + a.p], v: 1 }); if (!x || away) { use(W, away ? 'wheel.missed' : 'wheel.nothing'); return; }
    if (!M.has(W, me, x.id)) M.learn(W, D, me, { d: x.id, how: 'saw', from: me, at: null, sure: 0.95, who: 4, e }); use(W, 'wheel.saw'); if (!a.share) return;
    const pence = clamp(Math.round(((T1 || 0) + (x.loss ?? 0)) * N(D).share / 100) * 100, 200, 3000), has = W.money['p:' + a.p] ?? 0;
    if (has >= pence) move(W, { r: 'wheel.share', k: 'wl.share', who: a.p, to: me, at: null, n: { pence, place: a.at }, b: [e], v: 1 }, [['p:' + a.p, 'pocket', pence]]); else owe(W, { who: a.p, to: me, what: 'money', pence, why: 'his share', from: note(W, { r: 'wheel.share', k: 'wl.later', who: a.p, to: me, at: null, n: { sum: pence, place: a.at }, b: [e], v: 1 }) });
    if (a.q && alive(W, a.q) && chance(W, `hears|${e}`) < 0.4) plan(W, W.now + 60, 'hearsay.comes', { key: `${a.q}|${e}`, p: a.q, by: -0.25, fear: 0, e, t: 0 }); use(W, 'wheel.share'); },
  'wheel.till': (W, D, a) => { if (!alive(W, a.p)) return; const e = note(W, { r: 'wheel.till', k: 'wl.till', who: a.p, to: me0(D), at: null, n: { place: a.at }, b: [a.e], v: 1 }); like(W, a.p, 0.14, e); use(W, 'wheel.till'); },
  // whoever has been spared something hears by the next morning who it was
  'wheel.thanks': (W, D, a) => { const p = a.p, w = alive(W, p) && where(W, D, p); if (!w || w.kept) return; if (!w.at || asleep(W, D, p)) { if (a.n < 5) plan(W, W.now + 60, 'wheel.thanks', { ...a, n: a.n + 1 }); return; } const e = note(W, { r: 'wheel.thanks', k: 'wl.thanks', who: p, to: me0(D), at: w.at, n: { of: a.of, place: a.place, phone: 'rings' }, b: [a.e], v: 0 }); like(W, p, 0.1, e); W.wordTo?.(W, D, { e, p, quiet: true }); use(W, 'wheel.thanks'); },
  'wheel.asks': (W, D, a) => { const me = me0(D), p = a.p; if (!alive(W, p) || Me.held(W)) return; const w = where(W, D, p), told = W.law.reports.some((r) => r.p === p && r.d === a.d); if (w.at !== a.at || w.kept) { note(W, { r: 'wheel.asks', k: 'wl.gone', who: me, to: null, at: null, n: { of: p, place: a.at }, b: [a.e], c: ['p:' + p], v: 1 }); use(W, 'wheel.gone'); return; }
    const says = W.regard[p] < 0.05 ? 'silent' : told ? 'yes' : 'no', e = note(W, { r: 'wheel.asks', k: 'wl.said', who: p, to: me, at: w.at, n: { said: says, q: a.q, phone: 'road' }, b: [a.e], v: 1 }); like(W, p, says === 'no' ? 0.02 : -0.02, e); if (says === 'no' && M.has(W, p, a.d) && chance(W, `asked|${a.e}`) < 0.3 + 0.6 * W.regard[p]) M.hush(W, p, a.d, e); use(W, 'wheel.asks'); },
  'wheel.brings': (W, D, a) => { const d = debt(W, a.debt), p = a.p, g = D.people[p].temper; if (!d?.open || !alive(W, p) || where(W, D, p).kept) return; const y = Math.min(d.pence, W.money['p:' + p] ?? 0); if (y < 300 || chance(W, `brings|${a.e}`) > 0.35 + 0.45 * g.law + 0.4 * W.regard[p] - 0.5 * g.greed) { use(W, 'wheel.keeps'); return; } const e = move(W, { r: 'wheel.brings', k: 'wl.brings', who: p, to: me0(D), at: null, n: { pence: y }, b: [a.e, d.from], v: 1 }, [['p:' + p, 'tin', y]]); if (e) { lower(W, d.id, y, e); use(W, 'wheel.brings'); } },
  'wheel.evening': (W, D, a) => { const p = a.p; if (!alive(W, p) || where(W, D, p).kept || !where(W, D, p).at || asleep(W, D, p)) return; if (tells(W, D, p, a.e, 0.3)) return; const e = note(W, { r: 'wheel.evening', k: 'wl.tells', who: p, to: me0(D), at: where(W, D, p).at, n: { about: pickOf(W, D, a.e), q: a.q, phone: 'rings' }, b: [a.e], v: 0 }); W.wordTo?.(W, D, { e, p, quiet: true }); use(W, 'wheel.evening'); },
};
const pickOf = (W, D, k) => D.wheel.abouts[Math.floor(chance(W, `about|${k}`) * D.wheel.abouts.length)];
// if there is something in it, whoever likes him well enough says so: what the others have offered, and what for
const tells = (W, D, p, e, least) => { const P = W.foe?.plan; if (P?.id !== 'man' || P.man !== p || W.regard[p] < least) return false; const of = W.foeNews?.(W, P.n); if (!of) return false; W.foeHears(W, D, P.n, p, of, e); use(W, 'wheel.tells'); return true; };
const off = (W, t) => drop(W, (z) => z.run === 'rivals.does' && z.a.by === t.p && z.at === t.f.hour), stay = (W, mins) => { if (mins > 0 && !Me.longer(W, mins)) Me.stay(W, mins, 'sits in the car'); };
const DOES = {
  borrow: (W, D, t, e) => { if (lendsHim(W, t.f.car, t.f.until)) { Me.stay(W, 15, 'waits for the car'); use(W, 'wheel.borrow'); } void e; },
  stands: (W, D, t, e) => { (W.wheel.stood[t.f.k] ??= []).push([Math.round(W.now), e]); nudge(W, D, t.f.k, 'sight', e); use(W, 'wheel.stands'); },
  toll: (W, D, t) => { W.wheel.toll[t.f.k] = t.f.toll * 2; W.wheel.free[t.f.k] = (dayOf(W.now) + 1) * DAY; use(W, 'wheel.toll'); },
  moves: (W, D, t) => { W.wheel.left[t.f.k] = dayOf(W.now); const p = W.me.plan; if (p?.end) { const { end, ...q } = p; Me.set(W, 'plan', q); } use(W, 'wheel.moves'); },
  passes: (W, D, t, e, how) => { if (chance(W, `stopped|${t.id}`) < how) plan(W, W.now + 1, 'law.stop', { key: t.id, o: t.p, why: 'cause', e }); use(W, 'wheel.passes'); },
  throws: (W, D, t, e) => { const z = W.things[t.f.thing]; if (z && !z.gone) T.lose(W, z.id, 'thrown away', e); use(W, 'wheel.throws'); },
  free: (W, D, t) => { W.wheel.free[t.f.k] = W.now + 14 * DAY; use(W, 'wheel.free'); },
  counter: (W, D, t, e) => { Me.steps(W, [{ go: t.f.place }, { stay: 85, why: 'stands behind the counter' }, { run: 'wheel.till', a: { p: t.p, at: t.f.place, e } }]); use(W, 'wheel.counter'); },
  stops: (W, D, t, e) => { off(W, t); if (t.q && alive(W, t.q) && chance(W, `thanks|${t.id}`) < N(D).thanks) plan(W, (dayOf(W.now) + 1) * DAY + 570 + Math.round(120 * chance(W, `when|${t.id}`)), 'wheel.thanks', { key: t.id, p: t.q, of: t.p, place: t.f.place, e, n: 0 }); use(W, 'wheel.stops'); },
  scares: (W, D, t) => { off(W, t); use(W, 'wheel.scares'); },
  watches: (W, D, t, e) => { stay(W, t.f.hour + 2 - W.now); plan(W, t.f.hour + 1, 'wheel.saw', { key: t.id, p: t.p, q: t.q, at: t.f.place, hour: t.f.hour, e }); use(W, 'wheel.watches'); },
  shares: (W, D, t, e) => { stay(W, t.f.hour + 2 - W.now); plan(W, t.f.hour + 1, 'wheel.saw', { key: t.id, p: t.p, q: t.q, at: t.f.place, hour: t.f.hour, e, share: true }); use(W, 'wheel.shares'); },
  asks: (W, D, t, e) => { stay(W, 22); plan(W, W.now + 21, 'wheel.asks', { key: t.id, p: t.p, q: t.q, d: t.deed, at: t.f.place, e }); },
  away: (W, D, t) => { send(W, D, t.p, D.roles.office, W.now + 20, 40, 'looks at a bill', 60); use(W, 'wheel.away'); },
  confesses: (W, D, t, e) => { const x = W.deeds[t.f.over]; if (!M.has(W, t.p, x.id)) M.learn(W, D, t.p, { d: x.id, how: 'told', from: me0(D), at: null, sure: 1, who: 4, hop: 1, e }); like(W, t.p, Math.round((0.06 - 0.16 * x.sev) * 100) / 100, e); use(W, 'wheel.confesses'); },
  pays: (W, D, t, e, how) => { const d = debt(W, t.f.debt); if (!d?.open) return; const want = how === 'half' ? Math.round(d.pence / 200) * 100 : d.pence, y = Math.min(want, W.money['p:' + t.p] ?? 0); if (y <= 0) return; const g = move(W, { r: 'wheel.pays', k: 'wl.pays', who: t.p, to: me0(D), at: null, n: { pence: y, rest: (how === 'half' && y === want && d.pence > y) || undefined, short: y < want || undefined }, b: [e, d.from], v: 1 }, [['p:' + t.p, 'pocket', y]]); if (!g) return; lower(W, d.id, how === 'half' && y === want ? d.pence : y, g); use(W, 'wheel.pays'); },
  brings: (W, D, t, e) => plan(W, (dayOf(W.now) + 1 + Math.floor(2 * chance(W, `day|${t.id}`))) * DAY + 620 + Math.round(400 * chance(W, `hour|${t.id}`)), 'wheel.brings', { key: t.id, p: t.p, debt: t.f.debt, e }),
  returns: (W, D, t, e) => { const z = W.things[t.f.thing]; if (z && !z.gone) T.lose(W, z.id, 'given back', e); use(W, 'wheel.returns'); },
  keeps: (W, D, t, e) => { const z = W.things[t.f.thing]; if (z && !z.gone) T.hand(W, z.id, me0(D), e); use(W, 'wheel.buys'); },
  names: (W, D, t, e) => { if (!M.has(W, t.q, t.f.hot)?.who) M.learn(W, D, t.q, { d: t.f.hot, how: 'told', from: me0(D), at: null, sure: 0.75, who: 4, hop: 2, e }); if (chance(W, `names|${t.id}`) < 0.45) plan(W, W.now + 600, 'hearsay.comes', { key: `${t.p}|${e}`, p: t.p, by: -0.2, fear: 0, e, t: 0 }); use(W, 'wheel.names'); },
  beside: (W, D, t, e) => { if (!tells(W, D, t.p, e, 0.1)) note(W, { r: 'wheel.beside', k: 'wl.beside', who: t.p, to: me0(D), at: where(W, D, t.p).at, n: { about: pickOf(W, D, e), q: t.q, phone: 'road' }, b: [e], v: 1 }); use(W, 'wheel.beside'); },
  evening: (W, D, t, e) => plan(W, Math.max(W.now + 90, dayOf(W.now) * DAY + 1170 + Math.round(60 * chance(W, `evening|${t.id}`))), 'wheel.evening', { key: t.id, p: t.p, q: t.q, e }),
  more: (W, D, t, e) => { const m = W.crew.men[t.p]; if (m?.wage) Cr.setMan(W, t.p, 'wage', m.wage + 500); else { const l = out(W, 500, 'p:' + t.p, { office: true, dirty: true }); if (l) move(W, { r: 'wheel.more', k: 'wl.gives', who: me0(D), to: t.p, at: null, n: { pence: 500, phone: 'road' }, b: [e], v: 0 }, l); } const P = W.foe?.plan; if (P?.id === 'man' && P.man === t.p) W.foeEased?.(W, P.n, 0.25, e); use(W, 'wheel.more'); },
};
// where the better fares are, whoever it belongs to: another end of the Hook every day
// his own car stands at the garage: whoever is at the wheel of another one could do without it for that long
const spare = (W, D) => { const own = W.firm.cars.find((c) => c.his), x = minOf(W.now), s = x >= 480 && x < 1080 ? 'day' : 'night'; if (!W.wheel || !W.me.nocar || W.banned?.(W) || !own || own.off < W.now + 120 || x < 420 || x > 1320) return null; const l = W.firm.cars.filter((c) => !c.his && c.off <= W.now && c[s] && D.people[c[s]] && alive(W, c[s]) && !where(W, D, c[s]).kept && !asleep(W, D, c[s])).sort((a, b) => W.regard[b[s]] - W.regard[a[s]] || (a.id < b.id ? -1 : 1)); return l.length ? { who: l[0][s], car: l[0].id, until: own.off } : null; };
export const OFFERS = [(W, D) => { const z = spare(W, D); return z && W.nextWord(W) - W.now > 90 ? [{ id: `take ${z.car} from ${z.who}`, do: 'wheel.borrow', a: z, f: { mins: 15, gain: 500, warm: -0.01, tag: 'work' } }] : []; }, (W, D) => { if (!W.wheel || W.me.nocar || W.wheel.marked.filter((m) => W.now - m < 7 * DAY).length >= 2) return []; const o = Fa.OFFERS.flatMap((g) => g(W, D)).find((z) => z.do === 'fares.work'); if (!o) return []; const l = Object.entries(D.wheel.ends).filter(([k]) => !W.rivals.firms[k].fallen && (W.wheel.left[k] ?? -1) < dayOf(W.now)).flatMap(([k, v]) => v.map(([at, why]) => ({ k, at, why }))).filter((z) => !(W.firm.heldRank?.[z.at] > W.now)); if (!l.length) return []; const z = l[Math.floor(chance(W, `end|${dayOf(W.now)}`) * l.length)], c = calm(W, z.k); return [{ id: 'stand at ' + z.at, do: 'wheel.rank', a: { until: o.a.until, end: { at: z.at, k: z.k } }, f: { mins: o.f.mins, gain: Math.round(o.f.gain * N(D).busy * 1.2), risk: c ? 0 : 0.06 + 0.5 * chance(W, `dares|${dayOf(W.now)}`), hurt: c ? 0 : 0.04, tag: 'bold' } }]; }];
export const DO = { 'wheel.borrow': (W, D, a, b) => { const r = D.wheel.rows.find((q) => q.id === 'wl.borrow'), t = Th.opens(W, D, r, { p: a.who, q: null, deed: null }, true, { f: { car: a.car, until: a.until } }); Th.asks(W, D, t, r.s['1'], a.who, 'radio'); use(W, 'wheel.borrows'); void b; }, 'wheel.rank': (W, D, a, b) => { Fa.DO['fares.work'](W, D, a, b); plan(W, W.now + 45 + Math.round(60 * chance(W, `comes|${Math.floor(W.now)}`)), 'wheel.comes', { key: 'comes', k: a.end.k, at: a.end.at, n: 0 }); use(W, 'wheel.rank'); } };
export const WIRE = { wheelCalm: calm, wheelDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x), /* a sight of weight has just been: no small thing beside it */ wheelBusy: (W, D) => !!W.wheel && W.now - W.wheel.m < N(D).quiet };

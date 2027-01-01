// What hangs over him is no secret in a small town. Whoever likes him and has heard of it has it on the mind when he looks in, or stops him in the
// street: offers to go round there and speak for him, lends towards it, sits in the office by night, stands up before the bench, goes from door to door
// with a sheet, has a word with somebody on the other side. And against a blow that has been promised for a night he can sit up himself, or set
// somebody there.
// Owns: stake.
import { DAY, dayOf, minOf, clamp } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan, put, openDue } from './record.js';
import { where, send, alive, asleep, hold, release } from './people.js';
import { move, out, onHim, spend } from './purse.js';
import { like, scare, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as C from './contest.js';
import * as Mt from './matters.js';
import * as Dd from './deeds.js';
import { knowsOf, asksNow } from './heads.js';
import { fits } from './threads.js';
import { firmOf } from './rivals.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, N = (D) => D.stake.n, T = (D, p) => D.people[p].temper, officer = (D, p) => D.roles.officers.includes(p), tied = (D, p, q) => D.tie[p]?.[q] ?? 0;
export const start = (W) => { if (on(W, 'weeks')) W.stake = { used: {}, days: [], met: {}, guard: null }; };
export const first = (W) => { if (W.stake) plan(W, 9 * 60 + DAY, 'stake.tick', { key: 'tick' }); };
// ---- what hangs over him, as far as he knows of it himself; what comes first stands first ----
const NIGHT = { 'put his window in': 'window', 'cut his tyres': 'tyres', 'take it back': 'takeback' }, vowOf = (W, q) => (q.vow && openDue(W, q.vow) ? W.dues[q.vow] : null), purse = (W) => onHim(W) + W.money.tin + (W.money.night ?? 0);
const memo = new WeakMap();
export function hangs(W, D) {
  const old = memo.get(W); if (old && old.m === W.now && old.n === W.log.length) return old.l; const me = me0(D), l = [], have = purse(W);
  for (const q of Mt.against(W, me)) { if (!alive(W, q.by) || officer(D, q.by) || !knowsOf(W, D, q)) continue; const u = vowOf(W, q), x = { q: q.by, id: q.id, d: q.d[0], by: u?.at }; if (u && NIGHT[u.a.mv]) l.push({ key: 'v.' + q.vow, what: 'vow', mv: u.a.mv, ...x }); if (q.price) l.push({ key: q.id, what: 'matter', pence: q.price, short: Math.max(0, q.price - have), ...x }); }
  const P = W.foe?.plan; if (P && (P.whole || P.known.length) && alive(W, P.head)) l.push({ key: 'p.' + P.n, what: 'plan', q: P.head, k: P.k, n: P.n, by: P.whole ? P.at : undefined });
  for (const u of Object.values(W.dues)) { if (u.by || u.at < W.now + 240) continue; if (u.what === 'court') l.push({ key: u.id, what: 'bench', at: u.at, due: u.id }); else if (u.what === 'hearing') l.push({ key: u.id, what: 'hearing', at: u.at, due: u.id }); else if (u.what === 'rent' && u.at - W.now < 3 * DAY) { const due = Math.round(D.t['econ.rent_pounds'] * 100); if (W.money.tin < due) l.push({ key: u.id, what: 'rent', pence: due, short: Math.max(0, due - have), by: u.at }); } }
  l.sort((a, b) => (a.by ?? a.at ?? 9e9) - (b.by ?? b.at ?? 9e9) || (a.key < b.key ? -1 : 1)); memo.set(W, { m: W.now, n: W.log.length, l }); return l;
}
// how the other one is to be taken: that lies in the temper, and whoever has known somebody for long knows it
const tipOf = (D, W, q) => { const t = T(D, q.by), l = [t.grudge >= 0.5 && t.greed < 0.6 ? 'own' : null, t.greed >= 0.6 ? 'haggle' : null, t.nerve < 0.35 ? 'threat' : null, 'time', 'haggle', 'own'].filter((k) => k && !q.said?.includes(k)); return l[0] ?? null; };
// what stands in such a scene; nothing when it does not fit this one, or has not come to their ears
function facts(W, D, p, h, r) {
  const f = { what: h.what, till: h.by, at: h.at }, q = h.id && W.matters[h.id], holds = h.d && M.has(W, p, h.d)?.who === 4; if (h.q === p) return null;
  switch (r.id) {
    case 'st.goes': case 'st.word': { const half = Math.round(h.pence / 200) * 100, can = half >= 500 && purse(W) >= half; if (!holds || (r.has === 'half') !== can || h.what !== 'matter' || h.pence < N(D).worth || (W.weeks && W.mayRaise?.(W, D, p, h.d) === false)) return null; const tip = tipOf(D, W, q); return tip ? { ...f, half, whole: h.pence || undefined, over: h.d, tip, near: tied(D, p, h.q) >= N(D).near || undefined } : null; }
    case 'st.lends': { const bank = W.weeks ? W.money.bank : 0, have = purse(W) + bank, want = h.short; if (!(want >= N(D).cost) || bank >= want) return null; const lend = Math.floor(Math.min(want * 1.15, 0.4 * (W.money['p:' + p] ?? 0), 12000) / 500) * 500; return lend >= Math.max(1000, want * 0.4) ? { ...f, short: h.pence, have, lend, part: Math.round(lend / 200) * 100 } : null; }
    case 'st.sits': return W.stake.guard && W.stake.guard.night >= dayOf(h.by) ? null : { ...f, mv: h.mv };
    case 'st.bench': return W.court?.for[p] || W.law.signed.some((s) => s.p === p) || p === W.near?.p ? null : f;
    case 'st.sheet': return W.hold.licence.sheet ? null : f;
    case 'st.others': { const k = D.ids.filter((o) => o !== h.q && alive(W, o) && D.people[o].kind === 'rival_man' && firmOf(W, D, o) === h.k && tied(D, p, o) >= N(D).near).sort((a, b) => tied(D, p, b) - tied(D, p, a) || (a < b ? -1 : 1))[0]; return k ? { ...f, k, n: h.n } : null; }
    case 'st.talk': return h.what === 'matter' || h.what === 'vow' ? (holds ? f : null) : f;
    default: return f;
  }
}
const inHours = (x, h) => x >= h[0] && x <= h[1];
// what somebody has on the mind of all that; at the minute at which he would be there
export function stakeFor(W, D, p, m = W.now) {
  const S = W.stake; if (!S || !D.people[p] || p === me0(D) || (W.regard[p] ?? 0) < N(D).like || !W.knows[p] || officer(D, p) || D.people[p].kind === 'rival_man' || firmOf(W, D, p) || S.met[p] > W.now - N(D).met || S.days.filter((z) => z > W.now - 7 * DAY).length >= N(D).week) return null;
  for (const h of hangs(W, D)) { let best = null; for (const r of D.stake.rows) { if (!r.for.includes(h.what) || S.used[`${h.key}|${r.id}`] || (r.rare && S.used[r.id] > W.now - r.rare * DAY) || (r.id === 'st.word' && S.used[`${h.key}|st.goes`]) || (r.id === 'st.goes' && S.used[`${h.key}|st.word`]) || (h.what === 'vow' && r.id === 'st.talk' && S.used[`${h.id}|st.talk`]) || (h.by ?? h.at ?? 9e9) < m + 120 || !inHours(minOf(m), r.s['1'].h) || !fits(W, D, p, r.who)) continue; const f = facts(W, D, p, h, r); if (!f) continue; const v = chance(W, `stake|${p}|${r.id}|${h.key}`) * r.w; if (!best || v > best[0]) best = [v, r, f]; } if (best) return [best[1], { p, q: h.q ?? null, deed: null, more: { stake: h.key, f: best[2], about: h.id ?? h.due ?? h.n } }]; }
  return null;
}
// is it still so when they stand before him?
const still = (W, D, t) => hangs(W, D).some((h) => h.key === t.stake);
const asked = (W, D, t) => { const S = W.stake; S.used[`${t.stake}|${t.row}`] = W.now; if (t.row === 'st.talk') { const h = hangs(W, D).find((z) => z.key === t.stake); if (h?.id) S.used[`${h.id}|st.talk`] = W.now; } S.used[t.row] = W.now; S.days.push(Math.round(W.now)); S.met[t.p] = W.now; use(W, 'stake.' + t.row.slice(3)); };
// ---- what comes of his answer ----
const evening = (W, key) => { const x = minOf(W.now), h = 1080 + 150 * chance(W, key); return x < h - 40 ? W.now - x + h : W.now - x + (x < 1230 ? x + 45 : DAY + 600); };
const DOES = {
  goes: (W, D, t, e, how) => plan(W, evening(W, `goes|${t.id}`), 'stake.speaks', { key: t.id, p: t.p, id: t.about, e, paid: how === 'half' && !W.log[W.index[e]].n.short ? t.f.half : undefined, n: 0 }),
  tip: (W, D, t, e) => { const q = W.matters[t.about]; if (q?.open) Mt.set(q, { soft: t.f.tip, softE: e }); },
  sits: (W, D, t, e, who) => { const u = W.dues[t.stake.slice(2)]; if (!u) return; sets(W, D, nightOf(u.at), { p: t.p, both: who === 'both' || undefined, id: t.about, mv: t.f.mv, e }); },
  stands: (W, D, t, e, how) => { const at = where(W, D, t.p).at === W.me.where.at ? W.me.where.at : null, ok = how === 'worth' || W.voucher(W, D, t.p, t.about, 'try'), z = note(W, { r: 'stake.stands', k: 'stake.stands', who: t.p, to: me0(D), at, n: { how: how === 'worth' ? 'worth' : ok ? 'yes' : 'no', hour: t.f.at }, b: [e], v: 1 }); W.voucher(W, D, t.p, t.about, ok ? how : 'no', z); },
  sheet: (W, D, t, e, far) => { const x = D.ids.filter((p) => p !== t.p && alive(W, p) && !officer(D, p) && D.people[p].kind !== 'rival_man' && W.regard[p] >= 0.12 && !refuses(W, p) && (far || metres(D, D.people[p].home, D.people[t.p].home) < 420)).length; W.sheetFor(W, { p: t.p, e, n: Math.round(x * (0.55 + 0.35 * chance(W, `sheet|${t.id}`))) }); },
  asks: (W, D, t, e, how) => plan(W, evening(W, `asks|${t.id}`), 'stake.hears', { key: t.id, p: t.p, k: t.f.k, n0: t.about, how, e, n: 0 }),
  whence: (W, D, t, e) => { const h = W.stake && hangs(W, D).find((z) => z.key === t.stake), g = h?.d && M.has(W, t.p, h.d), from = g && D.people[g.from] && g.from !== t.p && g.from !== me0(D) ? g.from : undefined; note(W, { r: 'stake.whence', k: 'stake.whence', who: t.p, to: me0(D), at: where(W, D, t.p).at === W.me.where.at ? W.me.where.at : null, n: { from }, c: from ? ['p:' + from] : undefined, b: [e], v: 1 }); },
};
// ---- somebody goes round there for him ----
export const RUN = {
  // the day before an hour, or on the day itself, somebody comes with it, if nobody has spoken of it since the morning
  'stake.tick': (W, D) => { plan(W, W.now + 50, 'stake.tick', { key: 'tick' }); const S = W.stake, x = minOf(W.now); if (x < 510 || x > 1240 || W.ask || S.days.at(-1) > W.now - N(D).every) return; const h = hangs(W, D)[0]; if (!h || ((h.by ?? h.at ?? 9e9) - W.now > 1.6 * DAY && chance(W, `tick|${dayOf(W.now)}`) < 0.6)) return; if (W.bringsUp?.(W, D)) use(W, 'stake.tick'); },
  'stake.speaks': (W, D, a) => {
    const q = W.matters[a.id], p = a.p, back = () => { if (a.paid && alive(W, p)) { const e = move(W, { r: 'stake.back', k: 'stake.back', who: p, to: me0(D), at: null, n: { pence: a.paid }, b: [a.e], v: 0 }, [['p:' + p, 'tin', a.paid]]); if (e) W.tellHim?.(W, D, e, p); } }; if (!alive(W, p) || where(W, D, p).kept) { back(); return; } if (!q?.open || !alive(W, q.by) || Object.values(W.dues).some((d) => !d.by && d.mt === q.id && ['the favour', 'the rest'].includes(d.what))) { back(); return; }
    const w = where(W, D, q.by), at = w.at, no = !at || w.kept || D.place[at].off || asleep(W, D, q.by) || asleep(W, D, p), here = !no && where(W, D, p).at === at, arr = no ? null : here ? W.now : send(W, D, p, at, W.now + 4, 15, 'has a word there for him', 110);
    if (arr == null) { if (a.n < 26) plan(W, W.now + 45, 'stake.speaks', { ...a, n: a.n + 1 }); else { const n = { how: 'back', brings: a.paid, pence: a.paid }, base = { r: 'stake.spoke', k: 'stake.spoke', who: p, to: q.by, at: null, n, b: [a.e], v: 0, mt: q.id }, e = (a.paid && move(W, base, [['p:' + p, 'tin', a.paid]])) || note(W, base); W.tellHim?.(W, D, e, p); } return; } plan(W, arr, 'stake.spoke', { ...a, at });
  },
  'stake.spoke': (W, D, a) => {
    const q = W.matters[a.id], p = a.p; if (!q?.open || !alive(W, p) || !alive(W, q.by) || where(W, D, p).at !== a.at || where(W, D, q.by).at !== a.at) { plan(W, W.now + 45, 'stake.speaks', { ...a, n: a.n + 1 }); return; }
    const o = q.by, t = T(D, o), c = chance(W, `spoke|${q.id}|${p}`), ok = clamp(0.42 + 0.35 * tied(D, p, o) + 0.12 * T(D, p).nerve - 0.35 * t.grudge - 0.25 * q.heat + (a.paid ? 0.2 + 0.35 * t.greed : 0) + 0.25 * (W.regard[p] ?? 0), 0.1, 0.92), pr = q.price, how = c < ok ? (a.paid ? 'square' : 'down') : a.paid ? 'part' : c > 0.88 ? 'worse' : 'no', price = how === 'down' ? Math.max(500, Math.round(pr * 0.65 / 100) * 100) : how === 'part' ? Math.max(500, pr - a.paid) : undefined, n = { how, deed: q.d[0], pence: a.paid, price, out: how === 'down' ? Math.round((dayOf(W.now) + 2) * DAY + 1140) : undefined }, base = { r: 'stake.spoke', k: 'stake.spoke', who: p, to: o, at: a.at, n, knows: [q.d[0]], c: ['p:' + me0(D)], b: [a.e, q.e], v: 0, mt: q.id };
    hold(W, D, o, W.now + 12, 'talks with somebody'); hold(W, D, p, W.now + 12, 'has a word there for him'); const e = a.paid ? move(W, base, [['p:' + p, 'p:' + o, a.paid]]) ?? note(W, base) : note(W, base); use(W, 'stake.spoke.' + how);
    if (how === 'square') Mt.shut(W, D, q, 'paid', e, 'square'); else if (how === 'down') { lifts(W, D, q, e, 'has given him time'); Mt.set(q, { price, heat: clamp(q.heat - 0.12) }); Mt.again(W, D, q, n.out); } else if (how === 'part') Mt.set(q, { price, heat: clamp(q.heat - 0.05) }); else if (how === 'worse') { Mt.set(q, { heat: clamp(q.heat + 0.12) }); if (!vowOf(W, q)) Mt.sooner(W, D, q, 8); } W.tellHim?.(W, D, e, p);
  },
  // and somebody sits with one of the others, and listens or speaks
  'stake.hears': (W, D, a) => {
    const P = W.foe?.plan, p = a.p, k = a.k; if (!P || P.n !== a.n0 || !alive(W, p) || !alive(W, k) || W.now > P.at - 60) return; const w = where(W, D, k), at = w.at, ok = at && !w.kept && !D.place[at].off && !asleep(W, D, k) && !asleep(W, D, p) && !where(W, D, p).kept, here = ok && where(W, D, p).at === at, arr = !ok ? null : here ? W.now : send(W, D, p, at, W.now + 4, 25, 'sits with somebody', 110);
    if (!here) { if (a.n < 20) plan(W, arr == null ? W.now + 45 : arr, 'stake.hears', { ...a, n: a.n + 1 }); return; }
    const c = chance(W, `hears|${P.n}|${p}`), more = a.how === 'listen' && c < 0.35 + 0.5 * T(D, k).mouth ? W.foeNews(W, P.n) : null, good = a.how === 'word' && c < clamp(0.35 + 0.4 * tied(D, p, k) - 0.2 * T(D, k).grudge + 0.15 * T(D, p).nerve, 0.12, 0.85), how = a.how === 'listen' ? (more != null ? 'hears' : 'nothing') : good ? 'word' : 'told', e = note(W, { r: 'stake.said', k: 'stake.said', who: p, to: k, at, n: { how, k, q: P.head, plan: P.id }, c: ['p:' + me0(D)], b: [a.e, P.e], v: 0 }); use(W, 'stake.said.' + how); if (how === 'word') W.foeEased(W, P.n, 0.35, e); if (how === 'told') W.foeEased(W, P.n, -0.15, e); if (more) W.foeHears(W, D, P.n, p, more, e); else W.tellHim?.(W, D, e, p);
  },
  // ---- the night in the office ----
  'stake.posts': (W, D, a) => { const g = W.stake.guard, at = D.roles.office; if (!g || g.e !== a.e || !g.p || !alive(W, g.p)) return; if (where(W, D, g.p).at !== at) send(W, D, g.p, at, W.now + 10, 170, 'sits in the dark', 90); else hold(W, D, g.p, W.now + 170, 'sits in the dark'); },
  'stake.sits': (W, D, a) => { const at = W.me.where.at, n = tonight(W), end = n * DAY + 25 * 60, g = W.stake.guard; if (at !== D.roles.office || end - W.now < 20) return; const e = note(W, { r: 'stake.sits', k: 'stake.sits', who: me0(D), to: null, at, n: { mv: a.mv }, b: [a.e, a.b], v: 1 }); W.stake.guard = { ...(g?.night === n ? g : { id: a.id, mv: a.mv }), night: n, me: e, e: g?.night === n ? g.e : e }; use(W, 'stake.sits'); Me.stay(W, end - W.now, 'sits in the dark'); },
  'stake.over': (W, D, a) => {
    const g = W.stake.guard; if (!g || g.night !== a.night) return; const at = D.roles.office, mine = g.me && W.me.where.at === at; if (g.done) return; g.done = 'nobody'; const him = g.p && alive(W, g.p) && where(W, D, g.p).at === at ? g.p : null;
    if (mine) note(W, { r: 'stake.over', k: 'stake.quiet', who: me0(D), to: null, at, n: { own: true }, b: [g.me], v: 1 }); else if (him) { const e = note(W, { r: 'stake.over', k: 'stake.quiet', who: him, to: null, at, c: ['p:' + me0(D)], b: [g.e], v: 0 }); W.tellHim?.(W, D, e, him); } if (g.both && !g.me && him) { const e = note(W, { r: 'stake.over', k: 'stake.alone', who: him, to: me0(D), at, c: ['p:' + me0(D)], b: [g.e], v: 0 }); like(W, him, -0.06, e); W.tellHim?.(W, D, e, him); use(W, 'stake.alone'); }
  },
};
// whoever had set an hour does not hold him to it any more
function lifts(W, D, q, e, why) { const u = vowOf(W, q); if (!u) return; note(W, { r: 'stake.lifts', k: 'lapses', who: q.by, to: me0(D), at: null, n: { why }, lifts: q.vow, b: [u.from, e], v: 0, mt: q.id }); Mt.set(q, { vow: null }); }
// the night that begins this evening, and the night on which it comes when an hour has gone by for nothing
const tonight = (W) => (minOf(W.now) < 300 ? dayOf(W.now) - 1 : dayOf(W.now)), nightOf = (m) => dayOf(m) + (minOf(m) > 1318 ? 1 : 0);
function sets(W, D, night, g) { W.stake.guard = { night, ...g }; plan(W, Math.max(W.now + 5, night * DAY + 1320), 'stake.posts', { key: g.e, e: g.e }); plan(W, night * DAY + 25 * 60 - 1, 'stake.over', { key: night, night }); use(W, 'stake.guard'); }
// what has been promised him for tonight by somebody who had set him an hour
function promised(W, D) {
  const n = tonight(W); for (const u of Object.values(W.dues)) { if (u.what !== 'vow' || u.to !== me0(D) || !NIGHT[u.a.mv] || nightOf(u.at) !== n) continue; const q = W.matters[u.a.id]; if (!q?.open || !alive(W, u.who) || (u.by && W.log[W.index[u.by]]?.k === 'lapses')) continue; return { id: q.id, mv: u.a.mv, who: u.who, e: u.from }; } return null;
}
export const OFFERS = [
  // he can sit up for it himself, or have somebody sit there
  (W, D) => { const S = W.stake, x = minOf(W.now), n = S && tonight(W); if (!S || Me.held(W) || !(x >= N(D).from && x <= 1400) || W.nextWord(W) < n * DAY + 25 * 60) return []; const h = promised(W, D), g = S.guard?.night === n ? S.guard : null; if (!h || g?.me || g?.done) return []; const l = [{ id: 'sit up in the office tonight', do: 'stake.sit', a: { p: h.who, id: h.id, mv: h.mv, e: h.e, with: g?.p }, f: { mins: 25 * 60 - x, risk: 0.1, gain: 2500, tag: 'bold' } }], man = !g && x <= N(D).night && W.stand?.(W, D); if (man && out(W, N(D).cost, 'p:' + man, { office: true, dirty: true })) l.push({ id: 'set a man in the office tonight', do: 'stake.man', a: { p: man, foe: h.who, id: h.id, mv: h.mv, e: h.e }, f: { mins: 3, gain: 1200, risk: -0.08, tag: 'send' } }); return l; },
];
export const DO = {
  'stake.sit': (W, D, a, b) => { const n = tonight(W); if (W.stake.guard?.night !== n) { W.stake.guard = { night: n, id: a.id, mv: a.mv, e: a.e }; plan(W, n * DAY + 25 * 60 - 1, 'stake.over', { key: n, night: n }); } const car = a.mv === 'cut his tyres' && !W.me.nocar && W.me.carAt && metres(D, D.roles.office, W.me.carAt) > 40; Me.steps(W, [...(car ? [{ go: W.me.carAt }] : []), { go: D.roles.office }, { run: 'stake.sits', a: { id: a.id, mv: a.mv, e: a.e, b } }]); },
  'stake.man': (W, D, a, b) => { const e = spend(W, { r: 'stake.man', k: 'stake.posts', who: a.p, to: me0(D), at: null, n: { pence: N(D).cost }, b: [a.e, b], v: 1 }, N(D).cost, 'p:' + a.p, { office: true, dirty: true }); if (!e) return; sets(W, D, tonight(W), { p: a.p, id: a.id, mv: a.mv, e }); Me.stay(W, 3, 'has a word'); },
};
// ---- somebody comes by night, and there is somebody there ----
const OPTS = (W, D, q) => [{ id: 'call out', f: { risk: 0.02, warm: 0.01, tag: 'mild' } }, ...(q ? [{ id: 'talk', f: { risk: 0.08, warm: 0.03, know: 0.2, tag: 'open' } }] : []), { id: 'let it happen', f: { gain: -3000, know: 0.6, tag: 'sly' } }, { id: 'take hold', f: { risk: 0.22, heat: 0.05, warm: -0.05, tag: 'violent' } }];
function guarded(W, D, p, row, a, q) {
  const g = W.stake?.guard, O = D.roles.office; if (!g || g.done || g.night !== tonight(W) || !['window', 'tyres', 'takeback'].includes(row) || metres(D, O, a.at) > 40) return false; /* from the office he sees the yard and the rank, and no more */ const base = { mt: q?.id, knows: q ? [q.d[0]] : undefined }, him = g.p && alive(W, g.p) && where(W, D, g.p).at === O && !where(W, D, g.p).kept ? g.p : null;
  if (g.me && W.me.where.at === O && W.me.where.act === 'sits in the dark' && !W.ask) { g.done = 'he'; hold(W, D, p, W.now + 20, 'stands there'); const e = note(W, { r: 'stake.comes', k: 'stake.comes', who: p, to: me0(D), at: a.at, n: { row, deed: q?.d[0], firm: a.k }, b: [g.me, a.e], v: 2, ...base }); Me.cut(W); put(W, { kind: 'guard', who: p, at: O, a: { e, row, at: a.at, id: q?.id, firm: a.k, with: him ?? undefined }, opts: OPTS(W, D, q) }); use(W, 'stake.comes'); return true; }
  if (!him) return false; g.done = him; const t = T(D, him); if (chance(W, `sleeps|${g.night}|${him}`) < N(D).sleeps * (1.3 - t.nerve)) { const e = note(W, { r: 'stake.slept', k: 'stake.slept', who: him, to: null, at: O, c: ['p:' + me0(D)], b: [g.e], v: 0 }); W.tellHim?.(W, D, e, him); use(W, 'stake.slept'); return false; }
  const u = T(D, p), bold = u.nerve + 0.5 * u.grudge + 0.4 * chance(W, `bold|${g.night}|${p}`) > 0.75 + 0.35 * t.nerve + 0.25 * C.might(W, D, him); if (!bold) { const e = note(W, { r: 'stake.turned', k: 'stake.turned', who: him, to: p, at: O, n: { row }, c: ['p:' + me0(D)], b: [g.e, a.e], v: 0, ...base }); goesHome(W, D, q, p, row, e, 0.1); W.tellHim?.(W, D, e, him); use(W, 'stake.turned'); return true; }
  const c = C.fight(W, D, { key: `night|${g.night}|${p}`, mine: [him], theirs: [p], care: 'plain', lit: 0.12 }), e = note(W, { r: 'stake.fought', k: 'stake.fought', who: him, to: p, at: O, n: { row, won: c.won || undefined }, c: ['p:' + me0(D)], b: [g.e, a.e], v: 0, ...base }), d = W.newDeed(W, D, { k: 'beating', by: c.won ? him : p, on: c.won ? p : him, at: a.at, sev: 0.5, lvl: 2, e, quiet: 0.5 }); W.harmed(W, D, c.won ? p : him, Math.min(2, Math.max(1, c.harm.loser)), e, c.won ? him : p, d); W.tellHim?.(W, D, e, him); use(W, 'stake.fought'); if (!c.won) return false; goesHome(W, D, q, p, row, e, 0.2); return true;
}
// whoever was seen there does not come by night again; it is not settled by that
const MV = { window: 'put his window in', tyres: 'cut his tyres', takeback: 'take it back' };
function goesHome(W, D, q, p, row, e, fear) { scare(W, D, p, fear, e); if (!q?.open) return; lifts(W, D, q, e, 'was seen there'); Mt.set(q, { used: [...new Set([...q.used, MV[row]])], heat: clamp(q.heat - 0.12) }); Mt.again(W, D, q, (dayOf(W.now) + 1) * DAY + 1020); }
// it is done before his eyes
function sees(W, D, row, p, at, e, q) { if (row === 'takeback') return; const x = Dd.act(W, D, { row, by: p, on: me0(D), at, b: [e], mt: q?.id }); if (x?.d) M.learn(W, D, me0(D), { d: x.d, how: 'saw', from: me0(D), at: W.me.where.at, sure: 1, who: 4 }); }
export const ANSWER = { guard: (W, D, ask, o, b) => {
  const { e: e0, row, at, id, firm, with: him } = ask.a, p = ask.who, q = id && W.matters[id], me = me0(D), base = { r: 'stake.answer', k: 'stake.answer', who: me, to: p, at: ask.at, b: [e0, b], v: 2, mt: q?.id }; use(W, 'stake.how.' + o.id); void firm;
  if (o.id === 'call out') { const e = note(W, { ...base, n: { how: 'call out' } }); like(W, p, -0.01, e); goesHome(W, D, q, p, row, e, 0.12); Me.stay(W, 20, 'locks up again'); return; }
  if (o.id === 'talk' && q?.open) { const e = note(W, { ...base, n: { how: 'talk' } }); like(W, p, 0.04, e); goesHome(W, D, q, p, row, e, 0); release(W, p); asksNow(W, D, q, e, 0.7); return; }
  if (o.id === 'let it happen') { const e = note(W, { ...base, n: { how: 'let it happen' } }); if (row === 'takeback') W.agenda.length && plan(W, W.now + 1, 'matters.takes', { key: id, id, at, e, seen: true }); else sees(W, D, row, p, at, e, q); if (q?.open) { Mt.set(q, { stage: q.stage + 1, heat: clamp(q.heat - 0.15) }); Mt.again(W, D, q, (dayOf(W.now) + 1) * DAY + 1080); } Me.stay(W, 30, 'sits there still'); return; }
  const c = C.fight(W, D, { key: `night|${dayOf(W.now)}|${p}`, mine: [me, ...(him ? [him] : [])], theirs: [p], care: 'plain', lit: 0.12, ground: 'his own yard' }), e = note(W, { ...base, here: him ? [him] : undefined, n: { how: c.won ? 'strikes' : 'is struck', secs: c.secs, p: c.p } }), d = W.newDeed(W, D, { k: 'beating', by: c.won ? me : p, on: c.won ? p : me, at: ask.at, sev: 0.55, lvl: 2, e, quiet: 0.5 }); Me.learnBy(W, 'hand', 0.015); if (!c.won) sees(W, D, row, p, at, e, q); W.harmed(W, D, c.won ? p : me, Math.max(1, Math.min(2, c.harm.loser)), e, c.won ? me : p, d); if (c.won) { scare(W, D, p, 0.45); if (q?.open) Mt.shut(W, D, q, 'beaten down', e, 'walks round him'); Me.stay(W, 25, 'his breath'); } else if (q?.open) Mt.shut(W, D, q, 'had it out of him', e, 'thinks him smaller');
} };
export const WIRE = { stakeFor, stakeStill: still, stakeAsked: asked, stakeDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x), guarded };

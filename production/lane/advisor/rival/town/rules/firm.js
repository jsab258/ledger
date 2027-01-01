// The firm: cars and the men who drive them, the board, the rent, what the book can be made to say, the week's sums, how
// high he stands (four rungs, each on exactly its holdings) and how far the guns have come (the dial).
// Owns: firm, name, dial.
import { DAY, dayOf, minOf, wday, clamp, pick, weather } from './time.js';
import { minutes, isOpen, metres } from './map.js';
import { note, use, chance, plan, promise, put } from './record.js';
import { where, send, alive, free, duty, onDuty } from './people.js';
import { move, spend, owe, owed, lower, strike, worth } from './purse.js';
import { like, rename, stands } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
const P = 100;
export function start(W, D) {
  const r = D.roles;
  W.firm = { cars: [{ id: 'car one', day: r.day_driver, night: r.night_driver, rank: r.rank_home, off: 0, worth: 70000, thin: 0 }, { id: 'car two', his: true, rank: r.rank_home, off: 0, worth: 80000, thin: 0 }], missed: 0, quit: 0, let: false, since: { own: 0, drivers: 0, m: W.now }, over: [], weeks: [], from: 0, ranks: { [r.rank_home]: 99 }, tax: 0, quiet: {}, desk: false, terms: 0 };
  W.name = { rung: 1, m: W.now, seen: 0 }; W.dial = { step: 0, m: W.now, shots: [] };
}
// the book of old debts lies in the inner office until somebody lays it before him, or until he has looked through every drawer
export const bookOpen = (W) => !!W.flags?.book_his || W.now > 3 * DAY + 720;
export function first(W, D) {
  for (const [who, pence] of D.roles.debts) owe(W, { who, to: D.roles.me, what: 'money', pence, why: 'the debt book', from: 'row:number:debts' });
  rentDue(W, D, 4); plan(W, 4 * DAY + 1050, 'firm.week', { key: 'week' }); W.firm.cars[0].on = { day: 3, night: 6 }; plan(W, (Math.floor((W.now - 40) / 60) + 1) * 60 + 40, 'firm.clock', { key: 'clock' });
}
const fridays = (W) => { let d = dayOf(W.now) + 1; while (d % 7 !== 4) d++; return d; };
// ---- the rent ----
function rentDue(W, D, day) {
  const at = day * DAY + 660, agent = alive(W, D.roles.rent_agent) ? D.roles.rent_agent : D.roles.rent_runner;
  promise(W, { at, what: 'rent', who: D.roles.me, to: agent, place: D.roles.office, from: 'row:calendar:rent', run: 'firm.rent', a: { agent } });
  send(W, D, agent, D.roles.office, at - 5, 25, 'calls for the rent', 20);
}
const rentOf = (W, D) => D.t['econ.rent_pounds'] * P; const arrears = (W, D) => owed(W, D.roles.me, 'landlord').reduce((s, d) => s + d.pence, 0);
function payRent(W, D, a, pence, by) {
  const due = rentOf(W, D) + arrears(W, D), pays = []; let left = Math.min(pence, due); for (const k of ['tin', 'pocket']) { const x = Math.min(left, W.money[k]); if (x) { pays.push([k, 'town', x]); left -= x; } }
  const paid = pays.reduce((s, q) => s + q[2], 0), e = move(W, { r: 'firm.rent', k: paid >= due ? 'rent.paid' : paid ? 'rent.part' : 'rent.missed', who: by, to: a.agent, at: where(W, D, by).at, n: { place: D.roles.office, pence: paid || undefined, short: due - paid || undefined }, settles: a.due, b: [W.dues[a.due]?.from, a.b], v: 1 }, pays);
  for (const d of owed(W, D.roles.me, 'landlord')) strike(W, d.id, e); if (due > paid) { owe(W, { who: D.roles.me, to: 'landlord', what: 'money', pence: due - paid, why: 'rent', from: e }); if (due - paid >= 2000) W.firm.missed++; ladder(W, D, e); } else if (W.firm.missed) { W.firm.missed = 0; W.firm.quit = 0; use(W, 'firm.arrears.cleared'); if (W.firm.let) { W.firm.let = false; Me.set(W, 'bed', D.roles.flat); } }
  use(W, 'firm.rent'); rentDue(W, D, fridays(W));
}
// a missed Friday: a word on Monday; two: a letter and a fortnight's notice on the flat; three: the flat is let. The office stays his.
function ladder(W, D, e) {
  const n = W.firm.missed; use(W, 'firm.missedrent'); if (n === 1) plan(W, (dayOf(W.now) + 3) * DAY + 630, 'firm.agentsays', { key: 'rent', e });
  if (n === 2) { const l = note(W, { r: 'firm.missedrent', k: 'letter', who: D.roles.rent_agent, to: D.roles.me, n: { letter: 'letter_notice_to_quit', about: 'the agent gives him a fortnight to quit the flat' }, b: [e], v: 2 }); W.firm.quit = W.now + 14 * DAY; promise(W, { at: W.firm.quit, what: 'the flat', who: D.roles.rent_agent, to: D.roles.me, place: D.roles.flat, from: l, run: 'firm.quit' }); W.tellHim?.(W, D, l); }
}
// ---- the count: what the book will stand ----
export function safe(W, D) {
  const F = W.firm, days = clamp((W.now - F.since.m) / DAY, 0.4, 3); if (W.hold?.licence?.until > W.now) return 10 * P; let s = 10 * P * days + 0.4 * F.since.drivers + 0.8 * F.since.own + (W.frontWash?.(W, D) ?? 0) * days / 7;
  if (W.law.stage >= 2) { s *= 0.75; use(W, 'firm.wash.heat'); } return Math.round(s / 50) * 50;
}
function wash(W, D, pence, e, over) { const pays = []; let left = pence; for (const k of ['dirty', 'night']) { const x = Math.min(left, W.money[k]); if (x) { pays.push([k, 'tin', x]); left -= x; } } const w = move(W, { r: 'firm.wash', k: 'washed', who: D.roles.bookkeeper, to: D.roles.me, at: where(W, D, D.roles.bookkeeper).at, n: { pence, over: over || undefined }, b: [e], v: 1 }, pays); W.firm.washed = (W.firm.washed ?? 0) + pence; if (over) { W.firm.over.push({ m: W.now, pence: over, e: w }); use(W, 'firm.wash.over'); } use(W, 'firm.wash'); return w; }
function counted(W, D, e) {
  const F = W.firm, s = safe(W, D), hot = W.money.dirty + W.money.night; F.since = { own: 0, drivers: 0, m: W.now }; use(W, 'firm.count');
  if (!hot) return; if (hot <= s) { wash(W, D, hot, e); return; }
  put(W, { kind: 'book', who: D.roles.bookkeeper, at: D.roles.office, a: { e, s, hot }, opts: [{ id: 'what the book will stand', f: { gain: s * 0.25, tag: 'plain' } }, { id: 'all of it', f: { gain: hot * 0.25, risk: 0.18, heat: 0.05, tag: 'bold' } }, { id: 'leave it in the tin', f: { risk: 0.03, tag: 'mild' } }] });
}
// ---- the board ----
const drivers = (c) => [c.day, c.night].filter(Boolean); export const running = (W, c) => c.off <= W.now && (c.his || drivers(c).length > 0); export const cars = (W) => W.firm.cars.length;
const works = (W, p) => alive(W, p) && !(W.kept[p] ?? []).some((k) => k.from <= W.now && k.to > W.now);
// he takes one of the others until his own is back, and whoever drives it has no pay for that long
export const lendsHim = (W, id, until) => { const c = W.firm.cars.find((q) => q.id === id); if (!c || c.off > W.now) return false; c.off = until; c.lent = until; Me.set(W, 'nocar', false); Me.set(W, 'carAt', W.me.where.at ?? W.me.where.to); use(W, 'firm.lent'); return true; };
export function offRoad(W, D, at, e, days = 1, id = 'car two') {
  const c = W.firm.cars.find((q) => q.id === id) ?? W.firm.cars[0]; c.off = Math.max(c.off, W.now + 60); if (c.his) Me.set(W, 'nocar', true); const cost = 30 * P; use(W, 'firm.offroad');
  promise(W, { at: (dayOf(W.now) + days) * DAY + 600, what: 'the car', who: D.roles.garage_man, to: D.roles.me, place: D.roles.garage, from: e, run: 'firm.mended', a: { id: c.id, cost } }); c.off = (dayOf(W.now) + days) * DAY + 600;
}
export const shiftOf = (D, p, m) => minOf(m) >= 480 && minOf(m) < 1080;
// ---- how high he stands ----
export function holdings(W, D) { const h = W.hold, f = h ? Object.keys(h.fronts).length : 0, r = h ? Object.keys(h.rounds).length : 0, p = h ? Object.values(h.posts).filter((q) => q.man).length : 0; return { cars: W.firm.cars.length, men: W.crew ? Object.keys(W.crew.men).length : 0, fronts: f, rounds: r, posts: p, desk: W.firm.desk, contract: !!h?.contract?.on }; }
function climb(W, D) {
  const h = holdings(W, D), n = W.name, act2 = dayOf(W.now) >= 6; let to = n.rung; if (n.rung === 1 && act2 && (h.cars >= 3 || h.men >= 1 || dayOf(W.now) >= 11)) to = 2; if (to === 2 && h.cars >= 5 && h.desk && h.fronts >= 1 && h.rounds >= 1 && h.contract) { to = 3; use(W, 'firm.rung3'); } if (to === 3 && h.fronts >= 2 && h.rounds >= 2 && h.posts >= 3) to = 4; if (to === n.rung) return;
  n.rung = to; n.m = W.now; n.e = note(W, { r: 'firm.rung', k: 'rung', who: D.roles.me, n: { rung: to, ...Object.fromEntries(Object.entries(h).filter(([, v]) => v)) }, c: ['firm'], b: W.firm.why?.length ? W.firm.why : ['row:number:rungs'], v: 2 }); use(W, 'firm.rung' + to);
}
// ---- the guns: a fact in the town's memory, never of what nobody saw or heard ----
function dial(W, D) {
  const l = Object.keys(W.deeds).map((d) => [d, W.deeds[d]]).filter(([, x]) => x.arm === 'gun'), known = l.map(([d, x]) => [d, x, D.ids.filter((p) => { const h = M.has(W, p, d); return h && h.how !== 'did' && p !== x.on; })]).filter(([, , w]) => w.length >= 3), c = ['dial', ...known.flatMap(([, , w]) => w.slice(0, 3).map((p) => 'p:' + p)), ...Object.keys(W.crew?.men ?? {}).filter((p) => W.crew.men[p].gun).map((p) => 'p:' + p)]; if (known.length) use(W, 'firm.dial.known');
  const fired = known.filter(([, x]) => x.k === 'shooting' || x.fired), sides = new Set(fired.map(([, x]) => side(W, D, x.by))), cross = fired.some(([, x]) => x.on && D.people[x.on]?.kind === 'rival_man' && side(W, D, x.on) !== side(W, D, x.by) && x.hit), carry = Object.values(W.crew?.men ?? {}).filter((q) => q.gun && q.seen).length, want = sides.size >= 2 || cross || carry > 2 ? 3 : fired.length ? 2 : known.length ? 1 : 0, last = Math.max(0, ...known.map(([, x]) => x.m)), dl = W.dial;
  if (want > dl.step && !(dl.fell > last)) { dl.step++; dl.m = W.now; dl.e = note(W, { r: 'firm.dial', k: 'dial', n: { step: ['fists', 'guns shown', 'shots fired', 'war'][dl.step] }, c, b: known.map(([, x]) => x.e), v: 2 }); use(W, 'firm.dial' + dl.step); } else if (dl.step > 1 && W.now - Math.max(dl.m, last) > 14 * DAY) { dl.step--; dl.m = W.now; dl.fell = W.now; note(W, { r: 'firm.dial', k: 'dial.falls', n: { step: ['fists', 'guns shown', 'shots fired', 'war'][dl.step] }, c, b: [dl.e], v: 1 }); use(W, 'firm.dial.falls'); }
}
const side = (W, D, p) => (p === D.roles.me || D.roles.firm.includes(p) || W.crew?.men?.[p] ? 'his' : W.firmOf?.(W, D, p) ?? p);
// ---- the day's takings, one car at a time ----
export function settleDay(W, D) {
  const F = W.firm, wd = wday(W.now), w = weather(D, W.seed, W.now), base = ({ dry_overcast: 0.95, drizzle: 1.1, rain: 1.25 }[w] ?? 1) * (Me.held(W) && !W.lent ? 0.88 : 1), shut = W.hold?.licence?.until > W.now; let half = 0, rode = 0; if (Me.held(W) && !W.lent) note(W, { r: 'firm.held', k: 'runs.it', who: alive(W, D.roles.window) ? D.roles.window : D.roles.right_hand, to: D.roles.me, at: null, b: [W.log.findLast((e) => ['arrested', 'wakes', 'on.remand'].includes(e.k))?.id], v: 1 });
  for (const c of F.cars) { if (c.his) continue; if (c.off > W.now) { c.on = null; continue; } const good = F.ranks[c.rank] >= 5 && c.rank !== D.roles.rank_home || W.name.rung >= 2 && F.ranks[c.rank] >= 5, wk = (good ? D.t['econ.car_week_takings_good_rank_pounds'] : D.t['econ.car_week_takings_dead_rank_pounds']) * P + (W.hold?.contract?.on ? D.t['econ.car_contract_extra_pounds'] * P : 0); const there = {}; for (const s of ['day', 'night']) if (c[s]) there[c[s]] = Math.max(there[c[s]] ?? 0, atWheel(W, D, c, s)); c.on = null; const on = [c.day, c.night].filter((p) => p && works(W, p) && there[p] > 0); for (const p in there) if (there[p] < 0.5) use(W, 'firm.away'); if (!on.length || shut) { c.idle = (c.idle ?? 0) + 1; continue; }
    const beside = F.cars.filter((q) => !q.his && q.rank === c.rank && q.off <= W.now).length, crowd = beside > 2 ? 2 / beside + 0.15 : 1, desk = F.desk && on.includes(c.night) ? 1.12 : 1; if (crowd < 1) use(W, 'firm.crowded'); if (desk > 1) use(W, 'firm.desk'); const take = Math.round((wk / 7) * base * crowd * desk * (W.cab.word ?? 1) * (W.custom?.(W) ?? 1) * (0.75 + 0.5 * chance(W, `car|${c.id}|${dayOf(W.now)}`)) * (on.reduce((s, p) => s + there[p], 0) / Math.max(1, [c.day, c.night].filter(Boolean).length)) * (F.heatOn > W.now ? 0.75 : 1) / 10) * 10, mine = Math.round(take * D.t['econ.driver_share']), cost = Math.round((D.t['econ.car_costs_per_week_pounds'] * P) / 7) + F.tax; c.week = (c.week ?? 0) + mine; half += mine - cost; rode += take; F.since.drivers += take;
    move(W, { r: 'firm.takings', k: 'takings', who: on[0], to: D.roles.me, n: { car: c.id, takes: take, half: mine, cost, hours: Math.round(12 * on.reduce((s, p) => s + there[p], 0)) }, b: [`row:tune:econ.car_week_takings_dead_rank_pounds`, F.taxE], c: ['firm'], v: 0 }, [['town', 'tin', Math.max(0, mine - cost)], ...on.map((p) => ['town', 'p:' + p, Math.round(mine / on.length)])]); use(W, 'firm.takings'); if (good) use(W, 'firm.goodrank'); }
  const own = W.cab.took - (F.lastTook ?? 0); F.lastTook = W.cab.took; F.since.own += own; for (const c of F.cars) if (F.ranks[c.rank] < 5 || (c.rank !== D.roles.rank_home && F.ranks[c.rank] === undefined)) { F.ranks[c.rank] = (F.ranks[c.rank] ?? 0) + (c.off > W.now ? 0 : 1); if (F.ranks[c.rank] === 5) { note(W, { r: 'firm.rank', k: 'rank.won', who: D.roles.me, at: null, n: { place: c.rank }, b: [F.boardE], v: 2 }); use(W, 'firm.rank'); } }
  climb(W, D); dial(W, D); if (wd === 6) use(W, 'firm.sunday');
}
export const RUN = {
  'firm.clock': (W, D) => { plan(W, W.now + 60, 'firm.clock', { key: 'clock' }); const x = minOf(W.now), s = x >= 360 && x < 1080 ? 'day' : 'night'; for (const c of W.firm.cars) { const p = c[s]; if (!p || !alive(W, p) || c.off > W.now) continue; const w = where(W, D, p); if ((w.at === c.rank && !w.kept) || /wheel|car one|night car/.test(w.act ?? '')) (c.on ??= { day: 0, night: 0 })[s]++; } },
  'firm.rent': (W, D, a) => {
    const due = rentOf(W, D) + arrears(W, D), here = W.me.where.at === D.roles.office && W.me.where.act !== 'asleep', agent = where(W, D, a.agent).at === D.roles.office, can = W.money.tin + W.money.pocket;
    if (!here || !agent) { const bk = where(W, D, D.roles.bookkeeper).at === D.roles.office && alive(W, D.roles.bookkeeper) ? D.roles.bookkeeper : D.roles.dispatcher; payRent(W, D, a, agent ? W.money.tin : Math.min(W.money.tin, due), bk); use(W, 'firm.rent.without'); return; }
    put(W, { kind: 'rent', who: a.agent, at: D.roles.office, a: { ...a, rent: due }, opts: [...(can >= due ? [{ id: 'pay it', f: { gain: -due * 0.4, risk: 0, tag: 'pay' } }] : []), ...(can >= 1000 && can < due * 1.6 ? [{ id: 'pay a part', f: { gain: -Math.min(can, due) * 0.3, risk: 0.18, tag: 'pay' } }] : []), { id: 'not this week', f: { risk: 0.45, tag: 'cold' } }] });
  },
  'firm.agentsays': (W, D, a) => { const o = arrears(W, D); if (!o) return; const e = note(W, { r: 'firm.missedrent', k: 'agent.says', who: alive(W, D.roles.rent_agent) ? D.roles.rent_agent : null, to: D.roles.me, n: { pence: o }, b: [a.e], v: 2 }); W.tellHim?.(W, D, e); },
  'firm.quit': (W, D, a) => { const F = W.firm, o = arrears(W, D), out = F.quit && o > 0; note(W, { r: 'firm.missedrent', k: out ? 'flat.let' : 'flat.kept', who: alive(W, D.roles.rent_agent) ? D.roles.rent_agent : null, to: D.roles.me, at: alive(W, D.roles.rent_agent) ? where(W, D, D.roles.rent_agent).at : null, n: { owes: o || undefined, place: D.roles.flat }, settles: a.due, b: [W.dues[a.due].from], v: 2 }); if (out) { F.let = true; Me.set(W, 'bed', D.roles.office); use(W, 'firm.flatlet'); } F.quit = 0; },
  // Friday, half past five: the week in sums, read back out of the record
  'firm.week': (W, D) => { const F = W.firm, S = flows(W, F.from), e = note(W, { r: 'firm.week', k: 'week', who: D.roles.bookkeeper, to: D.roles.me, at: where(W, D, D.roles.bookkeeper).at, n: { in: S.in, out: S.out, wheel: S.by.wheel, cars: S.by.cars, night: S.by.night, rent: S.by.rent, worth: worth(W), bank: W.hold?.loan?.left || undefined, lent: (W.why && W.log.filter((x) => x.k === 'loan' && x.m >= F.from).reduce((s, x) => s + x.n.pence, 0)) || undefined }, b: ['row:calendar:wages_dock_cold'], v: 2 }); F.weeks.push({ m: W.now, in: S.in, out: S.out, by: S.by, over: F.over.some((o) => o.m > F.from) || undefined, worth: worth(W), e }); F.from = W.now; use(W, 'firm.week'); for (const c of F.cars) if (!c.his) { c.last = c.week ?? 0; const n = drivers(c).length || 1; if (c.last / n < D.t['econ.driver_leaves_if_half_under_pounds'] * P * 0.45) c.thin++; else c.thin = 0; c.week = 0; } F.quiet = {}; plan(W, W.now + 7 * DAY, 'firm.week', { key: 'week' }); W.payday?.(W, D, e); },
  'firm.mended': (W, D, a) => { const c = W.firm.cars.find((q) => q.id === a.id), man = alive(W, D.roles.garage_man) ? D.roles.garage_man : null, there = man ? where(W, D, man).at : null, e = spend(W, { r: 'firm.mended', k: 'car.mended', who: man, to: D.roles.me, at: there, n: { car: a.id, pence: a.cost, place: D.roles.garage }, settles: a.due, b: [W.dues[a.due].from], v: 1 }, a.cost, man ? 'p:' + man : 'town', { office: true, clean: false }) ?? note(W, { r: 'firm.mended', k: 'car.owed', who: man, to: D.roles.me, at: there, n: { place: D.roles.garage, car: a.id, pence: a.cost }, settles: a.due, b: [W.dues[a.due].from], v: 1 }); if (W.log.at(-1).k === 'car.owed') owe(W, { who: D.roles.me, to: man ?? 'town', what: 'money', pence: a.cost, why: 'a mended car', from: e }); if (!c) return; if (c.off > W.now + 5) return; c.off = 0; if (c.his) { Me.set(W, 'nocar', !!W.banned?.(W)); if (!W.firm.cars.some((q) => q.lent > W.now - 30)) Me.set(W, 'carAt', D.roles.rank_home); } use(W, 'firm.mended'); },
  'firm.board': (W, D, a) => { put(W, { kind: 'board', who: D.roles.dispatcher, at: D.roles.office, a, opts: boardOpts(W, D) }); },
  'firm.fills': (W, D, a) => { const miss = Math.min(W.money.pocket, rentOf(W, D) + arrears(W, D) - W.money.tin); if (miss <= 0) return; move(W, { r: 'firm.fills', k: 'fills.tin', who: D.roles.me, to: null, at: W.me.where.at, n: { pence: miss }, b: [a.b], v: 1 }, [['pocket', 'tin', miss]]); use(W, 'firm.fills'); },
  'firm.arrears': (W, D, a) => { const o = arrears(W, D), e = spend(W, { r: 'firm.arrears', k: 'arrears.paid', who: D.roles.me, to: D.roles.rent_agent, at: W.me.where.at, n: { pence: o }, b: [a.b], v: 1 }, o, 'town', { clean: true, office: true }); if (!e) return; for (const d of owed(W, D.roles.me, 'landlord')) strike(W, d.id, e); W.firm.missed = 0; W.firm.quit = 0; if (W.firm.let) { W.firm.let = false; Me.set(W, 'bed', D.roles.flat); } use(W, 'firm.arrears.cleared'); },
};
// the week's money, read out of the record and nowhere else
export function flows(W, from, to = W.now) { const mine = new Set(['pocket', 'dirty', 'tin', 'night', 'bank']), by = { wheel: 0, cars: 0, night: 0, rent: 0, men: 0, other: 0 }; let i = 0, o = 0; for (const e of W.log) { if (e.m < from || e.m > to || !e.n?.pay) continue; for (const [a, b, p] of e.n.pay) { const A = mine.has(a), B = mine.has(b); if (A === B) continue; if (B) i += p; else o += p; const s = B ? p : -p, k = e.r === 'fares.paid' ? 'wheel' : e.r === 'firm.takings' ? 'cars' : e.r === 'firm.rent' ? 'rent' : e.r.startsWith('crew') ? 'men' : b === 'dirty' ? 'night' : 'other'; by[k] += s; } } use(W, 'firm.flows'); return { in: i, out: o, by }; }
const boardOpts = (W, D) => { const l = [], at = W.firm.cars.filter((c) => !c.his && c.off <= W.now); for (const c of at) for (const r of D.roles.ranks) if (r !== c.rank && !(W.firm.heldRank?.[r] > W.now)) l.push({ id: `${c.id} to ${r}`, a: { car: c.id, rank: r }, f: { gain: (W.firm.ranks[r] ?? 0) < 5 && r !== D.roles.rank_home ? 900 : -200, know: 0.3, tag: 'work' } }); const claimed = (r) => Object.keys(W.rivals.firms).find((k) => W.rivals.firms[k].rung >= 2 && !W.rivals.firms[k].fallen && !(W.rivals.firms[k].truce > W.now) && !W.rivals.firms[k].tribute && !(W.weeks && W.wheelCalm?.(W, k)) && (D.rivals.firms[k].ground ?? []).includes(r)); if (W.weeks) for (const o of l) { const k = claimed(W.firm.cars.find((c) => c.id === o.a.car).rank); if (k && !claimed(o.a.rank)) o.a.away = k; } const one = W.weeks ? l.filter((o) => o.f.gain > 0 || o.a.away).sort((a, b) => b.f.gain - a.f.gain || !!b.a.away - !!a.a.away).filter((o, i, u) => u.findIndex((z) => z.a.rank === o.a.rank && z.a.car === o.a.car || (z.a.rank === o.a.rank && !o.a.away)) === i) : l; return [...one.slice(0, 5), { id: 'leave the board', f: { tag: 'plain' } }]; };
export const ANSWER = {
  rent: (W, D, ask, o, b) => { const a = { ...ask.a, b }, can = W.money.tin + W.money.pocket; payRent(W, D, a, o.id === 'pay it' ? a.rent : o.id === 'pay a part' ? Math.min(can, Math.round(a.rent * 0.5 / 100) * 100) : 0, D.roles.me); if (o.id === 'not this week') like(W, a.agent, -0.05, W.log.at(-1).id); Me.stay(W, 8, 'with the rent man'); },
  book: (W, D, ask, o, b) => { const { e, s, hot } = ask.a; if (o.id === 'what the book will stand') wash(W, D, s, b); else if (o.id === 'all of it') { const w = note(W, { r: 'firm.wash', k: 'warned', who: D.roles.bookkeeper, to: D.roles.me, at: where(W, D, D.roles.bookkeeper).at, n: { pence: s }, b: [e, b], v: 1 }); wash(W, D, hot, b, hot - s); like(W, D.roles.bookkeeper, -0.02, w); } else use(W, 'firm.tin'); const left = W.money.dirty; if (left > 0) move(W, { r: 'firm.tin', k: 'puts.by', who: D.roles.me, at: D.roles.office, n: { pence: left }, b: [b], v: 0 }, [['dirty', 'night', left]]); use(W, 'firm.nighttin'); },
  board: (W, D, ask, o, b) => { if (o.id === 'leave the board') return; const c = W.firm.cars.find((q) => q.id === o.a.car); setRank(W, D, c, o.a.rank); W.firm.boardE = note(W, { r: 'firm.board', k: 'board', who: D.roles.me, to: c.day ?? c.night, at: D.roles.office, n: { car: c.id, rank: o.a.rank }, b: [b], v: 1 }); use(W, 'firm.board'); Me.stay(W, 4, 'at the board'); },
};
export const OFFERS = [
  (W, D) => { const x = minOf(W.now); if (W.me.did.board > W.now - 3 * DAY || W.firm.cars.length < 2 || x < 480 || x > 1140 || W.me.where.at !== D.roles.office) return []; return boardOpts(W, D).length > 1 ? [{ id: 'the board', do: 'firm.board', a: {}, f: { mins: 5, know: 0.5, gain: 300, tag: 'work' } }] : []; },
  (W, D) => { const o = arrears(W, D); return o && W.money.tin + W.money.pocket >= o + 1500 && isOpen(D, D.roles.agent, W.now + 10) ? [{ id: 'pay the arrears', do: 'firm.arrears', a: {}, f: { mins: 25, gain: -o * 0.3, risk: -0.3, tag: 'pay' } }] : []; },
  // the evening before and the morning of it he can still put into the tin what is missing: at eleven the agent takes what lies there
  (W, D) => { const q = W.on ? Object.values(W.dues).find((d) => d.what === 'rent' && !d.by) : null, miss = q ? rentOf(W, D) + arrears(W, D) - W.money.tin : 0; return miss > 0 && q.at > W.now + 40 && q.at - W.now < 17 * 60 && W.money.pocket >= miss ? [{ id: 'fill the tin', do: 'firm.fills', a: { pence: miss }, f: { mins: W.me.where.at === D.roles.office ? 3 : 25, gain: -miss * 0.15, risk: -0.2, tag: 'pay' } }] : []; },
];
export const DO = {
  'firm.board': (W, D, a, b) => { Me.mark(W, 'board'); Me.steps(W, [{ run: 'firm.board', a: { b } }]); },
  'firm.arrears': (W, D, a, b) => Me.steps(W, [{ go: D.roles.agent }, { run: 'firm.arrears', a: { b } }]),
  'firm.fills': (W, D, a, b) => Me.steps(W, [{ go: D.roles.office }, { run: 'firm.fills', a: { b } }]),
};
// a car more, a driver more
export function addCar(W, D, c, e) { const id = ['car three', 'car four', 'car five', 'car six', 'car seven', 'car eight'].find((k) => !W.firm.cars.some((q) => q.id === k)) ?? 'car ' + (W.firm.cars.length + 1); W.firm.cars.push({ id, rank: D.roles.rank_home, off: 0, thin: 0, m: W.now, ...c, e }); W.firm.why = [e]; use(W, 'firm.car'); return id; }
export const drives = (W, p) => W.firm.cars.find((q) => q.day === p || q.night === p) ?? null;
// the hours at the wheel: six to six by day, six to six by night, at the rank the board gives the car
const SHIFT = { day: { as: 'wheel', a: 360, b: 1080 }, night: { as: 'wheel', a: 1080, b: 360 } };
const shift = (W, D, c) => { for (const s of ['day', 'night']) if (c[s] && !(c[s] === D.roles[s + '_driver'] && c.rank === D.roles.rank_home && !W.duty[c[s]])) duty(W, D, c[s], { ...SHIFT[s], at: c.rank }); };
export function seat(W, D, p, e) { const own = drives(W, p); if (own) return own.id; const c = W.firm.cars.find((q) => !q.his && !q.day) ?? W.firm.cars.find((q) => !q.his && !q.night); if (!c) return null; if (!c.day) c.day = p; else c.night = p; c.thin = 0; W.leavesPost?.(W, D, p, e); shift(W, D, c); use(W, 'firm.driver'); return c.id; }
export const setRank = (W, D, c, rank) => { c.rank = rank; shift(W, D, c); };
// how much of his twelve hours a driver was really at the wheel: somebody looks at twenty to every hour (firm.clock)
export const atWheel = (W, D, c, s) => Math.min(1, (c.on?.[s] ?? 0) / (s === 'day' ? 11 : 12));
export const unseat = (W, p) => { for (const c of W.firm.cars) { if (c.day === p) c.day = null; if (c.night === p) c.night = null; } if (onDuty(W, p)?.as === 'wheel') duty(W, null, p, null); }; export const empty = (W) => W.firm.cars.some((c) => !c.his && (!c.day || !c.night) && !(c.day || c.night)) || W.firm.cars.some((c) => !c.his && !c.day);
export const loseCar = (W, D, id, e) => { const c0 = W.firm.cars.find((c) => c.id === id && !c.his); if (c0) for (const p of [c0.day, c0.night]) if (p) unseat(W, p); W.firm.cars = W.firm.cars.filter((c) => c.id !== id || c.his); use(W, 'firm.carlost'); void e; };
// what one more car would bring him in a week, after half, fuel and the licence, on the best rank he may use
export const oneMore = (W, D) => { const good = D.roles.ranks.some((r) => r !== D.roles.rank_home && W.firm.ranks[r] >= 5 && W.firm.cars.filter((c) => c.rank === r).length < 2); return Math.round(((good ? D.t['econ.car_week_takings_good_rank_pounds'] : D.t['econ.car_week_takings_dead_rank_pounds']) * D.t['econ.driver_share'] - D.t['econ.car_costs_per_week_pounds'] + (W.hold?.contract?.on ? D.t['econ.car_contract_extra_pounds'] / 2 : 0)) * P); };
export const setFirm = (W, k, v) => { W.firm[k] = v; }; export const setCar = (W, id, k, v) => { const c = W.firm.cars.find((q) => q.id === id); if (c) c[k] = v; };
export const nameHim = (W, D, p) => { const was = W.calls[p]; if (rename(W, D, p, W.name.rung)) { use(W, 'firm.name'); return was; } return null; };
export const WIRE = { counted, offRoad, holdings };
export { free, minutes, metres, stands, pick, lower };

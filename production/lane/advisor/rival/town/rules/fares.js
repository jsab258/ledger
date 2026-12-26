// The cab: a wait on the rank, a call on the radio, a rider with somewhere to be, a price, and something in it: every fare
// after the first of a day carries a wrinkle, never the same twice running. Riders are named people going where they are
// going anyway, or the street. Riding makes a person know him, and people talk in cabs.
// Owns: cab (the wheel's day: wrinkles, driving name, plates noted).
import { DAY, dayOf, minOf, wday, weather, wetness, band, clamp, pick, isDark, hhmm } from './time.js';
import { minutes, metres } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, ride, until, alive, asleep } from './people.js';
import { move, spend, onHim } from './purse.js';
import { like, meet, refuses, stands } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as C from './contest.js';
// the rank thinks less of him from now on
export const badName = (W) => { W.cab.name.push(W.now); };
export const start = (W) => { W.cab = { last: null, day: -1, n: 0, name: [], plates: [], done: {}, word: 1, took: 0 }; };
const WAIT = { night_deep: 45, dawn_shift: 14, early: 12, busy_am: 7, morning: 14, busy_noon: 9, afternoon: 14, busy_pm: 7, evening: 12, late: 16 };
export const demand = (W, D) => { const w = weather(D, W.seed, W.now); return clamp((W.cab.word ?? 1) * (w === 'rain' ? 1.4 : w === 'drizzle' ? 1.15 : 1) * (D.cal[Math.min(48, dayOf(W.now))].recurring.includes('market_thursday') ? 1.15 : 1) * (W.today?.demand ?? 1) * busyNow(W), 0.3, 2.2); };
// a crowd let out by a match, a dance, a display
export const busyNow = (W) => { const x = minOf(W.now), c = (W.today?.crowd ?? []).find(([a, b]) => x >= a && x <= b); if (c) use(W, 'days.crowd'); return c ? c[2] : 1; };
export const price = (D, W, a, b) => { const base = 250 + Math.min(100, Math.round(metres(D, a, b) / 6 / 10) * 10) + (D.place[a]?.off || D.place[b]?.off ? 60 : 0), x = minOf(W.now), late = x >= 22 * 60 || x < 6 * 60 || wday(W.now) === 6; if (late) use(W, 'fares.night'); return Math.round((base * (late ? D.t['econ.fare_night_sunday_uplift'] : 1)) / 10) * 10; };
// somebody who is on his way to have it out with somebody else, and wants a cab for it
export const callFor = (W, c) => { W.cab.calls = [...(W.cab.calls ?? []).filter((x) => x.until > W.now), c]; };
const called = (W, D, at, wait) => (W.cab.calls ?? []).map((c) => { const q = W.matters[c.mt]; if (c.until < W.now + wait || !q?.open || !alive(W, c.p) || !alive(W, c.o) || refuses(W, c.p)) return null; const a = where(W, D, c.p, W.now + wait).at, go = a && !D.place[a].off ? (a === at ? 0 : minutes(D, at, a, 'car')) : null; if (go == null || go > 40 || where(W, D, c.p, W.now + wait + go).at !== a || asleep(W, D, c.p)) return null; const b = where(W, D, c.o, W.now + wait + go + 15).at; return b && b !== a && !D.place[b].off && !asleep(W, D, c.o, W.now + wait + go + 15) ? { id: null, mt: c.mt, who: c.p, from: a, to: b, wrinkle: 'settle', go } : null; }).find(Boolean);
export function next(W, D) {
  const p = W.me.plan; if (!p || W.now >= p.until - 12) { Me.set(W, 'plan', null); return; } if (W.cab.day !== dayOf(W.now)) { W.cab.day = dayOf(W.now); W.cab.n = 0; W.cab.done = {}; }
  const at = W.me.where.at, radio = !!D.ids.find((q) => q === D.roles.dispatcher && where(W, D, q).at === D.roles.office), wait = Math.max(2, Math.round((WAIT[band(D, W.now)] ?? 14) * (radio ? 0.8 : 1.1) * (0.6 + 0.8 * chance(W, `wait|${Math.floor(W.now / 5)}`)) / demand(W, D)));
  const d = wday(W.now), x = minOf(W.now) + wait; let best = null, bs = -1;
  for (const r of D.rides) { if (W.cab.done[r.id] || !r.days.includes(d) || (r.n === 2 && !W.cab.done[r.id.replace(/\.2$/, '.1')] && !W.knows[r.who]) || refuses(W, r.who) || !alive(W, r.who)) continue; if (!((x >= r.a - 5 && x <= r.b) || (x + DAY >= r.a && x + DAY <= r.b))) continue; const go = at === r.from ? 0 : minutes(D, at, r.from, 'car'), t = W.now + wait + go; if (where(W, D, r.who, t).at !== r.from || asleep(W, D, r.who, t)) continue; const s = chance(W, `ride|${r.id}|${dayOf(W.now)}`) + (go < 15 ? 0.3 : 0); if (s > bs) { bs = s; best = { ...r, go }; } }
  const own = called(W, D, at, wait); if (own) { best = own; bs = 9; W.cab.calls = W.cab.calls.filter((c) => c.mt !== own.mt); } if (best && bs < 0.35) best = null; let from, to, who = null, wrinkle = null, row = null;
  if (best) { from = best.from; to = best.to; who = best.who; wrinkle = best.wrinkle; row = best.id; } else { const l = D.n.street_fare_places; from = chance(W, `sf|${W.now}`) < 0.55 ? at : pick(l, `${W.seed}|from|${W.now}`); to = pick(l.filter((q) => q !== from), `${W.seed}|to|${W.now}`); }
  if (own) wrinkle = 'settle'; else if (!W.cab.n) wrinkle = null; else { const all = D.n.wrinkles.filter((w) => w !== W.cab.last); if (!wrinkle || wrinkle === W.cab.last || wrinkle === 'null') wrinkle = pick(all, `${W.seed}|wr|${W.now}`); } if (wrinkle === 'parcel' && chance(W, `rare|${W.now}`) < 0.6) wrinkle = 'talker'; const must = W.mustBe(W); if (must && W.now + wait + minutes(D, at, from, 'car') + minutes(D, from, to, 'car') + minutes(D, to, must.place, 'car') + 6 > must.at) { Me.set(W, 'plan', null); Me.stay(W, 6, 'waits on the rank'); return; } W.cab.n++; W.cab.last = wrinkle;
  if (wait) Me.stay(W, wait, radio ? 'waits on the radio' : 'waits on the rank'); if (from !== W.me.where.at) Me.go(W, D, from, 'car'); const leave = W.me.until; const mins = Math.max(3, minutes(D, from, to, 'car'));
  if (who) { if (row) W.cab.done[row] = true; if (!ride(W, D, who, leave, leave + mins, to, until(D, who, to, leave + mins), 'put down by a cab')) { who = null; row = null; if (own) wrinkle = null; } }
  plan(W, leave, 'fares.on', { key: 'on', who, from, to, mins, wrinkle, row, radio, mt: own && who ? own.mt : undefined });
}
export const RUN = {
  // the rider is in: the ride itself, and what it holds
  'fares.on': (W, D, a) => { const me = D.roles.me, p = W.me.plan; if (Me.held(W)) return; if (W.me.where.at !== a.from && W.me.where.to !== a.from) return; Me.arrive(W); const pence = price(D, W, a.from, a.to), cause = a.mt ? W.matters[a.mt].e : a.row ? `row:ride:${a.row}` : `row:street:${band(D, W.now)}`; const go = Me.go(W, D, a.to, 'car'); use(W, a.who ? 'fares.named' : 'fares.street'); if (a.radio) use(W, 'fares.radio'); if (a.wrinkle) use(W, 'fares.wrinkle.' + a.wrinkle);
    const e = note(W, { r: 'fares.on', k: 'fare', who: me, to: a.who, at: a.from, n: { from: a.from, dest: a.to, w: a.wrinkle, pence, radio: a.radio || undefined }, b: [cause, p?.e], v: 1 }); if (a.who) { M.faceAgain(W, D, a.who); const fresh = meet(W, a.who, 'rode with him'); if (fresh) use(W, 'fares.met'); if (refuses(W, a.who)) like(W, a.who, -0.01, e); if (D.place[a.from].indoor) W.horn?.(W, D, a.from, e); }
    const ask = W.ask0(a.wrinkle, a, e, pence); if (ask) put(W, ask); else Me.steps(W, [{ run: 'fares.paid', a: { ...a, pence, e } }]); void go; },
  'fares.paid': (W, D, a) => { const me = D.roles.me; if (a.nopay) return; const tip = a.tip ?? 0, w = wetness(D, W.seed, W.now); const e = move(W, { r: 'fares.paid', k: 'paid', who: me, to: a.who, at: W.me.where.at, n: { pence: a.pence + tip, tip: tip || undefined }, b: [a.e], v: 0 }, [[a.who ? 'p:' + a.who : 'town', 'pocket', a.pence + tip]]); W.cab.took += a.pence + tip; if (a.who) like(W, a.who, a.rough ? -0.03 : 0.02, e); if (a.rough || (w > 0.7 && chance(W, `skid|${W.now}`) < 0.03)) { W.cab.name.push(W.now); use(W, 'fares.drivingname'); } Me.learnBy(W, 'wheel', 0.002);
    // people talk in cabs: he hears one thing the rider holds, and the rider reads the state of him
    if (a.who && a.talk) { const h = (W.holds[a.who] ?? []).filter((q) => !M.has(W, me, q.d) && q.how !== 'did' && W.now - W.deeds[q.d].m < 7 * DAY && !q.hush).sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev || (x.d < y.d ? -1 : 1))[0]; if (h && D.people[a.who].temper.mouth >= 0.3) { const t = note(W, { r: 'fares.talk', k: 'tells.him', who: a.who, to: me, at: where(W, D, a.who).at, n: { deed: h.d }, knows: [h.d], b: [a.e], v: 1 }); M.learn(W, D, me, { d: h.d, how: 'told', from: a.who, at: W.me.where.at, sure: h.sure * 0.85, who: h.who, hop: h.hop + 1, e: t }); use(W, 'fares.talk'); } } },
  'fares.next': next,
};
// the wrinkle's question, when it holds one
const ASKS = {
  hurry: (W, D) => [{ id: 'foot down', f: { gain: 80, risk: 0.12, tag: 'fast' } }, { id: 'thirty', f: { gain: 0, tag: 'lawful' } }],
  runner: () => [{ id: 'after them', f: { gain: 300, risk: 0.1, hurt: 0.1, tag: 'chase' } }, { id: 'let them go', f: { gain: 0, tag: 'mild' } }],
  wait: () => [{ id: 'wait', f: { gain: 100, mins: 10, warm: 0.02, tag: 'kind' } }, { id: 'paid and gone', f: { gain: 0, tag: 'plain' } }],
  parcel: () => [{ id: 'take it', f: { gain: 500, risk: 0.15, heat: 0.2, tag: 'shady' } }, { id: 'not in this car', f: { gain: 0, tag: 'lawful' } }],
  tail: () => [{ id: 'lose them', f: { risk: 0.1, tag: 'fast' } }, { id: 'drive on', f: { tag: 'plain' } }, { id: 'stop and look', f: { hurt: 0.1, tag: 'bold' } }],
  settle: () => [{ id: 'drive them there', f: { gain: 50, tag: 'plain' } }, { id: 'a word on the way', f: { warm: 0.1, mins: 5, tag: 'kind' } }, { id: 'in with them', f: { warm: 0.12, gain: 300, hurt: 0.2, tag: 'bold' } }, { id: 'the long way round', f: { gain: -100, risk: 0.03, tag: 'sly' } }],
  talker: () => [{ id: 'let them talk', f: { warm: 0.02, tag: 'kind', know: 1 } }, { id: 'the road', f: { tag: 'cold' } }],
  face: () => [{ id: 'give his name', f: { warm: 0.02, tag: 'open' } }, { id: 'you are mistaken', f: { tag: 'sly' } }],
};
export const question = (D) => (w, a, e, pence, W) => (ASKS[w] ? { kind: 'fare', who: a.who, at: a.from, w, opts: ASKS[w](W, D), a: { ...a, e, pence } } : null);
export const ANSWER = { fare: (W, D, ask, o, b) => { const me = D.roles.me, a = { ...ask.a }, key = `${a.w ?? ask.w}|${ask.a.e}`; let more = [];
  if (ask.w === 'hurry') { if (o.id === 'foot down') { a.tip = 80; a.fast = true; use(W, 'fares.speed'); if (chance(W, `speed|${key}`) < 0.14) more = [{ run: 'law.stop', a: { why: 'speed', e: a.e } }]; else if (chance(W, `plate|${key}`) < 0.2) { W.cab.plates.push(W.now); use(W, 'fares.plate'); } else if (chance(W, `hit|${key}`) < 0.045) more = [{ run: 'cars.hit', a: { e: a.e } }]; } else if (chance(W, `late|${key}`) < 0.35) { a.tip = 0; a.rough = false; } }
  if (ask.w === 'runner') { a.nopay = true; if (o.id === 'after them') { const r = C.run(W, D, { key: `runner|${a.e}`, start: -4, knows: 0.8, care: 'plain' }), got = !r.away || r.p < 0.45; more = [{ stay: Math.max(2, Math.round(r.secs / 30)), why: 'after a runner' }]; note(W, { r: 'fares.runner', k: got ? 'runner.caught' : 'runner.gone', who: me, to: a.who, at: a.from, n: { secs: r.secs }, b: [a.e, b], v: 1 }); if (got) { a.nopay = false; Me.learnBy(W, 'hand', 0.004); } use(W, 'fares.chase'); } else { const e = note(W, { r: 'fares.runner', k: 'runner.let', who: me, to: a.who, at: a.from, n: { pence: a.pence }, b: [a.e, b], v: 0 }); if (a.who) { W.debtOf?.(W, { who: a.who, to: me, what: 'money', pence: a.pence, why: 'a fare run off on', from: e }); } } }
  if (ask.w === 'wait' && o.id === 'wait') { a.tip = 100; more = [{ stay: 10, why: 'waits for the rider' }]; if (a.who) like(W, a.who, 0.02, a.e); }
  if (ask.w === 'parcel' && o.id === 'take it') { a.tip = 500; const e = note(W, { r: 'fares.parcel', k: 'parcel', who: me, to: a.who, at: a.from, n: { dest: a.to }, b: [a.e, b], v: 1 }); if (chance(W, `parcel|${key}`) < 0.09) more = [{ run: 'law.stop', a: { why: 'the parcel', e } }]; }
  if (ask.w === 'tail') { use(W, 'fares.tailed'); const r = o.id === 'lose them' ? C.drive(W, D, { key: `tail|${a.e}`, care: 'plain', rider: !!a.who }) : null; if (r) more = [{ stay: 3, why: 'round by the back roads' }]; note(W, { r: 'fares.tailed', k: 'tailed', who: me, to: a.who, at: a.from, n: { how: o.id, lost: r ? r.away : undefined }, b: [a.e, b], v: 1 }); }
  if (ask.w === 'settle') more = [{ run: 'matters.bycab', a: { mt: a.mt, how: o.id, e: a.e, b } }]; if (ask.w === 'talker') a.talk = o.id === 'let them talk'; if (ask.w === 'face') { if (a.who) { like(W, a.who, o.id === 'give his name' ? 0.02 : -0.02, a.e); a.talk = o.id === 'give his name'; } }
  Me.steps(W, [...more, { run: 'fares.paid', a }]); } };
export const OFFERS = [(W, D) => { if (W.me.nocar || !W.cab) return []; const nxt = W.nextWord(W), slack = Math.min(180, nxt - W.now - 25), x = minOf(W.now); if (slack < 40 || (x > 60 && x < 330)) return []; return [{ id: 'work the rank', do: 'fares.work', a: { until: W.now + slack }, f: { mins: slack, gain: Math.round(slack * 4.2 * demand(W, D) * (x >= 1320 || x < 360 ? 0.8 : 1)), tag: 'work' } }]; }];
export const DO = { 'fares.work': (W, D, a, b) => { const e = note(W, { r: 'fares.work', k: 'works', who: D.roles.me, at: W.me.where.at, n: { until: a.until, place: W.me.carAt }, b: [b], v: 0 }); Me.steps(W, [{ go: W.me.carAt }, { run: 'fares.begin', a: { until: a.until, e } }]); } };
RUN['fares.begin'] = (W, D, a) => { Me.set(W, 'plan', { do: 'fares.next', until: a.until, e: a.e }); };
export const settleDay = (W, D) => { const bad = W.cab.name.filter((m) => W.now - m < 7 * DAY).length, r = D.ids.reduce((s, p) => s + W.regard[p], 0) / D.ids.length; W.cab.word = clamp(1 + (r - 0.3) * 0.8 - bad * 0.05, 0.6, 1.3); W.cab.name = W.cab.name.filter((m) => W.now - m < 7 * DAY); use(W, 'fares.word'); };
export const onHand = onHim; export { hhmm, isDark, spend, stands };

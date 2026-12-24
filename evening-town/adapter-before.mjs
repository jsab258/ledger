// The evening's four calls answered by the town AS IT STOOD on stage-1-build (a83022f7a), to measure the gap. Thin: it
// turns the evening's words into the town's and back, and holds no rule. Where the town has nothing to ask, it says so
// (LACKS) and the case fails. check/gap.mjs --before runs it against a copy of that commit.
import { L, G, LOCAL_INTENT, newTown, passTown, saveTown } from './lib/open.mjs';
export const LACKS = (what) => { const e = new Error(what); e.lacks = true; throw e; };
const T = L.RULES.game, E = L.EYES.fns, LAW = L.LAW.fns, M = L.MONEY.fns;
export const DAY2 = 2 * 1440; // Wednesday 17 October: minute 0 of the evening's clock is the town's Wednesday midnight
const PLACES = { mickeys: ['mickeys', 7.2, 36], rank: ['street', 6.2, 38.5], laveracks: ['street', 6.4, 26.8], quay: ['street', 0, 58], adas: ['street', -7.2, 30.6], pearts: ['street', -7.2, 7.3], ritas: ['street', 6.6, -29], lane: ['street', 13, -23.6], box: ['street', 6, -11.2], way: ['street', 0, 20] };
let ready = false;
export async function open() {
  if (!ready) await newTown({ seed: 1 });
  ready = true;
}
const at = (min) => { G.t = DAY2 + min; };
// Two people in an empty street: what the town's own eyes and ears make of Frank there.
function seen(s) {
  const P = G.people.ada, T0 = G.env, keep = [P.x, P.z, P.ang, P.space, P.awake, P.gone, P.mind.fam, P.mind.inh];
  G.env = Object.assign({}, T0, { lightAt: () => s.light, los: () => s.view !== false });
  const rain = [G.weather.rain, G.weather.mist];
  Object.assign(G.weather, { rain: 0, mist: 0 });
  Object.assign(P, { x: 0, z: 0, ang: 0, space: 'street', awake: true, gone: false });
  Object.assign(P.mind, { fam: s.knows ? 1 : 0, inh: s.knows ? 1 : 0 });
  Object.assign(G.tom, { x: 0, z: s.metres, space: 'street', inCar: false, coat: true, v: 1, run: false, ang: s.turned ? 0 : Math.PI });
  at(s.light === 1 ? 1000 : 1200);
  try {
    const t = L.tomTarget(), r = L.sense(P, t);
    if (!r.see) return 0;
    const who = L.identify(P, r.c, r.d, t);
    return who === 'tom' || who === 'owner' ? 5 : who === 'coat' ? 3 : L.faceScore(P, r.c, r.d, t) > T.town.faceRungAboveFaceScore ? 4 : 2;
  } finally {
    G.env = T0;
    Object.assign(G.weather, { rain: rain[0], mist: rain[1] });
    Object.assign(P, { x: keep[0], z: keep[1], ang: keep[2], space: keep[3], awake: keep[4], gone: keep[5] });
    Object.assign(P.mind, { fam: keep[6], inh: keep[7] });
  }
}
const NOISE = { glassStone: 'brokenGlass', crash: 'cab', shout: 'shout' };
const far = (what, min) => (NOISE[what] ? E.reach(NOISE[what], ((min % 1440) / 60), false) : LACKS('the town has no reach for ' + what));
// A witness as the town reads one: warm or cold to him, frightened, paid, upright.
const CHOICE = { ask: 'talk round', truth: 'talk round', sorry: 'talk round', pay: 'pay', threaten: 'threaten', right: 'put it right', leave: 'let go' };
export const RULES = {
  'base.roll': (seed, name) => { L.install(globalThis, seed, L.CLOCK_OPTIONS); return globalThis.__ledgerClock.random.fork(name).next(); },
  'base.wobble': () => LACKS('no such draw in the town'),
  'base.far': (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  'base.clamp': (v, a, b) => (v < a ? a : v > b ? b : v),
  'clock.minutesIn': (s) => (s * 60) / L.SECS_PER_HOUR,
  'clock.secondsIn': (m) => (m * L.SECS_PER_HOUR) / 60,
  'clock.reading': (min) => { at(min); const d = L.day(), h = L.hour(); return { day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][d % 7], date: 15 + d, hour: Math.floor(h), minute: Math.floor(min) % 60 }; },
  'clock.daylight': (min) => { at(min); const n = L.nightF(); return n === 0 ? 'day' : n === 1 ? 'dark' : 'dusk'; },
  'clock.quietStreet': (min) => { const h = (min % 1440) / 60; return h >= T.foot.nightFromHour || h < T.foot.nightUntilHour; },
  'senses.caught': seen,
  'senses.hears': (s, min) => s.metres <= far(s.what, min) * (s.indoors ? L.RULES.noise.throughAWindowTimes : 1),
  'senses.carries': (what, min) => far(what, min),
  'senses.lightAt': (place, min) => { at(min); const [space, x, z] = PLACES[place]; return L.G.env.lightAt(x, z, space); },
  'senses.sureOf': (rung) => { const S = L.RULES.seeing; return rung <= 0 ? 0 : rung === 1 ? L.RULES.memory.heardSure : S.sureBase * (rung === 5 ? 1 : S.sureIfNotNamedTimes); },
  'suspect.suspects': () => LACKS('nobody in the town weighs one man against another'),
  // gossip.js: a chance by fondness and talkativeness at every meeting; the compiled town: sureness x tie x 0.8 against 0.2
  'travel.passes': (s) => s.sure * (s.tie || 0) * 0.8 >= 0.2,
  'travel.thinned': (h) => ({ slots: h.slots, lost: h.lost, sure: h.sure * L.RULES.gossip.toldSureTimes, hop: h.hop + 1 }), // a telling is weaker and never poorer
  'stage.fits': () => LACKS('the town writes its lines inside its rules'),
  'stage.retold': () => LACKS('what Frank says goes round as a kind of act, never in words'),
  'stage.clockWords': () => LACKS('the town says whole hours only'),
  'stage.sumWords': (pence) => M.words(pence),
  'minds.named': (h) => (h.by ? h.by : h.rung > 1 ? 'a man' : 'nobody'), // a name once told never wears off
  'witness.wouldReport': (s) => {
    const P = { mind: { regard: s.regard * 2 - 1, fear: s.afraid ? T.foot.walk.threatFearTo : 0, by: { 1: { src: 'saw', who: 'tom', sure: 0.95 } } }, def: { upright: s.law >= 0.8, nostmt: s.law <= 0.15 } };
    return L.wouldTell(P, { id: 1 });
  },
  'witness.yields': (nerve) => nerve < T.foot.walk.threatWorksBelowNerve,
  'witness.takesMoney': (s) => E.reached('pay', { regard: 0, nerve: 0.5, venal: s.greed, upright: s.law >= 0.8, crime: 1, pocketPence: 1e6 }).stops,
  'witness.reached': (s) => {
    const c = CHOICE[s.act] || LACKS('Frank cannot say that it was not him, nor name another');
    const r = E.reached(c, { regard: s.regard * 2 - 1, nerve: s.nerve, venal: s.greed, upright: s.law >= 0.8, crime: s.blow ? 2 : 1, damage: !s.blow, askedBefore: false, pocketPence: 1e6 });
    return { tonight: r.stops ? 'stops' : 'goes', signs: r.stops ? 'no' : 'yes', name: 'keeps', takes: !!r.bought, afraid: r.fearTo != null, caught: false };
  },
  'constable.cause': (s) => (s.named ? 'named' : LACKS('the constable of the town comes on a named statement or not at all')),
  'constable.officer': (s) => {
    const items = s.watchOn ? [{ id: 'watch', unlawful: true }] : [];
    const a = { pockets: 'stand and be searched', run: 'run', pay: 'a word', deny: 'a word' }[s.act] || LACKS('no such answer to a constable in the town: ' + s.act);
    const r = LAW.answerChallenge(a, { carried: items, weakCause: s.cause === 'none' || s.cause === 'weak', noteOffered: s.act === 'pay', officerBought: false });
    return { does: r.keeps.length ? 'takes' : r.result === 'searched' ? 'leaves' : r.result === 'a chase' ? 'notes' : r.result === 'talked round' ? 'leaves' : 'warns' };
  },
  'constable.comes': (s) => (s.calledMin != null ? s.calledMin + LAW.afterDeed({ reported: true }).withinGameMinutes : LACKS('no round past a broken window')),
  'money.counted': (pence) => { const r = T.econ.rentPence; return pence >= r ? { paid: true, over: pence - r, short: 0 } : { paid: false, over: 0, short: r - pence }; },
  'money.sources': () => LACKS('the flows go between three pots: nobody can say which pound came from whom'),
};
// ---------- typed words ----------
const INTENT = { threaten: 'threaten', bribe: 'pay', lie: 'deny', agree: 'yes', refuse: 'no', ask: 'ask', flatter: 'care', smalltalk: 'small' };
export const typed = (c) => {
  const r = LOCAL_INTENT ? LOCAL_INTENT(c.text) : LACKS('no reader');
  return { act: INTENT[r.intent], about: { me: 'frank', other: undefined }[r.topic] ?? r.topic, pence: r.amount ? r.amount * 100 : null };
};
// ---------- the four calls, over the living town ----------
export async function begin(D, seed) {
  await newTown({ seed });
  passTown(DAY2 + 1020 - G.t);
  G.money.clean = 400;
  return { state: { ev: [], broke: null }, out: [] };
}
export function step(S, i) {
  const m0 = G.t, put = (p) => { const q = PLACES[p] || PLACES.way; Object.assign(G.tom, { space: q[0], x: q[1], z: q[2] }); };
  const pass = (minutes) => { const end = G.t + minutes; while (G.t < end - 1e-9) { L.simStep(Math.min(2, (end - G.t) * 2)); L.gameStep(0); } };
  if (i.time) pass(i.time / 2);
  else if (i.until) pass(Math.max(0, i.until + DAY2 - G.t));
  else if (i.frank) put(i.frank.at);
  else if (i.crash) S.ev.push(L.act('crash', { noiseR: 44 }).id);
  else if (i.hands === 'break') { S.broke = L.act('window_in', { thing: "Rita's window", noiseR: 45 }).id; S.ev.push(S.broke); }
  else if (i.hands === 'sleep' || i.hands === 'sleepout') passTown(DAY2 + 1935 - G.t);
  else return { state: S, out: [], lost: i.choose ? 'a line of the evening' : i.hands || Object.keys(i)[0] };
  return { state: S, out: [], minutes: G.t - m0 };
}
export const save = () => saveTown();
export const load = () => LACKS('the page puts a save back, not the rules');
export const end = (S) => ({ min: Math.round(G.t - DAY2), pence: G.money.clean + G.money.dirty, watch: null, window: S.broke ? 'broken' : 'whole', paid: false, owed: [], moments: [], ledger: [], told: G.transfers.filter((t) => S.ev.includes(t.e)).map((t) => t.a + '>' + t.b + ':' + G.ev[t.e].kind).concat(S.ev.flatMap((e) => G.named.filter((P) => P.mind.by[e] && P.mind.by[e].src === 'told' && P.mind.by[e].from).map((P) => P.mind.by[e].from + '>' + P.id + ':' + G.ev[e].kind))) });

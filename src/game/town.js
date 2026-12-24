// Builds: TP-02.4 (the act hook: each act goes out under the families its kind belongs to, act.crime, act.killing,
// act.damage and act.menace; the real town's hour as town.found, town.went, town.ellis and town.taken; A2).
// LEDGER, the whole game: the system "town". THE BRIDGE TO THE GAME'S REAL TOWN CODE (way A, his decision):
// the game's own C++ town rules, compiled for the browser (tools/lane/one-sim), run inside this page. This file
// holds no town rule. It hands the town the clock each step, tells it what he was seen doing, and hands back
// what each hour did. What changed for the player is in production/lane/ONE-SHOT-SIM-DIFFERENCES.md.
//
//   every step        town.tick(G.t, area): the hours that began come back; their news is given out as 'town.found',
//                     'town.went', 'town.ellis' and 'town.taken'
//   a sighting        seeing.js witness() -> G.hooks.sighted: one call a witness, at the rung his memory supports
//   damage            the week's one deed (the first act of a kind marked damage), with everyone who saw it
//   what people know  the nine people of both casts are told by the real town's talk, never by gossip.js
//   the police        who went to the police over the damage, DS Ellis's mornings, the arrest and its hours
//   the save          the town travels in the save as G.x.town.saved; a save from before it opens a fresh town
import { register, emit, on } from './core.js';
import { num } from './data.js';
import { G } from '../state.js';
import { clamp } from '../util.js';
import { KINDS } from '../kinds.js';
import { remember } from '../events.js';
import { ringing, tell, lostAfter } from '../gossip.js';
import { temperOf, regardOf, ownStreet, meansToReport, castWithoutBodies, castWithTies } from './people.js';
import { RULES } from '../rules.js';
import { AREA_OF_ROOM, AREA_OF_ZONE, PLACE_OF_ROOM, PLACE_OF_AREA, NOWHERE } from './tune/town.js';
import wasmBytes from './sim/one-sim.wasm';
import castText from './sim/hook-cast.txt';
import { openTown, openTownFromOldSave, PROTOTYPE_TO_CAST, CAST_TO_PROTOTYPE, PROTOTYPE_ACTS, TOWN_OWN_FACTS, NightAnswer, WeekAnswer } from './sim/one-sim-bridge.mjs';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_I = num('code.town.i');
const N_LENGTH_40 = num('code.town.length_40');
const N_LENGTH_400 = num('code.town.length_400');
const N_SLICE_ARG_1 = num('code.town.slice_arg_1');

const T = RULES.game.town;
// The town's code is compiled once for the page, and every town opened runs that same compiled code with a
// memory of its own. While the page loads a throwaway town lives through its first hours, so the real town's
// first hourly call is not the compiled code's first run, inside a logic step (8.11.1: the town step at most
// 2 ms a frame; read at 2.6 ms before this, B-026 and B-027). The throwaway town is dropped: nothing of it
// reaches the world, and a town draws on no chance but its own rules'.
const WARM_HOURS = num('tech.town_warm_up_game_hours');
let compiled = null;
const townCode = () =>
  compiled ||
  (compiled = WebAssembly.compile(wasmBytes).then(async (code) => {
    try {
      const warm = await openTown({ wasm: code, castJson: castJson(), startMinute: 0 });
      for (let h = 1; h <= WARM_HOURS; h++) warm.tick(h * N_GAME_MINUTES_PER_HOUR + 1); // each hour's call and the talk of the minute after it
    } catch (e) {
      console.error('GAME FAULT town: the warm-up town failed: ' + String((e && e.message) || e));
    }
    return code;
  }));
let castOnce = null;
const castJson = () => castOnce || (castOnce = castWithTies(castText));
const S = { where: new Map(), saidRound: null, town: null, opening: null, queue: [], fault: null, gen: 0, lost: null, hours: 0 };
const X = () => G.x.town;

export const townReady = () => S.opening || Promise.resolve(!!S.town);
export const inRealCast = (id) => !!PROTOTYPE_TO_CAST[id];
export { NightAnswer, WeekAnswer };

// Where he stands, as an area of the cast file.
export function areaNow(x, z, space) {
  const t = G.tom;
  space = space || t.space;
  if (AREA_OF_ROOM[space]) return AREA_OF_ROOM[space];
  x = x === undefined ? (t.inCar ? G.car.x : t.x) : x;
  z = z === undefined ? (t.inCar ? G.car.z : t.z) : z;
  const zone = G.env.zone(x, z);
  if (AREA_OF_ZONE[zone]) return AREA_OF_ZONE[zone];
  if (z > T.quayStreetMickeysAboveZMetres) return 'mickeys';
  if (z > T.quayStreetBusStopAboveZMetres) return 'bus_stop';
  if (z > T.quayStreetNewsagentAboveZMetres) return 'newsagent';
  if (z > T.quayStreetRitasAboveZMetres) return 'ritas';
  return 'chapel';
}
// the compiled town's ladder starts a rung lower (0 someone, 1 a shape, 2 a mark, 3 a face, 4 himself); a coat or a cab
// put to him since is himself
const rungOf = (m) => (m.who === 'tom' || m.who === 'owner' ? T.rungRecognised : clamp((m.rung || 0) - 1, 0, T.rungRecognised - 1));
// the story's name in the compiled town. Some first words are its own rules' (threat_, police_d, ...): a spoken threat of
// his was refused there, and never went round, until 24 December 2026
const factOf = (E) => {
  const name = E.kind + '_e' + E.id;
  return TOWN_OWN_FACTS.starts.some((p) => name.startsWith(p)) ? 'act_' + name : name;
};
const wordsOf = (E) => KINDS[E.kind].truth(E);

function open(gen, make) {
  S.town = null;
  S.fault = null;
  S.opening = make()
    .then((r) => {
      if (gen !== S.gen) return false;
      S.town = r.town || r;
      if (r.lost) S.lost = r.lost; // a save from before the town: what the player loses, in plain lines
      for (const h of r.hours || []) hour(h);
      const q = S.queue;
      S.queue = [];
      for (const fn of q) run(fn);
      return true;
    })
    .catch((e) => {
      S.fault = String((e && e.message) || e);
      console.error('GAME FAULT town: ' + S.fault);
      return false;
    });
  return S.opening;
}
// Everything told to the town goes through here: before the town is open it waits its turn; a refusal is kept and shown.
function run(fn) {
  if (!S.town) return void S.queue.push(fn);
  try {
    sync();
    return fn(S.town);
  } catch (e) {
    X().refused.push(String((e && e.message) || e).slice(0, N_SLICE_ARG_1));
    if (X().refused.length > N_LENGTH_40) X().refused.shift();
    return undefined;
  }
}
// The town step's time, for the tick log (8.11.1: at most 2 ms a frame). The shell hands in the stopwatch; the
// simulation reads no machine clock of its own, and no outcome reads this time.
let watch = () => 0,
  spentMs = 0;
export function townStopwatch(fn) {
  watch = fn;
}
export function townSpentMs() {
  const ms = spentMs;
  spentMs = 0;
  return ms;
}
// WHERE THE PAGE HAS ITS PEOPLE, for the real town's talk (24 December 2026). The town passed its news by its own
// timetable, and the page walks its people by another: of 51 tellings 51 were between two who were not together. Now
// the page keeps a record of where everybody of both casts stood at each round of the talk (every six game minutes,
// also through a night slept away), and the town asks it for that round's minute. Nobody tells anybody anything unless
// their two bodies are in one room, or out of doors within talking range, or they are on the telephone to each other.
const ROUND = num('tech.gossip_pass_game_min');
const BOTH = Object.keys(PROTOTYPE_TO_CAST);
function whereabouts(now) {
  const r = Math.floor(now / ROUND) * ROUND;
  if (S.where.has(r)) return;
  const calls = [];
  for (const [A, B, m] of X().ranTo >= r ? [] : ringing()) {
    // on the telephone: two of the real cast talk by the town's own rule (sync hands it the call), any other pair here
    if (inRealCast(A.id) && inRealCast(B.id)) calls.push([A.id, B.id]);
    else tell(A, B, m, 'by telephone', true);
    X().rang.push([A.id, B.id, r]);
    if (X().rang.length > N_LENGTH_400) X().rang.shift();
  }
  X().ranTo = r; // in the save: a week loaded inside a round does not ring twice
  S.where.set(r, { bodies: BOTH.map((id) => bodyOf(G.people[id])).filter(Boolean), calls });
  for (const k of S.where.keys()) if (S.where.size > T.whereaboutsKeptRounds) S.where.delete(k);
}
function bodyOf(P) {
  if (!P) return null;
  const away = P.dead || P.down || P.gone || P.space === 'off' || P.space === 'home';
  return { id: P.id, place: away ? NOWHERE : (PLACE_OF_ROOM[P.space] ?? (P.space === 'street' ? PLACE_OF_AREA[areaNow(P.x, P.z, 'street')] : null) ?? NOWHERE), space: away ? '' : P.space, x: P.x, z: P.z };
}
const whereAt = (minute) => S.where.get(Math.floor(minute / ROUND) * ROUND) || null;
function sync() {
  if (!S.town || G.t < S.town.now()) return;
  const t0 = watch();
  whereabouts(G.t);
  const newRound = tempers();
  const hours = S.town.tick(G.t, areaNow(), whereAt);
  for (const h of hours) hour(h);
  if (newRound || hours.length) told(); // what this round's talk passed on is in their minds here at once, not on the hour
  spentMs += watch() - t0;
}
// WHAT THEY ARE LIKE, for the real town's own talk and reports (24 December 2026): their file's dials, how he stands with
// each now, whether the week's deed was done on their street, and what he has stopped them reporting. Said at every
// round of the talk and after a load: the page's word stands, whatever the real town's own week has made of it since.
function tempers() {
  const round = Math.floor(G.t / ROUND);
  if (S.saidRound === round) return false;
  const x = X(),
    again = S.saidRound === null && x.saidAt === round; // a week loaded inside a round: what was said at its start stands
  if (!again) x.saidRegard = {};
  x.saidAt = round;
  const deed = x.deeds.find((q) => q.deed),
    E = deed && G.ev[deed.e];
  if (S.saidRound === null) for (const [id, f] of castWithoutBodies()) S.town.temper(id, { ...f.temper, regard: f.regard });
  for (const id of BOTH) {
    const P = G.people[id];
    if (!P) continue;
    const t = temperOf(P),
      said = x.saidRegard[id] ?? regardOf(P);
    x.saidRegard[id] = said;
    const say = { nerve: t.nerve, greed: t.greed, mouth: t.mouth, law: t.law, grudge: t.grudge, regard: said, ownStreet: ownStreet(P, E), noReport: P.mind.mem.filter((m) => m.noReport).map((m) => factOf(G.ev[m.e])) };
    if (E && !say.noReport.includes(factOf(E)) && P.mind.by[E.id] && !meansToReport(P, E)) say.noReport.push(factOf(E)); // who goes over the deed is one question, asked once (game/people.js)
    S.town.temper(id, say);
  }
  S.saidRound = round;
  return true;
}
// Somebody the real town has no mind for (a passer-by, Grace, the Tangs) told one of its people: it is the town's story now.
function toldTown(A, B, m, E) {
  if (!m || !inRealCast(B.id)) return;
  if (inRealCast(A.id) && !A.anon) return; // the two talk by the town's own rule
  run((town) => town.told({ minute: G.t, who: B.id, from: A.anon && A.id ? 'a passer-by' : A.def.name, fact: factOf(E), area: areaNow(E.x, E.z, 'street'), words: wordsOf(E), certainty: clamp(m.sure, T.certaintyAtLeast, 1), hops: Math.max(1, m.hop), rung: rungOf(m) }));
}
// One hour of the real town, as the game's own hour gives it.
function hour(h) {
  const x = X();
  S.hours++;
  const deed = (x.deeds.find((q) => q.deed) || {}).e;
  for (const f of h.found) emit('town.found', { who: CAST_TO_PROTOTYPE[f.who] || f.who, e: deed, t: f.atMinute });
  for (const w of h.went) {
    x.went.push({ who: CAST_TO_PROTOTYPE[w] || w, t: h.minute });
    emit('town.went', { who: CAST_TO_PROTOTYPE[w] || w, e: deed }); // a walk to the phone box, which he may still cut short (game/walks.js)
  }
  if (h.ellis) x.ellis = { why: h.ellis, t: h.minute, shown: false };
  if (h.taken) x.taken = { how: h.taken, t: h.minute, until: h.heldUntil, shown: false };
  // the hour's news for the rest of the game, each under its own name (A2, B-055): DS Ellis comes, or he is taken
  if (h.ellis) emit('town.ellis', h);
  if (h.taken) emit('town.taken', h);
}
// What the real town's talk has passed to the people of both casts becomes their memory here: a telling, from whom,
// how many tellings from the one who saw it. gossip.js no longer passes anything between two people of the real cast.
function told() {
  if (!S.town) return;
  const x = X();
  for (const k of S.town.knows()) {
    const m = /^player\.([a-z0-9_]+)_e(\d+)$/.exec(k.topic);
    const id = CAST_TO_PROTOTYPE[k.who];
    if (!m || !id || k.saw) continue;
    const P = G.people[id],
      E = G.ev[+m[2]];
    if (!P || !E || P.mind.by[E.id]) continue;
    const from = CAST_TO_PROTOTYPE[k.from] || null;
    remember(P, E, {
      src: 'told',
      from,
      who: k.names ? 'tom' : 'man',
      sure: clamp(k.sure, 0, 1),
      heat: clamp(KINDS[E.kind].sev * T.toldHeatShareOfSeverity + T.toldHeatAdded, 0, 1),
      hop: k.hops,
      lost: lostAfter(k.hops),
    });
    x.chains.push({ who: id, e: E.id, from: k.from, hops: k.hops, t: Math.round(G.t) });
    if (x.chains.length > N_LENGTH_400) x.chains.shift();
  }
}
// A witness saw him: told to the town once a witness and event, and again only if he was then seen better.
function sighted(P, E, r) {
  const how = (PROTOTYPE_ACTS[E.kind] || KINDS[E.kind].town || {}).tell || (KINDS[E.kind].damage ? 'deed' : KINDS[E.kind].val < 0 ? 'saw' : 'open');
  if (how !== 'saw' || !inRealCast(P.id) || (r.src !== 'saw' && r.src !== 'self')) return;
  const x = X(),
    key = E.id + ':' + P.id,
    rung = rungOf(r);
  if (x.fed[key] >= rung) return;
  x.fed[key] = rung;
  const what = { minute: G.t, who: P.id, rung, fact: factOf(E), area: areaNow(E.x, E.z, 'street'), words: wordsOf(E), certainty: clamp(r.sure, T.certaintyAtLeast, 1) };
  run((town) => town.saw(what));
}
// An act is over: if it damaged a thing, it is the week's deed (the first), with everyone who saw it done.
// An act of his goes out under the families its kind belongs to (KINDS: crime, damage, how it reads), so that each
// system hears only the acts it acts on, never every act to throw most away (TECH-PLAN 2 layer 4; A2, B-047): a crime,
// a killing, damage, menace. The rivals hear nothing from here: they read what their own people saw (game/rivals.js).
function actHeard(E) {
  const k = KINDS[E.kind];
  if (!k) return;
  if (k.crime >= 1) emit('act.crime', E);
  if (k.crime >= T.killingFromCrimeLevel) emit('act.killing', E);
  if (k.damage) emit('act.damage', E);
  if (k.val < 0) emit('act.menace', E);
}
// damage by hand: the deed the real town's week follows
function acted(E) {
  const x = X();
  // a passer-by of the crowd is nobody of the cast: the town is told only of people it can name (they are dropped by the bridge too)
  const wit = (E.wit || []).filter((id) => G.people[id] && !G.people[id].anon).map((id) => ({ id, rung: rungOf(G.people[id].mind.by[E.id] || {}) }));
  const what = { minute: G.t, area: areaNow(E.x, E.z, 'street'), thing: E.thing || 'a window', said: (E.thing || 'a window') + ' was damaged', witnesses: wit, fact: factOf(E), words: wordsOf(E) };
  run((town) => {
    if (town.deedHeld()) {
      // the real week follows one deed: a further piece of damage becomes talk, one telling a witness
      for (const w of wit) if (inRealCast(w.id)) town.saw({ minute: G.t, who: w.id, rung: w.rung, fact: what.fact, area: what.area, words: what.words });
      x.deeds.push({ e: E.id, deed: false });
    } else {
      const r = town.deed(what);
      x.deeds.push({ e: E.id, deed: true, taken: r.taken.map((w) => w.id), dropped: r.dropped.map((w) => w.id) });
    }
  });
}

register({
  id: 'town',
  fresh: () => ({ saved: null, fed: {}, went: [], ellis: null, taken: null, deeds: [], chains: [], refused: [], rang: [], ranTo: -1, saidAt: -1, saidRegard: {}, answered: {} }),
  loaded(x) {
    const gen = ++S.gen;
    S.queue = [];
    S.where = new Map();
    S.saidRound = null;
    G.hooks.whereabouts = whereabouts;
    S.lost = null;
    G.hooks.sighted = sighted;
    G.hooks.toldTown = toldTown;
    x.rang = x.rang || [];
    x.ranTo = x.ranTo ?? -1;
    x.saidRegard = x.saidRegard || {};
    G.hooks.acted = actHeard; // every system hears the acts it acts on, by family (act.crime and the others below)
    G.hooks.townPair = (A, B) => inRealCast(A.id) && inRealCast(B.id); // gossip.js leaves these to the real town
    G.hooks.townEllis = () => (S.town || S.opening ? !!(x.ellis && !x.ellis.shown && G.t - x.ellis.t < T.ellisComesWithinGameHoursOfTheTownSayingSo * N_GAME_MINUTES_PER_HOUR) : null);
    G.hooks.townEllisShown = () => x.ellis && (x.ellis.shown = true);
    G.hooks.beforeSave = () => {
      if (S.town && gen === S.gen) {
        sync();
        x.saved = S.town.save();
      }
    };
    if (x.saved) open(gen, () => townCode().then((code) => openTown({ wasm: code, castJson: castJson(), saved: x.saved })));
    else if (G.events.length > 1 && G.t > RULES.time.weekStartsGameMinute + 1)
      // a save from before the town was the real one: a fresh town at its clock, told what its people saw with their
      // own eyes. It runs the page's one compiled code too, so its first hour is no first run either (B-027).
      open(gen, () =>
        townCode().then((code) =>
          openTownFromOldSave({ wasm: code, castJson: castJson(), old: { t: G.t, minds: G.minds, events: G.events }, areaOf: (E) => areaNow(E.x, E.z, 'street'), wordsOf: (E) => (KINDS[E.kind] ? wordsOf(E) : 'he was seen') }),
        ),
      );
    else open(gen, () => townCode().then((code) => openTown({ wasm: code, castJson: castJson(), startMinute: Math.floor(G.t) })));
  },
  whileAway: ['step'],
  step() {
    if (S.town) sync();
  },
  hook: {
    ready: () => townReady(),
    open: () => !!S.town,
    fault: () => S.fault,
    lost: () => S.lost,
    hoursRun: () => S.hours,
    knows: () => (S.town ? S.town.knows() : []),
    state: () => (S.town ? S.town.state() : null),
    now: () => (S.town ? S.town.now() : null),
    areaNow: () => areaNow(),
    placeOf: (id, minute) => (S.town ? S.town.placeOf(id, minute) : null),
    deedHeld: () => (S.town ? S.town.deedHeld() : null),
    x: () => X(),
    // ER-EYES-05: the chain of sightings and tellings by which somebody holds a story, back to the one who saw it
    chain(personId, eventId) {
      const out = [];
      let id = personId;
      for (let i = 0; i < N_I && id; i++) {
        const P = G.people[id],
          m = P && P.mind.by[eventId];
        if (!m) break;
        out.push({ who: id, how: m.src, from: m.from || null });
        if (m.src !== 'told') break;
        id = m.from;
      }
      return out;
    },
  },
});

// His answers reach the town's own week (the asks, the tea, the week's end), so its own stories of them are right.
export function townAnswerAsk(askDay, answer) {
  const x = X();
  if (x.answered['ask' + askDay]) return;
  x.answered['ask' + askDay] = answer;
  run((town) => town.answerAsk(askDay, answer, G.t));
}
export function townWeekGive(answer) {
  run((town) => {
    if (town.weekAsksNow(G.t) && town.weekAsk(G.t)) town.weekGive(answer, G.t);
  });
}
on('act.damage', acted);

// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: eyes and ears (DESIGN 2, A1 to A4, A10, A21, A23, A26, A27, A32 to A34, A38). Pure. Unreal ports it and
// passes test/cases/eyes.json. The real town code holds the canonical perception (its rows pass in the browser
// copy); this piece holds the parts of being seen that are new in the design and not yet behind the town's door.
import { TUNE as T } from '../tune/foot.js';
import { num } from '../data.js';
import { PIECE as FOLK, RUNGS } from './folk.js';
const F = FOLK.fns,
  MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_FORCED_CUPBOARD = num('code.pieces.eyes.forced_cupboard');
const N_GLANCE = num('code.pieces.eyes.glance');
const N_M = num('code.pieces.eyes.m');
const N_ROUND_100 = num('code.pieces.eyes.round_100');
const N_ROUND_1000 = num('code.pieces.eyes.round_1000');
const N_RUNG_3 = num('code.pieces.eyes.rung_3');
const N_RUNG_4 = num('code.pieces.eyes.rung_4');
const N_RUNG_5 = num('code.pieces.eyes.rung_5');

// What a watcher catches of him, by the one ladder (pieces/folk.js caught). s: { metres, light (0..1), knowsHim,
// lineOfSight, still, inDoorway, backTurned, coat, marked, peopleNear, torchOn, scarfAndHat, newCoatSince, sawOldCoat, facing }
function caught(s) {
  if (s.lineOfSight === false || s.facing === false) return { rung: 0, what: RUNGS[0], glanceSeconds: null };
  const still = s.inDoorway && s.still && !s.torchOn;
  let light = s.torchOn ? Math.max(s.light, T.torchLightsHimAs) : s.light;
  if (still) light = Math.min(light, T.light.doorway);
  let rung = F.caught({ metres: s.metres, light, knows: s.knowsHim, turned: s.backTurned || s.scarfAndHat, still, plain: !(s.coat || s.marked || s.scarfAndHat || s.carrying) });
  // a second coat breaks the mark rung for anybody who saw the first (ER-COAT-01)
  if (s.sawOldCoat && s.newCoatSince && rung === N_RUNG_3) rung = 2;
  const glance = T.glanceRealSeconds * ((s.peopleNear || 0) >= T.amongPeopleAtLeast ? T.amongPeopleGlanceTimes : 1) / (s.running ? T.runningNoticedTimesFaster : 1);
  return { rung, what: RUNGS[rung], glanceSeconds: rung ? Math.round(glance * N_GLANCE) / N_ROUND_1000 : null };
}
// How far a noise carries: the act, the hour, the rain (without an hour: by day). The doubling by night and the rain's
// share are the one rule's (pieces/folk.js carried).
function reach(act, hour, rain, slow) {
  const minute = hour * MINUTES_PER_HOUR;
  // a footstep is nothing by day and carries its night metres in the small hours; every other act by its day metres
  let m = act === 'footstep' ? (F.quietStreet(minute) ? T.nightFootstepMetres : 0) : F.carried(T.reachMetres[act] || 0, minute);
  if (act === 'footstep' && slow) m *= T.slowWalkHalvesFootsteps;
  if (rain) m = F.carried(m, undefined, 1);
  return Math.round(m * N_M) / N_ROUND_100;
}
const hears = (metres, act, hour, rain) => metres <= reach(act, hour, rain);
// The horn (A32): everyone inside its reach hears it; a waiting fare inside 15 m comes out within 10 s.
const horn = (s) => ({ heardBy: s.listeners.filter((l) => l.metres <= reach('horn', s.hour, s.rain)).map((l) => l.id), fareComesOutWithinSeconds: s.fareMetres != null && s.fareMetres <= T.hornFareComesWithinMetres ? T.hornFareComesWithinRealSeconds : null, alarmsPolice: false });
// A thrown stone or a rattled bin (A23): a watcher inside the reach turns to it and remembers a noise.
const drawn = (metres, what, hour, rain) => (hears(metres, what, hour, rain) ? { turns: true, forSeconds: T.noiseHoldsAWatcherRealSeconds } : { turns: false, forSeconds: 0 });
// Street manners (A10): each gesture is an act, answered within a second.
const MANNERS = { nod: { rung: 0, answer: 'a nod back' }, greeting: { rung: 0, answer: 'a word back' }, 'hard look': { rung: 1, answer: 'looks away or holds it' }, shove: { rung: N_RUNG_4, answer: 'steps back or squares up' }, oi: { rung: 0, answer: 'stops and turns', stopsSeconds: T.oiStopsAWalkerRealSeconds } };
const manner = (g) => (MANNERS[g] ? Object.assign({  }, MANNERS[g]) : null);
// Tails (A2). state: { doubt: 0|1, ended: null }. ev: { rung (what the target caught on a look back), arrived, stopped, cabBehindTimes }
function tail(state, ev) {
  const s = Object.assign({ doubt: 0, ended: null, learned: null }, state);
  if (s.ended) return s;
  if (ev.stopped) return Object.assign(s, { ended: 'he stopped' });
  if (ev.arrived) return Object.assign(s, { ended: 'arrived', learned: ev.arrived });
  const mark = ev.rung === N_RUNG_3 || (ev.cabBehindTimes || 0) >= T.cabBehindTwiceIsADoubt;
  if (ev.rung >= N_RUNG_4) return s.doubt ? Object.assign(s, { ended: 'made' }) : Object.assign(s, { doubt: 1, sign: 'a look back held' }); // the doubt always comes first (ER-TAIL-02)
  if (mark) return Object.assign(s, { doubt: 1, sign: 'a change of pace' });
  return s; // a shape is nothing; losing sight is not failing (ER-TAIL-01)
}
// A foot chase, either way round (A3, DESIGN 8): caught, lost or still on. Always over within 90 s.
function chase(s) {
  if (s.metres <= T.collarWithinMetres && s.fromBehind !== false) return { st: 'caught' };
  if (s.unseenSeconds >= T.lostAfterUnseenRealSeconds) return { st: 'lost' };
  if (s.metres >= T.lostBeyondMetres) return { st: 'lost' };
  if (s.seconds >= T.chaseEndsWithinRealSeconds) return { st: 'lost' };
  return { st: 'on' };
}
// Vaulting (A26): set places only, under 1.2 m, running.
const vault = (s) => (s.setPlace && s.heightMetres < T.vaultUnderMetres && s.running ? { vaults: true, seconds: s.pursuer ? T.pursuerVaultTakesRealSeconds : T.vaultTakesRealSeconds } : { vaults: false, seconds: 0 });
// Searching (A4, A33): time by container, doubled in the dark without a torch; the noise by container, its
// metres by day (a forced cupboard is heard at about 10 m at night).
const search = (container, s = {}) => ({ seconds: (T.searchRealSeconds[container] || T.searchRealSeconds.desk) * (s.dark && !s.torch ? T.searchInTheDarkTimes : 1), noiseMetres: s.forced ? T.reachMetres.forcedCupboard * N_FORCED_CUPBOARD : T.reachMetres.drawer, beamSeenFromStreet: !!(s.torch && s.window) });
// Lifting from a pocket (A34): fixed limits, never a roll.
function lift(s) {
  const felt = s.attentive || s.light > T.liftGoodLightAbove || s.peopleNear < T.liftCrowdAtLeast;
  return { felt, headTurnsFirstBySeconds: felt ? T.headTurnsBeforeFeltRealSeconds : null, holdSeconds: T.liftHoldRealSeconds };
}
// Finding an unseen deed (A38): the first person whose routine passes the trace finds it and holds only the aftermath.
function found(deed, passers) {
  if (deed.hidden || deed.sunk || !deed.trace) return { by: null, atT: null, holds: null };
  const first = passers.filter((p) => p.t >= deed.t).sort((a, b) => a.t - b.t)[0];
  return first ? { by: first.id, atT: first.t, holds: 'aftermath' } : { by: null, atT: null, holds: null };
}
// Taking a parked car (A27): only empty parked cars, loud, six seconds; reported when its owner finds it gone.
const takeCar = (car) => (car.someoneInIt || !car.parked ? {  } : { noise: 'brokenGlass' });
// Trespass (A10): the label of the ground and the hour give the warnings, in order.
function trespass(place, hour, secondsThere) {
  const open = place.label === 'public' || (place.label === 'hours' && hour >= place.openFromHour && hour < place.openUntilHour);
  if (open) return { stage: 'free' };
  const skipFirst = place.label === 'forbidden';
  if (secondsThere >= T.trespassActsAfterRealSeconds) return { stage: 'calls someone or acts' };
  if (secondsThere >= T.trespassSecondWarningAfterRealSeconds || skipFirst) return { stage: 'warns again' };
  return { stage: 'warns' };
}
// Marks that last (A21): bruises three game days, a limp one; caught like any give-away while they last.
const marks = (daysSinceBeaten) => ({ bruised: daysSinceBeaten < T.bruisesLastGameDays, limp: daysSinceBeaten < T.limpLastsGameDays });
// Casing (A23): watched long enough, a place's hours, key holder and open way are learned as the routines have them.
const cased = (minutesWatched, place) => (minutesWatched >= T.casingLearnsAfterGameMinutes ? { openWay: place.openWay } : {  });
// The walk (DESIGN 2 "The walk", ER-EYES-04): a witness who means to tell sets off and is seen going. No phones in
// pockets in 1990: the walk is the timer, and until it ends nothing is on record. s: { metres, inHisSight, onEdge }
function walk(s) {
  const W = T.walk;
  const startsAfterSeconds = W.startsAfterRealSeconds * (s.onEdge ? W.onEdgeStartsSoonerTimes : 1);
  const walkSeconds = s.metres / W.metresPerSecond;
  const lastsSeconds = s.inHisSight ? Math.max(walkSeconds, W.lastsAtLeastRealSecondsInHisSight) : walkSeconds;
  return { startsAfterSeconds, lastsSeconds, standsFirstSeconds: lastsSeconds - walkSeconds };
}
export const PIECE = { name: 'eyes', fns: { walk, caught, reach, hears, horn, drawn, manner, tail, chase, vault, search, lift, found, takeCar, trespass, marks, cased } };

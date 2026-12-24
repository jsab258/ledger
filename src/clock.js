// Advances the simulation: clock, weather, people, witnesses, gossip, fading.
// Also holds, for TP-01: the world step's laps for the trace of spikes (simStopwatch), handed down by the shell.
import { clamp, lerp, rnd, pick } from './util.js';
import { G, hour, SECS_PER_HOUR } from './state.js';
import { stepPeople } from './routines.js';
import { perceiveTick } from './seeing.js';
import { gossipTick, decay } from './gossip.js';
import { los, zoneAt } from './map.js';
import { lightAt, lightOn, bake } from './light.js';
import { RULES } from './rules.js';
import { clock, tickOfMinute, STEP_SECONDS } from './game/time.js';
import { num } from './game/data.js';
import LW_TEXT from '../data/light-weather.json' with { type: 'text' };
// C5b (2.1.4, 5.4.1; LOOK-F01-POST): a bright spell in the one weather record, by light-weather.json bright_spell
const SPELL = JSON.parse(LW_TEXT).weather.bright_spell;
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_ABS = num('code.top.clock.abs');
const N_FLOOR_ARG_0 = num('code.top.clock.floor_arg_0');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_MIN_ARG_1 = num('code.top.clock.min_arg_1');
const N_N = num('code.top.clock.n');

const WX = RULES.weather,
  TICK = RULES.ticking;
export function initEnv(camYaw) {
  bake();
  G.env.los = los;
  G.env.lightAt = lightAt;
  G.env.lightOn = lightOn;
  G.env.zone = zoneAt;
  if (camYaw) G.env.camYaw = camYaw;
}
export function setWeather(kind) {
  G.weather.kind = kind;
  G.weather.next = G.t + rnd(WX.changesAfterGameMinutesAtLeast, WX.changesAfterGameMinutesAtMost);
}
// C5b: the weather set whole, from the next step and with no blend: kind, rain, mist and wet as given, and with
// bright true a bright spell lit until the game minute brightUntil (light-weather.json bright_spell). The spell lives
// in the weather record, so a save carries it; a record without the fields (every save before this) holds no spell.
// The spell's sun is the real sun of the minute it opened, held (brightFrom). No draw is taken from the seeded
// source: the weather's own next change waits for the spell to close. This is the oracles' switch
// (window.LEDGER.setWeather); no driver calls it, and the weather's own seeded opening of spells is C6's to build.
export function setWeatherTo(o) {
  const w = G.weather;
  if (!o || typeof o !== 'object') return w;
  if (typeof o.kind === 'string') w.kind = o.kind;
  for (const k of ['rain', 'mist', 'wet']) if (Number.isFinite(o[k])) w[k] = clamp(o[k], 0, 1);
  w.bright = o.bright === true && Number.isFinite(o.brightUntil) && o.brightUntil > G.t;
  w.brightUntil = w.bright ? o.brightUntil : null;
  w.brightFrom = w.bright ? G.t : null;
  if (w.bright) w.next = Math.max(w.next, w.brightUntil);
  return w;
}
function weatherStep(dm) {
  const w = G.weather;
  const spell = w.bright === true && w.brightUntil > G.t;
  if (w.bright === true && !spell) {
    // the spell has run its length: the grey comes back by the weather's own rules
    w.bright = false;
    w.brightUntil = null;
    w.brightFrom = null;
  }
  if (spell) {
    // a spell holds its own clear air; the street dries faster under the sun, never past the damp floor
    w.wet = clamp(w.wet - dm * WX.streetDriesPerGameMinute * SPELL.drying_mult, WX.streetNeverDrierThan, 1);
    return;
  }
  if (G.t >= w.next) {
    const h = hour(),
      opts =
        h < WX.nightWeatherBeforeHour || h > WX.nightWeatherAfterHour
          ? ['mist', 'drizzle', 'drizzle', 'rain', 'dry', 'heavy']
          : ['drizzle', 'drizzle', 'rain', 'dry', 'dry', 'heavy', 'rain'];
    setWeather(pick(opts.filter((k) => k !== w.kind)));
  }
  const aim = WX[w.kind] || WX.drizzle,
    k = clamp(dm / WX.settlesOverGameMinutes, 0, 1);
  w.rain = lerp(w.rain, aim.rain, k);
  w.mist = lerp(w.mist, aim.mist, k);
  const change =
    w.rain > WX.rainingAboveRain
      ? dm * WX.streetWetsPerGameMinuteOfFullRain * w.rain
      : -dm * WX.streetDriesPerGameMinute;
  w.wet = clamp(w.wet + change, WX.streetNeverDrierThan, 1);
}
// The world step's own parts, for the trace of spikes (TP-01; game/step.js). The shell hands in its lap: this
// file reads no machine clock of its own, and no outcome reads the laps. Named here so that a slow step under
// "people" can say whether it was their steps and paths, what they see, or the gossip and the fading.
let lapOf = null;
export function simStopwatch(fn) {
  lapOf = typeof fn === 'function' ? fn : null;
}
// dt: seconds of simulated time (already multiplied when the player is passing the time).
export function simStep(dt) {
  // L5: the game minute is the stepped clock's own, never a sum kept beside it. A step of dt real seconds
  // is that many whole clock ticks (one, in the fixed step).
  const c = clock();
  if (Math.abs(c.gameMinutes - G.t) > N_ABS) c.set(tickOfMinute(G.t)); // the minute was set (a new week, a load): the clock follows it
  for (let i = Math.max(1, Math.round(dt / STEP_SECONDS)); i > 0; i--) c.step();
  const dm = c.gameMinutes - G.t;
  G.t = c.gameMinutes;
  const t = G.tom;
  t.zone = zoneAt(t.inCar ? G.car.x : t.x, t.inCar ? G.car.z : t.z);
  weatherStep(dm);
  stepPeople(dt);
  if (lapOf) lapOf('people');
  perceiveTick(dt);
  if (lapOf) lapOf('see');
  // L5: what happens every so many game minutes is read off the one clock, never off a sum kept beside it,
  // so the same seed gives the same week however long the page stood before the launch.
  if (crossed(G.t, dm, TICK.gossipEveryGameMinutes)) gossipTick();
  if (G.hooks.whereabouts) G.hooks.whereabouts(G.t); // where everybody's body is, for the real town's talk (game/town.js)
  const fades = crossed(G.t, dm, TICK.memoriesFadeEveryGameMinutes);
  if (fades) decay(fades * TICK.memoriesFadeEveryGameMinutes);
  if (lapOf) lapOf('talk');
}
// How many whole marks of `every` game minutes the clock passed in its last dm minutes.
function crossed(now, dm, every) {
  return Math.floor(now / every + N_FLOOR_ARG_0) - Math.floor((now - dm) / every + N_FLOOR_ARG_0);
}
// Skip a stretch of time with nobody watching Tom (sleeping, custody): routines and gossip still run.
export function skipTo(tEnd, hidden = true) {
  const t = G.tom,
    sp = spaceBeforeHiding();
  if (hidden) t.space = 'away';
  HIDING.depth++;
  let guard = 0;
  try {
    while (G.t < tEnd && guard++ < N_N)
      simStep(Math.min(TICK.longestSkipStepRealSeconds, ((tEnd - G.t) * SECS_PER_HOUR) / N_GAME_MINUTES_PER_HOUR + N_MIN_ARG_1));
  } finally {
    HIDING.depth--;
    t.space = sp;
  }
}
// The one-shot (the clumsy run's fault): time passed unseen puts Tom 'away' for its length. One such stretch begun
// inside another, or a scene that read where he stood in the middle of one, could leave him 'away' for good: on
// the street, unseen, unable to walk. Where he really stood is kept here, and play never goes on with him 'away'.
export const HIDING = { depth: 0, was: 'street' };
export function spaceBeforeHiding() {
  const t = G.tom;
  if (t.space !== 'away') HIDING.was = t.space;
  return HIDING.was;
}
export function neverLeftAway() {
  const t = G.tom;
  if (t.space === 'away' && HIDING.depth === 0) t.space = HIDING.was || 'street';
  else if (t.space !== 'away') HIDING.was = t.space;
}

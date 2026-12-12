// Advances the simulation: clock, weather, people, witnesses, gossip, fading.
// Also holds, for TP-01: the world step's laps for the trace of spikes (simStopwatch), handed down by the shell.
import { clamp, lerp, rnd, pick } from './util.js';
import { G, hour, SECS_PER_HOUR } from './state.js';
import { stepPeople } from './routines.js';
import { perceiveTick } from './seeing.js';
import { gossipTick, decay } from './gossip.js';
import { los, zoneAt } from './map.js';
import { lightAt, bake } from './light.js';
import { RULES } from './rules.js';
import { clock, tickOfMinute, STEP_SECONDS } from './game/time.js';
import { num } from './game/data.js';
import LW_TEXT from '../data/light-weather.json' with { type: 'text' };
const LW = JSON.parse(LW_TEXT);
const BRIGHT = LW.weather.bright_spell;
// L04m: by day, between sunrise and sunset (light-weather.json bright_spell opens_only_when). The week is late
// October in BST, so eight to five is inside the daylight on every day of it; the spell never runs past sunset.
const DAY_FROM_HOUR = 8,
  DAY_TO_HOUR = 17;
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
  G.env.zone = zoneAt;
  if (camYaw) G.env.camYaw = camYaw;
}
export function setWeather(kind) {
  const prev = G.weather.kind;
  G.weather.kind = kind;
  G.weather.next = G.t + rnd(WX.changesAfterGameMinutesAtLeast, WX.changesAfterGameMinutesAtMost);
  // L04m: a wet spell giving way to dry by day opens a bright spell, one draw in two (light-weather.json
  // bright_spell). It holds its low sun for 60 to 180 game minutes and then closes. A change back to wet closes it.
  const w = G.weather,
    h = hour();
  if (
    kind === 'dry' &&
    prev !== 'dry' &&
    h >= DAY_FROM_HOUR &&
    h < DAY_TO_HOUR &&
    w.rain > WX.rainingAboveRain &&
    rnd(0, 1) < BRIGHT.chance_per_rain_to_dry_change
  ) {
    w.bright = true;
    w.brightUntil = G.t + rnd(BRIGHT.length_game_minutes[0], BRIGHT.length_game_minutes[1]);
  } else if (kind !== 'dry') w.bright = false;
}
function weatherStep(dm) {
  const w = G.weather;
  if (G.t >= w.next) {
    const h = hour(),
      opts =
        h < WX.nightWeatherBeforeHour || h > WX.nightWeatherAfterHour
          ? ['mist', 'drizzle', 'drizzle', 'rain', 'dry', 'heavy']
          : ['drizzle', 'drizzle', 'rain', 'dry', 'dry', 'heavy', 'rain'];
    setWeather(pick(opts.filter((k) => k !== w.kind)));
  }
  if (w.bright && (G.t >= w.brightUntil || hour() >= DAY_TO_HOUR)) w.bright = false; // no spell past sunset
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

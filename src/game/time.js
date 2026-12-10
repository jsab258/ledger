// Builds: L5 7.13 CLK-06 8.11.2 9.13.1 (one clock; every draw of chance from the run's seed).
// The simulation's only read of time and chance. Both come from the harness's stepped clock and seeded
// source, which the launch door puts on globalThis.__ledgerClock (harness/clock.mjs). Nothing in src/game/
// reads the machine's clock or its random numbers.
import { num, REAL_SECONDS_PER_GAME_HOUR } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');

export const STEP_SECONDS = 1 / num('tech.fixed_step_hz');
export const START_GAME_MINUTE = num('time.week_starts_game_minute');
export const TICKS_PER_GAME_MINUTE = REAL_SECONDS_PER_GAME_HOUR / N_GAME_MINUTES_PER_HOUR / STEP_SECONDS;
// What the launch door hands to the harness's install(), so the clock and the data agree.
export const CLOCK_OPTIONS = { stepSeconds: STEP_SECONDS, secondsPerGameHour: REAL_SECONDS_PER_GAME_HOUR, startGameMinute: START_GAME_MINUTE };

function held() {
  const c = globalThis.__ledgerClock;
  if (!c || !c.clock || !c.random) throw new Error('no clock: the launch door has not installed one');
  return c;
}
export const hasClock = () => !!(globalThis.__ledgerClock && globalThis.__ledgerClock.clock);
export const clock = () => held().clock;
// The tick a saved game minute stands for (a save holds the minute).
export const tickOfMinute = (minute) => Math.max(0, Math.round((minute - START_GAME_MINUTE) * TICKS_PER_GAME_MINUTE));

// Named streams of chance: a draw in one never shifts another. Kept per installed clock, so a new launch
// starts every stream afresh from its seed.
const STREAMS = new WeakMap();
function streamsOf(h) {
  let m = STREAMS.get(h);
  if (!m) STREAMS.set(h, (m = new Map()));
  return m;
}
export function chance(name = 'world') {
  const h = held();
  const m = streamsOf(h);
  let s = m.get(name);
  if (!s) m.set(name, (s = h.random.fork(name)));
  return s;
}
// What a save holds so that a reload never rerolls: the run's seed, the tick and how many draws each
// stream has made.
export function clockState() {
  const h = held();
  const draws = {};
  for (const [name, s] of [...streamsOf(h)].sort((a, b) => (a[0] < b[0] ? -1 : 1))) draws[name] = s.draws;
  return { seed: h.seed >>> 0, tick: h.clock.tick, draws };
}
export const seedNow = () => held().seed >>> 0;
// A stream made afresh from the run's seed and a name, kept nowhere: for a draw that is a pure function of the two
// (C6, 4.8: the day's weather by the seed and the day number). Its draws are not counted into a save: the same
// seed and name always give the same draws.
export const drawFor = (name) => held().random.fork(name);
// Puts the clock and every stream back where the save left them. The harness's source keeps no state to
// set, so a stream is made again from the seed and its draws are run off. A save made under another seed
// (a hand-over launched with a seed of its own) gets its tick back and every stream at its start: a count
// of draws means nothing in another seed's stream.
export function restoreClock(state) {
  const h = held();
  h.clock.set(state.tick);
  const m = new Map();
  const same = state.seed === undefined || state.seed >>> 0 === h.seed >>> 0;
  if (same)
    for (const name of Object.keys(state.draws || {})) {
      const s = h.random.fork(name);
      for (let i = state.draws[name]; i > 0; i--) s.next();
      m.set(name, s);
    }
  STREAMS.set(h, m);
  return same;
}

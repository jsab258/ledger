// Builds: TP-02.4 (layer 4: systems speak only through on() and emit() with named events, each heard by a system
// that acts on it, or through exported reads; no event, saved field or export the game never uses; A2).
// LEDGER, the whole game (the one-shot of 20 Nov 2026). The core every system plugs into.
//
// A system is one file under src/game/ that calls register({ id, ... }) once, when it is imported from
// game/index.js. Its saved state lives under G.x[id] and nowhere else. A system may give any of:
//   fresh()            the system's saved state for a new game (plain data only: it goes into the save)
//   loaded(x)          after a new game or a loaded save, with its own state (bring an older shape up to date here)
//   step(dt)           every simulation step, dt in real seconds at normal speed (already multiplied when time is passed)
//   minute(t)          once each new game minute (t: whole game minutes since Monday 00:00)
//   hourly(h, d)       once each new game hour (h 0..23, d the day index, Monday of week one is 0)
//   daily(d)           once at each midnight
//   hotspots(out)      on foot: push prompts { k: 'E', t: 'Words', run } for what is in reach
//   carPrompts(out)    at the wheel: the same
//   beatFor(P)         a written scene waiting with this person, or null (the first system to answer wins)
//   matters(P, a)      push what is open between Tom and this person onto a (the talk's decisions, as scenes.js mattersFor)
//   key(code)          a key press nobody else took: return true if it was this system's
//   whileAway          the names of its own passes that go on while time is passed for him ('step', 'minute', 'hourly')
//   hook               an object of test calls, shown as LEDGER.game.<id>
// Systems speak to each other only through on() and emit(), or through each other's exported functions.
import { G } from '../state.js';
import { advanceTo } from '../work.js';
import { act } from '../events.js';
import { note } from '../ledger.js';
import { pay } from '../money.js';
import { sub, ui, choose, scene } from './out.js';
import { F } from '../fight.js';
import { hyp } from '../util.js';
import { chance } from './time.js';
import { createPassTimes } from './step.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_CLOSE_METRES = num('code.core.close_metres');
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_LENGTH = num('code.core.length');
const N_M = num('code.core.m');
const N_MINUTES_A_TEST_STEP = num('code.core.minutes_a_test_step');
const N_N_180 = num('code.core.n_180');
const N_N_400 = num('code.core.n_400');
const N_SAID_LONG_SHARE = num('code.core.said_long_share');
const N_SAID_ONCE_FROM_WORDS = num('code.core.said_once_from_words');

export const SYSTEMS = [];
export const FAULTS = []; // a fault inside one system never stops the game; every one is kept here, and tests assert none
const LISTEN = {};
const MINUTES_A_TEST_STEP = N_MINUTES_A_TEST_STEP; // a test's skip of time gives the systems their minutes as it goes
let lastMin = -1,
  streetMin = -1; // the last minute the street had while time was passed for him

export function register(sys) {
  if (SYSTEMS.some((s) => s.id === sys.id)) throw new Error('two systems called ' + sys.id);
  SYSTEMS.push(sys);
  return sys;
}
export function on(name, fn) {
  (LISTEN[name] || (LISTEN[name] = [])).push(fn);
}
export function emit(name, payload) {
  for (const fn of LISTEN[name] || []) guard('on ' + name, () => fn(payload));
}
function guard(what, fn) {
  try {
    return fn();
  } catch (e) {
    const line = what + ': ' + ((e && e.stack) || e);
    if (FAULTS.length < N_LENGTH) FAULTS.push(line);
    console.error('GAME FAULT ' + line);
    return undefined;
  }
}
// The saved state of the whole game. An older save (before the one-shot) has none: it gets a fresh one and loads.
export function ensureX() {
  if (!G.x) G.x = { v: 1 };
  for (const s of SYSTEMS) if (s.fresh && G.x[s.id] === undefined) G.x[s.id] = s.fresh();
  return G.x;
}
export const X = (id) => ensureX()[id];
// The passes' times, for the trace of spikes (TP-01; game/step.js createPassTimes). The shell hands in the
// stopwatch: the simulation reads no machine clock of its own, and no outcome reads these times. The minute,
// hourly and daily passes are timed one system at a time (they come once a game minute at most), so a slow step
// on the hour can name the system whose pass it was; the every-step pass and the prompts' pass are not timed
// here, unless a probe asks (everyStepPassTimed, B-035): then the every-step pass is timed one system at a time
// as well. Off in play: two readings of the stopwatch for each system at every step are a cost of their own.
// On or off the world is the same: the times go to the trace and nowhere else.
let watch = null;
const PASSES = createPassTimes();
export function passStopwatch(fn) {
  watch = typeof fn === 'function' ? fn : null;
}
export const everyStepPassTimed = (on) => PASSES.everyStep(on);
export const slowestPass = () => PASSES.take();
const goesOn = (s, name) => !!(s.whileAway && s.whileAway.includes(name));
const each = (name, ...a) => eachOf(null, name, ...a);
const eachOf = (may, name, ...a) => {
  const timed = watch !== null && PASSES.times(name);
  for (const s of SYSTEMS)
    if (s[name] && (!may || may(s, name))) {
      const t0 = timed ? watch() : 0;
      guard(s.id + '.' + name, () => s[name](...a));
      if (timed) PASSES.note(s.id + '.' + name, watch() - t0);
    }
};
// ---- a spoken line is not said twice (the consequence checker's rule: five words or more, never again) ----
// A line of five words or more is said once in a week. When every long line of a list has been said, a short one
// of the list is used (a short greeting may come again, as it does in a street). The said lines are saved.
const wordsIn = (l) => (String(l).match(/[A-Za-z']+/g) || []).length;
export function freshLine(list, fallback) {
  const x = ensureX();
  const said = (x.feel.said = x.feel.said || {});
  const lines = Array.isArray(list) ? list : [list];
  const unused = lines.filter((l) => wordsIn(l) < SAID_ONCE_FROM_WORDS || !said[l]);
  const long = unused.filter((l) => wordsIn(l) >= SAID_ONCE_FROM_WORDS);
  // a fresh long line first, most of the time; else any line still allowed; else the fallback (a short one)
  const draw = chance('said');
  const from = long.length && draw.chance(SAID_LONG_SHARE) ? long : unused;
  const l = from.length ? draw.pick(from) : fallback || '';
  if (l && wordsIn(l) >= SAID_ONCE_FROM_WORDS) said[l] = 1;
  return l;
}
const SAID_ONCE_FROM_WORDS = N_SAID_ONCE_FROM_WORDS,
  SAID_LONG_SHARE = N_SAID_LONG_SHARE;
// After a new game starts or a save is loaded.
export function gameLoaded() {
  ensureX();
  // the minutes a sleep still owes the systems are in the save (it is written the moment he wakes, before they are given)
  lastMin = G.x.lastMin ?? Math.floor(G.t);
  streetMin = G.x.streetMin ?? -1;
  G.hooks.emit = emit;
  G.hooks.minuteGone = minuteGone;
  G.hooks.modal = () => ui.modal;
  G.hooks.pay = (pence, why) => pay(pence, false, why);
  G.hooks.fighting = () => F.on; // the older files tell the systems of a thing through this (a beating, a fare's steps)
  // a fault the older files meet (a save that cannot carry a number) is kept with the systems' own, once each
  G.hooks.fault = (what, text) => {
    const line = what + ': ' + text;
    if (FAULTS.length < N_LENGTH && !FAULTS.includes(line)) FAULTS.push(line);
  };
  for (const s of SYSTEMS) if (s.loaded) guard(s.id + '.loaded', () => s.loaded(G.x[s.id]));
}
// While time is passed for him (a sleep, the cells, a cup of tea) the street goes on: the systems that say so (whileAway)
// have their minutes as they go, as if he had been there. Until 24 December 2026 a night slept gave them only its last two
// hours, and a witness who had meant to ring at night rang after breakfast. What comes to HIM (a detective, a demand, a
// scene of the story) waits until he is there: every other system has those minutes when the time has passed, once each.
let inStep = false;
function minuteGone() {
  if (inStep) return; // a wait begun by a system inside its own step: that step gives the minutes when it ends
  const was = G.paused;
  inStep = true;
  G.paused = false;
  try {
    ensureX();
    const m = Math.floor(G.t);
    eachOf(goesOn, 'step', 0);
    for (let t = Math.max(lastMin < 0 || m < lastMin ? m : lastMin, streetMin > m ? -1 : streetMin) + 1; t <= m; t++) minutePasses(t, goesOn);
    G.x.streetMin = streetMin = m;
    G.x.lastMin = lastMin;
  } finally {
    inStep = false;
    G.paused = was;
  }
}
export function gameStep(dt) {
  const outer = inStep;
  inStep = true;
  try {
    stepAll(dt);
  } finally {
    inStep = outer;
  }
}
const dayOf = (t) => Math.floor(t / N_GAME_MINUTES_PER_DAY);
const hourOf = (t) => Math.floor((t % N_GAME_MINUTES_PER_DAY) / N_GAME_MINUTES_PER_HOUR);
function hoursPass(t, may) {
  if (t % N_GAME_MINUTES_PER_HOUR === 0) eachOf(may, 'hourly', hourOf(t), dayOf(t));
  if (t % N_GAME_MINUTES_PER_DAY === 0) eachOf(may, 'daily', dayOf(t));
}
function minutePasses(t, may) {
  eachOf(may, 'minute', t);
  hoursPass(t, may);
}
function stepAll(dt) {
  ensureX();
  each('step', dt);
  const m = Math.floor(G.t);
  if (lastMin < 0 || m < lastMin) lastMin = m;
  if (streetMin > m) streetMin = -1;
  const had = streetMin; // the street has had its minutes up to here already
  const notYet = (t) => (t > had ? null : (s, name) => !goesOn(s, name));
  let n = 0;
  // every minute is given once, also across a skip of time (capped: a skip of days gives its hours and days, and the
  // minutes of its last two hours)
  if (m - lastMin > N_N_180) {
    for (let t = lastMin + 1; t <= m - N_M; t++) hoursPass(t, notYet(t));
    lastMin = m - N_M;
  }
  while (lastMin < m && n++ < N_N_400) {
    lastMin++;
    minutePasses(lastMin, notYet(lastMin));
  }
  G.x.lastMin = lastMin;
}
export function gameHotspots(out) {
  each('hotspots', out);
  return out;
}
// The hands-on run's fault: two prompts on one key, and only the first could ever be used. Prompts that share a
// key become one prompt; pressing it asks which, in a written choice, with a way to leave it.
export function sameKeyAsOne(out) {
  const by = {};
  for (const h of out) (by[h.k] = by[h.k] || []).push(h);
  const res = [];
  for (const h of out) {
    const g = by[h.k];
    if (!g) continue;
    by[h.k] = null;
    if (g.length === 1 || h.k === 'E') res.push(...(h.k === 'E' ? g : [h])); // E keeps its old way: the nearest thing first
    else
      res.push({
        k: h.k,
        t: g.map((x) => x.t).join(' / '),
        run: async () => {
          const i = await scene(() => choose('', 'Which?', g.map((x) => x.t + '.').concat(['Neither.'])));
          if (i < g.length) return g[i].run();
        },
      });
  }
  return res;
}
export function gameCarPrompts(out) {
  each('carPrompts', out);
  return out;
}
export function gameBeatFor(P) {
  for (const s of SYSTEMS)
    if (s.beatFor) {
      const b = guard(s.id + '.beatFor', () => s.beatFor(P));
      if (b) return b;
    }
  return null;
}
export function gameMatters(P, a) {
  each('matters', P, a);
  return a;
}
export function gameKey(code) {
  for (const s of SYSTEMS) if (s.key && guard(s.id + '.key', () => s.key(code))) return true;
  return false;
}
export function gameHook() {
  const o = {
    faults: FAULTS,
    systems: () => SYSTEMS.map((s) => s.id),
    x: () => ensureX(),
    emit,
    places: PLACES,
    // test calls every system's tests share
    test: {
      act: (kind, o = {}) => act(kind, o), // he does a thing now, where he stands, seen by whoever can see it
      // game minutes pass: with Tom out of the way (as a sleep or the cells), or where he stands
      pass(minutes, hidden = true) {
        const end = G.t + minutes;
        while (G.t < end) {
          advanceTo(Math.min(end, G.t + MINUTES_A_TEST_STEP), hidden);
          gameStep(0);
        }
        return G.t;
      },
    },
  };
  for (const s of SYSTEMS) if (s.hook) o[s.id] = s.hook;
  return o;
}

// ---------- places ----------
// Every place a job, a fare, a letter or a person names (DESIGN-ADDENDUM A9, A10): an address, a landmark and a
// ground label. label: 'public' | 'hours' (open by hours, private out of them) | 'private' | 'forbidden'.
export const PLACES = {};
export function addPlace(p) {
  // { id, name, x, z, address, landmark, label, openFromHour?, openUntilHour?, owner?, room? }
  if (!p.id || !p.name || !p.address || !p.landmark || !p.label) throw new Error('a place needs id, name, address, landmark and label: ' + JSON.stringify(p));
  PLACES[p.id] = p;
  return p;
}

// ---------- small things every system uses ----------
export const hourNow = () => (G.t % N_GAME_MINUTES_PER_DAY) / N_GAME_MINUTES_PER_HOUR;
export const dayNow = () => Math.floor(G.t / N_GAME_MINUTES_PER_DAY);
export const P_ = (id) => G.people[id];
// A line in Tom's Ledger: only what he saw, heard or was told. o: { kind, key (written once), who, how, ev }
export const write = (text, o = {}) => note(text, o.kind || 'note', o.key, { who: o.who, how: o.how, ev: o.ev });
// Words on screen, low: what somebody says, or what he notices.
export const tell = (text, who = '', secs) => sub(text, who, who ? '' : 'over', secs);
export const tomXZ = () => (G.tom.inCar ? [G.car.x, G.car.z] : [G.tom.x, G.tom.z]);
// Is this person here with him, awake and able to answer?
export const here = (P, r) => !!P && !P.dead && !P.gone && P.awake !== false && P.space === G.tom.space && hyp(P.x, P.z, G.tom.x, G.tom.z) <= r;
// Can he see this person now? In front of him as the old rule has it, or simply close with a clear line: a man
// notices who is a few strides off whichever way the camera looks.
export const inView = (P, closeMetres = N_CLOSE_METRES) => !!P && !P.gone && P.space === G.tom.space && !G.tom.inCar && hyp(P.x, P.z, G.tom.x, G.tom.z) <= closeMetres && G.env.los(G.tom.x, G.tom.z, P.x, P.z);

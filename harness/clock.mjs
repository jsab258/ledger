// The seeded clock and random source (BUILD-METHOD 4.12; STAGE-1-PROMPT section 2: simulation code takes time
// and chance only from the harness's stepped clock and seeded source). Frozen with the harness.
//
//   const src = createRandom(seed)      src.next() in [0, 1); src.int(n); src.range(a, b); src.pick(list); src.chance(p)
//   const town = src.fork('town')       a named stream: draws in one stream never shift another's
//   const clock = createClock({ stepSeconds: 1 / 60, secondsPerGameHour: 120 })
//   clock.step()                        one fixed logic step; clock.tick, clock.realSeconds, clock.gameMinutes
//   install(target, seed, opts)         puts { random, clock } on target.__ledgerClock (the launch door's seed)
//
// The generator is mulberry32, the one the prototype's stepped test clock already used (test/harness.mjs
// VIRTUAL), so a seed means the same draws there and here. A stream's seed is the run's seed mixed with its
// name by FNV-1a, so adding a stream or a draw elsewhere changes nothing in it.

export function mulberry32(seed) {
  let s = seed >>> 0;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fnv1a(text, h = 0x811c9dc5) {
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function createRandom(seed, name = '') {
  if (!Number.isInteger(seed)) throw new Error('a seeded source needs an integer seed, got ' + seed);
  const base = seed >>> 0;
  const next = mulberry32(name ? fnv1a(name, base ^ 0x811c9dc5) : base);
  let draws = 0;
  const api = {
    seed: base,
    name,
    next() { draws++; return next(); },
    int(n) { return Math.floor(api.next() * n); },
    range(a, b) { return a + api.next() * (b - a); },
    chance(p) { return api.next() < p; },
    pick(list) { return list.length ? list[api.int(list.length)] : undefined; },
    fork(sub) { return createRandom(base, name ? name + '/' + sub : sub); },
    get draws() { return draws; },
  };
  return api;
}

export function createClock({ stepSeconds = 1 / 60, secondsPerGameHour = 120, startGameMinute = 0 } = {}) {
  let tick = 0;
  return {
    stepSeconds,
    step() { tick++; return tick; },
    get tick() { return tick; },
    get realSeconds() { return tick * stepSeconds; },
    get gameMinutes() { return startGameMinute + (tick * stepSeconds * 60) / secondsPerGameHour; },
    set(t) { if (!Number.isInteger(t) || t < 0) throw new Error('a tick is a whole number'); tick = t; }, // restore only
  };
}

export function install(target, seed, opts = {}) {
  const random = createRandom(seed);
  const clock = createClock(opts);
  target.__ledgerClock = { random, clock, seed };
  return target.__ledgerClock;
}

// Two runs from one seed must give the same record (STAGE-1-PROMPT A1: one game week twice from one seed).
// run(seed) returns any JSON-able record; the digests are compared, and the first difference named.
export function sameRecord(run, seed) {
  const a = JSON.stringify(run(seed));
  const b = JSON.stringify(run(seed));
  if (a === b) return { same: true, digest: fnv1a(a).toString(16) };
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return { same: false, at: i, first: a.slice(Math.max(0, i - 40), i + 40), second: b.slice(Math.max(0, i - 40), i + 40) };
}

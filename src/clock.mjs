// The seeded clock and random source. This is the harness's fixed contract
// (harness/clock.mjs) mirrored verbatim so the browser game is self-contained:
// the launch door installs it on window.__ledgerClock, and the simulation takes
// time and chance only from these two objects (STAGE-1-PROMPT heading 2;
// blueprint 8.11.2; TECH-PLAN section 5). Read-only reuse: harness/clock.mjs is
// the one home of the behaviour; nothing here may drift from it.
//
//   const src = createRandom(seed)      src.next() in [0, 1); src.int(n); src.range(a, b); src.pick(list); src.chance(p)
//   const clock = createClock({ stepSeconds: 1 / 60, secondsPerGameHour: 120 })
//   clock.step()                        one fixed logic step; clock.tick, clock.realSeconds, clock.gameMinutes
//   install(target, seed, opts)         puts { random, clock } on target.__ledgerClock (the launch door's seed)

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

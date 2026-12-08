// The test door (blueprint 9.13.3; TECH-PLAN section 8): window.LEDGER.door and
// window.LEDGER.step. Drivers, oracles and bots call the game only through here
// (harness/door-record.mjs, door-contract.schema.json). The door is the one place
// that reads the wall clock (performance.now) for the tick log; the simulation it
// steps (src/game/) takes time and chance only from the harness clock and seed.
import { createRandom } from './clock.mjs';

// percentile by the harness's own formula (test/oracles/A1/lib.mjs percentile)
function percentile(list, p) {
  if (!list.length) return 0;
  const a = [...list].sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.ceil(p * a.length) - 1)];
}
function median(list) {
  if (!list.length) return 0;
  const a = [...list].sort((x, y) => x - y);
  return a[Math.floor(a.length / 2)];
}
function timing(list) {
  return { medianMs: median(list), p99Ms: percentile(list, 0.99), p999Ms: percentile(list, 0.999), worstMs: list.length ? Math.max(...list) : 0 };
}

// Numbers from data/tune.json and data/town.json, flattened to key -> value
// (each number lives in data with its src; the code only reads them).
async function loadNumbers(state) {
  if (state.numbers) return state.numbers;
  const m = {};
  for (const file of ['tune.json', 'town.json']) {
    const res = await fetch('./data/' + file);
    const data = await res.json();
    for (const [key, n] of Object.entries(data.numbers)) m[key] = n.value;
  }
  state.numbers = m;
  return m;
}

// The fixed logic step, exposed as window.LEDGER.step (the monitor's wrapStep
// wraps it at that path and checks the game's own tick log against its clock).
export function createStep(state) {
  return function stepOnce() {
    const c = window.__ledgerClock;
    const t0 = performance.now();
    c.clock.step();
    const tTown0 = performance.now();
    state.townStep(state.G, c.clock, c.random, state.numbers);
    const tTown1 = performance.now();
    state.stepMove(state.G, state.numbers);
    const t1 = performance.now();
    const tickMs = t1 - t0;
    state.G.perfLog.tickMs.push(tickMs);
    state.G.perfLog.townMs = tTown1 - tTown0;
    state.tickHistory.push(tickMs);
    if (state.tickHistory.length > 20000) state.tickHistory.shift();
  };
}

// The whole saveable world, minus the wall-clock perf log (saves never hold
// derived state, TECH-PLAN section 4). Field order is fixed, so the same world
// always stringifies the same way.
function serialize(state) {
  const c = window.__ledgerClock;
  const G = state.G;
  return JSON.stringify({
    v: G.v,
    seed: state.seed,
    tick: c.clock.tick,
    randomDraws: c.random.draws,
    tom: G.tom,
    people: G.people,
    named: G.named,
    car: G.car,
    money: G.money,
    x: G.x,
    ev: G.ev,
    transfers: G.transfers,
    ledger: G.ledger,
    scene: G.scene,
  });
}

function applySaved(s) {
  return {
    v: s.v,
    seed: s.seed,
    tom: s.tom,
    people: s.people,
    named: s.named,
    car: s.car,
    money: s.money,
    x: s.x,
    ev: s.ev,
    transfers: s.transfers,
    ledger: s.ledger,
    scene: s.scene,
    perfLog: { tickMs: [], townMs: 0 },
  };
}

export function createDoor(state) {
  return {
    async launch(args) {
      const numbers = await loadNumbers(state);
      const seed = args.seed;
      // the harness clock, installed for the launch seed (harness/clock.mjs contract)
      state.installClock(seed, {
        stepSeconds: numbers['step.logicStepSeconds'],
        secondsPerGameHour: numbers['clock.realSecondsPerGameHour'],
      });
      if (args.save) {
        const json = state.saved.get(args.save);
        if (!json) return { ok: false, error: 'no such save: ' + args.save };
        state.applySave(JSON.parse(json));
      } else {
        state.G = state.createWorld(seed, window.__ledgerClock.random, numbers);
      }
      state.seed = seed;
      state.launched = true;
      return { ok: true, seed, build: state.build };
    },

    async press(args) {
      // one input layer: keys become intents that stepMove reads (9.13.1)
      const down = args.action === 'down';
      const tap = args.action === 'tap';
      const c = args.control;
      const dir =
        c === 'KeyW' || c === 'ArrowUp' ? 'up'
        : c === 'KeyS' || c === 'ArrowDown' ? 'down'
        : c === 'KeyA' || c === 'ArrowLeft' ? 'left'
        : c === 'KeyD' || c === 'ArrowRight' ? 'right'
        : null;
      if (dir) {
        state.input[dir] = down || tap ? !state.input[dir] : false;
      }
      return { ok: true };
    },

    async tick(args) {
      const steps = args.steps;
      for (let i = 0; i < steps; i++) state.stepOnce();
      return { ok: true, steps };
    },

    async save(args) {
      const json = serialize(state);
      state.saved.set(args.name, json);
      return { ok: true, name: args.name, bytes: new TextEncoder().encode(json).length };
    },

    async restore(args) {
      const json = state.saved.get(args.name);
      if (!json) return { ok: false, error: 'no such save: ' + args.name };
      state.applySave(JSON.parse(json));
      return { ok: true, name: args.name };
    },

    async perf() {
      return { ticks: state.tickHistory.length, logic: timing(state.tickHistory), frame: timing(state.frameHistory) };
    },

    async places() {
      return { frame: state.frame, places: [] };
    },

    async road() {
      return { frame: state.frame, mode: 'foot', edges: [], branches: [], obstacles: [], doorways: [] };
    },

    async control() {
      return { movesFrank: true, picksLine: false, cutScene: false, paused: false };
    },
  };
}

// Rebuild the world from a saved record: the seeded source is re-made and
// fast-forwarded to the saved draw count (a reload never rerolls, law 5), the
// clock is set back, and only the saved fields come back.
export function makeApplySave(state) {
  return function applySave(s) {
    const c = window.__ledgerClock;
    const random = createRandom(s.seed);
    for (let i = 0; i < s.randomDraws; i++) random.next();
    c.random = random;
    c.clock.set(s.tick);
    state.G = applySaved(s);
    state.seed = s.seed;
  };
}

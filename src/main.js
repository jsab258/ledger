// The stage 1 browser game's entry (blueprint TP-05, TP-02.5): wires the fixed
// step, the door and the presentation together, and exposes window.LEDGER. The
// door is the only test surface; the simulation (src/game/) never sees the screen.
import { install } from './clock.mjs';
import { createWorld } from './game/world.mjs';
import { stepMove, townStep } from './game/sim.mjs';
import { createDoor, createStep, makeApplySave } from './door.mjs';
import { start as startRender } from './render/render.js';
import { init as initAudio } from './audio.js';
import { BUILD } from './buildid.mjs';

// The faults record the monitors and the renderer read (harness/monitor-paths.json
// names LEDGER.game.faults; FAULTS empty at each story's end, TECH-PLAN 2).
const game = { faults: [] };

const state = {
  G: null,
  numbers: null,
  seed: null,
  launched: false,
  saved: new Map(),
  tickHistory: [],   // wall-clock, never saved (perf() only)
  frameHistory: [],  // wall-clock, never saved (perf() only)
  frame: 0,
  input: { up: false, down: false, left: false, right: false },
  build: BUILD,
  installClock(seed, opts) { install(window, seed, opts); },
  createWorld,
  stepMove,
  townStep,
  refresh: null,
};
state.stepOnce = createStep(state);
state.applySave = makeApplySave(state);

// The view the presentation reads (it never writes game state).
function getView() {
  const c = window.__ledgerClock;
  return {
    G: state.G || { tom: null, people: {} },
    faults: game.faults,
    gameMinutes: c ? c.clock.gameMinutes : null,
  };
}

const door = createDoor(state);
// refresh after a door call that changed state, so screen() sees it at once
const refresh = () => state.refresh && state.refresh();
const doorWithRefresh = {};
for (const [name, fn] of Object.entries(door)) {
  doorWithRefresh[name] = async (args) => {
    const answer = await fn(args);
    if (name === 'tick' || name === 'launch' || name === 'restore' || name === 'save') refresh();
    return answer;
  };
}

window.LEDGER = {
  door: doorWithRefresh,
  step: state.stepOnce,
  game,
};
// LEDGER.G reads the live world, whatever launch or restore put there.
Object.defineProperty(window.LEDGER, 'G', { get: () => state.G, configurable: true });

// Presentation, started once; the fixed step and the door are already live.
initAudio();
let lastFrame = performance.now();
state.refresh = startRender(getView, () => {
  const now = performance.now();
  const frameMs = now - lastFrame;
  lastFrame = now;
  state.frame++;
  state.frameHistory.push(frameMs);
  if (state.frameHistory.length > 2000) state.frameHistory.shift();
}).refresh;

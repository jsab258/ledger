// B2's shared oracle plumbing (STAGE-1-PROMPT heading 5 B2 "The cab"; BUILD-METHOD 4.4, 4.5, 4.12). Written by the
// verifier opening B2 ahead of the build (the opening job of 15 Dec 2026, production/lane/openings/B2). Read-only to the
// builder.
//
// The game is opened as A1 to B1's oracles open it (A1's openGame: the harness reads and monitors installed before the
// game loads). The builder's driver (test/drivers/lab-driving/cab.mjs, COVERAGE-1.csv's driver column for B2's rows)
// brings the game from the title into the Driving yard by keys, Frank in the cab's driving seat; from there the oracle
// drives the cab itself with fixed inputs, by keys and by the pad, so every number compared is the oracle's own.
// Positions come only from the monitor channel (harness/monitor-paths.json: vehicles.car is LEDGER.G.car, the one cab);
// the camera only from the harness's camera() and boxes(); words only from the harness's screen(); the saved state only
// from the game's own save text (LEDGER.saveText(), the text a save writes).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO, HARNESS };
export const LOGS = process.env.B2_LOG_DIR || join(tmpdir(), 'ledger-oracles-B2');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-driving');

// 8.11.2 "logic runs at a fixed 1/60 s step"; B2 Finish "the game's 60 logic steps a second".
export const STEPS_PER_SECOND = 60;
// B2 Finish "when the step counter reaches 600 logic steps played as 10 real seconds at 30, 60 and 144 frames a second".
export const RUN_STEPS = 600;
export const FPS = [30, 60, 144];
// 1 mph in metres a second.
export const MPH = 0.44704;
// The harness's patience for the driver's start (not a criterion of the step): two real minutes of play.
export const START_CAP_STEPS = 2 * 60 * STEPS_PER_SECOND;

// The one recorded input of O2 (and O4's drive): steps counted from the drive's first step, keyboard presses applied
// before that step. Throttle away, a right turn, off the throttle and onto the brake, then away again turning left.
// Only W A S D (verb:drive "W A S D, Space handbrake"): the handbrake is B3's (LAB-DRIVE-HANDBRAKE).
export const INPUT = [
  [0, 'KeyW', 'down'],
  [150, 'KeyD', 'down'],
  [240, 'KeyD', 'up'],
  [300, 'KeyW', 'up'],
  [300, 'KeyS', 'down'],
  [390, 'KeyS', 'up'],
  [420, 'KeyW', 'down'],
  [420, 'KeyA', 'down'],
  [500, 'KeyA', 'up'],
  [560, 'KeyW', 'up'],
];

const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
export const errText = (e) => String((e && e.message) || e).slice(0, 300);

export async function snap(g) {
  return g.page.evaluate(() => window.__mon.snapshot());
}
export async function cabAt(g) {
  const s = await snap(g);
  const c = s.vehicles && s.vehicles.car;
  return { car: c && Number.isFinite(c.x) && Number.isFinite(c.y) ? { x: c.x, y: c.y } : null, faults: (s.faults || []).length, faultList: (s.faults || []).slice(0, 5) };
}
// The game's own save text, as a save writes it, with its one wall-clock field ("at", the machine's time of writing,
// src/saving.js) left out: that is when it was written, not the saved state.
export async function saveState(g) {
  const t = await g.page.evaluate(() => (window.LEDGER && typeof window.LEDGER.saveText === 'function' ? window.LEDGER.saveText() : null));
  if (typeof t !== 'string') return { text: null, sha: null, why: 'LEDGER.saveText() gave no text' };
  let o;
  try { o = JSON.parse(t); } catch { return { text: null, sha: null, why: 'the save text is not JSON' }; }
  delete o.at;
  const text = JSON.stringify(o);
  return { text, sha: createHash('sha256').update(text).digest('hex'), bytes: text.length, car: o.car || null };
}

async function loadDriver() {
  const p = join(DRIVERS, 'cab.mjs');
  if (!existsSync(p)) return { why: 'no driver at test/drivers/lab-driving/cab.mjs' };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: 'test/drivers/lab-driving/cab.mjs has no start export' };
  return { mod };
}

// A counting door: the step counter since launch is followed through every call (a steps call adds its steps, a
// frames call answers the counter itself), the driver's ticks are capped, presses are logged by device and the
// screen is read every 10 steps for the panels the driver went through. route: null or 'P' (the start by the pad).
async function countingDoor(g, route, seen) {
  const { perturb } = await import(join(HARNESS, 'perturb.mjs'));
  let since = 0;
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  for (const c of ['launch', 'restore']) base[c] = async () => { throw new Error(`the driver's start may not call ${c} (the oracle follows the step counter)`); };
  base.press = async (a) => { seen.devices[a.device] = (seen.devices[a.device] || 0) + 1; return g.door.press(a); };
  base.tick = async (a = {}) => {
    const r = await g.door.tick(a);
    if (r && r.ok === true) {
      if (Number.isInteger(a.steps)) { g.counter += a.steps; since += a.steps; } else if (Number.isInteger(r.steps)) { since += r.steps - g.counter; g.counter = r.steps; }
    }
    if (g.counter > START_CAP_STEPS) throw new Error(`the driver's start passed the harness's cap of ${START_CAP_STEPS} steps`);
    if (since >= 10) {
      since = 0;
      const s = await g.door.screen();
      for (const p of s.panels || []) { const t = ((p.title || '') + ' ' + (p.text || '')).slice(0, 2000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    }
    return r;
  };
  const { door, applied } = perturb(base, { route });
  return { door: Object.freeze({ ...door }), applied };
}

// The oracle's own ticks: whole steps, the counter followed.
export async function steps(g, n) {
  const r = await g.door.tick({ steps: n });
  if (!r || r.ok !== true) throw new Error(`door.tick failed: ${JSON.stringify(r).slice(0, 200)}`);
  g.counter += n;
  return r;
}

// Opens the game on a seed and brings it into the Driving yard by the builder's driver, Frank in the cab. route 'P':
// the driver's start carried by the stubbed pad (harness/perturb.mjs), untold. Returns g with g.rec (never judged here).
export async function openCab(dist, seed, tag, route = null) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${tag}-${seed}.jsonl`) });
  g.counter = 0;
  const rec = { seed, tag, route, driver: false, seen: { panels: [], devices: {} } };
  g.rec = rec;
  rec.launched = !!(g.launched && g.launched.ok === true);
  if (process.env.B2_CALIBRATE === '1') globalThis.__b2CalibrationPage = g.page; // the verifier's scratch runs only
  const { mod, why } = await loadDriver();
  if (!mod) { rec.why = why; return g; }
  rec.driver = true;
  rec.reset = mod.RESET || null;
  const w = await countingDoor(g, route, rec.seen);
  try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = errText(e); }
  rec.applied = w.applied();
  rec.control = await g.door.control();
  rec.startSteps = g.counter;
  const s = await g.door.screen();
  for (const p of s.panels || []) { const t = ((p.title || '') + ' ' + (p.text || '')).slice(0, 2000); if (!rec.seen.panels.includes(t)) rec.seen.panels.push(t); }
  return g;
}
export const started = (g) => !!(g.rec.launched && g.rec.driver && !g.rec.startError && g.rec.control && g.rec.control.movesFrank);
export const startWhy = (g) => g.rec.why || g.rec.startError || (!g.rec.launched ? 'launch failed' : !g.rec.control || !g.rec.control.movesFrank ? 'no control after the driver\'s start' : null);

// The recorded input (INPUT) played for RUN_STEPS steps from the cab's start: by frames calls at fps, each press
// applied when the counter reaches its step, the last call stopping at start + RUN_STEPS (the door's frames call,
// feeding the game's own accumulator). fps null: whole steps (the stepped clock), the same presses at the same steps.
// device 'pad': each key as the pad press verb:drive binds (W the right trigger, S the left trigger, A and D the left
// stick held left or right). still true: no press at all. every: a sample of the cab (and extra) every so many steps.
const PAD = { KeyW: { control: 'PadRT' }, KeyS: { control: 'PadLT' }, KeyA: { control: 'PadStickL', stick: { x: -1, y: 0 } }, KeyD: { control: 'PadStickL', stick: { x: 1, y: 0 } } };
export async function playInput(g, { fps = null, device = 'keyboard', still = false, every = 0, extra = null, input = INPUT, until = RUN_STEPS, onStep = null } = {}) {
  const s0 = g.counter;
  const out = { s0, frames: 0, calls: 0, samples: [], pressed: 0 };
  const press = async (control, action) => {
    out.pressed++;
    if (device === 'pad') {
      const p = PAD[control];
      return g.door.press({ device: 'pad', control: p.control, action, ...(p.stick && action === 'down' ? { stick: p.stick } : {}) });
    }
    return g.door.press({ device: 'keyboard', control, action });
  };
  const marks = new Set(input.map(([at]) => at).filter((at) => at < until));
  if (every) for (let n = every; n <= until; n += every) marks.add(n);
  if (onStep) for (const n of onStep.at || []) if (n <= until) marks.add(n);
  marks.add(until);
  const stops = [...marks].sort((a, b) => a - b);
  let at = 0;
  for (const stop of stops) {
    if (stop > at) {
      if (fps) {
        // frames until the counter reaches s0 + stop; a frames call never runs past it
        while (g.counter < s0 + stop) {
          const r = await g.door.tick({ frames: 100000, fps, untilSteps: s0 + stop });
          out.calls++;
          if (!r || r.ok !== true || !Number.isInteger(r.steps) || r.steps <= g.counter) throw new Error(`a frames call at ${fps} fps failed or ran no step: ${JSON.stringify(r).slice(0, 200)}`);
          out.frames += r.frames;
          g.counter = r.steps;
        }
      } else await steps(g, stop - at);
      at = stop;
    }
    if (g.counter !== s0 + stop) throw new Error(`the step counter reads ${g.counter - s0}, not ${stop}`);
    if (!still) for (const [when, control, action] of input) if (when === stop && stop < until) await press(control, action);
    if (every && stop % every === 0 && stop > 0) {
      const c = await cabAt(g);
      out.samples.push({ n: stop, car: c.car, ...(extra ? { extra: await extra(g) } : {}) });
    }
    if (onStep && onStep.at && onStep.at.includes(stop)) await onStep.fn(g, stop);
  }
  if (!still) for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) await press(k, 'up');
  return out;
}

export const dist2 = (a, b) => (a && b ? Math.hypot(a.x - b.x, a.y - b.y) : null);
export { r3 };

// B3's shared oracle plumbing (STAGE-1-PROMPT heading 5 B3 "The driving yard"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier opening B3 ahead of the build (job opening-B3, 15 December 2026). Read-only to the builder.
//
// The game is opened as A1 to B1's oracles open it (A1's openGame: the harness reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-driving/<drill>.mjs, COVERAGE-1.csv's driver
// column) bring the game from the title into a drill of the Driving yard by keys and play it whole; the oracle
// watches every door call, splits the driver's step ticks into single steps so it can time what happens, reads the
// screen and the mix itself, and presses Reset itself. The pad runs are the oracle's own translation of each key to
// the pad press VERB-BOOK binds to it: on foot and in menus harness/perturb.mjs route P (its map, untold to the
// driver); at the wheel VERB-BOOK's drive, horn and getin rows (below), since route P carries foot keys only.
// Positions come only from the monitor channel's records (harness/monitor-paths.json: frank, vehicles.car); words
// only from the harness's screen(); sounds only from the harness's mix(); the cab's drive log from LEDGER.driveLog()
// (the builder owes it: README "What the builder owes these oracles").
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const LOGS = process.env.B3_LOG_DIR || join(tmpdir(), 'ledger-oracles-B3');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-driving');
const PATHS = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));

// 6.11.1 "The Labs menu lists five labs: ... the Driving yard ..."; 6.11.3 "Drills: corners, the handbrake, wet and
// dry, a chase, a fare stop, and the quay edge." Ids: COVERAGE-1.csv's lab drill rows.
export const LAB = 'Driving yard';
export const DRILLS = [
  { file: 'corners', name: 'Corners', id: 'LAB-DRIVE-CORNERS' },
  { file: 'handbrake', name: 'Handbrake', id: 'LAB-DRIVE-HANDBRAKE' },
  { file: 'wetdry', name: 'Wet and dry', id: 'LAB-DRIVE-WETDRY' },
  { file: 'chase', name: 'Chase', id: 'LAB-DRIVE-CHASE' },
  { file: 'farestop', name: 'Fare stop', id: 'LAB-DRIVE-FARESTOP' },
  { file: 'quayedge', name: 'Quay edge', id: 'LAB-DRIVE-QUAYEDGE' },
];
export const drillOf = (file) => DRILLS.find((d) => d.file === file);
// 60 logic steps a real second (A1; B2 Finish "the game's 60 logic steps a second").
export const STEPS_PER_SECOND = 60;
// 1.1.1 ER-INPUT-01 and 6.6 "every action answers within 100 ms": 6 steps. Reset "at once".
export const ANSWER = 6;
// 6.11.3 "grip = 1 - 0.31 x wetness"; "Wet and dry are the same drill at wetness 0.4 (the damp floor) and 1.0";
// Test S "within 0.01". light-weather.json wet_road.grip.rule says the same (wet braking 1.3 to 1.6 times dry).
export const GRIP_PER_WET = 0.31;
export const WETS = [0.4, 1.0];
export const GRIP_TOL = 0.01;
export const gripFor = (w) => 1 - GRIP_PER_WET * w;
// B3 Finish "ends in the same saved state when the step counter reaches 600 logic steps played as 10 real seconds at
// 30, 60 and 144 frames a second".
export const FPS = [30, 60, 144];
export const PLAY_STEPS = 600;
// 1.2.3 Standard: "door to seated 1.5 to 2.5 s, moving within 1 s after; out under 2 s".
export const SEATED_MIN = 1.5 * STEPS_PER_SECOND, SEATED_MAX = 2.5 * STEPS_PER_SECOND;
export const MOVING_MAX = 1 * STEPS_PER_SECOND, OUT_MAX = 2 * STEPS_PER_SECOND;
// A press counts as the one that began an entry or exit if it came at most 4 s before it (the harness's window).
const PRESS_WINDOW = 4 * STEPS_PER_SECOND;
// "moving": the cab 0.1 m from where it stood (a float's noise is far under it; a creeping start at 1 m/s is 1.7 cm
// a step).
const MOVED_M = 0.1;
// Frank to one side of the cab: at least 0.3 m across its centre line (the cab is 1.64 m wide: vehicle.js BODY).
const SIDE_M = 0.3;
// VERB-BOOK getin row: "pad A at the door; Y gets out; keys E at the door; F gets out".
export const GETIN = { key: 'KeyE', pad: 'PadA' };
export const GETOUT = { key: 'KeyF', pad: 'PadY' };
// VERB-BOOK drive row: "pad left stick steers, RT drives, LT brakes, B handbrake; keys W A S D, Space handbrake";
// horn row: "pad left stick click while driving; keys H"; getin row: "Y gets out ... F gets out".
// look behind row: "pad right stick click while driving ... keys C held".
export const CAB_PAD = Object.freeze({ KeyW: 'PadRT', KeyS: 'PadLT', Space: 'PadB', KeyH: 'PadLS', KeyF: 'PadY', KeyC: 'PadRS' });
const STEER = { KeyA: -1, KeyD: 1 };
// "each gear change heard by mix()": the change's own sounds.json row (5.5.5's Data line: car_gear_dip, coverage id
// SND-GEARS) heard within 100 ms of the change's first step; the engine by its own row, car_engine.
export const GEAR_SOUND = 'car_gear_dip';
export const ENGINE_SOUND = 'car_engine';
// SND-09: "a quick lift and drop ... 0.45 s in all"; a dip heard with no change in the 0.5 s before it is a false one.
const DIP_BACK = 30;
// 5.5.5 Prep "a body rock of 0.6 degrees over 0.5 s as one control value": the log's rock above zero within 0.5 s of
// each change.
const ROCK_WITHIN = 30;
// The harness's cap on one driver call (not a criterion of the step): five real minutes of play.
export const DRIVE_CAP_STEPS = 5 * 60 * STEPS_PER_SECOND;

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
const r3 = (v) => (typeof v === 'number' && Number.isFinite(v) ? +v.toFixed(3) : v);
const r4 = (v) => (typeof v === 'number' && Number.isFinite(v) ? +v.toFixed(4) : v);

// The cab and Frank as the simulation keeps them: Frank's record (monitor-paths frank) with its inCar flag, the cab
// (monitor-paths vehicles.car) with its heading ang (the base build's names: x along sin(ang), z along cos(ang)).
export async function cabRead(g) {
  return g.page.evaluate((P) => {
    const at = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), window);
    const t = at(P.frank.record), c = at(P.vehicles.car);
    const n = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
    return {
      inCar: !!(t && t.inCar),
      fx: t ? n(t[P.frank.x]) : null, fy: t ? n(t[P.frank.y]) : null,
      cx: c ? n(c[P.frank.x]) : null, cy: c ? n(c[P.frank.y]) : null, ang: c ? n(c.ang) : null,
      wet: n(window.LEDGER && window.LEDGER.G && window.LEDGER.G.weather && window.LEDGER.G.weather.wet),
    };
  }, PATHS);
}
// The drive log from index `from` on (README: LEDGER.driveLog(from)); null when the game keeps none.
export async function driveLog(g, from = 0) {
  return g.page.evaluate((f) => {
    const L = window.LEDGER;
    if (!L || typeof L.driveLog !== 'function') return null;
    const rows = L.driveLog(f);
    return Array.isArray(rows) ? rows.map((r) => ({ step: r.step, drill: r.drill, wetness: r.wetness, grip: r.grip, gear: r.gear, mph: r.mph, change: !!r.change, rock: r.rock })) : { notList: typeof rows };
  }, from);
}
export async function saveText(g) {
  return g.page.evaluate(() => {
    const L = window.LEDGER;
    if (!L || typeof L.saveText !== 'function') return null;
    const s = L.saveText();
    try { const o = JSON.parse(s); if (o && typeof o === 'object') delete o.at; return JSON.stringify(o); } catch { return String(s); }
  });
}
export async function faultsNow(g) {
  const s = await g.page.evaluate(() => window.__mon.snapshot());
  return (s.faults || []).length;
}

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-driving/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-driving/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-driving/${drill.file}.mjs has no default export` };
  return { mod };
}

// The pad run's door: every keyboard press becomes the pad press VERB-BOOK binds to it. At the wheel (Frank's record
// says inCar), the drive, horn and getin rows; elsewhere harness/perturb.mjs route P. A key with no pad press stops
// the run ("pad cannot carry"), never against the game.
async function padDoor(base, g, events, reset) {
  const { perturb } = await import(join(HARNESS, 'perturb.mjs'));
  const foot = perturb(base, { route: 'P' });
  const steer = new Set();
  const via = new Map(); // key -> 'cab' or 'foot': a key's release goes the way its press went (review finding 6)
  let wasIn = null;
  const out = { ...foot.door };
  const stick = () => ({ x: [...steer].reduce((s, k) => s + STEER[k], 0), y: 0 });
  out.press = async (a) => {
    if (a.device !== 'keyboard') return base.press(a);
    let inCar = (await cabRead(g)).inCar;
    const k = a.control;
    // the drill's own Reset: its key becomes its pad press (the driver's RESET, the game's bindings)
    if (reset && reset.key && reset.pad && k === reset.key) { events.push({ key: k, action: a.action, pad: reset.pad }); return base.press({ device: 'pad', control: reset.pad, action: a.action }); }
    // seated or out since the last press: the stick of the other context is let go
    if (wasIn !== null && wasIn !== inCar) { steer.clear(); await base.press({ device: 'pad', control: 'PadStickL', action: 'up', stick: { x: 0, y: 0 } }); }
    wasIn = inCar;
    if (a.action === 'up' && via.has(k)) inCar = via.get(k) === 'cab';
    if (a.action === 'down') via.set(k, inCar && (STEER[k] !== undefined || CAB_PAD[k]) ? 'cab' : 'foot');
    if (a.action === 'up') via.delete(k);
    if (inCar && STEER[k] !== undefined) {
      if (a.action === 'down' || a.action === 'tap') steer.add(k);
      if (a.action === 'up' || a.action === 'tap') steer.delete(k);
      const s = stick();
      events.push({ key: k, action: a.action, pad: 'PadStickL', stick: s });
      return base.press({ device: 'pad', control: 'PadStickL', action: s.x ? 'down' : 'up', stick: s });
    }
    if (inCar && CAB_PAD[k]) {
      events.push({ key: k, action: a.action, pad: CAB_PAD[k] });
      return base.press({ device: 'pad', control: CAB_PAD[k], action: a.action, ...(a.holdMs != null ? { holdMs: a.holdMs } : {}) });
    }
    events.push({ key: k, action: a.action, via: 'perturb P' });
    return foot.door.press(a);
  };
  return { door: out, applied: () => ({ route: 'P', complete: true, events: events.slice(0, 400), foot: foot.applied() }) };
}

// A watched door. Every press is logged by device with the oracle's step count; the driver's step ticks are split
// into single steps and the cab and Frank read after each one (trace); every 5 steps the screen and the mix are read.
// route: null (keys), 'pad' (the pad run above), or 'P' / 'R' (the verifier's second route at check 3).
async function watchedDoor(g, seed, route, rec) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let n = 0, sinceRead = 0;
  const seen = rec.seen;
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
    const m = await g.door.mix();
    const heard = (m.sounds || []).filter((x) => x.heardMs > 0 && x.name).map((x) => x.name);
    for (const x of heard) if (!seen.sounds.includes(x)) seen.sounds.push(x);
    // the engine and the change are judged on presence above the floor (heardMs counts real time, and the stepped
    // clock may run faster than it: review finding 2)
    const present = (m.sounds || []).filter((x) => x.name === GEAR_SOUND || x.name === ENGINE_SOUND).map((x) => x.name);
    rec.mixReads.push({ n, heard: present });
  };
  const oneStep = async () => {
    const r = await g.door.tick({ steps: 1 });
    n += 1; sinceRead += 1;
    const c = await cabRead(g);
    rec.trace.push({ n, ...c });
    if (n > DRIVE_CAP_STEPS * 3) throw new Error(`the run passed the harness's cap of ${DRIVE_CAP_STEPS * 3} steps`);
    if (sinceRead >= 5) { sinceRead = 0; await read(); }
    return r;
  };
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { rec.presses.push({ n, device: a.device, control: a.control, action: a.action }); return g.door.press(a); };
  base.tick = async (a = {}) => {
    if (Number.isInteger(a.steps)) { let r; for (let i = 0; i < a.steps; i++) r = await oneStep(); return { ok: true, steps: a.steps, last: r && r.ok }; }
    const r = await g.door.tick(a);
    if (r && Number.isInteger(r.steps)) n = r.steps;
    await read();
    return r;
  };
  let wrapped;
  if (route === 'pad') wrapped = await padDoor(base, g, [], rec.reset);
  else wrapped = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, 600, 1800) : undefined, replay: 600 });
  // The driver's door: the door's own calls only (tick's answer as the door gives it).
  const door = { ...wrapped.door };
  return { door: Object.freeze(door), applied: wrapped.applied, read, steps: () => n };
}

const newRec = (extra) => ({ driver: false, seen: { panels: [], prompts: [], sounds: [] }, presses: [], trace: [], mixReads: [], ...extra });

// One drill played whole: launch, the driver's start then its play, by keys (route null), by the pad ('pad') or by
// the second route ('P' or 'R'). Returns the record; never judges. withSides: also the fare stop's sides() export.
export async function playDrill(dist, seed, drill, route, { withSides = false } = {}) {
  const g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
  const rec = newRec({ seed, drill: drill.file, route });
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    rec.reset = mod.RESET || null;
    const w = await watchedDoor(g, seed, route, rec);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    rec.atStart = await cabRead(g);
    rec.startStep = w.steps();
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    if (withSides) {
      if (typeof mod.sides !== 'function') rec.sidesWhy = `test/drivers/lab-driving/${drill.file}.mjs has no sides export`;
      else {
        try {
          await mod.sides(w.door, { seed }); // the same page, after the drill's play (README)
        } catch (e) { rec.sidesError = String(e && e.message || e).slice(0, 300); }
      }
    }
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    const log = await driveLog(g, 0);
    rec.log = Array.isArray(log) ? log : null;
    rec.logWhy = log === null ? 'the game keeps no drive log (LEDGER.driveLog)' : Array.isArray(log) ? null : 'LEDGER.driveLog did not give a list';
    rec.faults = await faultsNow(g);
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// A drill started by its driver on a fresh launch, for the oracle's own input (O4, O5, O7). Keys only.
async function startDrill(dist, seed, drill, logName) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${logName}.jsonl`) });
  const rec = newRec({ seed, drill: drill.file });
  rec.launched = !!(g.launched && g.launched.ok === true);
  const { mod, why } = await loadDriver(drill);
  if (!mod) { rec.why = why; return { g, rec, mod: null, w: null }; }
  rec.driver = true;
  const w = await watchedDoor(g, seed, null, rec);
  try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
  rec.controlAtStart = await g.door.control();
  rec.atStart = await cabRead(g);
  return { g, rec, mod, w };
}

// O4: gear changes heard. Corners started; the oracle's own input: the throttle held 240 steps from the start, then
// the brake 120 steps; the mix read every 2 steps, the log read after.
export async function gearRun(dist, seed) {
  const { g, rec, mod, w } = await startDrill(dist, seed, DRILLS[0], `gears-${seed}`);
  try {
    if (!mod) return rec;
    rec.s0 = w.steps();
    const from = (await driveLog(g, 0)) || [];
    const base = Array.isArray(from) ? from.length : 0;
    rec.reads = [];
    const press = (control, action) => g.door.press({ device: 'keyboard', control, action });
    // throttle from rest, then the brake for 60 steps only (no reverse: review finding 9), then rest
    const plan = { 0: ['KeyW', 'down'], 240: ['KeyW', 'up'], 241: ['KeyS', 'down'], 300: ['KeyS', 'up'] };
    const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));
    let len = base, after = -1;
    for (let i = 0; i < 380; i++) {
      if (plan[i]) await press(...plan[i]);
      await g.door.tick({ steps: 1 });
      const fresh = await g.page.evaluate((f) => (window.LEDGER && typeof window.LEDGER.driveLog === 'function' ? (window.LEDGER.driveLog(f) || []).map((r) => !!r.change) : null), len);
      if (Array.isArray(fresh)) { if (fresh.some((c) => c)) after = ANSWER; len += fresh.length; }
      // after a logged change, each of the next 6 steps is read after 25 real ms, so the mix has sampled it
      if (after >= 0) { await pause(25); after -= 1; }
      if (i % 2 === 1 || after >= 0) {
        const m = await g.door.mix();
        rec.reads.push({ i, heard: (m.sounds || []).filter((x) => x.name).map((x) => x.name) });
      }
    }
    const log = await driveLog(g, base);
    rec.log = Array.isArray(log) ? log : null;
    rec.logWhy = log === null ? 'the game keeps no drive log (LEDGER.driveLog)' : null;
    const c0 = rec.atStart, c1 = await cabRead(g);
    rec.moved = c0 && c1 && c0.cx != null && c1.cx != null ? r3(Math.hypot(c1.cx - c0.cx, c1.cy - c0.cy)) : null;
    rec.faults = await faultsNow(g);
  } catch (e) { rec.error = String(e && e.message || e).slice(0, 300); } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// O5: the same recorded input, gears included, at 30, 60 and 144 frames a second. Corners started by its driver (step
// ticks); then the oracle's input applied at the same logic steps through B2's frames call (frames, fps, untilSteps:
// each press lands when the step counter reaches it), to the start's step plus 600.
export const RECORDED = [[0, 'KeyW', 'down'], [150, 'KeyD', 'down'], [210, 'KeyD', 'up'], [300, 'Space', 'down'], [330, 'Space', 'up'],
  [360, 'KeyW', 'up'], [360, 'KeyS', 'down'], [450, 'KeyS', 'up'], [480, 'KeyW', 'down'], [540, 'KeyA', 'down'], [580, 'KeyA', 'up']];
export async function framesRun(dist, seed, fps) {
  const { g, rec, mod, w } = await startDrill(dist, seed, DRILLS[0], `frames-${seed}-${fps}`);
  rec.fps = fps;
  try {
    if (!mod) return rec;
    const s0 = w.steps();
    rec.s0 = s0;
    const before = await saveText(g);
    let reached = s0;
    rec.frameAnswers = [];
    for (const at of [...new Set(RECORDED.map((e) => e[0])), PLAY_STEPS]) {
      const until = s0 + at;
      while (reached < until) {
        const r = await g.door.tick({ frames: 100000, fps, untilSteps: until });
        if (!r || r.ok !== true || !Number.isInteger(r.steps)) { rec.why = `the frames call failed: ${JSON.stringify(r).slice(0, 200)}`; return rec; }
        rec.frameAnswers.push({ until, frames: r.frames, steps: r.steps });
        if (r.steps <= reached) { rec.why = `the frames call did not advance the step counter past ${reached}`; return rec; }
        reached = r.steps;
      }
      if (reached !== until) { rec.why = `the frames call passed the step it was asked to stop at (${until}, reached ${reached})`; return rec; }
      if (at < PLAY_STEPS) for (const [t, control, action] of RECORDED) if (t === at) await g.door.press({ device: 'keyboard', control, action });
    }
    rec.reached = reached - s0;
    rec.save = await saveText(g);
    rec.saveChanged = !!(before && rec.save && before !== rec.save);
    const c = await cabRead(g);
    rec.end = { cx: r4(c.cx), cy: r4(c.cy), ang: r4(c.ang), fx: r4(c.fx), fy: r4(c.fy), inCar: c.inCar };
    rec.moved = rec.atStart && c.cx != null && rec.atStart.cx != null ? r3(Math.hypot(c.cx - rec.atStart.cx, c.cy - rec.atStart.cy)) : null;
    const log = await driveLog(g, 0);
    rec.gears = Array.isArray(log) ? log.filter((r) => r.step > s0).map((r) => r.gear) : null;
    rec.changes = Array.isArray(log) ? log.filter((r) => r.step > s0 && r.change).map((r) => [r.step - s0, r.gear]) : null;
    rec.faults = await faultsNow(g);
  } catch (e) { rec.error = String(e && e.message || e).slice(0, 300); } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// O7: Reset in Corners, by its key and by its pad press: 240 steps of fixed input, Reset, the cab back at its start
// within 6 steps, and the same 240 steps again giving the same track relative to the start.
async function fixedDrive(g, steps, track, device) {
  const k = (control) => (device === 'pad' ? { device: 'pad', control: CAB_PAD[control] } : { device: 'keyboard', control });
  const plan = [[0, 'KeyW', 'down'], [150, 'KeyD', 'down'], [200, 'KeyD', 'up'], [230, 'KeyW', 'up']];
  for (let i = 0; i < steps; i++) {
    for (const [at, control, action] of plan) if (at === i) {
      if (device === 'pad' && control === 'KeyD') await g.door.press({ device: 'pad', control: 'PadStickL', action: action === 'down' ? 'down' : 'up', stick: { x: action === 'down' ? 1 : 0, y: 0 } });
      else await g.door.press({ ...k(control), action });
    }
    await g.door.tick({ steps: 1 });
    if ((i + 1) % 30 === 0) { const c = await cabRead(g); track.push({ i: i + 1, cx: c.cx, cy: c.cy, ang: c.ang }); }
  }
}
export async function resetRun(dist, seed, device) {
  const { g, rec, mod } = await startDrill(dist, seed, DRILLS[0], `reset-${seed}-${device}`);
  rec.device = device;
  try {
    if (!mod) return rec;
    const scr = await g.door.screen();
    rec.resetShown = scr.prompts.some((p) => has(p.text, 'reset')) || scr.panels.some((p) => has(panelText(p), 'reset'));
    await g.door.tick({ steps: 1 });
    const s0 = await cabRead(g);
    rec.start = { cx: r3(s0.cx), cy: r3(s0.cy), ang: r3(s0.ang), inCar: s0.inCar };
    const t1 = []; await fixedDrive(g, 240, t1, device);
    const last = t1[t1.length - 1];
    rec.movedBeforeReset = last && s0.cx != null && last.cx != null ? r3(Math.hypot(last.cx - s0.cx, last.cy - s0.cy)) : null;
    const reset = mod.RESET || {};
    rec.resetControl = device === 'pad' ? reset.pad || null : reset.key || null;
    if (!rec.resetControl) { rec.why = `the driver names no RESET.${device === 'pad' ? 'pad' : 'key'}`; return rec; }
    await g.door.press({ device: device === 'pad' ? 'pad' : 'keyboard', control: rec.resetControl, action: 'tap' });
    await g.door.tick({ steps: ANSWER });
    const s1 = await cabRead(g);
    rec.afterReset = { cx: r3(s1.cx), cy: r3(s1.cy), ang: r3(s1.ang), inCar: s1.inCar };
    rec.offStart = s0.cx != null && s1.cx != null ? r3(Math.hypot(s1.cx - s0.cx, s1.cy - s0.cy)) : null;
    rec.turnOff = s0.ang != null && s1.ang != null ? r3(Math.abs(Math.atan2(Math.sin(s1.ang - s0.ang), Math.cos(s1.ang - s0.ang)))) : null;
    const t2 = []; await fixedDrive(g, 240, t2, device);
    const rel = (t, s) => t.map((x) => [r3(x.cx - s.cx), r3(x.cy - s.cy)]);
    rec.sameTrack = t1.length > 0 && JSON.stringify(rel(t1, s0)) === JSON.stringify(rel(t2, s1));
    rec.trackFirst = rel(t1, s0).slice(-1)[0] || null; rec.trackAgain = rel(t2, s1).slice(-1)[0] || null;
    rec.faults = await faultsNow(g);
  } catch (e) { rec.error = String(e && e.message || e).slice(0, 300); } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// ---- The verdicts.
const clean = (r) => !!(r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
// a done panel: names this drill and says it is done; the yard's list (naming three or more drills) and the Labs
// menu's own words ("Nothing done here is a deed", B1's copy) are no done panel (calibration, 15 Dec)
const doneShown = (seen, drill) => seen.panels.some((t) => has(t, drill.name) && DRILLS.filter((d) => has(t, d.name)).length < 3
  && /\b(complete|completed|done|finished)\b/i.test(String(t).replace(/nothing done here/gi, '')));
const devices = (r) => r.presses.reduce((m, p) => ((m[p.device] = (m[p.device] || 0) + 1), m), {});

// O1: the Driving yard in the Labs menu with its six drills, by keys.
export function judgeMenus(keyRecs) {
  return keyRecs.length > 0 && keyRecs.every((r) => clean(r) && panelWith(r.seen, ['labs', LAB]) && panelWith(r.seen, [LAB, ...DRILLS.map((d) => d.name)]) && !(devices(r).pad > 0));
}
// O2: each drill whole by keys and by the pad.
export function judgeWhole(r) {
  // (judgeWhole.done below gives the done-panel half alone, for the detail line)
  const drill = drillOf(r.drill);
  const d = devices(r);
  const byKeys = r.route === null ? !(d.pad > 0) : true;
  const byPad = r.route === 'pad' || r.route === 'P' ? !(d.keyboard > 0) && !(d.mouse > 0) && (d.pad || 0) > 0 : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  return !!(clean(r) && routeOk && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill) && r.faults === 0);
}
// O3: grip follows the one wetness value, at 0.4 and 1.0, in Wet and dry. Every logged row with the cab moving (mph
// over 1) in that drill: grip within 0.01 of 1 - 0.31 x wetness; at least one second of such rows at each of 0.4 and
// 1.0; the log's wetness the weather's own (LEDGER.G.weather.wet, read in the trace) within 0.001 wherever both are
// read at the same step.
export function judgeGrip(r) {
  const out = { seed: r.seed, route: r.route, why: r.why || r.logWhy || r.startError || r.driverError || r.error || null };
  if (!clean(r) || !r.log) return { ...out, pass: false };
  const rows = r.log.filter((x) => x.drill === DRILLS[2].id && typeof x.mph === 'number' && x.mph > 1);
  const bad = rows.filter((x) => !(typeof x.grip === 'number' && typeof x.wetness === 'number' && Math.abs(x.grip - gripFor(x.wetness)) <= GRIP_TOL));
  const at = (w) => rows.filter((x) => Math.abs(x.wetness - w) < 0.005);
  const per = WETS.map((w) => { const a = at(w); return { wetness: w, rows: a.length, gripMin: a.length ? r4(Math.min(...a.map((x) => x.grip))) : null, gripMax: a.length ? r4(Math.max(...a.map((x) => x.grip))) : null, want: r4(gripFor(w)) }; });
  const byStep = new Map(r.trace.map((t) => [t.n, t.wet]));
  // the log's step counts from launch; the trace's n is the oracle's count from launch: the same counter.
  const mismatched = r.log.filter((x) => byStep.has(x.step) && typeof byStep.get(x.step) === 'number' && Math.abs(byStep.get(x.step) - x.wetness) > 0.001).length;
  const pass = rows.length > 0 && bad.length === 0 && per.every((p) => p.rows >= STEPS_PER_SECOND) && mismatched === 0;
  return { ...out, pass, rows: rows.length, bad: bad.length, firstBad: bad[0] || null, per, mismatched };
}
// O4: each gear change heard by mix(), in the oracle's own drive (reads every 2 steps) and in every drill run by keys
// (reads every 5 steps): a change row's step followed by car_gear_dip heard within 6 steps (100 ms) in the own drive,
// 15 in the drill runs (the read cadence plus 100 ms); no dip heard whose first read has no change in the 30 steps
// before; the engine heard by car_engine; the log's rock above zero within 30 steps of each change; at least one
// up-change in the own drive.
export function judgeGearsOwn(r) {
  const out = { seed: r.seed, why: r.why || r.logWhy || r.startError || r.error || null };
  if (!clean(r) || !r.log || !r.reads) return { ...out, pass: false };
  // a read after loop step i follows the step counter s0 + i + 1 (the log's step counts from launch, as the oracle does)
  const readStep = (x) => r.s0 + x.i + 1;
  const changes = r.log.filter((x) => x.change);
  const heardAt = r.reads.filter((x) => x.heard.includes(GEAR_SOUND)).map(readStep);
  const unheard = changes.filter((c) => !heardAt.some((h) => h >= c.step && h <= c.step + ANSWER)).map((c) => c.step);
  const onsets = r.reads.filter((x, k) => x.heard.includes(GEAR_SOUND) && !(k > 0 && r.reads[k - 1].heard.includes(GEAR_SOUND))).map(readStep);
  const falseDips = onsets.filter((h) => !changes.some((c) => h != null && c.step <= h && c.step >= h - DIP_BACK));
  // the engine heard while the throttle is held: by its own row, or by the change's row while a change carries it
  const engine = r.reads.filter((x) => x.i < 240).every((x) => x.heard.includes(ENGINE_SOUND) || x.heard.includes(GEAR_SOUND));
  const rockless = changes.filter((c) => !r.log.some((x) => x.step >= c.step && x.step <= c.step + ROCK_WITHIN && typeof x.rock === 'number' && Math.abs(x.rock) > 0)).map((c) => c.step);
  const pass = clean(r) && changes.length >= 1 && unheard.length === 0 && falseDips.length === 0 && engine && rockless.length === 0 && r.faults === 0;
  return { ...out, pass, changes: changes.map((c) => [c.step, c.gear, r3(c.mph)]), unheard, falseDips, engine, rockless, moved: r.moved };
}
export function judgeGearsRuns(recs) {
  const per = recs.map((r) => {
    if (!clean(r) || !r.log) return { seed: r.seed, drill: r.drill, pass: false, why: r.why || r.logWhy || r.startError || r.driverError || r.error || null };
    const changes = r.log.filter((x) => x.change);
    const heardAt = r.mixReads.filter((x) => x.heard.includes(GEAR_SOUND)).map((x) => x.n);
    // a change with no read in the 15 steps after it (the run's last steps) is left out, not failed
    const judged = changes.filter((c) => r.mixReads.some((x) => x.n >= c.step && x.n <= c.step + 15));
    const unheard = judged.filter((c) => !heardAt.some((h) => h >= c.step && h <= c.step + 15)).map((c) => c.step);
    return { seed: r.seed, drill: r.drill, pass: unheard.length === 0, changes: judged.length, unheard: unheard.slice(0, 10) };
  });
  return { pass: per.length > 0 && per.every((p) => p.pass) && per.some((p) => p.changes > 0), per };
}
// O5: the same end at 30, 60 and 144 frames a second.
export function judgeFrames(runs) {
  // played as 10 real seconds: the frames run within one frame a segment of 10 x fps (review finding 4)
  const framesOk = (r) => Array.isArray(r.frameAnswers) && Math.abs(r.frameAnswers.reduce((s, a) => s + a.frames, 0) - (PLAY_STEPS / STEPS_PER_SECOND) * r.fps) <= r.frameAnswers.length + 1;
  const ok = (r) => clean(r) && !r.why && framesOk(r) && r.reached === PLAY_STEPS && r.save && r.saveChanged && r.moved != null && r.moved > 5 && Array.isArray(r.changes) && r.changes.length >= 1 && r.end && r.end.inCar && r.faults === 0;
  const key = (r) => JSON.stringify({ save: r.save, end: r.end, gears: r.gears, changes: r.changes });
  return !!(runs.length === FPS.length && runs.every(ok) && runs.every((r) => key(r) === key(runs[0])));
}
// O6: getting in and out (1.2.3) in the fare stop's runs: every entry timed from its press, every exit from its
// press, moving within 1 s, and both sides among the entries.
export function getinTimes(r) {
  const out = { entries: [], exits: [], moving: [] };
  const tr = r.trace;
  const isIn = (p) => (p.device === 'keyboard' && p.control === GETIN.key) || (p.device === 'pad' && p.control === GETIN.pad);
  const isOut = (p) => (p.device === 'keyboard' && p.control === GETOUT.key) || (p.device === 'pad' && p.control === GETOUT.pad);
  const isDrive = (p) => ((p.device === 'keyboard' && p.control === 'KeyW') || (p.device === 'pad' && p.control === 'PadRT')) && p.action !== 'up';
  for (let k = 1; k < tr.length; k++) {
    const a = tr[k - 1], b = tr[k];
    if (!a.inCar && b.inCar) {
      const p = r.presses.filter((x) => isIn(x) && x.action !== 'up' && x.n < b.n && x.n >= b.n - PRESS_WINDOW).pop();
      const at = p ? tr.find((t) => t.n === p.n) || tr.find((t) => t.n === p.n + 1) : null;
      let side = null;
      if (at && at.ang != null && at.fx != null && at.cx != null) side = (at.fx - at.cx) * Math.cos(at.ang) - (at.fy - at.cy) * Math.sin(at.ang);
      const entry = { seatedAt: b.n, pressAt: p ? p.n : null, steps: p ? b.n - p.n : null, across: r3(side) };
      // a seat change with no getin press in the 4 s before it (a Reset, the drill's end) is listed apart, not timed
      if (!p) { (out.untimed = out.untimed || []).push({ in: b.n }); continue; }
      out.entries.push(entry);
      // moving: from the later of seated and the first drive press after the press that began it
      const d = r.presses.find((x) => isDrive(x) && x.n >= (p ? p.n : b.n));
      if (d) {
        const from = Math.max(b.n, d.n);
        const s = tr.find((t) => t.n === from) || b;
        const m = tr.find((t) => t.n > from && t.inCar && t.cx != null && Math.hypot(t.cx - s.cx, t.cy - s.cy) >= MOVED_M);
        out.moving.push({ from, steps: m ? m.n - from : null });
      }
    }
    if (a.inCar && !b.inCar) {
      const p = r.presses.filter((x) => isOut(x) && x.action !== 'up' && x.n < b.n && x.n >= b.n - PRESS_WINDOW).pop();
      if (!p) { (out.untimed = out.untimed || []).push({ out: b.n }); continue; }
      out.exits.push({ outAt: b.n, pressAt: p.n, steps: b.n - p.n });
    }
  }
  return out;
}
export function judgeGetin(recs) {
  const per = recs.map((r) => ({ seed: r.seed, route: r.route, clean: clean(r) && !r.sidesError && !r.sidesWhy, why: r.why || r.sidesWhy || r.sidesError || r.startError || r.driverError || r.error || null, ...getinTimes(r) }));
  const all = per.flatMap((p) => p.entries);
  const sidesSeen = (p) => p.entries.some((e) => e.across != null && e.across >= SIDE_M) && p.entries.some((e) => e.across != null && e.across <= -SIDE_M);
  const pass = per.length > 0 && per.every((p) => p.clean && p.entries.length >= 2 && p.exits.length >= 1 && sidesSeen(p)
    && p.entries.every((e) => e.steps != null && e.steps >= SEATED_MIN && e.steps <= SEATED_MAX)
    && p.exits.every((e) => e.steps != null && e.steps < OUT_MAX)
    && p.moving.length >= 1 && p.moving.every((m) => m.steps != null && m.steps <= MOVING_MAX));
  return { pass, per: per.map((p) => ({ ...p, entries: p.entries.slice(0, 6), exits: p.exits.slice(0, 6), moving: p.moving.slice(0, 6) })), entries: all.length };
}
export function judgeReset(r) {
  return !!(clean(r) && r.resetShown && r.start && r.start.inCar && r.movedBeforeReset != null && r.movedBeforeReset > 2 && r.offStart != null && r.offStart <= 0.01 && r.turnOff != null && r.turnOff <= 0.001 && r.afterReset.inCar && r.sameTrack && r.faults === 0);
}

judgeWhole.done = (r) => { const d = drillOf(r.drill); return !!(d && doneShown(r.seen, d)); };

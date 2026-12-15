// B1's shared oracle plumbing (STAGE-1-PROMPT heading 5 B1 "The Labs menu and the walking lab"; BUILD-METHOD 4.4,
// 4.5, 4.12). Written by the verifier opening B1 (run hb-20261215-1727-verify). Read-only to the builder.
//
// The game is opened as A1 to A5's oracles open it (A1's openGame: the harness reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-walking/<drill>.mjs, COVERAGE-1.csv's driver
// column) bring the game from the title into a drill by keys and play it whole; the oracle watches every door call,
// reads the screen itself, presses Reset itself and types the note itself. The pad runs are the harness's route P
// (harness/perturb.mjs: keys to pad by VERB-BOOK's map), applied under the driver, untold.
// Positions come only from the monitor channel (harness/monitor-paths.json: frank); words only from the harness's
// screen() (data-door marks); sounds only from the harness's mix().
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS, worldRecord } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const LOGS = process.env.B1_LOG_DIR || join(tmpdir(), 'ledger-oracles-B1');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-walking');

// 6.11.1 "The Labs menu lists five labs: Walking and camera, the Driving yard, the Fight ring, the Stealth yard and
// the Gun range."
export const LABS = ['Walking and camera', 'Driving yard', 'Fight ring', 'Stealth yard', 'Gun range'];
// 6.11.2 "Drills: Pace ... Turns ... Tight rooms ... Doors and prompts ... Camera re-centre." The drill ids are
// COVERAGE-1.csv's lab drill rows where it has one (LAB-WALK-PACE, LAB-WALK-TURNS, LAB-WALK-ROOMS); the driver
// file is the drill's short name.
export const DRILLS = [
  { file: 'pace', name: 'Pace', id: 'LAB-WALK-PACE' },
  { file: 'turns', name: 'Turns', id: 'LAB-WALK-TURNS' },
  { file: 'rooms', name: 'Tight rooms', id: 'LAB-WALK-ROOMS' },
  { file: 'doors', name: 'Doors and prompts', id: null },
  { file: 'recentre', name: 'Camera re-centre', id: null },
];
// 60 logic steps a real second on the stepped clock (A1).
export const STEPS_PER_SECOND = 60;
// 1.1.1 ER-INPUT-01 and 6.6 "every action answers within 100 ms"; 8.11.2: 100 ms is 6 steps. Reset "at once".
export const ANSWER = 6;
// B1 Finish "the same first 10 s twice": 600 steps.
export const FIRST_STEPS = 10 * STEPS_PER_SECOND;
// "Reset gives the same start": Frank's place after Reset is the drill's start place. 1 cm: a float's noise, far
// under any step of a walk (1.6 m/s is 2.7 cm a step).
export const SAME_PLACE_M = 0.01;
// 6.11.1 "each with its source label: 'simulator first value', 'design value' or, once measured, 'measured'".
export const SOURCE_LABELS = ['simulator first value', 'design value', 'measured'];
// The harness's cap on one driver call (not a criterion of the step): five real minutes of play.
export const DRIVE_CAP_STEPS = 5 * 60 * STEPS_PER_SECOND;
// The note the oracle types (keys only: lower case letters and spaces).
export const NOTE = 'turns feel slow on the stick';

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);

// data/sounds.json's footstep surfaces and gaits, and its door rows (group doors), read at run time: the names
// mix() must carry are "step.<surface id>.<gait id>" and a door's own row id (B1 Finish).
export function soundRows() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'sounds.json'), 'utf8'));
  const surfaces = ((d.footsteps || {}).surfaces || []).map((s) => s.id);
  const gaits = ((d.footsteps || {}).gaits || []).map((g) => g.id);
  const doors = (d.sound_list || []).filter((s) => s.group === 'doors' && /^door_/.test(s.id)).map((s) => s.id);
  return { surfaces, gaits, doors };
}

export async function frankAt(g) {
  const s = await g.page.evaluate(() => window.__mon.snapshot());
  return { frank: s.frank || null, faults: (s.faults || []).length, world: s };
}

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-walking/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-walking/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-walking/${drill.file}.mjs has no default export` };
  return { mod };
}

// A watched door: every press is logged by device, the driver's ticks are capped, and every 30 driver steps (and
// after every press) the oracle reads the screen and the mix itself, keeping what it saw. route: null or 'P'.
async function watchedDoor(g, seed, route, seen, win = null) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, sinceRead = 0;
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
    const m = await g.door.mix();
    for (const x of m.sounds || []) if (x.heardMs > 0 && x.name && !seen.sounds.includes(x.name)) seen.sounds.push(x.name);
  };
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { seen.devices[a.device] = (seen.devices[a.device] || 0) + 1; return g.door.press(a); };
  base.tick = async (a = {}) => {
    const r = await g.door.tick(a);
    const n = Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1;
    ticked += n; sinceRead += n;
    if (ticked > DRIVE_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${DRIVE_CAP_STEPS} steps`);
    if (sinceRead >= 10) { sinceRead = 0; await read(); }
    return r;
  };
  // R and S's mark: inside the drill, by seed. Amended by hb-20261215-2117-verify (B1-O2 flagged, B-183): the window
  // was steps 600 to 1,800 from launch with a 600-step replay, which assumed drills of 30 s and more; no blueprint
  // line sets a drill's length (6.11.1 gives a repeatable start, Reset and "Reset mid-drill" only). The window now
  // comes from the same drill's run by keys on the same seed (win: { lo, hi, replay }, made by routeWindow below).
  const lo = win ? win.lo : 600, hi = win ? win.hi : 1800, replay = win ? win.replay : 600;
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, lo, hi) : undefined, replay });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked };
}

const newSeen = () => ({ panels: [], prompts: [], sounds: [], devices: {} });

// One drill played whole: launch, the driver's start then its play, by keys (route null) or by the stubbed pad
// (route 'P'). Returns the record; never judges.
// Route R's window inside one drill (amended by hb-20261215-2117-verify, B1-O2 flag): from the run by keys of the same
// drill and seed, S the steps its start took and L all its steps. The mark falls by seed in the first half of the
// drill's own play (after S), and the restore a quarter of the play later, so both land before the drill ends.
// A play of under 4 steps has no room for a reload: null, and the caller plays route P instead (4.5 point 3: the
// verifier picks from the perturbations valid for the lab).
export function routeWindow(keysRun) {
  const S = keysRun && Number.isInteger(keysRun.startSteps) ? keysRun.startSteps : null;
  const L = keysRun && Number.isInteger(keysRun.driverSteps) ? keysRun.driverSteps : null;
  if (S == null || L == null || L - S < 4) return null;
  const play = L - S, replay = Math.max(1, Math.floor(play / 4));
  const lo = S + 1, hi = Math.min(S + Math.max(1, Math.floor(play / 2)), L - replay - 1);
  return hi >= lo ? { lo, hi, replay, startSteps: S, steps: L } : null;
}

export async function playDrill(dist, seed, drill, route, win = null) {
  const g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    rec.titleWords = (await g.page.evaluate(() => document.body.innerText || '')).replace(/\s+/g, ' ').slice(0, 600);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, win);
    if (win) rec.window = win;
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.startSteps = w.steps();
    rec.controlAtStart = await g.door.control();
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    rec.faults = (await frankAt(g)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// The fixed input of the first 10 s (O4) and of Reset's comparison (O3): walk, run, turn and stop, by keys or pad.
async function fixedInput(door, steps, track, g, every = 30) {
  const plan = [[0, 'KeyW', 'down'], [120, 'ShiftLeft', 'down'], [300, 'ShiftLeft', 'up'], [300, 'KeyD', 'down'], [420, 'KeyD', 'up'], [480, 'KeyW', 'up']];
  for (let n = 0; n < steps; n++) {
    for (const [at, control, action] of plan) if (at === n) await door.press({ device: 'keyboard', control, action });
    await door.tick({ steps: 1 });
    if ((n + 1) % every === 0) { const s = await frankAt(g); track.push({ n: n + 1, frank: s.frank, world: worldRecord(s.world) }); }
  }
  for (const [, control] of plan) await door.press({ device: 'keyboard', control, action: 'up' });
}

// O3: Reset. The drill started, a run of fixed input, Reset by its key (and by its pad button), the same run again.
export async function resetRun(dist, seed, device) {
  const drill = DRILLS[0];
  const g = await openGame(dist, { seed, log: join(LOGS, `reset-${seed}-${device}.jsonl`) });
  const rec = { seed, device, driver: false };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const seen = newSeen();
    const w = await watchedDoor(g, seed, null, seen);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    const reset = mod.RESET || {};
    rec.resetControl = device === 'pad' ? reset.pad || null : reset.key || null;
    const scr = await g.door.screen();
    rec.resetShown = scr.prompts.some((p) => has(p.text, 'reset')) || scr.panels.some((p) => has(panelText(p), 'reset'));
    await g.door.tick({ steps: 1 });
    const s0 = (await frankAt(g)).frank;
    rec.start = s0 && { x: r3(s0.x), y: r3(s0.y), space: s0.space };
    const t1 = []; await fixedInput(g.door, 240, t1, g);
    rec.movedBeforeReset = s0 && t1.length ? r3(Math.hypot(t1[t1.length - 1].frank.x - s0.x, t1[t1.length - 1].frank.y - s0.y)) : null;
    if (!rec.resetControl) { rec.why = `the driver names no RESET.${device === 'pad' ? 'pad' : 'key'}`; return rec; }
    await g.door.press({ device: device === 'pad' ? 'pad' : 'keyboard', control: rec.resetControl, action: 'tap' });
    await g.door.tick({ steps: ANSWER });
    const s1 = (await frankAt(g)).frank;
    rec.afterReset = s1 && { x: r3(s1.x), y: r3(s1.y), space: s1.space };
    rec.offStart = s0 && s1 ? r3(Math.hypot(s1.x - s0.x, s1.y - s0.y)) : null;
    rec.sameSpace = !!(s0 && s1 && s0.space === s1.space);
    // The same seed: the same input from the reset start gives the same track as from the first start (Frank's
    // place every 30 steps; positions only, since the town's clock runs on).
    const t2 = []; await fixedInput(g.door, 240, t2, g);
    const rel = (t, s) => t.map((x) => x.frank && s && [r3(x.frank.x - s.x), r3(x.frank.y - s.y), x.frank.space]);
    const a = rel(t1, s0), b = rel(t2, s1);
    rec.sameTrack = a.length > 0 && JSON.stringify(a) === JSON.stringify(b);
    rec.trackFirst = a.slice(-1)[0] || null; rec.trackAgain = b.slice(-1)[0] || null;
    rec.faults = (await frankAt(g)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// O4: one seed and one input give the same first 10 s: the drill started, 600 steps of fixed input, the whole
// monitored record every 30 steps.
export async function firstTen(dist, seed, run) {
  const g = await openGame(dist, { seed, log: join(LOGS, `first10-${seed}-${run}.jsonl`) });
  const rec = { seed, run, driver: false, track: [] };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0]);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, null, newSeen());
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    await fixedInput(g.door, FIRST_STEPS, rec.track, g);
    const f0 = rec.track[0] && rec.track[0].frank, f1 = rec.track.length && rec.track[rec.track.length - 1].frank;
    rec.moved = f0 && f1 ? r3(Math.hypot(f1.x - f0.x, f1.y - f0.y)) : null;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// O5: a note survives a reload. The drill started; Escape opens the drill's pause page (6.11.1: its feel rows with
// their source labels, and the notes box, data-door="notes"); the oracle puts the caret in the box and types the
// note by keys, Escape leaves the box; the page is reloaded, launched again on the same seed, the drill started
// again and paused; the box's text and the stored record are read back.
async function typeNote(g, text) {
  for (const ch of text) {
    if (ch === ' ') await g.door.press({ device: 'keyboard', control: 'Space', action: 'tap' });
    else await g.door.press({ device: 'keyboard', control: `Key${ch.toUpperCase()}`, action: 'tap' });
    await g.door.tick({ steps: 1 });
  }
}
async function notesBox(g) {
  return g.page.evaluate(() => {
    const el = document.querySelector('[data-door="notes"]');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { shown: r.width > 0 && r.height > 0, text: ('value' in el ? el.value : el.innerText) || '' };
  });
}
export async function noteRun(dist, seed) {
  const drill = DRILLS[0];
  const g = await openGame(dist, { seed, log: join(LOGS, `note-${seed}.jsonl`) });
  const rec = { seed, driver: false };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    rec.build = g.launched && g.launched.build;
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    try { await mod.start(await (await watchedDoor(g, seed, null, newSeen())).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 30 });
    const scr = await g.door.screen();
    const page = scr.panels.map(panelText).join(' ');
    rec.pausePage = page.slice(0, 1500);
    rec.labelsShown = SOURCE_LABELS.filter((l) => has(page, l));
    rec.controlPaused = await g.door.control();
    const box = await notesBox(g);
    rec.boxBefore = box;
    if (!box || !box.shown) { rec.why = 'no notes box drawn (data-door="notes") on the drill\'s pause page'; return rec; }
    await g.page.focus('[data-door="notes"]');
    await typeNote(g, NOTE);
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 30 });
    rec.typed = (await notesBox(g) || {}).text || null;
    // The reload: the same browser storage, the page loaded again and launched on the same seed.
    await g.page.reload();
    await g.page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
    const again = await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 });
    const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
    await g.page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); window.__mon.wrapStep(); }, paths);
    rec.relaunched = !!(again && again.ok);
    try { await mod.start(await (await watchedDoor(g, seed, null, newSeen())).door, { seed }); } catch (e) { rec.startError2 = String(e && e.message || e).slice(0, 300); }
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 30 });
    const box2 = await notesBox(g);
    rec.boxAfterReload = box2 ? box2.text : null;
    const stored = await g.page.evaluate((k) => { try { return localStorage.getItem(k); } catch { return null; } }, `ledger.notes.${drill.id}`);
    rec.storedKey = `ledger.notes.${drill.id}`;
    try { rec.stored = stored ? JSON.parse(stored) : null; } catch { rec.stored = { unreadable: String(stored).slice(0, 200) }; }
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// The verdicts.
const clean = (r) => !!(r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
const doneShown = (seen, drill) => seen.panels.some((t) => has(t, drill.name) && /\b(complete|completed|done|finished)\b/i.test(t));

// O1: Labs on the title screen; the Labs menu with its five labs and the walking lab with its five drills, by keys.
export function judgeMenus(keyRecs) {
  return keyRecs.every((r) => clean(r) && /\blabs\b/i.test(r.titleWords || '') && panelWith(r.seen, ['labs', ...LABS]) && panelWith(r.seen, ['Walking and camera', ...DRILLS.map((d) => d.name)]) && !(r.seen.devices.pad > 0));
}
// O2: each drill whole by keys and by the stubbed pad.
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) : true;
  return !!(clean(r) && routeOk && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill) && r.faults === 0);
}
export function judgeReset(r) {
  return !!(clean(r) && r.resetShown && r.movedBeforeReset !== null && r.movedBeforeReset > 0.5 && r.offStart !== null && r.offStart <= SAME_PLACE_M && r.sameSpace && r.sameTrack && r.faults === 0);
}
export function judgeFirstTen(a, b) {
  const ok = (r) => clean(r) && r.controlAtStart && r.controlAtStart.movesFrank && r.track.length === FIRST_STEPS / 30 && r.moved !== null && r.moved > 0.5;
  return !!(ok(a) && ok(b) && JSON.stringify(a.track) === JSON.stringify(b.track));
}
export function judgeNote(r) {
  const s = r.stored || {};
  return !!(clean(r) && r.relaunched && !r.startError2 && r.labelsShown && r.labelsShown.length > 0 && r.typed === NOTE && r.boxAfterReload === NOTE
    && s.text === NOTE && s.drill === DRILLS[0].id && s.build === r.build && typeof s.date === 'string' && s.date.length > 0 && Array.isArray(s.feelRows) && s.feelRows.length > 0);
}
// O6: footsteps step.<surface>.<gait> from data/sounds.json's rows, over flags, cobbles and wet, in all three gaits,
// in the Pace drill; a door heard by its own data/sounds.json row in the Doors and prompts drill, with a prompt.
export const PACE_SURFACES = ['surf_flagstone', 'surf_setts', 'surf_wet'];
export function judgeSounds(pace, doors, rows) {
  const steps = pace.seen.sounds.filter((n) => /^step\./.test(n));
  const parsed = steps.map((n) => n.split('.'));
  const valid = parsed.every((p) => p.length === 3 && rows.surfaces.includes(p[1]) && rows.gaits.includes(p[2]));
  const surfaces = new Set(parsed.map((p) => p[1])), gaits = new Set(parsed.map((p) => p[2]));
  const doorHeard = doors.seen.sounds.filter((n) => rows.doors.includes(n));
  return {
    steps, doorHeard,
    pass: !!(clean(pace) && clean(doors) && steps.length > 0 && valid && PACE_SURFACES.every((s) => surfaces.has(s)) && rows.gaits.every((g) => gaits.has(g))
      && doorHeard.length > 0 && doors.seen.prompts.length > 0),
  };
}

// B8b's shared oracle plumbing (STAGE-1-PROMPT heading 5 B8b "Armed men and cover"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the session opening B8b ahead of the build (production/lane/openings/B8b, 16 December 2026; the opening
// brief production/lane/openings/OPENING-BRIEF.md, verify.md's "Open a step"). Read-only to the builder from
// "B8b tests red" on.
//
// The game is opened as A1 to B6's oracles open it (A1's openGame: the harness's reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-range/<drill>.mjs, COVERAGE-1.csv's driver column)
// bring the game from the title into a Gun range drill by keys and play it whole. The counted shares come from the
// lab's own bots through LEDGER.labBot (README "What the builder owes"), run in the page once a driver has brought
// it into the drill, so the runs are the lab's, on the game's own rule code and 1/60 s logic step. Every count is
// made by the oracle from the per-shot and per-run lines the bot answers with, never taken from a total the game
// reports. Words only from the harness's screen(), sounds only from the harness's mix().
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO, openGame };
export const LOGS = process.env.B8B_LOG_DIR || join(tmpdir(), 'ledger-oracles-B8b');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-range');

// The Labs menu's word for the range (B1's oracles, 6.11.1) and B8b's three drills (6.11.6 Drills; FINISH-1
// section 5 "hard and soft cover, armed men, a hold-up"; COVERAGE-1.csv rows LAB-RANGE-COVER-HARDSOFT,
// LAB-RANGE-ARMED-MEN, LAB-RANGE-HOLDUP). B8's four drills share the range and are B8's to check.
export const LAB_NAME = 'Gun range';
export const DRILLS = [
  { file: 'cover', name: 'Hard and soft cover', id: 'LAB-RANGE-COVER-HARDSOFT' },
  { file: 'armed', name: 'Armed men', id: 'LAB-RANGE-ARMED-MEN' },
  { file: 'holdup', name: 'Hold-up', id: 'LAB-RANGE-HOLDUP' },
];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1)
export const STEP_S = 1 / STEPS_PER_SECOND;
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes

// ---------- CS-37: the classes, the cases and the table ----------
export const CLASSES = ['masonry', 'heavy_metal', 'plate_steel', 'car_body', 'sheet_metal', 'glass', 'windscreen', 'board', 'heavy_timber', 'partition', 'packed'];
// Each case of CS-37's Test B at 90 degrees, its class, the thickness the Test names where it names one, and the
// revolver figures from COVER-PENETRATION-2026-12.md section 5's table (the source of data/cover.json, CS-37's
// "Hand-over"): the chance through and the harm levels lost. glass: "first shot through a whole pane -1, then
// full", so 0 or 1. A car's door is the car_body case (the Finish's "car-door share"); its engine end and its tyre
// are heavy metal (CS-37 and its follow-up of 7 Dec).
export const CASES = [
  { id: 'masonry', cls: 'masonry', through: 0, drop: null },
  { id: 'heavy_metal', cls: 'heavy_metal', through: 0, drop: null },
  { id: 'plate_steel', cls: 'plate_steel', through: 0.3, drop: [2] },
  { id: 'car_door', cls: 'car_body', through: 0.75, drop: [0], car: 'body' },
  { id: 'sheet_metal', cls: 'sheet_metal', through: 0.95, drop: [0] },
  { id: 'glass', cls: 'glass', through: 1.0, drop: [0, 1] },
  { id: 'windscreen', cls: 'windscreen', through: 0.8, drop: [1], car: 'windscreen' },
  { id: 'board', cls: 'board', through: 1.0, drop: [0] },
  { id: 'heavy_timber', cls: 'heavy_timber', through: 0.5, drop: [2] },
  { id: 'partition_1', cls: 'partition', through: 1.0, drop: [0], thickness: 1 },
  { id: 'partition_3', cls: 'partition', through: 1.0, drop: [1], thickness: 3 },
  { id: 'packed_20', cls: 'packed', through: 1.0, drop: [1], thickness: 20 },
  { id: 'packed_45', cls: 'packed', through: 0.5, drop: [2], thickness: 45 },
  { id: 'car_engine_end', cls: 'heavy_metal', through: 0, drop: null, car: 'engine_end_and_wheels' },
  { id: 'car_tyre', cls: 'heavy_metal', through: 0, drop: null, car: 'tyre' },
];
export const SHARE_SHOTS = 2000;  // B8b Finish "CS-37's car-door share at 2,000 shots" (BUILD-METHOD 5 B8b row; REVIEW-13c M5 to M7); 6.11 "2,000-run shares within 5 points"
export const ZERO_SHOTS = 200;    // CS-37 Test B "0 of 200 through masonry, heavy metal or the car's engine end"; follow-up "0 of 200 revolver shots through a tyre"; "at 5 degrees none through any class"
export const WITHIN = 0.05;       // CS-37 Test B "within 5 points of cover.json"; B8b Finish
export const RANGE_M = 8;         // 6.11.6 "shot at with the revolver from 8 m"
export const SHALLOW = { angle: 20, times: 0.5, extra: 1 };  // CS-37 "between 10 and 30 degrees halves the chance through and costs one more harm level"; Test "at 20 degrees, half the 90-degree rate within 5 points"
export const GLANCE = { angle: 5 };                           // CS-37 "under 10 degrees glances off"; Test "at 5 degrees none through any class"
export const BIRD = { board_cm: 2, near_m: 2, far_m: 6, runs: 10 }; // CS-37 Test "birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10"
export const LEGS = /^(legs?|left_leg|right_leg|leg_left|leg_right|feet|foot)$/; // CS-31's leg zone; CS-37 follow-up "to the feet and legs"
export const UNDER = { runs: 10 };                            // CS-37 follow-up "a low revolver line under the car hits a lab figure's legs behind it ... 10 of 10"
export const AGAIN_SHOTS = 200;   // the harness's determinism probe: the same seed twice gives the same shot lines

// The sound names (B8b Finish: "cover.impact.<class>, cover.impact.tyre, cover.through ... 13 rows").
export const SOUND_NAMES = [...CLASSES.map((c) => `cover.impact.${c}`), 'cover.impact.tyre', 'cover.through'];

// ---------- CS-36, CS-39, CS-42: the figures from their Test lines ----------
export const ARMED = { nerve: 0.5, runs: 10, need: 9, coverWithin: 6, low: 0.2 };  // CS-36 Test B
export const FIGHTS = 200;                                                         // CS-36 Test S "200 lab fights"
// CS-36 bands, CS-39 fear and the flinch are first values held in tune.json (gunfight.will_*, gunfight.near_miss_close_fear,
// gunfight.pinned_*, gun.sway_flinch_*): read from it at run time, so a retuned row moves the check with it; the figures beside
// them are the source text's, used only where the row is missing. The Tests' own 4.8 s and 1.5 s stay fixed.
const tv = (k, d) => { try { const v = tuneValue(k); return Number.isFinite(v) ? v : d; } catch { return d; } };
export const BANDS = { press: tv('gunfight.will_press', 0.6), hold: tv('gunfight.will_hold', 0.35), keep_down: tv('gunfight.will_keep_down', 0.15) };
export const CHOICE_EVERY_S = 0.5;                                                 // CS-36 "Every half second"
export const PINNED = { nerve: 0.5, misses: 3, within_s: 2, down_s: 4.8, runs: 10, quiet_s: 4, shows_within_s: 1.5 }; // CS-39 Test B
export const FEAR = { close: tv('gunfight.near_miss_close_fear', 0.25), base_s: tv('gunfight.pinned_base_s', 3.6), per_s: tv('gunfight.pinned_per_round_s', 0.6), cap_s: tv('gunfight.pinned_cap_s', 10) }; // CS-39 How it works
export const FLINCH = { times: tv('gun.sway_flinch_times', 1.5), s: tv('gun.sway_flinch_s', 1) }; // CS-39 "half again to his sway for 1 s"; CS-46
export const WARNING = { nerve: 0.5, runs: 2000 };                                 // CS-39 follow-up Test B "over 200 runs each", run at 2,000 each so "more often" stands outside chance (calibration, OPENING.md)
export const HOLDUP = { runs: 200, firedUnder: 0.1 };                              // CS-42 Test B
export const THREAT = { runs: 2000, lone: 0.673, two: 0.123, menace: 0.3 };        // CS-42 "(simulator: at the start a revolver shown folds 68% of lone men, 12% of two together)"; 6.11.6; SIM/results.json threats "menace 0.3 | revolver | 1 man" 0.673, "2 man" 0.123
export const LOOSE = { runs: 10 };                                                 // CS-42 follow-up Test B "10 of 10"
export const DOWNED = { runs: 10 };                                                // CS-42 follow-up Test B "a downed lab man fires only at press"

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const squash = (s) => norm(s).replace(/[^a-z0-9]/g, '');
export const has = (hay, needle) => squash(hay).includes(squash(needle));
export const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
export const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);
export const r4 = (v) => (typeof v === 'number' ? +v.toFixed(4) : v);

export function readJson(rel) { return JSON.parse(readFileSync(join(REPO, rel), 'utf8')); }
export function tuneValue(key) {
  const d = readJson('data/tune.json');
  const row = (d.numbers || []).find((r) => r.key === key);
  return row ? row.value : undefined;
}

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-range/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-range/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-range/${drill.file}.mjs has no default export` };
  return { mod };
}

// The page's own reads: { missing } when the read is not there.
export async function gameRead(page, name, arg) {
  return page.evaluate(([n, a]) => {
    const L = window.LEDGER;
    if (!L || typeof L[n] !== 'function') return { missing: true };
    try { return { value: L[n](a) }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; }
  }, [name, arg === undefined ? null : arg]);
}

// A watched door, as B1's and B6's: every press logged by device, the driver's ticks capped, and every 10 driver
// steps (and at the end) the oracle reads the screen and the mix itself (sound names heard, with their loudest).
async function watchedDoor(g, seed, route, seen) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, sinceRead = 0;
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    const m = await g.door.mix();
    for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) seen.levels[x.name] = Math.max(seen.levels[x.name] ?? -Infinity, x.levelDb);
    const inRange = await g.page.evaluate(() => { try { return !!window.__mon.snapshot().inRange; } catch { return null; } });
    if (inRange === true) seen.inRange = true;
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
  // R's mark: inside the drill, after the menus (10 s) and before 30 s from launch, by seed (as B1's and B6's).
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, 600, 1800) : undefined, replay: 600 });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked };
}
const newSeen = () => ({ panels: [], levels: {}, devices: {}, inRange: false });

// Each drill start's drawn scene (B8b Finish "checked over every drill start's drawn scene"): look({ surfaces: true })
// and wet(), beside the oracle's own walk of the drawn scene for every lit material, as B6's O7 reads them.
async function startScene(page) {
  const look = await page.evaluate(() => { try { return window.LEDGER && typeof window.LEDGER.look === 'function' ? window.LEDGER.look({ surfaces: true }) : { missing: true }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; } });
  const wet = await page.evaluate(() => { try { return window.LEDGER && typeof window.LEDGER.wet === 'function' ? window.LEDGER.wet() : { missing: true }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; } });
  const drawn = await page.evaluate(() => {
    const L = window.LEDGER, scene = L && L.scene;
    if (!scene || typeof scene.traverseVisible !== 'function') return null;
    const out = new Map();
    const LIT = /^(MeshStandardMaterial|MeshPhysicalMaterial|MeshLambertMaterial|MeshPhongMaterial)$/;
    scene.traverseVisible((o) => {
      if (!o.isMesh) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m && LIT.test(m.type) && m.visible !== false) out.set(m.uuid, m.name || m.type);
    });
    return [...out].map(([uuid, name]) => ({ uuid, name }));
  });
  return { look, wet, drawn };
}

// One drill played whole: launch, the driver's start then its play, by keys (route null), the stubbed pad ('P') or a
// reload mid-drill ('R'). Returns the record; never judges.
export async function playDrill(dist, seed, drill, route) {
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    await w.read();
    rec.startScene = await startScene(g.page);
    rec.panelsAtPlay = rec.seen.panels.length;
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    rec.faults = ((await g.page.evaluate(() => window.__mon.snapshot())).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// The lab bots: the page brought into a drill by its driver's start (by keys), then each call of LEDGER.labBot made
// in turn on that page. calls: [{ key, args }]; args gets lab 'LAB-RANGE' and the seed. Returns { answers: { key } }.
export async function botSession(dist, seed, drill, calls) {
  const rec = { seed, drill: drill.file, driver: false, answers: {}, ms: {} };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `bot-${drill.file}-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    try { await mod.start((await watchedDoor(g, seed, null, newSeen())).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    for (const c of calls) {
      const t0 = Date.now();
      const r = await gameRead(g.page, 'labBot', { lab: 'LAB-RANGE', seed, ...c.args });
      rec.ms[c.key] = Date.now() - t0;
      if (r.missing) { rec.why = 'no LEDGER.labBot read'; break; }
      rec.answers[c.key] = r.error ? { error: r.error } : r.value;
    }
    rec.faults = ((await g.page.evaluate(() => window.__mon.snapshot())).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

export const clean = (r) => !!(r && r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
export const why = (r) => (r ? r.why || r.startError || r.driverError || r.error || r.pageErrorFirst || null : 'no run');
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => has(t, drill.name) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

// ---------- O1: the three drills whole ----------
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const menus = panelWith(r.seen, ['labs', LAB_NAME]) && panelWith(r.seen, [LAB_NAME, ...DRILLS.map((d) => d.name)]);
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  const lines = [];
  if (!menus) lines.push(`no panel carrying Labs and ${LAB_NAME}, or none naming ${LAB_NAME} with its three drills (${DRILLS.map((d) => d.name).join(', ')})`);
  if (!(r.controlAtStart && r.controlAtStart.movesFrank)) lines.push('Frank not in control at the drill\'s start');
  if (!doneShown(r.seen, drill, r.panelsAtPlay || 0)) lines.push(`no done panel naming ${drill.name}`);
  if (!byKeys || !byPad) lines.push(`presses by device ${JSON.stringify(r.seen.devices)}`);
  if (!routeOk) lines.push(`route ${r.route} not applied whole ${String(JSON.stringify(r.applied)).slice(0, 160)}`);
  if (!r.seen.inRange) lines.push('the monitor channel never read the range as the scene (inRange)');
  if (r.faults) lines.push(`FAULTS ${r.faults}`);
  return { pass: !!(clean(r) && menus && routeOk && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill, r.panelsAtPlay || 0) && r.seen.inRange && r.faults === 0), lines };
}

// ---------- O2 to O4: the cover answers ----------
// The calls the cover drill's bot session makes (README: LEDGER.labBot scene 'cover').
export function coverCalls() {
  const calls = [];
  for (const c of CASES) calls.push({ key: `rev90:${c.id}`, args: { scene: 'cover', gun: 'revolver', target: c.id, angle_deg: 90, range_m: RANGE_M, shots: c.through > 0 && c.through < 1 ? SHARE_SHOTS : c.through === 0 ? SHARE_SHOTS : ZERO_SHOTS } });
  calls.push({ key: 'rev20:car_door', args: { scene: 'cover', gun: 'revolver', target: 'car_door', angle_deg: SHALLOW.angle, range_m: RANGE_M, shots: SHARE_SHOTS } });
  for (const c of CASES) calls.push({ key: `rev5:${c.id}`, args: { scene: 'cover', gun: 'revolver', target: c.id, angle_deg: GLANCE.angle, range_m: RANGE_M, shots: ZERO_SHOTS } });
  calls.push({ key: 'bird:near', args: { scene: 'cover', gun: 'sawnoff', target: 'board_2cm', angle_deg: 90, range_m: BIRD.near_m, shots: BIRD.runs } });
  calls.push({ key: 'bird:far', args: { scene: 'cover', gun: 'sawnoff', target: 'board_2cm', angle_deg: 90, range_m: BIRD.far_m, shots: BIRD.runs } });
  calls.push({ key: 'under', args: { scene: 'cover', gun: 'revolver', target: 'car_gap_under', angle_deg: 90, range_m: RANGE_M, shots: UNDER.runs } });
  calls.push({ key: 'again:a', args: { scene: 'cover', gun: 'revolver', target: 'car_door', angle_deg: 90, range_m: RANGE_M, shots: AGAIN_SHOTS } });
  calls.push({ key: 'again:b', args: { scene: 'cover', gun: 'revolver', target: 'car_door', angle_deg: 90, range_m: RANGE_M, shots: AGAIN_SHOTS } });
  return calls;
}
const logOf = (a) => (a && Array.isArray(a.log) ? a.log : null);
const throughOf = (log) => log.filter((l) => l && l.through === true).length;

// cover.json against COVER-PENETRATION section 5's table, as CS-37 hands it over: the revolver chance through of
// each case (rows; packed and partition by their steps), hard for masonry and heavy_metal, and the car's zones.
export function coverTableAgrees() {
  const d = readJson('data/cover.json');
  const row = (c) => (d.rows || []).find((r) => r.class === c) || null;
  const miss = [];
  for (const c of CLASSES) if (!row(c)) miss.push(`no row ${c}`);
  const stepThrough = (cls, key, v) => { const s = ((row(cls) || {}).steps || []).find((x) => (key === 'walls' ? x.walls === v : (x.depth_cm_max === null || v <= x.depth_cm_max))); return s ? s.revolver_through : undefined; };
  for (const k of CASES) {
    let t;
    if (k.cls === 'packed') t = stepThrough('packed', 'depth', k.thickness);
    else if (k.cls === 'partition') t = stepThrough('partition', 'walls', k.thickness);
    else t = row(k.cls) ? row(k.cls).revolver_through : undefined;
    if (t === undefined || Math.abs(Number(t) - k.through) > 1e-9) miss.push(`${k.id}: cover.json ${t} against the table's ${k.through}`);
  }
  for (const c of ['masonry', 'heavy_metal']) if (row(c) && row(c).hard !== true) miss.push(`${c} not hard`);
  const zone = (z) => (d.car_zones || []).find((x) => x.zone === z);
  for (const [z, cls] of [['engine_end_and_wheels', 'heavy_metal'], ['body', 'car_body'], ['tyre', 'heavy_metal'], ['windscreen', 'windscreen']]) if (!zone(z) || zone(z).class !== cls) miss.push(`car zone ${z} not ${cls}`);
  return { pass: miss.length === 0, miss };
}

// A shot line (CS-37 Test S "every shot's log line holds the class, angle, layers, through or stopped and harm left").
export function lineGood(l) {
  // layers may be empty only for a line that met no cover (class 'none', the gap under a car); a stopped shot carries null harm.
  return !!(l && typeof l.class === 'string' && Number.isFinite(l.angle_deg) && Array.isArray(l.layers) && (l.layers.length >= 1 || l.class === 'none') && typeof l.through === 'boolean'
    && (l.through ? (l.harm_left === null || Number.isFinite(l.harm_left)) : (l.harm_left === null && (l.harm_drop === null || l.harm_drop === undefined))));
}

// O2: 90 degrees, every case: the share within 5 points of the table (2,000 shots), 0 through the hard cases, every
// shot that gets through losing the table's harm levels, every line naming the case's class, a thickness in its band;
// cover.json agreeing with the table; the same seed giving the same 200 lines twice.
export function judgeNinety(r) {
  const lines = [], fails = [];
  const table = coverTableAgrees();
  if (!table.pass) fails.push(`cover.json and COVER-PENETRATION section 5 disagree: ${table.miss.join('; ')}`);
  const cover = readJson('data/cover.json');
  const row = (c) => (cover.rows || []).find((x) => x.class === c) || {};
  for (const k of CASES) {
    const a = (r.answers || {})[`rev90:${k.id}`];
    const log = logOf(a);
    if (!log) { fails.push(`${k.id}: no shot lines${a && a.error ? ' (' + a.error + ')' : ''}`); continue; }
    const want = k.through > 0 && k.through < 1 ? SHARE_SHOTS : k.through === 0 ? SHARE_SHOTS : ZERO_SHOTS;
    const n = log.length, th = throughOf(log), share = n ? th / n : null;
    const badLines = log.filter((l) => !lineGood(l) || l.class !== k.cls || Math.abs(l.angle_deg - 90) > 1e-6 || (k.car ? l.zone !== k.car : false)).length;
    const drops = [...new Set(log.filter((l) => l.through).map((l) => l.harm_drop))];
    const band = row(k.cls);
    const thick = [...new Set(log.map((l) => l.thickness))];
    const bandOk = k.car || band.band_unit === 'none' || band.band_unit === undefined ? true
      : (k.thickness !== undefined ? thick.length === 1 && thick[0] === k.thickness
        : thick.every((t) => Number.isFinite(t) && (band.band_min === null || t >= band.band_min) && (band.band_max === null || t <= band.band_max)));
    let ok = n === want && badLines === 0 && bandOk;
    if (k.through === 0) ok = ok && th === 0;
    else if (k.through === 1) ok = ok && th === n;
    else ok = ok && Math.abs(share - k.through) <= WITHIN;
    if (k.drop) ok = ok && drops.every((x) => k.drop.includes(x));
    lines.push(`${k.id}: ${th} of ${n} through (${r4(share)}; table ${k.through}); harm lost ${JSON.stringify(drops)} (table ${JSON.stringify(k.drop)}); thickness ${JSON.stringify(thick.slice(0, 3))}; bad lines ${badLines}`);
    if (!ok) fails.push(k.id);
  }
  const A = logOf((r.answers || {})['again:a']), B = logOf((r.answers || {})['again:b']);
  const same = !!(A && B && A.length === AGAIN_SHOTS && JSON.stringify(A) === JSON.stringify(B));
  lines.push(`the same seed twice, 200 car-door shots: ${same ? 'the same lines' : 'different or missing lines'}`);
  if (!same) fails.push('again');
  return { pass: clean(r) && fails.length === 0, fails, lines };
}

// O3: the angle rule, birdshot and the gap under the car.
export function judgeAngles(r) {
  const lines = [], fails = [];
  const ans = r.answers || {};
  const L90 = logOf(ans['rev90:car_door']), L20 = logOf(ans['rev20:car_door']);
  if (!L90 || !L20) fails.push('no car-door lines at 90 or 20 degrees');
  else {
    const s90 = throughOf(L90) / L90.length, s20 = throughOf(L20) / L20.length;
    const drops20 = [...new Set(L20.filter((l) => l.through).map((l) => l.harm_drop))];
    const ok = L20.length === SHARE_SHOTS && L20.every((l) => lineGood(l) && Math.abs(l.angle_deg - SHALLOW.angle) < 1e-6) && Math.abs(s20 - SHALLOW.times * 0.75) <= WITHIN && Math.abs(s20 - SHALLOW.times * s90) <= WITHIN && drops20.every((x) => x === 0 + SHALLOW.extra);
    lines.push(`car door at 20 degrees: ${r4(s20)} through (half the table's 0.75 is 0.375; measured at 90 degrees ${r4(s90)}); harm lost ${JSON.stringify(drops20)} (1)`);
    if (!ok) fails.push('20 degrees');
  }
  for (const k of CASES) {
    const L = logOf(ans[`rev5:${k.id}`]);
    const ok = !!(L && L.length === ZERO_SHOTS && throughOf(L) === 0 && L.every((l) => lineGood(l) && l.glanced === true && Math.abs(l.angle_deg - GLANCE.angle) < 1e-6));
    if (!ok) fails.push(`5 degrees ${k.id}`);
  }
  lines.push(`at 5 degrees: ${CASES.length - fails.filter((f) => f.startsWith('5 degrees')).length} of ${CASES.length} cases with 0 of 200 through`);
  const near = logOf(ans['bird:near']), far = logOf(ans['bird:far']);
  const birdOk = !!(near && far && near.length === BIRD.runs && far.length === BIRD.runs && throughOf(near) === BIRD.runs && throughOf(far) === 0
    && [...near, ...far].every((l) => lineGood(l) && l.class === 'board' && l.thickness === BIRD.board_cm));
  lines.push(`birdshot, 2 cm board: ${near ? throughOf(near) : '-'} of 10 through at 2 m, ${far ? throughOf(far) : '-'} of 10 at 6 m`);
  if (!birdOk) fails.push('birdshot');
  const under = logOf(ans.under);
  const underOk = !!(under && under.length === UNDER.runs && under.every((l) => l && LEGS.test(String(l.hit))));
  lines.push(`under the car: ${under ? under.filter((l) => l && LEGS.test(String(l.hit))).length : '-'} of 10 hit the legs behind`);
  if (!underOk) fails.push('under the car');
  return { pass: clean(r) && fails.length === 0, fails, lines };
}

// O4 (S): every shot line whole (the cover session's lines, and those of the armed-men fights), and no class number
// in code: the cover rule reads data/cover.json, and no source file under src/ holds a class's figure beside the
// class's name.
export function judgeLogAndCode(coverRec, fightRec) {
  const lines = [], fails = [];
  let n = 0, bad = 0;
  for (const a of Object.values((coverRec && coverRec.answers) || {})) for (const l of logOf(a) || []) { n++; if (!lineGood(l)) bad++; }
  lines.push(`cover session: ${n} shot lines, ${bad} missing class, angle, layers, through or harm left`);
  if (!n || bad) fails.push('cover lines');
  const fights = (((fightRec && fightRec.answers) || {}).fights || {}).fights || [];
  let fn = 0, fb = 0;
  for (const f of fights) for (const s of f.shots || []) for (const c of s.cover || []) { fn++; if (!lineGood(c)) fb++; }
  lines.push(`armed-men fights: ${fn} cover lines on shots, ${fb} not whole`);
  if (fb) fails.push('fight lines');
  const scan = codeScan();
  lines.push(...scan.lines);
  if (!scan.pass) fails.push('code');
  return { pass: fails.length === 0, fails, lines };
}
export function codeScan() {
  const files = [];
  const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); const s = statSync(p); if (s.isDirectory()) walk(p); else if (/\.(m?js|ts)$/.test(n)) files.push(p); } };
  walk(join(REPO, 'src'));
  // The rule reads the table: a file other than the data bundle (src/game/spine_files.js bundles every data file) reads
  // a row's revolver_through field.
  const reads = files.filter((p) => !/spine_files\.js$/.test(p) && /revolver_through/.test(readFileSync(p, 'utf8')));
  const cover = readJson('data/cover.json');
  const figures = new Set();
  for (const r of cover.rows || []) for (const k of ['revolver_through']) if (Number.isFinite(r[k]) && r[k] > 0 && r[k] < 1) figures.add(r[k]);
  const hits = [];
  for (const p of files) {
    const text = readFileSync(p, 'utf8').split('\n');
    text.forEach((line, i) => {
      if (!CLASSES.some((c) => new RegExp(`['"\`]${c}['"\`]|\\b${c}\\s*:`).test(line))) return;
      if (!/through|penetrat|pass/i.test(line)) return; // a class's figure means a cover figure only on a line about shots getting through
      for (const f of figures) if (new RegExp(`(^|[^0-9.])0?${String(f).replace(/^0/, '').replace('.', '\\.')}(?![0-9])`).test(line)) hits.push(`${p.slice(REPO.length + 1)}:${i + 1}`);
    });
  }
  return { pass: reads.length > 0 && hits.length === 0, lines: [`src/ files reading data/cover.json: ${reads.length ? reads.map((p) => p.slice(REPO.length + 1)).join(', ') : 'none'}`, `a class's figure beside its name in src/: ${hits.length ? hits.slice(0, 6).join(', ') : 'none'}`] };
}

// ---------- O5: every listed prop a cover kind (static, data) ----------
export function judgeProps() {
  const lines = [], fails = [];
  const map = readJson('data/map.json'), cover = readJson('data/cover.json');
  const kinds = ((map.props || {}).kinds) || [];
  const items = ((map.props || {}).items) || [];
  const pk = cover.prop_kinds;
  const row = (c) => (cover.rows || []).find((x) => x.class === c);
  if (!pk || typeof pk !== 'object') fails.push('data/cover.json has no prop_kinds');
  else {
    const keys = Object.keys(pk).sort(), want = [...kinds].sort();
    if (JSON.stringify(keys) !== JSON.stringify(want)) fails.push(`prop_kinds keyed ${JSON.stringify(keys)}, map.json's kinds ${JSON.stringify(want)}`);
    for (const k of kinds) {
      const e = pk[k];
      if (!e) continue;
      if (k === 'litter') { if (e.class !== 'none') fails.push(`litter is class ${e.class}, not none`); continue; }
      const rw = row(e.class);
      if (!rw) { fails.push(`${k}: class ${e.class} is none of cover.json's eleven rows`); continue; }
      if (rw.band_unit && rw.band_unit !== 'none') {
        const t = e.thickness;
        const ok = e.band_unit === rw.band_unit && Number.isFinite(t) && (rw.band_min === null || t >= rw.band_min) && (rw.band_max === null || t <= rw.band_max);
        if (!ok) fails.push(`${k}: ${e.class} needs band_unit ${rw.band_unit} and a thickness in ${rw.band_min} to ${rw.band_max} (has ${e.band_unit}, ${t})`);
      }
    }
    lines.push(`prop_kinds: ${JSON.stringify(pk).slice(0, 400)}`);
  }
  const bare = items.filter((it) => !(it.cover === 'none' || it.no_cover === true) && !(pk && pk[it.kind] && (pk[it.kind].class === 'none' || row(pk[it.kind].class))));
  lines.push(`map.json props: ${items.length} items, ${bare.length} with no cover class and not marked no cover`);
  if (!items.length || bare.length) fails.push('props without a class');
  const dec = existsSync(join(REPO, 'build', 'DECISIONS.md')) ? readFileSync(join(REPO, 'build', 'DECISIONS.md'), 'utf8').split('\n') : [];
  const logged = dec.filter((l) => /\bB8b\b/.test(l) && /prop_kinds/.test(l));
  lines.push(`build/DECISIONS.md lines for B8b naming prop_kinds: ${logged.length}`);
  if (!logged.length) fails.push('prop_kinds not logged in DECISIONS.md');
  return { pass: fails.length === 0, fails, lines };
}

// ---------- O6: the cover sounds ----------
export function soundRowsOk() {
  const d = readJson('data/sounds.json');
  const ids = new Set((d.sound_list || []).map((s) => s.id));
  const cover = readJson('data/cover.json');
  const named = new Set();
  for (const r of cover.rows || []) { if (r.impact_sound) named.add(r.impact_sound); if (r.through_sound) named.add(r.through_sound); }
  for (const z of cover.car_zones || []) if (z.impact_sound) named.add(z.impact_sound);
  const missingRows = SOUND_NAMES.filter((n) => !ids.has(n));
  const notNamed = SOUND_NAMES.filter((n) => !named.has(n));
  return { missingRows, notNamed };
}
export function judgeSounds(keyRuns) {
  const lines = [], fails = [];
  const { missingRows, notNamed } = soundRowsOk();
  if (missingRows.length) fails.push(`data/sounds.json lacks ${missingRows.length} rows: ${missingRows.join(', ')}`);
  if (notNamed.length) fails.push(`data/cover.json no longer names ${notNamed.join(', ')}`);
  for (const r of keyRuns) {
    const heard = Object.keys(r.seen.levels);
    const unheard = SOUND_NAMES.filter((n) => !heard.includes(n));
    lines.push(`seed ${r.seed}: heard ${SOUND_NAMES.length - unheard.length} of ${SOUND_NAMES.length} cover sounds${unheard.length ? '; not heard ' + unheard.join(', ') : ''}; other names heard ${heard.filter((h) => !SOUND_NAMES.includes(h)).slice(0, 8).join(', ') || 'none'}`);
    if (!clean(r) || unheard.length) fails.push(`seed ${r.seed}`);
  }
  if (!keyRuns.length) fails.push('no run of the cover drill');
  return { pass: fails.length === 0, fails, lines };
}

// ---------- O7: the armed man's choice (CS-36) ----------
export function armedCalls() {
  return [
    { key: 'lone', args: { scene: 'armed_lone', nerve: ARMED.nerve, runs: ARMED.runs } },
    { key: 'keepdown', args: { scene: 'armed_keepdown', nerve: ARMED.low, runs: ARMED.runs } },
    { key: 'fights', args: { scene: 'armed_fights', runs: FIGHTS } },
    { key: 'downed', args: { scene: 'downed', runs: DOWNED.runs } },
    { key: 'loose', args: { scene: 'loose_gun', runs: LOOSE.runs } },
    { key: 'frank_take', args: { scene: 'loose_gun_frank', runs: 1 } },
  ];
}
const overlap = (a, b) => a.some(([x0, x1]) => b.some(([y0, y1]) => x0 < y1 && y0 < x1));
const span = (iv) => iv.reduce((t, [a, b]) => t + Math.max(0, b - a), 0);
export function bandOf(will) { return will >= BANDS.press ? 'press' : will >= BANDS.hold ? 'hold' : will >= BANDS.keep_down ? 'keep_down' : 'run'; }
export function judgeArmed(r) {
  const lines = [], fails = [];
  const ans = r.answers || {};
  const lone = (ans.lone || {}).runs;
  if (!Array.isArray(lone) || lone.length !== ARMED.runs) fails.push('no 10 runs of the lone armed man at nerve 0.5');
  else {
    let good = 0;
    for (const x of lone) {
      const shots = (x.shots || []).map((s) => s.t_s).sort((a, b) => a - b);
      const before = Number.isFinite(x.cover_reached_s) && (shots.length < 2 || x.cover_reached_s < shots[1]);
      if (before && x.cover_within_m <= ARMED.coverWithin && x.under_fire === false) good++;
    }
    lines.push(`lone man, nerve 0.5, not under fire, cover within 6 m: in cover before his second shot in ${good} of ${lone.length} (9 needed); cover at ${JSON.stringify(lone.map((x) => r3(x.cover_within_m)))} m`);
    if (good < ARMED.need) fails.push('lone');
  }
  const kd = (ans.keepdown || {}).runs;
  if (!Array.isArray(kd) || kd.length !== ARMED.runs) fails.push('no 10 runs of the man at nerve 0.2');
  else {
    const shownWhilePointed = kd.filter((x) => !Array.isArray(x.shown) || !Array.isArray(x.pointed) || overlap(x.shown, x.pointed)).length;
    const pointedS = kd.map((x) => r3(span(x.pointed || [])));
    lines.push(`nerve 0.2: shown while a gun was pointed at his cover in ${shownWhilePointed} of ${kd.length}; pointed for ${JSON.stringify(pointedS)} s`);
    if (shownWhilePointed || kd.some((x) => span(x.pointed || []) < 5)) fails.push('keep down');
  }
  // 200 fights: raise before every aimed shot; bands by will; tells by band; the half-second choice; nobody in the open shooting
  const aim = tuneValue('gun.aim_time_s'), snapTimes = tuneValue('gunfight.snap_shot_sway_times');
  const tells = {}; for (const b of ['press', 'hold', 'keep_down', 'run']) tells[b] = tuneValue(`gunfight.tells.${b}`);
  const fights = (ans.fights || {}).fights;
  if (!(Number.isFinite(aim) && aim > 0)) fails.push(`tune gun.aim_time_s is ${JSON.stringify(aim)}: the aim-settle time is owed (a design value) before any raise can be judged`);
  if (!Array.isArray(fights) || fights.length !== FIGHTS) fails.push(`not ${FIGHTS} lab fights`);
  else {
    let shots = 0, early = 0, snaps = 0, snapBad = 0, open = 0, choices = 0, bandBad = 0, tellBad = 0, quick = 0;
    for (const f of fights) {
      for (const s of f.shots || []) {
        shots++;
        if (!Number.isFinite(s.raise_s)) early++;
        if (s.snap === true) { snaps++; if (!(Number.isFinite(s.sway_times) && s.sway_times >= snapTimes - 1e-9)) snapBad++; }
        else if (!(Number.isFinite(s.raise_s) && Number.isFinite(aim) && s.raise_s >= aim - STEP_S)) early++;
        if (s.in_cover !== true && s.band !== 'press') open++;
      }
      const byMan = {};
      for (const c of f.choices || []) {
        choices++;
        const want = bandOf(c.will);
        const b = c.band === 'yield' ? 'run' : c.band;
        if (b !== want) bandBad++;
        if (c.band !== 'yield' && JSON.stringify(c.tells) !== JSON.stringify(tells[want])) tellBad++;
        (byMan[c.man] = byMan[c.man] || []).push(c.t_s);
      }
      for (const ts of Object.values(byMan)) { ts.sort((a, b) => a - b); for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] < CHOICE_EVERY_S - STEP_S) quick++; }
    }
    lines.push(`${FIGHTS} fights: ${shots} shots, ${early} aimed shots raised under the aim-settle time (${aim} s), ${snaps} snap shots (${snapBad} not at ${snapTimes} times the sway), ${open} fired from the open below press; ${choices} choices, ${bandBad} in a band their will does not give, ${tellBad} with tells not their band's, ${quick} made under half a second after the last`);
    if (!shots || early || snapBad || open || !choices || bandBad || tellBad || quick) fails.push('fights');
  }
  return { pass: clean(r) && fails.length === 0, fails, lines };
}

// ---------- O8: pinned by fear (CS-39) ----------
export function pinnedCalls() {
  return [
    { key: 'pinned', args: { scene: 'pinned', nerve: PINNED.nerve, misses: PINNED.misses, within_s: PINNED.within_s, runs: PINNED.runs } },
    { key: 'quiet', args: { scene: 'pinned_quiet', nerve: PINNED.nerve, quiet_s: PINNED.quiet_s, runs: PINNED.runs } },
    { key: 'flinch', args: { scene: 'flinch', runs: 1 } },
  ];
}
export function judgePinned(r, holdRec) {
  const lines = [], fails = [];
  const ans = r.answers || {};
  const P = (ans.pinned || {}).runs;
  if (!Array.isArray(P) || P.length !== PINNED.runs) fails.push('no 10 pinned runs');
  else {
    let good = 0; const gaps = [];
    for (const x of P) {
      const m = (x.misses || []).filter((y) => y.dist_m <= 1).map((y) => y.t_s).sort((a, b) => a - b);
      const last = m[m.length - 1];
      const firstShow = Math.min(...(x.shown || []).filter(([a]) => a > last).map(([a]) => a), Infinity);
      const fearLast = (x.fear || []).filter((f) => Math.abs(f.add - FEAR.close) < 1e-9).length;
      const until = Math.max(...(x.fear || []).map((f) => f.until_s), -Infinity);
      gaps.push(r3(firstShow - last));
      const ok = m.length === PINNED.misses && m[m.length - 1] - m[0] <= PINNED.within_s + STEP_S && !(x.shown || []).some(([a, b]) => a < last + PINNED.down_s - STEP_S && b > last)
        && fearLast === PINNED.misses && Math.abs(until - last - Math.min(FEAR.cap_s, FEAR.base_s + FEAR.per_s * (PINNED.misses - 1))) <= STEP_S + 1e-9;
      if (ok) good++;
    }
    lines.push(`three near misses within 1 m in 2 s, nerve 0.5: down at least 4.8 s after the last, with the fear logged 0.25 each and lasting 4.8 s, in ${good} of ${P.length}; first shown after the last at ${JSON.stringify(gaps)} s`);
    if (good !== P.length) fails.push('pinned');
  }
  const Q = (ans.quiet || {}).runs;
  if (!Array.isArray(Q) || Q.length !== PINNED.runs) fails.push('no 10 quiet runs');
  else {
    const ok = Q.filter((x) => Number.isFinite(x.target_shows_s) && Number.isFinite(x.man_fires_s) && (x.last_miss_s === null || x.target_shows_s - x.last_miss_s >= PINNED.quiet_s - STEP_S) && x.man_fires_s >= x.target_shows_s && x.man_fires_s - x.target_shows_s <= PINNED.shows_within_s + STEP_S).length;
    lines.push(`no near miss for 4 s: shows to fire within 1.5 s of the target showing in ${ok} of ${Q.length}; ${JSON.stringify(Q.map((x) => r3(x.man_fires_s - x.target_shows_s)))} s`);
    if (ok !== Q.length) fails.push('quiet');
  }
  const F = ans.flinch || {};
  const sway = Array.isArray(F.sway) ? F.sway : [];
  const nm = F.near_miss_s;
  const before = sway.filter((s) => s.t_s < nm - STEP_S / 2);
  const base = before.length ? before[before.length - 1].times : null;
  const during = sway.filter((s) => s.t_s >= nm + STEP_S / 2 && s.t_s <= nm + FLINCH.s - STEP_S);
  const after = sway.filter((s) => s.t_s >= nm + FLINCH.s + STEP_S && s.t_s <= nm + FLINCH.s + 1);
  const flinchOk = Number.isFinite(nm) && Number.isFinite(base) && during.length >= (FLINCH.s * STEPS_PER_SECOND) - 3 && during.every((s) => Math.abs(s.times - base * FLINCH.times) < 1e-6) && after.length > 0 && after.every((s) => Math.abs(s.times - base) < 1e-6);
  lines.push(`flinch: sway ${base} before, ${during.length ? r3(during[0].times) : '-'} for ${during.length} steps after the near miss, ${after.length ? r3(after[0].times) : '-'} after 1 s`);
  if (!flinchOk) fails.push('flinch');
  // the warning shot is run in the hold-up drill (CS-39 follow-up Test B "range lab, the hold-up drill")
  const HA = (holdRec && holdRec.answers) || {};
  const W = HA.warn || {}, N = HA.nowarn || {};
  const out = (a) => { const e = a.endings || {}; const n = Object.values(e).reduce((t, v) => t + (Number.isFinite(v) ? v : 0), 0); return { n, share: n ? ((e.yield || 0) + (e.run || 0)) / n : null }; };
  const w = out(W), n0 = out(N);
  const warnOk = w.n === WARNING.runs && n0.n === WARNING.runs && w.share > n0.share && W.warning_shots === WARNING.runs && W.fear_lines === WARNING.runs && Array.isArray(W.fear_adds) && W.fear_adds.length === W.fear_lines && W.fear_adds.every((x) => Math.abs(x - FEAR.close) < 1e-9) && N.fear_lines === 0;
  lines.push(`warning shot, nerve 0.5, ${WARNING.runs} runs each: yield or run ${r4(w.share)} after a warning shot he sees, ${r4(n0.share)} without; fear lines ${W.fear_lines} for ${W.warning_shots} warning shots (${N.fear_lines} without)`);
  if (!warnOk) fails.push('warning shot');
  return { pass: clean(r) && clean(holdRec) && fails.length === 0, fails, lines };
}

// ---------- O9: giving up with a gun about (CS-42) ----------
export function holdupCalls() {
  return [
    { key: 'shop', args: { scene: 'holdup', victim: 'shopkeeper', at: 'start', runs: HOLDUP.runs } },
    { key: 'lone', args: { scene: 'threat', gun: 'revolver', shown: true, men: 1, menace: THREAT.menace, runs: THREAT.runs } },
    { key: 'two', args: { scene: 'threat', gun: 'revolver', shown: true, men: 2, menace: THREAT.menace, runs: THREAT.runs } },
    { key: 'warn', args: { scene: 'warning', nerve: WARNING.nerve, warning: true, runs: WARNING.runs } },
    { key: 'nowarn', args: { scene: 'warning', nerve: WARNING.nerve, warning: false, runs: WARNING.runs } },
  ];
}
export function judgeHoldup(r, armedRec) {
  const lines = [], fails = [];
  const ans = r.answers || {};
  const S = ans.shop || {};
  const runs = Array.isArray(S.runs) ? S.runs : [];
  const fired = runs.filter((x) => x.fired === true).length;
  lines.push(`shop hold-ups at the start: the gun fired in ${fired} of ${runs.length} (under 20 needed)`);
  if (runs.length !== HOLDUP.runs || fired >= HOLDUP.runs * HOLDUP.firedUnder || runs.some((x) => typeof x.fired !== 'boolean')) fails.push('shop');
  for (const [k, want] of [['lone', THREAT.lone], ['two', THREAT.two]]) {
    const R = (ans[k] || {}).runs;
    const n = Array.isArray(R) ? R.length : 0, folded = n ? R.filter((x) => x.folded === true).length : 0;
    lines.push(`a revolver shown at menace 0.3, ${k === 'lone' ? 'a lone man' : 'two together'}: folded ${folded} of ${n} (${n ? r4(folded / n) : '-'}; the simulator ${want})`);
    if (n !== THREAT.runs || Math.abs(folded / n - want) > WITHIN) fails.push(k);
  }
  const A = (armedRec && armedRec.answers) || {};
  const D = (A.downed || {}).runs;
  const dShots = Array.isArray(D) ? D.flatMap((x) => x.shots || []) : [];
  const dBad = dShots.filter((s) => s.from_ground === true && s.band !== 'press').length;
  lines.push(`downed men: ${dShots.filter((s) => s.from_ground === true).length} shots from the ground, ${dBad} below press; downed below press at some time in ${Array.isArray(D) ? D.filter((x) => (x.bands || []).some((b) => b !== 'press')).length : '-'} of ${Array.isArray(D) ? D.length : '-'}`);
  const snapT = tuneValue('gunfight.snap_shot_sway_times');
  const ground = dShots.filter((s) => s.from_ground === true);
  const notSnap = ground.filter((s) => !(s.snap === true && Number.isFinite(s.sway_times) && s.sway_times >= snapT - 1e-9)).length;
  lines.push(`downed men's ground shots not snap shots at ${snapT} times the sway: ${notSnap}`);
  if (!Array.isArray(D) || D.length !== DOWNED.runs || dBad || notSnap || !ground.some((s) => s.band === 'press') || !D.some((x) => (x.bands || []).some((b) => b !== 'press'))) fails.push('downed');
  const L = (A.loose || {}).runs;
  const lOk = Array.isArray(L) && L.length === LOOSE.runs && L.every((x) => x.both_hold_or_above === true && x.taker && x.taker === x.nearer);
  lines.push(`a dropped gun between two men at hold or above: taken by the nearer in ${Array.isArray(L) ? L.filter((x) => x.taker && x.taker === x.nearer).length : '-'} of ${LOOSE.runs}`);
  if (!lOk) fails.push('loose gun');
  const FT = A.frank_take || {};
  lines.push(`a dropped gun in Frank's reach: taken by Frank's lab bot ${FT.took === true ? 'yes' : 'no'}`);
  if (FT.took !== true) fails.push('Frank takes a dropped gun');
  return { pass: clean(r) && (!armedRec || clean(armedRec)) && fails.length === 0, fails, lines };
}

// ---------- O10: grime and wet rows at each drill start (as B6's O7) ----------
export function judgeScene(r) {
  const s = r.startScene || {}, lines = [];
  const lk = s.look || {}, sf = lk.surfaces;
  const grimeOk = !!(sf && sf.pieces > 0 && Array.isArray(sf.without_grime) && Array.isArray(sf.without_macro_row) && sf.without_grime.length === 0 && sf.without_macro_row.length === 0);
  lines.push(sf ? `look surfaces: ${sf.pieces} pieces, ${(sf.without_grime || []).length} without grime, ${(sf.without_macro_row || []).length} without a macro row` : `look({ surfaces: true }) gave no surfaces list${lk.error ? ': ' + lk.error : ''}`);
  const wet = s.wet || {};
  let wetOk = false;
  if (wet.missing || !Array.isArray(wet.materials)) lines.push('no LEDGER.wet() materials list (C6\'s read)');
  else {
    const byId = new Map(wet.materials.map((m) => [m.uuid, m]));
    const bad = [];
    for (const d of s.drawn || []) {
      const m = byId.get(d.uuid);
      if (!m) { bad.push(`${d.name}: not listed`); continue; }
      const w = m.wetRow;
      const ok = Array.isArray(w) && w.length === 4 && w.every(Number.isFinite) && w[0] >= 0 && w[0] <= 1 && w[1] > 0 && w[1] <= 1 && w[2] >= 0 && w[2] <= 1 && w[3] >= 0 && w[3] <= 1;
      if (!ok) bad.push(`${d.name}: wet row ${JSON.stringify(w)}`);
      if (ok && m.kind === 'glass' && JSON.stringify(w) !== '[0,1,0,0]') bad.push(`${d.name}: glass row ${JSON.stringify(w)}`);
    }
    wetOk = (s.drawn || []).length > 0 && bad.length === 0;
    lines.push(`wet rows: ${(s.drawn || []).length} lit materials drawn, ${bad.length} without a good row${bad.length ? ': ' + bad.slice(0, 6).join('; ') : ''}`);
  }
  return { pass: !!(clean(r) && grimeOk && wetOk), lines };
}

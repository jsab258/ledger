// B8's shared oracle plumbing (STAGE-1-PROMPT heading 5 B8 "The player's gun"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier session opening B8 ahead of the build (production/lane/openings/B8, 16 December 2026).
// Read-only to the builder from "B8 tests red" on.
//
// The game is opened as A1 to B6's oracles open it (A1's openGame: the harness's reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-range/<drill>.mjs, COVERAGE-1.csv's driver column)
// bring the game from the title into a drill of the Gun range by keys and play it whole; the oracle watches every
// door call and reads the screen and the mix itself. From a drill's start the oracle can also press the gun's
// controls itself, on fixed logic steps, by the verb book's bindings (data/verbs.json rows shoot and reload), so two
// runs on one seed get the very same input. The rule's own answers (the steady-aim bot's shots, the shot's band, the
// lab listeners, the shot's line) are read through the reads README "What the builder owes these oracles" names, and
// each is checked against what the oracle can see, hear or count itself.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO, openGame };
export const LOGS = process.env.B8_LOG_DIR || join(tmpdir(), 'ledger-oracles-B8');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-range');

// 6.11.1: the Labs menu's five labs; 6.11.6 and COVERAGE-1.csv: B8 builds the range's first four drills
// (LAB-RANGE-TARGETS, -MOVING, -REVOLVER-SAWNOFF, -HEARD-AFAR); cover, armed men and the hold-up are B8b's, the
// pinned man, counting shots and the hunted man B8c's.
export const LAB_NAME = 'Gun range';
export const DRILLS = [
  { file: 'targets', name: 'Targets', id: 'LAB-RANGE-TARGETS' },
  { file: 'moving', name: 'Moving targets', id: 'LAB-RANGE-MOVING' },
  { file: 'revolver-sawnoff', name: 'Revolver and sawn-off', id: 'LAB-RANGE-REVOLVER-SAWNOFF' },
  { file: 'heard-afar', name: 'Heard from afar', id: 'LAB-RANGE-HEARD-AFAR' },
];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1)
export const STEP_S = 1 / STEPS_PER_SECOND;
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes

// ---------- the standards, each from its source line (README names them) ----------
// B8 Finish: "2,000 aimed shots a case within 5 points of the simulator, or within 6.11.1's stated allowance where
// the simulator's bot had none (revolver: arm at 3 m 64.1%, legs at 8 m 47.2%, body at 8 m 76.5%; sawn-off: body at
// 3 m hit 100.0%, kills 49.5%)"; SIM/results.json guns (n 2000, seed 1990, revision 1).
export const RUNS = 2000;
export const CASES = [
  { id: 'revolver|3|arms', gun: 'revolver', range_m: 3, aimed: 'arms', figures: [{ what: 'hit_arms', share: 0.641 }] },
  { id: 'revolver|8|legs', gun: 'revolver', range_m: 8, aimed: 'legs', figures: [{ what: 'hit_legs', share: 0.472 }] },
  { id: 'revolver|8|torso', gun: 'revolver', range_m: 8, aimed: 'torso', figures: [{ what: 'hit_torso', share: 0.765 }] },
  { id: 'sawn_off|3|torso', gun: 'sawn_off', range_m: 3, aimed: 'torso', figures: [{ what: 'hit_torso', share: 1.0 }, { what: 'dead', share: 0.495 }] },
];
export const ABOVE = 0.05;  // "within 5 points" (B8 Finish; 6.11.6 Test B)
export const BELOW = 0.10;  // 6.11.1: "the lab's shares will run below results.json's by design; that gap is logged as the bot's ... up to 10 points"
export const AGAIN_RUNS = 200; // the same seed twice: the same shots (6.11.1 "Reset gives the same start every time"; CS-23 "never a hidden roll")
export const CONTROL_RUNS = 500; // 6.11.1 "one control run with reaction 0 and aim error 0 is logged beside them": logged, not a criterion
export const REACTION = { events: 1000, meanLo: 0.2, meanHi: 0.3, min: 0.15 }; // 6.11.1 Test S
export const ZONES = ['arms', 'legs', 'torso', 'head', 'neck'];

// CS-46 and the verb book: six shots counted by the player, then the click (gun.revolver_rounds 6, his ruling of 24
// Nov); reloading round by round (data/verbs.json reload "each press a round; stoppable"); CS-02 "every action
// answers within 0.1 s", so a shot or the click is heard within 6 logic steps of its press.
export const ROUNDS = 6;
export const ANSWER_STEPS = 6;
// The oracle's own presses (logic steps from the drill's start): draw, then aim held, then seven pulls 0.67 s apart
// (slower than gun.rate_of_fire_per_s 2.0, so no pull falls before the barrel returns, gun.aim_return_s 0.1), let go;
// one reload press, not aiming; 3 s later (a round's share of gun.reload_s 2.7 s is about 0.45 s; the per-round
// time is unread, so the wait is generous) aim again and two pulls: the round just loaded, then the click. The draw is given
// 2.5 s (gun.draw_s 1.5 plus a second), the aim 0.83 s (gun.aim_time_s 0.4 is owed; CS-46's snap shot is a worse
// shot, never a refused one).
export const GUN = {
  draw: 10, aimDown: 160, pulls: [210, 250, 290, 330, 370, 410, 450], aimUp: 500,
  reload: 540, aimDown2: 720, pulls2: [770, 830], aimUp2: 890, end: 960,
};
// The bindings (data/verbs.json shoot: "Q draws; right mouse held aims; let go, shown; left mouse fires only while
// aiming ...; R reloads"; pad "LT draws; LT held aims; ... RT fires only while aiming ...; not aiming, RT reloads").
// The oracle reads the rows at run time and stops if they moved.
export const KEYS = {
  draw: { device: 'keyboard', control: 'KeyQ' },
  aim: { device: 'mouse', control: 'MouseRight' },
  fire: { device: 'mouse', control: 'MouseLeft' },
  reload: { device: 'keyboard', control: 'KeyR' },
};
export const PAD = {
  draw: null, // on the pad the draw is LT's press itself; held it aims
  aim: { device: 'pad', control: 'PadLT' },
  fire: { device: 'pad', control: 'PadRT' },
  reload: { device: 'pad', control: 'PadRT' },
};
export function bindingsStillSo() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'verbs.json'), 'utf8'));
  const row = (id) => (d.verbs || []).find((v) => v.id === id) || {};
  const sk = (row('shoot').keys || '').toLowerCase(), sp = (row('shoot').pad || '').toLowerCase();
  const rk = (row('reload').keys || '').toLowerCase(), rp = (row('reload').pad || '').toLowerCase();
  const ok = sk.startsWith('q draws') && sk.includes('right mouse held aims') && sk.includes('left mouse fires only while aiming') && sk.includes('r reloads')
    && sp.startsWith('lt draws') && sp.includes('lt held aims') && sp.includes('rt fires only while aiming') && sp.includes('not aiming, rt reloads')
    && rk.trim() === 'r' && rp.includes('rt pressed, not aiming');
  return { ok, shootKeys: sk.slice(0, 140), shootPad: sp.slice(0, 160), reloadKeys: rk, reloadPad: rp.slice(0, 60) };
}
// data/verbs.json's stage rows (B8 Finish "the range lab offers shoot and reload from stage 1, and the town keeps them
// at stage 3"; 6.11.6 "data/verbs.json gives shoot and reload stage 3 with lab_stage 1").
export function stageRows() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'verbs.json'), 'utf8'));
  const row = (id) => (d.verbs || []).find((v) => v.id === id) || {};
  return ['shoot', 'reload'].map((id) => ({ id, stage: row(id).stage, lab_stage: row(id).lab_stage }));
}

// CS-45 and GUNFIGHT-RULES-2026-12.md 4.2: the bands' edges (path metres), for a shot fired outdoors in ordinary town
// noise by day; night twice, rain 0.6, drizzle 0.8, busy places and hours 0.7; indoors through the openings, a wall
// or shut door 0.15, an open door 0.5. Taken from the source text, not from data/tune.json, so a row moved in data
// shows here.
export const BAND_EDGES = { revolver: [60, 180, 400], sawn_off: [85, 250, 560] }; // sawn-off "1.4 times" (4.2's table)
export const BAND_FACTORS = { night: 2, rain: 0.6, drizzle: 0.8, busy: 0.7, wall: 0.15, open_door: 0.5 };
// "By day" and "by night" (CS-45 names no hours): noon, and 02:00 inside the dead of night (tune.json
// noise.dead_of_night_until_hour 5), where data/tune.json's noise.night_factor (2) is the only hour factor.
export const BAND_HOURS = { day: 12, night: 2 };
export const BAND_NAMES = ['near', 'middle', 'far', 'none'];
// 6.11.6 "each shows his band's reading (flees or takes cover, looks the rough way, or nothing) and, with sound shown
// on, its words"; GUNFIGHT-RULES 4.3 Standard: "a gunshot, close", "a bang, that way" or "a bang, far off".
export const BAND_READING = { near: ['flees', 'takes cover'], middle: ['looks'], far: ['nothing'], none: ['nothing'] };
export const BAND_WORDS = { near: 'a gunshot, close', middle: 'a bang, that way', far: 'a bang, far off' };
export function goldenBandRows() {
  const rows = [];
  for (const gun of Object.keys(BAND_EDGES)) for (const [when, hour] of Object.entries(BAND_HOURS))
    for (const weather of ['dry', 'drizzle', 'rain']) for (const busy of [false, true]) for (const through of ['open', 'wall', 'open_door']) {
      const f = (when === 'night' ? BAND_FACTORS.night : 1) * (weather === 'dry' ? 1 : BAND_FACTORS[weather]) * (busy ? BAND_FACTORS.busy : 1) * (through === 'open' ? 1 : BAND_FACTORS[through]);
      const e = BAND_EDGES[gun].map((x) => x * f);
      // each edge from 10% inside and 10% outside: inside the band below it, outside the band above it
      e.forEach((edge, i) => {
        rows.push({ gun, hour, weather, busy, through, path_m: +(edge * 0.9).toFixed(3), want: BAND_NAMES[i] });
        rows.push({ gun, hour, weather, busy, through, path_m: +(edge * 1.1).toFixed(3), want: BAND_NAMES[i + 1] });
      });
    }
  return rows;
}

// data/sounds.json: every row id, and the rows a shot or the gun's click may be heard under.
export function soundRows() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'sounds.json'), 'utf8'));
  const list = d.sound_list || [];
  const ids = new Set(list.map((s) => s.id));
  const byId = Object.fromEntries(list.map((s) => [s.id, s]));
  // A shot row: a firearm's own (owner names a firearm, or the id names a shot or a gun), the echo included.
  const shotLike = list.filter((s) => /firearm/i.test(s.owner || '') || /shot|gun|revolver|sawn/.test(s.id)).map((s) => s.id);
  return { ids, byId, shotLike };
}
export function tuneRow(key) {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'tune.json'), 'utf8'));
  const r = (d.numbers || []).find((x) => x.key === key);
  return r ? r.value : undefined;
}

export const has = (hay, needle) => norm(hay).includes(norm(needle));
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ');
export const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
export const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const HEAR_WAIT_MS = Number(process.env.B8_HEAR_WAIT_MS || 30);

async function loadDriver(file) {
  const p = join(DRIVERS, `${file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-range/${file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-range/${file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-range/${file}.mjs has no default export` };
  return { mod };
}

// The page's own reads (README "What the builder owes"): { missing } when the read is not there.
export async function gameRead(page, name, arg) {
  return page.evaluate(([n, a]) => {
    const L = window.LEDGER;
    if (!L || typeof L[n] !== 'function') return { missing: true };
    try { return { value: JSON.parse(JSON.stringify(L[n](a))) }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; }
  }, [name, arg === undefined ? null : arg]);
}

// The mix read once: for each name heard, the least heardMs of its entries (a fresh source has the least, so two
// overlapping shots under one name still show the second one starting).
async function mixNow(door) {
  const m = await door.mix();
  const now = new Map();
  for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) now.set(x.name, Math.min(now.get(x.name) ?? Infinity, x.heardMs));
  return now;
}
function onsetsOf(now, last, step, into) {
  for (const [name, ms] of now) { const was = last.get(name); if (was === undefined || ms < was) into.push({ step, name }); }
}

// A watched door, as B1's and B6's: every press logged by device, the driver's ticks capped, and every 10 driver
// steps (and at the end) the oracle reads the screen and the mix itself.
async function watchedDoor(g, seed, route, seen, win) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, sinceRead = 0, last = new Map();
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
    for (const t of s.subtitles || s.captions || []) { const x = String(t.text || t).slice(0, 200); if (!seen.prompts.includes(x)) seen.prompts.push(x); }
    const now = await mixNow(g.door);
    onsetsOf(now, last, ticked, seen.onsets);
    last = now;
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
  const lo = win ? win.lo : 600, hi = win ? win.hi : 1800, replay = win ? win.replay : 600;
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, lo, hi) : undefined, replay });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked };
}
const newSeen = () => ({ panels: [], prompts: [], onsets: [], devices: {} });

// Route R's window inside one drill (B1's, amended 15 Dec 2026 on B-183): from the run by keys of the same drill and
// seed, S the steps its start took and L all its steps; the mark by seed in the first half of the play, the restore a
// quarter of the play later. A play of under 4 steps has no room for a reload: null, and route P is played instead.
export function routeWindow(keysRun) {
  const S = keysRun && Number.isInteger(keysRun.startSteps) ? keysRun.startSteps : null;
  const L = keysRun && Number.isInteger(keysRun.driverSteps) ? keysRun.driverSteps : null;
  if (S == null || L == null || L - S < 4) return null;
  const play = L - S, replay = Math.max(1, Math.floor(play / 4));
  const lo = S + 1, hi = Math.min(S + Math.max(1, Math.floor(play / 2)), L - replay - 1);
  return hi >= lo ? { lo, hi, replay, startSteps: S, steps: L } : null;
}

// Each drill start's drawn scene (Finish "checked over every drill start's drawn scene"; 6.11.1 "Lab grime and
// wet-row measure"), as B6's O7 reads it.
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
// reload mid-drill ('R', win from the keys run). For the heard-from-afar drill the lab listeners are read at the end.
export async function playDrill(dist, seed, drill, route, win = null) {
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill.file);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, win);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.startSteps = w.steps();
    rec.controlAtStart = await g.door.control();
    await w.read();
    if (!route) rec.startScene = await startScene(g.page);
    rec.panelsAtPlay = rec.seen.panels.length;
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    if (drill.file === 'heard-afar') {
      rec.listeners = await gameRead(g.page, 'labListeners');
      // each listener's band by the band rule itself at his inputs (one rule: 6.11.1 "no lab-only rule")
      rec.listenerBands = await g.page.evaluate((L) => {
        const f = window.LEDGER && window.LEDGER.shotBand;
        if (typeof f !== 'function' || !Array.isArray(L)) return null;
        return L.map((x) => { try { const a = f({ gun: x.gun, path_m: x.path_m, hour: x.hour, weather: x.weather, busy: x.busy, through: x.through }); return a && typeof a === 'object' ? a.band : a; } catch (e) { return null; } });
      }, rec.listeners && rec.listeners.value);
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

// The oracle's own gun run (O3, O4, O9): the Targets drill's start by its driver (by keys), then the pause page read,
// then the oracle's presses on fixed steps (by keys and mouse, or by the pad), the mix read after every logic step,
// and at the end the shot line's log.
export async function gunRun(dist, seed, by = 'keys') {
  const rec = { seed, by, driver: false, presses: [], onsets: [], pause: [], seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `gun-${seed}-${by}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0].file);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, null, rec.seen, null);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    // The pause page (6.11.1): Escape opens it, its words read, Escape closes it again.
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 3 });
    rec.pause = ((await g.door.screen()).panels || []).map((p) => panelText(p).slice(0, 4000));
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 3 });
    const B = by === 'pad' ? PAD : KEYS;
    const script = [];
    const add = (at, b, action, what) => { if (b) script.push({ at, ...b, action, what }); };
    add(GUN.draw, B.draw, 'tap', 'draw');
    add(by === 'pad' ? GUN.draw : GUN.aimDown, B.aim, 'down', 'aim');
    GUN.pulls.forEach((at, i) => add(at, B.fire, 'tap', `pull${i + 1}`));
    add(GUN.aimUp, B.aim, 'up', 'aim-off');
    add(GUN.reload, B.reload, 'tap', 'reload');
    add(GUN.aimDown2, B.aim, 'down', 'aim');
    GUN.pulls2.forEach((at, i) => add(at, B.fire, 'tap', `pull${ROUNDS + 2 + i}`));
    add(GUN.aimUp2, B.aim, 'up', 'aim-off');
    const byStep = new Map();
    for (const p of script) { if (!byStep.has(p.at)) byStep.set(p.at, []); byStep.get(p.at).push(p); }
    let last = await mixNow(g.door);
    for (let n = 0; n < GUN.end; n++) {
      for (const p of byStep.get(n) || []) {
        const a = await g.door.press({ device: p.device, control: p.control, action: p.action });
        rec.presses.push({ step: n, what: p.what, device: p.device, control: p.control, action: p.action, ok: !!(a && a.ok !== false), error: a && a.ok === false ? a.error : undefined });
      }
      await g.door.tick({ steps: 1 });
      if (HEAR_WAIT_MS > 0) await sleep(HEAR_WAIT_MS);
      const now = await mixNow(g.door);
      onsetsOf(now, last, n + 1, rec.onsets);
      last = now;
    }
    rec.shotLog = await gameRead(g.page, 'shotLog');
    rec.faults = ((await g.page.evaluate(() => window.__mon.snapshot())).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// O2: the steady-aim bot's shots through LEDGER.labBot (README), in the Targets drill brought up by its driver.
export async function botRuns(dist, seed, { runs = RUNS, control = CONTROL_RUNS, again = true } = {}) {
  const rec = { seed, driver: false, cases: {}, control: {}, again: {} };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `bot-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0].file);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    try { await mod.start((await watchedDoor(g, seed, null, newSeen(), null)).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    for (const c of CASES) {
      const q = { lab: 'LAB-GUN', case: c.id, gun: c.gun, range_m: c.range_m, aimed: c.aimed, bot: 'steady', runs, seed };
      const t0 = Date.now();
      const r = await gameRead(g.page, 'labBot', q);
      if (r.missing) { rec.why = 'no LEDGER.labBot read'; break; }
      rec.cases[c.id] = { ...(r.value || r), ms: Date.now() - t0 };
      if (again) {
        const a = await gameRead(g.page, 'labBot', { ...q, runs: AGAIN_RUNS });
        const b = await gameRead(g.page, 'labBot', { ...q, runs: AGAIN_RUNS });
        rec.again[c.id] = { a: a.value && a.value.zones, b: b.value && b.value.zones, da: a.value && a.value.dead, db: b.value && b.value.dead };
      }
      if (control) {
        const k = await gameRead(g.page, 'labBot', { ...q, runs: control, reaction: 0, aimError: 0 });
        rec.control[c.id] = k.value || k;
      }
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

// O5: the band rule read in the page (LEDGER.shotBand) at every golden row.
export async function bandReads(dist, seed) {
  const rec = { seed, driver: false };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `bands-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const rows = goldenBandRows();
    rec.rows = rows.length;
    rec.got = await g.page.evaluate((rows) => {
      const L = window.LEDGER;
      if (!L || typeof L.shotBand !== 'function') return { missing: true };
      return rows.map((r) => { try { const a = L.shotBand({ gun: r.gun, path_m: r.path_m, hour: r.hour, weather: r.weather, busy: r.busy, through: r.through }); return a && typeof a === 'object' ? a.band : a; } catch (e) { return `threw ${String(e).slice(0, 80)}`; } });
    }, rows);
    rec.faults = ((await g.page.evaluate(() => window.__mon.snapshot())).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// O7: the town keeps the gun at stage 3. From New game, the frozen S01 walk driver brings Frank onto the street
// (to Mickey's door); there the oracle presses the gun's keys and mouse as in the range and listens.
export async function townRun(dist, seed) {
  const rec = { seed, presses: [], onsets: [] };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `town-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const walkPath = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
    if (!existsSync(walkPath)) { rec.why = 'no frozen S01 walk driver'; return rec; }
    const walk = (await import(pathToFileURL(walkPath).href)).default;
    try { await walk(g.door, { seed }); rec.walked = true; } catch (e) { rec.walkError = String(e && e.message || e).slice(0, 300); }
    const script = [
      { at: 5, ...KEYS.draw, action: 'tap' }, { at: 160, ...KEYS.aim, action: 'down' }, { at: 210, ...KEYS.fire, action: 'tap' },
      { at: 250, ...KEYS.fire, action: 'tap' }, { at: 300, ...KEYS.aim, action: 'up' }, { at: 340, ...KEYS.reload, action: 'tap' },
      { at: 380, device: 'pad', control: 'PadLT', action: 'down' }, { at: 440, device: 'pad', control: 'PadRT', action: 'tap' }, { at: 480, device: 'pad', control: 'PadLT', action: 'up' },
    ];
    let last = await mixNow(g.door);
    for (let n = 0; n < 560; n++) {
      for (const p of script.filter((x) => x.at === n)) {
        const a = await g.door.press({ device: p.device, control: p.control, action: p.action });
        rec.presses.push({ step: n, device: p.device, control: p.control, action: p.action, ok: !!(a && a.ok !== false), error: a && a.ok === false ? a.error : undefined });
      }
      await g.door.tick({ steps: 1 });
      if (n % 2 === 0) { const now = await mixNow(g.door); onsetsOf(now, last, n + 1, rec.onsets); last = now; }
    }
    rec.shotLog = await gameRead(g.page, 'shotLog');
    rec.faults = ((await g.page.evaluate(() => window.__mon.snapshot())).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// ---------- the verdicts ----------
export const clean = (r) => !!(r && r.launched && r.driver && !r.why && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
export const why = (r) => (r ? r.why || r.startError || r.driverError || r.walkError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null) : 'no run');
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => has(t, drill.name) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

// O1: the Gun range reached from the Labs menu and its four drills whole, by keys, by the stubbed pad and with a
// reload mid-drill.
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const menus = panelWith(r.seen, ['labs', LAB_NAME]) && panelWith(r.seen, [LAB_NAME, ...DRILLS.map((d) => d.name)]);
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  return !!(clean(r) && routeOk && menus && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill, r.panelsAtPlay || 0) && r.faults === 0);
}

// O2: each case's shares against the simulator (5 points above, 10 below), the shots adding up, the same seed giving
// the same shots, the bot on the town's own sway row, its reaction times and aim error logged, the control there.
export function judgeShares(r) {
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(why(r));
  const swayRow = tuneRow('gun.sway_steady_deg');
  let events = 0, sumMean = 0, minR = Infinity;
  for (const c of CASES) {
    const v = r.cases[c.id];
    if (!v || !v.zones) { pass = false; lines.push(`${c.id}: no shots (${v && (v.error || (v.missing && 'no LEDGER.labBot read')) || 'not run'})`); continue; }
    const z = v.zones;
    const n = Object.values(z).reduce((a, b) => a + (Number(b) || 0), 0);
    const counted = n === RUNS && v.runs === RUNS;
    // the shots themselves: one record a shot, their zones adding up to the counts
    const shots = Array.isArray(v.shots) ? v.shots : [];
    const recount = {};
    for (const s of shots) recount[s.zone || 'miss'] = (recount[s.zone || 'miss'] || 0) + 1;
    const deadRecount = shots.filter((s) => s.dead === true).length;
    const tally = shots.length === n && Object.keys({ ...z, ...recount }).every((k) => (z[k] || 0) === (recount[k] || 0)) && deadRecount === (v.dead || 0);
    if (!(counted && tally)) pass = false;
    for (const f of c.figures) {
      const got = f.what === 'dead' ? (v.dead || 0) / (n || 1) : (z[f.what.replace('hit_', '')] || 0) / (n || 1);
      const gap = got - f.share;
      const ok = gap <= ABOVE + 1e-9 && gap >= -BELOW - 1e-9;
      if (!ok) pass = false;
      lines.push(`${c.id} ${f.what}: ${(got * 100).toFixed(1)}% of ${n} (simulator ${(f.share * 100).toFixed(1)}%, gap ${(gap * 100).toFixed(1)} points, window -10 to +5)${ok ? '' : ' OUTSIDE'}`);
    }
    if (!counted) lines.push(`${c.id}: ${n} shots counted, ${RUNS} owed`);
    if (!tally) lines.push(`${c.id}: the shot records (${shots.length}) do not add up to the counts`);
    const ag = r.again[c.id];
    if (ag && JSON.stringify([ag.a, ag.da]) !== JSON.stringify([ag.b, ag.db])) { pass = false; lines.push(`${c.id}: the same seed gave different shots (${JSON.stringify(ag).slice(0, 160)})`); }
    // the one sway row (6.11.1 "the same rules and the same data rows as the town"; CS-46's sway; tune.json)
    const sway = v.rows && v.rows.sway_steady_deg;
    if (!(typeof sway === 'number' && typeof swayRow === 'number' && Math.abs(sway - swayRow) < 1e-9)) { pass = false; lines.push(`${c.id}: the bot shot by sway ${JSON.stringify(sway)}, data/tune.json gun.sway_steady_deg ${JSON.stringify(swayRow)}`); }
    const rx = v.reactions || {};
    if (Number.isFinite(rx.count) && Number.isFinite(rx.mean_s) && rx.count > 0) { events += rx.count; sumMean += rx.mean_s * rx.count; minR = Math.min(minR, Number.isFinite(rx.min_s) ? rx.min_s : -Infinity); }
    if (!(typeof rx.source === 'string' && rx.source.length > 0)) { pass = false; lines.push(`${c.id}: the bot does not log which reaction values it used (6.11.1 "the build logs which it used")`); }
    if (!(typeof v.aim_error_deg === 'number' && v.aim_error_deg > 0)) { pass = false; lines.push(`${c.id}: the bot's aim error ${JSON.stringify(v.aim_error_deg)} (6.11.1 "its aim error is not zero")`); }
    const k = r.control[c.id];
    if (!k || !k.zones) { pass = false; lines.push(`${c.id}: no control run (reaction 0, aim error 0)`); }
    else {
      const kn = Object.values(k.zones).reduce((a, b) => a + (Number(b) || 0), 0);
      const kz = c.figures[0].what.replace('hit_', '');
      lines.push(`${c.id} control (reaction 0, aim error 0): ${c.figures[0].what} ${kn ? ((k.zones[kz] || 0) / kn * 100).toFixed(1) : '?'}% of ${kn}, logged`);
      const kr = k.reactions || {};
      const zero = (kr.count === 0 || (kr.mean_s === 0 && (kr.max_s === undefined || kr.max_s === 0))) && k.aim_error_deg === 0;
      if (!zero) { pass = false; lines.push(`${c.id}: the control run's reaction times or aim error are not 0`); }
    }
  }
  const mean = events ? sumMean / events : null;
  const rxOk = events >= REACTION.events && mean >= REACTION.meanLo && mean <= REACTION.meanHi && minR >= REACTION.min;
  if (!rxOk) pass = false;
  lines.push(`reaction times: ${events} events, mean ${mean === null ? '?' : mean.toFixed(3)} s, least ${Number.isFinite(minR) ? minR.toFixed(3) : '?'} s (owed: 1,000 or more, mean 0.2 to 0.3 s, none under 0.15 s)`);
  return { pass: !!pass, lines };
}

// O3 and O4: six shots then the click, a round reloaded, one shot then the click again; each shot and the click
// heard by mix() under a data/sounds.json row (the shot's naming the CS-45 band keys), the shot line's log ending
// where CS-23 says.
export function judgeSixAndClick(r, rows) {
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(why(r));
  if (!(r.controlAtStart && r.controlAtStart.movesFrank)) { pass = false; lines.push('Frank not in control at the Targets drill\'s start'); }
  const refused = (r.presses || []).filter((p) => !p.ok);
  if (refused.length) { pass = false; lines.push(`${refused.length} of ${(r.presses || []).length} presses refused: ${refused.slice(0, 2).map((p) => `${p.control} ${p.action}: ${p.error}`).join('; ')}`); }
  const pulls = (r.presses || []).filter((p) => /^pull/.test(p.what));
  const heardAt = (p) => (r.onsets || []).filter((o) => o.step > p.step && o.step <= p.step + ANSWER_STEPS).map((o) => o.name);
  // pulls 1 to 6: a shot each, one name for all six (one gun); pull 7: no shot, a click; pull 8: a shot (the round
  // loaded); pull 9: the click again.
  const want = ['shot', 'shot', 'shot', 'shot', 'shot', 'shot', 'click', 'shot', 'click'];
  const heard = pulls.map(heardAt);
  // the shot: a data/sounds.json row of a firearm (its id names a shot, or its owner a firearm), not an echo; the
  // click: a row of its own, heard at the seventh pull, naming neither a shot nor an echo
  const shotName = (heard[0] || []).find((n) => rows.ids.has(n) && /shot/.test(n) && !/echo/.test(n))
    || (heard[0] || []).find((n) => rows.ids.has(n) && rows.shotLike.includes(n) && !/echo|click|hammer|cylinder|reload|case/.test(n)) || null;
  const clickName = (heard[6] || []).find((n) => n !== shotName && rows.ids.has(n) && !/shot|echo/.test(n)) || null;
  const got = heard.map((h) => (shotName && h.includes(shotName) ? 'shot' : clickName && h.includes(clickName) ? 'click' : h.length ? `other(${h.slice(0, 3).join(',')})` : 'nothing'));
  // shots counted inside the pulls' answer windows (a sound's tail that dips below the reads' floor and rises again
  // would count twice if counted anywhere)
  const allShots = got.filter((x) => x === 'shot').length;
  const seqOk = pulls.length === want.length && want.every((w, i) => got[i] === w);
  if (!seqOk) pass = false;
  lines.push(`pulls heard: ${got.join(' ')} (owed: ${want.join(' ')}); the shot heard as ${JSON.stringify(shotName)} at ${allShots} pulls (owed 7), the click as ${JSON.stringify(clickName)}`);
  // GF-SHOT-BANDS: the shot's row names the CS-45 band keys in place of sound.reach.shot.
  const row = shotName && rows.byId[shotName];
  const bandKeys = !!(row && /gun\.sound\.(near|middle|far)_day_m/.test(JSON.stringify(row)) && !/sound\.reach\.shot"/.test(JSON.stringify(row).replace(/"superseded[^}]*}/g, '')));
  if (!bandKeys) { pass = false; lines.push(`the shot's row ${JSON.stringify(shotName)} does not name the band keys gun.sound.near/middle/far_day_m in place of tune:sound.reach.shot`); }
  if (!clickName) { pass = false; lines.push('no click heard under a data/sounds.json row of its own at the seventh pull'); }
  // CS-23 S: every shot's log line ends at what it met, or at gun.shot_line_max_m, never after a glance.
  const maxM = tuneRow('gun.shot_line_max_m');
  const log = r.shotLog && Array.isArray(r.shotLog.value) ? r.shotLog.value : null;
  if (!log) { pass = false; lines.push(`no shot line log (LEDGER.shotLog: ${r.shotLog && (r.shotLog.missing ? 'missing' : r.shotLog.error || 'not a list')})`); }
  else {
    const bad = log.filter((e) => !(['thing', 'ground', 'person', 'max'].includes(e.met) && Number.isFinite(e.end_m) && e.end_m >= 0 && e.end_m <= maxM + 1e-6
      && (e.met !== 'max' || Math.abs(e.end_m - maxM) < 1e-6) && !e.glance && !e.ricochet));
    const lineOk = log.length === allShots && bad.length === 0;
    if (!lineOk) pass = false;
    lines.push(`shot line log: ${log.length} lines for ${allShots} shots heard; ${bad.length} that do not end at a thing, the ground, a person or ${maxM} m${bad.length ? ': ' + JSON.stringify(bad[0]).slice(0, 160) : ''}`);
  }
  return { pass: !!pass, lines };
}

// O5: the band rule's answers equal the golden rows from CS-45's text; the shot rows name the band keys.
export function judgeBands(r) {
  const rows = goldenBandRows();
  if (!r || r.error || !r.launched) return { pass: false, lines: [why(r)] };
  if (!Array.isArray(r.got)) return { pass: false, lines: [r.got && r.got.missing ? 'no LEDGER.shotBand read' : 'no answers'] };
  const bad = rows.map((x, i) => ({ ...x, got: r.got[i] })).filter((x) => x.got !== x.want);
  const s = JSON.parse(readFileSync(join(REPO, 'data', 'sounds.json'), 'utf8'));
  const shotRows = (s.sound_list || []).filter((x) => /shot/.test(x.id) && !/echo/.test(x.id));
  const keyed = shotRows.filter((x) => /gun\.sound\.(near|middle|far)_day_m/.test(JSON.stringify(x)));
  const lines = [`${rows.length - bad.length} of ${rows.length} golden rows${bad.length ? `; first misses: ${bad.slice(0, 4).map((x) => `${x.gun} ${x.hour}:00 ${x.weather}${x.busy ? ' busy' : ''} ${x.through} ${x.path_m} m: ${JSON.stringify(x.got)} for ${x.want}`).join('; ')}` : ''}`,
    `data/sounds.json shot rows naming the band keys: ${keyed.length} of ${shotRows.length} (${shotRows.map((x) => x.id).join(', ')})`];
  return { pass: !!(bad.length === 0 && r.faults === 0 && r.pageErrors === 0 && shotRows.length > 0 && keyed.length === shotRows.length), lines };
}

// O6: the heard-from-afar drill's listeners: each one's band the band rule's own at his inputs, his reading the
// band's, the three bands, day and night, indoors and out all there, the three bands' words shown.
// GUNFIGHT 4.3: a near hearer flees or takes cover "within 30 m or with a line of sight to the place"; otherwise he
// stays in or looks from his window or door. So a near listener beyond gun.heard.flee_within_m and not in the open may
// read "stays in" or "looks".
export function judgeListeners(r) {
  const fleeM = tuneRow('gun.heard.flee_within_m');
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(why(r));
  const L = r.listeners && Array.isArray(r.listeners.value) ? r.listeners.value : null;
  if (!L) return { pass: false, lines: [...lines, `no listeners (LEDGER.labListeners: ${r.listeners ? (r.listeners.missing ? 'missing' : r.listeners.error || 'not a list') : 'not read'})`] };
  const bad = [];
  for (const [i, x] of L.entries()) {
    const own = Array.isArray(r.listenerBands) ? r.listenerBands[i] : undefined;
    const nearFar = x.band === 'near' && Number.isFinite(fleeM) && x.path_m > fleeM && x.through && x.through !== 'open';
    const readOk = (BAND_READING[x.band] || []).includes(x.reading) || (nearFar && ['stays in', 'looks'].includes(x.reading));
    const wordsOk = x.band === 'none' ? !x.words : x.words === BAND_WORDS[x.band];
    if (!(BAND_NAMES.includes(x.band) && readOk && wordsOk && own === x.band)) bad.push(`${x.gun} ${x.path_m} m ${x.hour}:00 ${x.through}: band ${x.band}${own !== x.band ? ` (the band rule says ${JSON.stringify(own)})` : ''}, reading ${x.reading}, words ${JSON.stringify(x.words)}`);
  }
  const bands = new Set(L.map((x) => x.band));
  const night = (h) => h >= 19 || h < 7; // Sighting.h's night, as B6 reads it
  const cover = ['near', 'middle', 'far'].every((b) => bands.has(b)) && L.some((x) => night(x.hour)) && L.some((x) => !night(x.hour)) && L.some((x) => x.through && x.through !== 'open') && L.some((x) => x.through === 'open');
  const shown = Object.values(BAND_WORDS).filter((w) => [...r.seen.panels, ...r.seen.prompts].some((t) => has(t, w)));
  if (!(bad.length === 0 && cover && shown.length === 3 && L.length > 0)) pass = false;
  lines.push(`${L.length} listeners; bands ${[...bands].join(', ')}; by day and by night ${L.some((x) => night(x.hour)) && L.some((x) => !night(x.hour)) ? 'both' : 'NOT both'}; indoors and out ${L.some((x) => x.through && x.through !== 'open') && L.some((x) => x.through === 'open') ? 'both' : 'NOT both'}${bad.length ? `; ${bad.length} wrong: ${bad.slice(0, 3).join('; ')}` : ''}`);
  lines.push(`the bands' words seen on the screen: ${shown.length} of 3 (${shown.join(' | ')})`);
  return { pass: !!pass, lines };
}

// O7: no gun in the town: the data rows at stage 3 with lab_stage 1, and in New game the gun's presses accepted and
// no shot heard, none logged.
export function judgeTown(r, rows) {
  const lines = [];
  const st = stageRows();
  const dataOk = st.every((x) => x.stage === 3 && x.lab_stage === 1);
  lines.push(`data/verbs.json: ${st.map((x) => `${x.id} stage ${x.stage}, lab_stage ${x.lab_stage}`).join('; ')}`);
  const refused = (r.presses || []).filter((p) => !p.ok);
  const shots = (r.onsets || []).filter((o) => rows.shotLike.includes(o.name));
  const log = r.shotLog && Array.isArray(r.shotLog.value) ? r.shotLog.value.length : 0;
  lines.push(`town from New game (${r.walked ? 'walked to Mickey\'s door' : 'walk: ' + why(r)}): ${(r.presses || []).length - refused.length} of ${(r.presses || []).length} presses accepted${refused.length ? ` (${refused[0].control}: ${refused[0].error})` : ''}; firearm sounds heard ${shots.length}; shot lines logged ${log}`);
  return { pass: !!(dataOk && r.launched && r.walked && !r.error && r.pageErrors === 0 && refused.length === 0 && shots.length === 0 && log === 0 && r.faults === 0), lines };
}

// O8: every drill start's drawn scene carries C5's grime and C6's wet rows (B6's O7, word for word).
export function judgeScene(r) {
  const s = r.startScene || {}, lines = [];
  const lk = s.look || {}, sf = lk.surfaces;
  const grimeOk = !!(sf && sf.pieces > 0 && Array.isArray(sf.without_grime) && Array.isArray(sf.without_macro_row) && sf.without_grime.length === 0 && sf.without_macro_row.length === 0);
  lines.push(sf ? `look surfaces: ${sf.pieces} pieces, ${(sf.without_grime || []).length} without grime, ${(sf.without_macro_row || []).length} without a macro row; drawn outside the root without grime: ${JSON.stringify(sf.elsewhere || {}).slice(0, 300)}` : `look({ surfaces: true }) gave no surfaces list${lk.error ? ': ' + lk.error : ''}`);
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

// O9: the range drill's pause page lists the gun's feel rows, each with its source label.
export const SOURCE_LABELS = ['simulator first value', 'design value', 'measured'];
export const GUN_FEEL = ['draw', 'sway', 'reload'];
// Each named row carries its own label: a label within 120 characters after the row's name, before the next named
// row ("measured" not counted when it reads "to be measured").
export function judgeFeelRows(r) {
  const page = norm((r.pause || []).join(' \n '));
  const named = [], labelled = [];
  for (const w of GUN_FEEL) {
    const at = page.indexOf(w);
    if (at < 0) continue;
    named.push(w);
    const nextAt = Math.min(...GUN_FEEL.filter((x) => x !== w).map((x) => page.indexOf(x, at + w.length)).filter((i) => i > at), at + w.length + 120);
    const tail = page.slice(at, nextAt).replace(/to be measured/g, '');
    if (SOURCE_LABELS.some((l) => tail.includes(l))) labelled.push(w);
  }
  const ok = clean(r) && named.length === GUN_FEEL.length && labelled.length === GUN_FEEL.length;
  return { pass: !!ok, lines: [`pause page: feel rows named ${named.join(', ') || 'none'} of ${GUN_FEEL.join(', ')}; with a label of their own ${labelled.join(', ') || 'none'}${clean(r) ? '' : '; ' + why(r)}`] };
}

// O3's second half: in the Revolver and sawn-off drill by keys, both guns' shots heard under shot rows of their own
// (Finish "every shot heard by mix() under the name of the data/sounds.json row"), each naming the band keys.
export function judgeBothGuns(r, rows) {
  const shotIds = [...new Set((r.seen.onsets || []).map((o) => o.name).filter((n) => rows.ids.has(n) && /shot/.test(n) && !/echo/.test(n)))];
  const keyed = shotIds.filter((n) => /gun\.sound\.(near|middle|far)_day_m/.test(JSON.stringify(rows.byId[n])));
  const ok = clean(r) && shotIds.length >= 2 && keyed.length === shotIds.length;
  return { pass: !!ok, lines: [`Revolver and sawn-off drill: shot rows heard ${shotIds.join(', ') || 'none'} (owed two, one for each gun), naming the band keys ${keyed.length}${clean(r) ? '' : '; ' + why(r)}`] };
}

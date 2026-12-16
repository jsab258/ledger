// B7's shared oracle plumbing (STAGE-1-PROMPT heading 5 B7 "The stealth yard"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier session opening B7 ahead of the build (production/lane/openings/B7, 16 December 2026).
// Read-only to the builder.
//
// The game is opened as A1 to B6's oracles open it (A1's openGame: the harness reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-stealth/glance.mjs and foottail.mjs, COVERAGE-1.csv's
// driver column) bring the game from the title into a drill of the Stealth yard by keys and play it whole; the oracle
// watches every door call and reads the screen, the mix and the picture itself (the harness's screen(): people as
// drawn, facesCamera from the rendered head bone, never from the mind). The pad runs are the harness's route P
// (harness/perturb.mjs), applied under the driver, untold. The rule's own answers (the tail's log, the watcher's log,
// the catch rung, the lab bot's runs) are read through the reads README's "What the builder owes" names, and each is
// checked against what the oracle can see, hear or count itself.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
import { gameRead, has, panelText, r3, clean, judgeScene } from '../B6/b6lib.mjs';
import { routeWindow } from '../B1/b1lib.mjs';
import { RUNS as B6_RUNS } from '../B6/b6lib.mjs';
export { SEEDS, REPO, openGame, gameRead, r3, clean, judgeScene, routeWindow };
export const LOGS = process.env.B7_LOG_DIR || join(tmpdir(), 'ledger-oracles-B7');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-stealth');

// 6.11.5 Drills: "light and dark, noisy floors, a watcher's glance, and a foot tail". B6 built the first two; B7 the
// last two (COVERAGE-1.csv LAB-STEALTH-GLANCE and LAB-STEALTH-FOOTTAIL).
export const LAB_NAME = 'Stealth yard';
export const DRILLS = [
  { file: 'glance', name: "A watcher's glance", words: ["watcher's glance"], id: 'LAB-STEALTH-GLANCE' },
  { file: 'foottail', name: 'Foot tail', words: ['foot tail'], id: 'LAB-STEALTH-FOOTTAIL' },
];
export const YARD_WORDS = ['light and dark', 'noisy floors', "watcher's glance", 'foot tail'];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1)
export const STEP_S = 1 / STEPS_PER_SECOND;
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes
export const SAMPLE_STEPS = 6; // the oracle reads the drill's log every 6 logic steps (0.1 s); the picture as watchedDoor says

// 1.1.6 "the target looks back about once every 20 to 40 s on foot and at every corner and stop"; 6.11.5 "The foot
// tail's first values come from the verb book's follow row: the target looks back every 20 to 40 s, and doubt shows
// first" and its S line "in 100 foot-tail runs the target looks back at gaps between 20 and 40 s"; data/verbs.json
// follow "target looks back every 20 to 40 s"; tune.json tail.look_back_min_s 20, tail.look_back_max_s 40.
export const TAIL_RUNS = 100;
export const LOOK = { min: 20, max: 40 };
// G12's follow-up of item 10d (2): a doubted man "looks back every 10 to 20 s on foot instead of 20 to 40".
export const LOOK_DOUBT = { min: 10, max: 20 };
export const LOG_TOL = STEP_S + 1e-9; // a log's times are logic steps: one step of slack
// The verifier's judgement, not a source's: every run of the S line shows the rhythm at least once (one routine gap),
// the 100 runs at least 200 gaps between them, and the gaps are spread over the window, not pinned to one end (at
// least one in ten under 25 s and at least one in ten over 35 s; a draw uniform over 20 to 40 s gives a quarter each).
export const MIN_GAPS_A_RUN = 1, MIN_GAPS = 200;
export const SPREAD = { lowBelow: 25, highAbove: 35, share: 0.1 };

// G12's follow-up of item 10d (1) and (2), 1.1.6's ladder: a sighting is a catch at mark rung or better in a fresh
// place; within one leg two is a doubt (shown first), three is made; a shape adds nothing. Rungs: 1 shape, 2 mark,
// 3 face, 4 recognised (2.2.3; Perception.h IdRung). Doubt and made follow their sighting at once: one second of
// slack for the act to show (the verifier's judgement).
export const RUNG = { shape: 1, mark: 2, face: 3, recognised: 4 };
export const DOUBT_AT = 2, MADE_AT = 3, LADDER_SLACK_S = 1;
export const TAIL_ENDINGS = ['kept', 'lost', 'doubted', 'made'];
// "There is no hidden distance fail" (1.1.6; tune.json tail.hidden_distance_fail false): no ending of these kinds.
export const FAIL_WORDS = /\b(fail|failed|failure|too[ _]close|too[ _]far|out[ _]of[ _]range|desync)/i;
export const TAIL_BOTS = ['careful', 'close', 'lagging'];

// 6.11.5: "A calm man's routine glance comes every 6 to 20 s for 1 to 2 s, and he turns 0.8 s after a footstep
// inside his hearing." CS-12's simulator (approach(): phase = (t + glance_phase) % glance_every) counts the 6 to 20 s
// from one glance's start to the next.
export const GLANCE = { everyMin: 6, everyMax: 20, lenMin: 1, lenMax: 2, turnAfterStep: 0.8 };
// 1.4.1 ER-EYES-03: "The head turns at the start of the 1.2 s a watcher needs to know him, so there is at least 0.8 s
// of warning."
export const WARNING_S = 0.8;
// Picture against log (the verifier's judgement): a logged turn while the man is drawn must show his head facing the
// camera from 0.25 s before its start to 0.6 s after (the dense reads are 0.1 s apart, begin within 0.1 s of the log
// showing it, and a drawn head turns over a few frames); a drawn turn found between sparse reads (1 s apart) must have
// a logged start up to 1.25 s before it or 0.25 s after.
export const PICTURE_SLACK_S = 0.25, PICTURE_AFTER_S = 0.6;
export const SPARSE_S = 1; // the screen's sparse read, every 60 steps

// 1.1.5: "Crouch halves footstep reach ... at the cost of speed (1.2 against 1.6 m/s)". The oracle's own measure
// over 3 s of held walking: 0.05 m/s of slack for the start of the stride and float noise (the verifier's judgement).
export const SPEED = { walk: 1.6, crouch: 1.2, tol: 0.05 };
// SND-07 and 1.4.3 ER-SND-01 (every noise the rule hears the player hears at the same strength), with level following
// reach as amplitude (B6-O5's reading): half the reach is 20 log10(0.5) = -6.02 dB, within SND-07's 1 dB.
export const CROUCH_DB = 20 * Math.log10(0.5), LEVEL_TOL_DB = 1;

// 1.1.5 and 1.4.2: the light values (doorway 0.12, unlit street 0.25, lamp 0.7, day 1); 1.1.5: a still figure in a
// doorway counts at the doorway's light and is caught at most as a shape beyond 8 m; moving through the same doorway
// counts at the street's light (0.25 unlit); crouch makes his shape half as easy beyond 4 m in the dark and does
// nothing in light within 4 m; back to a watcher his face cannot be caught; among three or more within 2 m a glance
// takes 0.7 s instead of 0.35 s; behind a van, stall or corner nothing is caught.
export const PLACES = { doorway: 0.12, unlit_street: 0.25, lamp: 0.7, day: 1 };
export const STILL_DOORWAY_BEYOND_M = 8;
export const CROUCH_NEAR_M = 4;
export const GLANCE_S = { alone: 0.35, crowd: 0.7, tol: 0.005 };
export const METRES = [0.5, 1, 2, 3, 4, 4.5, 5, 6, 8, 8.5, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45];

// The screen words that would be a meter or a "hidden" readout (1.1.5 "nothing on screen says 'hidden'"; CS-12
// "No meters", Test S "no meter on screen"; 6.11.5 "No meters"). Read while the drill plays, from the panels and
// prompts the harness's screen() gives.
export const METER_WORDS = /\b(hidden|detected|detection|visibility|awareness|alert(ness)? (level|meter|bar)|suspicion|noise (level|meter|bar)|stealth (meter|bar|level))\b|\d+\s*%/i;

const norm = (s) => String(s || '').toLowerCase();
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
export const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => drill.words.every((w) => has(t, w)) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-stealth/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-stealth/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-stealth/${drill.file}.mjs has no default export` };
  return { mod };
}

// Frank's place, from the monitor channel only (harness/monitor-paths.json: frank), as B1's oracles read it.
async function frankAt(page) {
  const s = await page.evaluate(() => window.__mon.snapshot());
  return { frank: s.frank || null, faults: (s.faults || []).length };
}

// The drill's own log: LEDGER.tail() in the foot tail, LEDGER.watchers() in the glance drill (README).
const LOG_READ = { foottail: 'tail', glance: 'watchers' };

// A watched door, as B6's: every press logged by device, the driver's ticks capped and cut into 6-step pieces so the
// oracle reads the screen (panels, prompts, people as drawn), the mix and the drill's log every 0.1 s of play.
async function watchedDoor(g, seed, route, seen, drill, win = null) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, playing = false, dense = 0, logCount = -1;
  // While the drill plays: the drill's log every 6 steps (a cheap read); the screen every 60 steps, and every 6 steps
  // for the 1.5 s after the log shows a new look-back, glance, heard step or turn (a heard step's turn comes 0.8 s
  // later; screen() reads the drawn frame and costs about a real second on this machine, so it is not read every 6
  // steps for the whole drill).
  const logRead = async () => {
    const lg = drill && LOG_READ[drill.file] ? await gameRead(g.page, LOG_READ[drill.file]) : null;
    if (lg && (lg.missing || lg.error)) seen.logMissing = lg.missing ? `no LEDGER.${LOG_READ[drill.file]} read` : lg.error;
    if (lg && lg.value) {
      seen.lastLog = lg.value;
      const v = lg.value;
      const n = Array.isArray(v.events) ? v.events.filter((e) => e.kind === 'lookback').length : Array.isArray(v.watchers) ? v.watchers.reduce((a, w) => a + (w.glances || []).length + (w.heard || []).length, 0) : 0;
      if (logCount >= 0 && n > logCount) dense = 15;
      logCount = n;
      return typeof v.now_s === 'number' ? v.now_s : null;
    }
    return null;
  };
  const read = async (now = null) => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
    if (playing) {
      for (const p of s.panels) { const t = panelText(p); if (METER_WORDS.test(t) && !/\bpaused?\b/i.test(t) && !/\b(complete|completed|done|finished)\b/i.test(t) && !seen.meter.includes(t.slice(0, 300))) seen.meter.push(t.slice(0, 300)); }
      for (const p of s.prompts) { const t = (p.control || '') + ' ' + p.text; if (METER_WORDS.test(t) && !seen.meter.includes(t.slice(0, 300))) seen.meter.push(t.slice(0, 300)); }
      seen.pics.push({ at: ticked, now_s: now, people: (s.people || []).map((p) => ({ x: p.at.x, y: p.at.y, f: p.facesCamera })) });
    }
    const m = await g.door.mix();
    for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) seen.levels[x.name] = Math.max(seen.levels[x.name] ?? -Infinity, x.levelDb);
  };
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { seen.devices[a.device] = (seen.devices[a.device] || 0) + 1; return g.door.press(a); };
  base.tick = async (a = {}) => {
    const n = Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1;
    let r = null, left = n;
    while (left > 0) {
      const k = playing ? Math.min(SAMPLE_STEPS, left) : left;
      r = await g.door.tick({ ...a, steps: k, frames: undefined });
      const before = ticked;
      left -= k; ticked += k;
      if (ticked > DRIVE_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${DRIVE_CAP_STEPS} steps`);
      if (!playing) { await read(); continue; }
      const now = await logRead();
      if (dense > 0 || Math.floor(ticked / 60) > Math.floor(before / 60)) { if (dense > 0) dense--; await read(now); }
    }
    return r;
  };
  // R's mark: inside the drill's own play, by seed, from the same drill's run by keys (B1's routeWindow, amended for
  // B1-O2's flag B-183: no blueprint line sets a drill's length).
  const lo = win ? win.lo : 600, hi = win ? win.hi : 1800, replay = win ? win.replay : 600;
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, lo, hi) : undefined, replay });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked, play: () => { playing = true; } };
}
const newSeen = () => ({ panels: [], prompts: [], levels: {}, devices: {}, pics: [], meter: [], lastLog: null, logMissing: null });

// Each drill start's drawn scene (B7 Finish "its lab's materials and props carry C5's grime (5.12.5) and C6's wet rows,
// checked over every drill start's drawn scene"): the same reads as B6-O7 (look({ surfaces: true }), wet(), and the
// oracle's own walk of the drawn scene for every lit material), judged by B6's judgeScene as it stands.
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
// reload mid-drill ('R'). With no route the oracle also samples the picture and the drill's log every 0.1 s.
export async function playDrill(dist, seed, drill, route, win = null) {
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, route ? null : drill, win);
    rec.window = win;
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    rec.startSteps = w.steps();
    await w.read();
    if (!route) rec.startScene = await startScene(g.page);
    rec.panelsAtPlay = rec.seen.panels.length;
    w.play();
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    const lg = LOG_READ[drill.file] ? await gameRead(g.page, LOG_READ[drill.file]) : null;
    rec.log = lg && lg.value ? lg.value : null;
    if (lg && lg.missing) rec.seen.logMissing = `no LEDGER.${LOG_READ[drill.file]} read`;
    rec.faults = (await frankAt(g.page)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// O6's own play: at the start of the walking lab's Pace drill (B1's frozen driver: open ground on the quay, crouch
// being a verb of every place on foot, verbs.json "on foot"), the oracle walks Frank 300 steps (W held), then crouches
// (key C, or the pad's B under route P) and walks 300 steps more, measuring his speed over the last 180 steps of each
// and the loudest footstep mix() heard in each. Route P turns the oracle's own keys into the pad.
export async function crouchRun(dist, seed, route) {
  const rec = { seed, route, driver: false };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `crouch-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const pace = join(REPO, 'test', 'drivers', 'lab-walking', 'pace.mjs');
    if (!existsSync(pace)) { rec.why = 'no driver at test/drivers/lab-walking/pace.mjs (B1\'s)'; return rec; }
    const mod = await import(pathToFileURL(pace).href);
    rec.driver = true;
    const { perturb } = await import(join(HARNESS, 'perturb.mjs'));
    const devices = {};
    const base = {};
    for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
    base.press = async (a) => { devices[a.device] = (devices[a.device] || 0) + 1; return g.door.press(a); };
    try { await mod.start(Object.freeze({ ...base }), { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.controlAtStart = await g.door.control();
    for (const k of Object.keys(devices)) delete devices[k]; // the start is the walking lab's driver's, by keys; count only the oracle's own play
    const { door } = perturb(base, { route: route || null });
    const phase = async (crouch) => {
      const levels = {};
      if (crouch) { await door.press({ device: 'keyboard', control: 'KeyC', action: 'tap' }); await door.tick({ steps: 6 }); }
      await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
      await door.tick({ steps: 120 });
      const a = (await frankAt(g.page)).frank;
      for (let i = 0; i < 18; i++) {
        await door.tick({ steps: 10 });
        const m = await g.door.mix();
        for (const x of m.sounds || []) if (x.heardMs > 0 && x.name && x.name.startsWith('step.')) levels[x.name] = Math.max(levels[x.name] ?? -Infinity, x.levelDb);
      }
      const b = (await frankAt(g.page)).frank;
      await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
      await door.tick({ steps: 30 });
      const metres = a && b && a.space === b.space ? Math.hypot(b.x - a.x, b.y - a.y) : null;
      return { mps: metres === null ? null : r3(metres / (180 / STEPS_PER_SECOND)), levels };
    };
    rec.walk = await phase(false);
    rec.crouch = await phase(true);
    rec.devices = devices;
    rec.faults = (await frankAt(g.page)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// The rule's reads in one launched page, in the foot tail drill: the foot tail's lab bot (100 runs a bot, twice 20 on one
// seed), the catch rung over the grid of places, distances and stances, and the map's sight reach to tie it to.
export async function ruleReads(dist, seed, { runs = TAIL_RUNS } = {}) {
  const rec = { seed, driver: false, tail: {}, again: null };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `rules-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[1]);
    if (mod) {
      rec.driver = true;
      try { await mod.start(Object.freeze({ ...g.door }), { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    } else rec.why = why;
    for (const bot of TAIL_BOTS) {
      const t0 = Date.now();
      const r = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: 'foot_tail', bot, runs, seed });
      rec.tail[bot] = r.missing ? { missing: true } : r.error ? { error: r.error } : { ...r.value, ms: Date.now() - t0 };
      if (r.missing) break;
    }
    if (rec.tail.careful && !rec.tail.careful.missing) {
      const a = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: 'foot_tail', bot: 'careful', runs: 20, seed });
      const b = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: 'foot_tail', bot: 'careful', runs: 20, seed });
      rec.again = { same: JSON.stringify(a.value) === JSON.stringify(b.value) && !!a.value };
    }
    const grid = {};
    for (const place of Object.keys(PLACES)) for (const crouch of [false, true]) for (const moving of [false, true]) for (const m of METRES) {
      const k = `${place}|${crouch ? 'crouch' : 'upright'}|${moving ? 'moving' : 'still'}|${m}`;
      const r = await gameRead(g.page, 'catchRung', { metres: m, place, crouch, moving, backTurned: false, crowd: false, cover: false });
      grid[k] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value;
      if (r.missing) break;
    }
    rec.grid = grid;
    const extra = {};
    for (const place of Object.keys(PLACES)) for (const m of METRES) {
      for (const [name, spec] of Object.entries({ back: { backTurned: true }, cover: { cover: true }, crowd: { crowd: true } })) {
        const r = await gameRead(g.page, 'catchRung', { metres: m, place, crouch: false, moving: true, backTurned: false, crowd: false, cover: false, ...spec });
        extra[`${name}|${place}|${m}`] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value;
      }
    }
    rec.extra = extra;
    const sight = {};
    for (const v of new Set(Object.values(PLACES))) for (const crouch of [false, true]) for (const moving of [true, false]) {
      const r = await gameRead(g.page, 'sightReach', { light: v, crouch, moving });
      sight[`${v}|${crouch ? 'crouch' : 'upright'}|${moving ? 'moving' : 'still'}`] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value;
    }
    rec.sight = sight;
    // Each sighting the tail bots logged, read back through the one map at its own inputs (G12).
    const asks = [];
    for (const bot of TAIL_BOTS) for (const run of ((rec.tail[bot] || {}).runs_log || [])) for (const e of run.events || []) if (e.kind === 'sighting') asks.push({ metres: e.metres, place: e.place, crouch: !!e.crouch, moving: !!e.moving, backTurned: !!e.backTurned, crowd: !!e.crowd, cover: false });
    const uniq = [...new Map(asks.map((a) => [JSON.stringify(a), a])).values()].slice(0, 3000);
    rec.sightingRungs = {};
    for (const a of uniq) { const r = await gameRead(g.page, 'catchRung', a); rec.sightingRungs[JSON.stringify(a)] = r.value ? r.value.rung : null; }
    rec.faults = (await frankAt(g.page)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// ---------- the verdicts ----------
const why = (r) => r.why || r.startError || r.driverError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null);
export { why };

// O1: the Stealth yard reached from the Labs menu, naming its four drills, and both of B7's drills whole, by keys, by
// the stubbed pad (every press a pad press) and with a reload mid-drill (route R).
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const menus = panelWith(r.seen, ['labs', LAB_NAME]) && panelWith(r.seen, [LAB_NAME, ...YARD_WORDS]);
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) && r.seen.devices.pad > 0 : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  const pass = !!(clean(r) && routeOk && menus && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill, r.panelsAtPlay || 0) && r.faults === 0);
  const lines = [];
  if (!clean(r)) lines.push(why(r) || 'not clean');
  if (!menus) lines.push('no panel naming Labs and the Stealth yard, or none naming the Stealth yard with its four drills');
  if (!(r.controlAtStart && r.controlAtStart.movesFrank)) lines.push('Frank not in control at the drill\'s start');
  if (!doneShown(r.seen, drill, r.panelsAtPlay || 0)) lines.push(`no done panel for ${drill.name} after the start`);
  if (!byPad) lines.push('route P: a press came by keys or mouse, or none by pad');
  if (!byKeys) lines.push('a press came by pad in a run by keys');
  if (!routeOk) lines.push('the route was not applied whole');
  if (r.faults) lines.push(`FAULTS ${r.faults}`);
  return { pass, lines };
}

// The look-backs of one run's log: their gaps, each judged by the doubt in force at the later look-back.
// A gap counts only when the later look-back is the routine one (cause 'routine'); a corner or stop look-back is
// 1.1.6's "and at every corner and stop", judged by its place (README), and the routine clock restarts at each.
// A gap over which the doubt began or ended (a doubt or leg_end event from the earlier look-back on, or the two
// look-backs differing in doubt) is mixed: either rhythm may have set it, so its window is 10 to 40 s. Whether a corner
// or stop look-back restarts the routine rhythm no source says (1.1.6 "about once every 20 to 40 s on foot and at every
// corner and stop"): a routine look-back with a corner or stop look-back since the last routine one is judged by
// either reading (its gap from the last look-back of any cause, or from the last routine one), and kept out of the
// spread count.
export function lookGaps(events) {
  const ev = events || [];
  const looks = ev.filter((e) => e.kind === 'lookback').sort((a, b) => a.t - b.t);
  const turns = ev.filter((e) => e.kind === 'doubt' || e.kind === 'leg_end').map((e) => e.t);
  const gaps = [];
  let lastRoutine = looks.length && looks[0].cause === 'routine' ? looks[0] : null;
  for (let i = 1; i < looks.length; i++) {
    if (looks[i].cause !== 'routine') continue;
    const a = looks[i - 1], b = looks[i];
    const r0 = lastRoutine && lastRoutine !== a ? lastRoutine : null;
    const from = r0 || a;
    const mixed = !!from.doubt !== !!b.doubt || turns.some((t) => t >= from.t - LOG_TOL && t <= b.t + LOG_TOL);
    gaps.push({ s: b.t - a.t, alt: r0 ? b.t - r0.t : null, doubt: !mixed && !!b.doubt, mixed, at: b.t });
    lastRoutine = b;
  }
  return { looks, gaps };
}
const windowOf = (g) => (g.mixed ? { min: LOOK_DOUBT.min, max: LOOK.max } : g.doubt ? LOOK_DOUBT : LOOK);
const inWindow = (g) => { const w = windowOf(g); const ok = (v) => v !== null && v >= w.min - LOG_TOL && v <= w.max + LOG_TOL; return ok(g.s) || ok(g.alt); };

// O2: 100 foot-tail runs of the careful bot (6.11.5 S): the routine look-backs at gaps of 20 to 40 s (10 to 20 in
// doubt), every run long enough to show the rhythm, the gaps spread, corner and stop look-backs where a corner or a
// stop is, the same seed giving the same runs, and the steps reported covering the time played.
export function judgeLookBacks(r) {
  const lines = [];
  const t = r.tail && r.tail.careful;
  if (!clean(r)) lines.push(why(r) || 'not clean');
  if (!t || t.missing || !Array.isArray(t.runs_log)) { lines.push(t && t.missing ? 'no LEDGER.labBot read' : `no foot-tail runs (${t && t.error || 'no runs_log'})`); return { pass: false, lines }; }
  let pass = clean(r) && r.faults === 0;
  const all = [], bad = [], shortRuns = [], placeBad = [];
  let seconds = 0;
  for (const [i, run] of t.runs_log.entries()) {
    const { looks, gaps } = lookGaps(run.events);
    seconds += Number(run.seconds) || 0;
    const routine = gaps.length;
    if (routine < MIN_GAPS_A_RUN) shortRuns.push(i);
    for (const gp of gaps) {
      const w = windowOf(gp);
      all.push(gp);
      if (!inWindow(gp)) bad.push(`run ${i}: ${gp.doubt ? 'in doubt ' : ''}gap ${gp.s.toFixed(2)} s at ${gp.at.toFixed(1)} s (owed ${w.min} to ${w.max})`);
    }
    for (const l of looks) if (l.cause !== 'routine' && !((l.cause === 'corner' || l.cause === 'stop') && l.place)) placeBad.push(`run ${i}: look-back at ${Number(l.t).toFixed(1)} s with cause ${l.cause} and no corner or stop named`);
  }
  const n = t.runs_log.length;
  // The spread: each undoubted gap by the reading that keeps it in its window (from the last look-back of any cause
  // where that is, else from the last routine one).
  const okv = (v) => v !== null && v >= LOOK.min - LOG_TOL && v <= LOOK.max + LOG_TOL;
  const plain = all.filter((x) => !x.doubt && !x.mixed).map((x) => ({ ...x, s: okv(x.s) || x.alt === null ? x.s : x.alt }));
  const low = plain.filter((x) => x.s < SPREAD.lowBelow).length, high = plain.filter((x) => x.s > SPREAD.highAbove).length;
  const spread = plain.length > 0 && low >= SPREAD.share * plain.length && high >= SPREAD.share * plain.length;
  const counted = n === TAIL_RUNS && t.runs === TAIL_RUNS;
  const stepped = Number.isFinite(t.steps) && t.steps >= Math.floor(seconds * STEPS_PER_SECOND) - n;
  const same = !!(r.again && r.again.same);
  if (!(counted && bad.length === 0 && shortRuns.length === 0 && placeBad.length === 0 && spread && stepped && same && all.length >= MIN_GAPS)) pass = false;
  const mn = plain.length ? Math.min(...plain.map((x) => x.s)) : null, mx = plain.length ? Math.max(...plain.map((x) => x.s)) : null;
  lines.push(`${n} runs (owed ${TAIL_RUNS}), ${seconds.toFixed(0)} s of tail, ${t.steps} steps reported${stepped ? '' : ` (OWED at least ${Math.floor(seconds * STEPS_PER_SECOND) - n})`}`);
  lines.push(`routine gaps: ${plain.length} undoubted, least ${r3(mn)} s, most ${r3(mx)} s; ${low} under 25 s, ${high} over 35 s${spread ? '' : ' (NOT SPREAD: owed one in ten each)'}; ${all.length - plain.length} in doubt or over a doubt's start or end`);
  if (bad.length) lines.push(`${bad.length} gaps outside the window: ${bad.slice(0, 8).join('; ')}`);
  if (shortRuns.length) lines.push(`${shortRuns.length} runs with fewer than ${MIN_GAPS_A_RUN} routine gaps (runs ${shortRuns.slice(0, 10).join(', ')})`);
  if (placeBad.length) lines.push(placeBad.slice(0, 5).join('; '));
  if (!same) lines.push('20 runs twice on one seed gave different logs');
  // The doubted rhythm (G12 10d (2)) is seen on the close bot, the one the ladder doubts: every routine gap in its runs
  // in its window, and some in doubt.
  const c = r.tail && r.tail.close;
  if (!c || !Array.isArray(c.runs_log)) { pass = false; lines.push('close bot: no runs to see the doubted rhythm'); }
  else {
    const cg = c.runs_log.flatMap((run) => lookGaps(run.events).gaps);
    const inDoubt = cg.filter((x) => x.doubt);
    const cbad = cg.filter((x) => !inWindow(x));
    if (inDoubt.length === 0 || cbad.length) pass = false;
    lines.push(`close bot: ${inDoubt.length} routine gaps in doubt (owed some, 10 to 20 s), ${cg.filter((x) => x.mixed).length} over a doubt's start or end (10 to 40 s), ${cg.filter((x) => !x.doubt && !x.mixed).length} undoubted (20 to 40 s); ${cbad.length} outside${cbad.length ? ': ' + cbad.slice(0, 4).map((x) => `${x.doubt ? 'in doubt ' : ''}${x.s.toFixed(2)} s`).join(', ') : ''}`);
  }
  return { pass: !!pass, lines };
}

// O4: the ladder of 1.1.6 and G12's item 10d over every bot's runs, the sightings tied to the one map's catch rung.
export function judgeLadder(r) {
  const lines = [];
  if (!clean(r)) lines.push(why(r) || 'not clean');
  let pass = clean(r) && r.faults === 0;
  const counts = {};
  for (const bot of TAIL_BOTS) {
    const t = r.tail && r.tail[bot];
    if (!t || t.missing || !Array.isArray(t.runs_log)) { pass = false; lines.push(`${bot}: no runs (${t && t.missing ? 'no LEDGER.labBot read' : t && t.error || 'no runs_log'})`); continue; }
    const c = counts[bot] = { runs: t.runs_log.length, doubted: 0, made: 0, lostThenRegained: 0, endings: {}, bad: [] };
    for (const [i, run] of t.runs_log.entries()) {
      const ev = [...(run.events || [])].sort((a, b) => a.t - b.t);
      c.endings[run.ending] = (c.endings[run.ending] || 0) + 1;
      if (!TAIL_ENDINGS.includes(run.ending) || FAIL_WORDS.test(String(run.ending))) c.bad.push(`run ${i}: ending ${run.ending} (owed one of ${TAIL_ENDINGS.join(', ')}; no hidden distance fail)`);
      for (const e of ev) if (FAIL_WORDS.test(String(e.kind)) || FAIL_WORDS.test(String(e.cause || ''))) c.bad.push(`run ${i}: event ${e.kind}${e.cause ? ' ' + e.cause : ''} at ${e.t}`);
      // Count fresh sightings at mark rung or better, leg by leg.
      // Leg by leg (G12 10d (2)): fresh sightings at mark rung or better; the first doubt of a leg at its second, the
      // made at its third, after that leg's doubt; a later doubt event in the same leg is a further showing.
      const legs = new Map();
      const legOf = (k) => { if (!legs.has(k)) legs.set(k, { seen: [], doubtT: null, madeT: null }); return legs.get(k); };
      let doubtAt = null, madeAt = null, lostAt = null, regained = false;
      const owed = (k, L, upTo) => {
        if (L.seen.length >= DOUBT_AT && L.doubtT === null && L.seen[DOUBT_AT - 1] + LADDER_SLACK_S <= upTo) c.bad.push(`run ${i}: a second fresh sighting at ${L.seen[DOUBT_AT - 1]} s in leg ${k} and no doubt`);
        if (L.seen.length >= MADE_AT && L.madeT === null && L.seen[MADE_AT - 1] + LADDER_SLACK_S <= upTo) c.bad.push(`run ${i}: a third fresh sighting at ${L.seen[MADE_AT - 1]} s in leg ${k} and not made`);
      };
      for (const e of ev) {
        const k = e.leg ?? 0;
        if (e.kind === 'sighting') {
          if (!Number.isInteger(e.rung) || typeof e.metres !== 'number' || !e.place) c.bad.push(`run ${i}: a sighting without rung, metres or place`);
          if (e.fresh && e.rung >= RUNG.mark) legOf(k).seen.push(e.t);
        } else if (e.kind === 'doubt') {
          const L = legOf(k);
          if (doubtAt === null) doubtAt = e.t;
          if (!e.shown || !['speed', 'route', 'shop', 'watch'].includes(e.shown)) c.bad.push(`run ${i}: doubt at ${e.t} s not shown (owed shown: speed, route, shop or watch)`);
          if (L.doubtT !== null) continue;
          L.doubtT = e.t;
          const at2 = L.seen[DOUBT_AT - 1];
          if (!(L.seen.length >= DOUBT_AT && e.t - at2 <= LADDER_SLACK_S + LOG_TOL && e.t >= at2 - LOG_TOL)) c.bad.push(`run ${i}: doubt at ${e.t} s with ${L.seen.length} counted sightings in leg ${k} (owed: at the second)`);
        } else if (e.kind === 'made') {
          const L = legOf(k);
          if (madeAt === null) madeAt = e.t;
          L.madeT = e.t;
          const byFace = e.by === 'face_known';
          const at3 = L.seen[MADE_AT - 1];
          if (!byFace && !(L.seen.length >= MADE_AT && e.t - at3 <= LADDER_SLACK_S + LOG_TOL && e.t >= at3 - LOG_TOL)) c.bad.push(`run ${i}: made at ${e.t} s with ${L.seen.length} counted sightings in leg ${k} (owed: at the third)`);
          if (byFace) c.bad.push(`run ${i}: made by a known face, but the lab's target does not know Frank`);
          if (L.doubtT === null || L.doubtT > e.t) c.bad.push(`run ${i}: made at ${e.t} s with no doubt shown first in leg ${k}`);
        } else if (e.kind === 'lost_sight') { lostAt = e.t; }
        else if (e.kind === 'regained') { if (lostAt !== null && e.t > lostAt && e.routine_place) regained = true; }
        else if (e.kind === 'leg_end') { owed(k, legOf(k), Infinity); legs.delete(k); }
      }
      for (const [k, L] of legs) owed(k, L, Number(run.seconds) || Infinity);
      if (doubtAt !== null) c.doubted++;
      if (madeAt !== null) c.made++;
      if (regained) c.lostThenRegained++;
      if (run.ending === 'made' && madeAt === null) c.bad.push(`run ${i}: ending made with no made event`);
      if (madeAt !== null && run.ending !== 'made') c.bad.push(`run ${i}: made at ${madeAt} s but ended ${run.ending}`);
    }
    if (c.runs !== TAIL_RUNS) c.bad.push(`${c.runs} runs (owed ${TAIL_RUNS})`);
    if (c.bad.length) pass = false;
    lines.push(`${bot}: ${c.runs} runs, endings ${JSON.stringify(c.endings)}, ${c.doubted} with a doubt, ${c.made} made, ${c.lostThenRegained} lost then picked up at the next routine place${c.bad.length ? `; ${c.bad.length} breaks: ${c.bad.slice(0, 6).join('; ')}` : ''}`);
  }
  // The ladder must be seen to work, not only never broken: the close bot is doubted and made at least once; the
  // lagging bot loses him and picks him up at the next place on his routine at least once (1.1.6 "losing sight is not
  // failing: the target keeps his routine and Frank picks him up at the next place on it").
  if (counts.close && !(counts.close.doubted >= 1 && counts.close.made >= 1)) { pass = false; lines.push('the close bot was never doubted and made: the ladder is not shown'); }
  if (counts.lagging && !(counts.lagging.lostThenRegained >= 1)) { pass = false; lines.push('the lagging bot never lost him and picked him up at the next routine place'); }
  // G12: one map. Every sighting's rung is the map's own catch rung at its inputs.
  const rungs = r.sightingRungs || {};
  let tied = 0, differ = [];
  for (const bot of TAIL_BOTS) for (const run of ((r.tail && r.tail[bot]) || {}).runs_log || []) for (const e of run.events || []) {
    if (e.kind !== 'sighting') continue;
    const k = JSON.stringify({ metres: e.metres, place: e.place, crouch: !!e.crouch, moving: !!e.moving, backTurned: !!e.backTurned, crowd: !!e.crowd, cover: false });
    if (!(k in rungs)) continue;
    if (rungs[k] === e.rung) tied++; else differ.push(`${bot}: ${e.place} ${e.metres} m rung ${e.rung}, the map's ${rungs[k]}`);
  }
  if (differ.length) { pass = false; lines.push(`${differ.length} sightings not at the map's rung: ${differ.slice(0, 5).join('; ')}`); }
  lines.push(`${tied} sightings read back at the map's catch rung`);
  return { pass: !!pass, lines };
}

// Matches the logged moments (the start of a look-back, a glance, a turn to a sound, a head turn before knowing) to the
// drawn head of the man followed or watched. Frank is left out first: the camera follows him, so he is the person drawn
// in the most samples whose place on the picture moves least (the samples' people nearest his mean place, within a
// tenth of the picture). The man is then the other person drawn nearest the picture's centre at his first sample,
// followed from sample to sample by nearness. A logged moment while he is drawn must show his head facing the camera
// from PICTURE_SLACK_S before it to PICTURE_AFTER_S after. Drawn turns with no logged moment are reported, not judged
// (a man may face the camera for other reasons, walking towards it after a corner).
export function pictureTie(pics, starts) {
  const all = pics.filter((p) => p.now_s !== null);
  // Frank: the person in each sample nearest the most common place, found by a coarse vote over a 20 by 20 grid.
  const votes = new Map();
  for (const p of all) for (const q of p.people) { const k = `${Math.floor(q.x * 20)}|${Math.floor(q.y * 20)}`; votes.set(k, (votes.get(k) || 0) + 1); }
  let fk = null, fv = 0; for (const [k, v] of votes) if (v > fv) { fv = v; fk = k; }
  const frankAt = fk ? { x: (Number(fk.split('|')[0]) + 0.5) / 20, y: (Number(fk.split('|')[1]) + 0.5) / 20 } : null;
  const frankShare = all.length ? fv / all.length : 0;
  const others = (p) => {
    if (!frankAt || frankShare < 0.5) return p.people;
    let fi = -1, fd = 0.1;
    p.people.forEach((q, i) => { const d = Math.hypot(q.x - frankAt.x, q.y - frankAt.y); if (d <= fd) { fd = d; fi = i; } });
    return p.people.filter((_, i) => i !== fi);
  };
  let cur = null;
  const track = [];
  for (const p of pics) {
    const ps = p.now_s === null ? [] : others(p);
    if (!ps.length) { track.push({ t: p.now_s, f: null }); continue; }
    let best = null, bd = Infinity;
    const ref = cur || { x: 0.5, y: 0.5 };
    for (const q of ps) { const d = Math.hypot(q.x - ref.x, q.y - ref.y); if (d < bd) { bd = d; best = q; } }
    cur = best; track.push({ t: p.now_s, f: best.f });
  }
  const drawnTurns = [];
  for (let i = 1; i < track.length; i++) if (track[i].f === true && track[i - 1].f === false) drawnTurns.push(track[i].t);
  const unmatched = [], unlogged = [];
  let checked = 0;
  for (const s of starts) {
    const near = track.filter((x) => x.t !== null && x.t >= s - PICTURE_SLACK_S && x.t <= s + PICTURE_AFTER_S);
    if (!near.length || near.every((x) => x.f === null)) continue; // not drawn then
    checked++;
    if (!near.some((x) => x.f === true)) unmatched.push(r3(s));
  }
  for (const d of drawnTurns) if (!starts.some((s) => d - s >= -PICTURE_SLACK_S && d - s <= SPARSE_S + PICTURE_SLACK_S)) unlogged.push(r3(d));
  const timed = track.filter((x) => x.t !== null);
  return { samples: timed.length, drawn: timed.filter((x) => x.f !== null).length, frankShare: r3(frankShare), drawnTurns: drawnTurns.length, checked, unmatched, unlogged };
}

// O3: the foot tail by keys: the target's look-backs as drawn match the drill's log, and the log keeps 20 to 40 s.
export function judgeTailDrill(r) {
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(why(r) || 'not clean');
  const log = r.log || r.seen.lastLog;
  if (!log || !Array.isArray(log.events)) { lines.push(r.seen.logMissing || 'no LEDGER.tail() log'); return { pass: false, lines }; }
  const { looks, gaps } = lookGaps(log.events);
  const bad = gaps.filter((g) => !inWindow(g));
  const tie = pictureTie(r.seen.pics, looks.map((l) => l.t));
  // The target drawn in half the samples or more (README "for most of the drill"), and every look-back drawn.
  const ok = looks.length >= 1 && bad.length === 0 && tie.drawn * 2 >= tie.samples && tie.samples > 0 && tie.checked >= 1 && tie.unmatched.length === 0;
  if (!ok) pass = false;
  lines.push(`${looks.length} look-backs logged (owed one or more), ${gaps.length} routine gaps (${gaps.map((g) => r3(g.s)).join(', ')} s)${bad.length ? ' OUTSIDE 20 to 40 (10 to 20 in doubt)' : ''}`);
  lines.push(`picture: ${tie.samples} samples, Frank in ${tie.frankShare} of them, the target drawn in ${tie.drawn} (owed half or more); ${tie.checked} logged look-backs while drawn, not drawn as a turn: ${tie.unmatched.join(', ') || 'none'}; drawn turns not logged (reported): ${tie.unlogged.join(', ') || 'none'}`);
  return { pass: !!pass, lines };
}

// O5: the watcher's glance: in the glance drill by keys, the glances, turns and head turns before knowing as drawn
// match the watcher's log; the log keeps 6 to 20 s between glances and 1 to 2 s a glance, a turn 0.8 s after a heard
// footstep, and every time he knew Frank a head turn at least 0.8 s before. Over B6's lab bot's 2,000 runs a scene the
// same. "Every 6 to 20 s" is read either from one glance's start to the next or from its end to the next start (no
// source says which; CS-12's simulator counts start to start).
export function judgeGlance(r, bot) {
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(why(r) || 'not clean');
  const log = r.log || r.seen.lastLog;
  if (!log || !Array.isArray(log.watchers) || !log.watchers.length) { lines.push(r.seen.logMissing || 'no LEDGER.watchers() log'); pass = false; }
  else {
    const w = log.watchers[0];
    const gl = [...(w.glances || [])].sort((a, b) => a.start_s - b.start_s);
    const every = gl.slice(1).map((g, i) => ({ ss: g.start_s - gl[i].start_s, es: g.start_s - gl[i].end_s }));
    const lens = gl.map((g) => g.end_s - g.start_s);
    const okE = (v) => v >= GLANCE.everyMin - LOG_TOL && v <= GLANCE.everyMax + LOG_TOL;
    const badEvery = every.filter((x) => !okE(x.ss) && !okE(x.es));
    const badLen = lens.filter((s) => s < GLANCE.lenMin - LOG_TOL || s > GLANCE.lenMax + LOG_TOL);
    // A heard footstep that turned him carries turned_s (a step heard while he is already turning carries none).
    const turns = (w.heard || []).filter((h) => typeof h.turned_s === 'number');
    const badTurn = turns.filter((h) => Math.abs(h.turned_s - h.t_s - GLANCE.turnAfterStep) > LOG_TOL);
    const knew = w.knew || [];
    const badKnew = knew.filter((k) => !(typeof k.head_turn_s === 'number' && k.t_s - k.head_turn_s >= WARNING_S - LOG_TOL));
    const tie = pictureTie(r.seen.pics, [...gl.map((g) => g.start_s), ...turns.map((h) => h.turned_s), ...knew.filter((k) => typeof k.head_turn_s === 'number').map((k) => k.head_turn_s)]);
    const ok = gl.length >= 1 && badEvery.length === 0 && badLen.length === 0 && badTurn.length === 0 && badKnew.length === 0 && tie.drawn * 2 >= tie.samples && tie.samples > 0 && tie.checked >= 1 && tie.unmatched.length === 0;
    if (!ok) pass = false;
    lines.push(`drill: ${gl.length} glances (owed one or more), apart ${every.map((x) => `${r3(x.ss)} (end to start ${r3(x.es)})`).join(', ')} s${badEvery.length ? ' OUTSIDE 6 to 20' : ''}; lengths ${lens.map(r3).join(', ')} s${badLen.length ? ' OUTSIDE 1 to 2' : ''}`);
    lines.push(`drill: ${turns.length} turns after a heard footstep${badTurn.length ? `, ${badTurn.length} not 0.8 s after` : ''}; ${knew.length} times he knew Frank${badKnew.length ? `, ${badKnew.length} with under 0.8 s of warning` : ''}`);
    lines.push(`picture: ${tie.samples} samples, Frank in ${tie.frankShare}, the watcher drawn in ${tie.drawn} (owed half or more); ${tie.checked} logged moments while drawn, not drawn as a turn: ${tie.unmatched.join(', ') || 'none'}; drawn turns not logged (reported): ${tie.unlogged.join(', ') || 'none'}`);
  }
  // The bot's runs: B6's labBot answers carry glances { count, every_min_s, every_max_s, len_min_s, len_max_s } (every_*
  // start to start) and step_turns { count, min_s, max_s } (README), over 2,000 runs a scene.
  if (!bot || !bot.scenes || !Object.keys(bot.scenes).length) { pass = false; lines.push(`bot: no runs (${bot && (bot.why || bot.error) || 'not run'})`); }
  else for (const [sc, v] of Object.entries(bot.scenes)) {
    const g = v && v.glances, s = v && v.step_turns;
    const n = v && v.endings ? Object.values(v.endings).reduce((a, b) => a + b, 0) : 0;
    const counted = n === B6_RUNS;
    // Either reading of "every 6 to 20 s": start to start, or end to start (start to start then 7 to 22 s).
    const evOk = g && ((g.every_min_s >= GLANCE.everyMin - LOG_TOL && g.every_max_s <= GLANCE.everyMax + LOG_TOL) || (g.every_min_s >= GLANCE.everyMin + GLANCE.lenMin - LOG_TOL && g.every_max_s <= GLANCE.everyMax + GLANCE.lenMax + LOG_TOL));
    const ok = !!(counted && g && g.count > 0 && evOk && g.len_min_s >= GLANCE.lenMin - LOG_TOL && g.len_max_s <= GLANCE.lenMax + LOG_TOL && s && (s.count === 0 || (Math.abs(s.min_s - GLANCE.turnAfterStep) <= LOG_TOL && Math.abs(s.max_s - GLANCE.turnAfterStep) <= LOG_TOL)));
    if (!ok) pass = false;
    lines.push(`bot ${sc}: ${n} runs${counted ? '' : ` (owed ${B6_RUNS})`}; ${g ? `${g.count} glances, every ${r3(g.every_min_s)} to ${r3(g.every_max_s)} s, ${r3(g.len_min_s)} to ${r3(g.len_max_s)} s long` : 'no glance summary'}; ${s ? `${s.count} turns after a step, ${r3(s.min_s)} to ${r3(s.max_s)} s` : 'no step_turns summary'}${ok ? '' : ' (OWED 6 to 20, 1 to 2, 0.8)'}`);
  }
  return { pass: !!pass, lines };
}

// O6: crouch and hiding (1.1.5; verbs crouch and hide; CS-28 behind a car or in a doorway): Frank's speed walking and
// crouched by keys and by pad, the crouched footstep 6 dB under the walking one, and the catch rung's rules.
export function judgeHide(runs, rules) {
  const lines = [];
  let pass = true;
  for (const c of runs) {
    const ok0 = !!(c.launched && c.driver && !c.startError && !c.error && c.pageErrors === 0 && c.controlAtStart && c.controlAtStart.movesFrank && c.faults === 0);
    const viaPad = c.route === 'P' ? !(c.devices && c.devices.keyboard > 0) && c.devices && c.devices.pad > 0 : true;
    const w = c.walk || {}, k = c.crouch || {};
    const speeds = typeof w.mps === 'number' && typeof k.mps === 'number' && Math.abs(w.mps - SPEED.walk) <= SPEED.tol && Math.abs(k.mps - SPEED.crouch) <= SPEED.tol;
    // The loudest crouched step against the loudest walking step on the same surface.
    const surf = (n) => n.split('.')[1];
    const wl = {}, kl = {};
    for (const [n, v] of Object.entries(w.levels || {})) wl[surf(n)] = Math.max(wl[surf(n)] ?? -Infinity, v);
    for (const [n, v] of Object.entries(k.levels || {})) kl[surf(n)] = Math.max(kl[surf(n)] ?? -Infinity, v);
    const both = Object.keys(wl).filter((s) => s in kl);
    const diffs = both.map((s) => kl[s] - wl[s]);
    const level = both.length > 0 && diffs.every((d) => Math.abs(d - CROUCH_DB) <= LEVEL_TOL_DB);
    const ok = ok0 && viaPad && speeds && level;
    if (!ok) pass = false;
    lines.push(`seed ${c.seed} ${c.route ? 'by pad' : 'by keys'}: ${ok0 ? '' : (c.why || c.startError || c.error || (c.pageErrors ? 'page error: ' + c.pageErrorFirst : 'not in control') || '') + '; '}walk ${w.mps} m/s, crouched ${k.mps} m/s (owed ${SPEED.walk} and ${SPEED.crouch} within ${SPEED.tol}); crouched step against walking on ${both.join(', ') || 'no shared surface'}: ${diffs.map((d) => d.toFixed(1)).join(', ') || '?'} dB (owed ${CROUCH_DB.toFixed(1)} within ${LEVEL_TOL_DB})${viaPad ? '' : '; route P: a press came by keys'}`);
  }
  for (const r of rules) {
    const g = r.grid || {}, x = r.extra || {}, s = r.sight || {};
    const rung = (v) => (v && typeof v === 'object' && Number.isInteger(v.rung) ? v.rung : null);
    const miss = Object.values(g).find((v) => rung(v) === null);
    if (miss !== undefined) { pass = false; lines.push(`seed ${r.seed}: catchRung: ${typeof miss === 'string' ? miss : 'no rung in ' + JSON.stringify(miss).slice(0, 80)}`); continue; }
    const at = (place, crouch, moving, m) => rung(g[`${place}|${crouch ? 'crouch' : 'upright'}|${moving ? 'moving' : 'still'}|${m}`]);
    const errs = [];
    // A still figure in a doorway is caught at most as a shape beyond 8 m.
    for (const m of METRES.filter((m) => m > STILL_DOORWAY_BEYOND_M)) for (const crouch of [false, true]) if (at('doorway', crouch, false, m) > RUNG.shape) errs.push(`still in a doorway at ${m} m caught at rung ${at('doorway', crouch, false, m)}`);
    // Moving through the doorway counts at the unlit street's light.
    for (const m of METRES) for (const crouch of [false, true]) if (at('doorway', crouch, true, m) !== at('unlit_street', crouch, true, m)) errs.push(`moving in a doorway at ${m} m rung ${at('doorway', crouch, true, m)}, on the unlit street ${at('unlit_street', crouch, true, m)}`);
    // Crouched in the dark beyond 4 m caught less than standing (never more, less somewhere); under a lamp within 4 m
    // crouch changes nothing.
    for (const place of ['doorway', 'unlit_street']) for (const moving of [false, true]) {
      const far = METRES.filter((m) => m > CROUCH_NEAR_M);
      if (far.some((m) => at(place, true, moving, m) > at(place, false, moving, m))) errs.push(`${place} ${moving ? 'moving' : 'still'}: crouched caught more than upright beyond 4 m`);
      if (far.some((m) => at(place, false, moving, m) > 0) && !far.some((m) => at(place, true, moving, m) < at(place, false, moving, m))) errs.push(`${place} ${moving ? 'moving' : 'still'}: crouched never caught less than upright beyond 4 m`);
    }
    for (const moving of [false, true]) for (const m of METRES.filter((m) => m <= CROUCH_NEAR_M)) if (at('lamp', true, moving, m) !== at('lamp', false, moving, m)) errs.push(`under a lamp at ${m} m crouch changed the rung (${at('lamp', false, moving, m)} to ${at('lamp', true, moving, m)})`);
    // Back turned: no face. Behind cover: nothing. A crowd: the glance 0.7 s, alone 0.35 s.
    for (const place of Object.keys(PLACES)) for (const m of METRES) {
      const b = rung(x[`back|${place}|${m}`]), cv = rung(x[`cover|${place}|${m}`]);
      if (b === null || b >= RUNG.face) errs.push(`back turned, ${place}, ${m} m: rung ${b}`);
      if (cv !== 0) errs.push(`behind cover, ${place}, ${m} m: rung ${cv}`);
      const cr = x[`crowd|${place}|${m}`], al = g[`${place}|upright|moving|${m}`];
      if (rung(al) > 0 && !(cr && Math.abs(cr.glance_s - GLANCE_S.crowd) <= GLANCE_S.tol && al && Math.abs(al.glance_s - GLANCE_S.alone) <= GLANCE_S.tol)) errs.push(`${place}, ${m} m: glance ${al && al.glance_s} s alone, ${cr && cr.glance_s} s in a crowd (owed 0.35 and 0.7)`);
    }
    // One map (G12): caught at all exactly within the map's sight reach for that light and stance (1% slack).
    for (const place of Object.keys(PLACES)) for (const crouch of [false, true]) for (const moving of [false, true]) {
      const light = place === 'doorway' && moving ? PLACES.unlit_street : PLACES[place];
      const reach = s[`${light}|${crouch ? 'crouch' : 'upright'}|${moving ? 'moving' : 'still'}`];
      if (typeof reach !== 'number') { errs.push(`no sightReach at ${light} ${crouch ? 'crouched' : 'upright'} ${moving ? 'moving' : 'still'}`); continue; }
      for (const m of METRES) {
        if (Math.abs(m - reach) <= 0.01 * reach) continue;
        const seen = at(place, crouch, moving, m) > 0;
        if (seen !== m < reach) errs.push(`${place} ${crouch ? 'crouched' : 'upright'} ${moving ? 'moving' : 'still'} ${m} m: rung ${at(place, crouch, moving, m)} against the map's reach ${r3(reach)} m`);
      }
    }
    if (errs.length) pass = false;
    lines.push(`seed ${r.seed}: catch rung over ${Object.keys(g).length + Object.keys(x).length} reads: ${errs.length ? `${errs.length} breaks: ${errs.slice(0, 8).join('; ')}` : 'every rule held'}`);
  }
  return { pass: !!pass, lines };
}

// O7: no meter and no "hidden" on screen while B7's drills play.
export function judgeNoMeter(r) {
  const ok = clean(r) && r.seen.meter.length === 0 && r.seen.pics.length > 0;
  return { pass: !!ok, lines: [clean(r) ? `${r.seen.pics.length} screens read while playing; meter or hidden words: ${r.seen.meter.slice(0, 4).join(' | ') || 'none'}` : why(r) || 'not clean'] };
}

// O9: each of B7's drill starts' drawn scene carries C5's grime and C6's wet rows, judged by B6-O7's judgeScene.
export function judgeStartScene(r) {
  if (!clean(r)) return { pass: false, lines: [why(r) || 'not clean'] };
  const v = judgeScene(r);
  return { pass: !!v.pass, lines: v.lines || [] };
}

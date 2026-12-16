// B6's shared oracle plumbing (STAGE-1-PROMPT heading 5 B6 "Sight and sound"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier session opening B6 ahead of the build (production/lane/openings/B6, 15 December 2026).
// Read-only to the builder.
//
// The game is opened as A1 to B1's oracles open it (A1's openGame: the harness reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-stealth/<drill>.mjs, COVERAGE-1.csv's driver
// column) bring the game from the title into a drill of the Stealth yard by keys and play it whole; the oracle
// watches every door call and reads the screen, the mix and the picture itself. The pad runs are the harness's
// route P (harness/perturb.mjs), applied under the driver, untold. The rule's own answers (the careful bot's runs,
// the noise reach, the light on Frank, the town code's perception port) are read through the reads the README's
// "What the builder owes these oracles" names, and each is checked against what the oracle can see or count itself.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO, openGame };
export const LOGS = process.env.B6_LOG_DIR || join(tmpdir(), 'ledger-oracles-B6');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-stealth');

// 6.11.1: the Labs menu's five labs; 6.11.5: the Stealth yard's drills (B6 builds the first two: COVERAGE-1.csv
// LAB-STEALTH-LIGHTDARK and LAB-STEALTH-NOISYFLOOR; a watcher's glance and the foot tail are B7's).
export const LAB_NAME = 'Stealth yard';
export const DRILLS = [
  { file: 'lightdark', name: 'Light and dark', id: 'LAB-STEALTH-LIGHTDARK' },
  { file: 'noisyfloor', name: 'Noisy floors', id: 'LAB-STEALTH-NOISYFLOOR' },
];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1)
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes

// B6 Finish and 6.11.5 Test B: CS-12's careful figures, each the out share of results.json's stealth_approach row
// (production/lane/blueprint/combat/SIM/results.json, revision 1, 2,000 runs a scene, seed 1990).
export const SCENES = [
  { id: 'doorway_dark|wet_cobbles', words: 'a dark doorway on wet cobbles', figure: 0.998 },
  { id: 'unlit_street|wet_cobbles', words: 'an unlit street on wet cobbles', figure: 0.868 },
  { id: 'lamp|wet_cobbles', words: 'under a lamp', figure: 0.187 },
  { id: 'day|wet_cobbles', words: 'by day', figure: 0.064 },
  { id: 'unlit_street|metal_deck', words: 'a metal deck in the dark (the noisy-floor drill)', figure: 0.252 },
];
export const RUNS = 2000; // 6.11.5 Test B "2,000 times, the simulator's own count"; BUILD-METHOD 4.4 counts over runs
export const ABOVE = 0.05; // "within 5 points" (B6 Finish; 6.11.5 "a gap of more than 5 points ... is a finding")
// 6.11.1: "Where the simulator's bots had none [a reaction time], the lab's shares will run below results.json's by
// design; that gap is logged as the bot's and not a fault in the rule up to 10 points". CS-12's simulator bot
// (SIM/combat_sim.py approach(), play 'careful') freezes on the step a glance starts: it had none. So below the
// figure the window is 10 points; above it stays 5.
export const BELOW = 0.10;
// 6.11.1: reaction time, first values: 0.25 s for the careful bot, plus or minus 0.05 s; its S line: "each lab bot's
// logged reaction times over 1,000 events average between 0.2 and 0.3 s with none under 0.15 s ... one control run
// with reaction 0 and aim error 0 is logged beside them so the effect shows".
export const REACTION = { events: 1000, meanLo: 0.2, meanHi: 0.3, min: 0.15 };
export const CONTROL_RUNS = 500; // the control run's count: logged, judged only for being there (not a criterion)
// CS-12 (and the simulator): the approach starts 12 m behind him, the takedown reach is 1.5 m, and crouched Frank
// moves at 1.2 m/s at most. So a run that ends "out" took at least (12 - 1.5) / 1.2 = 8.75 s of play: 525 logic
// steps. A report of runs that did not step the game that long is not the rule played.
export const OUT_MIN_STEPS = Math.ceil(((12 - 1.5) / 1.2) * STEPS_PER_SECOND);

// 1.4.2 and 2.2.3: the light values (daylight 1, a lamp 0.7, an unlit street 0.25, a doorway 0.12).
export const LIGHTS = { day: 1, lamp: 0.7, unlit_street: 0.25, doorway: 0.12 };
export const LIGHT_NEAR = 0.02;

// 1.4.3, CS-12 Noise and 2.2.4: a walking footstep at night about 3.6 m on dry flags ("Footstep at 3 am about
// 3.6 m"), a quarter more on wet cobbles, 1.7 times on gravel, about twice on a metal deck; rain halves it; crouched
// or slow walking halves it; at noon nothing.
export const REACH = { dryFlags3am: 3.6, about: 0.05, wet: 1.25, gravel: 1.7, metalLo: 1.8, metalHi: 2.2, half: 0.5, ratioTol: 0.02 };
// SND-07 (the player hears what the rule hears at the same strength) and 1.4.3 ER-SND-01: a step on the deck,
// about twice dry flags' reach, against one on wet cobbles, a quarter more than dry flags: at least 20 log10(1.8 /
// 1.25) = 3.2 dB louder at the listener when level follows reach. 3 dB is the floor.
export const DECK_OVER_WET_DB = 3;

// The town code's perception (Reads: ue-probe Perception.h, Perception.cpp, Sighting.h, perception-golden): the
// functions of Perception.h, by its own names, and the golden rows' agreement ("agreement to 1e-9", the table's head).
export const PERCEPTION_FNS = ['MotionFactor', 'ConeWeight', 'LightFactor', 'InSight', 'IdRung', 'FacingIsReadable', 'SymmetryPredictsSeen', 'AudibleRadius', 'EffectiveFloor', 'Heard'];
export const GOLDEN_TOL = 1e-9;
export function goldenRows() {
  const dir = join(REPO, 'ue-probe', 'perception-golden');
  const rows = [];
  for (const f of readdirSync(dir).filter((n) => /^part-\d+\.txt$/.test(n)).sort()) {
    for (const line of readFileSync(join(dir, f), 'utf8').split('\n')) {
      if (!line || line.startsWith('#')) continue;
      const p = line.split('|');
      if (PERCEPTION_FNS.includes(p[0]) || p[0] === 'PerceptionConst') rows.push({ fn: p[0], args: p.slice(1, -1), want: p[p.length - 1], file: f });
    }
  }
  return rows;
}
// 2.2.3 Test S "figures at 8, 18, 35 m": by daylight a shape at 35 m, a mark at 18 m, a face at 8 m, recognised at
// 25 m only by one who knows him (Perception.h: familiarity 0.35 or more). IdRung(metres, light, familiarity, mark,
// faceToward) by Perception.h's signature; rungs 1 shape, 2 mark, 3 face, 4 recognised.
export const FIGURES = [
  { args: [35, 1, 0, false, false], want: 1, words: 'a shape at 35 m by daylight' },
  { args: [35.5, 1, 0, false, false], want: 0, words: 'nothing past 35 m by daylight' },
  { args: [18, 1, 0, true, false], want: 2, words: 'a mark at 18 m by daylight' },
  { args: [8, 1, 0, false, true], want: 3, words: 'a face at 8 m by daylight' },
  { args: [25, 1, 0.35, false, false], want: 4, words: 'recognised at 25 m by one who knows him' },
  { args: [25, 1, 0, false, false], want: 1, words: 'a stranger at 25 m sees a shape only' },
];

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
export const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
export const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);

export function soundRows() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'sounds.json'), 'utf8'));
  return { surfaces: ((d.footsteps || {}).surfaces || []).map((s) => s.id), gaits: ((d.footsteps || {}).gaits || []).map((g) => g.id) };
}

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-stealth/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-stealth/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-stealth/${drill.file}.mjs has no default export` };
  return { mod };
}

// The page's own reads (README "What the builder owes"): null when the read is not there.
export async function gameRead(page, name, arg) {
  return page.evaluate(([n, a]) => {
    const L = window.LEDGER;
    if (!L || typeof L[n] !== 'function') return { missing: true };
    try { return { value: L[n](a) }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; }
  }, [name, arg === undefined ? null : arg]);
}

// The corners and the centre of the picture as drawn: mean luma (0 to 1) of the four corner squares (a tenth of the
// picture's height a side) and of the centre square of the same size, from a screenshot of the page.
export async function cornerRead(page) {
  const png = await page.screenshot({ type: 'png' });
  return page.evaluate(async (b64) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
    const s = Math.max(8, Math.round(bmp.height / 10));
    const mean = (x0, y0) => { const d = x.getImageData(x0, y0, s, s).data; let t = 0; for (let i = 0; i < d.length; i += 4) t += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; return t / (d.length / 4); };
    const W = bmp.width, H = bmp.height;
    const corners = [mean(0, 0), mean(W - s, 0), mean(0, H - s), mean(W - s, H - s)];
    return { corner: corners.reduce((a, b) => a + b, 0) / 4, centre: mean(Math.round(W / 2 - s / 2), Math.round(H / 2 - s / 2)) };
  }, png.toString('base64'));
}

// A watched door, as B1's: every press is logged by device, the driver's ticks are capped, and every 10 driver steps
// (and at the end) the oracle reads the screen and the mix itself; every 60 steps it also reads the light on Frank
// and the picture's corners (the light-and-dark drill only). route: null, 'P' or 'R'.
async function watchedDoor(g, seed, route, seen, { corners = false } = {}) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, sinceRead = 0, sinceLight = 0;
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
    const m = await g.door.mix();
    for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) seen.levels[x.name] = Math.max(seen.levels[x.name] ?? -Infinity, x.levelDb);
  };
  const lightRead = async () => {
    const l = await gameRead(g.page, 'lightOnFrank');
    if (l.missing || l.error || typeof l.value !== 'number') { seen.lightMissing = l.missing ? 'no LEDGER.lightOnFrank read' : (l.error || 'lightOnFrank gave no number'); return; }
    // The cue measured against the same moment with the cue switched off (look({ lightCue: false }), one step drawn),
    // so the scene's own brightness falls out: darkening = 1 - corners with the cue / corners without it.
    const on = await cornerRead(g.page);
    const sw = await g.page.evaluate(() => { try { return window.LEDGER.look({ lightCue: false }); } catch (e) { return { error: String(e).slice(0, 200) }; } });
    await g.door.tick({ steps: 1 });
    const off = await cornerRead(g.page);
    await g.page.evaluate(() => { try { window.LEDGER.look({ lightCue: true }); } catch (e) { /* reported above */ } });
    await g.door.tick({ steps: 1 });
    if (!sw || sw.error || sw.lightCue !== false) { seen.lightMissing = `look({ lightCue: false }) did not switch the cue off (${JSON.stringify(sw).slice(0, 120)})`; return; }
    seen.light.push({ at: ticked, light: r3(l.value), cornerOn: r3(on.corner), cornerOff: r3(off.corner), darkening: off.corner > 0.005 ? r3(1 - on.corner / off.corner) : null });
  };
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { seen.devices[a.device] = (seen.devices[a.device] || 0) + 1; return g.door.press(a); };
  base.tick = async (a = {}) => {
    const r = await g.door.tick(a);
    const n = Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1;
    ticked += n; sinceRead += n; sinceLight += n;
    if (ticked > DRIVE_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${DRIVE_CAP_STEPS} steps`);
    if (sinceRead >= 10) { sinceRead = 0; await read(); }
    if (corners && sinceLight >= 60) { sinceLight = 0; await lightRead(); }
    return r;
  };
  // R's mark: inside the drill, after the menus (10 s) and before 30 s from launch, by seed (as B1's).
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, 600, 1800) : undefined, replay: 600 });
  return { door: Object.freeze({ ...door }), applied, read, lightRead, steps: () => ticked };
}
const newSeen = () => ({ panels: [], prompts: [], levels: {}, devices: {}, light: [], lightMissing: null });

// Each drill start's drawn scene (Finish "checked over every drill start's drawn scene"; 6.11.1 "Lab grime and
// wet-row measure"): look({ surfaces: true }) (5.12.5's surfacesWithout on the lab's root with the drawn scene, the
// function C5's S line uses) and wet() (C6's read: every lit material drawn, with its 5.12.1 wet row), beside the
// oracle's own walk of the drawn scene for every lit material.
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

// One drill played whole: launch, the driver's start then its play, by keys (route null), the stubbed pad ('P') or
// a reload mid-drill ('R'). Returns the record; never judges.
export async function playDrill(dist, seed, drill, route) {
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    rec.titleWords = (await g.page.evaluate(() => document.body.innerText || '')).replace(/\s+/g, ' ').slice(0, 600);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, { corners: drill.file === 'lightdark' && route !== 'P' });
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

// O2: the careful bot's runs of each scene, and the control run, through LEDGER.labBot (README). The page is first
// brought into the Stealth yard's light-and-dark drill by the driver, so the runs are the lab's.
export async function botRuns(dist, seed, { runs = RUNS, scenes = SCENES, control = CONTROL_RUNS, again = false } = {}) {
  const rec = { seed, driver: false, scenes: {}, control: {} };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `bot-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0]);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    try { await mod.start((await watchedDoor(g, seed, null, newSeen())).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    for (const sc of scenes) {
      const t0 = Date.now();
      const r = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: sc.id, bot: 'careful', runs, seed });
      rec.scenes[sc.id] = { ...(r.value || r), ms: Date.now() - t0 };
      if (r.missing) { rec.why = 'no LEDGER.labBot read'; break; }
      if (again) {
        const r2 = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: sc.id, bot: 'careful', runs: 200, seed });
        const r3_ = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: sc.id, bot: 'careful', runs: 200, seed });
        rec.scenes[sc.id].again = { a: r2.value && r2.value.endings, b: r3_.value && r3_.value.endings };
      }
      if (control) {
        const c = await gameRead(g.page, 'labBot', { lab: 'LAB-STEALTH', scene: sc.id, bot: 'careful', runs: control, seed, reaction: 0 });
        rec.control[sc.id] = c.value || c;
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

// O3, O4: the rule's own answers in the page (the perception port, the noise reach), read once on a launched page in
// the light-and-dark drill.
export async function ruleReads(dist, seed) {
  const rec = { seed, driver: false };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `rules-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0]);
    if (mod) {
      rec.driver = true;
      try { await mod.start((await watchedDoor(g, seed, null, newSeen())).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    } else rec.why = why;
    const rows = goldenRows();
    rec.golden = await g.page.evaluate(([rows, figs]) => {
      const P = window.LEDGER && window.LEDGER.perception;
      if (!P || typeof P !== 'object') return { missing: true };
      const num = (s) => (s === 'NaN' ? NaN : s === 'Infinity' ? Infinity : s === '-Infinity' ? -Infinity : Number(s));
      const bad = [], noFn = new Set(); let checked = 0;
      for (const r of rows) {
        let got;
        if (r.fn === 'PerceptionConst') { got = P.constants ? P.constants[r.args[0]] : undefined; if (got === undefined) { noFn.add('constants.' + r.args[0]); continue; } }
        else {
          if (typeof P[r.fn] !== 'function') { noFn.add(r.fn); continue; }
          const sig = { InSight: [0, 0, 0, 1, 0], IdRung: [0, 0, 0, 1, 1], SymmetryPredictsSeen: [0, 0, 0, 0, 1], AudibleRadius: [0, 0, 1], Heard: [0, 0, 0, 1, 0] }[r.fn];
          const args = r.args.map((a, i) => (sig && sig[i] === 1 ? a === '1' || a === 'true' : num(a)));
          try { got = P[r.fn](...args); } catch (e) { bad.push(`${r.fn}(${r.args.join(', ')}) threw ${String(e).slice(0, 80)}`); continue; }
        }
        checked++;
        const want = num(r.want);
        const g = typeof got === 'boolean' ? (got ? 1 : 0) : Number(got);
        const ok = Number.isNaN(want) ? Number.isNaN(g) : Math.abs(g - want) <= 1e-9 * Math.max(1, Math.abs(want));
        if (!ok) bad.push(`${r.fn}(${r.args.join(', ')}) = ${got}, golden ${r.want}`);
      }
      const figures = figs.map((f) => { let got = null; try { got = P.IdRung ? P.IdRung(...f.args) : null; } catch (e) { got = String(e); } return { words: f.words, want: f.want, got }; });
      return { checked, rows: rows.length, bad: bad.slice(0, 30), badCount: bad.length, noFn: [...noFn], figures };
    }, [rows, FIGURES]);
    const q = (spec) => gameRead(g.page, 'noiseReach', spec);
    const base = { act: 'footstep', gait: 'walk', crouch: false, hour: 3, rain: false };
    const reach = {};
    for (const [k, spec] of Object.entries({
      dry: { ...base, surface: 'dry_flags' },
      wet: { ...base, surface: 'wet_cobbles' },
      gravel: { ...base, surface: 'gravel' },
      metal: { ...base, surface: 'metal_deck' },
      crouch: { ...base, surface: 'dry_flags', crouch: true },
      slow: { ...base, surface: 'dry_flags', gait: 'slow_walk' },
      rain: { ...base, surface: 'dry_flags', rain: true },
      noon: { ...base, surface: 'dry_flags', hour: 12 },
    })) { const r = await q(spec); reach[k] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value; }
    rec.reach = reach;
    // The one map's sight reach (G12): LEDGER.sightReach({ light, crouch, moving }) in metres, for each light value
    // crouched and upright, moving and still. O2 ties the bot's reported reaches to it; O3's port branch ties it to
    // the port's InSight boundary.
    const sight = {};
    for (const v of Object.values(LIGHTS)) for (const crouch of [false, true]) for (const moving of [true, false]) {
      const r = await gameRead(g.page, 'sightReach', { light: v, crouch, moving });
      sight[`${v}|${crouch ? 'crouch' : 'upright'}|${moving ? 'moving' : 'still'}`] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value;
    }
    rec.sight = sight;
    const hearFor = {};
    // The hours a scene may be played at are read whole: every hour of the day for the two surfaces and two gaits.
    for (const surface of ['wet_cobbles', 'metal_deck']) for (const gait of ['walk', 'slow_walk']) for (let hour = 0; hour < 24; hour++) {
      const r = await gameRead(g.page, 'noiseReach', { act: 'footstep', surface, gait, crouch: true, hour, rain: false });
      hearFor[`${surface}|${gait}|${hour}`] = r.missing ? 'missing' : r.error ? `error: ${r.error}` : r.value;
    }
    rec.hearFor = hearFor;
    rec.portReach = await g.page.evaluate((lights) => {
      const P = window.LEDGER && window.LEDGER.perception;
      if (!P || typeof P.LightFactor !== 'function') return null;
      const det = P.constants && Number.isFinite(P.constants.DetectRangeMetres) ? P.constants.DetectRangeMetres : null;
      // 1.4.2's light values are the factor the watchers use (the doorway's 0.12 is LightFactor(0), Perception.cpp), so
      // InSight's boundary for a subject standing in a value v is DetectRangeMetres times v.
      return det === null ? null : Object.fromEntries(lights.map((v) => [v, det * v]));
    }, Object.values(LIGHTS));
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
export const clean = (r) => !!(r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
// The done panel: seen while the drill was played (after start), naming the drill and a done word not preceded by
// "not" or a nought ("not done", "completed 0" are no done panel).
const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => has(t, drill.name) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

// O1: the Stealth yard reached from the Labs menu and both drills whole, by keys, by the stubbed pad and with a
// reload mid-drill (route R).
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const menus = panelWith(r.seen, ['labs', LAB_NAME]) && panelWith(r.seen, [LAB_NAME, ...DRILLS.map((d) => d.name)]);
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  return !!(clean(r) && routeOk && menus && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill, r.panelsAtPlay || 0) && r.faults === 0);
}

// O2: each scene's out share against CS-12's figure (5 points above, 10 below), the endings adding up, the runs
// stepped for as long as the endings need, the reaction times logged as 6.11.1 says, and the control run there.
export function judgeShares(r, rules) {
  const lines = [];
  let pass = clean(r) && r.faults === 0;
  if (!clean(r)) lines.push(r.why || r.startError || r.error || `page errors ${r.pageErrors}: ${r.pageErrorFirst}`);
  let events = 0, sumMean = 0, minR = Infinity;
  for (const sc of SCENES) {
    const v = r.scenes[sc.id];
    if (!v || !v.endings) { pass = false; lines.push(`${sc.id}: no runs (${v && (v.error || (v.missing && 'no LEDGER.labBot read')) || 'not run'})`); continue; }
    const n = Object.values(v.endings).reduce((a, b) => a + b, 0);
    const out = v.endings.out || 0, share = n ? out / n : 0;
    const gap = share - sc.figure;
    const inWindow = gap <= ABOVE + 1e-9 && gap >= -BELOW - 1e-9;
    const stepped = Number.isFinite(v.steps) && v.steps >= out * OUT_MIN_STEPS;
    const counted = n === RUNS && v.runs === RUNS;
    const rx = v.reactions || {};
    if (Number.isFinite(rx.count) && Number.isFinite(rx.mean_s) && rx.count > 0) { events += rx.count; sumMean += rx.mean_s * rx.count; minR = Math.min(minR, Number.isFinite(rx.min_s) ? rx.min_s : -Infinity); }
    if (!(typeof rx.source === 'string' && rx.source.length > 0)) { pass = false; lines.push(`${sc.id}: the bot does not log which reaction values it used (6.11.1 "the build logs which it used")`); }
    // One map (G12; 6.11.1 "the same rules and the same data rows as the town"): the reaches the bot played by are
    // the map's own, read at the same inputs.
    const tie = tieReaches(sc, v.reaches, rules);
    if (!tie.ok) pass = false;
    lines.push(`${sc.id}: ${tie.line}`);
    const again = v.again ? JSON.stringify(v.again.a) === JSON.stringify(v.again.b) : true;
    if (!(inWindow && stepped && counted && again)) pass = false;
    lines.push(`${sc.id}: out ${(share * 100).toFixed(1)}% of ${n} (figure ${(sc.figure * 100).toFixed(1)}%, gap ${(gap * 100).toFixed(1)} points, window -10 to +5)${inWindow ? '' : ' OUTSIDE'}${counted ? '' : ` runs ${n}, owed ${RUNS}`}${stepped ? '' : `; ${v.steps} steps run, at least ${out * OUT_MIN_STEPS} owed for ${out} runs out`}${again ? '' : '; the same seed gave different endings'}`);
    const c = r.control[sc.id];
    if (!c || !c.endings) { pass = false; lines.push(`${sc.id}: no control run (reaction 0)`); }
    else {
      const cn = Object.values(c.endings).reduce((a, b) => a + b, 0);
      lines.push(`${sc.id} control (reaction 0): out ${cn ? ((c.endings.out || 0) / cn * 100).toFixed(1) : '?'}% of ${cn}, logged`);
      const cr = c.reactions || {};
      const zero = cr.count === 0 || (cr.mean_s === 0 && (cr.max_s === undefined || cr.max_s === 0));
      if (!zero) { pass = false; lines.push(`${sc.id}: the control run's reaction times are not 0`); }
    }
  }
  const mean = events ? sumMean / events : null;
  const rxOk = events >= REACTION.events && mean >= REACTION.meanLo && mean <= REACTION.meanHi && minR >= REACTION.min;
  if (!rxOk) pass = false;
  lines.push(`reaction times: ${events} events, mean ${mean === null ? '?' : mean.toFixed(3)} s, least ${Number.isFinite(minR) ? minR.toFixed(3) : '?'} s (owed: 1,000 or more, mean 0.2 to 0.3 s, none under 0.15 s)`);
  return { pass: !!pass, lines };
}

// O2's tie: labBot's answer carries reaches: { sight_moving_m, sight_still_m, hear_m, gait, hour } for the careful
// play (crouched) in the scene's dry weather. Each must be the map's own answer at the same inputs (within 1%):
// sightReach({ light, crouch: true, moving }) and noiseReach({ act: 'footstep', surface, gait, crouch: true, hour,
// rain: false }).
const LIGHT_OF = { doorway_dark: LIGHTS.doorway, unlit_street: LIGHTS.unlit_street, lamp: LIGHTS.lamp, day: LIGHTS.day };
export function tieReaches(sc, reaches, rules) {
  if (!reaches || typeof reaches !== 'object') return { ok: false, line: 'the bot reports no reaches (owed: sight_moving_m, sight_still_m, hear_m, gait, hour)' };
  if (!rules) return { ok: false, line: 'no rule reads to tie the bot to' };
  const [l, surface] = sc.id.split('|');
  const v = LIGHT_OF[l];
  const near = (a, b) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) <= 0.01 * Math.max(1, Math.abs(b));
  const sm = rules.sight && rules.sight[`${v}|crouch|moving`], ss = rules.sight && rules.sight[`${v}|crouch|still`];
  const hearKey = rules.hearFor && rules.hearFor[`${surface}|${reaches.gait}|${reaches.hour}`];
  // The scene's hour by its light: by day for the day scene, at night for the rest (Sighting.h: night 19:00 to 07:00).
  const night = (h) => h >= 19 || h < 7;
  const hourOk = Number.isInteger(reaches.hour) && (l === 'day' ? !night(reaches.hour) : night(reaches.hour));
  const ok = hourOk && near(reaches.sight_moving_m, sm) && near(reaches.sight_still_m, ss) && near(reaches.hear_m, hearKey);
  return { ok, line: `bot's reaches sight ${r3(reaches.sight_moving_m)}/${r3(reaches.sight_still_m)} m, hearing ${r3(reaches.hear_m)} m at ${reaches.hour}:00; the map's ${r3(sm)}/${r3(ss)} m, ${r3(hearKey)} m${ok ? '' : hourOk ? ' (DIFFER)' : ' (the hour is not the scene\'s: by day for day, at night for the rest)'}` };
}

// O3: the sight and sound map follows the town code (Reads), or a decision line says why not; and 2.2.3's figures.
export function judgeTownCode(r, decisions) {
  const g = r.golden || {};
  const lines = [];
  const figsOk = Array.isArray(g.figures) && g.figures.every((f) => f.got === f.want);
  if (g.missing) {
    // "the lab follows them, or a decision line says why not": a B6 decision line in build/DECISIONS.md naming the
    // town code's perception (Perception.h, Perception.cpp, Sighting.h or perception-golden).
    const line = decisions.split('\n').find((l) => /\bB6\b/.test(l) && /(Perception\.(h|cpp)|Sighting\.h|perception-golden)/.test(l));
    lines.push(line ? `no LEDGER.perception; decision line found: ${line.slice(0, 200)}` : 'no LEDGER.perception and no B6 decision line naming Perception.h, Perception.cpp, Sighting.h or perception-golden');
    lines.push('2.2.3 figures: not readable without LEDGER.perception (judged by the decision line\'s audit at green)');
    return { pass: !!(clean(r) && line), lines };
  }
  lines.push(`golden rows: ${g.checked} of ${g.rows} checked, ${g.badCount} disagree${g.noFn && g.noFn.length ? `; not given: ${g.noFn.join(', ')}` : ''}`);
  for (const b of g.bad || []) lines.push(b);
  for (const f of g.figures || []) lines.push(`2.2.3: ${f.words}: rung ${f.got} (owed ${f.want})`);
  // The port counts as followed only if the map's sight reach is the port's: upright and moving, sightReach at each
  // light value equals InSight's boundary, DetectRangeMetres times the light factor (Perception.cpp InSight; the light
  // values of 1.4.2 are that factor).
  let mapOk = !!r.portReach;
  for (const v of Object.values(LIGHTS)) {
    const m = r.sight && r.sight[`${v}|upright|moving`], want = r.portReach && r.portReach[v];
    const ok = typeof m === 'number' && typeof want === 'number' && Math.abs(m - want) <= 0.01 * Math.max(1, want);
    if (!ok) mapOk = false;
    lines.push(`the map's sight reach at light ${v}, upright and moving: ${r3(m)} m; the port's InSight boundary ${r3(want)} m${ok ? '' : ' (DIFFER)'}`);
  }
  return { pass: !!(clean(r) && g.checked === g.rows && g.badCount === 0 && figsOk && mapOk), lines };
}

// O4: the noise reach by act, surface, hour and weather.
export function judgeReach(r) {
  const x = r.reach || {}, lines = [];
  const num = (k) => (typeof x[k] === 'number' && Number.isFinite(x[k]) ? x[k] : null);
  const dry = num('dry');
  const ratio = (k) => (dry && num(k) !== null ? num(k) / dry : null);
  const near = (v, w, tol) => v !== null && Math.abs(v - w) <= tol;
  const checks = [
    ['walking footstep at 03:00 on dry flags about 3.6 m', near(dry, REACH.dryFlags3am, REACH.dryFlags3am * REACH.about), dry],
    ['wet cobbles a quarter more (x1.25)', near(ratio('wet'), REACH.wet, REACH.ratioTol), ratio('wet')],
    ['gravel 1.7 times', near(ratio('gravel'), REACH.gravel, REACH.ratioTol), ratio('gravel')],
    ['a metal deck about twice (1.8 to 2.2)', ratio('metal') !== null && ratio('metal') >= REACH.metalLo && ratio('metal') <= REACH.metalHi, ratio('metal')],
    ['crouched halves it', near(ratio('crouch'), REACH.half, REACH.ratioTol), ratio('crouch')],
    ['slow walking halves it', near(ratio('slow'), REACH.half, REACH.ratioTol), ratio('slow')],
    ['rain halves it', near(ratio('rain'), REACH.half, REACH.ratioTol), ratio('rain')],
    ['at noon nothing', num('noon') === 0, x.noon],
  ];
  for (const [w, ok, v] of checks) lines.push(`${ok ? 'ok' : 'NO'}: ${w} (${typeof v === 'number' ? r3(v) : v})`);
  return { pass: !!(clean(r) && checks.every((c) => c[1])), lines };
}

// O5: heard as the rule hears it: in the noisy-floor drill's run by keys, steps named step.<surface>.<gait> from
// data/sounds.json, the deck (surf_iron) and the wet cobbles (surf_wet) both heard in one gait (in the same weather,
// owed by the drill), the deck at least 3 dB louder, and the gap within 1 dB of the map's own reach ratio,
// 20 log10(noiseReach on the deck / on wet cobbles) (SND-07 Test A: the level matches the reach function within 1 dB;
// level follows reach as amplitude, audio.js's loudness = reach / 10).
export const LEVEL_DB_TOL = 1;
export function judgeHeard(r, rows, rules) {
  if (!r) return { pass: false, steps: [], pairs: [], why: 'no run' };
  const steps = Object.keys(r.seen.levels).filter((n) => /^step\./.test(n));
  const parsed = steps.map((n) => n.split('.'));
  const valid = parsed.length > 0 && parsed.every((p) => p.length === 3 && rows.surfaces.includes(p[1]) && rows.gaits.includes(p[2]));
  const x = (rules && rules.reach) || {};
  const ratio = typeof x.metal === 'number' && typeof x.wet === 'number' && x.wet > 0 ? x.metal / x.wet : null;
  const want = ratio ? +(20 * Math.log10(ratio)).toFixed(1) : null;
  const pairs = rows.gaits.map((gait) => ({ gait, deck: r.seen.levels[`step.surf_iron.${gait}`], wet: r.seen.levels[`step.surf_wet.${gait}`] })).filter((p) => p.deck !== undefined && p.wet !== undefined)
    .map((p) => ({ ...p, over: +(p.deck - p.wet).toFixed(1), want }));
  const ok = pairs.length > 0 && pairs.every((p) => p.over >= DECK_OVER_WET_DB && want !== null && Math.abs(p.over - want) <= LEVEL_DB_TOL);
  return { pass: !!(clean(r) && valid && ok), steps, pairs, reachRatio: ratio };
}

// O6: the light cue at the frame's corners. In the light-and-dark drill's run by keys, every 60 steps, the light on
// Frank and the corners' brightness with the cue and with it switched off: the drill shows the doorway (0.12), the
// unlit street (0.25) and the lamp (0.7) at least; the cue's darkening of the corners never greater in a lighter value
// than in a darker one by more than 0.02 (means by value); and at the doorway at least 0.05 more than under the lamp.
export const CUE_STEP = 0.05, CUE_SLACK = 0.02;
export function judgeCue(r) {
  const s = (r.seen && r.seen.light) || [];
  const lines = [];
  if (r.seen && r.seen.lightMissing) lines.push(r.seen.lightMissing);
  const by = {};
  for (const k of Object.keys(LIGHTS)) by[k] = s.filter((x) => Math.abs(x.light - LIGHTS[k]) <= LIGHT_NEAR && typeof x.darkening === 'number').map((x) => x.darkening);
  const mean = (a) => (a.length ? a.reduce((p, q) => p + q, 0) / a.length : null);
  const m = Object.fromEntries(Object.entries(by).map(([k, a]) => [k, mean(a)]));
  const seenAll = ['doorway', 'unlit_street', 'lamp'].every((k) => m[k] !== null);
  const order = Object.keys(LIGHTS).filter((k) => m[k] !== null).sort((a, b) => LIGHTS[a] - LIGHTS[b]);
  let mono = true;
  for (let i = 1; i < order.length; i++) if (m[order[i]] > m[order[i - 1]] + CUE_SLACK) mono = false;
  const step = m.lamp !== null && m.doorway !== null ? m.doorway - m.lamp : null;
  lines.push(`samples ${s.length}; the cue's darkening of the corners by light: ${order.map((k) => `${k} ${m[k].toFixed(3)} (${by[k].length})`).join(', ') || 'none'}; doorway over lamp ${step === null ? '?' : step.toFixed(3)}`);
  return { pass: !!(clean(r) && seenAll && mono && step !== null && step >= CUE_STEP), lines, means: m };
}

// O7: every drill start's drawn scene carries C5's grime and C6's wet rows.
export function judgeScene(r) {
  const s = r.startScene || {}, lines = [];
  const lk = s.look || {}, sf = lk.surfaces;
  // pieces above 0: a lab drawn outside the root surfacesWithout reads would count nothing and pass empty lists.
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

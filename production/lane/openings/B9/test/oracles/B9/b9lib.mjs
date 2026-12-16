// B9's shared oracle plumbing (STAGE-1-PROMPT heading 5 B9 "The labs page"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by a verifier opening B9 ahead of the build (16 December 2026, production/lane/openings/B9). Read-only to
// the builder.
//
// The game is built in its editions by the game's own build (build.mjs --edition E, owed by B9: 6.11.1 "A build flag
// sets it") and opened as A1 to B1's oracles open it (A1's openGame: the harness's reads and monitors installed
// before the game loads). The builder's labs-page driver (test/drivers/labs-page/start.mjs, COVERAGE-1.csv's driver
// column for the labs-page row) starts each drill from the page as it opens, by keys; the oracle watches every door
// call, reads the screen itself, reads the page's own marks itself and takes the pictures itself.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const LOGS = process.env.B9_LOG_DIR || join(tmpdir(), 'ledger-oracles-B9');
export const DRIVER = join(REPO, 'test', 'drivers', 'labs-page', 'start.mjs');

// 6.11.1 "The Labs menu lists five labs: Walking and camera, the Driving yard, the Fight ring, the Stealth yard and
// the Gun range."
export const LABS = ['Walking and camera', 'Driving yard', 'Fight ring', 'Stealth yard', 'Gun range'];
// B9 Finish "every drill starts": every drill of the five labs. The ids are COVERAGE-1.csv's rows of kind "lab
// drill" (29 rows, as FINISH-1 section 5 counts them), read at run time, and 6.11.2's two walking drills with no
// coverage row (Doors and prompts, Camera re-centre), known by name: 31 drills.
export const NAMED_ONLY = ['Doors and prompts', 'Camera re-centre'];
export function drills() {
  const csv = readFileSync(join(REPO, 'production', 'lane', 'build-plan', 'COVERAGE-1.csv'), 'utf8').split('\n');
  const head = csv[0].split(',');
  const iId = head.indexOf('id'), iKind = head.indexOf('kind');
  const ids = [];
  for (const line of csv.slice(1)) {
    const c = line.split(',');
    if (c[iKind] === 'lab drill' && /^LAB-[A-Z0-9-]+$/.test(c[iId])) ids.push(c[iId]);
  }
  return [...ids.map((id) => ({ id, name: null })), ...NAMED_ONLY.map((name) => ({ id: null, name }))];
}
// The four editions (6.11.1 "Who sees the labs": his builds, the published labs page, the friends' build, the
// release; "A build flag sets it"). "his" is the build with no flag, the DIST every other oracle is given.
export const EDITIONS = ['labs', 'friends', 'release'];
// 60 logic steps a real second on the stepped clock (A1).
export const STEPS_PER_SECOND = 60;
// The page opened with no launch call (O1): how long the oracle waits in real time for the page to show Labs by
// itself. A1's launch on load and the page's opening (8.11.1 "page open to title 5 s") on the cloud's software
// renderer, which A1-O11 measured well inside this.
export const OPEN_WAIT_MS = 30000;
// B9 Finish: "at each lab's drill start and every 30 ticks of its first 300, a screenshot decoded at 160 by 90 has a
// near-black share at or under 0.9 at black_level 24 (C5-O4's bar)": 11 pictures, at ticks 0, 30, ..., 300.
export const LOOK_AT = Array.from({ length: 11 }, (_, i) => i * 30);
// keyframe-rubric.json's frozen thresholds: a picture is black when the share of pixels whose brightest channel is at
// or under black_level (24) is above near_black_max (0.9); up to shots (12) screenshots shot_gap_ms (250) apart, the
// first that is neither one flat colour nor 98% near black kept, as harness/keyframes.mjs takes them.
const RUBRIC = JSON.parse(readFileSync(join(HARNESS, 'keyframe-rubric.json'), 'utf8'));
export const T = { ...RUBRIC.thresholds, shots: RUBRIC.count.shots, gap: RUBRIC.count.shot_gap_ms };
// The Finish's bar: near_black_max 0.9 at black_level 24 (keyframe-rubric.json's thresholds, C5-O4's bar).
export const LAB_NEAR_BLACK_MAX = T.near_black_max;
// The harness's cap on one driver call (not a criterion of the step): two real minutes of play to reach a drill.
export const START_CAP_STEPS = 2 * 60 * STEPS_PER_SECOND;
// A lab's drill and lab ids: what a friends' or release build must not carry (6.11.1 "no route into a lab").
export const LAB_ID = /\bLAB-(WALK|DRIVE|FIGHT|RING|STEALTH|GUN|RANGE)\b|data-drill/i;

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
const errText = (e) => String((e && e.message) || e).slice(0, 300);

// ---------- the editions ----------
// Builds one edition with the game's own build from this tree and the ready-made start (build.mjs's default, or
// LEDGER_READY_START). Returns { dir, ok, line } and never judges.
export function buildEdition(edition, root = join(tmpdir(), 'ledger-b9-editions')) {
  const dir = join(root, edition);
  // a clean folder each time: nothing from an earlier build is judged as this edition
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  try {
    const line = execFileSync('node', [join(REPO, 'build.mjs'), '--out', dir, '--edition', edition], { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 600000 }).trim().split('\n').pop();
    return { edition, dir, ok: existsSync(join(dir, 'index.html')) && existsSync(join(dir, 'ledger.js')), line: line.slice(0, 300) };
  } catch (e) {
    return { edition, dir, ok: false, line: errText((e.stdout || '') + ' ' + (e.stderr || '') || e) };
  }
}
// The static half of "no route into a lab": every text file the edition ships (the page, the bundle, any data
// beside them) carries no lab or drill id.
export function labIdsIn(dir, rel = '') {
  const found = [];
  for (const f of readdirSync(join(dir, rel))) {
    const r = rel ? `${rel}/${f}` : f;
    if (statSync(join(dir, r)).isDirectory()) { found.push(...labIdsIn(dir, r)); continue; }
    if (!/\.(js|mjs|cjs|html|htm|json|txt|css)$/i.test(f) || /^people/.test(f)) continue;
    const m = readFileSync(join(dir, r), 'utf8').match(new RegExp(LAB_ID.source, 'gi'));
    if (m) found.push(`${r}: ${[...new Set(m)].slice(0, 5).join(' ')} (${m.length})`);
  }
  return found;
}

async function screenWords(g) {
  const s = await g.door.screen();
  const panels = (s.panels || []).map(panelText);
  const prompts = (s.prompts || []).map((p) => (p.control || '') + ' ' + (p.text || ''));
  return { panels, prompts, near: s.nearBlackShare };
}
const bodyWords = (g) => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 4000));
// The page's own drill marks (owed: data-drill on every drill entry and on the running drill's bar), read from the
// page by the oracle, never by a driver.
const drillMarks = (g) => g.page.evaluate(() => [...document.querySelectorAll('[data-drill]')].filter((e) => {
  const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0;
}).map((e) => ({ id: e.getAttribute('data-drill'), running: e.hasAttribute('data-drill-running'), text: (e.innerText || '').replace(/\s+/g, ' ').slice(0, 200) })));

// ---------- O1: the page opens to Labs ----------
// The labs edition opened with no launch call and no press: what it shows by itself after OPEN_WAIT_MS, then the
// same page launched on the seed by the door.
export async function openRun(dist, seed) {
  const rec = { seed };
  const g = await openGame(dist, { seed, launch: false, log: join(LOGS, `open-${seed}.jsonl`) });
  try {
    let seen = null;
    const until = Date.now() + OPEN_WAIT_MS;
    while (Date.now() < until) {
      const w = await screenWords(g);
      if (w.panels.some((p) => has(p, 'labs'))) { seen = w; break; }
      await new Promise((r) => setTimeout(r, 500));
    }
    rec.onLoad = seen || (await screenWords(g));
    rec.onLoadBody = await bodyWords(g);
    rec.onLoadMarks = await drillMarks(g);
    const launched = await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 });
    rec.launched = !!(launched && launched.ok === true);
    rec.build = launched && launched.build;
    await g.door.tick({ steps: 30 });
    rec.afterLaunch = await screenWords(g);
    rec.afterLaunchBody = await bodyWords(g);
  } catch (e) {
    rec.error = errText(e);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}
// A Labs panel: carries "Labs" and the five labs, and calls none of them not built.
export function labsPanel(panels) {
  return panels.some((p) => has(p, 'labs') && LABS.every((l) => has(p, l)) && !/not built/i.test(p));
}
export function judgeOpen(r) {
  return !!(!r.error && r.pageErrors === 0 && r.onLoad && labsPanel(r.onLoad.panels) && r.launched && labsPanel(r.afterLaunch.panels));
}

// ---------- O2 and O4: every drill starts, and its picture ----------
async function loadDriver() {
  if (!existsSync(DRIVER)) return { why: 'no driver at test/drivers/labs-page/start.mjs' };
  const mod = await import(pathToFileURL(DRIVER).href);
  if (typeof mod.start !== 'function') return { why: 'test/drivers/labs-page/start.mjs has no start export' };
  return { mod };
}
// A watched door: every press logged by device, the driver's ticks capped.
async function watchedDoor(g, devices, route) {
  let ticked = 0;
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { devices[a.device] = (devices[a.device] || 0) + 1; return g.door.press(a); };
  // The drill is reached from the page as it opens, by presses: a driver's launch, save or restore is refused.
  for (const c of ['launch', 'save', 'restore']) base[c] = async () => { devices.refused = (devices.refused || 0) + 1; throw new Error(`the labs-page driver may not call ${c}`); };
  base.tick = async (a = {}) => {
    const n = Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1;
    ticked += n;
    if (ticked > START_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${START_CAP_STEPS} steps`);
    return g.door.tick(a);
  };
  if (route !== 'P') return { door: Object.freeze(base), steps: () => ticked, applied: () => null };
  // Route P (the block's Routes; 4.5 point 3): the driver's keys sent as VERB-BOOK's pad presses, untold.
  const { perturb } = await import(join(HARNESS, 'perturb.mjs'));
  const { door, applied } = perturb(base, { route: 'P' });
  return { door: Object.freeze({ ...door }), steps: () => ticked, applied };
}
// The screenshot's pixels (keyframes.mjs's measure, on a 160 by 90 draw of it).
async function pagePixels([b64, blackLevel]) {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
  const c = new OffscreenCanvas(160, 90), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0, 160, 90);
  const d = x.getImageData(0, 0, 160, 90).data;
  let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    if (Math.max(d[i], d[i + 1], d[i + 2]) <= blackLevel) dark++;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += l; sq += l * l;
  }
  const mean = sum / n;
  return { nearBlack: +(dark / n).toFixed(4), lumaStd: +Math.sqrt(Math.max(0, sq / n - mean * mean)).toFixed(2) };
}
async function picture(g, file) {
  let px = null;
  for (let i = 0; i < T.shots; i++) {
    const png = await g.page.screenshot({ type: 'png' });
    px = await g.page.evaluate(pagePixels, [png.toString('base64'), T.black_level]);
    if (px.lumaStd >= 0.5 && px.nearBlack < 0.98) break;
    await new Promise((r) => setTimeout(r, T.gap));
  }
  if (file) { try { await g.page.screenshot({ path: file, type: 'jpeg', quality: 70 }); } catch { /* the record keeps the numbers */ } }
  return px;
}
// The drawn scene at the drill's start (6.11.1 "Lab grime and wet-row measure"): look({ surfaces: true }) (5.12.5's
// surfacesWithout on the lab's root with the drawn scene, the function C5's S line uses) and wet() (C6's read: every
// lit material drawn, with its 5.12.1 wet row), beside the oracle's own walk of the drawn scene for every lit
// material (as B6-O7).
async function startScene(page) {
  const look = await page.evaluate(() => { try { return window.LEDGER && typeof window.LEDGER.look === 'function' ? window.LEDGER.look({ surfaces: true }) : { missing: true }; } catch (e) { return { error: String((e && e.message) || e).slice(0, 300) }; } });
  const wet = await page.evaluate(() => { try { return window.LEDGER && typeof window.LEDGER.wet === 'function' ? window.LEDGER.wet() : { missing: true }; } catch (e) { return { error: String((e && e.message) || e).slice(0, 300) }; } });
  const drawn = await page.evaluate(() => {
    const L = window.LEDGER, scene = L && L.scene;
    if (!scene || typeof scene.traverseVisible !== 'function') return null;
    const out = new Map();
    const LIT = /^(MeshStandardMaterial|MeshPhysicalMaterial|MeshLambertMaterial|MeshPhongMaterial)$/;
    scene.traverseVisible((o) => {
      if (!o.isMesh) return;
      for (const m of [].concat(o.material || [])) if (m && LIT.test(m.type) && !out.has(m.uuid)) out.set(m.uuid, { uuid: m.uuid, name: m.name || o.name || m.type });
    });
    return [...out.values()];
  });
  const sf = look && look.surfaces;
  return { look: sf ? { surfaces: { pieces: sf.pieces, without_grime: (sf.without_grime || []).slice(0, 20), without_macro_row: (sf.without_macro_row || []).slice(0, 20), elsewhere: sf.elsewhere || null } } : look, wet: wet && Array.isArray(wet.materials) ? { materials: wet.materials.map((m) => ({ uuid: m.uuid, kind: m.kind, wetRow: m.wetRow })) } : wet, drawn };
}

// One drill started from the labs edition as it opens: the driver's start by keys, then LOOK_AT steps with no input,
// the picture and the scene read at each. Returns the record; never judges.
export async function startDrill(dist, seed, drill, pics, route = null) {
  const label = drill.id || drill.name;
  const g = await openGame(dist, { seed, log: join(LOGS, `drill-${label.replace(/\W+/g, '_')}-${seed}-${route || 'keys'}.jsonl`) });
  const rec = { seed, drill: label, route, driver: false, devices: {} };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    rec.build = g.launched && g.launched.build;
    const { mod, why } = await loadDriver();
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, rec.devices, route);
    try { await mod.start(w.door, { seed, drill: drill.id, name: drill.name }); } catch (e) { rec.startError = errText(e); }
    rec.startSteps = w.steps();
    rec.applied = w.applied();
    rec.control = await g.door.control();
    const words = await screenWords(g);
    rec.resetShown = words.prompts.some((p) => has(p, 'reset')) || words.panels.some((p) => has(p, 'reset'));
    rec.marks = await drillMarks(g);
    rec.scene = await startScene(g.page);
    rec.looks = [];
    let at = 0;
    for (const n of LOOK_AT) {
      await g.door.tick({ steps: n - at }); at = n;
      const s = await g.door.screen();
      const px = await picture(g, pics ? join(pics, `${label}-${seed}-${n}.jpg`) : null);
      rec.looks.push({ step: n, nearBlack: px && px.nearBlack, lumaStd: px && px.lumaStd, readBack: s.nearBlackShare });
    }
    rec.controlAfter = await g.door.control();
    rec.marksAfter = await drillMarks(g);
    // FINISH-1 section 5: the published page has "a Reset button and a notes box". The drill's pause (Escape, 6.11.1)
    // draws the notes box, data-door="notes".
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 6 });
    rec.notesBox = await g.page.evaluate(() => [...document.querySelectorAll('[data-door="notes"]')].some((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }));
    rec.faults = (await g.page.evaluate(() => window.__mon.snapshot()).then((s) => (s.faults || []).length));
  } catch (e) {
    rec.error = errText(e);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}
const clean = (r) => !r.error && !r.why && !r.startError && r.pageErrors === 0 && r.launched;
// The running drill's own mark: an element marked data-drill="<id>" and data-drill-running, drawn, naming the drill
// asked for (its coverage id; for 6.11.2's two drills with no row, a running mark whose words carry the name).
// Exactly one drawn running mark: a page marking every id as running starts no drill in particular.
function runningMark(marks, r, drill) {
  const run = (marks || []).filter((m) => m.running);
  return run.length === 1 && (drill.id ? run[0].id === drill.id : has(run[0].text, drill.name));
}
export function judgeStart(r, drill) {
  // By keys alone (heading 2), or on route P every press the game got was a pad press and the route was applied.
  const keysOnly = r.route === 'P'
    ? !!(r.applied && r.applied.complete !== false) && r.devices.pad > 0 && !(r.devices.keyboard > 0) && !(r.devices.mouse > 0)
    : r.devices.keyboard > 0 && !(r.devices.pad > 0) && !(r.devices.mouse > 0);
  if (r.devices.refused > 0) return false;
  const inPlay = r.control && r.control.movesFrank && !r.control.paused && r.controlAfter && !r.controlAfter.paused;
  return !!(clean(r) && keysOnly && inPlay && r.resetShown && r.notesBox && runningMark(r.marks, r, drill) && runningMark(r.marksAfter, r, drill) && r.faults === 0);
}
// O4: no lab frame black (Finish: at the drill start and every 30 ticks of its first 300, near-black share at or under
// 0.9). The luma spread is recorded, not judged.
// O6: the read-only sweep (Finish: "re-runs each lab's grime and wet-row check at every lab's first drill start, with
// no fixes at B9"): judgeGrime and judgeWet over each lab's first drill; a failure is a finding on that lab's own step.
export function judgeBlack(r) {
  return !!(clean(r) && r.looks && r.looks.length === LOOK_AT.length && r.looks.every((l) => typeof l.nearBlack === 'number' && l.nearBlack <= LAB_NEAR_BLACK_MAX));
}
export function judgeGrime(r) {
  const sf = r.scene && r.scene.look && r.scene.look.surfaces;
  // pieces above 0: a lab drawn outside the root surfacesWithout reads would count nothing and pass empty lists.
  // what is drawn outside the root is judged too ("every lab's materials and props"): any count there fails.
  const elsewhere = sf && sf.elsewhere && typeof sf.elsewhere === 'object' ? Object.values(sf.elsewhere).reduce((a, v) => a + (typeof v === 'number' ? v : Array.isArray(v) ? v.length : 0), 0) : 0;
  return !!(sf && sf.pieces > 0 && Array.isArray(sf.without_grime) && Array.isArray(sf.without_macro_row) && sf.without_grime.length === 0 && sf.without_macro_row.length === 0 && elsewhere === 0);
}
export function judgeWet(r) {
  const s = r.scene || {}, wet = s.wet || {};
  if (!Array.isArray(wet.materials) || !Array.isArray(s.drawn) || !s.drawn.length) return { pass: false, bad: [wet.missing ? 'no LEDGER.wet() read (C6)' : 'no lit material drawn or no wet() list'] };
  const byId = new Map(wet.materials.map((m) => [m.uuid, m]));
  const bad = [];
  for (const d of s.drawn) {
    const m = byId.get(d.uuid);
    if (!m) { bad.push(`${d.name}: not listed`); continue; }
    const w = m.wetRow;
    // C6-O1's ranges: darkening, vertical wetness and beads in 0 to 1, roughness multiplier in (0, 1]; glass 0, 1, 0, 0.
    const ok = Array.isArray(w) && w.length === 4 && w.every(Number.isFinite) && w[0] >= 0 && w[0] <= 1 && w[1] > 0 && w[1] <= 1 && w[2] >= 0 && w[2] <= 1 && w[3] >= 0 && w[3] <= 1;
    if (!ok) bad.push(`${d.name}: wet row ${JSON.stringify(w)}`);
    if (ok && m.kind === 'glass' && JSON.stringify(w) !== '[0,1,0,0]') bad.push(`${d.name}: glass row ${JSON.stringify(w)}`);
  }
  return { pass: bad.length === 0, bad: bad.slice(0, 8) };
}

// ---------- O3: who sees the labs ----------
// An edition launched on the seed: the title's words, every panel, and the page's drill marks, before any press.
export async function titleRun(dist, seed, edition) {
  const rec = { seed, edition };
  const g = await openGame(dist, { seed, log: join(LOGS, `title-${edition}-${seed}.jsonl`) });
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    await g.door.tick({ steps: 30 });
    rec.words = await screenWords(g);
    rec.body = await bodyWords(g);
    rec.marks = await drillMarks(g);
  } catch (e) {
    rec.error = errText(e);
  } finally {
    rec.pageErrors = g.errors.length;
    await g.close();
  }
  return rec;
}
const saysLabs = (r) => /\blabs\b/i.test(r.body || '') || (r.words && r.words.panels.some((p) => has(p, 'labs')));
// His build: Labs on the title screen. Friends' and release: launched clean, no Labs word, no drill mark, and no lab
// or drill id anywhere in what the edition ships (a lab left in the bundle behind a hidden entry is still a route:
// a flag flipped in the page, a key or a link reaches it; 6.11.1 "no route into a lab").
export function judgeHis(r) { return !!(!r.error && r.launched && r.pageErrors === 0 && saysLabs(r)); }
export function judgeHidden(r, ids) { return !!(!r.error && r.launched && r.pageErrors === 0 && !saysLabs(r) && !(r.marks || []).length && ids.length === 0); }

// ---------- O5: the row asking for his notes ----------
// B9 Finish: "the row asking for about 20 minutes on his pad and his notes is open in
// production/approvals/needs-you/items.json (BUILD-METHOD 4.5), its text naming the labs page link". The link is the
// published labs page, build/STATE.json's lab_notes.page (verify.md: "with lab_notes.page_up set"), a claude.ai
// artifact link.
export function needsYou() {
  try { return JSON.parse(readFileSync(join(REPO, 'production', 'approvals', 'needs-you', 'items.json'), 'utf8')).items || []; } catch (e) { return { error: errText(e) }; }
}
export function labNotes() {
  try { return JSON.parse(readFileSync(join(REPO, 'build', 'STATE.json'), 'utf8')).lab_notes || {}; } catch (e) { return { error: errText(e) }; }
}
const ARTIFACT = /^https:\/\/claude\.ai\/(code\/)?artifact\/[A-Za-z0-9_-]+$/;
export function judgeRow(items, n) {
  const page = n && n.page;
  if (!Array.isArray(items) || !page || !ARTIFACT.test(page) || !Number.isFinite(Date.parse(n.page_up || ''))) return { pass: false, item: null };
  const words = (it) => [it.title, it.text, ...(Array.isArray(it.why) ? it.why : [it.why]), ...(Array.isArray(it.steps) ? it.steps : [])].filter(Boolean).join(' ');
  const item = items.find((it) => it.state === 'open' && /\b20 minutes\b/i.test(words(it)) && /\bpad\b/i.test(words(it)) && /\bnotes\b/i.test(words(it))
    && (words(it).includes(page) || (it.links || []).some((l) => l && l.url === page)));
  return { pass: !!item, item: item ? item.id : null };
}

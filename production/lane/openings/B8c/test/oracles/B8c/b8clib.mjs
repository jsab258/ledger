// B8c's shared oracle plumbing (STAGE-1-PROMPT heading 5 B8c "Crews, flanks and the hunt"; BUILD-METHOD 4.4, 4.5,
// 4.12). Written by the verifier session opening B8c ahead of the build (production/lane/openings/B8c, 16 December
// 2026). Read-only to the builder.
//
// The game is opened as A1 to B6's oracles open it (A1's openGame: the harness reads and monitors installed before
// the game loads). The builder's drill drivers (test/drivers/lab-range/<drill>.mjs, COVERAGE-1.csv's driver column)
// bring the game from the title into a drill of the Gun range by keys and play it whole; the oracle watches every
// door call and reads the screen itself. The pad runs are the harness's route P and the reload mid-drill its route
// R (harness/perturb.mjs), applied under the driver, untold. The rule's own runs (the lab bot's runs of each case)
// are read through LEDGER.labBot, and every verdict is worked out here from the events and positions it reports,
// never from a verdict the game gives: who was held, whether a gap was open, how near a friend stood to a line of
// fire, when a hunt ended. LEDGER.sees and LEDGER.coverBetween (the one sight map and the cover rows, G12, CS-37)
// are asked about places the runs report, so a run cannot claim a sight or a line the map would not give.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS, worldRecord } from '../A1/lib.mjs';
import { routeWindow } from '../B1/b1lib.mjs';
import { judgeScene } from '../B6/b6lib.mjs';
export { judgeScene };
export { SEEDS, REPO, routeWindow };
export const LOGS = process.env.B8C_LOG_DIR || join(tmpdir(), 'ledger-oracles-B8c');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-range');

// 6.11.1: the Labs menu's fifth lab is the Gun range (data/labs.json LAB-GUN); 6.11.6 names B8c's three drills:
// "A pinned man and a flanker", "Counting shots", "A hunted man" (COVERAGE-1.csv LAB-RANGE-PINNED-FLANKER,
// LAB-RANGE-COUNTING-SHOTS, LAB-RANGE-HUNTED-MAN).
export const LAB_ID = 'LAB-GUN';
export const LAB_NAME = 'Gun range';
// The lab bot's lab argument: 'LAB-RANGE', the drills' prefix, as B8b's oracles (opened the same day) ask it; LAB_ID
// stays data/labs.json's id for the range.
export const BOT_LAB = 'LAB-RANGE';
export const DRILLS = [
  { file: 'pinnedflanker', name: 'A pinned man and a flanker', id: 'LAB-RANGE-PINNED-FLANKER' },
  { file: 'countingshots', name: 'Counting shots', id: 'LAB-RANGE-COUNTING-SHOTS' },
  { file: 'huntedman', name: 'A hunted man', id: 'LAB-RANGE-HUNTED-MAN' },
];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1; 8.11.2)
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes
const DT = 1 / STEPS_PER_SECOND;
// Float slack on a time read off the 1/60 s clock: one step.
export const STEP_SLACK_S = DT + 1e-9;

// 6.11.6 Gunfight pass: "the five new drills are tested by those parts' tests (B: the lab's careful bot, 2,000 runs
// a drill where a share is checked, the simulator's own count ...)". CS-38's "7 of 10" and CS-41's "6 of 10" are
// shares, so they are counted over 2,000 runs; the other B lines are every-run lines, counted over 10 runs as the
// parts write them.
export const SHARE_RUNS = 2000;
export const LINE_RUNS = 10;
// CS-38 Test B: "two armed men against a pinned target reach a flanking place within 20 s in at least 7 runs of 10".
export const FLANK = { within_s: 20, share: 0.7 };
// CS-41 Test B: "a hidden Frank who stays still in a dark doorway and makes no sound is not found in 120 s in at
// least 6 runs of 10"; "after 120 real s (first value)".
export const HUNT = { span_s: 120, share: 0.6 };
// CS-40: "each a shout at its reach on the sound map (35 m by day, twice at night)"; Test B "the leader's 'Go round'
// is heard at Frank's place 30 m off by day". The 40 m control (not heard by day) is the verifier's: past the 35 m
// reach, so a shout heard at any range fails it.
export const SHOUT = { day_reach_m: 35, heard_at_m: 30, control_m: 40, near_m: 0.5 };
// CS-40 Test B "after Frank's sixth shot a man at press rushes within 1 s".
export const RUSH_WITHIN_S = 1;
// CS-40 Test B "with Frank holding his sixth back, nobody rushes": watched for at least 10 s after his fifth shot
// (the verifier's window: five times the cover-fire rhythm of 1.5 s and more than twice CS-39's 3.6 s).
export const HOLD_BACK_WATCH_S = 10;
// CS-40 "Nobody fires with a friend within 1 m of his line (first value) unless he is at keep-down and firing
// without looking".
export const FRIEND_LINE_M = 1;
// CS-38 "He goes only in a gap he can read: a reload he sees, a click he hears, the shooter pinned (CS-39), or under a
// friend's covering fire (CS-40)"; CS-40 covering fire "every 1.5 s while his friend is in the open". In B8c's cases
// the shooter the men dash from is Frank, and CS-39 gives the player no fear term ("a near miss on Frank is a flinch
// instead"), so Frank is never pinned: a dash's gap is a reload, a click or covering fire, and "held" (CS-38: "pinned,
// or kept covered by a friend's fire") is a friend's covering fire at Frank.
export const GAPS = ['reload', 'click', 'cover'];
export const COVER_EVERY_S = 1.5;
// The day, for "by day" (CS-40 Test B): 07:00 to 19:00, the night being 19:00 to 07:00 by the town code's Sighting.h
// as B6's oracles read it.
export const DAY = { from: 7, until: 19 };
// O2's check of a reported flanking place against the flanker's own sampled position (samples every 0.5 s; he holds
// the place once there): within 1 m.
export const PLACE_NEAR_M = 1;
// Orders are compared by their letters alone ("Go round!" and "go round" are the same order).
export const orderIs = (o, words) => String(o || '').toLowerCase().replace(/[^a-z]/g, '') === words.toLowerCase().replace(/[^a-z]/g, '');
// CS-41 "the hunt ends ... when a constable or a police car is seen or heard": "at once" (Test S) read as within
// 100 ms, 6 steps (1.1.1 ER-INPUT-01 and 6.6's answer time, as B1's ANSWER).
export const AT_ONCE_STEPS = 6;
// CS-41 "A footstep ... inside a hunter's hearing turns him to it": turned within 1 s, facing within 1 m of the step's
// place (the verifier's: 6.11.1's careful reaction of 0.25 s with ample room for the turn itself).
export const TURN = { within_s: 1, near_m: 1 };
// CS-41 roles: "one man to watch the ways out ... and one or two to search it".
// The rule's values (tune.json rows from GUNFIGHT-RULES-2026-12.md, each with its source text's number).
export const ROWS = [
  { key: 'gunfight.dash_rise_s', value: 0.5, src: 'CS-38 "0.5 s to rise from a crouch"' },
  { key: 'gunfight.flank_max_path_m', value: 40, src: 'CS-38 "giving up past 40 m"' },
  { key: 'gunfight.flank_max_s', value: 20, src: 'CS-38 "or 20 s"' },
  { key: 'gunfight.covering_fire_every_s', value: 1.5, src: 'CS-40 "every 1.5 s"' },
  { key: 'gunfight.no_fire_friend_line_m', value: 1, src: 'CS-40 "within 1 m of his line"' },
  { key: 'gunfight.hunt_max_real_s', value: 120, src: 'CS-41 "after 120 real s"' },
  { key: 'gunfight.hunt_war_times', value: 2, src: 'CS-41 "twice at War"' },
  { key: 'noise.reach_day_m.shout', value: 35, src: 'CS-40 "35 m by day"' },
];
// 6.11.1 "each with its source label: 'simulator first value', 'design value' or, once measured, 'measured'";
// 6.11.6 "the armed men's numbers ... are rows in tune.json labelled 'design value' until the loops retune them".
export const SOURCE_LABELS = ['simulator first value', 'design value', 'measured'];
// How many runs' positions are put to the sight map (S1) and places to the cover rows: the first of each seed.
export const SIGHT_RUNS = 20;
export const PLACE_RUNS = 50;

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));
export const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
export const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const pt = (p) => !!p && num(p.x) && num(p.y);
const obj = (x) => !!x && typeof x === 'object';
const resultsOf = (c) => ((c && Array.isArray(c.results)) ? c.results.filter(obj) : []);
const distPts = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// Distance from point p to the segment a-b (metres, the map plane).
export function segDist(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
  const t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2)) : 0;
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-range/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-range/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-range/${drill.file}.mjs has no default export` };
  return { mod };
}

export async function gameRead(page, name, arg) {
  return page.evaluate(([n, a]) => {
    const L = window.LEDGER;
    if (!L || typeof L[n] !== 'function') return { missing: true };
    try { return { value: L[n](a) }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; }
  }, [name, arg === undefined ? null : arg]);
}

// A watched door, as B1's and B6's: every press logged by device, the driver's ticks capped, and every 10 driver
// steps (and at the end) the oracle reads the screen itself. route: null, 'P' or 'R' (R's window from the same
// drill's run by keys, B1's routeWindow, amended at B1 by B-183).
async function watchedDoor(g, seed, route, seen, win) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0, sinceRead = 0;
  const read = async () => {
    const s = await g.door.screen();
    for (const p of s.panels) { const t = panelText(p).slice(0, 4000); if (!seen.panels.includes(t)) seen.panels.push(t); }
    for (const p of s.prompts) { const t = ((p.control || '') + ' ' + p.text).slice(0, 200); if (!seen.prompts.includes(t)) seen.prompts.push(t); }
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
  const { door, applied } = perturb(base, { route, mark: route === 'R' ? pickMark(seed, lo, hi) : undefined, replay });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked };
}
const newSeen = () => ({ panels: [], prompts: [], devices: {} });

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
// a reload mid-drill ('R'). Returns the record, with the world as the monitor channel reads it at the end (for the
// Finish's "twice from one seed"); never judges.
export async function playDrill(dist, seed, drill, route, win = null, tag = '') {
  const rec = { seed, drill: drill.file, route, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${seed}-${route || 'keys'}${tag}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, win);
    if (win) rec.window = win;
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.startSteps = w.steps();
    rec.controlAtStart = await g.door.control();
    await w.read();
    rec.startScene = await startScene(g.page);
    rec.panelsAtPlay = rec.seen.panels.length;
    try { await mod.default(w.door, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    const snap = await g.page.evaluate(() => window.__mon.snapshot());
    rec.faults = (snap.faults || []).length;
    rec.endWorld = JSON.stringify(worldRecord(snap));
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// The lab bot's cases (README "What the builder owes"): drill, case, runs.
export const CASES = [
  { drill: 'pinnedflanker', case: 'flank', runs: SHARE_RUNS },
  { drill: 'pinnedflanker', case: 'lone', runs: LINE_RUNS },
  { drill: 'countingshots', case: 'go_round_30', runs: LINE_RUNS },
  { drill: 'countingshots', case: 'go_round_40', runs: LINE_RUNS },
  { drill: 'countingshots', case: 'nerve_03', runs: LINE_RUNS },
  { drill: 'countingshots', case: 'sixth', runs: LINE_RUNS },
  { drill: 'countingshots', case: 'hold_back', runs: LINE_RUNS },
  { drill: 'huntedman', case: 'still', runs: SHARE_RUNS },
  { drill: 'huntedman', case: 'gravel', runs: LINE_RUNS },
  { drill: 'huntedman', case: 'constable', runs: LINE_RUNS },
];

// The lab bot's runs of every case through LEDGER.labBot, the page first brought into the drill by its driver so the
// runs are the lab's; then the sight map and the cover rows asked about the places the runs report. shareRuns lowers
// the 2,000 for a scratch run only (the verdict then fails by count).
export async function botRuns(dist, seed, { shareRuns = SHARE_RUNS } = {}) {
  const rec = { seed, driver: false, cases: {}, sights: [], places: [] };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `bot-${seed}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(DRILLS[0]);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    try { await mod.start((await watchedDoor(g, seed, null, newSeen(), null)).door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    for (const c of CASES) {
      const runs = c.runs === SHARE_RUNS ? shareRuns : c.runs;
      const t0 = Date.now();
      const r = await gameRead(g.page, 'labBot', { lab: BOT_LAB, drill: c.drill, case: c.case, runs, seed });
      if (r.missing) { rec.why = 'no LEDGER.labBot read'; break; }
      rec.cases[`${c.drill}/${c.case}`] = { ...(r.value || { error: r.error }), ms: Date.now() - t0, asked: runs };
    }
    if (!rec.why) {
      // The same seed twice gives the same runs (200 of the flank case).
      const a = await gameRead(g.page, 'labBot', { lab: BOT_LAB, drill: 'pinnedflanker', case: 'flank', runs: 200, seed });
      const b = await gameRead(g.page, 'labBot', { lab: BOT_LAB, drill: 'pinnedflanker', case: 'flank', runs: 200, seed });
      rec.again = { same: !!(a.value && b.value) && JSON.stringify(a.value.results) === JSON.stringify(b.value.results), a: !!a.value, b: !!b.value };
      // S1: the target's sight of each flanker while he is not held (worked out here) and facing, through the map.
      const fl = rec.cases['pinnedflanker/flank'];
      for (const [i, run] of resultsOf(fl).slice(0, SIGHT_RUNS).entries()) {
        for (const q of sightQuestions(run)) {
          const s = await gameRead(g.page, 'sees', { drill: 'pinnedflanker', from: q.from, to: q.to });
          rec.sights.push({ run: i, t: q.t, man: q.man, sees: s.missing ? 'missing' : s.error ? `error: ${s.error}` : s.value });
          if (s.missing) break;
        }
      }
      // Controls, so a read that always answers false or null cannot pass: from Frank's first sampled place and facing,
      // a point 2 m ahead of him is seen (he looks from his own cover, leaning out); the line from each man's first
      // sampled place to Frank has cover on it (the men start in cover, 6.11.6's yard).
      const run0 = ((fl && fl.results) || []).find(obj), s0 = run0 && run0.samples && run0.samples[0];
      rec.controls = [];
      if (s0 && pt(s0.target) && num(s0.target.facing)) {
        const ahead = { x: s0.target.x + 2 * Math.cos(s0.target.facing), y: s0.target.y + 2 * Math.sin(s0.target.facing) };
        const s = await gameRead(g.page, 'sees', { drill: 'pinnedflanker', from: { x: s0.target.x, y: s0.target.y, facing: s0.target.facing }, to: ahead });
        rec.controls.push({ q: 'sees 2 m ahead', want: true, got: s.missing ? 'missing' : s.error ? `error: ${s.error}` : s.value });
        for (const m of s0.men || []) if (pt(m)) {
          const c = await gameRead(g.page, 'coverBetween', { drill: 'pinnedflanker', from: { x: m.x, y: m.y }, to: { x: s0.target.x, y: s0.target.y } });
          rec.controls.push({ q: `cover between ${m.id} at the start and Frank`, want: 'a cover id', got: c.missing ? 'missing' : c.error ? `error: ${c.error}` : c.value });
        }
      }
      // The flanking places: each has a line to the target (no cover between, CS-37's rows).
      for (const [i, run] of resultsOf(fl).slice(0, PLACE_RUNS).entries()) {
        const fp = run && run.flank_place, tg = run && targetAt(run, fp && fp.at_s);
        if (!pt(fp) || !pt(tg)) continue;
        const c = await gameRead(g.page, 'coverBetween', { drill: 'pinnedflanker', from: { x: fp.x, y: fp.y }, to: { x: tg.x, y: tg.y } });
        rec.places.push({ run: i, place: { x: r3(fp.x), y: r3(fp.y) }, target: { x: r3(tg.x), y: r3(tg.y) }, cover: c.missing ? 'missing' : c.error ? `error: ${c.error}` : c.value });
        if (c.missing) break;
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

// ---------- working out from a run's events ----------
const evs = (run, kind, by) => ((run && run.events) || []).filter((e) => e && e.kind === kind && (by === undefined || e.by === by));
const targetAt = (run, t) => {
  const ss = (run && run.samples) || [];
  if (!ss.length || !num(t)) return null;
  let best = ss[0];
  for (const s of ss) if (num(s.t) && Math.abs(s.t - t) < Math.abs(best.t - t)) best = s;
  return best.target || null;
};
// Held (CS-38: "pinned, or kept covered by a friend's fire"): for Frank, a friend's covering fire at him inside the last
// 1.5 s (Frank is never pinned, CS-39).
const coverAt = (run, t, notBy) => evs(run, 'cover_fire').some((e) => e.at === 'target' && e.by !== notBy && num(e.t) && e.t <= t + 1e-9 && t - e.t <= COVER_EVERY_S + STEP_SLACK_S);
const firstHeld = (run) => {
  const ts = evs(run, 'cover_fire').filter((e) => e.at === 'target').map((e) => e.t).filter(num).sort((a, b) => a - b);
  return ts.length ? ts[0] : null;
};
// The flankers' spans: from each man's flank_start to his flank_place, give-up, or the run's end.
const flankSpans = (run) => {
  const spans = [];
  for (const s of evs(run, 'flank_start')) {
    const end = [...evs(run, 'flank_reached', s.by), ...evs(run, 'flank_give_up', s.by)].map((e) => e.t).filter((t) => num(t) && t >= s.t).sort((a, b) => a - b)[0];
    spans.push({ by: s.by, from: s.t, to: num(end) ? end : Infinity });
  }
  return spans;
};
// The questions for the sight map: at every sample while a man is flanking (CS-38 S: the target "unpinned and facing
// it"; Frank is never pinned, so every flanking moment counts, held by covering fire or not). Samples are every 0.5 s,
// so a crossing of his sight shorter than that can fall between two.
function sightQuestions(run) {
  const qs = [];
  const spans = flankSpans(run);
  for (const s of (run && run.samples) || []) {
    if (!s || !num(s.t) || !s.target || !pt(s.target) || !num(s.target.facing)) continue;
    for (const m of s.men || []) {
      if (!pt(m) || !spans.some((sp) => sp.by === m.id && s.t >= sp.from && s.t <= sp.to)) continue;
      qs.push({ t: s.t, man: m.id, from: { x: s.target.x, y: s.target.y, facing: s.target.facing }, to: { x: m.x, y: m.y } });
    }
  }
  return qs;
}

// ---------- the verdicts ----------
export const clean = (r) => !!(r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => has(t, w)));
const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => has(t, drill.name) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

// O1: the Gun range reached from the Labs menu, its three B8c drills listed, each played whole by keys, by the
// stubbed pad and with a reload mid-drill.
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.file === r.drill);
  const menus = panelWith(r.seen, ['labs', LAB_NAME]) && DRILLS.every((d) => panelWith(r.seen, [LAB_NAME, d.name]));
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) && r.seen.devices.pad > 0 : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  return !!(clean(r) && routeOk && menus && r.controlAtStart && r.controlAtStart.movesFrank && byKeys && byPad && doneShown(r.seen, drill, r.panelsAtPlay || 0) && r.faults === 0);
}
// O1's second half, the Finish's "whole by pad twice from one seed": both pad runs whole, the same steps and the same
// world at the end.
export function judgeTwice(a, b) {
  return !!(a && b && judgeWhole(a) && judgeWhole(b) && a.driverSteps === b.driverSteps && a.endWorld === b.endWorld);
}

const caseOf = (r, key) => (r.cases || {})[key] || null;
const runsOk = (c, want) => !!(c && Array.isArray(c.results) && c.results.length === want && resultsOf(c).length === want && c.runs === want);
const rowsTie = (c) => {
  const bad = [];
  for (const row of ROWS) { const v = c && c.rows ? c.rows[row.key] : undefined; if (v !== row.value) bad.push(`${row.key} ran with ${JSON.stringify(v)}, not ${row.value}`); }
  return bad;
};
const stepsAtLeast = (run, s) => num(run && run.steps) && run.steps + 1e-9 >= Math.floor(s * STEPS_PER_SECOND);

// O2: CS-38. The flank share over 2,000 runs, each flanking place real (a line to the target on the cover rows),
// a lone gunman never flanking, the same seed giving the same runs, and the rule running with the data's rows.
export function judgeFlank(r, wantRuns = SHARE_RUNS) {
  const misses = [];
  const c = caseOf(r, 'pinnedflanker/flank'), lone = caseOf(r, 'pinnedflanker/lone');
  if (!runsOk(c, wantRuns)) misses.push(`flank case: ${c ? (c.results ? c.results.length : 0) : 'no'} runs of ${wantRuns}`);
  let reached = 0, noHeld = 0, short = 0;
  let early = 0, offPlace = 0;
  for (const run of resultsOf(c)) {
    const h = firstHeld(run), fp = run.flank_place;
    if (h === null) { noHeld++; continue; }
    const starts = evs(run, 'flank_start');
    if (starts.some((e) => !(num(e.t) && e.t >= h - 1e-9))) { early++; continue; }
    if (pt(fp) && num(fp.at_s) && fp.at_s >= h && fp.at_s - h <= FLANK.within_s + STEP_SLACK_S && starts.length >= 1) {
      const by = new Set(starts.map((e) => e.by));
      const after = ((run.samples || []).filter((x) => x && num(x.t) && x.t >= fp.at_s - 1e-9).sort((a, b) => a.t - b.t)[0]) || null;
      const there = after && (after.men || []).some((m) => by.has(m.id) && pt(m) && distPts(m, fp) <= PLACE_NEAR_M);
      if (!there) { offPlace++; continue; }
      if (!stepsAtLeast(run, fp.at_s)) short++;
      reached++;
    }
  }
  const n = (c && c.results && c.results.length) || 0;
  const share = n ? reached / n : 0;
  if (share < FLANK.share) misses.push(`flanking place reached within ${FLANK.within_s} s of the target held in ${(share * 100).toFixed(1)}% (at least ${FLANK.share * 100}%)`);
  if (short) misses.push(`${short} runs report fewer steps than their flank took`);
  if (early) misses.push(`${early} runs start a flank before Frank is held (CS-38: "whose target is held")`);
  if (offPlace) misses.push(`${offPlace} runs report a flanking place the flanker's own samples never reach (within ${PLACE_NEAR_M} m)`);
  const ctl = r.controls || [];
  const ctlBad = ctl.filter((q) => (q.want === true ? q.got !== true : !(typeof q.got === 'string' && q.got && !/^(missing|error)/.test(q.got))));
  if (ctl.length < 2 || ctlBad.length) misses.push(`the sight map and cover rows' controls: ${ctl.length < 2 ? 'not asked' : JSON.stringify(ctlBad[0])}`);
  const twoMen = resultsOf(c).every((run) => new Set(((run.samples && run.samples[0] && run.samples[0].men) || []).filter(obj).map((m) => m.id)).size === 2);
  if (n && !twoMen) misses.push('a flank run without exactly two armed men');
  const badPlaces = (r.places || []).filter((p) => p.cover !== null);
  if (!(r.places || []).length) misses.push('no flanking place put to the cover rows');
  if (badPlaces.length) misses.push(`${badPlaces.length} flanking places have cover or no answer between them and the target (${JSON.stringify(badPlaces[0])})`);
  if (!runsOk(lone, LINE_RUNS)) misses.push('lone case: no runs');
  const loneFlanks = resultsOf(lone).filter((run) => evs(run, 'flank_start').length > 0).length;
  if (loneFlanks) misses.push(`a lone gunman flanked in ${loneFlanks} runs`);
  if (!(r.again && r.again.same)) misses.push('the same seed did not give the same 200 runs');
  misses.push(...rowsTie(c));
  return { pass: misses.length === 0, share: r3(share), reached, runs: n, noHeld, early, offPlace, controls: ctl, places: (r.places || []).length, loneFlanks, misses: misses.slice(0, 8) };
}

// O3: CS-38's S lines. No flanker in Frank's sight (the map's own answer) at any flanking moment; every dash, in the
// flank case and the lone case, starts in a gap the events show.
export function judgeFlankRules(r) {
  const misses = [];
  const c = caseOf(r, 'pinnedflanker/flank'), lone = caseOf(r, 'pinnedflanker/lone');
  const runs = resultsOf(c);
  if (!runs.length) misses.push('no flank runs');
  const asked = r.sights || [];
  if (runs.length && !asked.length) misses.push('no flanker position put to the sight map (no flanking moment sampled)');
  const seen = asked.filter((q) => q.sees !== false);
  if (seen.length) misses.push(`${seen.length} of ${asked.length} flanking moments with the flanker in Frank's sight or no answer (${JSON.stringify(seen[0])})`);
  let dashes = 0; const bad = [];
  for (const [key, cs] of [['flank', runs], ['lone', resultsOf(lone)]]) for (const [i, run] of cs.entries()) {
    for (const d of evs(run, 'dash')) {
      dashes++;
      const t = d.t;
      if (!GAPS.includes(d.gap) || !num(t)) { bad.push({ case: key, run: i, t, gap: d.gap, why: 'not a gap' }); continue; }
      let ok = false;
      if (d.gap === 'reload') {
        const st = evs(run, 'reload_start', 'target').filter((e) => num(e.t) && e.t <= t).map((e) => e.t).sort((x, y) => y - x)[0];
        ok = num(st) && !evs(run, 'reload_end', 'target').some((e) => e.t >= st && e.t < t);
      } else if (d.gap === 'click') {
        const ck = evs(run, 'click', 'target').filter((e) => num(e.t) && e.t <= t).map((e) => e.t).sort((x, y) => y - x)[0];
        ok = num(ck) && !evs(run, 'shot', 'target').some((e) => e.t > ck && e.t < t) && !evs(run, 'reload_end', 'target').some((e) => e.t > ck && e.t < t);
      } else if (d.gap === 'cover') {
        ok = coverAt(run, t, d.by);
      }
      if (!ok) bad.push({ case: key, run: i, t: r3(t), by: d.by, gap: d.gap, why: 'no such gap in the events' });
    }
  }
  if (!dashes && runs.length) misses.push('no dash in any flank run');
  if (bad.length) misses.push(`${bad.length} of ${dashes} dashes outside a gap (${JSON.stringify(bad[0])})`);
  return { pass: misses.length === 0, sightsAsked: asked.length, dashes, badDashes: bad.length, misses: misses.slice(0, 8) };
}

// O4: CS-40. Two men and a leader; the order heard at 30 m by day and not at 40 (the distance worked out from the
// positions the run gives); the nerve 0.3 flanker refusing and holding; a rush within 1 s of the sixth shot by a man
// at press and none before it; none while Frank holds his sixth back; and no shot with a friend within 1 m of its line
// unless the shooter was at keep-down and firing blind (the friends taken from the run's samples where it has them).
export function judgeCrews(r) {
  const misses = [];
  const get = (k) => caseOf(r, `countingshots/${k}`);
  const heardAt = (run) => (run.heard || []).filter((h) => h && h.by === 'frank' && orderIs(h.order, 'go round'));
  const apart = (run) => (run && pt(run.leader) && pt(run.frank) ? distPts(run.leader, run.frank) : null);
  const g30 = get('go_round_30'), g40 = get('go_round_40'), n03 = get('nerve_03'), six = get('sixth'), hb = get('hold_back');
  const cs = { go_round_30: g30, go_round_40: g40, nerve_03: n03, sixth: six, hold_back: hb };
  for (const [k, c] of Object.entries(cs)) if (!runsOk(c, LINE_RUNS)) misses.push(`${k}: ${c && c.results ? c.results.length : 0} runs of ${LINE_RUNS}`);
  let three = 0, crewRuns = 0;
  for (const c of Object.values(cs)) for (const run of resultsOf(c)) { crewRuns++; if (Array.isArray(run.men) && new Set(run.men).size === 3 && run.men.includes(run.leader_id)) three++; }
  if (crewRuns && three !== crewRuns) misses.push(`two men and a leader in ${three} of ${crewRuns} runs (men, leader_id)`);
  const dayHour = (h) => num(h) && h >= DAY.from && h < DAY.until;
  const h30 = resultsOf(g30).filter((run) => dayHour(run.hour) && num(apart(run)) && Math.abs(apart(run) - SHOUT.heard_at_m) <= SHOUT.near_m && heardAt(run).length > 0).length;
  if (g30 && h30 !== LINE_RUNS) misses.push(`"Go round" heard by Frank 30 m off by day in ${h30} of ${LINE_RUNS} runs`);
  const at40 = resultsOf(g40).filter((run) => dayHour(run.hour) && num(apart(run)) && Math.abs(apart(run) - SHOUT.control_m) <= SHOUT.near_m && evs(run, 'order').some((e) => orderIs(e.order, 'go round'))).length;
  const h40 = resultsOf(g40).filter((run) => heardAt(run).length > 0).length;
  if (g40 && (h40 || at40 !== LINE_RUNS)) misses.push(`40 m by day (past the 35 m reach): heard in ${h40} runs; the order given 40 m off by day in ${at40} of ${LINE_RUNS}`);
  let refused = 0;
  for (const run of resultsOf(n03)) {
    const o = evs(run, 'order').find((e) => orderIs(e.order, 'go round'));
    const man = o && o.to;
    const ok = man && num(run.nerve && run.nerve[man]) && Math.abs(run.nerve[man] - 0.3) < 1e-9 && evs(run, 'refuse', man).length > 0 && !evs(run, 'flank_start', man).length && !evs(run, 'dash', man).length;
    if (ok) refused++;
  }
  if (n03 && refused !== LINE_RUNS) misses.push(`the nerve 0.3 flanker refused "Go round" and held in ${refused} of ${LINE_RUNS} runs`);
  let rushed = 0, early = 0;
  for (const run of resultsOf(six)) {
    const shots = evs(run, 'shot', 'frank').map((e) => e.t).filter(num).sort((a, b) => a - b);
    if (shots.length < 6) continue;
    const t6 = shots[5];
    const rs = evs(run, 'rush');
    if (rs.some((e) => e.t < t6)) early++;
    if (rs.some((e) => e.band === 'press' && e.t >= t6 - 1e-9 && e.t <= t6 + RUSH_WITHIN_S + STEP_SLACK_S)) rushed++;
  }
  if (six && (rushed !== LINE_RUNS || early)) misses.push(`a man at press rushed within ${RUSH_WITHIN_S} s of the sixth shot in ${rushed} of ${LINE_RUNS} runs; a rush before it in ${early}`);
  let quiet = 0;
  for (const run of resultsOf(hb)) {
    const shots = evs(run, 'shot', 'frank').map((e) => e.t).filter(num).sort((a, b) => a - b);
    if (shots.length !== 5) continue;
    if (stepsAtLeast(run, shots[4] + HOLD_BACK_WATCH_S) && !evs(run, 'rush').length) quiet++;
  }
  if (hb && quiet !== LINE_RUNS) misses.push(`with the sixth held back (five shots, watched ${HOLD_BACK_WATCH_S} s), nobody rushed in ${quiet} of ${LINE_RUNS} runs`);
  // No man fires with a friend within 1 m of his line, unless at keep-down and blind. Every lab man's shot of every
  // case; where the run has samples (the flank case) the friends are its sampled men nearest the shot, not the shot's
  // own list.
  let shotsSeen = 0; const lineBad = [];
  for (const [key, c] of Object.entries(r.cases || {})) for (const [i, run] of resultsOf(c).entries()) for (const s of evs(run, 'shot')) {
    if (s.by === 'frank' || s.by === 'target') continue;
    shotsSeen++;
    let friends = s.friends;
    const ss = (run.samples || []).filter((x) => x && num(x.t));
    if (ss.length && num(s.t)) {
      const near = ss.reduce((a, b) => (Math.abs(b.t - s.t) < Math.abs(a.t - s.t) ? b : a));
      friends = (near.men || []).filter((m) => obj(m) && m.id !== s.by);
    }
    if (!pt(s.from) || !pt(s.to) || !Array.isArray(friends)) { lineBad.push({ case: key, run: i, t: s.t, why: 'no from, to or friends' }); continue; }
    if (key.startsWith('countingshots/') && friends.length !== 2) { lineBad.push({ case: key, run: i, t: s.t, why: `${friends.length} friends, not 2` }); continue; }
    const close = friends.filter((f) => pt(f) && segDist(f, s.from, s.to) <= FRIEND_LINE_M);
    if (close.length && !(s.band === 'keep_down' && s.blind === true)) lineBad.push({ case: key, run: i, t: r3(s.t), by: s.by, friend: close[0].id, d: r3(segDist(close[0], s.from, s.to)) });
  }
  if (!shotsSeen) misses.push('no shot by a lab man in any case');
  if (lineBad.length) misses.push(`${lineBad.length} of ${shotsSeen} shots with a friend within ${FRIEND_LINE_M} m of the line or no friends given (${JSON.stringify(lineBad[0])})`);
  return { pass: misses.length === 0, three, heard30: h30, heard40: h40, refused, rushed, early, quiet, shotsSeen, lineBad: lineBad.length, misses: misses.slice(0, 8) };
}

// O5: CS-41. Not found in 120 s of the hunt in at least 60% of 2,000 runs, a readable end at 120 s, one watcher and
// one or two searchers; a step on gravel inside a hunter's hearing turns him to it, at the map's reach (B6's
// LEDGER.noiseReach, required: B6 comes before B8c); the hunt ends at once when a constable is seen. Times are from
// the hunt's start (hunt_start_s, 0 when the run starts with the hunt).
export function judgeHunt(r, wantRuns = SHARE_RUNS) {
  const misses = [];
  const still = caseOf(r, 'huntedman/still'), grav = caseOf(r, 'huntedman/gravel'), con = caseOf(r, 'huntedman/constable');
  const t0 = (run) => (num(run.hunt_start_s) ? run.hunt_start_s : 0);
  if (!runsOk(still, wantRuns)) misses.push(`still case: ${still && still.results ? still.results.length : 0} runs of ${wantRuns}`);
  let hidden = 0, endBad = 0, roleBad = 0, short = 0;
  for (const run of resultsOf(still)) {
    const found = num(run.found_at_s) && run.found_at_s - t0(run) <= HUNT.span_s + STEP_SLACK_S;
    if (!found) {
      hidden++;
      if (!(run.end === 'time' && num(run.ended_at_s) && Math.abs(run.ended_at_s - t0(run) - HUNT.span_s) <= 2 * STEP_SLACK_S)) endBad++;
      if (!stepsAtLeast(run, t0(run) + HUNT.span_s)) short++;
    }
    const w = (run.roles && run.roles.watch) || [], s = (run.roles && run.roles.search) || [];
    if (!(w.length === 1 && s.length >= 1 && s.length <= 2 && !s.includes(w[0]))) roleBad++;
  }
  const n = resultsOf(still).length;
  const share = n ? hidden / n : 0;
  if (share < HUNT.share) misses.push(`not found in ${HUNT.span_s} s in ${(share * 100).toFixed(1)}% (at least ${HUNT.share * 100}%)`);
  if (endBad) misses.push(`${endBad} unfound hunts did not end by time at ${HUNT.span_s} s`);
  if (short) misses.push(`${short} unfound hunts report fewer steps than the hunt's ${HUNT.span_s} s`);
  if (roleBad) misses.push(`${roleBad} hunts without one watcher and one or two searchers`);
  if (!runsOk(grav, LINE_RUNS)) misses.push('gravel case: no runs');
  let turned = 0, reachBad = 0;
  for (const run of resultsOf(grav)) {
    const steps = (run.steps_heard || []).filter((s) => s && s.surface === 'gravel' && num(s.dist_m) && num(s.reach_m) && s.dist_m <= s.reach_m && pt(s));
    const first = steps.sort((a, b) => a.t - b.t)[0];
    if (!first) continue;
    const want = (r.noise || {})[`${first.gait}|${first.crouch}|${first.hour}|${first.rain}`];
    if (!(num(want) && Math.abs(first.reach_m - want) <= 0.01 * want)) { reachBad++; continue; }
    if ((run.turns || []).some((tu) => tu && num(tu.t) && tu.t >= first.t - 1e-9 && tu.t - first.t <= TURN.within_s + STEP_SLACK_S && pt(tu.toward) && distPts(tu.toward, first) <= TURN.near_m)) turned++;
  }
  if (grav && turned !== LINE_RUNS) misses.push(`a hunter turned to a gravel step inside his hearing within ${TURN.within_s} s in ${turned} of ${LINE_RUNS} runs`);
  if (reachBad) misses.push(`${reachBad} gravel steps heard at a reach not the map's (LEDGER.noiseReach missing or disagreeing)`);
  if (!runsOk(con, LINE_RUNS)) misses.push('constable case: no runs');
  let atOnce = 0;
  for (const run of resultsOf(con)) {
    if (num(run.constable_seen_at_s) && num(run.ended_at_s) && run.end === 'constable' && run.ended_at_s >= run.constable_seen_at_s - 1e-9 && run.ended_at_s - run.constable_seen_at_s <= AT_ONCE_STEPS * DT + 1e-9 && run.constable_seen_at_s - t0(run) < HUNT.span_s) atOnce++;
  }
  if (con && atOnce !== LINE_RUNS) misses.push(`the hunt ended at once on a constable seen in ${atOnce} of ${LINE_RUNS} runs`);
  return { pass: misses.length === 0, share: r3(share), hidden, runs: n, endBad, roleBad, turned, reachBad, atOnce, misses: misses.slice(0, 8) };
}

// O6: the rows. data/tune.json carries each B8c number at its source text's value; the lab's feel rows
// (data/labs.json feel_rows, 6.11.1's pause page) carry each with a source label, naming the tune key; and the lab
// bot ran with those values (every case's rows).
export function rowsOnDisk() {
  const out = { tune: {}, feel: {} };
  try {
    const t = JSON.parse(readFileSync(join(REPO, 'data', 'tune.json'), 'utf8'));
    for (const n of t.numbers || []) if (n && ROWS.some((r) => r.key === n.key)) out.tune[n.key] = { value: n.value, source: n.source || null };
  } catch (e) { out.tuneError = String(e).slice(0, 200); }
  try {
    const l = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
    for (const f of l.feel_rows || []) for (const r of ROWS) if (f && typeof f.src === 'string' && f.src.includes(r.key)) out.feel[r.key] = { value: f.value, source: f.source || null };
    out.drills = (l.drills || []).filter((d) => d && DRILLS.some((x) => x.id === d.id)).map((d) => ({ id: d.id, lab: d.lab }));
  } catch (e) { out.labsError = String(e).slice(0, 200); }
  return out;
}
export function judgeRows(disk, bots) {
  const misses = [];
  for (const row of ROWS) {
    const t = disk.tune[row.key];
    if (!t || t.value !== row.value) misses.push(`tune.json ${row.key} is ${t ? JSON.stringify(t.value) : 'missing'}, the source says ${row.value} (${row.src})`);
    const f = disk.feel[row.key];
    const labelled = (f && SOURCE_LABELS.includes(f.source) && f.value === row.value) || (t && SOURCE_LABELS.includes(t.source));
    if (!labelled) misses.push(`${row.key} carries no source label (a labs.json feel row naming it, or the tune row's source)`);
  }
  for (const d of DRILLS) if (!(disk.drills || []).some((x) => x.id === d.id && x.lab === LAB_ID)) misses.push(`data/labs.json has no drill ${d.id} in ${LAB_ID}`);
  for (const b of bots) for (const [k, c] of Object.entries(b.cases || {})) { const bad = rowsTie(c); if (bad.length) { misses.push(`seed ${b.seed} ${k}: ${bad[0]}`); break; } }
  if (!bots.some((b) => Object.keys(b.cases || {}).length)) misses.push('no lab bot case read, so no rows the rule ran with');
  return { pass: misses.length === 0, misses: misses.slice(0, 12) };
}

// The gravel steps' reach from B6's map (LEDGER.noiseReach), read for every gait, crouch, hour and rain the gravel
// runs report. Missing read: nothing tied (B6's own O4 holds the map).
export async function noiseFor(dist, seed, gravelRuns) {
  const want = new Set();
  for (const run of gravelRuns || []) for (const s of run.steps_heard || []) if (s && s.surface === 'gravel') want.add(`${s.gait}|${s.crouch}|${s.hour}|${s.rain}`);
  if (!want.size) return {};
  let g = null; const out = {};
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `noise-${seed}.jsonl`) });
    for (const k of want) {
      const [gait, crouch, hour, rain] = k.split('|');
      const r = await gameRead(g.page, 'noiseReach', { act: 'footstep', surface: 'gravel', gait, crouch: crouch === 'true', hour: Number(hour), rain: rain === 'true' });
      out[k] = r.missing ? 'missing' : r.value;
    }
  } catch (e) { out.error = String(e).slice(0, 200); } finally { if (g) await g.close(); }
  return out;
}

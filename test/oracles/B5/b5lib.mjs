// B5's shared oracle plumbing (STAGE-1-PROMPT heading 5 B5 "The fight ring"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the session opening B5 ahead of the build (production/lane/openings/B5, 16 December 2026), mended once
// after its fresh reviewer. Read-only to the builder from "B5 tests red" on.
//
// The game is opened as A1 to B6's oracles open it (A1's openGame: the harness's reads and monitors installed
// before the game loads). The builder's drill drivers (test/drivers/lab-fight/ring-<drill>.mjs, COVERAGE-1.csv's
// driver column) bring the game from the title into a drill of the Fight ring by keys, with the opponent's temper
// the oracle names, and play it whole; the oracle watches every door call and reads the screen itself. The pad runs
// are the harness's route P (harness/perturb.mjs), applied under the driver, untold. Where the oracle plays a drill
// itself (Reset, two men's blows, wind, the held press) it presses the verb book's pad buttons (data/verbs.json: X
// strikes, RT a heavy, RB guards) on fixed logic steps from Reset, so two passes get the same input from the same
// start. The fight's timed events come from the record the fight keeps as it steps (B4's FIGHT_LOG, melee_drills.py's
// format). The lab bots' 2,000-run shares come through LEDGER.labBot; their numbers are the build's own report, so a
// few of each drill's runs are replayed one at a time into the fight record and checked against that report (the
// ending and the length of each), and the oracle's own fights (O1, O5, O6, O8) read the same rule.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
import { FIGHT_LOG } from '../B4/b4lib.mjs';
export { SEEDS, REPO, openGame, FIGHT_LOG };
export const LOGS = process.env.B5_LOG_DIR || join(tmpdir(), 'ledger-oracles-B5');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-fight');

// 6.11.1: the Labs menu's five labs; 6.11.4: the Fight ring's six drills (COVERAGE-1.csv's lab drill rows
// LAB-RING-FISTS, -1V1, -2V1, -RON, -KNIFE, -TAKEDOWN). words: what the drill list must show for each (whole words,
// any case). foes and allies: the men of the drill's scene (6.11.4's drill names; results.json's rows: one foe, two,
// two with Ron at Frank's side, one with a knife, one unaware man).
export const LAB_ID = 'LAB-FIGHT';
export const LAB_NAME = 'Fight ring';
export const DRILLS = [
  { file: 'ring-fists', id: 'LAB-RING-FISTS', name: 'Fists, guard, slip and counter', words: ['fists', 'guard', 'slip', 'counter'], foes: 1, allies: 0 },
  { file: 'ring-1v1', id: 'LAB-RING-1V1', name: 'One on one', words: ['one on one'], foes: 1, allies: 0 },
  { file: 'ring-2v1', id: 'LAB-RING-2V1', name: 'Two on one', words: ['two on one'], foes: 2, allies: 0 },
  { file: 'ring-ron', id: 'LAB-RING-RON', name: 'Two on two, with Ron', words: ['two on two', 'ron'], foes: 2, allies: 1 },
  { file: 'ring-knife', id: 'LAB-RING-KNIFE', name: 'A knife', words: ['knife'], foes: 1, allies: 0 },
  { file: 'ring-takedown', id: 'LAB-RING-TAKEDOWN', name: 'A takedown from behind', words: ['takedown', 'behind'], foes: 1, allies: 0 },
];
export const SCENE_M = 8; // every man of a drill within 8 m of Frank at its start (the harness's reach for "the ring")
// 6.11.4 "Each drill is played against a careful or a wild opponent, read from temper as in the town (CS-09)".
export const TEMPERS = ['careful', 'wild'];
// 6.11.4 Test B: "a careful bot and a masher bot ... each play each drill 2,000 times against each opponent temper".
export const BOTS = ['careful', 'masher'];
export const STEPS_PER_SECOND = 60; // the stepped clock (A1)
export const STEP_S = 1 / STEPS_PER_SECOND;
export const TOL = STEP_S + 1e-6;   // one logic step: an event is stamped at the step it happens in
export const DRIVE_CAP_STEPS = 10 * 60 * STEPS_PER_SECOND; // the harness's cap on one driver call: ten real minutes

// The pad (data/verbs.json, the verb book, the one home of bindings): strike "X: tap a jab, hold a heavy; RT a
// heavy without the hold"; guard "RB held; RB and a direction tap slips"; grab "Y". Read at run time; a moved row
// stops the run so the oracles are re-read against the verb book.
export const PAD = {
  jab: { device: 'pad', control: 'PadX' },
  heavy: { device: 'pad', control: 'PadRT' },
  guard: { device: 'pad', control: 'PadRB' },
  grab: { device: 'pad', control: 'PadY' },
};
export function padStillSo() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'verbs.json'), 'utf8'));
  const row = (id) => (d.verbs || []).find((v) => v.id === id) || {};
  const s = (row('strike').pad || '').toLowerCase(), g = (row('guard').pad || '').toLowerCase(), b = (row('grab').pad || '').toLowerCase();
  const ok = /^x: tap a jab/.test(s) && s.includes('rt a heavy without the hold') && /^rb held/.test(g) && /^y\b/.test(b);
  return { ok, strike: s.slice(0, 90), guard: g.slice(0, 60), grab: b.slice(0, 40) };
}

// ---------- the figures (results.json, revision 1, seed 1990, 2,000 runs a scenario) ----------
// 6.11.4 Test B: the rows each drill stands beside; "counting only fights decided between the men in the ring" (the
// ring has no bystanders or police): decided = won / (won + lost + escaped), results.json's frank_win_of_decided_pct.
// The takedown is read as results.json's takedowns "choke|careful" share out of all runs (87%, the Finish's "the
// careful choke about 87%"). Where only the patient style was simulated, the masher is logged beside the patient row
// with the gap named (6.11.4 "the other temper is logged against the simulator row for that drill"), not judged.
export const SIM_PATH = join(REPO, 'production', 'lane', 'blueprint', 'combat', 'SIM', 'results.json');
export const ROWS = {
  'LAB-RING-FISTS': { careful: '1v1 fists patient', masher: '1v1 fists masher' },
  'LAB-RING-1V1': { careful: '1v1 fists patient', masher: '1v1 fists masher' },
  'LAB-RING-2V1': { careful: '2v1 fists patient', masher: '2v1 fists masher' },
  'LAB-RING-RON': { careful: '2v2 with Ron patient', masher: null },
  'LAB-RING-KNIFE': { careful: '1v1 vs knife man patient', masher: null },
  'LAB-RING-TAKEDOWN': { careful: 'choke|careful', masher: null },
};
// The kinds each row's men were drawn from (combat_sim.py's scenario list: kinds_all = boxer, brawler, big, wiry,
// one drawn uniformly a man, his nerve uniformly in his kind's range; the knife rows ["knife"]; Ron a boxer with nerve
// at least 0.6, run_fights' allies). The lab bot draws its men the same way (README), so its shares can meet the row.
export const ROW_KINDS = {
  'LAB-RING-FISTS': ['boxer', 'brawler', 'big', 'wiry'], 'LAB-RING-1V1': ['boxer', 'brawler', 'big', 'wiry'],
  'LAB-RING-2V1': ['boxer', 'brawler', 'big', 'wiry'], 'LAB-RING-RON': ['boxer', 'brawler', 'big', 'wiry'],
  'LAB-RING-KNIFE': ['knife'], 'LAB-RING-TAKEDOWN': null,
};
export const KIND_SHARE_SLACK = 0.05; // a uniform draw of four kinds: each 25% of the men, within 5 points at 2,000 runs
// The windows. Finish "decided fights within 5 points of results.json, or within 6.11.1's stated allowance where the
// simulator's bot had none (careful two on one about 40% won, the masher under 10%; the careful choke about 87%)".
// The simulator's Frank reads a wind-up by a fixed reaction (combat_sim.py react(), a guard threshold) but has no
// delay on his own acts and no aim error, which 6.11.1 names together ("carried a reaction time and aim error");
// the Finish puts its two on one and choke examples inside the allowance clause. So every drill takes 5 points above
// and 6.11.1's 10 below ("Where the simulator's bots had none, the lab's shares will run below results.json's by
// design; that gap is logged as the bot's and not a fault in the rule up to 10 points"), and the masher's two on one
// is judged as the Finish words it, under 10%.
export const ABOVE = 0.05, BELOW = 0.10, MASHER_2V1_UNDER = 0.10;
export function figures() {
  const d = JSON.parse(readFileSync(SIM_PATH, 'utf8'));
  const out = {};
  for (const [drill, rows] of Object.entries(ROWS)) {
    out[drill] = {};
    for (const bot of BOTS) {
      const name = rows[bot] || rows.careful;
      const fig = drill === 'LAB-RING-TAKEDOWN' ? d.takedowns[name].out : d.scenarios[name].frank_win_of_decided_pct / 100;
      const allFig = drill === 'LAB-RING-TAKEDOWN' ? null : d.scenarios[name].frank_win_pct / 100;
      out[drill][bot] = { row: name, fig, allFig, judged: !!rows[bot], below: BELOW, above: ABOVE, under: drill === 'LAB-RING-2V1' && bot === 'masher' ? MASHER_2V1_UNDER : null };
    }
  }
  // CS-09 Test B "in one-on-one fist fights against a careful Frank about 1 in 4 men yield and 1 in 8 run"; 1.3.8 "In
  // results.json 27% of foes yield and 12% flee". Logged as a lead: results.json counts them over all fights, 22% of
  // which a bystander or the police cut short, and the ring has neither.
  const p = d.scenarios['1v1 fists patient'];
  out.temper = { row: '1v1 fists patient', yielded: p.foe_yielded_per_fight, fled: p.foe_fled_per_fight };
  return out;
}
export const RUNS = 2000;        // 6.11.4 Test B "2,000 times ... the simulator's own count"; B5 Finish "2,000 runs a drill and temper"
export const AGAIN_RUNS = 200;   // the same seed twice gives the same endings (6.11.1 "Reset gives the same start every time"; CS-00)
export const CONTROL_RUNS = 500; // 6.11.1 "one control run with reaction 0 ... is logged beside them": logged, judged only for being there
export const REPLAYS = [0, 1, 2]; // runs of each drill replayed one at a time into the record (careful bot, careful temper)
export const PER_RUN_LOGGED = 20; // perRun: the first 20 runs' ending and length in steps
// 6.11.1: "Reaction time, first values (chosen 7 Dec): 0.25 s for the careful ... bots and 0.20 s for the masher, each
// drawn from the seed with a spread of plus or minus 0.05 s"; S "over 1,000 events average between 0.2 and 0.3 s with
// none under 0.15 s". "Where the simulator's own bots carried a reaction time ... the lab bots take those values
// instead, and the build logs which it used": combat_sim.py react(): 0.85 - 0.55 x defence (patient 0.68, masher 0.22),
// plus 0.15 when hurt past 0.4 (careful 0.476 to 0.626 s, masher 0.729 to 0.879 s). The source is logged as one of two
// exact words; the takedown had no simulator reaction, so it takes the first values. 6.11.1's S band cannot hold for
// the simulator's values (OPENING.md): those are judged against their own formula, with 0.01 s of slack.
export const SOURCE_FIRST = 'first value 6.11.1', SOURCE_SIM = 'combat_sim react';
export const REACTION = {
  events: 1000, min: 0.15,
  // The masher's own first value, 0.20 s, sits on S's floor: its mean is allowed 0.01 under it (the oracle's mend;
  // a mean of 1,000 draws spread 0.05 s wanders about 0.001 s).
  [SOURCE_FIRST]: { careful: [0.2, 0.3], masher: [0.19, 0.3] },
  [SOURCE_SIM]: { careful: [0.466, 0.636], masher: [0.719, 0.889] },
};
// The harness's floor on how long the runs played (not a criterion of the step): a fight run at least 5 s on
// average (results.json's shortest median, 2v1 fists masher, is 11.3 s; the choke alone takes 6.5 s and the
// approach CS-12's careful 8.75 s), so 2,000 runs answered without stepping the fight fail.
export const MEAN_RUN_MIN_STEPS = 5 * STEPS_PER_SECOND;

// CS-03 "At most two men swing at Frank at once, 0.4 s apart"; CS-11 "At most two swing at one man at once";
// DECIDES-CHECK "at most two swing, 0.4 s apart, is already decided (ER-FIGHT-02)". Judged per man struck.
export const SWING_GAP_S = 0.4;
// CS-04 / RT-11 (wind): "jab 0.12, heavy 0.20, kick 0.10, grab 0.08; wind returns at 0.12 a second only while he is
// not mid-blow, twice that with hands up ... Below 0.18 a man is emptied: hands drop and he gasps, 1.5 s at a time".
// The harness's tolerances: 0.015 on a cost (a step's regain is 0.002), 0.02 and 0.03 on a second's regain; emptied
// from the end of the blow in hand (his next recovery_end) plus 2 steps, since the simulator gasps at his next choice.
export const WIND = { jab: 0.12, heavy: 0.20, regain: 0.12, regainGuard: 0.24, emptied: 0.18, emptiedS: 1.5, costTol: 0.015, regainTol: 0.02, guardTol: 0.03, regainTries: 4 };
export const STATES = ['fresh', 'hurt', 'beaten', 'down', 'out', 'dying', 'dead'];
// 1.3.12 / CS-04: "a big man 21, a boxer 15, a brawler 14, a wiry or knife man 12, Frank 12 (simulator values)".
export const KINDS = { boxer: 15, brawler: 14, big: 21, knife: 12, wiry: 12 };
export const FRANK_CAPACITY = 12;
// 1.3.8 menace: "knuckleduster 0.35, cosh 0.45, bat 0.55, knife 0.75, gun 1.0"; RT-11 force: "knuckleduster 1.35,
// chair 1.7, cosh 1.9, brick 2.0, bat 2.3"; 1.3.6 breaks: "chair 2, brick 3, lid 4, wheel brace never". Matched on a
// row's id as a whole snake_case token (a "chair_leg" is not a chair; "combat" is no bat).
export const WEAPON_MENACE = { knuckleduster: 0.35, cosh: 0.45, bat: 0.55, knife: 0.75 };
export const WEAPON_FORCE = { knuckleduster: 1.35, chair: 1.7, cosh: 1.9, brick: 2.0, bat: 2.3 };
export const WEAPON_BREAKS = { chair: 2, brick: 3, lid: 4 };
export const WEAPON_FIELDS = ['kind', 'force', 'windup_s', 'reach_m', 'wind_cost', 'breaks_after', 'hides', 'menace', 'noise', 'evidence'];
export const tokenIs = (id, word) => { const t = String(id || '').toLowerCase().split(/[_\s-]+/); return t.includes(word) && !t.includes('leg'); };
// CS-06 / 1.3.6 / canon: "Never a bottle, a glass or anything to do with drink" (read on ids and names).
export const DRINK = /\b(bottles?|glass(es)?|pints?|beers?|lagers?|whisk(e)?y|wines?|ales?|brandy|gin|vodka|rum|cider|tankards?|decanters?)\b/i;
// CS-30 "one action is held, never a queue, and a press 0.1 s early counts".
export const EARLY_S = 0.1;
// 6.11.4 "No lock-on, no meters and no health bars": words a meter or bar would show.
export const METER_WORDS = /\b(health|stamina|hp|meter|wind bar|lock[- ]?on|locked on)\b/i;
// CS-13's scene for the takedown drill (6.11.4 "set in CS-13's scene (an unlit street, wet cobbles)"); 1.4.2's light
// values: an unlit street 0.25.
export const TAKEDOWN_SCENE = { lightMax: 0.25 + 0.02, surface: 'wet_cobbles' };

export const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ');
export const has = (hay, needle) => norm(hay).includes(norm(needle));
export const hasWord = (hay, w) => new RegExp(`\\b${norm(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(norm(hay));
export const panelText = (p) => (p.title || '') + ' ' + (p.text || '');
export const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);

async function loadDriver(drill) {
  const p = join(DRIVERS, `${drill.file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-fight/${drill.file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-fight/${drill.file}.mjs has no start export` };
  if (typeof mod.default !== 'function') return { why: `test/drivers/lab-fight/${drill.file}.mjs has no default export` };
  return { mod };
}

// The page's own reads (README "What the builder owes"): { missing } when the read is not there.
export async function gameRead(page, name, arg) {
  return page.evaluate(([n, a]) => {
    const L = window.LEDGER;
    if (!L || typeof L[n] !== 'function') return { missing: true };
    try { const v = L[n](a); return { value: v === undefined ? null : JSON.parse(JSON.stringify(v)) }; } catch (e) { return { error: String(e && e.message || e).slice(0, 300) }; }
  }, [name, arg === undefined ? null : arg]);
}
export async function readLog(page) {
  return page.evaluate((path) => {
    let v = window; for (const k of path.split('.')) { if (v == null) return null; v = v[k]; }
    return Array.isArray(v) ? JSON.parse(JSON.stringify(v)) : null;
  }, FIGHT_LOG);
}
const logLength = async (page) => ((await readLog(page)) || []).length;
const snap = (g) => g.page.evaluate(() => window.__mon.snapshot());
async function fighters(g) {
  const v = await gameRead(g.page, 'fighters');
  if (v.missing) return { missing: true, why: 'no LEDGER.fighters() read' };
  if (v.error || !Array.isArray(v.value)) return { why: v.error || 'fighters() gave no list' };
  return { list: v.value };
}
const frankOf = (list) => (list || []).find((m) => m.frank === true || m.side === 'frank') || null;

// Route R's window inside one drill, from the run by keys of the same drill, seed and temper (B1's routeWindow, as
// amended by hb-20261215-2117-verify, B-183: no blueprint line sets a drill's length): S the steps its start took
// and L all its steps; the mark falls by seed in the first half of the play, the restore a quarter of it later.
export function routeWindow(keysRun) {
  const S = keysRun && Number.isInteger(keysRun.startSteps) ? keysRun.startSteps : null;
  const L = keysRun && Number.isInteger(keysRun.driverSteps) ? keysRun.driverSteps : null;
  if (S == null || L == null || L - S < 4) return null;
  const play = L - S, replay = Math.max(1, Math.floor(play / 4));
  const lo = S + 1, hi = Math.min(S + Math.max(1, Math.floor(play / 2)), L - replay - 1);
  return hi >= lo ? { lo, hi, replay, startSteps: S, steps: L } : null;
}

// A watched door, as B6's: every press logged by device, the driver's ticks capped, and every 10 driver steps (and
// at the end) the oracle reads the screen itself (panels and prompts, kept as seen).
async function watchedDoor(g, seed, route, seen, win = null) {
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
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, lo, hi) : undefined, replay });
  return { door: Object.freeze({ ...door }), applied, read, steps: () => ticked };
}
const newSeen = () => ({ panels: [], prompts: [], devices: {} });

// Each drill start's drawn scene (Finish "its lab's materials and props carry C5's grime (5.12.5) and C6's wet rows,
// checked over every drill start's drawn scene"; 6.11.1 "Lab grime and wet-row measure"), as B6's O7 reads it, with
// the drill's men (fighters()) and the drill's own read (labDrill()).
async function startScene(g) {
  const page = g.page;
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
  const men = await fighters(g);
  const drill = await gameRead(page, 'labDrill');
  const s = await snap(g);
  const where = {};
  for (const m of men.list || []) {
    const p = m.frank ? s.frank : (s.people || {})[m.id];
    where[m.id] = p && s.frank ? r3(Math.hypot(p.x - s.frank.x, p.y - s.frank.y)) : null;
  }
  return { look: JSON.parse(JSON.stringify(look || null)), wet: JSON.parse(JSON.stringify(wet || null)), drawn, men: men.list || null, menWhy: men.why || null, where, labDrill: drill.value || null, labDrillWhy: drill.missing ? 'no LEDGER.labDrill() read' : drill.error || null };
}

// O1, O9: one drill played whole: launch, the driver's start (with the opponent's temper) then its play, by keys
// (route null), the stubbed pad ('P') or a reload mid-drill ('R', its window from the key run). Never judges.
export async function playDrill(dist, seed, drill, route, temper, win = null) {
  const rec = { seed, drill: drill.id, file: drill.file, route, temper, driver: false, seen: newSeen() };
  let g = null;
  try {
    g = await openGame(dist, { seed, log: join(LOGS, `drill-${drill.file}-${temper}-${seed}-${route || 'keys'}.jsonl`) });
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(drill);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.seen, win);
    try { await mod.start(w.door, { seed, temper }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.startSteps = w.steps();
    rec.controlAtStart = await g.door.control();
    await w.read();
    rec.panelsAtPlay = rec.seen.panels.length;
    rec.promptsAtPlay = rec.seen.prompts.length;
    if (route === null) rec.startScene = await startScene(g);
    const logFrom = await logLength(g.page);
    try { await mod.default(w.door, { seed, temper }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    await w.read();
    const log = (await readLog(g.page)) || [];
    rec.hasLog = (await readLog(g.page)) !== null;
    const L = log.slice(logFrom);
    rec.fought = { playerContacts: L.filter((e) => e.ev === 'hit_contact' && e.actor === 'player').length, endings: L.filter((e) => ['knockdown', 'ko', 'yield', 'flee', 'beg', 'death'].includes(e.ev)).length, events: L.length };
    rec.applied = w.applied();
    rec.driverSteps = w.steps();
    rec.faults = ((await snap(g)).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
    if (g) await g.close();
  }
  return rec;
}

// Launch and the driver's start only (by keys), for the runs the oracle plays itself.
async function begin(dist, seed, drill, temper, tag) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${tag}-${drill.file}-${temper}-${seed}.jsonl`) });
  const rec = { seed, drill: drill.id, temper, driver: false, presses: [], step: 0 };
  rec.launched = !!(g.launched && g.launched.ok === true);
  const { mod, why } = await loadDriver(drill);
  if (!mod) { rec.why = why; return { g, rec }; }
  rec.driver = true;
  try { await mod.start((await watchedDoor(g, seed, null, newSeen())).door, { seed, temper }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
  rec.controlAtStart = await g.door.control();
  return { g, rec, mod };
}
async function finish(g, rec) {
  rec.pageErrors = g ? g.errors.length : 0; rec.pageErrorFirst = g ? g.errors[0] || null : null;
  if (g) await g.close();
  return rec;
}
async function press(g, rec, b, action, what) {
  const a = await g.door.press({ device: b.device, control: b.control, action });
  rec.presses.push({ step: rec.step, what, control: b.control, action, ok: !!(a && a.ok !== false), error: a && a.ok === false ? a.error : undefined });
}
async function tick(g, rec, n = 1) { await g.door.tick({ steps: n }); rec.step += n; }
// Reset by the driver's RESET (pad or key), then RESET_ANSWER steps: B1's "Reset puts Frank back at the drill's start
// within 6 steps (100 ms)".
export const RESET_ANSWER = 6;
async function reset(g, rec, mod, device) {
  const R = (mod && mod.RESET) || {};
  const control = device === 'pad' ? R.pad : R.key;
  if (!control) throw new Error(`the driver names no RESET.${device === 'pad' ? 'pad' : 'key'}`);
  await press(g, rec, { device: device === 'pad' ? 'pad' : 'keyboard', control }, 'tap', `reset-${device}`);
  await tick(g, rec, RESET_ANSWER);
}

// The fight's men by the monitor channel, relative to Frank's start (positions only: the town's clock runs on).
function bodies(s, f0) {
  const f = s.frank;
  if (!f || !f0) return null;
  const out = { frank: [r3(f.x - f0.x), r3(f.y - f0.y)] };
  for (const [id, p] of Object.entries(s.people || {})) if (p.space === f.space && Math.hypot(p.x - f.x, p.y - f.y) <= SCENE_M) out[id] = [r3(p.x - f0.x), r3(p.y - f0.y)];
  return out;
}
// The fight record from an index on, its times relative to the first event's (a pass's own zero).
function recordFrom(log, from) {
  const part = (log || []).slice(from);
  const t0 = part.length ? part[0].t : 0;
  return part.map((e) => JSON.stringify({ ...e, t: r3(e.t - t0) }));
}

// O2: Reset. In each drill (careful opponent): Reset by its pad button, a fixed pad script of 600 steps (10 s; 6.11.1
// S "the first 10 s of state compared"); Reset by its key, the same script again. Both passes start from Reset.
export const RESET_SCRIPT_STEPS = 600;
export function resetScript() {
  return [[30, PAD.jab, 'tap'], [90, PAD.guard, 'down'], [150, PAD.guard, 'up'], [180, PAD.heavy, 'tap'], [300, PAD.jab, 'tap'],
    [360, PAD.guard, 'down'], [450, PAD.guard, 'up'], [480, PAD.jab, 'tap'], [540, PAD.heavy, 'tap']];
}
async function runFixed(g, rec, script, total, every = 30) {
  const s0 = await snap(g);
  const f0 = s0.frank;
  const track = [];
  const logFrom = await logLength(g.page);
  for (let n = 0; n < total; n++) {
    for (const [at, b, action] of script) if (at === n) await press(g, rec, b, action, 'script');
    await tick(g, rec, 1);
    if ((n + 1) % every === 0) track.push({ n: n + 1, bodies: bodies(await snap(g), f0) });
  }
  return { f0: f0 && { x: r3(f0.x), y: r3(f0.y), space: f0.space }, track, record: recordFrom(await readLog(g.page), logFrom) };
}
export async function resetRun(dist, seed, drill) {
  let g = null, rec = { seed, drill: drill.id };
  try {
    const b = await begin(dist, seed, drill, 'careful', 'reset');
    g = b.g; rec = b.rec;
    if (!b.mod) return rec;
    const R = b.mod.RESET || {};
    rec.reset = { key: R.key || null, pad: R.pad || null };
    const scr = await g.door.screen();
    rec.resetShown = scr.prompts.some((p) => has(p.text, 'reset')) || scr.panels.some((p) => has(panelText(p), 'reset'));
    const s0 = (await snap(g)).frank;
    rec.start = s0 && { x: r3(s0.x), y: r3(s0.y), space: s0.space };
    if (!rec.reset.pad || !rec.reset.key) { rec.why = 'the driver names no RESET { key, pad }'; return rec; }
    await reset(g, rec, b.mod, 'pad');
    rec.first = await runFixed(g, rec, resetScript(), RESET_SCRIPT_STEPS);
    await reset(g, rec, b.mod, 'key');
    rec.again = await runFixed(g, rec, resetScript(), RESET_SCRIPT_STEPS);
    const off = (f) => (rec.start && f ? r3(Math.hypot(f.x - rec.start.x, f.y - rec.start.y)) : null);
    rec.offStartPad = off(rec.first.f0); rec.offStartKey = off(rec.again.f0);
    rec.faults = ((await snap(g)).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally { await finish(g, rec); }
  return rec;
}

// O3, O4, O5's bot half: the lab bots' runs through LEDGER.labBot (README), each drill brought up by its driver
// (careful opponent), so the runs are the lab's; then REPLAYS of its careful runs one at a time into the record.
export async function botRuns(dist, seed, { runs = RUNS, again = true, control = CONTROL_RUNS, drills = DRILLS } = {}) {
  const rec = { seed, drills: {} };
  for (const drill of drills) {
    let g = null, r = { seed, drill: drill.id };
    try {
      const b = await begin(dist, seed, drill, 'careful', 'bot');
      g = b.g; r = { ...b.rec, bots: {} };
      if (!b.mod) { rec.drills[drill.id] = r; continue; }
      let missing = false;
      for (const bot of BOTS) {
        for (const temper of TEMPERS) {
          const t0 = Date.now();
          const v = await gameRead(g.page, 'labBot', { lab: LAB_ID, drill: drill.id, bot, temper, runs, seed });
          if (v.missing) { r.why = 'no LEDGER.labBot read'; missing = true; break; }
          r.bots[`${bot}|${temper}`] = { ...(v.value || v), ms: Date.now() - t0 };
          if (again) {
            const a = await gameRead(g.page, 'labBot', { lab: LAB_ID, drill: drill.id, bot, temper, runs: AGAIN_RUNS, seed });
            const c = await gameRead(g.page, 'labBot', { lab: LAB_ID, drill: drill.id, bot, temper, runs: AGAIN_RUNS, seed });
            r.bots[`${bot}|${temper}`].again = { a: a.value && a.value.endings, b: c.value && c.value.endings };
          }
        }
        if (missing) break;
      }
      if (!missing && control) {
        const c = await gameRead(g.page, 'labBot', { lab: LAB_ID, drill: drill.id, bot: 'careful', temper: 'careful', runs: control, seed, reaction: 0 });
        r.control = c.value || c;
      }
      if (!missing) {
        r.replays = [];
        for (const k of REPLAYS) {
          const from = await logLength(g.page);
          const v = await gameRead(g.page, 'labBot', { lab: LAB_ID, drill: drill.id, bot: 'careful', temper: 'careful', runs: 1, first: k, seed, record: true });
          const L = ((await readLog(g.page)) || []).slice(from);
          r.replays.push({ k, answer: v.value || v, events: L.length, span: L.length ? r3(L[L.length - 1].t - L[0].t) : null,
            playerActs: L.filter((e) => e.actor === 'player' && (e.ev === 'hit_start' || (e.ev === 'input' && /grab|choke/.test(e.action || '')))).length,
            foeStarts: L.filter((e) => e.ev === 'hit_start' && e.actor && e.actor !== 'player').length,
            endEvents: L.filter((e) => ['knockdown', 'ko', 'yield', 'flee', 'beg', 'death'].includes(e.ev)).length });
        }
      }
      r.faults = ((await snap(g)).faults || []).length;
    } catch (e) {
      r.error = String(e && e.message || e).slice(0, 300);
    } finally { await finish(g, r); }
    rec.drills[drill.id] = r;
    if (r.why === 'no LEDGER.labBot read' || !r.driver) { for (const d of drills) if (!rec.drills[d.id]) rec.drills[d.id] = { seed, drill: d.id, why: r.why || 'not run: the first drill had no driver' }; break; }
  }
  return rec;
}

// O5: two men's blows (Two on one) and Ron's (Two on two): from Reset, the oracle jabs once (pad X) and holds the
// guard (pad RB) for 30 s (20 s with Ron) and reads the fight record and fighters() at the start.
export const GUARD_STEPS = { 'LAB-RING-2V1': 1800, 'LAB-RING-RON': 1200 };
export async function guardRun(dist, seed, drill) {
  let g = null, rec = { seed, drill: drill.id };
  try {
    const b = await begin(dist, seed, drill, 'careful', 'guard');
    g = b.g; rec = b.rec;
    if (!b.mod) return rec;
    await reset(g, rec, b.mod, 'key');
    const men = await fighters(g);
    rec.men = men.list || null; rec.menWhy = men.why || null;
    const logFrom = await logLength(g.page);
    // One jab first: a man fights back once struck (B4's contract, CS-01), so the fight is on; then the guard.
    await press(g, rec, PAD.jab, 'tap', 'opening-jab');
    await tick(g, rec, 30);
    await press(g, rec, PAD.guard, 'down', 'guard');
    for (let n = 0; n < GUARD_STEPS[drill.id]; n += 30) await tick(g, rec, 30);
    await press(g, rec, PAD.guard, 'up', 'guard');
    const all = await readLog(g.page);
    rec.hasLog = all !== null;
    rec.log = (all || []).slice(logFrom);
    rec.faults = ((await snap(g)).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally { await finish(g, rec); }
  return rec;
}

// O6: wind and states in One on one (careful opponent), from Reset, read by LEDGER.fighters() every step: (a) a jab at
// step 30, (b) a heavy at 120, (c) three heavies 80 steps apart, then 120 steps' rest; (d) up to four tries of 60 steps
// hands down then 60 steps of guard, the first pair with no blow on Frank in either taken; (e) a jab every 15 steps
// until his wind is under 0.18 (at most 40), then 160 steps read.
export async function windRun(dist, seed) {
  const drill = DRILLS[1];
  let g = null, rec = { seed, drill: drill.id };
  try {
    const b = await begin(dist, seed, drill, 'careful', 'wind');
    g = b.g; rec = { ...b.rec, wind: [], marks: {}, tries: [] };
    if (!b.mod) return rec;
    await reset(g, rec, b.mod, 'key');
    const f0 = await fighters(g);
    if (!f0.list) { rec.why = f0.why; return rec; }
    rec.men0 = f0.list.map((m) => ({ id: m.id, frank: m.frank === true, side: m.side, kind: m.kind, capacity: m.capacity, wind: r3(m.wind), condition: r3(m.condition), state: m.state }));
    const states = new Set();
    rec.logFrom = await logLength(g.page);
    rec.step0 = rec.step;
    const readStep = async () => {
      const f = await fighters(g);
      const fr = f.list ? frankOf(f.list) : null;
      rec.wind.push({ step: rec.step, wind: fr ? r3(fr.wind) : null, state: fr ? fr.state : null, emptied: fr ? fr.emptied === true : null });
      for (const m of f.list || []) states.add(m.state);
    };
    const run = async (n) => { for (let i = 0; i < n; i++) { await tick(g, rec, 1); await readStep(); } };
    await readStep();
    await run(30); rec.marks.jab = rec.step; await press(g, rec, PAD.jab, 'tap', 'jab');
    await run(90); rec.marks.heavy = rec.step; await press(g, rec, PAD.heavy, 'tap', 'heavy');
    await run(80);
    for (let k = 0; k < 3; k++) { await press(g, rec, PAD.heavy, 'tap', 'heavy-tire'); await run(80); }
    await run(120);
    for (let k = 0; k < WIND.regainTries; k++) {
      const t = { idleFrom: rec.step }; await run(60); t.idleTo = rec.step;
      await press(g, rec, PAD.guard, 'down', 'guard'); t.guardFrom = rec.step; await run(60); t.guardTo = rec.step; await press(g, rec, PAD.guard, 'up', 'guard');
      rec.tries.push(t);
      await run(30);
    }
    rec.marks.mashFrom = rec.step;
    for (let k = 0; k < 40; k++) {
      const last = rec.wind[rec.wind.length - 1];
      if (last && last.wind !== null && last.wind < WIND.emptied) break;
      await press(g, rec, PAD.jab, 'tap', 'mash'); await run(15);
    }
    rec.marks.mashTo = rec.step;
    await run(160);
    rec.states = [...states];
    rec.log = ((await readLog(g.page)) || []).slice(rec.logFrom);
    rec.faults = ((await snap(g)).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally { await finish(g, rec); }
  return rec;
}

// O7: the fight's data, read once in the knife drill: LEDGER.fighterKinds(), LEDGER.weapons(), and its men.
export async function dataReads(dist, seed) {
  let g = null, rec = { seed };
  try {
    const b = await begin(dist, seed, DRILLS[4], 'careful', 'data');
    g = b.g; rec = b.rec;
    if (!b.mod) return rec;
    rec.kinds = await gameRead(g.page, 'fighterKinds');
    rec.weapons = await gameRead(g.page, 'weapons');
    rec.men = await gameRead(g.page, 'fighters');
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally { await finish(g, rec); }
  return rec;
}

// O8: the held press (CS-30), in One on one, four passes each from Reset: (A) a heavy 30 steps in, its recovery_end
// read as E steps after its press; (B) the heavy, then a jab at E - 5 steps (0.083 s early: counts, starts as the
// heavy ends); (C) the heavy, then jabs at E - 20, E - 15 and E - 12 (0.2 s early and more: never held); (D) the
// heavy, then jabs at E - 5 and E - 3 (two presses in the window: one blow, never a queue).
export const HELD = { at: 30, early: 5, tooEarly: [20, 15, 12], twice: [5, 3], after: 120 };
export async function heldRun(dist, seed) {
  const drill = DRILLS[1];
  let g = null, rec = { seed, drill: drill.id };
  try {
    const b = await begin(dist, seed, drill, 'careful', 'held');
    g = b.g; rec = { ...b.rec, passes: {} };
    if (!b.mod) return rec;
    const pass = async (name, jabOffsets, E) => {
      await reset(g, rec, b.mod, 'key');
      const logFrom = await logLength(g.page);
      const p = { presses: [] };
      for (let n = 0; n < HELD.at; n++) await tick(g, rec, 1);
      const heavyStep = rec.step;
      await press(g, rec, PAD.heavy, 'tap', 'held-heavy');
      const jabAt = (jabOffsets || []).map((k) => heavyStep + E - k);
      const until = heavyStep + (E || 120) + HELD.after;
      while (rec.step < until) {
        for (const s of jabAt) if (s === rec.step) { await press(g, rec, PAD.jab, 'tap', 'held-jab'); p.presses.push(s - heavyStep); }
        await tick(g, rec, 1);
      }
      const all = await readLog(g.page);
      p.hasLog = all !== null;
      p.log = (all || []).slice(logFrom);
      rec.passes[name] = p;
      return p;
    };
    const A = await pass('A', [], null);
    const tie = heavyTie(A.log);
    rec.E = tie.E; rec.tieA = tie;
    if (!(Number.isInteger(tie.E) && tie.E > HELD.tooEarly[0])) { rec.why = tie.why || `the heavy ends ${tie.E} steps after its press, too soon to press before it`; return rec; }
    await pass('B', [HELD.early], tie.E);
    await pass('C', HELD.tooEarly, tie.E);
    await pass('D', HELD.twice, tie.E);
    rec.faults = ((await snap(g)).faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally { await finish(g, rec); }
  return rec;
}
// The heavy's end in steps after its press: the record's player input (heavy) and the next player recovery_end.
export function heavyTie(log) {
  const L = log || [];
  const inp = L.find((e) => e.ev === 'input' && e.actor === 'player' && e.action === 'heavy');
  if (!inp) return { why: `no player heavy input in the record (${L.length} events)` };
  const end = L.find((e) => e.ev === 'recovery_end' && e.actor === 'player' && e.t > inp.t);
  if (!end) return { why: 'no player recovery_end after the heavy in the record (melee_drills.py\'s "the attacker can act again")' };
  return { E: Math.round((end.t - inp.t) / STEP_S), inputT: r3(inp.t), endT: r3(end.t) };
}

// ---------- the verdicts ----------
export const clean = (r) => !!(r && r.launched && r.driver && !r.startError && !r.driverError && !r.error && r.pageErrors === 0);
const startClean = (r) => !!(r && r.launched && r.driver && !r.startError && !r.error && r.pageErrors === 0);
export const why = (r) => (r && (r.why || r.startError || r.driverError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null) || (r.launched === false ? 'the game did not launch' : null))) || null;
const panelWith = (seen, words) => seen.panels.some((t) => words.every((w) => hasWord(t, w)));
// The done panel: seen while the drill was played (after start), naming the drill and a done word not preceded by
// "not" or a nought (as B1's and B6's).
const doneShown = (seen, drill, from = 0) => seen.panels.slice(from).some((t) => drill.words.every((w) => hasWord(t, w)) && /\b(complete|completed|done|finished)\b/i.test(t) && !/\b(not|never|0)\s+(yet\s+)?(complete|completed|done|finished)\b/i.test(t) && !/\b(complete|completed|done|finished)\s*:?\s*0\b/i.test(t));

// The drill's men at its start (key runs only): the foes and Ron as the drill names them, every one within 8 m; the
// takedown's man unaware, in an unlit street on wet cobbles (labDrill()).
export function judgeMen(r, drill) {
  const s = r.startScene;
  if (!s) return { ok: false, line: 'no start scene read' };
  if (!s.men) return { ok: false, line: s.menWhy || 'no fighters() read' };
  const foes = s.men.filter((m) => m.side === 'foe'), allies = s.men.filter((m) => m.side === 'ally');
  const frank = s.men.filter((m) => m.frank === true || m.side === 'frank');
  const far = s.men.filter((m) => s.where[m.id] === null || s.where[m.id] > SCENE_M);
  let ok = frank.length === 1 && foes.length === drill.foes && allies.length === drill.allies && !far.length;
  let extra = '';
  if (drill.id === 'LAB-RING-RON') { const ronOk = allies.length === 1 && /^ron$/i.test(allies[0].id); ok = ok && ronOk; extra += ronOk ? '' : `; Ron's id is not "ron" (${allies.map((a) => a.id).join(',')})`; }
  if (drill.id === 'LAB-RING-TAKEDOWN') {
    const d = s.labDrill || {};
    const unaware = foes.length === 1 && foes[0].aware === false;
    const place = Number.isFinite(d.light) && d.light <= TAKEDOWN_SCENE.lightMax && d.surface === TAKEDOWN_SCENE.surface && d.wet === true;
    ok = ok && unaware && place;
    extra += `; the man ${unaware ? 'unaware' : 'not read as unaware (aware false owed)'}; light ${d.light}, surface ${d.surface}, wet ${d.wet}${place ? '' : ` (owed an unlit street at most 0.25, wet_cobbles, wet; ${s.labDrillWhy || ''})`}`;
  }
  return { ok, line: `men at the start: Frank ${frank.length}, foes ${foes.length} (owed ${drill.foes}), allies ${allies.length} (owed ${drill.allies})${far.length ? `; beyond ${SCENE_M} m or unplaced: ${far.map((m) => m.id).join(', ')}` : ''}${extra}` };
}

// O1: the Fight ring reached from the Labs menu, its six drills listed, the temper offered, each drill's men as it
// names them, and each drill whole (a fight fought, then the done panel) by keys, by the stubbed pad and with a reload
// mid-drill; no meter or lock-on words while it is played.
export function judgeWhole(r) {
  const drill = DRILLS.find((d) => d.id === r.drill);
  const lines = [];
  const menus = panelWith(r.seen, ['labs', LAB_NAME]);
  const list = r.seen.panels.some((t) => hasWord(t, LAB_NAME) && DRILLS.every((d) => d.words.every((w) => hasWord(t, w))));
  const temper = r.seen.panels.some((t) => hasWord(t, 'careful') && hasWord(t, 'wild'));
  const byKeys = r.route !== 'P' ? !(r.seen.devices.pad > 0) : true;
  const byPad = r.route === 'P' ? !(r.seen.devices.keyboard > 0) && !(r.seen.devices.mouse > 0) : true;
  const routeOk = !r.route || !!(r.applied && r.applied.complete !== false);
  const done = doneShown(r.seen, drill, r.panelsAtPlay || 0);
  const meters = [...r.seen.panels.slice(r.panelsAtPlay || 0), ...r.seen.prompts.slice(r.promptsAtPlay || 0)].filter((t) => METER_WORDS.test(t));
  const control = !!(r.controlAtStart && r.controlAtStart.movesFrank);
  const f = r.fought || {};
  const fought = !!r.hasLog && (drill.id === 'LAB-RING-TAKEDOWN' ? f.endings >= 1 : f.playerContacts >= 1 && f.endings >= 1);
  const men = r.route === null ? judgeMen(r, drill) : { ok: true, line: null };
  if (!clean(r)) lines.push(why(r));
  if (!menus) lines.push('no panel naming Labs and the Fight ring');
  if (!list) lines.push(`no panel naming the Fight ring with its six drills (${DRILLS.map((d) => d.name).join('; ')})`);
  if (!temper) lines.push('no panel offering a careful and a wild opponent');
  if (!control) lines.push('Frank not in control at the drill\'s start');
  if (r.driver && (!byKeys || !byPad)) lines.push(`devices ${JSON.stringify(r.seen.devices)} for route ${r.route || 'keys'}`);
  if (r.driver && !routeOk) lines.push(`the route was not applied whole: ${String(JSON.stringify(r.applied)).slice(0, 160)}`);
  if (r.driver && !fought) lines.push(`no fight in the record while played: ${JSON.stringify(f)} (owed a blow of Frank's landing and a man down, out, yielding or running; the takedown a man down or out)`);
  if (!done) lines.push('no done panel naming the drill after its start');
  if (men.line) lines.push(men.line);
  if (meters.length) lines.push(`meter or lock-on words while playing: ${meters.slice(0, 2).join(' | ').slice(0, 200)}`);
  if (r.faults) lines.push(`FAULTS ${r.faults}`);
  const pass = !!(clean(r) && routeOk && menus && list && temper && control && byKeys && byPad && fought && done && men.ok && !meters.length && r.faults === 0);
  return { pass, lines };
}

// O2: Reset shown; by pad and by key Frank back at the drill's start within 6 steps; the same 10 s of the fight twice.
export const SAME_PLACE_M = 0.05; // B1's
export function judgeReset(r) {
  const lines = [];
  if (!clean(r)) lines.push(why(r));
  const sameTrack = !!(r.first && r.again && r.first.track.length && JSON.stringify(r.first.track) === JSON.stringify(r.again.track));
  const sameRecord = !!(r.first && r.again && r.first.record.length > 0 && JSON.stringify(r.first.record) === JSON.stringify(r.again.record));
  const men = r.first && r.first.track.length ? r.first.track.some((x) => x.bodies && Object.keys(x.bodies).length >= 2) : false;
  const failed = (r.presses || []).find((p) => p.ok === false);
  lines.push(`Reset shown ${!!r.resetShown}; Frank from the drill's start after Reset by pad ${r.offStartPad} m, by key ${r.offStartKey} m (owed at most ${SAME_PLACE_M} m within ${RESET_ANSWER} steps); the same bodies every 30 steps ${sameTrack}; the same fight record ${sameRecord} (${r.first ? r.first.record.length : 0} events)${failed ? `; a press refused: ${failed.control} ${failed.error}` : ''}`);
  const pass = !!(clean(r) && r.resetShown && r.offStartPad !== null && r.offStartPad <= SAME_PLACE_M && r.offStartKey !== null && r.offStartKey <= SAME_PLACE_M && sameTrack && sameRecord && men && !failed && r.faults === 0);
  return { pass, lines };
}

// O3: the bots' shares against results.json, per drill and bot, over both tempers; the endings, the runs stepped, the
// same seed twice, the replays agreeing with the report, the men drawn as the row's, the reaction times as 6.11.1
// says, the control run there.
const sum = (o) => Object.values(o || {}).reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
export function shareOf(drillId, endings) {
  if (drillId === 'LAB-RING-TAKEDOWN') { const n = sum(endings); return { share: n ? (endings.out || 0) / n : null, n }; }
  const won = endings.won || 0, lost = endings.lost || 0, esc = endings.escaped || 0;
  return { share: won + lost + esc ? won / (won + lost + esc) : null, n: won + lost + esc };
}
function judgeReplays(drill, r) {
  const v = r.bots && r.bots['careful|careful'];
  const per = v && Array.isArray(v.perRun) ? v.perRun : null;
  if (!per || per.length < Math.min(PER_RUN_LOGGED, RUNS)) return { ok: false, line: `${drill.id}: the careful answer logs no perRun [{ ending, steps }] for its first ${PER_RUN_LOGGED} runs` };
  const bad = [];
  for (const x of r.replays || []) {
    const want = per[x.k];
    const a = x.answer || {};
    const ending = a.endings ? Object.entries(a.endings).filter(([, n]) => n > 0).map(([k]) => k) : [];
    const same = want && ending.length === 1 && ending[0] === want.ending;
    const span = want && Number.isFinite(x.span) && Math.abs(x.span - want.steps * STEP_S) <= 2 * STEP_S + 1e-9;
    const fought = drill.id === 'LAB-RING-TAKEDOWN' ? x.playerActs >= 1 && x.endEvents >= 0 : x.playerActs >= 1 && x.foeStarts >= 1;
    if (!(same && span && fought)) bad.push(`run ${x.k}: report ${JSON.stringify(want)}, replay ${JSON.stringify(a.endings || a.missing || a.error)}, record ${x.events} events over ${x.span} s, Frank's acts ${x.playerActs}, the men's blows ${x.foeStarts}`);
  }
  const ok = (r.replays || []).length === REPLAYS.length && bad.length === 0;
  return { ok, line: `${drill.id}: ${REPLAYS.length} runs replayed into the record ${ok ? 'agree with the report' : 'do not agree: ' + bad.join('; ').slice(0, 400) || 'none replayed'}` };
}
function judgeKinds(drill, v) {
  const want = ROW_KINDS[drill.id];
  if (!want) return { ok: true, line: null };
  const k = v && v.kinds_drawn;
  if (!k || typeof k !== 'object') return { ok: false, line: 'no kinds_drawn' };
  const n = sum(k);
  const bad = Object.keys(k).filter((x) => !want.includes(x) && k[x] > 0);
  const off = want.filter((x) => Math.abs((k[x] || 0) / (n || 1) - 1 / want.length) > KIND_SHARE_SLACK + 1e-9);
  return { ok: n > 0 && !bad.length && !off.length, line: `kinds ${JSON.stringify(k)}${bad.length || off.length ? ` (owed ${want.join(', ')}, each ${(100 / want.length).toFixed(0)}% within ${KIND_SHARE_SLACK * 100})` : ''}` };
}
export function judgeShares(rec) {
  const F = figures();
  const lines = [];
  let pass = true;
  for (const drill of DRILLS) {
    const r = rec.drills[drill.id];
    if (!r || !r.bots || r.why || !clean(r)) { pass = false; lines.push(`${drill.id}: no runs (${why(r) || 'not run'})`); continue; }
    if (r.faults) { pass = false; lines.push(`${drill.id}: FAULTS ${r.faults}`); }
    const rp = judgeReplays(drill, r);
    if (!rp.ok) pass = false;
    lines.push(rp.line);
    for (const bot of BOTS) {
      const f = F[drill.id][bot];
      let won = 0, dec = 0, all = 0;
      const per = [];
      let rxN = 0, rxSum = 0, rxMin = Infinity;
      const sources = new Set();
      for (const temper of TEMPERS) {
        const v = r.bots[`${bot}|${temper}`];
        if (!v || !v.endings) { pass = false; per.push(`${temper}: no answer (${v && (v.error || (v.missing && 'no LEDGER.labBot read')) || 'not run'})`); continue; }
        const n = sum(v.endings);
        const { share, n: d } = shareOf(drill.id, v.endings);
        const counted = n === RUNS && v.runs === RUNS;
        const stepped = Number.isFinite(v.steps) && v.steps >= RUNS * MEAN_RUN_MIN_STEPS;
        const again = v.again ? JSON.stringify(v.again.a) === JSON.stringify(v.again.b) && !!v.again.a : false;
        const kinds = judgeKinds(drill, v);
        if (!(counted && stepped && again && kinds.ok)) pass = false;
        if (drill.id === 'LAB-RING-TAKEDOWN') { won += v.endings.out || 0; dec += n; } else { won += v.endings.won || 0; dec += d; all += n; }
        per.push(`${temper}: ${share === null ? '?' : (share * 100).toFixed(1)}% of ${d}${counted ? '' : ` (runs ${n}, owed ${RUNS})`}${stepped ? '' : ` (${v.steps} steps, at least ${RUNS * MEAN_RUN_MIN_STEPS} owed)`}${again ? '' : ' (the same seed did not give the same endings twice)'}${kinds.line ? '; ' + kinds.line : ''}`);
        const rx = v.reactions || {};
        if (Number.isFinite(rx.count) && rx.count > 0 && Number.isFinite(rx.mean_s)) { rxN += rx.count; rxSum += rx.mean_s * rx.count; rxMin = Math.min(rxMin, Number.isFinite(rx.min_s) ? rx.min_s : -Infinity); }
        sources.add(typeof rx.source === 'string' ? rx.source : '(none)');
      }
      const share = dec ? won / dec : null;
      const gap = share === null ? null : share - f.fig;
      const inWindow = f.under !== null ? share !== null && share < f.under : gap !== null && gap <= f.above + 1e-9 && gap >= -f.below - 1e-9;
      if (f.judged && !inWindow) pass = false;
      const mean = rxN ? rxSum / rxN : null;
      const src = [...sources][0];
      const allowed = drill.id === 'LAB-RING-TAKEDOWN' ? [SOURCE_FIRST] : [SOURCE_FIRST, SOURCE_SIM];
      const band = REACTION[src] && REACTION[src][bot];
      const rxOk = sources.size === 1 && allowed.includes(src) && !!band && rxN >= REACTION.events && mean >= band[0] - 1e-9 && mean <= band[1] + 1e-9 && rxMin >= REACTION.min;
      if (!rxOk) pass = false;
      const window = f.under !== null ? `under ${f.under * 100}%` : `-${f.below * 100} to +${f.above * 100}`;
      const allLine = drill.id === 'LAB-RING-2V1' && all ? `; of all fights ${(won / all * 100).toFixed(1)}% (FIT-P18's 15 to 35%, results.json ${(f.allFig * 100).toFixed(1)}%: logged)` : '';
      lines.push(`${drill.id} ${bot}: ${share === null ? '?' : (share * 100).toFixed(1)}% over both tempers (${f.row} ${(f.fig * 100).toFixed(1)}%, gap ${gap === null ? '?' : (gap * 100).toFixed(1)} points, window ${window}${f.judged ? '' : '; logged, not judged: no masher row, the gap is the style\'s'})${f.judged && !inWindow ? ' OUTSIDE' : ''}${allLine}; ${per.join('; ')}; reactions ${rxN} events, mean ${mean === null ? '?' : mean.toFixed(3)} s, least ${Number.isFinite(rxMin) ? rxMin.toFixed(3) : '?'} s, source "${[...sources].join('", "')}"${rxOk ? '' : ` (owed: one source of ${allowed.map((x) => `"${x}"`).join(' or ')}, ${REACTION.events} events or more, its mean band, none under ${REACTION.min} s)`}`);
    }
    const c = r.control;
    if (!c || !c.endings) { pass = false; lines.push(`${drill.id}: no control run (reaction 0)`); }
    else {
      const { share } = shareOf(drill.id, c.endings);
      const cr = c.reactions || {};
      const zero = cr.count === 0 || (cr.mean_s === 0 && (cr.max_s === undefined || cr.max_s === 0));
      if (!zero) pass = false;
      lines.push(`${drill.id} control (careful, careful opponent, reaction 0): ${share === null ? '?' : (share * 100).toFixed(1)}% of ${sum(c.endings)}, logged${zero ? '' : '; its reaction times are not 0'}`);
    }
  }
  return { pass: !!pass, lines };
}

// O4: the temper (CS-09): each drill's careful and wild opponent set by the temper model's dials, the two different,
// both in 0 to 1 (nerve as a shift on the kind's draw); the yield and run shares in One on one logged beside
// results.json's as a lead.
export const DIALS = ['greed', 'mouth', 'law', 'grudge'];
export function judgeTemper(rec) {
  const F = figures().temper;
  const lines = [];
  let pass = true;
  for (const drill of DRILLS) {
    const r = rec.drills[drill.id];
    if (!r || !r.bots || r.why) { pass = false; lines.push(`${drill.id}: no runs (${why(r) || 'not run'})`); continue; }
    const seen = {};
    for (const temper of TEMPERS) {
      const v = r.bots[`careful|${temper}`];
      const t = v && v.temper;
      const ok = !!(t && t.name === temper && Number.isFinite(t.nerve_shift) && t.nerve_shift >= -0.5 && t.nerve_shift <= 0.5 && t.dials && DIALS.every((k) => Number.isFinite(t.dials[k]) && t.dials[k] >= 0 && t.dials[k] <= 1));
      if (!ok) { pass = false; lines.push(`${drill.id} ${temper}: the answer's temper ${JSON.stringify(t || null).slice(0, 160)} (owed { name, nerve_shift -0.5 to 0.5, dials { greed, mouth, law, grudge } 0 to 1 })`); }
      seen[temper] = JSON.stringify(t ? [t.nerve_shift, ...DIALS.map((k) => t.dials && t.dials[k])] : null);
    }
    if (seen.careful && seen.careful === seen.wild) { pass = false; lines.push(`${drill.id}: the careful and the wild opponent are set the same`); }
  }
  const one = rec.drills['LAB-RING-1V1'];
  let n = 0, y = 0, fl = 0;
  for (const temper of TEMPERS) { const v = one && one.bots && one.bots[`careful|${temper}`]; if (v && v.foes) { n += v.runs || 0; y += v.foes.yielded || 0; fl += v.foes.fled || 0; } }
  lines.push(`1v1, the careful bot over both tempers (logged, a lead): men yield ${n ? (y / n * 100).toFixed(1) : '?'}% (results.json ${(F.yielded * 100).toFixed(0)}% of all its fights), run ${n ? (fl / n * 100).toFixed(1) : '?'}% (${(F.fled * 100).toFixed(0)}%)`);
  return { pass: !!pass, lines };
}

// O5: never two blows at the same man starting under 0.4 s apart from two different men; both men swing; Ron's blows
// land on the other side; the bots' own runs report the same (swings.min_gap_s, per man struck).
// Each man's blow is paired with the man it was at: the first hit_contact, block or miss of his after the start that
// names a target (block: actor the striker, target the guard's man).
function blowsAt(log) {
  const L = [...(log || [])].sort((a, b) => a.t - b.t);
  const out = [];
  for (let i = 0; i < L.length; i++) {
    const e = L[i];
    if (e.ev !== 'hit_start' || !e.actor || e.actor === 'player') continue;
    const end = L.slice(i + 1).find((x) => x.actor === e.actor && ['hit_contact', 'block', 'miss'].includes(x.ev));
    out.push({ actor: e.actor, t: e.t, target: e.target || (end && end.target) || null });
  }
  return out;
}
function leastGap(blows) {
  let min = Infinity;
  const byTarget = {};
  for (const b of blows) if (b.target) (byTarget[b.target] ||= []).push(b);
  for (const list of Object.values(byTarget)) for (let i = 1; i < list.length; i++) if (list[i].actor !== list[i - 1].actor) min = Math.min(min, list[i].t - list[i - 1].t);
  return min;
}
export function judgeSwings(two, ron, rec) {
  const lines = [];
  let pass = true;
  for (const r of two) {
    if (!clean(r) || !r.hasLog) { pass = false; lines.push(`two on one ${r.seed}: ${why(r) || 'no fight record'}`); continue; }
    const foes = new Set((r.men || []).filter((m) => m.side === 'foe').map((m) => m.id));
    const blows = blowsAt(r.log).filter((b) => foes.has(b.actor));
    const byMan = {};
    for (const b of blows) byMan[b.actor] = (byMan[b.actor] || 0) + 1;
    const untargeted = blows.filter((b) => !b.target).length;
    const minGap = leastGap(blows);
    const ok = foes.size === 2 && Object.keys(byMan).length === 2 && Object.values(byMan).every((k) => k >= 2) && minGap >= SWING_GAP_S - TOL && untargeted === 0 && r.faults === 0;
    if (!ok) pass = false;
    lines.push(`two on one ${r.seed}, 30 s of guard: ${blows.length} blows by ${Object.keys(byMan).length} of ${foes.size} foes (${JSON.stringify(byMan)}), ${untargeted} with no man struck named; least gap between two men's blows at one man ${Number.isFinite(minGap) ? minGap.toFixed(3) : '?'} s (owed 0.4 s; each foe swinging at least twice)${r.menWhy ? '; ' + r.menWhy : ''}`);
  }
  for (const r of ron) {
    if (!clean(r) || !r.hasLog) { pass = false; lines.push(`with Ron ${r.seed}: ${why(r) || 'no fight record'}`); continue; }
    const allies = (r.men || []).filter((m) => m.side === 'ally').map((m) => m.id);
    const foes = new Set((r.men || []).filter((m) => m.side === 'foe').map((m) => m.id));
    const ronHits = (r.log || []).filter((e) => e.ev === 'hit_contact' && allies.includes(e.actor) && foes.has(e.target));
    const minGap = leastGap(blowsAt(r.log).filter((b) => foes.has(b.actor)));
    const ok = allies.length === 1 && /^ron$/i.test(allies[0]) && ronHits.length >= 1 && (!Number.isFinite(minGap) || minGap >= SWING_GAP_S - TOL) && r.faults === 0;
    if (!ok) pass = false;
    lines.push(`with Ron ${r.seed}, 20 s of guard: allies ${allies.join(',') || 'none'} (owed one, id "ron"); his blows landing on a foe ${ronHits.length} (owed 1 or more); the foes' least gap at one man ${Number.isFinite(minGap) ? minGap.toFixed(3) : 'none'} s`);
  }
  for (const id of ['LAB-RING-2V1', 'LAB-RING-RON']) {
    const r = rec && rec.drills[id];
    for (const bot of BOTS) for (const temper of TEMPERS) {
      const v = r && r.bots && r.bots[`${bot}|${temper}`];
      const s = v && v.swings;
      const ok = !!(s && Number.isFinite(s.min_gap_s) && s.min_gap_s >= SWING_GAP_S - TOL);
      if (!ok) { pass = false; lines.push(`${id} ${bot}|${temper}: the bots' runs report ${s ? JSON.stringify(s) : 'no swings { min_gap_s }'} (owed the least gap at one man, 0.4 s or more)`); }
    }
  }
  return { pass: !!pass, lines };
}

// O6: wind costs, its return (hands down, guard up) in a try with no blow on Frank, emptied under 0.18 for at least
// 1.5 s, the states' words, the capacities by kind.
export function judgeWind(r) {
  const lines = [];
  if (!clean(r) || !r.wind || r.wind.length < 2) return { pass: false, lines: [why(r) || 'no wind read'] };
  const W = r.wind;
  const at = (s) => (W.find((x) => x.step === s) || {}).wind;
  const minIn = (a, b) => Math.min(...W.filter((x) => x.step >= a && x.step <= b && x.wind !== null).map((x) => x.wind));
  const jabDrop = at(r.marks.jab) - minIn(r.marks.jab + 1, r.marks.jab + 30);
  const heavyDrop = at(r.marks.heavy) - minIn(r.marks.heavy + 1, r.marks.heavy + 30);
  const near = (v, w, t) => Number.isFinite(v) && Math.abs(v - w) <= t + 1e-9;
  const jabOk = near(jabDrop, WIND.jab, WIND.costTol), heavyOk = near(heavyDrop, WIND.heavy, WIND.costTol);
  // the record's times tied to the oracle's steps by the first player input after the log was opened
  const L = r.log || [];
  const firstInput = L.find((e) => e.ev === 'input' && e.actor === 'player');
  const firstPress = (r.presses || []).find((p) => ['jab', 'heavy', 'heavy-tire', 'mash'].includes(p.what));
  const stepOf = (t) => (firstInput && firstPress ? Math.round(firstPress.step + (t - firstInput.t) / STEP_S) : null);
  const struckIn = (a, b) => L.some((e) => (e.ev === 'hit_contact' || e.ev === 'block') && e.target === 'player' && stepOf(e.t) !== null && stepOf(e.t) >= a && stepOf(e.t) <= b);
  let idle = null, guard = null, tryUsed = null;
  for (const [i, t] of (r.tries || []).entries()) {
    if (struckIn(t.idleFrom, t.guardTo) || !firstInput) continue;
    idle = at(t.idleTo) - at(t.idleFrom); guard = at(t.guardTo) - at(t.guardFrom); tryUsed = i; break;
  }
  const idleOk = near(idle, WIND.regain, WIND.regainTol), guardOk = near(guard, WIND.regainGuard, WIND.guardTol);
  // emptied: from the first step his wind is under 0.18, by the end of the blow in hand (his next recovery_end) plus 2
  // steps, and for 1.5 s
  const first = W.findIndex((x) => x.step >= r.marks.mashFrom && x.wind !== null && x.wind < WIND.emptied);
  let emptiedSteps = 0, emptiedOk = false, by = null;
  if (first >= 0) {
    const endT = L.find((e) => e.ev === 'recovery_end' && e.actor === 'player' && stepOf(e.t) !== null && stepOf(e.t) >= W[first].step);
    by = (endT ? stepOf(endT.t) : W[first].step) + 2;
    const startIdx = W.findIndex((x, i) => i >= first && x.step <= by && (x.emptied || x.state === 'emptied'));
    if (startIdx >= 0) { for (let i = startIdx; i < W.length && (W[i].emptied || W[i].state === 'emptied'); i++) emptiedSteps++; }
    emptiedOk = startIdx >= 0 && emptiedSteps >= Math.round(WIND.emptiedS * STEPS_PER_SECOND) - 1;
  }
  const frank = (r.men0 || []).find((m) => m.frank || m.side === 'frank');
  const others = (r.men0 || []).filter((m) => !(m.frank || m.side === 'frank'));
  const capOk = !!frank && frank.capacity === FRANK_CAPACITY && others.length >= 1 && others.every((m) => KINDS[m.kind] === m.capacity);
  const words = [...new Set([...(r.states || []), ...W.map((x) => x.state)].filter(Boolean))];
  const wordsOk = words.length > 0 && words.every((w) => STATES.includes(w) || w === 'emptied');
  lines.push(`jab cost ${r3(jabDrop)} (0.12), heavy ${r3(heavyDrop)} (0.20), within ${WIND.costTol}; a second hands down +${r3(idle)} (0.12, within ${WIND.regainTol}), with the guard up +${r3(guard)} (0.24, within ${WIND.guardTol}), try ${tryUsed === null ? 'none clear of blows on Frank or no record tie' : tryUsed + 1} of ${(r.tries || []).length}`);
  lines.push(`emptied: wind under 0.18 at step ${first >= 0 ? W[first].step : 'never'}; emptied by step ${by} for ${emptiedSteps} steps (owed ${WIND.emptiedS * STEPS_PER_SECOND})`);
  lines.push(`capacities: Frank ${frank ? frank.capacity : '?'} (12); ${others.map((m) => `${m.kind} ${m.capacity} (${KINDS[m.kind] ?? 'no such kind'})`).join(', ') || 'no man'}; states seen ${words.join(', ') || 'none'}`);
  const pass = !!(jabOk && heavyOk && idleOk && guardOk && emptiedOk && capOk && wordsOk && r.faults === 0);
  return { pass, lines };
}

// O7: the fighter kinds and the weapons as data rows; the knife drill's man carries the knife row; nothing of drink.
export function judgeData(r) {
  const lines = [];
  if (!clean(r)) return { pass: false, lines: [why(r)] };
  const K = r.kinds && r.kinds.value, Wp = r.weapons && r.weapons.value;
  if (!Array.isArray(K)) lines.push(r.kinds && r.kinds.missing ? 'no LEDGER.fighterKinds() read' : `fighterKinds(): ${JSON.stringify(r.kinds).slice(0, 120)}`);
  if (!Array.isArray(Wp)) lines.push(r.weapons && r.weapons.missing ? 'no LEDGER.weapons() read' : `weapons(): ${JSON.stringify(r.weapons).slice(0, 120)}`);
  if (!Array.isArray(K) || !Array.isArray(Wp)) return { pass: false, lines };
  const kOf = (k) => K.find((x) => (x.kind || x.id) === k);
  const kindsBad = Object.entries(KINDS).filter(([k, cap]) => !kOf(k) || kOf(k).capacity !== cap || !kOf(k).src).map(([k]) => k);
  const fiveKinds = K.length >= 5 && kindsBad.length === 0;
  lines.push(`kinds ${K.length}: ${K.map((x) => `${x.kind || x.id} ${x.capacity}`).join(', ')}${kindsBad.length ? `; wrong or missing (capacity by 1.3.12, a src): ${kindsBad.join(', ')}` : ''}`);
  const rowsOf = (word) => Wp.filter((w) => tokenIs(w.id, word));
  const knives = rowsOf('knife');
  const fieldsBad = Wp.filter((w) => WEAPON_FIELDS.some((f) => !(f in w)) || !w.src).map((w) => w.id || w.name);
  const valBad = [];
  for (const [k, v] of Object.entries(WEAPON_MENACE)) for (const w of rowsOf(k)) if (w.menace !== v) valBad.push(`${w.id} menace ${w.menace} (${v})`);
  for (const [k, v] of Object.entries(WEAPON_FORCE)) for (const w of rowsOf(k)) if (w.force !== v) valBad.push(`${w.id} force ${w.force} (${v})`);
  for (const [k, v] of Object.entries(WEAPON_BREAKS)) for (const w of rowsOf(k)) if (w.breaks_after !== v) valBad.push(`${w.id} breaks after ${w.breaks_after} (${v})`);
  for (const w of Wp.filter((x) => /wheel_?brace/i.test(String(x.id || '')))) if (w.breaks_after !== null) valBad.push(`${w.id} breaks after ${w.breaks_after} (never: null)`);
  const knifeOk = knives.length >= 1 && knives.every((w) => w.kind === 'edge');
  const drink = [...K, ...Wp].filter((x) => DRINK.test(`${x.id || ''} ${x.name || ''} ${x.kind || ''}`.replace(/_/g, ' '))).map((x) => x.id || x.name || x.kind);
  const men = r.men && Array.isArray(r.men.value) ? r.men.value.filter((m) => !(m.frank || m.side === 'frank')) : [];
  const carries = men.some((m) => knives.some((w) => w.id === m.weapon));
  lines.push(`weapons ${Wp.length}: ${Wp.map((w) => w.id || w.name).join(', ')}; knife rows ${knives.length}${knifeOk ? '' : ' (owed one or more, kind edge)'}; fields missing on ${fieldsBad.join(', ') || 'none'}; values off: ${valBad.join('; ') || 'none'}; drink ${drink.join(', ') || 'none'}; the knife drill's man carries ${men.map((m) => m.weapon).join(', ') || 'nothing read'}`);
  const pass = !!(fiveKinds && knifeOk && !fieldsBad.length && !valBad.length && !drink.length && carries);
  return { pass, lines };
}

// O8: the held press.
export function judgeHeld(r) {
  if (!clean(r) || !r.passes || !r.E) return { pass: false, lines: [why(r) || 'no passes'] };
  const jabsAfterHeavy = (p) => {
    const L = p.log || [];
    const inp = L.find((e) => e.ev === 'input' && e.actor === 'player' && e.action === 'heavy');
    if (!inp) return null;
    return L.filter((e) => e.ev === 'hit_start' && e.actor === 'player' && e.action === 'jab' && e.t > inp.t).map((e) => Math.round((e.t - inp.t) / STEP_S));
  };
  const B = jabsAfterHeavy(r.passes.B || {}), C = jabsAfterHeavy(r.passes.C || {}), D = jabsAfterHeavy(r.passes.D || {});
  const E = r.E;
  const win = (s) => s >= E - 1 && s <= E + Math.round(EARLY_S * STEPS_PER_SECOND);
  const bOk = Array.isArray(B) && B.length === 1 && win(B[0]);
  const cOk = Array.isArray(C) && C.length === 0;
  const dOk = Array.isArray(D) && D.length === 1 && win(D[0]);
  const lines = [`the heavy ends ${E} steps after its press (${(E * STEP_S).toFixed(3)} s); a jab ${HELD.early} steps early: jabs at ${JSON.stringify(B)} (owed one, from step ${E - 1} to ${E + 6}); jabs ${HELD.tooEarly.join(', ')} steps early: ${JSON.stringify(C)} (owed none); jabs ${HELD.twice.join(' and ')} steps early: ${JSON.stringify(D)} (owed one)`];
  return { pass: !!(bOk && cOk && dOk && r.faults === 0), lines };
}

// O9: every drill start's drawn scene carries C5's grime and C6's wet rows (B6 O7's measure), judged on the start's
// own errors (a later play failure is O1's).
export function judgeScene(r) {
  const s = r.startScene || {}, lines = [];
  if (!startClean(r)) lines.push(why(r));
  const lk = s.look || {}, sf = lk.surfaces;
  const grimeOk = !!(sf && sf.pieces > 0 && Array.isArray(sf.without_grime) && Array.isArray(sf.without_macro_row) && sf.without_grime.length === 0 && sf.without_macro_row.length === 0);
  lines.push(sf ? `look surfaces: ${sf.pieces} pieces, ${(sf.without_grime || []).length} without grime, ${(sf.without_macro_row || []).length} without a macro row; drawn outside the root without grime: ${JSON.stringify(sf.elsewhere || {}).slice(0, 200)}` : `look({ surfaces: true }) gave no surfaces list${lk.error ? ': ' + lk.error : ''}`);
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
    lines.push(`wet rows: ${(s.drawn || []).length} lit materials drawn, ${bad.length} without a good row${bad.length ? ': ' + bad.slice(0, 4).join('; ') : ''}`);
  }
  return { pass: !!(startClean(r) && grimeOk && wetOk), lines };
}

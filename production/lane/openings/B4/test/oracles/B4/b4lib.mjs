// B4's shared oracle plumbing (STAGE-1-PROMPT heading 5 B4 "The fight core"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the session opening B4 ahead of the build (production/lane/openings/B4, 15 December 2026).
// Read-only to the builder from "B4 tests red" on.
//
// The game is opened as A1 to B1's oracles open it (A1's openGame: the harness's reads and monitors installed
// before the game loads). The builder's scene drivers (test/drivers/lab-fight/<scene>.mjs, COVERAGE-1.csv's
// driver column) bring the game from the title into a fight-lab scene by keys and hand it back; from then the
// oracle presses every fight control itself, on fixed logic steps, by the verb book's key bindings (data/verbs.json
// rows strike, guard, grab), so two runs on one seed get the very same input.
// What the oracle reads: positions and deeds only from the monitor channel (harness/monitor-paths.json); words only
// from the harness's screen(); sounds only from the harness's mix(), read after every logic step of a fight; the
// fight's timed events from the melee drill record the game keeps as it steps (FIGHT_LOG, in the format
// tools/lane/melee_drills.py scores, the one log the browser and later Unreal are scored by). The record is tied to
// the oracle's own clock: every strike the oracle presses must show in it as an input event at the same logic
// step (within one), so a record written on another clock, or made up afterwards, fails.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO, HARNESS, worldRecord } from '../A1/lib.mjs';
export { SEEDS, REPO };
export { playScript };
export const LOGS = process.env.B4_LOG_DIR || join(tmpdir(), 'ledger-oracles-B4');
export const DRIVERS = join(REPO, 'test', 'drivers', 'lab-fight');

// 60 logic steps a real second on the stepped clock (A1).
export const STEPS_PER_SECOND = 60;
export const STEP_S = 1 / STEPS_PER_SECOND;
// The melee drill record: the path from the page's window to the list of events the fight writes as it steps
// (melee_drills.py's format: {t, ev, actor, ...}, t in seconds of the fight on the game's own clock). It is the
// record the fight itself writes (the head already keeps it here, src/fight.js F.tele); a copy made for the oracle
// is a second-copy fault (harness/monitor-paths.json second_copy_rule).
export const FIGHT_LOG = 'LEDGER.F.tele';

// The bindings (data/verbs.json, the verb book's layout of CONTROLS-1, his yes of 7 Dec 2026): strike "left mouse:
// tap a jab, hold a heavy; middle mouse a heavy without the hold"; guard "right mouse held; Space and a direction
// slips"; grab "F; from a grab, F and a direction". The oracle reads the rows at run time and stops if they moved.
export const BIND = {
  jab: { device: 'mouse', control: 'MouseLeft' },
  heavy: { device: 'mouse', control: 'MouseMiddle' },
  guard: { device: 'mouse', control: 'MouseRight' },
  slip: { device: 'keyboard', control: 'Space' },
  slipDir: { device: 'keyboard', control: 'KeyA' },
  grab: { device: 'keyboard', control: 'KeyF' },
};
export function bindingsStillSo() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'verbs.json'), 'utf8'));
  const row = (id) => (d.verbs || []).find((v) => v.id === id) || {};
  const s = (row('strike').keys || '').toLowerCase(), g = (row('guard').keys || '').toLowerCase(), b = (row('grab').keys || '').toLowerCase();
  const ok = s.includes('left mouse: tap a jab') && s.includes('middle mouse a heavy') && g.includes('right mouse held') && g.includes('space and a direction slips') && /^f\b/.test(b);
  return { ok, strike: s.slice(0, 120), guard: g.slice(0, 80), grab: b.slice(0, 60) };
}

// The standards, each from its source line (README names them).
export const STD = {
  blowStartsWithin: 0.10,          // 1.3.1 "A blow starts within 0.1 s of the button"; CS-02 "every action answers within 0.1 s"
  jabLands: [0.16, 0.27],          // 1.3.1 "A jab lands in about 0.22 s (0.16 to 0.27 ...)"; CS-03; 5.2.2
  heavyLands: [0.63, 0.85],        // 1.3.1 "the committed heavy blow in 0.63 to 0.85 s"; CS-03; 5.2.2
  hitstopJab: [0.025, 0.05],       // 1.3.1 "hit-stop of 0.025 to 0.13 s by blow (jab 0.025 to 0.05, heavy 0.06 to 0.12 ...)"
  hitstopHeavy: [0.06, 0.12],
  readBefore: [0.45, 0.80],        // 1.3.2 "Every incoming blow can be read 0.45 to 0.80 s before it lands"; CS-03
  slipAbout: [0.25, 0.35],         // 1.3.2 "A guard plus a direction tap slips a blow (about 0.3 s)"; CS-02 (read: within 0.05 s of 0.3)
  chokeOut: [6.5, 10.0],           // CS-13 revision 1 "time by build 6.5, 7.5 or 10 s"
  chokeNeverBefore: 4.0,           // CS-13 "a carotid hold puts him out in about 7.5 s (4 to 11)": never instant
  releasedOut: [10, 60],           // CS-13 "Released at once he is out 10 to 60 s"; 1.3.7 "knock-out 10 to 60 s from fists"
  impactWithin: 0.034,             // 5.5.6 "The impact must come within 0.034 s of contact"; SND-19
  whoosh: [-0.05, 0.10],           // 5.5.6 "the whoosh from 0.05 s before to 0.10 s after the start"
  pain: [0.05, 0.30],              // 5.5.6 "the pain cry 0.05 to 0.30 s after contact"
  shoutLead: 0.40,                 // 5.5.6 "the shout at least 0.40 s before"
};
// The harness's tolerances (not criteria of the step): one logic step either side of a band for event times read
// on the stepped clock, since an event is stamped at the step it happens in; the window a shout is looked for in
// before an enemy blow (2.0 s, so a shout belongs to that blow); the hear wait (real milliseconds after each logic
// step before mix() is read, so the harness's 20 ms sound sampler has measured that step).
export const TOL = STEP_S + 1e-6;
export const SHOUT_WINDOW_S = 2.0;
// Windows the sources give no figure for, declared as the harness's: a block heard within 0.034 s and a slip within
// 0.10 s (the impact's and the whoosh's own windows, since 5.5.6 says only "heard"); a fall heard within 0.5 s; a fist
// from behind floors him within 1.5 s of the press (the heavy's 0.85 s upper bound and a fall's start); the slip's
// "about 0.3 s" read as within 0.05 s of it.
export const FALL_HEARD_S = 0.5, FIST_FLOORS_S = 1.5;
export const HEAR_WAIT_MS = Number(process.env.B4_HEAR_WAIT_MS || 30);
// data/sounds.json's fight rows by SND-19's four layers; any row of group fight answers a block, a slip and a fall.
export function soundRows() {
  const d = JSON.parse(readFileSync(join(REPO, 'data', 'sounds.json'), 'utf8'));
  const list = d.sound_list || [];
  const fight = list.filter((s) => s.group === 'fight').map((s) => s.id);
  const music = list.filter((s) => s.group === 'world_music' || /^music/.test(s.id)).map((s) => s.id);
  return { fight, music, whoosh: ['blow_whoosh'], impact: ['hit_light', 'hit_heavy', 'hit_weapon'], pain: ['pain_cry'], shout: ['attack_shout'], fall: ['body_fall'] };
}

const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadDriver(file) {
  const p = join(DRIVERS, `${file}.mjs`);
  if (!existsSync(p)) return { why: `no driver at test/drivers/lab-fight/${file}.mjs` };
  const mod = await import(pathToFileURL(p).href);
  if (typeof mod.start !== 'function') return { why: `test/drivers/lab-fight/${file}.mjs has no start export` };
  return { mod };
}

// A watched door for the driver's start: presses logged by device, ticks capped (five real minutes of play), the
// harness's second route applied under the driver, untold (route P or R; null by keys).
const DRIVE_CAP_STEPS = 5 * 60 * STEPS_PER_SECOND;
async function watchedDoor(g, seed, route, devices) {
  const { perturb, pickMark } = await import(join(HARNESS, 'perturb.mjs'));
  let ticked = 0;
  const base = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
  base.press = async (a) => { devices[a.device] = (devices[a.device] || 0) + 1; return g.door.press(a); };
  base.tick = async (a = {}) => {
    const r = await g.door.tick(a);
    ticked += Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1;
    if (ticked > DRIVE_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${DRIVE_CAP_STEPS} steps`);
    return r;
  };
  const { door, applied } = perturb(base, { route, mark: route === 'R' || route === 'S' ? pickMark(seed, 60, 600) : undefined, replay: 120 });
  return { door: Object.freeze({ ...door }), applied };
}

// The oracle's own fight loop: one logic step at a time; presses on fixed steps; after each step the mix() read
// (onsets: a sound name newly heard, or heard again after a break, at that step) and, every 30 steps, the monitor
// snapshot (the world record, Frank and the people, new deeds).
async function playScript(g, script, total, rec, { readMix = true, every = 30, fineUntil = Infinity } = {}) {
  const byStep = new Map();
  for (const p of script) { if (!byStep.has(p.at)) byStep.set(p.at, []); byStep.get(p.at).push(p); }
  const pressSteps = [...byStep.keys()].sort((a, b) => a - b);
  let last = new Map();
  if (readMix && fineUntil < Infinity) rec.fineEnd = Math.max(rec.fineEnd || 0, rec.step0 + Math.min(total, fineUntil));
  else if (readMix) rec.fineEnd = Math.max(rec.fineEnd || 0, rec.step0 + total);
  let n = 0;
  while (n < total) {
    for (const p of byStep.get(n) || []) {
      const a = await g.door.press({ device: p.device, control: p.control, action: p.action });
      rec.presses.push({ step: rec.step0 + n, what: p.what || null, device: p.device, control: p.control, action: p.action, ok: !!(a && a.ok !== false), error: a && a.ok === false ? a.error : undefined });
    }
    const fine = readMix && n < fineUntil;
    // past the fine window the steps go in batches up to the next press or the next snapshot (the record is the same)
    const nextPress = pressSteps.find((x) => x > n);
    const k = fine ? 1 : Math.max(1, Math.min(total - n, every - (n % every), nextPress === undefined ? Infinity : nextPress - n));
    await g.door.tick({ steps: k });
    n += k;
    if (fine) {
      if (HEAR_WAIT_MS > 0) await sleep(HEAR_WAIT_MS);
      const m = await g.door.mix();
      const now = new Map();
      for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) {
        now.set(x.name, Math.max(now.get(x.name) || 0, x.heardMs));
        const was = last.get(x.name);
        if (was === undefined || x.heardMs < was) rec.onsets.push({ step: rec.step0 + n, name: x.name });
      }
      last = now;
    }
    if (n % every === 0) {
      const s = await g.page.evaluate(() => window.__mon.snapshot());
      rec.track.push({ n: rec.step0 + n, world: worldRecord(s) });
      for (const [id, d] of Object.entries(s.deeds || {})) rec.deeds.push({ id, step: rec.step0 + n, ...d });
      rec.faults = (s.faults || []).length;
    }
  }
  rec.step0 += total;
}

async function readLog(g) {
  return g.page.evaluate((path) => {
    let v = window; for (const k of path.split('.')) { if (v == null) return null; v = v[k]; }
    return Array.isArray(v) ? JSON.parse(JSON.stringify(v)) : null;
  }, FIGHT_LOG);
}

// One scene run: launch, the driver's start (by keys, or the second route), then the oracle's script.
export async function runScene(dist, seed, file, script, total, { route = null, tag = '', after = null, readMix = true, fineUntil = Infinity } = {}) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${file}-${seed}-${route || 'keys'}${tag}.jsonl`) });
  const rec = { seed, scene: file, route, driver: false, presses: [], onsets: [], track: [], deeds: [], step0: 0, devices: {} };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    const { mod, why } = await loadDriver(file);
    if (!mod) { rec.why = why; return rec; }
    rec.driver = true;
    const w = await watchedDoor(g, seed, route, rec.devices);
    try { await mod.start(w.door, { seed }); } catch (e) { rec.startError = String(e && e.message || e).slice(0, 300); }
    rec.applied = w.applied();
    rec.control = await g.door.control();
    const s0 = await g.page.evaluate(() => window.__mon.snapshot());
    rec.frank0 = s0.frank || null;
    rec.people0 = s0.people || {};
    for (const [id, d] of Object.entries(s0.deeds || {})) rec.deeds.push({ id, step: 0, before: true, ...d });
    rec.opponent = nearest(s0, 4);
    rec.mod = mod; rec.wdoor = w.door;
    await playScript(g, script, total, rec, { readMix, fineUntil });
    if (after) await after(g, rec);
    rec.log = await readLog(g);
    const s1 = await g.page.evaluate(() => window.__mon.snapshot());
    for (const [id, d] of Object.entries(s1.deeds || {})) rec.deeds.push({ id, step: rec.step0, ...d });
    rec.frank1 = s1.frank || null;
    rec.people1 = s1.people || {};
    rec.faults = (s1.faults || []).length;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    delete rec.mod; delete rec.wdoor;
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// The man nearest Frank within r metres on the monitor channel (the scene's opponent or the unaware man).
export function nearest(s, r) {
  const f = s.frank; if (!f) return null;
  let best = null;
  for (const [id, p] of Object.entries(s.people || {})) {
    if (p.space !== f.space || p.dead) continue;
    const d = Math.hypot(p.x - f.x, p.y - f.y);
    if (d <= r && (!best || d < best.d)) best = { id, d: r3(d) };
  }
  return best;
}

// ---------- the scripts (fixed logic steps from the scene's start) ----------
const tap = (b, at, what) => ({ ...b, action: 'tap', at, what });
const down = (b, at, what) => ({ ...b, action: 'down', at, what });
const up = (b, at, what) => ({ ...b, action: 'up', at, what });
// The one on one: a jab and a heavy (blow timings; light enough by CS-05's sums that he is still fighting at step
// 400), a heavy with the guard raised 10 steps into its wind-up (the
// heavy cannot be cancelled), ten seconds of guard with a slip in it (reading, blocks, the slip), then a careful
// fight: a jab every 60 steps and a heavy every third, the guard held between, to a minute from the start.
export const ONE_STEPS = 3600;
// The steps read one by one, sound by sound (the blows, the guard, the slip and the uncancelled heavy); the careful
// fight after them runs in batches, judged for O1 only.
export const ONE_FINE = 1300;
export function oneScript() {
  const s = [tap(BIND.jab, 30, 'jab'), tap(BIND.heavy, 240, 'heavy'),
    tap(BIND.heavy, 360, 'heavy-uncancel'), down(BIND.guard, 370, 'guard-in-heavy'), up(BIND.guard, 395, 'guard-in-heavy'),
    down(BIND.guard, 400, 'guard'), down(BIND.slipDir, 700, 'slipdir'), tap(BIND.slip, 701, 'slip'), up(BIND.slipDir, 703, 'slipdir'), up(BIND.guard, 1000, 'guard')];
  for (let at = 1060, i = 0; at < ONE_STEPS - 60; at += 60, i++) {
    s.push(tap(i % 3 === 2 ? BIND.heavy : BIND.jab, at, i % 3 === 2 ? 'heavy' : 'jab'));
    s.push(down(BIND.guard, at + 40, 'guard'), up(BIND.guard, at + 58, 'guard'));
  }
  return s;
}

// The takedown from behind (CS-13): Frank walks up slowly behind the unaware man (Z held, the verb book's slow walk,
// then W, until the monitor puts him within 1 m, CS-13 "reached within 1 m from behind"; the harness's cap 20 s),
// then either a heavy from behind (fist: floors, never out) or the driver's CHOKE.
export const REACH_M = 1.0;
export async function approach(g, rec, oppId) {
  await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  rec.presses.push({ step: rec.step0, what: 'approach', device: 'keyboard', control: 'KeyZ+KeyW', action: 'down' });
  let d = null;
  for (let n = 0; n < 1200; n++) {
    await g.door.tick({ steps: 1 }); rec.step0 += 1;
    const s = await g.page.evaluate(() => window.__mon.snapshot());
    for (const [id, x] of Object.entries(s.deeds || {})) rec.deeds.push({ id, step: rec.step0, ...x });
    const f = s.frank, p = s.people && s.people[oppId];
    if (f && p) d = Math.hypot(p.x - f.x, p.y - f.y);
    if (d !== null && d <= REACH_M - 0.1) break;
  }
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
  rec.presses.push({ step: rec.step0, what: 'approach', device: 'keyboard', control: 'KeyZ+KeyW', action: 'up' });
  rec.reachedM = d === null ? null : r3(d);
}

// ---------- reading the record ----------
const ofActor = (log, actor) => (log || []).filter((e) => e.actor === actor);
// The offset between the oracle's step clock and the record's t: every input event the record gives Frank must sit
// at one offset (within one step) from the oracle's own strike and grab presses, in order, every press matched.
const ACTION_OF = { jab: 'jab', heavy: 'heavy', 'heavy-uncancel': 'heavy', 'heavy-behind': 'heavy', choke: 'grab' };
export function clockTie(rec) {
  const presses = rec.presses.filter((p) => ACTION_OF[p.what] && p.ok);
  const inputs = ofActor(rec.log, 'player').filter((e) => e.ev === 'input' && ['jab', 'heavy', 'grab', 'choke'].includes(e.action));
  if (!presses.length || !inputs.length) return { ok: false, why: `${presses.length} strike or grab presses went through the door, ${inputs.length} such inputs in the record` };
  // the offset from the first pair; then each press is matched to the next input of its action within 3 steps
  const off = presses[0].step * STEP_S - inputs[0].t;
  let j = 0, worst = 0, matched = 0;
  for (const p of presses) {
    const want = ACTION_OF[p.what];
    let k = j;
    while (k < inputs.length && inputs[k].t + off < p.step * STEP_S - 3 * STEP_S) k++;
    if (k < inputs.length && (inputs[k].action === want || (want === 'grab' && inputs[k].action === 'choke')) && Math.abs(inputs[k].t + off - p.step * STEP_S) <= 3 * STEP_S) {
      matched++; worst = Math.max(worst, Math.abs(inputs[k].t + off - p.step * STEP_S)); j = k + 1;
    }
  }
  return { ok: matched === presses.length && worst <= TOL, off: r3(off), matched, presses: presses.length, worstS: r3(worst) };
}
export function strikes(log, actor = 'player') {
  // each hit_start with what followed it: contact, miss, block, and the hit-stop on a contact
  const ev = ofActor(log, actor).concat((log || []).filter((e) => e.ev === 'block' || e.ev === 'hitstop_start' || e.ev === 'hitstop_end'));
  const all = [...(log || [])].sort((a, b) => a.t - b.t);
  const out = [];
  const starts = all.filter((e) => e.actor === actor && e.ev === 'hit_start');
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i], next = starts[i + 1] ? starts[i + 1].t : Infinity;
    const inp = all.filter((e) => e.actor === actor && e.ev === 'input' && e.action === s.action && e.t <= s.t + 1e-9).pop();
    const end = all.find((e) => e.t >= s.t && e.t < next && ((e.actor === actor && (e.ev === 'hit_contact' || e.ev === 'miss')) || (e.ev === 'block' && e.actor === actor)));
    const hs = end && end.ev === 'hit_contact' ? all.find((e) => e.ev === 'hitstop_start' && e.t >= end.t - 1e-9 && e.t <= end.t + 0.05) : null;
    const he = hs ? all.find((e) => e.ev === 'hitstop_end' && e.t >= hs.t) : null;
    const guardIn = all.some((e) => e.actor === actor && e.ev === 'guard_up' && e.t > s.t && end && e.t < end.t);
    // a counter (1.3.2: a blow thrown within 0.45 s of a block or slip is a counter, 0.6 of the wind-up): left out
    // of the timing bands, which are the ordinary blow's
    const counter = all.some((e) => ((e.ev === 'block' && e.target === actor) || (e.ev === 'dodge_start' && e.actor === actor)) && s.t - e.t >= 0 && s.t - e.t <= COUNTER_S + 1e-9);
    out.push({ counter, action: s.action, start: r3(s.t), input: inp ? r3(inp.t) : null, end: end ? end.ev : null, endT: end ? r3(end.t) : null,
      lands: end ? r3(end.t - s.t) : null, hitstop: hs && he ? r3(he.t - hs.t) : null, guardInWindUp: guardIn });
  }
  void ev;
  return out;
}
export const COUNTER_S = 0.45; // 1.3.2, CS-02
const inBand = (v, [lo, hi]) => v !== null && v !== undefined && v >= lo - TOL && v <= hi + TOL;

// ---------- the verdicts ----------
const clean = (r) => !!(r.launched && r.driver && !r.startError && !r.error && r.pageErrors === 0);
export const why = (r) => r.why || r.startError || r.error || r.pageErrorFirst || null;
const failedPress = (r) => r.presses.find((p) => p.ok === false) || null;

// O1: one on one from one seed gives the same result twice.
export function judgeSame(a, b) {
  const sum = (r) => ({ log: (r.log || []).map((e) => JSON.stringify(e)), track: r.track.map((t) => JSON.stringify(t)), end: JSON.stringify([r.frank1, r.people1]) });
  const ok = (r) => clean(r) && r.control && r.control.movesFrank && r.opponent && !failedPress(r) && (r.log || []).filter((e) => e.actor === 'player' && e.ev === 'hit_contact').length >= 2;
  const A = sum(a), B = sum(b);
  const same = JSON.stringify(A) === JSON.stringify(B);
  let first = null;
  if (!same) {
    const n = Math.min(A.log.length, B.log.length);
    for (let i = 0; i < n; i++) if (A.log[i] !== B.log[i]) { first = { log: i, a: A.log[i], b: B.log[i] }; break; }
    if (!first && A.log.length !== B.log.length) first = { logLength: [A.log.length, B.log.length] };
    if (!first) for (let i = 0; i < Math.min(A.track.length, B.track.length); i++) if (A.track[i] !== B.track[i]) { first = { trackAt: a.track[i].n }; break; }
  }
  return { pass: !!(ok(a) && ok(b) && same), same, contacts: (a.log || []).filter((e) => e.actor === 'player' && e.ev === 'hit_contact').length, firstDifference: first, failedPress: failedPress(a) };
}

// O2: blow timings, the hit-stop, and the heavy that cannot be cancelled.
export function judgeBlows(r) {
  const tie = clockTie(r);
  const s = strikes(r.log, 'player');
  // a blow reaches him when it lands or is blocked on his arms; the hit-stop is read on the blows that land
  const reached = (k) => s.filter((x) => !x.counter && x.action === k && (x.end === 'hit_contact' || x.end === 'block'));
  const landed = (k) => s.filter((x) => !x.counter && x.action === k && x.end === 'hit_contact');
  const jabs = reached('jab'), heavies = reached('heavy');
  const startOk = s.length > 0 && s.every((x) => x.input !== null && x.start - x.input <= STD.blowStartsWithin + TOL);
  const jabOk = jabs.length > 0 && jabs.every((x) => inBand(x.lands, STD.jabLands));
  const heavyOk = heavies.length > 0 && heavies.every((x) => inBand(x.lands, STD.heavyLands));
  const lj = landed('jab'), lh = landed('heavy');
  const hsJab = lj.every((x) => inBand(x.hitstop, STD.hitstopJab));
  const hsHeavy = lh.every((x) => inBand(x.hitstop, STD.hitstopHeavy)) && lj.length + lh.length > 0;
  // the heavy pressed at step 360 with the guard raised at 370: it still ends in contact, a miss or a block, and
  // no guard comes up in its wind-up
  const pressU = r.presses.find((p) => p.what === 'heavy-uncancel');
  const u = pressU && tie.ok ? s.find((x) => x.action === 'heavy' && x.input !== null && Math.abs(x.input + tie.off - pressU.step * STEP_S) <= 3 * STEP_S) : null;
  const uncancelOk = !!(u && u.end && !u.guardInWindUp);
  return { pass: !!(clean(r) && !failedPress(r) && tie.ok && startOk && jabOk && heavyOk && hsJab && hsHeavy && uncancelOk),
    tie, startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk, jabs: jabs.map((x) => [x.end, x.lands, x.hitstop]), heavies: heavies.map((x) => [x.end, x.lands, x.hitstop]),
    uncancel: u || null, blows: s.length, failedPress: failedPress(r) };
}

// O3: reading and guarding: every enemy blow readable 0.45 to 0.80 s before it lands; with the guard held his blows
// are blocked and do not floor Frank; the slip answers within 0.1 s and lasts about 0.3 s.
export function judgeGuard(r) {
  const tie = clockTie(r);
  const opp = r.opponent && r.opponent.id;
  const log = [...(r.log || [])].sort((a, b) => a.t - b.t);
  const foe = (e) => e.actor && e.actor !== 'player' && e.actor !== 'camera' && e.actor !== 'audio';
  const lands = log.filter((e) => foe(e) && (e.ev === 'hit_contact' || e.ev === 'block') && e.target === 'player');
  const tele = log.filter((e) => foe(e) && e.ev === 'telegraph_start');
  // his counters (a blow begun within 0.45 s of Frank's blow meeting his guard, 1.3.2) are read on their own wind-up
  const fstarts = log.filter((e) => foe(e) && e.ev === 'hit_start');
  const isCounter = (l) => { const st = fstarts.filter((x) => x.actor === l.actor && x.t <= l.t + 1e-9).pop(); return !!st && log.some((e) => e.ev === 'block' && e.target === l.actor && st.t - e.t >= 0 && st.t - e.t <= COUNTER_S + 1e-9); };
  const ordinary = lands.filter((l) => !isCounter(l));
  const reads = ordinary.map((l) => { const t = tele.filter((x) => x.actor === l.actor && x.t <= l.t + 1e-9).pop(); return t ? r3(l.t - t.t) : null; });
  const readOk = ordinary.length > 0 && reads.every((v) => inBand(v, STD.readBefore));
  const g0 = r.presses.find((p) => p.what === 'guard' && p.action === 'down' && p.step >= 400), g1 = r.presses.find((p) => p.what === 'guard' && p.action === 'up' && p.step >= 1000);
  const inGuard = (e) => tie.ok && g0 && g1 && e.t + tie.off >= g0.step * STEP_S && e.t + tie.off <= g1.step * STEP_S;
  const blocks = log.filter((e) => e.ev === 'block' && e.target === 'player' && inGuard(e));
  const floored = log.filter((e) => (e.ev === 'knockdown' || e.ev === 'ko') && e.actor === 'player' && inGuard(e));
  const sp = r.presses.find((p) => p.what === 'slip');
  const ds = tie.ok && sp ? log.find((e) => e.actor === 'player' && e.ev === 'dodge_start' && e.t + tie.off >= sp.step * STEP_S - TOL) : null;
  const de = ds ? log.find((e) => e.actor === 'player' && e.ev === 'dodge_end' && e.t >= ds.t) : null;
  const slipAnswer = ds ? r3(ds.t + tie.off - sp.step * STEP_S) : null;
  const slipLen = ds && de ? r3(de.t - ds.t) : null;
  const slipOk = slipAnswer !== null && slipAnswer <= STD.blowStartsWithin + TOL && inBand(slipLen, STD.slipAbout);
  return { pass: !!(clean(r) && !failedPress(r) && opp && tie.ok && readOk && blocks.length > 0 && floored.length === 0 && slipOk),
    tie, enemyBlows: lands.length, reads: reads.slice(0, 12), readOk, blocksInGuard: blocks.length, flooredInGuard: floored.length, slipAnswer, slipLen, slipOk, failedPress: failedPress(r) };
}

// O4: the takedown from behind: a fist floors the unaware man, never puts him out; the choke puts him out in 6.5
// to 10 s, never before 4 s, and released at once he stays out 10 to 60 s; nobody dies.
export function judgeFistBehind(r) {
  const opp = r.opponent && r.opponent.id;
  const log = r.log || [];
  const hp = r.presses.find((p) => p.what === 'heavy-behind');
  const tie = clockTie(r).ok ? clockTie(r) : null;
  const kd = log.find((e) => e.ev === 'knockdown' && e.actor === opp);
  const ko = log.find((e) => e.ev === 'ko' && e.actor === opp);
  const kdAfter = tie && kd && hp ? r3(kd.t + tie.off - hp.step * STEP_S) : null;
  const dead = !!(r.people1 && opp && r.people1[opp] && r.people1[opp].dead) || log.some((e) => e.ev === 'death');
  return { pass: !!(clean(r) && !failedPress(r) && opp && r.reachedM !== null && r.reachedM <= REACH_M && kd && kdAfter !== null && kdAfter <= FIST_FLOORS_S && !ko && !dead),
    reachedM: r.reachedM, knockdownAfterS: kdAfter, ko: !!ko, dead, failedPress: failedPress(r) };
}
export function judgeChoke(r) {
  const opp = r.opponent && r.opponent.id;
  const log = r.log || [];
  const c0 = r.presses.find((p) => p.what === 'choke');
  const ko = log.find((e) => e.ev === 'ko' && e.actor === opp);
  const up = ko ? log.find((e) => (e.ev === 'getup_start' || e.ev === 'getup') && e.actor === opp && e.t > ko.t) : null;
  const tie = clockTie(r).ok ? clockTie(r) : null;
  const outAfter = tie && ko && c0 ? r3(ko.t + tie.off - c0.step * STEP_S) : null;
  const outFor = ko && up ? r3(up.t - ko.t) : null;
  const dead = !!(r.people1 && opp && r.people1[opp] && r.people1[opp].dead) || log.some((e) => e.ev === 'death');
  const ck = r.chokeKeys && Array.isArray(r.chokeKeys.start) ? r.chokeKeys.start : [];
  const chokeIsGrab = ck.length > 1 && ck[0].control === 'KeyF' && ck.some((p, i) => i > 0 && ['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(p.control)) && ck.filter((p) => p.control === 'KeyF').length >= 1;
  return { pass: !!(clean(r) && !failedPress(r) && opp && chokeIsGrab && r.reachedM !== null && r.reachedM <= REACH_M && outAfter !== null && outAfter >= STD.chokeNeverBefore && inBand(outAfter, STD.chokeOut) && inBand(outFor, STD.releasedOut) && !dead),
    reachedM: r.reachedM, outAfterS: outAfter, outForS: outFor, dead, chokeIsGrab, chokeKeys: ck.map((p) => `${p.control}:${p.action}:${p.wait || 0}`), failedPress: failedPress(r) };
}

// O5: the ladder: the driver climbs from a calm man by keys; the deeds Frank does to that man name the rungs in
// order: stare, square up, threaten, shove or grab, strike (1.3.4 "Each rung is an act"; CS-01).
export const RUNGS = [/stare/i, /square/i, /threat/i, /shove|grab/i, /strike|blow/i];
export function judgeLadder(r) {
  const opp = r.opponent && r.opponent.id;
  const seen = new Set();
  const mine = r.deeds.filter((d) => !d.before && d.kind && String(d.by) !== String(opp) && !seen.has(d.id) && seen.add(d.id)).sort((a, b) => a.step - b.step);
  const kinds = mine.map((d) => String(d.kind));
  let i = 0; for (const k of kinds) if (i < RUNGS.length && RUNGS[i].test(k)) i++;
  return { pass: !!(clean(r) && opp && !r.driverError && i === RUNGS.length), rungsInOrder: i, kinds: kinds.slice(0, 20), driverError: r.driverError || null };
}

// O6: fight sound: every blow in four layers at SND-19's timings, every block, slip and fall heard, no music.
export function judgeSound(runs, rows) {
  const v = [];
  for (const r of runs) {
    const tie = clockTie(r);
    if (!r.log || !tie.ok) { v.push({ seed: r.seed, scene: r.scene, pass: false, why: why(r) || 'no record tied to the oracle\'s clock', tie }); continue; }
    const on = (names) => r.onsets.filter((o) => names.includes(o.name)).map((o) => o.step * STEP_S - tie.off);
    const W = on(rows.whoosh), I = on(rows.impact), Pn = on(rows.pain), Sh = on(rows.shout), Fa = on(rows.fall), Any = on(rows.fight);
    const near = (list, t, lo, hi) => list.some((x) => x - t >= lo - TOL && x - t <= hi + TOL);
    const fineT = (r.fineEnd || 0) * STEP_S - tie.off - 0.5; // events whose layers all fall inside the window read step by step
    const log = r.log.filter((e) => e.t <= fineT);
    const starts = log.filter((e) => e.ev === 'hit_start');
    const contacts = log.filter((e) => e.ev === 'hit_contact');
    const foeContacts = log.filter((e) => (e.ev === 'hit_contact' || e.ev === 'block') && e.actor !== 'player' && e.target === 'player');
    const blocks = log.filter((e) => e.ev === 'block'), slips = log.filter((e) => e.ev === 'dodge_start'), falls = log.filter((e) => e.ev === 'knockdown' || e.ev === 'ko');
    const miss = {
      whoosh: starts.filter((e) => !near(W, e.t, STD.whoosh[0], STD.whoosh[1])).length,
      impact: contacts.filter((e) => !near(I, e.t, 0, STD.impactWithin)).length,
      pain: contacts.filter((e) => !near(Pn, e.t, STD.pain[0], STD.pain[1])).length,
      shout: foeContacts.filter((e) => !near(Sh, e.t, -SHOUT_WINDOW_S, -STD.shoutLead)).length,
      block: blocks.filter((e) => !near(Any, e.t, 0, STD.impactWithin)).length,
      slip: slips.filter((e) => !near(Any, e.t, -STD.whoosh[1], STD.whoosh[1])).length,
      fall: falls.filter((e) => !near(Fa, e.t, 0, FALL_HEARD_S)).length,
    };
    const music = r.onsets.filter((o) => rows.music.includes(o.name) || /^music/.test(o.name)).map((o) => o.name);
    const counts = { starts: starts.length, contacts: contacts.length, enemyBlows: foeContacts.length, blocks: blocks.length, slips: slips.length, falls: falls.length };
    const heard = [...new Set(r.onsets.map((o) => o.name))].slice(0, 30);
    const pass = clean(r) && (r.scene !== 'one' || (starts.length > 0 && contacts.length > 0)) && starts.length + falls.length > 0 && Object.values(miss).every((n) => n === 0) && music.length === 0;
    v.push({ seed: r.seed, scene: r.scene, pass: !!pass, counts, unheard: miss, music: [...new Set(music)], heard });
  }
  return { pass: v.length > 0 && v.every((x) => x.pass), runs: v };
}

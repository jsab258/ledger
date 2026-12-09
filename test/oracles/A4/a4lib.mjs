// A4's shared oracle plumbing (STAGE-1-PROMPT heading 5 A4 "Walking off the ferry"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier opening A4 (run hb-20261209-0744-verify). Read-only to the builder.
//
// The game is opened as A1's oracles open it (test/oracles/A1/lib.mjs: the harness reads and the monitor collector
// installed before the game loads, the door through harness/door-record.mjs). Frank's place is read only by the
// harness's monitor channel (harness/monitor-paths.json frank: LEDGER.G.tom x and z), which the position guard of
// harness/monitors/monitors.mjs compares with harness/whitelist.json in map.json's frame: the record's x is map x
// (east) and its z is map y (north). The game's camera and solid meshes are read by harness/reads/reads.js camera()
// and boxes() (added at this opening, audit line in build/DECISIONS.md).
//
// The walk's driver is the builder's: test/drivers/S01/walk.mjs, `export default async function (door, { seed })`.
// It is handed the door after launch, at the title, and returns when it judges Frank stands at Mickey's front door.
// It must speak only by the door's calls (BUILD-METHOD 4.4) and navigate by cues, never by tick counts. The oracle
// gives it a door that passes keyboard presses only (A4 Finish "by keys alone"), under the harness's second route
// when the verifier names one (LEDGER_ROUTE, harness/perturb.mjs; the driver is never told).
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS } from '../A1/lib.mjs';
export { SEEDS };
const here = dirname(fileURLToPath(import.meta.url));
export const REPO = join(here, '..', '..', '..');
export const LOGS = process.env.A4_LOG_DIR || join(tmpdir(), 'ledger-oracles-A4');
export const DRIVER = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');

// 120 real seconds a game hour at the 1/60 s logic step (A1); a real second is 60 logic steps on the stepped clock.
export const STEPS_PER_SECOND = 60;
// A4 Finish "control within 1.5 real minutes of New game": 90 s.
export const CONTROL_MAX_STEPS = 90 * STEPS_PER_SECOND;
// The ferry landing (SPINE-CARDS S01; map.json plots ferry_landing, outline x 4 to 26, y -28 to -7.625), grown 2 m
// for the gangway's foot.
export const LANDING = { x0: 4 - 2, x1: 26 + 2, y0: -28 - 2, y1: -7.625 + 2 };
// Mickey's front door: harness/whitelist.json d_qs_1 (map.json doors, Mickey's, kind front) at x 125.125, y 9.15;
// "at the door" is within the whitelist's door_radius_m, 2.5.
export const MICKEYS_DOOR = { id: 'd_qs_1', x: 125.125, y: 9.15, r: 2.5 };
export const MICKEYS_ROOMS = ['mickeys_office', 'mickeys_back_room', 'mickeys_inner_office', 'mickeys_stair_hall', 'flat_kitchen', 'flat_living', 'flat_bedroom'];
// FIT-G4: Frank's run 5.5 m/s (holdall 5.3); a step faster than the run, with 10% for the ease, is no walk.
export const RUN_MPS = 5.5, SPEED_SLACK = 1.1;
// 1.1.3 Standard: "in or out of a door in under 2 s".
export const DOOR_MAX_STEPS = 2 * STEPS_PER_SECOND;
// The harness's cap on one walk from New game (not a criterion of the step): six real minutes.
export const WALK_CAP_STEPS = 6 * 60 * STEPS_PER_SECOND;
export const BUILDINGS = JSON.parse(readFileSync(join(here, 'buildings.json'), 'utf8')).buildings;

export function inPoly(pt, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
// Inside a building's outline by more than `inset` metres (all plots are axis-aligned boxes or polygons; the inset is
// tested by the point and its four neighbours at that distance all lying inside).
export function insideBy(pt, poly, inset) {
  return [[0, 0], [inset, 0], [-inset, 0], [0, inset], [0, -inset]].every(([dx, dy]) => inPoly([pt[0] + dx, pt[1] + dy], poly));
}

export async function open(dist, seed, name) {
  return openGame(dist, { seed, log: join(LOGS, `${name}-${seed}-${process.env.LEDGER_ROUTE || 'path'}.jsonl`) });
}
export async function snap(g) { return g.page.evaluate(() => window.__mon.snapshot()); }
export async function frankOf(g) {
  const s = await snap(g);
  if (!s.frank || typeof s.frank.x !== 'number' || typeof s.frank.y !== 'number') throw new Error('the monitor channel reads no Frank at LEDGER.G.tom');
  return s.frank;
}

// To control from the title as a player does it (A1-O9): New game by Enter, one tick, the ferry shot ended by Escape,
// single ticks until control() says movesFrank.
export async function toControl(g, max = CONTROL_MAX_STEPS) {
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await g.door.tick({ steps: 1 });
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  for (let n = 0; n <= max; n++) { const c = await g.door.control(); if (c && c.movesFrank) return n; await g.door.tick({ steps: 1 }); }
  throw new Error(`control() never said movesFrank within ${max} ticks of New game`);
}

// The walk: the driver through keys-only and the route, the harness watching every `every` ticks (Frank, the people,
// and whatever `extra(g)` reads at each sample). Returns the record; never judges.
export async function walk(g, seed, { every = 10, extra = null } = {}) {
  if (!existsSync(DRIVER)) return { driver: false, why: 'no driver at test/drivers/S01/walk.mjs' };
  const { perturb, pickRoute, pickMark } = await import(join(REPO, 'harness', 'perturb.mjs'));
  const route = process.env.LEDGER_ROUTE || null;
  const samples = [], refused = [];
  let ticked = 0, restoredAt = [];
  const watched = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  watched.tick = async (a = {}) => {
    if (!Number.isInteger(a.steps) || a.steps < 1) return g.door.tick(a);
    let left = a.steps;
    while (left > 0) {
      const n = Math.min(left, every - (ticked % every) || every);
      const r = await g.door.tick({ steps: n });
      if (!r || r.ok !== true) return r;
      ticked += n; left -= n;
      if (ticked > WALK_CAP_STEPS) throw new Error(`the walk passed the harness's cap of ${WALK_CAP_STEPS} steps`);
      if (ticked % every === 0) {
        const s = await snap(g);
        const rec = { t: ticked, frank: s.frank, people: Object.values(s.people || {}).map((p) => ({ x: p.x, y: p.y, space: p.space })), faults: (s.faults || []).length };
        if (extra) rec.extra = await extra(g);
        samples.push(rec);
      }
    }
    return { ok: true, steps: a.steps };
  };
  watched.restore = async (a) => { const r = await g.door.restore(a); restoredAt.push(ticked); return r; };
  // the route (R's mark: after the ferry shot, about 20 s (S01), before the earliest arrival at a run (about 21 s
  // more for the 115 m along The Quay at 5.5 m/s); replay 10 s)
  const picked = route === 'pick' ? pickRoute(['P', 'R'], seed) : route;
  const { door: routed, applied } = perturb(watched, { route: picked, mark: picked === 'R' || picked === 'S' ? pickMark(seed, 1300, 2000) : undefined, replay: 600 });
  const keysOnly = {};
  for (const c of Object.keys(routed)) keysOnly[c] = routed[c];
  keysOnly.press = async (a = {}) => {
    if (a.device !== 'keyboard') { refused.push(a.device + ':' + a.control); return { ok: false, error: 'A4 walks by keys alone' }; }
    return routed.press(a);
  };
  const mod = await import(pathToFileURL(DRIVER).href);
  if (typeof mod.default !== 'function') return { driver: false, why: 'test/drivers/S01/walk.mjs has no default export' };
  let returned = null, error = null;
  try { returned = await mod.default(Object.freeze(keysOnly), { seed }); } catch (e) { error = String(e && e.message || e).slice(0, 300); }
  return { driver: true, returned, error, refused, samples, ticked, restoredAt, route: picked, applied: applied() };
}

// Runs B7's oracles (b7lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B7/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]
// The runs by keys (O1, O3, O5, O7, O9) are always played with no route; O1 adds both drills by the stubbed pad (route P)
// and with a reload mid-drill (route R) on every seed, and --route P, R or pick limits those added runs to one route
// (pick chooses P or R by each seed), the verifier's second route at check 3. Route R's mark and replay come from
// the same drill's run by keys on that seed (B1's routeWindow); a play too short for a reload is played by route P,
// the record saying so (harness/perturb.mjs, under the driver,
// untold). O6 plays the oracle's own walk and crouch by keys and by the pad on every seed. --runs lowers the bot
// counts (O2, O4, and B6's 2,000 in O5 and O8) for a scratch run only: a deciding run uses the owed counts and fails
// on any other.
// Written by the verifier session opening B7 ahead of the build (16 December 2026). Read-only to the builder.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, DRILLS, TAIL_RUNS, playDrill, routeWindow, crouchRun, ruleReads, judgeWhole, judgeLookBacks, judgeTailDrill, judgeLadder, judgeGlance, judgeHide, judgeNoMeter, judgeStartScene } from './b7lib.mjs';
import * as B6 from '../B6/b6lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const scratchRuns = argOf('--runs') ? Number(argOf('--runs')) : null;
const SOURCES = {
  O1: 'B7 Finish "both drills whole by pad"; 6.11.5 (Drills: "light and dark, noisy floors, a watcher\'s glance, and a foot tail"); 6.11.1 Standard ("every lab and drill plays whole by pad alone and by keyboard and mouse"; B: every drill completed on a stubbed pad); B7 Routes P R; FINISH-1 section 3 "Every lab"',
  O2: 'B7 Finish "in 100 foot-tail runs the target looks back at gaps of 20 to 40 s"; 6.11.5 ("The foot tail\'s first values come from the verb book\'s follow row: the target looks back every 20 to 40 s, and doubt shows first"; S "in 100 foot-tail runs the target looks back at gaps between 20 and 40 s"); 1.1.6 ("looks back about once every 20 to 40 s on foot and at every corner and stop"); G12 follow-up item 10d (2) ("looks back every 10 to 20 s on foot instead of 20 to 40" in doubt); data/verbs.json follow; tune.json tail.look_back_min_s, tail.look_back_max_s',
  O3: 'B7 Finish (the foot tail drill whole, its target looking back at 20 to 40 s); 1.4.1 ("The world shows who has noticed him in bodies: a head turns"); 1.1.6; 6.11.5 ("No meters: alertness reads in heads, posture and voice")',
  O4: '1.1.6 How it works and Standard ("a shape is nothing, a mark caught twice in fresh places in one leg is a doubt ..., three is made"; "There is no hidden distance fail, and losing sight is not failing: the target keeps his routine and Frank picks him up at the next place on it"; S "a scripted tail is made at the addendum\'s rule and never fails on a hidden distance"); G12 follow-up item 10d (1), (2), (5); tune.json tail.hidden_distance_fail false, tail.losing_sight_is_not_failing true; verb:follow ("doubt shows first"); G12 "One sight and sound map serves every watcher"',
  O5: '6.11.5 ("A calm man\'s routine glance comes every 6 to 20 s for 1 to 2 s, and he turns 0.8 s after a footstep inside his hearing"; the glance drill repeats CS-12\'s scenes); LAB-STEALTH-GLANCE (6.11.5, 1.4.1); 1.4.1 ER-EYES-03 ("The head turns at the start of the 1.2 s a watcher needs to know him, so there is at least 0.8 s of warning"); CS-12 revision 1 ("a man turns only for his routine glance (a rhythm the player can watch), a footstep inside his hearing, or other eyes")',
  O6: '1.1.5 How it works and Standard (still in a doorway at 0.12, at most a shape beyond 8 m; moving through it at the street\'s 0.25; crouch halves footstep reach, shape half as easy beyond 4 m in the dark, 1.2 against 1.6 m/s, nothing in light within 4 m; back turned no face; three or more within 2 m a glance 0.7 s instead of 0.35; behind a van, stall or corner nothing is caught); verb:crouch (keys C, pad B; "footsteps halved"); verb:hide ("as walk and crouch"); CS-28 (hiding "a hiding place like a doorway"; COVERAGE-1.csv "behind a car or in a doorway, answered by the rule"); SND-07 and 1.4.3 ER-SND-01 (heard at the same strength, 1 dB); G12 (one map)',
  O7: '1.1.5 ("nothing on screen says \'hidden\'"); CS-12 ("No meters"; Test S "no meter on screen"); 6.11.5 ("No meters: alertness reads in heads, posture and voice")',
  O8: 'B7 Finish "B6\'s shares still hold": B6-O2 (6.11.5 Test B; CS-12\'s careful figures, read from test/oracles/B6/b6lib.mjs as it stands)',
  O9: 'B7 Finish "its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"; 6.11.1 "Lab grime and wet-row measure"; B6-O7 (judgeScene as it stands)',
};
const out = [];
const records = {};
const route = argOf('--route');
const secondRoutes = (seed) => (route === 'pick' ? [seed % 2 ? 'P' : 'R'] : route ? [route] : ['P', 'R']);
const emit = (id, pass, detail) => { const line = { oracle: `B7-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };

const keyRuns = [], otherRuns = [];
if (want('O1') || want('O3') || want('O5') || want('O7') || want('O9')) for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null));
if (want('O1')) for (const seed of seeds) for (const d of DRILLS) for (const r of secondRoutes(seed)) {
  if (r !== 'R') { otherRuns.push(await playDrill(dist, seed, d, r)); continue; }
  const keys = keyRuns.find((x) => x.seed === seed && x.drill === d.file);
  const win = routeWindow(keys);
  const run = win ? await playDrill(dist, seed, d, 'R', win) : await playDrill(dist, seed, d, 'P');
  if (!win) run.routeFallback = `R has no room in a play of ${(keys && keys.driverSteps || 0) - (keys && keys.startSteps || 0)} steps: route P`;
  otherRuns.push(run);
}
records.drills = [...keyRuns, ...otherRuns].map((r) => ({ ...r, seen: { ...r.seen, pics: r.seen.pics.length } }));
if (want('O1')) {
  const v = [...keyRuns, ...otherRuns].map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, window: r.window || null, fallback: r.routeFallback || null, ...judgeWhole(r) }));
  emit('O1', v.every((x) => x.pass), v);
}
let rules = [];
if (want('O2') || want('O4') || want('O6')) {
  for (const seed of seeds) rules.push(await ruleReads(dist, seed, { runs: scratchRuns || TAIL_RUNS }));
  records.rules = rules;
}
if (want('O2')) { const v = rules.map((r) => ({ seed: r.seed, ...judgeLookBacks(r) })); emit('O2', v.every((x) => x.pass), v); }
if (want('O3')) {
  const v = keyRuns.filter((r) => r.drill === 'foottail').map((r) => ({ seed: r.seed, ...judgeTailDrill(r) }));
  emit('O3', v.length > 0 && v.every((x) => x.pass), v);
}
if (want('O4')) { const v = rules.map((r) => ({ seed: r.seed, ...judgeLadder(r) })); emit('O4', v.every((x) => x.pass), v); }
// B6's lab bot, once a seed, serves O5's glance summary and O8's shares.
let bots = [], b6rules = [];
if (want('O5') || want('O8')) {
  for (const seed of seeds) bots.push(await B6.botRuns(dist, seed, { runs: scratchRuns || B6.RUNS, again: want('O8'), control: want('O8') ? B6.CONTROL_RUNS : 0 }));
  records.bot = bots;
}
if (want('O5')) {
  const v = keyRuns.filter((r) => r.drill === 'glance').map((r) => ({ seed: r.seed, ...judgeGlance(r, bots.find((b) => b.seed === r.seed)) }));
  emit('O5', v.length > 0 && v.every((x) => x.pass), v);
}
if (want('O6')) {
  const runs = [];
  for (const seed of seeds) for (const rt of [null, 'P']) runs.push(await crouchRun(dist, seed, rt));
  records.crouch = runs;
  const v = judgeHide(runs, rules);
  emit('O6', v.pass, v.lines);
}
if (want('O7')) { const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, ...judgeNoMeter(r) })); emit('O7', v.length > 0 && v.every((x) => x.pass), v); }
if (want('O8')) {
  for (const seed of seeds) b6rules.push(await B6.ruleReads(dist, seed));
  const v = bots.map((r) => ({ seed: r.seed, ...B6.judgeShares(r, b6rules.find((x) => x.seed === r.seed)) }));
  emit('O8', v.every((x) => x.pass), v);
}
if (want('O9')) { const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, ...judgeStartScene(r) })); emit('O9', v.length > 0 && v.every((x) => x.pass), v); }
if (argOf('--out')) { mkdirSync(join(argOf('--out'), '..'), { recursive: true }); writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1)); }
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

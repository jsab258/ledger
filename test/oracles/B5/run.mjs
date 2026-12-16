// Runs B5's oracles (b5lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B5/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]
// O1 plays every drill by keys against a careful opponent, by the stubbed pad (route P) against a wild one and with a
// reload mid-drill (route R, its window from the key run) against a careful one, on every seed; --route P, R or pick limits the added runs to one route
// (pick chooses P or R by each seed), the verifier's second route at check 3 (harness/perturb.mjs, under the
// driver, untold). O9 reads each drill start of O1's key runs. --runs lowers O3's count for a scratch run only (a
// deciding run is 2,000: it then fails O3 by count).
// Written by the session opening B5 ahead of the build (production/lane/openings/B5, 16 December 2026). Read-only
// to the builder.
import { writeFileSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, DRILLS, RUNS, padStillSo, routeWindow, playDrill, resetRun, botRuns, guardRun, windRun, dataReads, heldRun,
  judgeWhole, judgeReset, judgeShares, judgeTemper, judgeSwings, judgeWind, judgeData, judgeHeld, judgeScene, why } from './b5lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const runs = argOf('--runs') ? Number(argOf('--runs')) : RUNS;
const route = argOf('--route');
const secondRoutes = (seed) => (route === 'pick' ? [seed % 2 ? 'P' : 'R'] : route ? [route] : ['P', 'R']);
const SOURCES = {
  O1: 'B5 Finish "the six drills whole by pad"; 6.11.4 (Drills: fists, guard, slip and counter; one on one; two on one; two on two, with Ron; a knife; a takedown from behind; "Each drill is played against a careful or a wild opponent"; "No lock-on, no meters and no health bars"); 6.11.1 Standard ("every lab and drill plays whole by pad alone and by keyboard and mouse"; B: every drill completed on a stubbed pad); B5 Routes P R; COVERAGE-1.csv LAB-RING-* rows',
  O2: '6.11.1 ("Reset puts the drill back at its start at once, with the same seed. It is one press on the pad and one key"; Standard "Reset gives the same start every time"; S: "each drill reset and run twice on one seed with the same recorded input on a stubbed pad, with the first 10 s of state compared"); COVERAGE-1.csv lab twins "Reset mid-drill"',
  O3: 'B5 Finish "careful and masher bots, 2,000 runs a drill and temper; decided fights within 5 points of results.json, or within 6.11.1\'s stated allowance where the simulator\'s bot had none (careful two on one about 40% won, the masher under 10%; the careful choke about 87%)"; 6.11.4 Standard and Test B (the rows each drill stands beside; decided fights only); FIT-P18; CS-11 Test B; 1.3.8 Standard; 6.11.1 (lab bots: reaction times, the simulator\'s own where it had them, the build logs which; S: 1,000 events, mean 0.2 to 0.3 s, none under 0.15 s; a control run at reaction 0 logged); SIM/results.json (each drill\'s row, its men drawn as the row drew them); FIT-P18\'s all-fights band logged beside the two on one',
  O4: '6.11.4 ("Each drill is played against a careful or a wild opponent, read from temper as in the town (CS-09)"); CS-09 (the temper model\'s dials: nerve, greed, mouth, law, grudge; Test B "about 1 in 4 men yield and 1 in 8 run", logged as a lead); 1.3.8 ("27% of foes yield and 12% flee", logged)',
  O5: 'CS-03 ("At most two men swing at Frank at once, 0.4 s apart"); 1.3.8 ("At most two swing at once"; "Ron at Frank\'s shoulder turns two against one into a fight he usually wins"); DECIDES-CHECK 24 Nov ("at most two swing, 0.4 s apart, is already decided (ER-FIGHT-02)"); CS-11 ("At most two swing at one man at once (a token)")',
  O6: 'CS-04 ("Every action costs wind (jab 0.12, heavy 0.20, kick 0.10, grab 0.08); wind returns at 0.12 a second only while he is not mid-blow, twice that with hands up ... Below 0.18 a man is emptied: hands drop and he gasps, 1.5 s at a time"; capacity "a big man 21, a boxer 15, a brawler 14, a wiry or knife man 12, Frank 12"; the states); RT-11 (the same wind, force and states)',
  O7: '1.3.12 and FIT-P17 ("At least five kinds in the data": boxer, brawler, big man, knife man, wiry; capacities); CS-06 and 1.3.6 ("A weapon is a row of data, never a special case: kind, force, wind-up, reach, wind cost, blows before it breaks, whether it hides under the coat, the menace it carries when shown, its noise and the evidence it leaves"; "Never a bottle, a glass or anything to do with drink"; breaks chair 2, brick 3, lid 4, wheel brace never); 1.3.8 (menace knuckleduster 0.35, cosh 0.45, bat 0.55, knife 0.75); RT-11 (force); COVERAGE-1.csv CS-06 and 1.3.6 ("a knife row", lab only)',
  O8: 'CS-30 ("one action is held, never a queue, and a press 0.1 s early counts"); melee_drills.py\'s recovery_end ("the attacker can act again")',
  O9: 'B5 Finish "its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"; 6.11.1 ("Lab grime and wet-row measure")',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B5-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };

const pad = padStillSo();
if (!pad.ok) { emit('O1', false, { why: 'data/verbs.json no longer binds strike, guard and grab on the pad as these oracles read them; the oracles must be re-read against the verb book', pad }); process.exit(1); }

// O1 and O9: every drill, both seeds; by keys (careful opponent), then the second routes (wild opponent).
const keyRuns = [], otherRuns = [];
if (want('O1') || want('O9')) for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null, 'careful'));
// A drill with no driver by keys has none on the other routes either: its route runs are not launched. Route R plays
// against the careful opponent, its reload window from the key run of the same drill and seed (B1's routeWindow); P
// against the wild one.
const keyRun = (seed, d) => keyRuns.find((r) => r.seed === seed && r.drill === d.id);
if (want('O1')) for (const seed of seeds) for (const d of DRILLS) for (const r of secondRoutes(seed)) {
  const k = keyRun(seed, d);
  if (!k || !k.driver) continue;
  if (r === 'R') { const win = routeWindow(k); otherRuns.push(win ? await playDrill(dist, seed, d, 'R', 'careful', win) : await playDrill(dist, seed, d, 'P', 'careful')); }
  else otherRuns.push(await playDrill(dist, seed, d, r, 'wild'));
}
records.drills = [...keyRuns, ...otherRuns].map((r) => ({ ...r, startScene: r.startScene ? { look: r.startScene.look && r.startScene.look.surfaces ? { surfaces: { pieces: r.startScene.look.surfaces.pieces, without_grime: (r.startScene.look.surfaces.without_grime || []).length } } : r.startScene.look, drawn: (r.startScene.drawn || []).length } : null }));
if (want('O1')) {
  const v = [...keyRuns, ...otherRuns].map((r) => ({ seed: r.seed, drill: r.drill, route: r.route || 'keys', temper: r.temper, ...judgeWhole(r) }));
  emit('O1', v.length > 0 && v.every((x) => x.pass), v);
}
if (want('O9')) {
  const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, ...judgeScene(r) }));
  emit('O9', v.length > 0 && v.every((x) => x.pass), v);
}

// O2: Reset in every drill, both seeds.
if (want('O2')) {
  const v = [];
  for (const seed of seeds) for (const d of DRILLS) { const r = await resetRun(dist, seed, d); v.push({ seed, drill: d.id, ...judgeReset(r) }); if (!r.driver) break; }
  emit('O2', v.length > 0 && v.every((x) => x.pass), v);
}

// O3, O4 (and O5's bot half): the bots' runs, each seed.
const bots = {};
if (want('O3') || want('O4') || want('O5')) for (const seed of seeds) bots[seed] = await botRuns(dist, seed, { runs });
records.bots = bots;
const data = {};
if (want('O7')) for (const seed of seeds) data[seed] = await dataReads(dist, seed);
if (want('O3')) { const v = seeds.map((seed) => ({ seed, ...judgeShares(bots[seed]) })); emit('O3', v.every((x) => x.pass), v); }
if (want('O4')) { const v = seeds.map((seed) => ({ seed, ...judgeTemper(bots[seed]) })); emit('O4', v.every((x) => x.pass), v); }

// O5: two men's blows and Ron's, both seeds, beside the bots' own report.
if (want('O5')) {
  const two = [], ron = [];
  for (const seed of seeds) { two.push(await guardRun(dist, seed, DRILLS[2])); ron.push(await guardRun(dist, seed, DRILLS[3])); }
  records.guard = { two: two.map((r) => ({ ...r, log: (r.log || []).length })), ron: ron.map((r) => ({ ...r, log: (r.log || []).length })) };
  const v = seeds.map((seed, i) => ({ seed, ...judgeSwings([two[i]], [ron[i]], bots[seed]) }));
  emit('O5', v.every((x) => x.pass), v);
}

// O6: wind and states.
if (want('O6')) {
  const v = [];
  for (const seed of seeds) { const r = await windRun(dist, seed); v.push({ seed, ...judgeWind(r), why: why(r) }); }
  emit('O6', v.every((x) => x.pass), v);
}

// O7: the fight's data.
if (want('O7')) { const v = seeds.map((seed) => ({ seed, ...judgeData(data[seed]) })); emit('O7', v.every((x) => x.pass), v); }

// O8: the held press.
if (want('O8')) {
  const v = [];
  for (const seed of seeds) { const r = await heldRun(dist, seed); v.push({ seed, ...judgeHeld(r), why: why(r) }); }
  emit('O8', v.every((x) => x.pass), v);
}

const outFile = argOf('--out');
if (outFile) writeFileSync(outFile, JSON.stringify({ dist, seeds, route, runs, results: out, records }, null, 1));
process.exit(out.every((x) => x.pass) ? 0 : 1);

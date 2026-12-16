// Runs B6's oracles (b6lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B6/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]
// The runs by keys (O1, O5, O6, O7) are always played with no route. O1 adds every drill by the stubbed pad (route P)
// and with a reload mid-drill (route R) on every seed; --route P, R or pick limits those added runs to one route (pick
// chooses P or R by each seed), the verifier's second route at check 3 (harness/perturb.mjs, under the driver, untold). --runs lowers O2's count for a scratch run only (a deciding run is 2,000: it then fails O2 by count).
// O6's judged half (the light cue through AX-11's three colour-blind simulations) is left in B6_AX11 (default
// build/artifacts/ax11/B6) for the fresh reviewer; B6_AX11_VERDICTS names its record.
// Written by the verifier session opening B6 ahead of the build (15 December 2026). Read-only to the builder.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, REPO, DRILLS, RUNS, playDrill, botRuns, ruleReads, soundRows, judgeWhole, judgeShares, judgeTownCode, judgeReach, judgeHeard, judgeCue, judgeScene } from './b6lib.mjs';
import { judgeColourBlind } from './cue_judged.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const runs = argOf('--runs') ? Number(argOf('--runs')) : RUNS;
const SOURCES = {
  O1: 'B6 Finish "both drills whole"; 6.11.5 (Drills: light and dark, noisy floors); 6.11.1 Standard ("every lab and drill plays whole by pad alone and by keyboard and mouse"; B: every drill completed on a stubbed pad); B6 Routes P R; FINISH-1 section 3 "Every lab"',
  O2: 'B6 Finish "over 2,000 runs a scene the careful bot is within 5 points of CS-12, or within 6.11.1\'s stated allowance where the simulator\'s bot had none (dark doorway 99.8%, unlit street 86.8%, under a lamp 18.7%, by day 6.4%, metal deck 25.2%)"; 6.11.5 Test B; 6.11.1 (lab bots: reaction 0.25 s plus or minus 0.05; S: logged reaction times over 1,000 events, mean 0.2 to 0.3 s, none under 0.15 s, a control run with reaction 0 logged beside them; up to 10 points below where the simulator\'s bot had none); CS-12 Test B (approach from 12 m, careful play); SIM/results.json stealth_approach',
  O3: 'B6 Reads "Perception.h, Perception.cpp, Sighting.h and ue-probe/perception-golden/ (the town code\'s own sight and hearing rules and golden rows ...: the lab follows them, or a decision line says why not)"; EARLIER-WORK.json TOWN-PERCEPTION; 2.2.3 Standard and Test S ("figures at 8, 18, 35 m"; shape 35, mark 18, face 8, recognised 25 m only if they know him); B6 Records "the sight and sound map (G12)"',
  O4: '1.4.3 How it works and Standard ("a walking footstep at night about 3.6 m on dry flags, a quarter more on wet cobbles, 1.7 times on gravel, about twice on a metal deck ... rain halves it ... crouched or slow walking halves it"; S: reach by surface matches the table); 2.2.4 Standard ("Footstep at 3 am about 3.6 m"; "at noon nothing"); CS-12 Noise; G12',
  O5: '1.4.3 Standard ER-SND-01 ("every noise the rule hears the player hears at the same strength"); SND-07 ("Tom\'s step is as loud as its reach"); 6.11.5 ("Every noise the rule hears, the player hears at the same strength"; the noisy-floor drill, a metal deck in the dark); 5.5.1 (footsteps named by data/sounds.json surface and gait)',
  O6: '1.4.2 How it works and Standard ("the corners of the picture darken and lift with it (daylight 1, lamp 0.7, unlit street 0.25, doorway 0.12)"; "Picture corners follow the rule\'s light value"; S: light value matches the cue); B6 Finish "From C5 (LOOK-FIRST-1): the light cue at the frame\'s corners through AX-11\'s three colour-blind simulations, a fresh reviewer naming its meaning"; AX-11 Standard and Test',
  O7: 'B6 Finish "its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"; 6.11.1 ("Lab grime and wet-row measure": surfacesWithout on the lab\'s own root with the drawn scene; every lit material drawn carries 5.12.1\'s wet row within C6-O1\'s ranges, all treated as outdoor)',
};
const out = [];
const records = {};
const route = argOf('--route');
const secondRoutes = (seed) => (route === 'pick' ? [seed % 2 ? 'P' : 'R'] : route ? [route] : ['P', 'R']);
const emit = (id, pass, detail) => { const line = { oracle: `B6-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const why = (r) => r.why || r.startError || r.driverError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null);

const keyRuns = [], otherRuns = [];
if (want('O1') || want('O5') || want('O6') || want('O7')) for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null));
if (want('O1')) for (const seed of seeds) for (const d of DRILLS) for (const r of secondRoutes(seed)) otherRuns.push(await playDrill(dist, seed, d, r));
records.drills = [...keyRuns, ...otherRuns];
if (want('O1')) {
  const all = [...keyRuns, ...otherRuns];
  emit('O1', all.every(judgeWhole), all.map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, pass: judgeWhole(r), why: why(r) })));
}
let rules = [];
if (want('O2') || want('O3') || want('O4') || want('O5')) {
  for (const seed of seeds) rules.push(await ruleReads(dist, seed));
  records.rules = rules;
}
const rulesOf = (seed) => rules.find((x) => x.seed === seed) || null;
if (want('O2')) {
  const rs = [];
  for (const seed of seeds) rs.push(await botRuns(dist, seed, { runs, again: true }));
  records.bot = rs;
  const v = rs.map((r) => ({ seed: r.seed, ...judgeShares(r, rulesOf(r.seed)) }));
  emit('O2', v.every((x) => x.pass), v);
}
const dec = existsSync(join(REPO, 'build', 'DECISIONS.md')) ? readFileSync(join(REPO, 'build', 'DECISIONS.md'), 'utf8') : '';
if (want('O3')) { const v = rules.map((r) => ({ seed: r.seed, ...judgeTownCode(r, dec) })); emit('O3', v.every((x) => x.pass), v); }
if (want('O4')) { const v = rules.map((r) => ({ seed: r.seed, ...judgeReach(r) })); emit('O4', v.every((x) => x.pass), v); }
if (want('O5')) {
  const rows = soundRows();
  const v = seeds.map((seed) => { const r = keyRuns.find((x) => x.seed === seed && x.drill === 'noisyfloor'); return { seed, why: r ? why(r) : 'no run', ...judgeHeard(r, rows, rulesOf(seed)) }; });
  emit('O5', v.every((x) => x.pass), v);
}
if (want('O6')) {
  const v = seeds.map((seed) => { const r = keyRuns.find((x) => x.seed === seed && x.drill === 'lightdark'); return r ? { seed, why: why(r), ...judgeCue(r) } : { seed, pass: false, why: 'no run' }; });
  let judged;
  try { judged = await judgeColourBlind(dist, seeds); } catch (e) { judged = { pass: false, misses: [String(e && e.message || e).slice(0, 300)] }; }
  emit('O6', v.every((x) => x.pass) && judged.pass, { machine: v, judged });
}
if (want('O7')) {
  const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: why(r), ...judgeScene(r) }));
  emit('O7', v.every((x) => x.pass), v);
}
if (argOf('--out')) { mkdirSync(join(argOf('--out'), '..'), { recursive: true }); writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1)); }
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

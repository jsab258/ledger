// Runs B8c's oracles (b8clib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B8c/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]
// The runs by keys are always played with no route. O1 adds every drill by the stubbed pad (route P) and with a
// reload mid-drill (route R, its window from the same drill's run by keys) on every seed, and the Finish's second pad
// run on the first seed (always played); --route P, R or pick limits the added runs to one route (pick chooses P or R by each seed),
// the verifier's second route at check 3 (harness/perturb.mjs, under the driver, untold). --runs lowers the 2,000 of
// the share cases for a scratch run only (a deciding run is 2,000: O2 and O5 then fail by count).
// Written by the verifier session opening B8c ahead of the build (16 December 2026). Read-only to the builder.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, DRILLS, SHARE_RUNS, routeWindow, playDrill, botRuns, noiseFor, rowsOnDisk, judgeWhole, judgeTwice, judgeFlank, judgeFlankRules, judgeCrews, judgeHunt, judgeRows, judgeScene } from './b8clib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const shareRuns = argOf('--runs') ? Number(argOf('--runs')) : SHARE_RUNS;
const SOURCES = {
  O1: 'B8c Finish "the three drills whole by pad twice from one seed"; 6.11.6 Drills ("A pinned man and a flanker", "Counting shots", "A hunted man"); 6.11.1 Standard (every drill whole by pad alone and by keys; Reset and repeatable starts); B8c Routes P R; FINISH-1 section 3 "Every lab"',
  O2: 'B8c Finish "the lab tests of CS-38 ... pass"; CS-38 Test B ("two armed men against a pinned target reach a flanking place within 20 s in at least 7 runs of 10"; the yard with two cars and a wall, 6.11.6); CS-38 How it works (a place with a line to the target; "A lone gunman does not flank a target he cannot keep held"); 6.11.6 Gunfight pass (2,000 runs a drill where a share is checked)',
  O3: 'CS-38 Test S ("no flanker\'s path crosses the target\'s sight while the target is unpinned and facing it"; "every dash starts in a gap (reload, click, pinned shooter, covering fire)"); CS-39 (the pinned span, 3.6 s plus 0.6 s, at most 10 s); CS-40 (covering fire every 1.5 s); G12 (one sight map)',
  O4: 'B8c Finish "the lab tests of ... CS-40 ... pass"; CS-40 Test B ("the leader\'s \'Go round\' is heard at Frank\'s place 30 m off by day; a flanker of nerve 0.3 refuses it and holds; after Frank\'s sixth shot a man at press rushes within 1 s; with Frank holding his sixth back, nobody rushes") and Test S ("no man fires with a friend within 1 m of his line except at keep-down"); CS-40 How it works (35 m by day)',
  O5: 'B8c Finish "the lab tests of ... CS-41 pass"; CS-41 Test B ("a hidden Frank who stays still in a dark doorway and makes no sound is not found in 120 s in at least 6 runs of 10; one who moves on gravel inside a hunter\'s hearing is turned on") and Test S ("the hunt ends at once when a constable is seen"); CS-41 How it works (one watches the ways out, one or two search; after 120 real s); 6.11.6 Gunfight pass (2,000 runs)',
  O7: 'B8c Finish "its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"; 6.11.1 ("Lab grime and wet-row measure"); B6-O7 (the same judge, imported)',
  O6: '6.11.6 ("the armed men\'s numbers ... are rows in tune.json labelled \'design value\' until the loops retune them"; "Every feel number is a data row marked \'design value\' until measured"); 6.11.1 (source labels); GUNFIGHT-RULES-2026-12.md CS-38, CS-40, CS-41 first values; STAGE-1-PROMPT heading 6 "Every feel number is a data row"',
};
const out = [];
const records = {};
const route = argOf('--route');
const secondRoutes = (seed) => (route === 'pick' ? [seed % 2 ? 'P' : 'R'] : route ? [route] : ['P', 'R']);
const emit = (id, pass, detail) => { const line = { oracle: `B8c-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const safe = (fn) => { try { return fn(); } catch (e) { return { pass: false, misses: [`the judge threw: ${String(e && e.message || e).slice(0, 200)}`] }; } };
const why = (r) => r.why || r.startError || r.driverError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null);

let keyRuns = [];
if (want('O1') || want('O7')) for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null));
if (want('O1')) {
  const otherRuns = [], twice = [];
  for (const seed of seeds) for (const d of DRILLS) for (const r of secondRoutes(seed)) {
    const k = keyRuns.find((x) => x.seed === seed && x.drill === d.file);
    const win = r === 'R' ? routeWindow(k) : null;
    otherRuns.push(await playDrill(dist, seed, d, r === 'R' && !win ? 'P' : r, win));
  }
  for (const d of DRILLS) {
    const a = otherRuns.find((x) => x.seed === seeds[0] && x.drill === d.file && x.route === 'P') || await playDrill(dist, seeds[0], d, 'P');
    const b = await playDrill(dist, seeds[0], d, 'P', null, '-again');
    twice.push({ drill: d.file, a, b });
  }
  records.drills = [...keyRuns, ...otherRuns, ...twice.map((x) => x.b)];
  const all = [...keyRuns, ...otherRuns];
  const v = all.map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, pass: judgeWhole(r), why: why(r) }));
  const t = twice.map((x) => ({ drill: x.drill, seed: seeds[0], pass: judgeTwice(x.a, x.b), steps: [x.a.driverSteps, x.b.driverSteps], sameWorld: x.a.endWorld === x.b.endWorld, why: why(x.b) }));
  emit('O1', v.every((x) => x.pass) && t.every((x) => x.pass), { runs: v, twice: t });
}
let bots = [];
if (want('O2') || want('O3') || want('O4') || want('O5') || want('O6')) {
  for (const seed of seeds) {
    const b = await botRuns(dist, seed, { shareRuns });
    const g = b.cases && b.cases['huntedman/gravel'];
    b.noise = await noiseFor(dist, seed, g && g.results);
    bots.push(b);
  }
  records.bot = bots.map((b) => ({ ...b, cases: Object.fromEntries(Object.entries(b.cases || {}).map(([k, c]) => [k, { runs: c.runs, steps: c.steps, rows: c.rows, ms: c.ms, error: c.error, first: (c.results || []).slice(0, 2) }])) }));
}
const withWhy = (b, v) => ({ seed: b.seed, why: why(b), ...v });
if (want('O2')) { const v = bots.map((b) => withWhy(b, safe(() => judgeFlank(b, shareRuns === SHARE_RUNS ? SHARE_RUNS : -1)))); emit('O2', v.every((x) => x.pass), v); }
if (want('O3')) { const v = bots.map((b) => withWhy(b, safe(() => judgeFlankRules(b)))); emit('O3', v.every((x) => x.pass), v); }
if (want('O4')) { const v = bots.map((b) => withWhy(b, safe(() => judgeCrews(b)))); emit('O4', v.every((x) => x.pass), v); }
if (want('O5')) { const v = bots.map((b) => withWhy(b, safe(() => judgeHunt(b, shareRuns === SHARE_RUNS ? SHARE_RUNS : -1)))); emit('O5', v.every((x) => x.pass), v); }
if (want('O6')) { const v = safe(() => judgeRows(rowsOnDisk(), bots)); emit('O6', v.pass, v); }
if (want('O7')) { const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: why(r), ...safe(() => judgeScene(r)) })); emit('O7', v.every((x) => x.pass), v); }
if (argOf('--out')) { mkdirSync(join(argOf('--out'), '..'), { recursive: true }); writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1)); }
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

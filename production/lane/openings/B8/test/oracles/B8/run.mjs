// Runs B8's oracles (b8lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B8/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]
// The runs by keys (O1, O6, O8) are always played with no route. O1 adds every drill by the stubbed pad (route P) and
// with a reload mid-drill (route R, its window from the same drill's run by keys) on every seed; --route P, R or pick
// limits those added runs to the verifier's second route at check 3 (pick chooses P or R by seed). --runs lowers
// O2's count for a scratch run only (a deciding run is 2,000: O2 then fails by count).
// Written by the verifier session opening B8 ahead of the build (16 December 2026). Read-only to the builder.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, HARNESS } from '../A1/lib.mjs';
const { pickRoute } = await import(join(HARNESS, 'perturb.mjs'));
import { SEEDS, DRILLS, RUNS, playDrill, routeWindow, gunRun, botRuns, bandReads, townRun, soundRows, bindingsStillSo, why,
  judgeWhole, judgeShares, judgeSixAndClick, judgeBothGuns, judgeBands, judgeListeners, judgeTown, judgeScene, judgeFeelRows } from './b8lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const runs = argOf('--runs') ? Number(argOf('--runs')) : RUNS;
const route = argOf('--route');
// Route P is not played by default (OPENING.md, "Route P and the gun"): harness/perturb.mjs maps the mouse to the
// fight's pad presses (MouseRight to RB, MouseLeft to X), not to the gun's (LT held, RT), so a drill driven by the
// verb book's mouse turns into guard and strike under P. Until a verifier amends the map with an audit line, O4
// carries the gun by the pad and --route P plays it on request only.
const secondRoutes = (seed) => (route === 'pick' ? [pickRoute(['P', 'R'], seed)] : route ? [route] : ['R']);
const SOURCES = {
  O1: 'B8 Finish "the four drills whole"; 6.11.6 Drills (targets at 3, 8 and 15 m; moving targets; a revolver and a sawn-off; heard from afar); 6.11.1 Standard ("every lab and drill plays whole by pad alone and by keyboard and mouse"; B: every drill completed on a stubbed pad) and the Labs menu ("the Gun range"); B8 Routes P R; COVERAGE-1.csv LAB-RANGE-TARGETS, -MOVING, -REVOLVER-SAWNOFF, -HEARD-AFAR',
  O2: 'B8 Finish "2,000 aimed shots a case within 5 points of the simulator, or within 6.11.1\'s stated allowance where the simulator\'s bot had none (revolver: arm at 3 m 64.1%, legs at 8 m 47.2%, body at 8 m 76.5%; sawn-off: body at 3 m hit 100.0%, kills 49.5%)"; 6.11.6 Standard and Test B (a steady-aim bot with 6.11.1\'s reaction time and aim error, 2,000 steady aimed shots a case, or the sway rows retuned and logged); 6.11.1 (lab bots: reaction 0.25 s plus or minus 0.05, aim error 0.5 degrees; S: over 1,000 events mean 0.2 to 0.3 s, none under 0.15 s, aim error not zero, a control run with both 0 logged; the build logs which values it used; up to 10 points below where the simulator\'s bot had none); CS-23 Test B and "never a hidden roll"; CS-31; CS-46 (the barrel sways, gun.sway_steady_deg); SIM/results.json guns',
  O3: 'B8 Finish "six shots then the click heard by mix() as the empty-click row the builder adds as its first value"; "every shot heard by mix() under the name of the data/sounds.json row the builder adds as its first value"; GF-RELOAD (data/verbs.json reload "each press a round; stoppable"); GF-SHOT-BANDS (sounds.json\'s three band keys for the shot in place of sound.reach.shot); CS-46 ("six shots counted by the player, then the click; reloading round by round, stoppable"); RT-10 ("A revolver holds six and reloads in a shown action; empty, it clicks"); 1.3.10 ("an empty revolver clicks"); CS-02 (every action answers within 0.1 s); CS-23 Test S ("every shot\'s log line ends at what it met (a thing, the ground or a person) or at gun.shot_line_max_m, never after a glance"); verb:shoot and verb:reload by keys and mouse',
  O4: 'as O3, by the pad (data/verbs.json shoot pad "LT draws; LT held aims; ... RT fires only while aiming; not aiming, RT reloads"; reload pad "RT pressed, not aiming ... each press a round"); 6.11.1 Standard ("every lab and drill plays whole by pad alone"); 6.11.6 "Pad (verb book, the one home of bindings)"',
  O5: 'B8 Finish "CS-45\'s golden band rows"; CS-45 Test S ("golden rows per band") and GUNFIGHT-RULES-2026-12.md 4.2 (the bands: revolver by day 60, 180 and 400 m; sawn-off 1.4 times; night twice, rain 0.6, drizzle 0.8, busy 0.7; indoors a wall or shut door 0.15, an open door 0.5) and 4.3 Standard ("golden rows for each band, gun, day and night, indoors and out"); GF-SHOT-BANDS',
  O6: '6.11.6 Drills ("Heard from afar: lab listeners stand at set distances, by day and by night, indoors and out, and each shows his band\'s reading (flees or takes cover, looks the rough way, or nothing) and, with sound shown on, its words (CS-45)"); GUNFIGHT-RULES 4.3 Standard ("a gunshot, close", "a bang, that way" or "a bang, far off"); LAB-RANGE-HEARD-AFAR; 6.11.1 (no lab-only rule)',
  O7: 'B8 Finish "the range lab offers shoot and reload from stage 1, and the town keeps them at stage 3"; 6.11.6 ("data/verbs.json gives shoot and reload stage 3 with lab_stage 1 ... The range changes nothing in the town"); FINISH-1 section 6 "No gun in the town"; CS-23 (guns rare and late, his ruling)',
  O8: 'B8 Finish "its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"; 6.11.1 ("Lab grime and wet-row measure")',
  O9: '6.11.6 Test S ("every feel row carries its source label"); 6.11.1 ("The drill\'s pause opens a page listing its feel rows, each with its source label: simulator first value, design value or measured"); 6.11.6 (the feel numbers: time to draw, sway, reload ...)',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B8-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };

const bind = bindingsStillSo();
if (!bind.ok) { emit('O3', false, { why: 'data/verbs.json no longer binds shoot and reload as these oracles read them; the oracles must be re-read against the verb book', bind }); process.exit(1); }

const keyRuns = [], otherRuns = [];
if (want('O1') || want('O3') || want('O6') || want('O8')) for (const seed of seeds) for (const d of DRILLS) {
  if (!want('O1') && !want('O8') && !(want('O6') && d.file === 'heard-afar') && !(want('O3') && d.file === 'revolver-sawnoff')) continue;
  keyRuns.push(await playDrill(dist, seed, d, null));
}
if (want('O1')) for (const seed of seeds) for (const d of DRILLS) for (const r of secondRoutes(seed)) {
  const k = keyRuns.find((x) => x.seed === seed && x.drill === d.file);
  const win = r === 'R' ? routeWindow(k) : null;
  if (r === 'R' && !win) { const p = await playDrill(dist, seed, d, 'P'); p.note = 'route R had no room (the drill\'s play under 4 steps, or no run by keys): played by route P instead'; otherRuns.push(p); continue; }
  otherRuns.push(await playDrill(dist, seed, d, r, win));
}
records.drills = [...keyRuns, ...otherRuns].map((r) => ({ ...r, seen: { ...r.seen, panels: r.seen.panels.slice(-12) } }));
if (want('O1')) {
  const all = [...keyRuns, ...otherRuns];
  emit('O1', all.length > 0 && all.every(judgeWhole), all.map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, pass: judgeWhole(r), why: why(r), note: r.note })));
}
if (want('O2')) {
  const rs = [];
  for (const seed of seeds) rs.push(await botRuns(dist, seed, { runs }));
  records.bot = rs.map((r) => ({ ...r, cases: Object.fromEntries(Object.entries(r.cases).map(([k, v]) => [k, { ...v, shots: Array.isArray(v.shots) ? v.shots.length : v.shots }])) }));
  const v = rs.map((r) => ({ seed: r.seed, ...judgeShares(r) }));
  emit('O2', v.every((x) => x.pass), v);
}
const rows = soundRows();
let gunKeys = [];
if (want('O3') || want('O9')) { for (const seed of seeds) gunKeys.push(await gunRun(dist, seed, 'keys')); records.gunKeys = gunKeys; }
if (want('O3')) {
  const v = gunKeys.map((r) => {
    const six = judgeSixAndClick(r, rows);
    const d = keyRuns.find((x) => x.seed === r.seed && x.drill === 'revolver-sawnoff');
    const both = d ? judgeBothGuns(d, rows) : { pass: false, lines: ['no Revolver and sawn-off run'] };
    return { seed: r.seed, pass: six.pass && both.pass, lines: [...six.lines, ...both.lines] };
  });
  emit('O3', v.every((x) => x.pass), v);
}
if (want('O4')) {
  const rs = [];
  for (const seed of seeds) rs.push(await gunRun(dist, seed, 'pad'));
  records.gunPad = rs;
  const v = rs.map((r) => ({ seed: r.seed, ...judgeSixAndClick(r, rows) }));
  emit('O4', v.every((x) => x.pass), v);
}
if (want('O5')) {
  const rs = [];
  for (const seed of seeds) rs.push(await bandReads(dist, seed));
  records.bands = rs.map((r) => ({ ...r, got: Array.isArray(r.got) ? r.got.length : r.got }));
  const v = rs.map((r) => ({ seed: r.seed, ...judgeBands(r) }));
  emit('O5', v.every((x) => x.pass), v);
}
if (want('O6')) {
  const v = seeds.map((seed) => { const r = keyRuns.find((x) => x.seed === seed && x.drill === 'heard-afar'); return r ? { seed, ...judgeListeners(r) } : { seed, pass: false, lines: ['no run'] }; });
  emit('O6', v.every((x) => x.pass), v);
}
if (want('O7')) {
  const rs = [];
  for (const seed of seeds) rs.push(await townRun(dist, seed));
  records.town = rs;
  const v = rs.map((r) => ({ seed: r.seed, ...judgeTown(r, rows) }));
  emit('O7', v.every((x) => x.pass), v);
}
if (want('O8')) {
  const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: why(r), ...judgeScene(r) }));
  emit('O8', v.length > 0 && v.every((x) => x.pass), v);
}
if (want('O9')) { const v = gunKeys.map((r) => ({ seed: r.seed, ...judgeFeelRows(r) })); emit('O9', v.every((x) => x.pass), v); }
if (argOf('--out')) { mkdirSync(join(argOf('--out'), '..'), { recursive: true }); writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1)); }
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

// Runs B1's oracles (b1lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B1/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]
// --route sets the verifier's second route (4.5 point 3) on the drill runs by keys (harness/perturb.mjs, under the
// driver, untold; pick chooses P or R by each seed). The pad runs of O2 are route P by construction.
// Written by the verifier hb-20261215-1727-verify, opening B1; route R's window amended by hb-20261215-2117-verify
// (B1-O2 flagged by the builder, B-183). Read-only to the builder.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, REPO, DRILLS, playDrill, routeWindow, resetRun, firstTen, noteRun, soundRows, judgeMenus, judgeWhole, judgeReset, judgeFirstTen, judgeNote, judgeSounds } from './b1lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const SOURCES = {
  O1: 'B1 Finish "Labs on the title screen"; 6.11.1 (the Labs menu lists five labs); 6.11.2 (Drills: Pace, Turns, Tight rooms, Doors and prompts, Camera re-centre); heading 2 "Every menu, the title screen and every box works by keys alone"',
  O2: 'B1 Finish "each drill whole by keys and by stubbed pad"; 6.11.1 Standard ("every lab and drill plays whole by pad alone and by keyboard and mouse"; B: every drill completed on a stubbed pad); FINISH-1 section 3 "Every lab"',
  O3: 'B1 Finish "Reset gives the same start"; 6.11.1 ("Reset puts the drill back at its start at once, with the same seed. It is one press on the pad and one key"); FINISH-1 section 5 "a Reset button"; 6.6 (100 ms)',
  O4: 'B1 Finish "one seed and input give the same first 10 s twice"; 6.11.1 Test ("each drill reset and run twice on one seed with the same recorded input ... the first 10 s of state compared (as 8.11.2\'s seeded runs)")',
  O5: 'B1 Finish "a note survives a reload"; 6.11.1 (notes box data-door="notes"; record {drill, build, date, feelRows, text} under ledger.notes.<drill>; the pause page lists feel rows with source labels; Test: the box\'s text after the reload equals the note\'s text)',
  O6: 'B1 Finish "footsteps named step.<surface id>.<gait id> and doors heard by mix(), each from its data/sounds.json row"; 6.11.2 (Pace on dry and wet flags and cobbles; walk slowly, walk and run; Doors and prompts); 5.5.1, SND-05; 5.5.2, SND-18; 6.1.1 (every door has a prompt)',
};
const out = [];
const records = {};
const route = argOf('--route');
const routeFor = (seed) => (route === 'pick' ? (seed % 2 ? 'P' : 'R') : route || null);
const emit = (id, pass, detail) => { const line = { oracle: `B1-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };

// Every drill by keys (or the second route), and every drill by the stubbed pad.
const keyRuns = [], padRuns = [];
if (want('O1') || want('O2') || want('O6')) {
  for (const seed of seeds) for (const d of DRILLS) {
    const r = routeFor(seed);
    if (r !== 'R') { keyRuns.push(await playDrill(dist, seed, d, r)); continue; }
    // Route R (amended by hb-20261215-2117-verify, B1-O2 flag): the window comes from this drill's run by keys on
    // this seed; a drill too short for a reload is played by route P instead, the record saying so.
    const keys = await playDrill(dist, seed, d, null);
    const win = routeWindow(keys);
    const run = win ? await playDrill(dist, seed, d, 'R', win) : await playDrill(dist, seed, d, 'P');
    if (!win) run.routeFallback = `R has no room in a play of ${(keys.driverSteps ?? 0) - (keys.startSteps ?? 0)} steps: route P`;
    run.keysFirst = { pass: judgeWhole(keys), steps: keys.driverSteps, startSteps: keys.startSteps };
    keyRuns.push(run);
  }
}
if (want('O2')) for (const seed of seeds) for (const d of DRILLS) padRuns.push(await playDrill(dist, seed, d, 'P'));
records.drills = [...keyRuns, ...padRuns];
if (want('O1')) emit('O1', judgeMenus(keyRuns.filter((r) => r.route !== 'P')), keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: r.why || r.startError || r.driverError || r.error || null, titleLabs: /\blabs\b/i.test(r.titleWords || '') })));
if (want('O2')) emit('O2', [...keyRuns, ...padRuns].every(judgeWhole), [...keyRuns, ...padRuns].map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, window: r.window || null, fallback: r.routeFallback || null, pass: judgeWhole(r), why: r.why || r.startError || r.driverError || r.error || null })));
if (want('O3')) {
  const rs = [];
  for (const seed of seeds) for (const dev of ['keys', 'pad']) rs.push(await resetRun(dist, seed, dev));
  records.reset = rs;
  emit('O3', rs.every(judgeReset), rs.map((r) => ({ seed: r.seed, device: r.device, pass: judgeReset(r), offStart: r.offStart, sameTrack: r.sameTrack, why: r.why || r.startError || r.error || null })));
}
if (want('O4')) {
  const pairs = [];
  for (const seed of seeds) pairs.push([await firstTen(dist, seed, 1), await firstTen(dist, seed, 2)]);
  records.firstTen = pairs.map(([a, b]) => ({ seed: a.seed, a: { ...a, track: a.track.length }, b: { ...b, track: b.track.length } }));
  emit('O4', pairs.every(([a, b]) => judgeFirstTen(a, b)), pairs.map(([a, b]) => ({ seed: a.seed, pass: judgeFirstTen(a, b), moved: [a.moved, b.moved], why: a.why || a.startError || a.error || b.error || null })));
}
if (want('O5')) {
  const ns = [];
  for (const seed of seeds) ns.push(await noteRun(dist, seed));
  records.note = ns;
  emit('O5', ns.every(judgeNote), ns.map((r) => ({ seed: r.seed, pass: judgeNote(r), typed: r.typed, afterReload: r.boxAfterReload, stored: r.stored ? Object.keys(r.stored) : null, why: r.why || r.startError || r.error || null })));
}
if (want('O6')) {
  const rows = soundRows();
  const v = seeds.map((seed) => {
    const pace = keyRuns.find((r) => r.seed === seed && r.drill === 'pace');
    const doors = keyRuns.find((r) => r.seed === seed && r.drill === 'doors');
    return { seed, ...judgeSounds(pace, doors, rows) };
  });
  emit('O6', v.every((x) => x.pass), v.map((x) => ({ seed: x.seed, pass: x.pass, steps: x.steps.slice(0, 20), doors: x.doorHeard })));
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

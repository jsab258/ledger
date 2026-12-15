// Runs B3's oracles (b3lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B3/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]
// --route sets the verifier's second route (4.5 point 3) on the drill runs by keys: P is the oracle's pad run (keys
// to the pad by VERB-BOOK, untold), R harness/perturb.mjs's reload with its mark inside the drill; pick chooses P or
// R by each seed. The pad runs of O2 are the pad run by construction.
// Written by the verifier opening B3 ahead of the build (job opening-B3, 15 December 2026). Read-only to the builder.
import { writeFileSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, DRILLS, FPS, playDrill, gearRun, framesRun, resetRun, judgeMenus, judgeWhole, judgeGrip, judgeGearsOwn, judgeGearsRuns, judgeFrames, judgeGetin, judgeReset } from './b3lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const SOURCES = {
  O1: 'B3 Finish "the six drills"; 6.11.1 (the Labs menu lists the Driving yard); 6.11.3 ("Drills: corners, the handbrake, wet and dry, a chase, a fare stop, and the quay edge"); heading 2 "Every menu, the title screen and every box works by keys alone"',
  O2: 'B3 Finish "the six drills whole by pad"; 6.11.3 Standard ("every drill plays whole by pad alone"; Test B "every drill completed on a stubbed pad"; Pad: RT drives, LT brakes, B the handbrake, a left stick click the horn); 6.11.1 Standard ("by pad alone and by keyboard and mouse"); FINISH-1 section 3 "Every lab"',
  O3: 'B3 Finish "logged grip within 0.01 of 1 minus 0.31 times wetness, at 0.4 and 1.0"; 6.11.3 ("grip = 1 - 0.31 x wetness (light-weather.json wet_road.grip)"; "Wet and dry are the same drill at wetness 0.4 (the damp floor) and 1.0"; Test S); FINISH-1 section 3 "Driving yard"; REVIEW-13c M4',
  O4: 'B3 Finish "each gear change heard by mix()"; 5.5.5 (gear changes sound like a manual\'s, made by the game, a small body rock at each change; Prep SND-09: 0.45 s, no gap); SND-09 Test A ("the body rock value is present at every change"); data/sounds.json car_gear_dip (coverage id SND-GEARS) and car_engine; 6.6 (100 ms)',
  O5: 'B3 Finish "the same recorded input, its gears included, ends in the same saved state when the step counter reaches 600 logic steps played as 10 real seconds at 30, 60 and 144 frames a second (B2\'s door frames call ...)"; 6.11.3 Test S; 8.11.2 (identical outcomes at 30, 60 and 144 frames a second; the cab at 120 steps a second)',
  O6: 'B3 Builds 1.2.3 and verb:getin; 1.2.3 Standard ("door to seated 1.5 to 2.5 s, moving within 1 s after; out under 2 s"; Test S "enter and exit timed from both sides"); VERB-BOOK getin ("pad A at the door; Y gets out; keys E at the door; F gets out"; "On screen: 1.5 to 2.5 s door to seated"); COVERAGE-1.csv 1.2.3 "Getting in and out is the fare-stop drill"',
  O7: 'FINISH-1 section 3 "Every lab ... Reset gives the same start"; 6.11.1 ("Reset puts the drill back at its start at once, with the same seed. It is one press on the pad and one key"); COVERAGE-1.csv lab twins "Reset mid-drill"; 6.6 (100 ms)',
};
const out = [];
const records = {};
const route = argOf('--route');
const routeFor = (seed) => { const r = route === 'pick' ? (seed % 2 ? 'P' : 'R') : route || null; return r === 'P' ? 'pad' : r; };
const emit = (id, pass, detail) => { const line = { oracle: `B3-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const why = (r) => r.why || r.logWhy || r.startError || r.driverError || r.error || null;

// The runs by keys are always played; --route adds the second route's runs beside them (review finding 1).
const keyRuns = [], padRuns = [], routeRuns = [];
const sides = (d) => ({ withSides: d.file === 'farestop' });
if (want('O1') || want('O2') || want('O3') || want('O4') || want('O6')) {
  for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null, sides(d)));
}
if (want('O2') || want('O3') || want('O6')) for (const seed of seeds) for (const d of DRILLS) padRuns.push(await playDrill(dist, seed, d, 'pad', sides(d)));
if (route && (want('O2') || want('O3') || want('O6'))) for (const seed of seeds) for (const d of DRILLS) routeRuns.push(await playDrill(dist, seed, d, routeFor(seed), sides(d)));
const slim = (r) => ({ ...r, trace: r.trace.length, mixReads: r.mixReads.length, presses: r.presses.length, log: r.log ? r.log.length : null });
records.drills = [...keyRuns, ...padRuns, ...routeRuns].map(slim);
const whole = [...keyRuns, ...padRuns, ...routeRuns];
// R restores a week's save in a lab (outside every save, 6.11.1): its runs are judged whole only (O2), never timed
const timed = whole.filter((r) => r.route !== 'R');
const whyWhole = (r) => r.why || r.startError || r.driverError || r.error || (r.pageErrors ? r.pageErrorFirst : null);
if (want('O1')) emit('O1', judgeMenus(keyRuns), keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: whyWhole(r), panels: r.seen.panels.slice(0, 4).map((t) => t.slice(0, 160)) })));
if (want('O2')) emit('O2', whole.every(judgeWhole), whole.map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, pass: judgeWhole(r), why: whyWhole(r), movesFrankAtStart: !!(r.controlAtStart && r.controlAtStart.movesFrank), faults: r.faults, donePanel: judgeWhole.done ? judgeWhole.done(r) : null })));
if (want('O3')) {
  const v = timed.filter((r) => r.drill === 'wetdry').map(judgeGrip);
  emit('O3', v.length > 0 && v.every((x) => x.pass), v);
}
if (want('O4')) {
  const own = [];
  for (const seed of seeds) own.push(await gearRun(dist, seed));
  records.gears = own.map((r) => ({ ...slim(r), reads: r.reads ? r.reads.length : null }));
  const vOwn = own.map(judgeGearsOwn);
  const vRuns = judgeGearsRuns(keyRuns);
  emit('O4', vOwn.every((x) => x.pass) && vRuns.pass, { own: vOwn, runs: vRuns.per });
}
if (want('O5')) {
  const v = [];
  for (const seed of seeds) {
    const runs = [];
    for (const fps of FPS) runs.push(await framesRun(dist, seed, fps));
    v.push({ seed, pass: judgeFrames(runs), runs: runs.map((r) => ({ fps: FPS[runs.indexOf(r)], why: why(r), reached: r.reached, moved: r.moved, end: r.end, changes: r.changes, saveChanged: r.saveChanged, saveBytes: r.save ? r.save.length : null, frames: r.frameAnswers ? r.frameAnswers.reduce((n, x) => n + x.frames, 0) : null, segments: r.frameAnswers ? r.frameAnswers.length : null })) });
  }
  records.frames = v;
  emit('O5', v.every((x) => x.pass), v);
}
if (want('O6')) {
  const runs = timed.filter((r) => r.drill === 'farestop');
  const v = judgeGetin(runs);
  emit('O6', v.pass, v);
}
if (want('O7')) {
  const rs = [];
  for (const seed of seeds) for (const dev of ['keys', 'pad']) rs.push(await resetRun(dist, seed, dev));
  records.reset = rs.map(slim);
  emit('O7', rs.every(judgeReset), rs.map((r) => ({ seed: r.seed, device: r.device, pass: judgeReset(r), start: r.start, movedBeforeReset: r.movedBeforeReset, offStart: r.offStart, turnOff: r.turnOff, sameTrack: r.sameTrack, why: why(r) })));
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);

// A4a-O3 Fixed-camera keyframes pass the rubric.
// Source: STAGE-1-PROMPT heading 5 A4a Finish "fixed-camera keyframes pass the rubric"; BUILD-METHOD 4.1 row A4a
// ("keyframes from fixed cameras against the rubric"; two seeds) and 4.12; harness/keyframe-rubric.json.
// The fixed cameras: the harness's own (harness/reads/reads.js view, amended 9 Dec for A4a), placed at the stands of
// s01-places.json in map.json's frame; the door has no camera call and A4a comes before A4's walk, so the camera is
// placed by the harness and only swaps the camera handed to the game's renderer (no game state is changed).
// Expected, each seed, in play: a set of five keyframes (harness/keyframes.mjs): the start at the landing stand, a
// checkpoint at each of the other three stands, the end at the game's own camera (view(null)) with control() saying
// movesFrank. Every keyframe passes the four machine screens (scene_readable: drawn, not near black, not flat;
// people_grounded; interface_legible; action_matches_state where an expectation is stated) and the set keeps the count.
// The judged half: the sets are left in A4A_KEYFRAMES (default build/artifacts/keyframes/A4a); when A4A_VERDICTS names
// the judge's record, harness/keyframe_rubric.py check must accept it. Without a record O3 reports "judge owed" and
// fails: at verification the verifier looks at every picture, writes the record, and runs O3 with it.
// Planted faults (to be seen at calibration): a stand drawn black; a frozen picture (no frame drawn).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, PLACES, REPO, openInPlay, standAt } from './a4alib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A4a Finish (fixed-camera keyframes pass the rubric); BUILD-METHOD 4.1 row A4a, 4.12; harness/keyframe-rubric.json';
const DIR = process.env.A4A_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'A4a');
const VERDICTS = process.env.A4A_VERDICTS || null;
await guarded('A4a-O3 fixed-camera keyframes', SOURCE, async () => {
  const dist = distOf(process.argv);
  const { openKeyframes } = await import(join(REPO, 'harness', 'keyframes.mjs'));
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o3');
    try {
      const kf = openKeyframes(g.page, g.door, { dir: DIR, set: `A4a-${seed}`, seed });
      const [first, ...rest] = PLACES.stands;
      await standAt(g, first);
      await kf.capture('start', { note: `fixed camera: ${first.note}` });
      for (const s of rest) { await standAt(g, s); await kf.capture('checkpoint', { note: `fixed camera: ${s.note}` }); }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      await g.door.tick({ steps: 2 });
      await kf.capture('end', { note: 'the game\'s own camera, control back', expect: { control: { movesFrank: true } } });
      const m = kf.finish();
      if (!m.ok) misses.push(`${seed} set: ${m.problems.join('; ')}`);
      for (const f of m.machineFails) misses.push(`${seed} keyframe ${f.n} ${f.criterion}: ${f.why.join('; ').slice(0, 200)}`);
      measured[seed] = m.frames.map((f) => ({ n: f.n, nearBlack: f.pixels.nearBlack, lumaStd: f.pixels.lumaStd, blankShots: f.pixels.blankShots }));
    } finally { await g.close(); }
  }
  let judge = 'judge owed: no verdicts record (A4A_VERDICTS)';
  if (VERDICTS) {
    if (!existsSync(VERDICTS)) judge = `no verdicts record at ${VERDICTS}`;
    else {
      const r = spawnSync('python3', [join(REPO, 'harness', 'keyframe_rubric.py'), 'check', DIR, VERDICTS], { encoding: 'utf8' });
      judge = r.status === 0 ? 'judged: passed' : `judged: refused (${(r.stdout + r.stderr).trim().slice(-400)})`;
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  report('A4a-O3 fixed-camera keyframes', SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, keyframes: DIR });
});

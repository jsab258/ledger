// C5-O6 The grey-day view on Quay Street passes the rubric.
// Source: STAGE-1-PROMPT 5 C5 Finish "the rubric" and Proves "the grey-day view on Quay Street"; 5.12.2 Standard and
// its H line ("the grey day reads cool, desaturated and one stop darker, never brightened (29 Oct)"; "H: the three
// finish pictures beside the Hook sheet": the grey day's is this step's); 5.10 (the Hook sheet, grade targets and the
// KCD2 frames everything is judged against); BUILD-METHOD 4.12; harness/keyframe-rubric.json.
// Expected, each seed, in play by day: a set of keyframes (harness/keyframes.mjs) at A4a's five stands (the landing
// first, Quay Street from the quay, Mickey's front and yard, inside the office) and the game's own camera at the end
// with control back. Every keyframe passes the four machine screens and the set keeps the count. The judged half: the
// sets are left in C5_KEYFRAMES (default build/artifacts/keyframes/C5); with C5_VERDICTS naming the judge's record,
// harness/keyframe_rubric.py check must accept it. The judge adds, for the street pictures, 5.12.2's grey-day line
// beside the Hook sheet (cool, desaturated, one stop darker, never brightened) as a fail note where it is not met.
// Without a record O6 reports "judge owed" and fails: at verification the verifier looks at every picture, writes the
// record and runs O6 with it.
// Planted faults (calibration): a stand drawn black; a frozen picture.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, PLACES, REPO, openInPlay, standAt, lookRead } from './c5lib.mjs';
const NAME = 'C5-O6 the grey-day view passes the rubric';
const SOURCE = 'STAGE-1-PROMPT 5 C5 Finish (the rubric), Proves (the grey-day view on Quay Street); 5.12.2 Standard and H line; 5.10; BUILD-METHOD 4.12';
const DIR = process.env.C5_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'C5');
const VERDICTS = process.env.C5_VERDICTS || null;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const { openKeyframes } = await import(join(REPO, 'harness', 'keyframes.mjs'));
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o6');
    try {
      const st = await lookRead(g.page);
      if (st === null) misses.push(`${seed}: the game has no look() read, so the grade the pictures show is not the step's`);
      else if (st.state !== 'day') misses.push(`${seed}: look().state ${st.state}, not day`);
      const kf = openKeyframes(g.page, g.door, { dir: DIR, set: `C5-${seed}`, seed });
      const [first, ...rest] = PLACES.stands;
      await standAt(g, first);
      await kf.capture('start', { note: `grey day, fixed camera: ${first.note}` });
      for (const s of rest) { await standAt(g, s); await kf.capture('checkpoint', { note: `grey day, fixed camera: ${s.note}` }); }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      await g.door.tick({ steps: 2 });
      await kf.capture('end', { note: "the game's own camera, control back", expect: { control: { movesFrank: true } } });
      const m = kf.finish();
      if (!m.ok) misses.push(`${seed} set: ${m.problems.join('; ')}`);
      for (const f of m.machineFails) misses.push(`${seed} keyframe ${f.n} ${f.criterion}: ${f.why.join('; ').slice(0, 200)}`);
      measured[seed] = m.frames.map((f) => ({ n: f.n, nearBlack: f.pixels.nearBlack, lumaStd: f.pixels.lumaStd }));
    } finally { await g.close(); }
  }
  let judge = 'judge owed: no verdicts record (C5_VERDICTS)';
  if (VERDICTS) {
    if (!existsSync(VERDICTS)) judge = `no verdicts record at ${VERDICTS}`;
    else {
      const r = spawnSync('python3', [join(REPO, 'harness', 'keyframe_rubric.py'), 'check', DIR, VERDICTS], { encoding: 'utf8' });
      judge = r.status === 0 ? 'judged: passed' : `judged: refused (${(r.stdout + r.stderr).trim().slice(-400)})`;
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, keyframes: DIR });
});

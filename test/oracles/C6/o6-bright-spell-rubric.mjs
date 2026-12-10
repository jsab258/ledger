// C6-O6 The bright spell after rain on Quay Street passes the rubric.
// Source: STAGE-1-PROMPT 5 C6 Proves "the bright spell after rain on Quay Street" and Finish (the rubric, heading 7);
// 5.12.1 H line ("the grey-day and rain views at wetness 0.4, 0.8 and 1.0, beside the Hook sheet and photographs of a
// wet overcast street"); 5.12.3 H line ("the grey-day, bright-spell and night views beside the Hook sheet") and
// Standard ("dark and glistening, mirroring sky and buildings, with puddles as water", his ruling of 3 Oct); 5.3.3
// (after rain a short bright spell of low autumn sun lights the street and brick: glare, reflections on what is wet,
// drying); BUILD-METHOD 4.12; harness/keyframe-rubric.json.
// Expected, each seed, in play by day: wet({weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true}), 270
// steps, then a set of keyframes (harness/keyframes.mjs) at A4a's five stands (the landing first) and the game's own
// camera at the end with control back. Every keyframe passes the four machine screens and the set keeps the count. The
// judged half: the sets are left in C6_KEYFRAMES (default build/artifacts/keyframes/C6); with C6_VERDICTS naming the
// judge's record, harness/keyframe_rubric.py check must accept it. The judge adds, for the street pictures, 5.12.3's
// standard and the bright spell's (low sun on wet ground and brick, glare reading as glare, the street mirroring sky
// and buildings) beside the Hook sheet as a fail note where it is not met. Without a record O6 reports "judge owed"
// and fails.
// Planted faults (calibration): a stand drawn black; a frozen picture (as C5-O6).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, PLACES, REPO, openInPlay, standAt, wetRead, wetSet, OWED } from './c6lib.mjs';
const NAME = 'C6-O6 the bright spell after rain passes the rubric';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Proves (the bright spell after rain on Quay Street), Finish (the rubric); 5.12.1 and 5.12.3 H lines; 5.3.3; BUILD-METHOD 4.12';
const DIR = process.env.C6_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'C6');
const VERDICTS = process.env.C6_VERDICTS || null;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const { openKeyframes } = await import(join(REPO, 'harness', 'keyframes.mjs'));
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o6');
    try {
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true, view: null });
      await g.door.tick({ steps: 270 });
      const w = await wetRead(g.page);
      if (!w || w.brightSpell !== true) misses.push(`${seed}: wet().brightSpell is ${w && w.brightSpell}, not true`);
      const kf = openKeyframes(g.page, g.door, { dir: DIR, set: `C6-${seed}`, seed });
      const [first, ...rest] = PLACES.stands;
      await standAt(g, first);
      await kf.capture('start', { note: `bright spell after rain, fixed camera: ${first.note}` });
      for (const s of rest) { await standAt(g, s); await kf.capture('checkpoint', { note: `bright spell after rain, fixed camera: ${s.note}` }); }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      await g.door.tick({ steps: 2 });
      await kf.capture('end', { note: "the game's own camera, control back", expect: { control: { movesFrank: true } } });
      const m = kf.finish();
      if (!m.ok) misses.push(`${seed} set: ${m.problems.join('; ')}`);
      for (const f of m.machineFails) misses.push(`${seed} keyframe ${f.n} ${f.criterion}: ${f.why.join('; ').slice(0, 200)}`);
      measured[seed] = m.frames.map((f) => ({ n: f.n, nearBlack: f.pixels.nearBlack, lumaStd: f.pixels.lumaStd }));
    } finally { await g.close(); }
  }
  let judge = 'judge owed: no verdicts record (C6_VERDICTS)';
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

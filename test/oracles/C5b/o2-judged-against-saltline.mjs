// C5b-O2 A blind judge scores each weather at least 7 against Saltline (10) beside F01's frames, names the five faults
// passed and finds no placeholder; the keyframes pass the judged rubric.
// Source: STAGE-1-PROMPT 5 C5b Finish "a blind judge's score of each weather against Saltline and the F01 frames: at
// least 7 for the grey day and 7 for the bright spell (F01's scores less at most one point)", "the five faults each
// named and passed", "no placeholder"; production/lane/blueprint/look/F01-fable-quay-street/JUDGING.md (the method of
// 14 Dec: fresh judges, the sets in opposite orders, Saltline's frame as the bar, the key kept apart; F01 scored 7 and 7
// grey, 8 and 8 bright); harness/keyframe-rubric.json and keyframe_rubric.py; his pick of 14 Dec 13:39.
// Expected: C5B_VERDICTS names the judges' record (README, "The verdicts record"); C5B_KEYFRAMES (default
// build/artifacts/keyframes/C5b) holds C5b-O1's sets and c5b-capture.json. Then:
//   - the record's build is the build C5b-O1 captured;
//   - harness/keyframe_rubric.py check accepts the record over every set of the capture (every keyframe judged on all
//     four criteria, no judge's pass over a machine fail);
//   - at least one judge; every judge fresh and blind, shown Saltline's frame as the bar (REF) and F01's six frames
//     beside the game's under labels, the key kept apart; every judge's grey-day score at least 7 and bright-spell
//     score at least 7 (1 to 10, Saltline 10);
//   - every judge names each of the five faults (FAULTS) with pass true and a reason;
//   - every judge's placeholder line passes (no grey box, untextured shape or stand-in where finished art belongs).
// Without the record: fails "judge owed". A machine fail stands; a judge may only add fails.
// Planted faults (calibration, README): no record; a score of 6; a fault left unnamed; a record for another build.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { guarded, report, REPO, FAULTS } from './c5blib.mjs';
const NAME = 'C5b-O2 judged against Saltline and F01: 7 and 7, the five faults passed, no placeholder';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (a blind judge\'s score of each weather; the five faults; no placeholder); F01 JUDGING.md; harness/keyframe-rubric.json';
const DIR = process.env.C5B_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'C5b');
const VERDICTS = process.env.C5B_VERDICTS || null;
const BAR = { grey: 7, bright: 7 }; // F01's scores (7 and 7 grey, 8 and 8 bright) less at most one point
const REF = /saltline/i, F01 = /F01|look-F01|fable/i;
await guarded(NAME, SOURCE, async () => {
  const misses = [];
  if (!VERDICTS) { report(NAME, SOURCE, false, { misses: ['judge owed: no verdicts record (C5B_VERDICTS)'] }); return; }
  if (!existsSync(VERDICTS)) { report(NAME, SOURCE, false, { misses: [`judge owed: no verdicts record at ${VERDICTS}`] }); return; }
  const capPath = join(DIR, 'c5b-capture.json');
  if (!existsSync(capPath)) { report(NAME, SOURCE, false, { misses: [`no capture at ${capPath}: run C5b-O1 first`] }); return; }
  const cap = JSON.parse(readFileSync(capPath, 'utf8'));
  let v;
  try { v = JSON.parse(readFileSync(VERDICTS, 'utf8')); } catch (e) { report(NAME, SOURCE, false, { misses: ['the verdicts record is not JSON: ' + String(e.message).slice(0, 200)] }); return; }
  if (v.build !== cap.build) misses.push(`the record is for build ${v.build}, the keyframes for build ${cap.build}`);
  const judgedSets = new Set((v.keyframes || []).map((e) => String(e.set)));
  for (const s of cap.sets || []) if (!judgedSets.has(s)) misses.push(`set ${s} is not judged in the record`);
  const r = spawnSync('python3', [join(REPO, 'harness', 'keyframe_rubric.py'), 'check', DIR, VERDICTS], { encoding: 'utf8' });
  if (r.status !== 0) misses.push(`keyframe_rubric.py refused the record: ${(r.stdout + r.stderr).trim().slice(-400)}`);
  const judges = Array.isArray(v.judges) ? v.judges : [];
  if (!judges.length) misses.push('the record names no judge');
  const scores = [];
  judges.forEach((j, i) => {
    const who = `judge ${j.id || i + 1}`;
    if (j.fresh !== true) misses.push(`${who}: not marked fresh`);
    if (j.blind !== true) misses.push(`${who}: not marked blind (labels shown, the key kept apart)`);
    const refs = (j.shown || []).map(String);
    if (!refs.some((x) => REF.test(x))) misses.push(`${who}: Saltline's frame not among what was shown`);
    if (!refs.some((x) => F01.test(x))) misses.push(`${who}: F01's frames not among what was shown`);
    const sc = j.scores || {};
    for (const w of ['grey', 'bright']) {
      const n = sc[w];
      if (typeof n !== 'number' || n < 1 || n > 10) misses.push(`${who}: no ${w} score from 1 to 10`);
      else if (n < BAR[w]) misses.push(`${who}: ${w} scored ${n}, under ${BAR[w]}`);
    }
    scores.push({ judge: j.id || i + 1, grey: sc.grey, bright: sc.bright });
    const f = j.faults || {};
    for (const k of FAULTS) {
      const x = f[k];
      if (!x || typeof x.pass !== 'boolean' || !String(x.why || '').trim()) misses.push(`${who}: the fault ${k} not named with pass and a reason`);
      else if (!x.pass) misses.push(`${who}: the fault ${k} stays: ${String(x.why).slice(0, 160)}`);
    }
    const p = j.placeholder;
    if (!p || typeof p.pass !== 'boolean' || !String(p.why || '').trim()) misses.push(`${who}: no placeholder line with pass and a reason`);
    else if (!p.pass) misses.push(`${who}: a placeholder: ${String(p.why).slice(0, 160)}`);
  });
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), scores, build: cap.build, keyframes: DIR });
});

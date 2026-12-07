// A1-O3 One game week twice from one seed gives the same record.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "one game week twice from one seed gives the same record";
// law 5 (STAGE-1-PROMPT heading 2): "the same save and acts give the same world"; blueprint 9.13.1 Standard,
// Test "same seed, same week"; L5 (COVERAGE-1.csv: "all time from the stepped clock").
// Expected, for each of the two seeds: two fresh browser runs from launch on the stepped clock, each ticking
// one game week (7 x 24 game hours x 7,200 steps = 1,209,600 steps), the monitors' read of the world taken at
// every game hour (168 readings, timing fields removed) and the save's size at the week's end: the two records
// are identical. The world must move (Frank's or any person's place differs between the first and last
// reading), FAULTS stays empty at every reading, and no page error is logged.
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { distOf, openGame, tickAndWatch, worldRecord, SEEDS, STEPS_PER_HOUR, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish ("one game week twice from one seed gives the same record"); law 5; blueprint 9.13.1 ("same seed, same week"); L5';
const HOURS = 7 * 24;
async function oneWeek(dist, seed, n) {
  const g = await openGame(dist, { seed, log: join(LOGS, `o3-${seed}-${n}.jsonl`) });
  try {
    if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
    const readings = [];
    let faults = 0;
    await tickAndWatch(g.page, g.door, HOURS * STEPS_PER_HOUR, STEPS_PER_HOUR, (s) => {
      if (!Array.isArray(s.faults) || s.faults.length) faults++;
      readings.push(worldRecord(s));
    });
    const save = await g.door.save({ name: 'a1-week' });
    const record = { readings, saveBytes: save && save.ok ? save.bytes : null };
    const text = JSON.stringify(record);
    const places = (r) => JSON.stringify({ f: r.frank && [r.frank.x, r.frank.y], p: r.people && Object.values(r.people).map((q) => [q.x, q.y]) });
    return { digest: createHash('sha256').update(text).digest('hex'), text, faults, moved: readings.length === HOURS && places(readings[0]) !== places(readings[HOURS - 1]), saveOk: !!(save && save.ok), pageErrors: g.errors.slice(0, 5) };
  } finally { await g.close(); }
}
await guarded('A1-O3 week same record', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const a = await oneWeek(dist, seed, 1), b = await oneWeek(dist, seed, 2);
    let at = null;
    if (a.text !== b.text) { at = 0; while (at < a.text.length && a.text[at] === b.text[at]) at++; }
    const r = { seed, same: a.text === b.text, firstDifferenceAt: at, digests: [a.digest, b.digest], faultReadings: a.faults + b.faults, moved: a.moved && b.moved, saveOk: a.saveOk && b.saveOk, pageErrors: [...a.pageErrors, ...b.pageErrors] };
    r.pass = r.same && r.faultReadings === 0 && r.moved && r.saveOk && r.pageErrors.length === 0;
    per.push(r);
  }
  report('A1-O3 week same record', SOURCE, per.every((r) => r.pass), per);
});

// A1-O2 The logic step's 99.9th percentile is under 4 ms over 6,000 ticks; the town step at most 2 ms a frame.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "over 6,000 ticks the logic step's 99.9th percentile is under
// 4 ms, the town step at most 2 ms a frame"; FINISH-1.md table row "Logic step"; blueprint 8.11.1 Standard
// ("logic 99.9th percentile under 4 ms before any story is built"); blueprint 8.11.2 ("heavy work ... is spread
// by a job queue at 2 ms a frame"); TP-06.2 "Budget: logic step".
// Expected, for each of the two seeds, from launch on the stepped clock, 6,000 ticks:
//   - the game's own tick log (monitor path tick_ms) holds at least 6,000 tick times, and their 99.9th
//     percentile is under 4 ms;
//   - the harness's own clock around the step (collect.js timing) agrees: the game does not under-report;
//   - door.perf() answers by the contract with logic.p999Ms under 4;
//   - the town step's time (monitor path town_ms) is read on every tick and never over 2 ms.
import { join } from 'node:path';
import { distOf, openGame, tickAndWatch, percentile, SEEDS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish (logic 99.9th under 4 ms over 6,000 ticks; town at most 2 ms a frame); FINISH-1 "Logic step"; blueprint 8.11.1, 8.11.2; TP-06.2';
const TICKS = 6000, P999_MAX = 4, TOWN_MAX = 2;
await guarded('A1-O2 tick budget', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o2-${seed}.jsonl`) });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
      const tick = [], town = [];
      let townMissing = 0;
      await tickAndWatch(g.page, g.door, TICKS, 1, (s) => {
        if (Array.isArray(s.tickMs)) tick.push(...s.tickMs);
        if (typeof s.townMs === 'number') town.push(s.townMs); else townMissing++;
      });
      const timing = await g.page.evaluate(() => window.__mon.timing());
      const perf = await g.door.perf();
      const p999 = percentile(tick, 0.999);
      const r = {
        seed, ticksLogged: tick.length, p999, townWorst: town.length ? Math.max(...town) : null, townMissing,
        underReported: timing.underReported, perfP999: perf && perf.logic ? perf.logic.p999Ms : null, pageErrors: g.errors.length,
      };
      r.pass = tick.length >= TICKS && p999 !== null && p999 < P999_MAX && !timing.underReported &&
        typeof r.perfP999 === 'number' && r.perfP999 < P999_MAX && townMissing === 0 && r.townWorst !== null && r.townWorst <= TOWN_MAX;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O2 tick budget', SOURCE, per.every((r) => r.pass), per);
});

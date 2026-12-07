// A1-O4 A game hour takes 120 real seconds.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "a game hour takes 120 real seconds"; his ruling of 24 Nov
// (STAGE-1-PROMPT heading 2, "The clock": 120 real seconds a game hour; 60 or 45 is stale); blueprint 8.11.2
// ("logic runs at a fixed 1/60 s step"); STAGE-1-PROMPT heading 2 build rules: simulation code takes time and
// chance only from the harness's stepped clock and seeded source (harness/clock.mjs, __ledgerClock).
// Expected, for each of the two seeds, after launch on the stepped clock:
//   - the harness's clock is installed for the launch seed (window.__ledgerClock.seed equals the seed) with
//     a logic step of 1/60 s;
//   - door.tick of 7,200 steps advances that clock by exactly 7,200 ticks, 120 real seconds and 60 game minutes,
//     twice running (two game hours, 240 real seconds, 120 game minutes).
import { join } from 'node:path';
import { distOf, openGame, SEEDS, STEPS_PER_HOUR, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish ("a game hour takes 120 real seconds"); ruling of 24 Nov; blueprint 8.11.2; STAGE-1-PROMPT 2 (time only from the harness clock)';
const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 1e-6;
await guarded('A1-O4 game hour', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o4-${seed}.jsonl`) });
    try {
      const read = () => g.page.evaluate(() => { const c = window.__ledgerClock; return c && c.clock ? { seed: c.seed, step: c.clock.stepSeconds, tick: c.clock.tick, real: c.clock.realSeconds, game: c.clock.gameMinutes } : null; });
      const c0 = await read();
      const hours = [];
      for (let h = 0; h < 2; h++) {
        const t = await g.door.tick({ steps: STEPS_PER_HOUR });
        if (!t || t.ok !== true) throw new Error('door.tick failed: ' + JSON.stringify(t).slice(0, 300));
        hours.push(await read());
      }
      const r = { seed, start: c0, hours };
      r.pass = !!c0 && c0.seed === seed && near(c0.step, 1 / 60) && hours.every((c, i) => c && c.tick - c0.tick === (i + 1) * STEPS_PER_HOUR && near(c.real - c0.real, 120 * (i + 1)) && near(c.game - c0.game, 60 * (i + 1)));
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O4 game hour', SOURCE, per.every((r) => r.pass), per);
});

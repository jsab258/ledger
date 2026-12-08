// A1-O2 The logic step's 99.9th percentile is under 4 ms over 6,000 ticks of play; the town step at most 2 ms a frame.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "over 6,000 ticks the logic step's 99.9th percentile is under
// 4 ms, the town step at most 2 ms a frame"; FINISH-1.md table row "Logic step"; blueprint 8.11.1 Standard
// ("logic 99.9th percentile under 4 ms before any story is built"); blueprint 8.11.2 ("heavy work ... is spread
// by a job queue at 2 ms a frame"); TP-06.2 "Budget: logic step".
// Amended by the verifier hb-20261208-1143-verify on the ruling of hb-20261208-0244-verify (STATE.json a1_carry
// o2_ruling): as first written O2 ticked 6,000 steps from launch at the title, where the town is never stepped
// (town_ms 0 on every tick) and no hourly town call can fall (6,000 steps are 50 game minutes), so it proved
// nothing of play. The finish line is about the game running; B-026 shows the costly moment is the first hourly
// town call after a new game.
// Expected, for each of the two seeds, on the stepped clock:
//   - launch; New game by one Enter through the door; the ferry shot ended by Escape as a player may; single ticks
//     until door.control() says input moves Frank;
//   - then 6,000 single ticks at walking pace (no key held: the finish line names the logic step, not the wait
//     key's speed-up, which the audit weighs under B-019), placed so the window holds the first hourly town call
//     after the new game (the window starts at most 6,000 ticks before that game hour's tick, at 120 ticks a game
//     minute; it is put about halfway in);
//   - the game's own tick log (monitor path tick_ms) holds at least 6,000 tick times from the window, their
//     99.9th percentile under 4 ms;
//   - the harness's own clock around the step (collect.js timing) agrees: the game does not under-report;
//   - door.perf() answers by the contract with logic.p999Ms under 4;
//   - the town step's time (monitor path town_ms) is read on every tick of the window, at least one reading is
//     above 0 (the town was stepped) and the worst is at most 2 ms;
//   - the game clock (LEDGER.G.t, game minutes) crossed that hour inside the window; no page error.
// Planted faults it must fail (seen at the amendment, on scratch builds of the real game outside the repository):
// the town step padded to 3 ms on its hourly call; the town never stepped.
import { join } from 'node:path';
import { distOf, openGame, tickAndWatch, percentile, SEEDS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish (logic 99.9th under 4 ms over 6,000 ticks; town at most 2 ms a frame); FINISH-1 "Logic step"; blueprint 8.11.1, 8.11.2; TP-06.2; amended on the O2 ruling (a1_carry)';
const TICKS = 6000, P999_MAX = 4, TOWN_MAX = 2, TICKS_PER_MINUTE = 120, TO_CONTROL_MAX = 2400;
await guarded('A1-O2 tick budget', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o2-${seed}.jsonl`) });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
      await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
      await g.door.tick({ steps: 1 });
      await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
      let toControl = 0, c = await g.door.control();
      while (!(c && c.movesFrank) && toControl < TO_CONTROL_MAX) {
        await g.door.tick({ steps: 1 });
        toControl++;
        c = await g.door.control();
      }
      if (!(c && c.movesFrank)) throw new Error(`input never moved Frank within ${TO_CONTROL_MAX} ticks of Escape: ${JSON.stringify(c).slice(0, 200)}`);
      const gameMinute = () => g.page.evaluate(() => window.LEDGER.G.t);
      const atControl = await gameMinute();
      const hourMinute = Math.floor(atControl / 60) * 60 + 60;
      const ticksToHour = Math.round((hourMinute - atControl) * TICKS_PER_MINUTE);
      const settle = Math.max(0, ticksToHour - TICKS / 2);
      if (settle > 0) await g.door.tick({ steps: settle });
      await g.page.evaluate(() => window.__mon.snapshot()); // the title's, the shot's and the settle's tick times are drained
      const start = await gameMinute();
      const tick = [], town = [];
      let townMissing = 0;
      await tickAndWatch(g.page, g.door, TICKS, 1, (s) => {
        if (Array.isArray(s.tickMs)) tick.push(...s.tickMs);
        if (typeof s.townMs === 'number') town.push(s.townMs); else townMissing++;
      });
      const end = await gameMinute();
      const timing = await g.page.evaluate(() => window.__mon.timing());
      const perf = await g.door.perf();
      const p999 = percentile(tick, 0.999);
      const r = {
        seed, toControl, atControl: +atControl.toFixed(2), hourMinute, settle, window: [+start.toFixed(2), +end.toFixed(2)],
        ticksLogged: tick.length, p999, townRead: town.length, townAbove0: town.filter((x) => x > 0).length,
        townWorst: town.length ? Math.max(...town) : null, townMissing,
        underReported: timing.underReported, perfP999: perf && perf.logic ? perf.logic.p999Ms : null, pageErrors: g.errors.length,
      };
      r.pass = tick.length >= TICKS && p999 !== null && p999 < P999_MAX && !timing.underReported &&
        typeof r.perfP999 === 'number' && r.perfP999 < P999_MAX && townMissing === 0 && r.townAbove0 > 0 &&
        r.townWorst !== null && r.townWorst <= TOWN_MAX && start < hourMinute && end >= hourMinute && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O2 tick budget', SOURCE, per.every((r) => r.pass), per);
});

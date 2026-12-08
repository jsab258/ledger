// A1 builder's probe (TP-01 the trace of spikes; TP-06.1 and TP-06.2 the budget rows; 8.11.1; the O2 ruling of
// hb-20261208-0244-verify): the window the amended O2 is to read, reached as a player reaches it.
//   node test/builder/a1_probe_spikes.mjs DIST LOGFILE [seed] [ticks] [wait|walk] [settle=N] [every-step]
// launch; New game by one Enter through the door; the ferry shot ended by Escape; single ticks until control()
// says input moves Frank; then `ticks` single steps (6,000 unless told) with the monitors' reading after each,
// the wait key held for the whole stretch if asked. It prints what the amended O2 will weigh (the tick times'
// 99.9th percentile, perf(), whether the town step was read on every tick, how many readings were above 0 and
// the worst), then the trace of spikes (which part of a slow step took the time) and the budget rows.
// With settle=N the window starts N steps of play later (at walking pace, no key held), so the first runs of the
// page's code in the first seconds of play fall before it: to tell them from what waiting itself costs.
// With every-step (as the sixth or seventh word) the page is asked to time the systems' every-step pass one system
// at a time as well (LEDGER.everyStepPassTimed, B-035), and each slow step's pass then ends "most in all: the
// system and pass that took the most of that logic step, added up over its world steps". The switch costs two
// stopwatch readings for each system at every world step, so such a reading names work; it is not a budget reading.
// Not a driver and not an oracle: it acts only through the door and reads timings, never the world.
import { openGame, tickAndWatch, percentile } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, nArg, waitArg, settleArg, everyArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990),
  n = Number(nArg || 6000),
  wait = waitArg === 'wait',
  settle = settleArg && settleArg.startsWith('settle=') ? Number(settleArg.slice(7)) : 0,
  everyStep = settleArg === 'every-step' || everyArg === 'every-step';
const g = await openGame(dist, { seed, log });
try {
  const stages = [{ what: 'at the title', control: await g.door.control() }];
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await g.door.tick({ steps: 1 });
  stages.push({ what: 'after one Enter and one tick', control: await g.door.control() });
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  let ticksToControl = 0,
    c = await g.door.control();
  while (!c.movesFrank && ticksToControl < 2400) {
    await g.door.tick({ steps: 1 });
    ticksToControl++;
    c = await g.door.control();
  }
  stages.push({ what: 'after Escape on the ferry shot', ticksToControl, control: c });
  const hoursRun = () => g.page.evaluate(() => (window.LEDGER.game.town && window.LEDGER.game.town.hoursRun ? window.LEDGER.game.town.hoursRun() : null));
  if (settle > 0) await g.door.tick({ steps: settle });
  const everyStepTimed = everyStep ? await g.page.evaluate(() => (window.LEDGER.everyStepPassTimed ? window.LEDGER.everyStepPassTimed(true) : false)) : false;
  const hours0 = await hoursRun();
  await g.page.evaluate(() => window.__mon.snapshot()); // the title's and the shot's tick times are drained: the window starts here
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  const tick = [],
    town = [],
    busy = [];
  let townMissing = 0;
  await tickAndWatch(g.page, g.door, n, 1, (s, done) => {
    if (Array.isArray(s.tickMs)) tick.push(...s.tickMs);
    if (typeof s.townMs === 'number') {
      town.push(s.townMs);
      if (s.townMs >= 0.5 && busy.length < 30) busy.push([done, +s.townMs.toFixed(2)]);
    } else townMissing++;
  });
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
  const timing = await g.page.evaluate(() => window.__mon.timing());
  const perf = await g.door.perf();
  const trace = await g.page.evaluate(() => (window.LEDGER.spikes ? window.LEDGER.spikes() : null));
  const budgets = await g.page.evaluate(() => (window.LEDGER.budgets ? window.LEDGER.budgets() : null));
  const faults = await g.page.evaluate(() => window.LEDGER.game.faults.slice(0, 5));
  const over = (ms) => tick.filter((x) => x >= ms).length;
  console.log(
    JSON.stringify({
      dist: dist.split('/').pop(),
      seed,
      wait,
      settle,
      everyStepTimed,
      stages,
      reachedPlay: !!c.movesFrank,
      window: {
        ticksAsked: n,
        ticksLogged: tick.length,
        p50: percentile(tick, 0.5),
        p99: percentile(tick, 0.99),
        p999: percentile(tick, 0.999),
        worst: tick.length ? Math.max(...tick) : null,
        stepsAt1msOrMore: over(1),
        stepsAt4msOrMore: over(4),
        perfP999: perf && perf.logic ? perf.logic.p999Ms : null,
        perfTicks: perf ? perf.ticks : null,
        underReported: timing.underReported,
      },
      town: { read: town.length, missing: townMissing, above0: town.filter((x) => x > 0).length, worst: town.length ? Math.max(...town) : null, over2ms: town.filter((x) => x > 2).length, halfMsOrMore: busy, hoursRun: [hours0, await hoursRun()] },
      trace: trace && { atMs: trace.atMs, ticks: trace.ticks, slowSteps: trace.slowSteps, heaviest: trace.heaviest, afterStep: trace.afterStep || null, slowest: (trace.slowest || [...trace.latest].sort((a, b) => b.ms - a.ms)).slice(0, 16) },
      // every slow step the trace kept, short: [game minute, ms, heaviest part, slowest pass]. Two readings of one
      // seed and the same keys do the same work at the same game minute, so a step slow in both is the world's
      // work and a step slow in one only is a pause (test/builder/a1_probe_same_minutes.mjs compares two outputs)
      slowAll: trace ? (trace.slowest || []).map((q) => [q.gameMinute, q.ms, q.heaviest, q.slowestPass || '']) : null,
      budgets,
      frame: perf ? perf.frame : null,
      faults,
      pageErrors: g.errors.slice(0, 5),
    }),
  );
} finally {
  await g.close();
}

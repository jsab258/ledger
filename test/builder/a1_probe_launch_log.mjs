// A1 builder's probe (9.13.3 the door's launch and perf(); TP-01; B-038): a launch starts the tick log afresh.
//   node test/builder/a1_probe_launch_log.mjs DIST LOGFILE [seed] [steps]
// The page steps on the machine's clock from the moment it opens until the door's launch puts it on the
// stepped clock, and how many steps that is differs from one opening to the next. This reads what the tick
// log holds straight after the launch (wanted: nothing), ticks a few steps (wanted: as many tick times as
// steps), launches again from the same seed and reads again (wanted: nothing, and perf() counting no tick).
// Not a driver and not an oracle: it acts only through the door and reads the tick log's counts.
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, stepsArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990), steps = Number(stepsArg || 30);
const g = await openGame(dist, { seed, log });
try {
  const held = () => g.page.evaluate(() => ({ tickTimes: window.LEDGER.G.perfLog.tickMs.length, ticks: window.LEDGER.G.perfLog.ticks, slowSteps: window.LEDGER.spikes().slowSteps }));
  const afterLaunch = await held();
  await g.door.tick({ steps });
  const afterSteps = await held();
  const again = await g.door.launch({ seed, clock: 'stepped' });
  const afterSecondLaunch = await held();
  const perf = await g.door.perf();
  const ok = afterLaunch.tickTimes === 0 && afterLaunch.ticks === 0 && afterSteps.tickTimes === steps && afterSteps.ticks === steps && again.ok === true && afterSecondLaunch.tickTimes === 0 && afterSecondLaunch.ticks === 0 && afterSecondLaunch.slowSteps === 0 && perf.ticks === 0;
  console.log(JSON.stringify({ dist: dist.split('/').pop(), seed, steps, afterLaunch, afterSteps, afterSecondLaunch, perfTicks: perf.ticks, launchStartsTheLogAfresh: ok, pageErrors: g.errors.slice(0, 3) }));
} finally {
  await g.close();
}

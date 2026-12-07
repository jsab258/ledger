// A1 builder's probe (8.11.1, TP-06.2): the town step's cost in play, read on every tick.
// A new game started by keys through the door, then single steps with the monitors' reading after each:
// the logic step's time and the town step's time (the real town's call each step, and its hourly work).
// Optionally the wait key is held for the whole stretch. Not a driver and not an oracle.
//   node test/builder/a1_probe_town.mjs DIST LOGFILE [seed] [ticks] [wait]
import { openGame, tickAndWatch, percentile } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, nArg, waitArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990), n = Number(nArg || 14400), wait = waitArg === 'wait';
const g = await openGame(dist, { seed, log });
try {
  const where = () => g.page.evaluate(() => ({ phase: window.LEDGER.G.story.phase, control: window.LEDGER.door.control(), t: window.LEDGER.G.t, town: window.LEDGER.game.town ? window.LEDGER.game.town.open() : null }));
  let w = await where();
  for (let i = 0; i < 40 && !(w.phase === 'play' && w.control.movesFrank); i++) {
    await g.door.press({ device: 'keyboard', control: i % 5 === 4 ? 'Space' : 'Enter', action: 'tap' });
    await g.door.tick({ steps: 240 });
    w = await where();
  }
  const start = w;
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  const tick = [], town = [], worst = [];
  let hours0 = await g.page.evaluate(() => (window.LEDGER.game.town && window.LEDGER.game.town.hoursRun ? window.LEDGER.game.town.hoursRun() : null));
  await tickAndWatch(g.page, g.door, n, 1, (s, done) => {
    if (Array.isArray(s.tickMs)) tick.push(...s.tickMs);
    if (typeof s.townMs === 'number') {
      town.push(s.townMs);
      if (s.townMs >= 0.5) worst.push([done, +s.townMs.toFixed(2)]);
    }
  });
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
  const end = await where();
  const hours1 = await g.page.evaluate(() => (window.LEDGER.game.town && window.LEDGER.game.town.hoursRun ? window.LEDGER.game.town.hoursRun() : null));
  const faults = await g.page.evaluate(() => window.LEDGER.game.faults.slice(0, 5));
  const nonZero = town.filter((x) => x > 0).length;
  console.log(JSON.stringify({
    dist: dist.split('/').pop(), seed, wait, ticks: n, play: start.phase === 'play' && start.control.movesFrank, townOpen: [start.town, end.town],
    gameMinutes: [+start.t.toFixed(2), +end.t.toFixed(2)], townHoursRun: [hours0, hours1],
    logic: { p50: percentile(tick, 0.5), p99: percentile(tick, 0.99), p999: percentile(tick, 0.999), worst: Math.max(...tick) },
    town: { read: town.length, nonZero, p50: percentile(town, 0.5), p99: percentile(town, 0.99), p999: percentile(town, 0.999), worst: Math.max(...town), over2ms: town.filter((x) => x > 2).length, halfMsOrMore: worst.slice(0, 30) },
    faults, pageErrors: g.errors.slice(0, 5),
  }));
} finally { await g.close(); }

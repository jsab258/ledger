// A1 builder's probe (8.11.1, O2's shape): single-step door calls a second, each with a monitor reading.
//   node test/builder/a1_probe_rate.mjs DIST LOGFILE [ticks] [warm-up ticks]
// Probe: how fast do single-step door calls go, each with a monitor snapshot (O2's shape)?
import { openGame, tickAndWatch, percentile } from '../oracles/A1/lib.mjs';
const [dist, log, nArg, warmArg] = process.argv.slice(2);
const n = Number(nArg || 300), warm = Number(warmArg || 60);
const g = await openGame(dist, { seed: 1990, log });
try {
  await tickAndWatch(g.page, g.door, warm, 1, () => {});
  const tick = [], town = [];
  const t0 = Date.now();
  await tickAndWatch(g.page, g.door, n, 1, (s) => { if (Array.isArray(s.tickMs)) tick.push(...s.tickMs); if (typeof s.townMs === 'number') town.push(s.townMs); });
  const ms = Date.now() - t0;
  const perf = await g.door.perf();
  const info = await g.page.evaluate(() => ({ frames: window.__ledgerReads.screen().frame, w: innerWidth, h: innerHeight, canvas: [document.getElementById('c').width, document.getElementById('c').height] }));
  console.log(JSON.stringify({ dist: dist.split('/').pop(), ticks: n, ms, ticksPerSecond: +(n / (ms / 1000)).toFixed(1), msPerTick: +(ms / n).toFixed(1), logicP999: percentile(tick, 0.999), logicWorst: Math.max(...tick), townMax: Math.max(...town), perf, info }));
} finally { await g.close(); }

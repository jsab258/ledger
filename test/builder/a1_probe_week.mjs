// A1 builder's probe (L5, O3's shape): one launch, N game hours, a reading each hour and the whole state at
// the end, written to a file; compare two files with a1_probe_compare.mjs. Not a driver and not an oracle.
//   node test/builder/a1_probe_week.mjs DIST LOGFILE seed hours OUT.json [steps to run before a second launch]
// Probe: one launch from a seed, N game hours, the monitors' reading every game hour and the whole state at
// the end, written to a file. With pre > 0 the world is first run on for that many steps and launched again
// from the same seed: a launch must make the world afresh whatever ran before it.
import { writeFileSync } from 'node:fs';
import { openGame, tickAndWatch, worldRecord } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, hoursArg, outFile, preArg] = process.argv.slice(2);
const seed = Number(seedArg), hours = Number(hoursArg), pre = Number(preArg || 0);
const g = await openGame(dist, { seed, log });
const dump = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'stats', 'x', 'paused', 'fast', 'played']) out.g[k] = G[k];
  const c = window.__ledgerClock; out.clock = { tick: c.clock.tick, seed: c.seed };
  try { const sv = JSON.parse(window.LEDGER.saveText()); delete sv.at; out.save = { clock: sv.clock, traffic: sv.traffic, minds: sv.minds }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out);
});
try {
  const t0 = Date.now();
  if (pre > 0) {
    await g.door.tick({ steps: pre });
    const again = await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 });
    if (!again || again.ok !== true) throw new Error('second launch failed ' + JSON.stringify(again));
  }
  const readings = [];
  let faults = 0;
  await tickAndWatch(g.page, g.door, hours * 7200, 7200, (s) => { if (Array.isArray(s.faults) && s.faults.length) faults = s.faults.length; readings.push(worldRecord(s)); });
  const save = await g.door.save({ name: 'a1-week' });
  const state = JSON.parse(await dump());
  writeFileSync(outFile, JSON.stringify({ readings, saveBytes: save && save.bytes, state }));
  console.log(JSON.stringify({ seed, hours, pre, ms: Date.now() - t0, readings: readings.length, saveBytes: save && save.bytes, faults, tick: state.clock.tick, errors: g.errors.length }));
} finally { await g.close(); }

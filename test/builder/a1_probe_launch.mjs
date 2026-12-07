// A1 builder's probe (L5): the whole state at a launch and after short stretches, fresh or launched again
// after `pre` steps; compare two files with a1_probe_compare_stages.mjs.
//   node test/builder/a1_probe_launch.mjs DIST LOGFILE seed OUT.json [pre] [stages, comma separated]
// Probe: is the world straight after a launch the same whatever ran before it? Dumps the whole state at
// the launch and after a few short stretches, for a fresh launch or one made after `pre` steps.
import { writeFileSync } from 'node:fs';
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, outFile, preArg, stagesArg] = process.argv.slice(2);
const seed = Number(seedArg), pre = Number(preArg || 0), stages = (stagesArg || '0,1,10,100,1000,5000').split(',').map(Number);
const g = await openGame(dist, { seed, log });
const dump = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of Object.keys(G)) if (!['people', 'named', 'crowd', 'keepers', 'env', 'hooks', 'settings', 'minds', 'ev'].includes(k)) out.g[k] = G[k];
  const c = window.__ledgerClock; out.clock = { tick: c.clock.tick, seed: c.seed };
  try { const sv = JSON.parse(window.LEDGER.saveText()); delete sv.at; out.save = { clock: sv.clock, traffic: sv.traffic, minds: sv.minds }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out);
});
try {
  if (pre > 0) { await g.door.tick({ steps: pre }); await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 }); }
  const out = {};
  let done = 0;
  for (const s of stages) { if (s > done) { await g.door.tick({ steps: s - done }); done = s; } out[s] = JSON.parse(await dump()); }
  writeFileSync(outFile, JSON.stringify(out));
  console.log('written', outFile, 'pre', pre);
} finally { await g.close(); }

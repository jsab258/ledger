// Builder probe: CPU profile the Doors drill to see what blocks the page's thread.
import { openGame } from '../oracles/A1/lib.mjs';
import * as doors from '../drivers/lab-walking/doors.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const g = await openGame(dist, { seed, log: `/tmp/b1-profile-${seed}.jsonl` });
const cdp = await g.page.context().newCDPSession(g.page);
await cdp.send('Profiler.enable');
await cdp.send('Profiler.setSamplingInterval', { interval: 1000 });
await doors.start(g.door, { seed });
await cdp.send('Profiler.start');
await doors.default(g.door, { seed });
const { profile } = await cdp.send('Profiler.stop');
// aggregate self time
const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
const self = new Map();
const dt = profile.timeDeltas || [];
for (let i = 0; i < profile.samples.length; i++) {
  const id = profile.samples[i];
  const n = nodes.get(id);
  const cf = n.callFrame;
  const key = `${cf.functionName || '(anon)'} @ ${(cf.url || '').split('/').pop()}:${cf.lineNumber}`;
  const d = dt[i] || 0;
  self.set(key, (self.get(key) || 0) + d);
}
const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
const total = [...self.values()].reduce((a, b) => a + b, 0);
console.log('total sampled ms', (total / 1000).toFixed(0));
for (const [k, v] of top) console.log((v / 1000).toFixed(0).padStart(7), k);
await g.close();
process.exit(0);

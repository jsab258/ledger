// A4 builder probe: run the S01 walk driver on one seed and print the cue and Frank's place along the way (the
// monitor channel is the harness's; this probe is the builder's own, never a deciding run).
import { openGame, SEEDS } from '../oracles/A1/lib.mjs';
import { pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const REPO = join(here, '..', '..');
const dist = process.argv[2];
const seed = Number(process.argv[3] || SEEDS[0]);
const g = await openGame(dist, { seed, log: '/tmp/a4probe-' + seed + '.jsonl' });
const snap = () => g.page.evaluate(() => window.__mon.snapshot());
let ticks = 0;
const door = {};
for (const c of ['launch', 'press', 'tick', 'save', 'restore', 'screen', 'mix', 'perf', 'places', 'road', 'control']) door[c] = (a) => g.door[c](a);
const inner = door.tick;
door.tick = async (a) => {
  const r = await inner(a);
  ticks += a.steps || 0;
  if (ticks % 100 < (a.steps || 0)) {
    const s = await snap();
    const cu = await g.door.road();
    console.log(ticks, JSON.stringify({ frank: s.frank, on: cu.on, nearest: cu.nearest, br: (cu.branches || []).slice(0, 3), dr: cu.doorways }));
  }
  return r;
};
const { default: walk } = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'S01', 'walk.mjs')).href);
try {
  const out = await walk(Object.freeze(door), { seed });
  console.log('DRIVER RETURNED', JSON.stringify(out));
} catch (e) {
  console.log('DRIVER ERROR', String(e && e.message || e));
}
const s = await snap();
console.log('END', JSON.stringify({ ticks, frank: s.frank, errors: g.errors }));
await g.close();

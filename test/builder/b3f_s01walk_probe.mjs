// B3f builder probe (B-231): the S01 walk driver (test/drivers/S01/walk.mjs) as it plays at the walking lens, with
// where Frank is and what the door shows of the Quay Street plate every 50 steps, so its turn into Quay Street can be
// read. The probe reads positions for the record only; the driver never sees them.
//   node test/builder/b3f_s01walk_probe.mjs DIST SEED OUTDIR
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { openGame, REPO } from '../oracles/A1/lib.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const out = process.argv[4] || '.';
const g = await openGame(dist, { seed, log: `${out}/s01walk-${seed}.jsonl` });
const walk = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'S01', 'walk.mjs')).href);
const base = {};
for (const k of Object.keys(g.door)) if (typeof g.door[k] === 'function' && k !== 'logFrame') base[k] = (x) => g.door[k](x);
let n = 0, total = 0;
base.tick = async (x = {}) => {
  const r = await g.door.tick(x);
  n += x.steps || 1;
  total += x.steps || 1;
  if (n >= 50) {
    n = 0;
    const t = await g.page.evaluate(() => { const t = window.LEDGER.G.tom; return { x: +t.x.toFixed(1), y: +t.z.toFixed(1), ang: +t.ang.toFixed(2), space: t.space }; });
    const pl = await g.door.places();
    const q = ((pl && pl.places) || []).filter((p) => /quay street|mickey/i.test(p.text || '')).map((p) => `${p.text}:${p.band}@${p.at.x},${p.at.y}`);
    const rd = await g.door.road();
    console.log(total, JSON.stringify(t), q.join(' | '), 'br', JSON.stringify((rd.branches || []).map((b) => b.screenAngleDeg)), 'edges', (rd.edges || []).length);
  }
  return r;
};
try {
  const res = await walk.default(Object.freeze(base), { seed });
  console.log('END', JSON.stringify(res), 'steps', total);
} catch (e) {
  console.log('FAIL', String(e && e.message || e).slice(0, 300), 'steps', total);
} finally {
  await g.close();
}

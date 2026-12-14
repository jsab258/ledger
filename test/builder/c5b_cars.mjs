// C5b builder's probe (not an oracle): close pictures of the parked cars, with the game's car list and the scene's
// cars as C5b-O3 reads them. Pictures go to OUT, a folder outside the repository; nothing is committed.
//   node test/builder/c5b_cars.mjs DIST OUT [seed]
import { join, resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openInPlay, standAt, REPO, settle, grab, lookSet, sceneCars, onCarriageway } from '../oracles/C5b/c5blib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c5b_cars.mjs DIST OUT [seed]   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), seed = +(process.argv[4] || 1990);
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const g = await openInPlay(dist, seed, 'c5b-cars');
const errs = [];
g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 900)); });
g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e && e.message).slice(0, 600)));
try {
  const cars = await lookSet(g.page, { cars: true });
  console.log('car list', JSON.stringify(cars && cars.cars ? cars.cars : null));
  const sc = await sceneCars(g.page);
  console.log('scene cars', sc ? JSON.stringify({ marked: sc.marked.map((c) => [c.id, c.triangles, c.box && c.box.min.map((v) => +v.toFixed(2)), c.box && c.box.max.map((v) => +v.toFixed(2))]), looseInRoad: sc.loose.filter((o) => onCarriageway(o.centre) && o.low < 1.0) }) : 'no LEDGER.scene or LEDGER.THREE');
  // a car's centre from its bounds, then four views round it: nose quarter, tail quarter, the side from the road, near
  for (const c of sc ? sc.marked : []) {
    if (!c.box) continue;
    const cx = (c.box.min[0] + c.box.max[0]) / 2, cy = (c.box.min[1] + c.box.max[1]) / 2, z0 = c.box.min[2];
    const views = { a: [5.5, -4.5, 1.5], b: [-5.5, -4.5, 1.6], c: [0.3, -6.5, 1.2], d: [-4.5, 4.5, 1.7] };
    for (const [k, v] of Object.entries(views)) {
      await standAt(g, { eye: [cx + v[0], cy + v[1], z0 + v[2]], look: [cx, cy, z0 + 0.65], fovDeg: 38 });
      await settle(g, 30);
      const p = await grab(g.page);
      writeFileSync(join(out, `${c.id}-${k}.png`), p.png);
    }
  }
  const faults = await g.page.evaluate(() => (window.FAULTS || []).slice(0, 5));
  console.log('faults', JSON.stringify(faults), 'console', JSON.stringify(errs.slice(0, 4)));
} finally { await g.close(); }

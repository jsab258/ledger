// SC6 builder's frames: the five views (landing grey, bright, rain; Mickey's front grey, bright) on one seed.
//   node test/builder/SC6/frames.mjs DIST OUT [seed] [which]
import { join, resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openInPlay, standAt, PLACES, wetSet, grab, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), seed = +(process.argv[4] || 1990), which = process.argv[5] || 'all';
mkdirSync(out, { recursive: true });
const stand = (id) => PLACES.stands.find((s) => s.id === id);
const g = await openInPlay(dist, seed, 'sc6-frames');
const VIEWS = [
  ['landing-grey', 'landing', { weather: 'drizzle', brightSpell: false, view: null, puddles: null }],
  ['landing-bright', 'landing', { weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true, view: null }],
  ['landing-rain', 'landing', { weather: 'rain', wetness: 1, puddles: 1, brightSpell: false, view: null }],
  ['mickeys_front-grey', 'mickeys_front', { weather: 'drizzle', brightSpell: false, view: null, puddles: null }],
  ['mickeys_front-bright', 'mickeys_front', { weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true, view: null }],
];
try {
  await g.door.tick({ steps: 1700 });
  await fresh(g, 1);
  for (const [name, id, opts] of VIEWS) {
    if (which !== 'all' && !which.split(',').includes(name)) continue;
    await standAt(g, stand(id));
    await wetSet(g.page, opts);
    await fresh(g, 270);
    const q = await grab(g.page);
    const png = await g.page.screenshot({ type: 'png' });
    writeFileSync(join(out, name + '.png'), png);
    const l = await g.page.evaluate(() => window.LEDGER.look());
    console.log(name, 'mean', q.lumaStd && +(+q.lumaStd).toFixed(1), 'eye', l && l.adaptation && +(+l.adaptation).toFixed(3));
  }
} finally { await g.close(); }

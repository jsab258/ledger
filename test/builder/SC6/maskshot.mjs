// SC6 slice 4 debug: save the sunlit mask and the spell picture at one stand.
//   node test/builder/SC6/maskshot.mjs DIST OUT stand [seed]
import { join, resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { openInPlay, standAt, PLACES, wetSet, grab, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), id = process.argv[4] || 'quay_street_from_quay', seed = +(process.argv[5] || 1990);
const g = await openInPlay(dist, seed, 'sc6-mask');
try {
  await standAt(g, PLACES.stands.find((s) => s.id === id));
  await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true, view: null });
  await fresh(g, 270);
  await grab(g.page); writeFileSync(join(out, id + '-spell.png'), await g.page.screenshot({ type: 'png' }));
  await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 1); await g.door.tick({ steps: 1 }); await fresh(g, 1);
  await grab(g.page, { flatOk: true }); writeFileSync(join(out, id + '-mask.png'), await g.page.screenshot({ type: 'png' }));
} finally { await g.close(); }

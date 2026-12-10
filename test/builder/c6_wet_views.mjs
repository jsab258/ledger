// C6 builder's probe (5.12.1, 5.12.3; not an oracle): the builder's own eye on the wet street. It reaches play as the
// oracles do (New game, the ferry shot ended, control), and at each of A4a's outdoor stands (or the views given) sets
// the wet switch to each state in turn and writes the picture, then the wetness view (and, in a bright spell, the
// sunlit view). It prints the wet read's
// counts (materials by kind, outdoor, sheltered boxes) and any console error (a shader that failed to compile shows
// here). Pictures go to OUT, a folder outside the repository; nothing is committed.
//   node test/builder/c6_wet_views.mjs DIST OUT ['[{"id":"x","eye":[..],"look":[..]}]'] ['[{"id":"rain","weather":"rain","wetness":1,"puddles":1}]']
import { join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { openInPlay, standAt, shot, REPO, OUTDOOR_STANDS } from '../oracles/C5/c5lib.mjs';
import { wetSet, wetRead, fresh } from '../oracles/C6/c6lib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c6_wet_views.mjs DIST OUT [views as JSON] [states as JSON]   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]);
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const views = JSON.parse(process.argv[4] || 'null') || OUTDOOR_STANDS;
const states = JSON.parse(process.argv[5] || 'null') || [
  { id: 'grey', weather: 'dry_overcast', wetness: 0.4, puddles: 0 },
  { id: 'rain', weather: 'rain', wetness: 1, puddles: 1 },
  { id: 'after-rain', weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: false },
  { id: 'spell', weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true },
];
const g = await openInPlay(dist, 1990, 'c6-wet');
try {
  const errs = [];
  g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 900)); });
  g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 600)));
  for (const v of views) {
    await standAt(g, v);
    for (const s of states) {
      const { id, ...set } = s;
      await wetSet(g.page, { ...set, view: null });
      await fresh(g, set.brightSpell != null ? 270 : 30);
      console.log(v.id, id, JSON.stringify(await shot(g.page, join(out, `${v.id}-${id}.png`))));
      await wetSet(g.page, { view: 'wetness' });
      await fresh(g, 2);
      await g.page.screenshot({ path: join(out, `${v.id}-${id}-wetness.png`) });
      if (set.brightSpell) {
        await wetSet(g.page, { view: 'sunlit' });
        await fresh(g, 2);
        await g.page.screenshot({ path: join(out, `${v.id}-${id}-sunlit.png`) });
      }
      await wetSet(g.page, { view: null });
    }
  }
  const w = await wetRead(g.page), kinds = {};
  for (const m of w.materials) kinds[m.kind + (m.outdoor ? '' : ' (not outdoor)')] = (kinds[m.kind + (m.outdoor ? '' : ' (not outdoor)')] || 0) + 1;
  console.log('wet', JSON.stringify({ weather: w.weather, wetness: w.wetness, puddles: w.puddles, rainLevel: w.rainLevel, brightSpell: w.brightSpell, coat: w.coat, materials: w.materials.length, kinds, sheltered: w.sheltered }));
  const faults = await g.page.evaluate(() => (window.FAULTS || []).length);
  console.log('faults', faults, 'console', JSON.stringify(errs.slice(0, 4)));
} finally { await g.close(); }

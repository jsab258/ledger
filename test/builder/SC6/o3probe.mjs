// Exact O3 sequence probe for two stands, one seed: grey picture then bright spell, shade ratio printed.
//   node test/builder/SC6/o3probe.mjs DIST [seed]
import { resolve } from 'node:path';
import { openInPlay, standAt, PLACES, wetRead, wetSet, grab, pick, luma, mean, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), seed = +(process.argv[3] || 1990);
const GRID = []; for (let j = 0; j < 90; j++) for (let i = 0; i < 160; i++) GRID.push({ x: (i + 0.5) / 160, y: (j + 0.5) / 90 });
const g = await openInPlay(dist, seed, 'sc6-o3probe');
try {
  for (const id of ['quay_street_from_quay', 'mickeys_front']) {
    await standAt(g, PLACES.stands.find((s) => s.id === id));
    await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, brightSpell: false, view: null });
    await fresh(g, 270);
    await grab(g.page); const grey = (await pick(g.page, GRID)).map(luma);
    await wetSet(g.page, { brightSpell: true });
    await g.door.tick({ steps: 270 });
    await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 1);
    await grab(g.page, { flatOk: true }); const mask = (await pick(g.page, GRID)).map((c) => c[0]);
    await wetSet(g.page, { view: null }); await fresh(g, 1);
    await grab(g.page); const spell = (await pick(g.page, GRID)).map(luma);
    const shade = mask.map((v, i) => (v < 128 ? i : -1)).filter((i) => i >= 0);
    const gm = mean(shade.map((i) => grey[i])), sm = mean(shade.map((i) => spell[i]));
    console.log(id, 'shade', (shade.length / GRID.length).toFixed(3), 'grey', gm.toFixed(4), 'spell', sm.toFixed(4), 'ratio', (sm / gm).toFixed(3));
  }
} finally { await g.close(); }

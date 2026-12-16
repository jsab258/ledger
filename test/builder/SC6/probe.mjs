// SC6 slice 3 probe: eye state, exposure and O3 shade ratio at two stands in the grey day and the bright spell.
//   node test/builder/SC6/probe.mjs DIST [seed]
import { resolve } from 'node:path';
import { openInPlay, standAt, PLACES, wetSet, grab, pick, luma, mean, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), seed = +(process.argv[4] || 1990), STANDS = (process.argv[3] || 'landing,quay_street_from_quay,mickeys_front').split(',');
const GRID = []; for (let j = 0; j < 90; j++) for (let i = 0; i < 160; i++) GRID.push({ x: (i + 0.5) / 160, y: (j + 0.5) / 90 });
const g = await openInPlay(dist, seed, 'sc6-probe');
const look = () => g.page.evaluate(() => { const l = window.LEDGER.look(); return { adapt: +(+l.adaptation).toFixed(3), target: +(+l.adaptationTarget).toFixed(3), scene: +(+(l.measuredSceneLuminance || 0)).toFixed(4), exp: +(+l.exposure).toFixed(3), lift: +(+l.dayLift).toFixed(3), pin: +(+l.pin).toFixed(3), spell: !!l.spell }; });
try {
  for (const id of STANDS) {
    await standAt(g, PLACES.stands.find((s) => s.id === id));
    await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, brightSpell: false, view: null });
    await fresh(g, 270);
    const lg = await look();
    await grab(g.page); const grey = (await pick(g.page, GRID)).map(luma);
    await wetSet(g.page, { brightSpell: true });
    await g.door.tick({ steps: 270 });
    const ls = await look();
    await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 1); await g.door.tick({ steps: 1 }); await fresh(g, 1);
    await grab(g.page, { flatOk: true }); const mask = (await pick(g.page, GRID)).map((c) => c[0]);
    await wetSet(g.page, { view: null }); await fresh(g, 1); await g.door.tick({ steps: 1 }); await fresh(g, 1);
    await grab(g.page); const spell = (await pick(g.page, GRID)).map(luma);
    const shade = mask.map((v, i) => (v < 128 ? i : -1)).filter((i) => i >= 0);
    const gm = mean(shade.map((i) => grey[i])), sm = mean(shade.map((i) => spell[i]));
    console.log(id, 'grey', JSON.stringify(lg), 'mean', mean(grey).toFixed(3));
    console.log(id, 'spell', JSON.stringify(ls), 'mean', mean(spell).toFixed(3), 'shade', (shade.length / GRID.length).toFixed(3), 'maskMean', mean(mask).toFixed(1), 'shadeGrey', gm.toFixed(4), 'shadeSpell', sm.toFixed(4), 'ratio', (sm / gm).toFixed(3));
  }
} finally { await g.close(); }

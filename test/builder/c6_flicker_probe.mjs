// C6 builder's probe (not an oracle): does the picture's mean hold still from one step to the next at the game's own
// camera? C5-O1 compares three pictures one step apart and failed on seed 20261207 at its "walk 40" on a C6 build
// (0.342, 0.245, 0.269). This walks to the same moment (the four outdoor stands, the game's camera back, 40 steps) and
// prints the mean of twelve pictures one step apart, as the game is, then with the look switch set to no rain, then
// to a dry street with no puddles, so what moves the mean shows by what stills it.
//   node test/builder/c6_flicker_probe.mjs DIST [seed]
import { resolve } from 'node:path';
import { openInPlay, standAt, shot, OUTDOOR_STANDS } from '../oracles/C5/c5lib.mjs';
import { wetSet, wetRead } from '../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), seed = Number(process.argv[3] || 20261207);
const g = await openInPlay(dist, seed, 'c6-flicker');
try {
  for (const s of OUTDOOR_STANDS) { await standAt(g, s); await g.door.tick({ steps: 3 }); }
  await g.page.evaluate(() => window.__ledgerReads.view(null));
  await g.door.tick({ steps: 40 });
  const run = async (label) => {
    const means = [];
    for (let i = 0; i < 12; i++) { await g.door.tick({ steps: 1 }); means.push(+(await shot(g.page)).mean.toFixed(4)); }
    const w = await wetRead(g.page);
    console.log(label, JSON.stringify(means), 'spread', +(Math.max(...means) - Math.min(...means)).toFixed(4), JSON.stringify({ weather: w.weather, wetness: w.wetness, puddles: w.puddles, streaks: w.streaks }));
  };
  await run('as the game is');
  await wetSet(g.page, { weather: 'dry_overcast' }); await g.door.tick({ steps: 90 });
  await run('no rain');
  await wetSet(g.page, { wetness: 0, puddles: 0 }); await g.door.tick({ steps: 10 });
  await run('dry street');
} finally { await g.close(); }

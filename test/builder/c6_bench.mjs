// C6 builder's probe (not an oracle): what a drawn frame costs on this machine, by the game's own benchmark
// (LEDGER.benchmark), at the game's camera in play, as the game is and with the wet switch set to rain and to a
// bright spell. For comparing two builds on one machine; the test browser draws in software.
//   node test/builder/c6_bench.mjs DIST [seed]
import { resolve } from 'node:path';
import { openInPlay } from '../oracles/C5/c5lib.mjs';
const dist = resolve(process.argv[2]), seed = Number(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'c6-bench');
try {
  await g.door.tick({ steps: 30 });
  const bench = () => g.page.evaluate(() => { const b = window.LEDGER.benchmark(12); return { ms: +b.ms.toFixed(1), calls: b.calls, tris: b.tris, w: b.w, h: b.h }; });
  console.log('as the game is', JSON.stringify(await bench()));
  if (await g.page.evaluate(() => typeof window.LEDGER.wet === 'function')) {
    await g.page.evaluate(() => window.LEDGER.wet({ weather: 'rain', wetness: 1, puddles: 1 })); await g.door.tick({ steps: 90 });
    console.log('rain', JSON.stringify(await bench()));
    await g.page.evaluate(() => window.LEDGER.wet({ weather: 'dry_overcast', brightSpell: true })); await g.door.tick({ steps: 30 });
    console.log('bright spell', JSON.stringify(await bench()));
  }
} finally { await g.close(); }

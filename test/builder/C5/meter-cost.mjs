// C5 builder's probe (not an oracle): what the eye-adaptation meter costs against the logic step, from the game's own
// trace (window.LEDGER.spikes().afterStep 'look meter', and the tick log), over 1,200 steps of play from New game.
// Run: node test/builder/C5/meter-cost.mjs DIST [SEED]
import { distOf, openInPlay } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), seed = Number(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'meter-cost');
let out;
try {
  const t0 = Date.now();
  for (let i = 0; i < 1200; i++) await g.door.tick({ steps: 1 });
  const wall = Date.now() - t0;
  out = await g.page.evaluate(() => {
    const s = window.LEDGER.spikes();
    return { afterStep: s.afterStep, ticks: s.ticks };
  });
  out.wallMsFor1200 = wall;
} finally { await g.close(); }
console.log(JSON.stringify(out, null, 1).slice(0, 3000));

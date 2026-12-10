// C5 builder's probe (not an oracle): the picture's mean display luminance, near-black share and spread at A4a's five
// fixed stands and the game's own camera, seed 1990, by day, with the look's read beside each. Used to set the
// browser unit's day key against the start's approved day picture. Run: node test/builder/C5/means.mjs DIST
import { distOf, openInPlay, standAt, PLACES, shot, lookRead } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv);
const g = await openInPlay(dist, 1990, 'means');
const out = [];
try {
  for (const s of PLACES.stands) {
    await standAt(g, s);
    await g.door.tick({ steps: 1 });
    const p = await shot(g.page), st = await lookRead(g.page);
    out.push({ where: s.id, mean: p.mean, nearBlack: p.nearBlack, spread: p.lumaStd, adaptation: st && st.adaptation, exposure: st && st.exposure });
  }
  await g.page.evaluate(() => window.__ledgerReads.view(null));
  await g.door.tick({ steps: 1 });
  const p = await shot(g.page), st = await lookRead(g.page);
  out.push({ where: 'game camera', mean: p.mean, nearBlack: p.nearBlack, spread: p.lumaStd, adaptation: st && st.adaptation, exposure: st && st.exposure });
} finally { await g.close(); }
console.log(JSON.stringify(out));

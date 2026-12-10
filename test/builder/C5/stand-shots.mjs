// C5 builder's probe (not an oracle): pictures of the game at A4a's outdoor stands by day, for the builder's own
// look at a change (the bevel, the baker's recipes). Run: node test/builder/C5/stand-shots.mjs DIST OUT_DIR [SEED] [IDS]
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, openInPlay, standAt, OUTDOOR_STANDS, shot } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), outDir = process.argv[3], seed = Number(process.argv[4] || 1990);
const ids = process.argv[5] ? new Set(process.argv[5].split(',')) : null;
mkdirSync(outDir, { recursive: true });
const g = await openInPlay(dist, seed, 'stand-shots');
const res = [];
try {
  for (const s of OUTDOOR_STANDS) {
    if (ids && !ids.has(s.id)) continue;
    await standAt(g, s);
    res.push({ id: s.id, ...(await shot(g.page, join(outDir, `${s.id}.png`))) });
  }
} finally { await g.close(); }
console.log(JSON.stringify(res));

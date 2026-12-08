// A4a-O4 No black frame.
// Source: STAGE-1-PROMPT heading 5 A4a Finish "no black frame"; BUILD-METHOD 4.1 row A4a ("no black frame"; two
// seeds); harness/keyframe-rubric.json (thresholds black_level 24, near_black_max 0.9; count.rule on the stepped clock).
// Expected, each seed, in play, on the stepped clock: the page's picture as composited (a4alib picture(), measured as
// harness/keyframes.mjs measures a keyframe, with its blank-composite retry) has a near-black share at or under
// near_black_max
//   - at every fixed stand of s01-places.json (the harness's fixed camera; a game that has not attached its renderer
//     cannot be placed and fails), and
//   - over a walk at the game's own camera: 600 ticks in batches of 40, a picture after each batch, KeyW held for the
//     second half (the camera moving with Frank).
// Planted faults (to be seen at calibration): one stand inside a black box; the picture cleared to black.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, PLACES, REPO, openInPlay, standAt, picture } from './a4alib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A4a Finish (no black frame); BUILD-METHOD 4.1 row A4a; harness/keyframe-rubric.json';
const RUBRIC = JSON.parse(readFileSync(join(REPO, 'harness', 'keyframe-rubric.json'), 'utf8'));
const MAX = RUBRIC.thresholds.near_black_max;
await guarded('A4a-O4 no black frame', SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o4');
    const reads = [];
    try {
      const look = async (where) => {
        const p = await picture(g.page, RUBRIC);
        reads.push({ where, ...p });
        if (p.nearBlack > MAX) misses.push(`${seed} ${where}: near black ${p.nearBlack}, over ${MAX}`);
      };
      for (const st of PLACES.stands) { await standAt(g, st); await look(`stand ${st.id}`); }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      for (let i = 0; i < 15; i++) {
        if (i === 7) await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
        await g.door.tick({ steps: 40 });
        await look(`walk ${(i + 1) * 40}`);
      }
      await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
      measured[seed] = { pictures: reads.length, worst: Math.max(...reads.map((r) => r.nearBlack)), stands: reads.slice(0, PLACES.stands.length).map((r) => r.nearBlack), blankShots: reads.reduce((a, r) => a + r.blankShots, 0) };
    } finally { await g.close(); }
  }
  report('A4a-O4 no black frame', SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});

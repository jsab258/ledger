// A4a-O1 Every place S01 names is drawn on its map.json plot.
// Source: STAGE-1-PROMPT heading 5 A4a Finish "every place S01 names is drawn on its map.json plot"; BUILD-METHOD 4.1
// row A4a (Quay Street, the ferry landing and quay, Mickey's office and yard, from the building kits on map.json's
// plots and road plan; two seeds); SPINE-CARDS S01; blueprint 4.1.1, 4.2.1 (map frame FIT-G1), D19.
// Expected, each seed, in play (a4alib openInPlay): for every place in s01-places.json, harness drawn() over its
// outline reaches min_share with meshes centred on the plot (centre_grow), no wider than max_span and, for a
// building, topping min_top, read
// from the scene the game hands its attached renderer. A game that never attaches its renderer fails.
// Planted faults (to be seen at calibration): a plot moved 20 m; a building drawn one storey low; one town plane only.
import { distOf, SEEDS, guarded, report, PLACES, openInPlay } from './a4alib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A4a Finish (every place S01 names drawn on its map.json plot); BUILD-METHOD 4.1 row A4a; SPINE-CARDS S01; 4.1.1 4.2.1 D19';
await guarded('A4a-O1 places on their plots', SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], perSeed = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o1');
    try {
      const got = [];
      for (const p of PLACES.places) {
        const r = await g.page.evaluate((s) => window.__ledgerReads.drawn(s), { outline: p.outline, minTop: p.min_top == null ? undefined : p.min_top, maxSpan: p.max_span, centreGrow: p.centre_grow });
        got.push({ id: p.id, share: r.share, ok: r.ok });
        if (!r.ok || r.share < p.min_share) misses.push(`${seed} ${p.label} (${p.id}): ${r.ok ? `covered ${r.share} of ${r.cells} cells, under ${p.min_share}` : r.error}`);
      }
      perSeed[seed] = got;
      if (g.errors.length) misses.push(`${seed} page errors: ${g.errors.slice(0, 3).join(' | ')}`);
    } finally { await g.close(); }
  }
  report('A4a-O1 places on their plots', SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured: perSeed });
});

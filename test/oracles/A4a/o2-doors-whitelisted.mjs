// A4a-O2 Every door is whitelisted and tied to its building.
// Source: STAGE-1-PROMPT heading 5 A4a Finish "every door is whitelisted and tied to its building" and Reads
// harness/whitelist.json; BUILD-METHOD 4.1 row A4a ("each door tied to its building on the whitelist") and 4.5 point 5
// (whitelist door_radius_m 2.5); blueprint 4.3.1, 5.3.1, INV-22 to INV-24.
// Expected, each seed, in play: harness doors() lists the doors the game draws (userData.ledgerDoor = whitelist id).
//   - every drawn door's id is on harness/whitelist.json; its centre (map frame) lies within door_radius_m of the
//     whitelist door's x, y; no id drawn twice;
//   - every whitelist door whose building is one of S01's places in s01-places.json is drawn.
// Planted faults (to be seen at calibration): a door off the whitelist; a door moved 5 m; Mickey's front door missing.
import { distOf, SEEDS, guarded, report, PLACES, WHITELIST, openInPlay } from './a4alib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A4a Finish (every door whitelisted and tied to its building); Reads harness/whitelist.json; BUILD-METHOD 4.1 row A4a, 4.5 point 5; 4.3.1 5.3.1 INV-22 INV-23 INV-24';
const R = WHITELIST.rules.door_radius_m;
const byId = new Map(WHITELIST.doors.map((d) => [d.id, d]));
const s01Plots = new Set(PLACES.places.map((p) => p.id));
const owed = WHITELIST.doors.filter((d) => s01Plots.has(d.building)).map((d) => d.id);
await guarded('A4a-O2 doors whitelisted', SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o2');
    try {
      const r = await g.page.evaluate(() => window.__ledgerReads.doors());
      if (!r.ok) { misses.push(`${seed}: ${r.error}`); continue; }
      const seen = new Map();
      for (const d of r.doors) {
        if (seen.has(d.id)) misses.push(`${seed} door ${d.id} drawn twice`);
        seen.set(d.id, d);
        const w = byId.get(d.id);
        if (!w) { misses.push(`${seed} door ${d.id} at ${d.x}, ${d.y} is not on the whitelist`); continue; }
        const off = Math.hypot(d.x - w.x, d.y - w.y);
        if (off > R) misses.push(`${seed} door ${d.id} of ${w.building} drawn ${off.toFixed(2)} m from its whitelist place, over ${R}`);
      }
      const missing = owed.filter((id) => !seen.has(id));
      if (missing.length) misses.push(`${seed} ${missing.length} of ${owed.length} whitelist doors of S01's places not drawn: ${missing.slice(0, 12).join(', ')}`);
      measured[seed] = { drawn: r.doors.length, owed: owed.length, missing: missing.length };
    } finally { await g.close(); }
  }
  report('A4a-O2 doors whitelisted', SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});

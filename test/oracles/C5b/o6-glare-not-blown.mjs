// C5b-O6 In the bright spell the sun's glare on the water and the wet ground is glare, not a blown white.
// Source: STAGE-1-PROMPT 5 C5b Finish (the five faults each named and passed: "the bright spell's sun glare on the
// water blown out"); F01 JUDGING.md (judge 1, X view1: "the sun on the left water is blown out with a white glare";
// judge 2: "sun glare bloom on the left is blown out"); data/light-weather.json bright_spell exposure_note ("its own
// exposure so glare reads as glare"), as read on 14 Dec 2026.
// Measured on the picture at 1280 by 720, below each stand's horizon row plus 2 pixels (c5blib projector; nothing of
// the sky lies there, so a near-white pixel there is a highlight on the water, the deck or the street), the interface's
// words (every visible data-door box) left out: a pixel is
// blown when every channel is at or over LEVEL; the share of such pixels below the row, and the largest 4-connected
// blob of them as a share of the frame.
// F01's frames, measured the same way on 14 Dec 2026: the landing in the bright spell 1,742 blown pixels, share 0.0022,
// largest blob 0.0002 of the frame (the glare both judges named); every other F01 frame at most 24 pixels.
// Expected, each seed, at the three stands in the bright spell after SETTLE: share at most SHARE_MAX and the largest
// blob at most BLOB_MAX.
// The judge names the fault in C5b-O2. Planted faults (calibration, README): F01's landing frame; the head (no spell).
import { distOf, SEEDS, guarded, report, openInPlay, standAt, STANDS, brightSpell, settle, grab, analyse, projector, interfaceBoxes } from './c5blib.mjs';
const NAME = 'C5b-O6 the bright spell\'s glare is not blown white';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (the bright spell\'s sun glare on the water blown out); F01 JUDGING.md; light-weather.json bright_spell exposure_note';
const LEVEL = 235, SHARE_MAX = 0.001, BLOB_MAX = 0.0005;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o6');
    const m = (measured[seed] = {});
    try {
      const b = await brightSpell(g);
      if (!b.ok) { misses.push(`${seed} bright spell: ${b.why}`); continue; }
      for (const s of STANDS) {
        await standAt(g, s);
        await settle(g);
        const pic = await grab(g.page);
        const c = await analyse(g.page, pic.png, { kind: 'clip', belowRow: projector(s).horizonRow() + 2, level: LEVEL, exclude: await interfaceBoxes(g.page) });
        m[s.id] = c;
        if (c.share > SHARE_MAX) misses.push(`${seed} ${s.id}: ${c.count} blown pixels below the horizon, share ${c.share}, over ${SHARE_MAX}`);
        if (c.blob > BLOB_MAX) misses.push(`${seed} ${s.id}: a blown patch of ${c.blob} of the frame, over ${BLOB_MAX}`);
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});

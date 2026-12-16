// C6-O3 In a bright spell the shaded street keeps 0.8 of the grey day's luminance.
// Source: STAGE-1-PROMPT 5 C6 Finish "the shaded street keeps 0.8 of the grey day's luminance"; 5.12.2 step 2 ("In a
// bright spell the outdoor clamp holds: the low sun and its glare on wet ground clip to glare, while the shaded street
// stays near the grey day's level (at least 0.8 of it, a first value, chosen 7 Dec; adaptation can fall to 0.6 when
// the view turns toward a low sun, so the claim is tested, not assumed)"); 5.3.3 (a bright spell after rain);
// light-weather.json weather.bright_spell (after rain by day; its own exposure so glare reads as glare).
// Expected, each seed, in play by day at each of A4a's four outdoor stands: after rain (wet({weather: 'dry_overcast',
// wetness: 1, brightSpell: false})), 270 steps (4.5 s, C5's settling time) and a picture: the grey day. Then
// wet({brightSpell: true}), 270 steps: read wet().brightSpell true, and wet({view: 'sunlit'}) draws the picture's sun
// mask (white where the spell's sun reaches the surface directly, black in shade; README), one step, a picture; view
// back off, one step, the bright-spell picture. The shaded pixels are those the mask draws under 128 (read on a 160 by
// 90 grid). At each stand where at least 10% of the grid is shaded, the mean display luminance of those pixels in the
// bright-spell picture is at least 0.8 of their mean in the grey-day picture; at least two stands a seed must count.
// Planted faults (calibration): adaptation unclamped toward the sun (the shade at 0.6 of grey); no sun mask drawn.
import { distOf, SEEDS, guarded, report, openInPlay, standAt, OUTDOOR_STANDS, wetRead, wetSet, OWED, grab, pick, luma, mean, fresh } from '../../oracles/C6/c6lib.mjs';
const NAME = 'C6-O3 the shaded street keeps 0.8 of the grey day in a bright spell';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish; 5.12.2 step 2 (bright spell: shaded street at least 0.8 of the grey day, tested not assumed); 5.3.3; light-weather.json bright_spell';
const KEEP = 0.8, MIN_SHADE = 0.1, SETTLE = 270;
const GRID = []; for (let j = 0; j < 90; j++) for (let i = 0; i < 160; i++) GRID.push({ x: (i + 0.5) / 160, y: (j + 0.5) / 90 });
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of [1990]) {
    const g = await openInPlay(dist, seed, 'o3');
    const rows = [];
    try {
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      for (const st of OUTDOOR_STANDS) {
        await standAt(g, st);
        await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, brightSpell: false, view: null });
        await fresh(g, SETTLE);
        await grab(g.page); const grey = (await pick(g.page, GRID)).map(luma);
        await wetSet(g.page, { brightSpell: true });
        await g.door.tick({ steps: SETTLE });
        const w = await wetRead(g.page);
        if (!w || w.brightSpell !== true) { misses.push(`${seed} ${st.id}: wet().brightSpell is ${w && w.brightSpell} after wet({brightSpell: true})`); continue; }
        await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 1);
        await grab(g.page, { flatOk: true }); const mask = (await pick(g.page, GRID)).map((c) => c[0]);
        await wetSet(g.page, { view: null }); await fresh(g, 1);
        await grab(g.page); const spell = (await pick(g.page, GRID)).map(luma);
        const shade = mask.map((v, i) => (v < 128 ? i : -1)).filter((i) => i >= 0);
        const lit = GRID.length - shade.length;
        const row = { stand: st.id, shadeShare: +(shade.length / GRID.length).toFixed(3), litShare: +(lit / GRID.length).toFixed(3) };
        if (shade.length / GRID.length >= MIN_SHADE) {
          const gm = mean(shade.map((i) => grey[i])), sm = mean(shade.map((i) => spell[i]));
          row.grey = +gm.toFixed(4); row.spell = +sm.toFixed(4); row.ratio = +(sm / gm).toFixed(3);
          if (!(sm >= KEEP * gm)) misses.push(`${seed} ${st.id}: shaded street ${sm.toFixed(4)} in the spell against ${gm.toFixed(4)} grey (${(sm / gm).toFixed(3)}, under ${KEEP})`);
        }
        if (lit === 0) row.note = 'the mask draws no sunlit pixel at this stand';
        rows.push(row);
      }
      const counted = rows.filter((r) => r.ratio != null).length;
      if (counted < 2) misses.push(`${seed}: ${counted} stands with at least ${MIN_SHADE * 100}% shade, under two`);
      if (!rows.some((r) => r.litShare > 0)) misses.push(`${seed}: the sun mask draws no sunlit pixel at any stand, so no spell's sun reaches the street`);
      measured[seed] = rows;
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, keep: KEEP });
});

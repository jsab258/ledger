// C5b-O5 The far street and the quay keep their middle distance: no flat haze.
// Source: STAGE-1-PROMPT 5 C5b Finish (the five faults each named and passed: "the far street and quay fade into flat
// haze with a thin middle distance"); F01 JUDGING.md (judge 1, Q view2: "the far end of the street and the quay fade
// into a soft, bright haze. The mid-distance is thin"; judge 2: "the far street end and horizon fade into flat grey");
// his rulings of 25 Nov 20:19 and decision 46 (no fog) and 5.12.6 (air depth capped by the data, never fog), which C7
// proves.
// The band: at Quay Street from the quay, rows from 0.07 of the frame above the stand's horizon to 0.06 below it (the
// horizon row from the stand's camera, c5blib projector: 0.422 of the height; the ground there lies beyond about 93 m,
// and what stands from about 40 m on rises into it), columns 0.53 to 0.74 (the far end of the street and the quay past
// Mickey's gable); the sky rows 0.20 to 0.12 of the frame above the horizon over the same columns. Measured on 8 by 8
// pixel block means of display luma at 1280 by 720 (grain and dither average out): spread (their std), structure (the
// mean absolute Laplacian of the block grid), haze (the sky's mean less the band's).
// F01's frames, measured the same way on 14 Dec 2026 (the faulted frames both judges named): grey day spread 0.1414,
// structure 0.0925, haze 0.1665; bright spell spread 0.1730, structure 0.1017, haze 0.2199. The current head, grey day:
// spread 0.1171, structure 0.0267, haze 0.0466 (a fog wall).
// Expected, each seed, at that stand after SETTLE, in the grey day and in the bright spell: spread and structure each
// at least GAIN times F01's in the same weather (a visible gain on the frame both judges faulted), and the band set off
// from the sky by at least HAZE_MIN either way (no wall of haze the colour of the sky).
// The judge names the fault in C5b-O2. Planted faults (calibration, README): F01's frames themselves; the head's fog.
import { distOf, SEEDS, guarded, report, openInPlay, standAt, STANDS, greyDay, brightSpell, settle, grab, analyse, projector, H } from './c5blib.mjs';
const NAME = 'C5b-O5 the far street and the quay keep their middle distance';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (far street and quay fade into flat haze with a thin middle distance); F01 JUDGING.md; decision 46 (no fog)';
const GAIN = 1.25;
const F01 = { grey: { spread: 0.1414, structure: 0.0925 }, bright: { spread: 0.1730, structure: 0.1017 } };
const HAZE_MIN = 0.08;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const s = STANDS.find((x) => x.id === 'quay_street_from_quay');
  const hq = projector(s).horizonRow() / H;
  const band = { kind: 'band', rows: [hq - 0.07, hq + 0.06], cols: [0.53, 0.74], sky: [hq - 0.20, hq - 0.12] };
  const misses = [], measured = {};
  const judge = (w, seed, b) => {
    const bar = { spread: +(GAIN * F01[w].spread).toFixed(4), structure: +(GAIN * F01[w].structure).toFixed(4) };
    for (const k of ['spread', 'structure']) if (!(b[k] >= bar[k])) misses.push(`${seed} ${w}: the far band's ${k} ${b[k]}, under ${bar[k]} (${GAIN} x F01's ${F01[w][k]})`);
    if (!(Math.abs(b.haze) >= HAZE_MIN)) misses.push(`${seed} ${w}: the far band within ${Math.abs(b.haze)} of the sky, under ${HAZE_MIN}: a wall of haze`);
  };
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o5');
    const m = (measured[seed] = {});
    try {
      const grey = await greyDay(g);
      if (!grey.ok) misses.push(`${seed} grey day: ${grey.why}`);
      await standAt(g, s);
      await settle(g);
      m.grey = await analyse(g.page, (await grab(g.page)).png, band);
      judge('grey', seed, m.grey);
      const b = await brightSpell(g);
      if (!b.ok) { misses.push(`${seed} bright spell: ${b.why}`); continue; }
      await settle(g);
      m.bright = await analyse(g.page, (await grab(g.page)).png, band);
      judge('bright', seed, m.bright);
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), band, measured });
});

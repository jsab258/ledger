// C6-O5 Nothing under the ground shows in a reflection.
// Source: STAGE-1-PROMPT 5 C6 Finish "nothing under the ground in a reflection"; 5.12.3 (the mirror: "A camera mirrored
// below the road plane"; "Oblique near-plane clipping, offset 0.01"; S line "on 50 frames, nothing at or under the
// ground shows in the reflection"); 5.12.3 Standard ("the wet street is dark and glistening, mirroring sky and
// buildings, with puddles as water").
// Expected, each seed, in play by day, full rain with full puddles (wet({weather: 'rain', wetness: 1, puddles: 1})), at
// A4a's two street stands (the landing, Quay Street from the quay), each looking down onto the road: the oracle plants a
// probe of its own, a 6 by 6 m unlit magenta slab 0.2 m thick, into window.LEDGER.scene, at the ground point (map z 0)
// seen at the foot of the picture's middle (0.5 across, 0.85 down). First as a control, laid on the ground (top 0.3 m, over a pavement or kerb
// above the ground): the picture shows it (magenta in at least 0.5% of it),
// so the colour is seen through the game's grade. Then sunk with its top 0.4 m under the ground at the same point: on 25
// frames at each stand (50 a seed), one logic step apart, no magenta in more than 0.02% of the picture. Magenta: red
// and blue each more than 100 over green. The probe is removed afterwards.
// Planted faults (calibration): the mirror camera with no clip plane (the sunk probe shows in the puddles).
import { distOf, SEEDS, guarded, report, openInPlay, standAt, OUTDOOR_STANDS, wetRead, wetSet, OWED, grab, magentaShare, plantProbe as probe, removeProbe, groundAt, fresh } from './c6lib.mjs';
const NAME = 'C6-O5 nothing under the ground in a reflection';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish; 5.12.3 (the mirror below the road plane, oblique clipping; S line 50 frames)';
const STANDS = OUTDOOR_STANDS.filter((s) => s.id === 'landing' || s.id === 'quay_street_from_quay');
const SEEN = 0.005, NONE = 0.0002, PER = 25;
// steps after each move before a picture, then a fresh drawn frame (c6lib fresh): on the stepped clock the page can show
// an older picture (calibration: with 2 steps alone the control read 0 and the first sunk frame showed the control's
// slab, 5.25% of the picture; with 6 steps alone the same on one seed of two)
const SETTLE = 6;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o5');
    const rows = [];
    try {
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      if (!(await g.page.evaluate(() => !!(window.LEDGER && window.LEDGER.scene && window.LEDGER.THREE)))) { misses.push(`${seed}: no LEDGER.scene or LEDGER.THREE to plant the probe in`); continue; }
      await wetSet(g.page, { weather: 'rain', wetness: 1, puddles: 1, view: null });
      for (const st of STANDS) {
        await standAt(g, st);
        const ground = 0, at = groundAt({ eye: st.eye, look: st.look, fovDeg: st.fovDeg || 50 }, 0.5, 0.85, ground);
        await probe(g.page, at, ground + 0.3); await fresh(g, SETTLE);
        await grab(g.page); const control = await magentaShare(g.page);
        await probe(g.page, at, ground - 0.4); await fresh(g, SETTLE);
        let worst = 0, over = 0;
        for (let f = 0; f < PER; f++) { await fresh(g, 1); await grab(g.page); const s = await magentaShare(g.page); worst = Math.max(worst, s); if (s > NONE) over++; }
        rows.push({ stand: st.id, control: +control.toFixed(4), worst: +worst.toFixed(5), framesOver: over });
        if (control < SEEN) misses.push(`${seed} ${st.id}: the probe laid on the road shows in ${(control * 100).toFixed(2)}% of the picture, under ${SEEN * 100}%, so the reading cannot see it`);
        if (over) misses.push(`${seed} ${st.id}: the probe 0.4 m under the ground shows in ${over} of ${PER} frames (worst ${(worst * 100).toFixed(3)}% of the picture)`);
      }
      await removeProbe(g.page);
      measured[seed] = rows;
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});

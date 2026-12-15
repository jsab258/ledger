// C5b-O1 Keyframes at the three stands in the grey day and the bright spell pass the rubric's machine screens.
// Source: STAGE-1-PROMPT 5 C5b Finish "the three stands (landing, quay_street_from_quay, mickeys_front, as
// test/oracles/A4a/s01-places.json gives them) in the grey day and the bright spell as keyframes" and "no placeholder";
// Proves "the look of Quay Street"; harness/keyframe-rubric.json; his pick of 14 Dec 13:39 (F01's page the target,
// matched at the game's own stands); 5.12.5 (grime and a macro row on every piece) for the machine half of "no
// placeholder".
// Expected, each seed, in play by day (look().state "day") on the stepped clock:
//   - the grey day is S01's afternoon as play is reached (a grey day's weather, no bright spell lit);
//   - one keyframe set (harness/keyframes.mjs): the landing in the grey day first (start), Quay Street from the quay
//     and Mickey's front in the grey day, then the three stands in the bright spell set by window.LEDGER.setWeather as
//     c5blib.mjs BRIGHT names it (read back: kind dry, bright true, brightUntil ahead), each SETTLE steps after the
//     camera or the weather moves, and the game's own camera at the end with control back: 7 keyframes, the count
//     kept, every machine screen passed;
//   - at each stand the bright spell's picture differs from the grey day's by a mean absolute luma of at least
//     MIN_CHANGE (the spell is drawn, not only set);
//   - look({ surfaces: true }).surfaces lists no piece without vertex grime and none without a macro row.
// Logged, not a pass line: the landing deck's regularity, stripes and gloss spread in each weather (c5blib 'deck'),
// beside F01's (README), for the judge's "deck planks" fault (C5b-O2).
// The sets are left in C5B_KEYFRAMES (default build/artifacts/keyframes/C5b) with c5b-capture.json (the build, the
// sets, the seeds), which C5b-O2 reads with the judge's record.
// Planted faults (calibration, README): no setWeather (the head); a spell that changes nothing drawn; a stand drawn
// black.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, REPO, openInPlay, standAt, STANDS, lookRead, lookSet, greyDay, brightSpell, settle, analyse, projector } from './c5blib.mjs';
const NAME = 'C5b-O1 the three stands in both weathers pass the rubric\'s machine screens';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (the three stands in the grey day and the bright spell as keyframes; no placeholder), Proves; harness/keyframe-rubric.json; 5.12.5';
const DIR = process.env.C5B_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'C5b');
const MIN_CHANGE = 0.09; // a mean absolute luma change of 9% of the range (amended at the opening, hb-20261214-1453-verify): the weather record set alone, with no spell drawn, changed the three stands by 0.0792, 0.0358 and 0.0198 on the game; F01's own spell changes them by 0.1088, 0.1188 and 0.1456
const DECK_INSET = 1.5, DECK_FAR_CUT = 4; // metres: off the landing's rails, short of the gangway end
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const { openKeyframes } = await import(join(REPO, 'harness', 'keyframes.mjs'));
  mkdirSync(DIR, { recursive: true });
  const misses = [], measured = {}, sets = [];
  let build = null;
  const land = projector(STANDS[0]);
  const deckPoly = [[4 + DECK_INSET, -7.625 - DECK_INSET, 0], [26 - DECK_INSET, -7.625 - DECK_INSET, 0], [26 - DECK_INSET, -28 + DECK_FAR_CUT, 0], [4 + DECK_INSET, -28 + DECK_FAR_CUT, 0]]
    .map((c) => land.point(c).map((v) => Math.round(v)));
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o1');
    build = g.launched.build;
    const m = (measured[seed] = { grey: {}, bright: {}, deck: {} });
    try {
      const st = await lookRead(g.page);
      if (st === null) misses.push(`${seed}: the game has no look() read`);
      else if (st.state !== 'day') misses.push(`${seed}: look().state ${st.state}, not day`);
      const grey = await greyDay(g);
      if (!grey.ok) misses.push(`${seed} grey day: ${grey.why}`);
      m.greyWeather = grey.w || null;
      const set = `C5b-${seed}`;
      sets.push(set);
      const kf = openKeyframes(g.page, g.door, { dir: DIR, set, seed });
      const pics = {};
      const take = async (kind, s, weather) => {
        await standAt(g, s);
        await settle(g);
        const fr = await kf.capture(kind, { note: `${weather === 'grey' ? 'grey day' : 'bright spell'}, fixed camera: ${s.note}` });
        const png = readFileSync(join(kf.folder, fr.file));
        m[weather][s.id] = { nearBlack: fr.pixels.nearBlack, lumaStd: fr.pixels.lumaStd };
        if (s.id === 'landing') m.deck[weather] = await analyse(g.page, png, { kind: 'deck', poly: deckPoly });
        return png;
      };
      for (let i = 0; i < STANDS.length; i++) pics[STANDS[i].id] = await take(i === 0 ? 'start' : 'checkpoint', STANDS[i], 'grey');
      const b = await brightSpell(g);
      if (!b.ok) misses.push(`${seed} bright spell: ${b.why}`);
      else {
        m.brightWeather = b.w;
        for (const s of STANDS) {
          const png = await take('checkpoint', s, 'bright');
          const st2 = await lookRead(g.page);
          if (st2 && st2.state !== 'day') misses.push(`${seed} ${s.id} bright spell: look().state ${st2.state}, not day`);
          const dif = await analyse(g.page, png, { kind: 'diff' }, pics[s.id]);
          m.bright[s.id].changeFromGrey = dif.meanAbs;
          if (!(dif.meanAbs >= MIN_CHANGE)) misses.push(`${seed} ${s.id}: the bright spell's picture differs from the grey day's by ${dif.meanAbs}, under ${MIN_CHANGE}: the spell is not drawn`);
        }
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      // amended 15 Dec 2026 by hb-20261215-0753-verify: two steps with no wait left the last stand's composite in the
      // end frame (the game's camera was back, drawn by 30 steps and 150 ms); settled as O3 settles after a stand
      await settle(g, 30);
      await kf.capture('end', { note: "the game's own camera, control back", expect: { control: { movesFrank: true } } });
      const man = kf.finish();
      if (!man.ok) misses.push(`${seed} set: ${man.problems.join('; ')}`);
      for (const f of man.machineFails) misses.push(`${seed} keyframe ${f.n} ${f.criterion}: ${f.why.join('; ').slice(0, 200)}`);
      const sf = await lookSet(g.page, { surfaces: true });
      const s5 = sf && sf.surfaces;
      if (!s5 || !Array.isArray(s5.without_grime) || !Array.isArray(s5.without_macro_row)) misses.push(`${seed}: look({ surfaces: true }) gives no surfaces list (5.12.5's script)`);
      else {
        m.surfaces = { pieces: s5.pieces, withoutGrime: s5.without_grime.length, withoutMacroRow: s5.without_macro_row.length };
        if (s5.without_grime.length) misses.push(`${seed}: ${s5.without_grime.length} pieces without vertex grime (${JSON.stringify(s5.without_grime.slice(0, 5)).slice(0, 160)})`);
        if (s5.without_macro_row.length) misses.push(`${seed}: ${s5.without_macro_row.length} pieces without a macro row (${JSON.stringify(s5.without_macro_row.slice(0, 5)).slice(0, 160)})`);
      }
    } finally { await g.close(); }
  }
  writeFileSync(join(DIR, 'c5b-capture.json'), JSON.stringify({ build, seeds: SEEDS, sets, made: new Date().toISOString(), by: 'C5b-O1', measured }, null, 1));
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), build, measured, deckPoly, keyframes: DIR });
});

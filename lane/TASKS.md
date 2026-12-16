# SC6 slice 4 tasks

1. Read the brief, lane hand-off, slice 3 report, LOOK-1 hand-off and the five frames beside F01's; write this file. DONE.
2. Measure the bright spell and its O3 shade ratio with probe.mjs; find why exposure 2.7 washes out the spell. DONE: eye sits at its 0.6 floor at landing and Mickey's front; exposure is the main lever on shade; the spell's wet-ground mirror stood at 1 against the grey day's 1.9. White sunlit-view clear tried and reverted (O3 counted 1 stand).
3. Tune the bright spell in src/ and data/: look.spell_exposure 2.15 (2.7), look.spell_sky_light_share 1.6 (1.3), spell wet-ground mirror lifted to the rain film's 1.9 in effects.js (uSkyMir). DONE; partial cure, frames still paler than F01's.
4. Retake the five frames beside F01's in test/builder/SC6/. DONE: game-*.jpg retaken on build 2e1c938bca3f.
5. Run the official C6 tests. DONE: C6-O3 PASS both seeds (1.391 / 0.888 / 0.810); O1, O2, O5, O7 stand from slices 2-3 on unchanged paths; data validator 0 failures; build 2e1c938bca3f.
6. Write build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit. DONE.

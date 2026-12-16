# SC6 slice 6 tasks

1. Read the brief, lane hand-off, slice 5 report, LOOK-1 hand-off and notes; compare the five views beside F01's and measure luma stats. DONE: pixel stats unchanged from slice 5; sunlit mask probe showed the spell's sun equals the real 15:50 afternoon sun (bearing 227.7, elevation 16.7) and the shade at Mickey's front is wet pavement mirroring sky.
2. Test bright-spell contrast levers on the data: spell sun gain (2.5, 1.8, 1.5), grade contrast 1.15 in a spell, sky gain 1.35 to 1.78, sky light share 1.72 to 2.05. DONE, all reverted: frames grew brighter, not deeper (landing-bright mean 134.7 against 130.6; Mickey's 110.1 against 102.1); C6-O3 failed at Mickey's front 0.724 to 0.729 and Quay Street 0.790 to 0.796; raising sky_light_share did not lift the shade because it is mirror/sky driven.
3. Check the grey-day ground levers: read grime.js GROUND_A/GROUND_REFL, mirror fade and materials; probe ground heights (deck y 0, hill pavement off the mirror plane by design). DONE: no safe change found in the time; the hill flags lose the street mirror by F01's own fade (0.18 to 0.5 m).
4. Restore src/render/effects.js and data/look.json to slice 5's state; build a534fcc4d8b9; frames beside F01 unchanged; run the data validator. DONE: 0 failures in 292 files.
5. Run official C6 tests on the final build, both seeds: O1, O2, O3, O5 and O7 (no render). CHECK: results in lane/REPORT.md.
6. Write build/DECISIONS.md B-190, build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit. CHECK: clean tree, committed.

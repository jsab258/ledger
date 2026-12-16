# B5 slice 1 tasks

1. [done] Read brief, B5 and B4 oracles, B4 hand-off and source; copy B4 and B5 oracles into test/oracles for local runs (not committed: outside the brief's paths).
2. [done] Read the combat blueprint rows and result figures: CS-02, CS-03, CS-04, CS-06, CS-09, CS-11, CS-13, CS-30, 1.3.8, 1.3.12, 6.11.4 and combat_sim.py (TUNE, TYPES, FRANK_STYLES, react, run_fights).
3. [done] Data: kinds, weapons, tempers, ring timing, ring_reset KeyT/PadLB (B-194), six ring drills (B-195, B-196) in data/labs.json; Fight ring page offers careful and wild opponent and lists B4's three scenes then the six ring drills (src/labs.js, src/main.js).
4. [done, first cut] Fight core ring in src/ring.js: foes, Ron ally id ron, knife man, wind and emptied, 0.4 s swing token, one held action, recovery_end and target in the record, temper, done cue; B4 path writes recovery_end and target too (src/fightcore.js).
5. [done] LEDGER reads: fighters(), labDrill(), fighterKinds(), weapons(), labBot() in src/ring.js and src/hook.js.
6. [done] Six ring drivers in test/drivers/lab-fight/ (ring-fists, ring-1v1, ring-2v1, ring-ron, ring-knife, ring-takedown) and lib.mjs updated; B4 scenes stay at indices 0 to 2.
7. [partly] Build f21aa8ad108d: B5-O7 PASS both seeds (o7-both.*); B5-O8 PASS both seeds, one pass (o8-1990.*, o8-20261207.*). B5-O1, O2, O3, O4, O5, O6, O9 and B4's suite not completed this slice: machine shared and slow (one launch 40 s, ticks up to 0.5 s); O9 showed the default play losing before the down threshold and driver rest fixes.
8. [done] Decision lines B-194 to B-196, PROGRESS line, build/HANDOFF.json (VALID), lane/REPORT.md, lane/HANDOFF.md; committed.

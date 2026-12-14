# Claude's check 2 of your done hand-off (fix round 2 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST, lane/FIXES.md, "Final merged Finish and Builds texts", B8 Finish and B8b Finish. The section says "Nothing here decides a question", and only item 5 (B8) and items 3 and 6 (B9) are marked as recommended answers. The B8 line also writes in item 2's "row the builder adds" and item 3's "empty-click row the builder adds". Item 3 has an explicit no-row alternative that drops "heard by mix()". The B8b line writes in item 3's "or is marked no cover" and item 4's thirteen cover sound rows. Both are advisor questions. Fix: mark each such clause "[item N, recommended: ...]" as the B9 line does. Also give the no-row and no-cover fallbacks, or state that an unmarked clause is not a recommendation.

2. MUST, lane/FIXES.md, B7 item 3, the 1.1.6 and 1.2.6 Standard mends. The earlier NOTE 12 asked for G12's item 10d wording only, and TASKS.md and HANDOFF say this is done. It is not. "a held mark from an earlier day counts as one" has no quoted source. Nor does "the bands are tuned in play", and "a scripted car tail is made at the rule" is circular. A test built from the Standard would check a rule the plan does not state. Fix: quote exactly where "earlier day counts as one" comes from, or cut it. Cut the other two clauses, and keep only the 10d and car-line wording the evidence quotes. Then correct the HANDOFF claim.

3. MUST, lane/FIXES.md, B8 item 6, the CS-23 Test mend. It introduces "kills 10.6%" for the revolver at 3 m aimed at the arm, and "42.4% cannot run" for 8 m aimed at the legs. Neither figure is in the item's Evidence, which gives only hit_arms, dropped_weapon, hit_torso, hit_legs, miss and dead for other rows. An unsourced number replaces numbers the file is trying to correct. Fix: quote the `dead` value for "revolver 3 m aimed arms" and the cannot-run field for "revolver 8 m aimed legs" from results.json in the Evidence. If either row does not hold the figure, leave the old text for that clause.

4. NOTE, lane/FIXES.md, Counts section. It says "The CS-12 half of B6 item 1 is new". After the fix round, B6 item 1 is the roster question and CS-12's figures are item 2. Fix: say "B6 item 2".

5. NOTE, lane/FIXES.md, merged B6/B7 Builds under the recommended option. The B7 Builds line keeps 1.2.6, while B7 item 1's recommendation removes it and moves it to C7b. Fix: add a note that the two questions interact. Alternatively, give the B7 line with and without 1.2.6.

6. NOTE, lane/FIXES.md, B5 item 1, the "2v2 with Ron patient" figures. Won 73.8%, lost 4.2% and stopped 22.8% sum to 100.8%. The other rows sum to about 100%. Fix: check the row's `stopped` field, or note that it overlaps won or lost.

7. NOTE, lane/FIXES.md, B9 item 3, the recommended wet check. "outdoor as the lab's own indoor or off-map place reads" is unclear. It also adds a new "four finite numbers" test with no source line. Fix: cite where a wet row's four numbers are defined (C6's schema), and reword the clause in plain words.

VERDICT: PARTLY: the earlier MUSTs 1 to 9 are fixed and the counts now add up, but three new MUSTs remain. A second fix round can mend them, after which the advisor can take the file in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


# J18 tasks: plans of B5 to B9 pre-read, mends proposed

## Slice 1 (done)

1. Read CODEBASE-MAP, J08a PRECHECK rows for B5 to B9, and the coverage rows. Done: 11 J08a rows still stand; coverage rows checked; no oracles exist for B5 to B9 on this tree.
2. B5 The fight ring. Done: 3 problems, quoted.
3. B6 Sight and sound. Done: 4 problems, quoted.
4. B7 The stealth yard. Done: 3 problems, quoted.
5. B8 The player's gun. Done: 7 problems, quoted.
6. B8b Armed men and cover. Done: 4 problems, quoted.
7. B8c Crews, flanks and the hunt. Done: 1 problem, quoted.
8. B9 The labs page. Done: 6 problems, quoted.
9. Write lane/FIXES.md with counts table and per-step numbered lists. Done: all quoted old strings checked present; no em dashes.
10. Commit lane/TASKS.md, lane/FIXES.md, lane/HANDOFF.md. Done: committed on lane-J18.

## Slice 2, fix round 1 (Claude's check of 14 December)

11. Read CRITIQUE.md, HANDOFF.md, FIXES.md, and pull the exact `results.json` rows for `unlit_street|walk|wet_cobbles`, `day|walk|wet_cobbles` and `day|walk|dry_flags`. Done: unlit street walk 63.6% heard / 36.3% seen, 0% out; day walk 0% out / 58.8% spotted / 41.2% heard; 10.7% out is `day|walk|dry_flags`.
12. MUST 1 and 2: correct B6 item 3's walking-straight-in figures and B7 item 2's 1.1.5 figures and evidence. Done: both quotes now match results.json and the shares add to 100%.
13. MUST 3: replace the three bot-gap carve-out mends (B5 item 3, B6 item 4, B8 item 7) with one advisor question; drop the carve-out wording from all Finish lines. Done: one question in B5 item 3, no carve-out text anywhere.
14. MUST 4: rewrite B6 items 1 and 2 as one advisor question with the two options and their costs. Done: B6 item 1 is the question; item 2 is CS-12's figures.
15. MUST 5: rewrite B8 item 1 as a question (lab stage filter, lowering stage, or `lab_stage`). Done: question with `lab_stage` recommended.
16. MUST 6: reduce B8 items 2 and 3 and B8b item 4 to Finish wording plus a question; check who reads `shotgun_shot`. Done: no invented names, recipes or levels; `revolver_shot` read by data/ui-text.json, `shotgun_shot` by nothing else.
17. MUST 7: fix B8b item 1's count at 2,000 a class in one home, the same as B8 item 5. Done: COVER-PENETRATION section 6 Standard carries the count; the Finish names the test.
18. MUST 8: quote the sawn-off hit share from `sawn_off 3 m aimed torso` or drop it. Done: "hit 100.0%, kills 49.5%", with hit_torso 1.0 and dead 0.495.
19. MUST 9: recount with one rule and correct the table. Done: 25 problems, 12 mends, 13 questions; mends plus questions equal problems in every row.
20. NOTE 10: correct B5 item 2's scenario count and row names. Done: 25 rows, exact keys; the 12-combination claim replaced by 24 runs from two bots and two tempers.
21. NOTE 11: give one final merged Finish line per block. Done: B8, B8b, B9 and the B6/B7 Builds and Reads in the final section.
22. NOTE 12: keep B7 item 3 to G12's item 10d wording. Done in slice 2: "never fails on a hidden distance" removed. (Corrected in slice 3: the claim that this was fully done was wrong; the mended Standards still held unsourced clauses. Fixed by tasks 29 and 30.)
23. NOTE 13: state who writes B9's notes row. Done: B9 item 6 is a question with the production session recommended.
24. NOTE 14: add the omitted sources. Done: combat_sim.py, BUILD-METHOD, the his-page skill, the C5 oracles and src/render/grime.js added, plus data/ui-text.json.
25. Check every mend's old string in its named file, the counts, the dashes and the file size. Done: all old strings once (except the coverage cell, named by line), counts add, no dashes.
26. Update lane/HANDOFF.md and commit. Done: committed on lane-J18.

## Slice 3, fix round 2 (Claude's check 2 of 14 December)

27. Read lane/CRITIQUE.md and the named sections of lane/FIXES.md and verify the quotes in the source files. Done: all 3 MUSTs and 4 NOTEs located; results.json has `dead` 0.106 for "revolver 3 m aimed arms" and `cannot_run` 0.424 for "revolver 8 m aimed legs"; G12 item 10d item (3) holds the "earlier day" rule; 5.12.1 and C6-O1/README hold the wet row's four numbers.
28. MUST 1: mark every question-dependent clause in the merged B8 and B8b Finish lines as [item N, recommended: ...], give the no-row and no-cover fallbacks, and state that an unmarked clause is a mend only. Done: B8 items 1, 2, 3 and 5 and B8b items 3 and 4 marked; no-row, no-cover and item 4 sound alternatives given; opening sentence states an unmarked clause is a mend only.
29. MUST 2: fix B7 item 3's 1.1.6 and 1.2.6 Standard mends to quoted G12 wording only, add G12 item (3) to Evidence, cut "bands are tuned in play" and "scripted car tail is made at the rule". Done: both Standard mends quote G12 item 10d (2), item (3) and the car line; all three unsourced clauses cut; evidence quotes checked against BLUEPRINT-12.
30. MUST 2: correct the false HANDOFF claim about NOTE 12 and TASKS item 22. Done: TASKS item 22 corrected; new HANDOFF states the correction and what was fixed.
31. MUST 3: add results.json's `dead` 0.106 for "revolver 3 m aimed arms" and `cannot_run` 0.424 for "revolver 8 m aimed legs" to B8 item 6's Evidence. Done: both fields quoted in the Evidence with their values, read from results.json.
32. NOTE 4: change "B6 item 1" to "B6 item 2" in Counts. Done: string updated; counts still add to 25 problems, 12 mends, 13 questions.
33. NOTE 5: add the B6/B7 question interaction note and the B7 Builds lines with and without 1.2.6. Done: note added; both B6 options list B7 Builds with 1.2.6 kept and moved to C7b, with the C7b Builds and Finish additions.
34. NOTE 6: note in B5 item 1 that results.json has no `stopped` field, that the print line's stopped is stepped_in plus police_arrived, and that it overlaps won or lost; adjust the mend wording. Done: Evidence cites SIM/combat_sim.py lines 1025 to 1026 and no_result 22.0 against 100.8; the three mends use stepped_in and police_arrived with the overlap note.
35. NOTE 7: cite C6's wet-row schema (5.12.1 and C6-O1/README) and reword the lab wet check in plain words. Done: Evidence and the recommended measure cite 5.12.1, C6 README's wet() schema and C6-O1's ranges; the unclear clause is replaced by plain wording.
36. Verify all old-string quotes, counts, dashes, file size, untouched paths; update HANDOFF; commit. Done: old-string quotes present once in their source files (the COVERAGE-1.csv cell named by line), counts 25/12/13 add, no em or en dash in lane/FIXES.md, file 84 KB, only lane/ changed.

# J21 tasks

1. [x] Cross-check every Builds id in C7b to C14 against COVERAGE-1.csv and data files; all resolve, no stage clash in Coverage rows (except C8b/blueprint stage, C11 routes, C14 wording, written into FIXES).
2. [x] Read the S02, S04 and F1 story cards and the blocks' Proves/Finish lines; S02 has no fare (C8 item 2), S02 whole needs C10/C11 parts (C9 item 1), S04 is morning only (C11 item 1).
3. [x] Pass over C7b, C8, C8b: read parts, data and existing code; problems listed with file and line.
4. [x] Pass over C9, C10, C11: same.
5. [x] Pass over C12, C13, C14: same.
6. [x] Check each named function, file and data row exists in the tree (map.json, paper-map.svg in blueprint, envelope_landing.json, line-situations blocked_street absent, data/tools scripts only, no .cs files, A2 O3 oracle).
7. [x] Write lane/FIXES.md with counts table and per-step numbered list (problem, evidence, exact mend, why): 9 steps, 19 problems, 9 mends, 10 questions.
8. [x] Commit lane/FIXES.md and lane/HANDOFF.md.

## Slice 2 (fix round 1 after Claude's check 1)

9. [x] Act on MUST 1 and 2: turn C9 item 1 into an advisor question (S02 whole to C11 or coat/carry parts move earlier), with no replacement Finish text and no "twenty to ten" (grep: 0 matches).
10. [x] Act on MUST 3 and 4: C8 item 1 puts R11's £2.50 to £3.50 band above fares.json, tariff under Alternative needing his yes, redraft line gone; C8 item 2 removes F1 from the recommendation and flags it unverified; C10 item 2 and C12 item 2 use "cards built so far in the stage" (grep: no "S01 to S04").
11. [x] Act on MUST 5, 6 and 7: C7b item 1 mend drops the map.json roads clause and the Why drops "dated study"; C14 item 1 ties "control back" to custody's under-2-minutes row and drops the invented sentence; C14 item 2 is an advisor question with the DP5-C02 30 to 90 s band.
12. [x] Act on MUST 8, 9 and 10: C11 Routes item dropped; C10 item 1 cites only S02's card and asks the scenes-file question; read G18 and 1.6.10 in full for C11's data/tools/ question (both name no data/tools/).
13. [x] Act on NOTE 11: C13 item 2 dropped and kept as an unnumbered note; 7-minute cycle checked in data/police.json open_points ("about 2.3 beat cycles of 7 real minutes" in a 960 s night).
14. [x] Recount the table and check by script and grep: C7b 3/1/2, C8 2/0/2, C8b 2/0/2, C9 2/1/1, C10 2/0/2, C11 1/0/1, C12 2/1/1, C13 1/0/1, C14 2/1/1, all 17/4/13; mends plus questions equal problems in every row.
15. [x] Rewrite lane/HANDOFF.md with only checks actually run in this copy, commit both files.

## Slice 3 (fix round 2 after Claude's check 2)

16. [x] Check 2 MUST 1: reword the C13 NOTE so it does not contain the phrase "under either clock", then grep lane/FIXES.md for it (expect 0 matches).
17. [x] Check 2 MUST 2: C14 item 1 scope the mend to "where the catch ends in custody" and state RT2-22's no-arrest case carries no custody time, adjusting the Problem and Why.
18. [x] Check 2 MUST 3: C13 item 1 reword Problem and Recommended so the 120 s second-constable check is the one needing 10 m; oracle reads 240 s single and 120 s with the second.
19. [x] Check 2 NOTEs 4 and 5: drop "(94p at night after the quarter)" from C8 item 1 Evidence; change "28 rounded" to "the earlier rounded figure was 28" in C9 item 2.
20. [x] Check 2 NOTE 6: C12 item 1 mend ends with "."; builder's Reads adds only "src/game/sim/", with the verifier running A2's O3 in its scratch tree.
21. [x] Run checks by script and grep (counts, phrase absent, punctuation, quotes present in STAGE-1-PROMPT and blueprint), update FIXES.md header and closing section, rewrite lane/HANDOFF.md without the branch-commit trust claim, commit.

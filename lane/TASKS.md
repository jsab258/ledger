# J29 tasks

1. [x] Read brief, FIXES.md and the three reviews; list every mend and question with the advisor's answer. Check: 4 mends and 5 questions in FIXES.md's counts table all covered.
2. [x] Apply C25 mends (1.3.9 Standard, CS-15 Test) word for word. Check: each old string found exactly once; new text present.
3. [x] Apply C27 §1 mend (1.6.2 Standard) and C27 §2 answer (Reads line at C27 and C34). Check: old strings found once each; both Reads lines now name data/role-kits.json (owed by the people pass).
4. [x] Apply C28 mend (C28 Finish). Check: old string found once; exact FIXES text present.
5. [x] Apply C29 answer (tune.json sound.reach.banger at 180 m in production/lane/blueprint/data/tune.json). Check: JSON valid, one row added, value 180.
6. [x] Apply C30 answer (drop D32: C30 Builds, binding rule line 81, COVERAGE-1.csv row 325 removed). Check: D32 gone from C30 and the decisions list; coverage rows 648 to 647.
7. [x] Apply D1 mend (D1 Finish). Check: old string found once; new text present.
8. [x] Apply D2 §1 answer (seven bars replacement text, other three bars logged as reported figures) and D2 §2 answer (waking hour quoted in CLK-01 from S01's card, Monday ten past nine). Check: old strings found once each; FIXES text present word for word.
9. [x] Check BUILD-METHOD step table and STATE.json: no share or hours moved by any mend; totals unchanged (shares 100.0, STATE shares_sum 100.0); git diff STATE.json empty.
10. [x] Run tools/lane/build/cover_check.py and order_check.py. Check: COVER CHECK 647 lines, 61 steps, shares 100.0, 0 failures; ORDER CHECK 647 lines over 61 steps, 0 failures.
11. [x] Write lane/REPORT.md with table, checks and diff stat; commit and lane/HANDOFF.md. Check: done line met.

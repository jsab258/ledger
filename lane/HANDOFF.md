status: done

What I did: slice 1 read the thirteen step blocks C25 to D3 and wrote lane/FIXES.md (counts table; per step numbered problem, evidence, exact mend or advisor question, why). Slice 2 applied Claude's check 1: C28 §1 mend now changes only what is counted and in which band (seed/weather clause removed); C27 §1's dark-room torch clause is sourced to BLUEPRINT-01-hands.md line 949 (1.6.2 How it works) and line 1045 (torch Standard); D2 §1 and §2 are folded into one advisor question with FINISH-1.md item 4's own control limit of 1.5 real minutes of New game (D2 counts now 2 problems, 0 mends, 2 questions; totals 9 problems, 4 mends, 5 questions), old §3 renumbered §2; C27 §2 question notes A3's data/tools/ validators as a possible intended meaning and moves Lee's kit values out of the proposed Reads line into the advisor decision; C30 §1 question notes COVERAGE-1.csv line 325 and STAGE-1-PROMPT line 81 also need changing.

Counts: 9 problems across the thirteen steps: 4 mends (C25 1, C27 1, C28 1, D1 1) and 5 advisor questions (C27 1, C29 1, C30 1, D2 2). C26, C31, C32, C33, C34 and D3 have no problem of their own; C34 shares C27's unmatched data/tools/ read.

What is next: none for this slice; the reviewer checks lane/FIXES.md against the brief and the check round.

Files that matter: lane/FIXES.md (the deliverable), lane/TASKS.md, lane/check-builds.py, lane/CHECK-BUILDS.txt.

Checks ran and results: `python3 lane/check-builds.py` (output in lane/CHECK-BUILDS.txt): every Builds id in C25 to D3 matches COVERAGE-1.csv rows by built_in_step, 13 of 13 OK, ALL MATCH. `ls data/tools`: six .py scripts only (build_map.py, check_map.py, make_schemas.py, render_map.py, render_paper_map.py, validate_data.py). Source lines read for the fix round: BLUEPRINT-01-hands.md lines 949, 1045; FINISH-1.md item 4 table; BLUEPRINT-07-shape.md lines 20, 326, 464; STAGE-1-PROMPT.md lines 81, 87; COVERAGE-1.csv line 325. No test/oracles/C25 to D3 folders on this tree.

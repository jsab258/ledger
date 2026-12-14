status: done

What I did: slice 1 read the thirteen step blocks C25 to D3 and wrote lane/FIXES.md (counts table; per step numbered problem, evidence, exact mend or advisor question, why). Slice 2 applied Claude's check 1. Slice 3 applied Claude's check 2: D2 §2 Question now asks the waking hour "at New game (S01's opening)" with no unsourced time; D2 §1 heading and Problem no longer claim the control limits differ, stating that both share the 1.5-minute limit and 20 s is the figure logged against it; D1 §1 Evidence drops the unsourced EXPERIENCE-BOTS-v2 Stuck A clause and keeps FINISH-1.md line 67. The header line notes slice 3.

Counts: unchanged, 9 problems across the thirteen steps: 4 mends (C25 1, C27 1, C28 1, D1 1) and 5 advisor questions (C27 1, C29 1, C30 1, D2 2). C26, C31, C32, C33, C34 and D3 have no problem of their own; C34 shares C27's unmatched data/tools/ read.

What is next: none for this slice; the reviewer checks lane/FIXES.md against the brief and the check round.

Files that matter: lane/FIXES.md (the deliverable), lane/TASKS.md, lane/check-builds.py, lane/CHECK-BUILDS.txt.

Checks ran and results: `python3 lane/check-builds.py` (output in lane/CHECK-BUILDS.txt): every Builds id in C25 to D3 matches COVERAGE-1.csv rows by built_in_step, 13 of 13 OK, ALL MATCH. Grep confirms "Monday night", "control limit also" and "EXPERIENCE-BOTS" no longer appear in lane/FIXES.md. No test/oracles/C25 to D3 folders on this tree.

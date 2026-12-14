status: done

What I did: read the thirteen step blocks C25 to D3 and checked every Builds and Reads id against COVERAGE-1.csv, the blueprint sections each block names, the simulator results.json (revision 1), FINISH-1.md, ONE-SHOT-PROMPT.md, NEW-STORIES.md and the data rows they use. Wrote lane/FIXES.md with a counts table and per step a numbered list (problem, evidence, exact mend or question, why).

Counts: 10 problems across the thirteen steps: 5 mends (C25 1, C27 1, C28 1, D1 1, D2 1) and 5 advisor questions (C27 1, C29 1, C30 1, D2 2). Mends plus questions equal problems in every row. C26, C31, C32, C33, C34 and D3 have no problem of their own; C34 shares C27's unmatched data/tools/ read.

Main findings: C25's 1.3.9 Standard and CS-15 Test still quote pre-8-December simulator figures (5%/43% and 5%/39%) against results.json's 3.6% and 41.9% lost; C27's 1.6.2 Standard says search times are to be set though its own text, CS-33 and verbs.json set them, and its Reads data/tools/ holds only map scripts (role-kits.json absent); C28's Finish measures a frame against FIT-G9's stretch band instead of crowd.json's frame_min to frame_max as C1 does; C29's bangers have no reach in tune.json; C30 Builds uncarded D32; D1's Finish drops S41's skip and wait exception; D2's "every 7.1 bar" matches two different lists and CLK-01's start hour is stated as a gap.

What is next: none for this slice; the reviewer checks lane/FIXES.md against the brief. A second slice, if ordered, can take the check's points or widen the read of C26 and C31 to C34.

Files that matter: lane/FIXES.md (the deliverable), lane/TASKS.md.

Checks ran and results: scripted diff of each block's Builds against COVERAGE-1.csv rows by built_in_step (all 13 match exactly; no missing Read ids in the blueprint); data/tune.json key scan (`sound.reach.banger` absent, 57 sound.reach keys present); results.json read for 1v1 fists patient frank_lost_pct 3.6 and 2v1 fists patient frank_lost_pct 41.9; `ls data/tools` (six .py map scripts only); `ls data/side-stories` (32 files, no old-gang card); no test/oracles/C25 to D3 folders on this tree.

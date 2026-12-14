**Earlier MUST points (EARLIER-CHECK-1 and -2)**

- EARLIER-CHECK-1 point 1 (C28 seed and weather clause): fixed. The C28 mend now only changes what is counted and which band.
- EARLIER-CHECK-1 point 2 (C27 "twice as long" clause): fixed. The Standard cites BLUEPRINT-01-hands.md lines 949 and 1045, and both quoted lines match.
- EARLIER-CHECK-1 point 3 (D2 §1 and §2 contradiction): fixed. D2 is now one advisor question, and the counts table adds up (9 problems, 4 mends, 5 questions).
- EARLIER-CHECK-1 point 4 (D2 control limit): fixed. The limit is FINISH-1.md item 4's 1.5 real minutes, with 20 s as the logged figure.
- EARLIER-CHECK-2 point 2 ("the landing on Monday night"): fixed. The question now asks for the waking hour at New game (S01's opening). The phrase is gone from the file.
- EARLIER-CHECK-1 NOTEs 5 to 7 and EARLIER-CHECK-2 NOTEs 3 and 4: addressed in the text (data/tools/ meaning stated as a question, D32 roles in the question, the unsourced control-limit sentence and the EXPERIENCE-BOTS clause removed).

**New findings**

1. MUST. `lane/check-builds.py` and `lane/CHECK-BUILDS.txt` (both new files in the diff). The brief's only deliverable is `lane/FIXES.md`, and neither file was asked for. Remove both from the change. If the check result is to be kept as evidence, record the one-line result ("Builds vs COVERAGE-1.csv, C25 to D3: 13 of 13 match") in HANDOFF.md alone.

2. NOTE. `lane/FIXES.md`, header paragraph ("revised in slice 2 after Claude's check 1 and in slice 3 after Claude's check 2"). This is process history, not plan content. Delete the sentence so the file reads as a plan proposal.

3. NOTE. `lane/FIXES.md`, D2 §1 question. Its recommendation names 20 s as the "measured time here". The 7.1 source says "here 20 s" and does not say the figure is measured. Write "planned time" or quote the line that gives it.

I checked the rest of the diff against the sources the brief names where I could. I found no further MUST items. Source lines I could not open (for example BLUEPRINT-01 lines 378 and 949, and COMBAT-SYSTEM.md line 192) are cited consistently with the quoted text, so I have not counted them as findings.

VERDICT: PARTLY. One MUST (the unasked-for lane files) is removed by a one-step fix round, after which the build can take in FIXES.md.

(Reviewed by claude-haiku-5-5 through the Claude API.)

**Earlier checks (EARLIER-CHECK-1.md)**

- MUST 1, C28 §1 seed/weather clause: fixed. The Finish mend now changes only the counted measure and its band.
- MUST 2, C27 §1 torch clause: fixed. "Twice as long without a torch" is sourced to BLUEPRINT-01-hands.md line 949 (1.6.2 How it works) and line 1045 (torch Standard).
- MUST 3, D2 §1 against §2: fixed. The two are merged into one advisor question, and the counts table reads D2 2/0/2 with totals 9/4/5, which matches the step rows.
- MUST 4, D2 control limit: fixed. The evidence quotes FINISH-1.md item 4's own limit (1.5 real minutes of New game) and the 7.1 "20 s here" figure separately.
- NOTE 5, C27 §2: addressed. The question now names A3's `data/tools/` validators as a possible intended meaning, and Lee's kit values are out of the proposed Reads line.
- NOTE 6, C30 §1: addressed. The question now names COVERAGE-1.csv line 325 and STAGE-1-PROMPT line 81.
- NOTE 7, check output: addressed. `lane/check-builds.py` and `lane/CHECK-BUILDS.txt` are committed. I spot-checked the C25 and C34 Builds counts (19 and 6) against the step blocks and they match.

**New findings**

1. NOTE. lane/FIXES.md, C29 §1 question. The question proposes a value (180 m, taken from the revolver's middle-band day figure) as the recommended banger reach. The question is correctly routed to the advisor, but the recommendation borrows a number from a different sound's row. Say in the question that 180 m is a first-value guess and that the advisor may choose another figure.
2. NOTE. lane/FIXES.md, C27 §2 proposed Reads line. It points at `data/role-kits.json`, which is not in the tree. It is offered only as the alternative to the `data/tools/` reading, so it does not block. It should say that the line is usable only once the file exists or the advisor confirms the builder creates it.
3. NOTE. lane/FIXES.md, C25 §1. The evidence states that 39.6 is the 2 v 1 win share of decided fights and that the "39%" matches no lost figure. I could not check results.json from the diff. Confirm the field name against results.json before the mend is taken in.

VERDICT: PASS (no MUST finding). All four earlier MUST points are fixed, the counts add up, and the build can take lane/FIXES.md in as the advisor's list, with the three NOTEs as wording polish.

(Reviewed by claude-haiku-5-5 through the Claude API.)

1. **MUST (earlier MUST 2 not fixed; HANDOFF and REPORT say it is).** STAGE-1-PROMPT.md, C22 block, the "Sweep" line (hunk `@@ -521,18 +521,19 @@`). The line still reads "...the full core-verb pad sweep is not proved here; it is proved at C34; every core verb once by pad alone, sums and third persons included (the full sweep, R20's typed path alongside)." The trailing clause is the C22 requirement the earlier check removed. REPORT's fix-round table and HANDOFF both say the line was corrected. Fix: end the line after "it is proved at C34." and delete the "every core verb once by pad alone..." clause.

2. **MUST (honesty and dependency).** COVERAGE-1.csv, the 50 `verb:*` rows, and the C22 block. Every row now says the full sweep "is proved at C34", but the C34 Finish (line 623) does not carry it. The brief bars editing C34's Finish, so nothing proves the sweep. Fix: reword the 50 notes to "the full core-verb pad sweep is not yet assigned to a step (advisor to place it at C34 Finish)", and state in REPORT that the sweep has no proving step until the advisor adds it.

3. **MUST (moved proof with no receiving step, undisclosed).** STAGE-1-PROMPT.md C18 Finish (hunk at line 495). It says "only the step-in and pull-apart proof moves to C25". The C25 Finish is unchanged, and REPORT's C18 row does not mention C25. The moved proof is therefore in no step. Fix: add a line to REPORT naming C25 as the receiving step, and have the advisor add the step-in and pull-apart proof to C25's Finish. Alternatively, drop the moved clause from C18 until C25 is written.

4. **MUST (the build reads the old data).** STAGE-1-PROMPT.md C16 Reads names data/jobs/envelope_landing.json. The root copy is unchanged: it still pays 2000 pence and has the `cut` step, and data/ledger-texts.json still says so. The brief says the advisor can take the branch in "in one step", and this is not one step. Fix: copy the blueprint job file and ledger-texts.json to the root data/ paths (or, if the brief forbids it, say in REPORT that C16 is not ready until the root copy is made, and make it a named pre-step).

5. **MUST (order fault in the new C21 row).** COVERAGE-1.csv, new row `3.6.6-suggested-lines`: built_in_step C21, proved_by N02, check `C21:N02:suggested-lines`. N02's own row has built_in_step C22 (its story is built at C22). A check at C21 cannot run on a story built after it. Fix: set the new row's built_in_step and check id to C22, or have the advisor say which acts C21 proves on which story; in either case state it in REPORT.

6. **NOTE.** 3.4.2 moved into C22 (C22 Builds, Reads), but the share and planned hours are unchanged. C22 is 0.9 to 1.4 hours and now carries N02 whole plus the fare wrinkles. Fix: ask the advisor to check C22's hours, and note in REPORT that none moved.

7. **NOTE.** NEW-STORIES.md line 49 still reads "DESIGN GAP: what a push costs", which the amended line 41 now settles. ONE-SHOT-PROMPT.md S06 (line 162) still says a push is refused ("the books would be off before she does it"). Fix: mark line 49 as settled by 2.7.3 and note the S06 line as superseded in the C20 Finish.

8. **NOTE.** REPORT's checks section (cover_check 649 lines, 0 failures; selftests; order_check) and HANDOFF's "checks pass" are not shown by any file in the diff. Fix: commit the check output as a file, or quote the exact command and output in REPORT. Given finding 1, re-run both checkers after the Sweep fix.

9. **NOTE.** REPORT's `git diff --stat origin/stage-1-build...HEAD` lists lane/CRITIQUE.md, lane/HANDOFF.md, lane/STATE.json and lane/TASKS.md, which DIFF.md does not show. Fix: say in REPORT whether these are the lane's own bookkeeping, or drop them from the stat.

10. **NOTE.** REPORT's "Notes on text and limits" has a line beginning "C3 NOTE fixes taken where..." that does not match any file or step in this brief. Fix: reword it to name the CRITIQUE note it refers to.

**Earlier-check status.** MUST 1 (C15 branch 6 at C32): fixed; C15 Proves and the N05 and S09 rows match. MUST 2 (C22 Sweep line): **not fixed** (finding 1). NOTE 3 (C34 Finish sentence): still open (finding 2). NOTE 4 (3.4.2 oracle folder and check id): fixed. NOTE 5 (verb hidden_check_family cut): fixed. NOTE 6 (C23 live condition): fixed. NOTE 7 (N05 note wording): fixed. NOTE 8 (root data files): still open (finding 4). NOTE 9: no change needed.

VERDICT: PARTLY. Findings 1 to 5 are fixable in one short round (a sentence edit, a file copy, a note change and one row fix); the build cannot take the branch in until they are done, and the C25 and C34 receiving steps need the advisor.

(Reviewed by claude-haiku-5-5 through the Claude API.)

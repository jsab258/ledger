**Earlier MUST points**

- Check 1, MUST 1 (C15 branch 6 "at C32 or at C34"): fixed. The C15 `Proves` line, the N05 row and the S09 row all say C32 only.
- Check 1, MUST 2 and check 2, MUST 1 (C22 Sweep line trailing clause): fixed. The line now ends "it is proved at C34. R20's typed path is proved here, in the Finish above."
- Check 2, MUST 2 (report and hand-off claim about the Sweep line): fixed. Both now quote the line as the diff shows it.

**Findings**

1. NOTE. `STAGE-1-PROMPT.md`, C32 block (not in the diff; the brief bars the worker from it). Branch 6 is now recorded as proved at C32 in C15's `Proves` and in the S09 and N05 rows, but C32's own `Proves` line does not name it. The hand-off lists two advisor items and misses this one. Fix: the advisor adds "N05 branch 6" to C32's `Proves` when taking the branch in, alongside the C34 sweep sentence and the root data copies.

2. NOTE. `COVERAGE-1.csv`, the 50 core-verb rows. With "; N02 by pad" cut from `hidden_check_family`, no row or check id carries a pad check for the verbs. The notes point to C34, which has no row or Finish text for the sweep yet. Fix: when the advisor appends the sweep to C34's Finish, give it a coverage row or check id too.

3. NOTE. `COVERAGE-1.csv`, 3.4.2 row. The built step, oracle folder and check id are now C22, but `proved_by` is still S07 and the driver is still test/drivers/S07/. S07 is not built until C23, and at C22 the only story that plays the parcel is N02 step 5. Fix: the advisor either sets `proved_by` N02, driver test/drivers/N02/ and check id C22:N02:3.4.2, or accepts the row as it is.

4. NOTE. `STAGE-1-PROMPT.md`, C23 `Reads`. 3.4.2 has left C23's `Builds` but S07 still plays its wrinkles, and `Reads` does not name it. Fix: add 3.4.2 to C23's `Reads`.

5. NOTE. `STAGE-1-PROMPT.md` C15 `Proves`, and the N05 and S09 rows in `COVERAGE-1.csv`. "branch 6 is proved at C32 (the missed meeting)" puts the gloss on C32, not on the branch. The S09 note also says "at C32 ... here" twice over. Fix: write "branch 6 (the missed meeting) is proved at C32", as FIXES.md words it, if order_check still passes.

6. NOTE. `COVERAGE-1.csv`, the new `3.6.6-suggested-lines` row. Its check id `C21:N02:suggested-lines` follows FIXES.md word for word but not the step:story:id pattern of the other rows, which would give `C21:N02:3.6.6-suggested-lines`. Fix: the advisor confirms or renames it.

7. NOTE. `lane/REPORT.md`, three stale wordings:
   - The mends table row for C22 item 2 says "with R20's typed path alongside". The line in the plan says R20's typed path is proved at C22.
   - "Notes on text" says the Sweep line was "cut in fix round 2". Only its trailing clause was cut.
   - The C24 Finish is cited at line 543. It is line 544 since the Sweep line went in.

   Fix: correct the three wordings.

VERDICT: PASS. The build can take the work in, with the advisor adding branch 6 to C32's Proves, appending the sweep to C34's Finish and copying the two blueprint data files to the root before C16 opens.

(Reviewed by claude-fable-5-2 through the Claude API.)

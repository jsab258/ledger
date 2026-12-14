1. **MUST.** `production/lane/build-plan/STAGE-1-PROMPT.md`, C22 block, new "Sweep" line.
   - **Fault:** after saying the sweep is proved at C34, the line repeats the C34 clause FIXES drafted ("every core verb once by pad alone, sums and third persons included (the full sweep, R20's typed path alongside)") inside C22's block. The C22 item 1 mend took that very requirement out of C22, because seven core verbs are not built until C23 to C33. A builder or oracle writer at C22 can read it back in.
   - **Fix:** cut everything after "proved at C34", so the line reads: "Sweep (C22 item 2, advisor's answer): the full core-verb pad sweep is not part of C22; it is proved at C34, whose Finish the advisor appends."

2. **MUST.** `production/lane/build-plan/COVERAGE-1.csv`, 3.4.2 row.
   - **Fault:** only `built_in_step` was moved to C22. The `oracle_folder` still reads `test/oracles/C23/` and the `check_id` still reads `C23:S07:3.4.2`. In every other row the oracle folder and the `check_id` prefix are the build step (for example `verb:vault`: C16, `test/oracles/C16/`, `C16:S05:...`). The row is therefore half-moved, and no check exists at C22, the step that now builds the part.
   - **Fix:** set `oracle_folder` to `test/oracles/C22/` and `check_id` to `C22:S07:3.4.2`, or keep the C23 values and say in the row's note why the check stays at C23.

3. **NOTE.** `STAGE-1-PROMPT.md`, C15 Proves line.
   - The text departs from FIXES's exact words ("ONE-SHOT S09's message" and "N05's whole story" in place of "ONE-SHOT S09" and "N05 whole") so that order_check does not flag it.
   - The departure is disclosed and the meaning is kept, but the brief asks for word-for-word text. The advisor should confirm the wording or fix order_check's reading of prose inside Proves lines.

4. **NOTE.** Verb notes in `COVERAGE-1.csv` (all 50 core verb rows), and HANDOFF's "What is next".
   - The notes now say the full sweep "is proved at C34", but C34's Finish does not carry it, because the worker was rightly barred from touching C34.
   - Until the advisor appends the clause to C34's Finish (FIXES C22 item 2's text), the coverage states a proof the plan does not hold. The advisor's take-in should include that one-line append.

5. **NOTE.** `STAGE-1-PROMPT.md`, C23 Finish.
   - The text keeps FIXES's conditional "if the advisor confirms the box is in the light form". The advisor has now answered by taking the recommendation, so the conditional is stale in a Finish line.
   - The advisor should drop the conditional on take-in.

6. **NOTE.** Root `data/jobs/envelope_landing.json` and root `data/ledger-texts.json`.
   - C16's Reads line names the root job file, which still pays 2000 pence and keeps the `cut` step. Only the blueprint copies and the generator were changed.
   - If the root files are not regenerated from the blueprint copies on take-in, the advisor must regenerate them, or C16's builder still reads the struck £20 cut.

7. **NOTE.** `COVERAGE-1.csv`, new row `3.6.6-suggested-lines`.
   - The row is filed between the N02 and N03 story rows, although its kind is "added after STAGES".
   - Move it among the other "added after STAGES" rows to keep the file's grouping.

VERDICT: PARTLY. Two MUST findings (the C22 Sweep line re-adding the verb sweep, and the half-moved 3.4.2 coverage row) need a short fix round before the build takes the work in.

(Reviewed by claude-opus-5-5 through the Claude API.)

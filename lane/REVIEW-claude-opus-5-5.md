1. **MUST, still open from check 2 MUST 4.** In `src/main.js`, the `hook.wet` fallback is `lookWetRow(u.row || mat.name || 'default')` (B-193).
   - The `'default'` key means every material now reports some wet row. O7's "0 without a good row" therefore passes whether or not the renderer drew a row, so the read can no longer fail.
   - The worker's own evidence argues against keeping it. On the base line O7 found 131 of 195 lit materials with no row. That is a real gap in what is drawn, not a sign that "O7 cannot run".
   - **Fix:** restore `wetRow: under && u.wetRow ? [...u.wetRow] : null`. Then do one of two things: make the 131 materials actually carry their wet row on the material (so the hook reads what is drawn), or write a flagged decision line naming the C5/C6 gap. The hook must not fill in the row.

2. **MUST (honesty).** `build/HANDOFF.json` (`next_action`, `working_note.files`), `lane/REPORT.md` and `lane/HANDOFF.md` give `lane/tmpruns/passA2.json` as the evidence for the second run of O1 (12 plays), O5, O6 machine and O7.
   - In DIFF.md that file is a single line. `lane/b6_pass.mjs` writes it with `JSON.stringify(..., null, 1)`, which spreads over many lines, so the file is truncated or empty.
   - The worker says the run was cut as this file was written, so the second pass for those four oracles is not on record.
   - **Fix:** re-run them on 25a716ccc916 and commit a complete result file, ideally from `node test/oracles/B6/run.mjs` as the README says. Otherwise reword every "twice" claim for O1, O5, O6 and O7.

3. **MUST (scope, and the check is blocked).** DIFF.md adds about 89,000 lines under `lane/tmpruns/`:
   - per-call `.jsonl` logs from four runs;
   - `passA.json` at 36,558 lines, `passB.json` and `passR.json`;
   - the empty `quick1990.out` and `quick1990.time`.

   None of this was asked for. Its bulk pushed every source hunk out of the part of DIFF.md this check received. `src/stealth.js`, `src/audio.js`, `src/main.js`, `src/labs.js`, `src/render/*` and `test/drivers/lab-stealth/*` could not be read line by line, so the fixes for check 1 MUST 1 and MUST 2 and check 2 MUST 2 remain unchecked.
   - **Fix:** drop the raw logs, the old `passA.json` and the empty files from the commit. Keep at most the `.out` summaries and the final result JSONs. Then resubmit so the source can be checked.

4. **NOTE.** The driver tick sizes disagree. `build/DECISIONS.md` B-192 says the walking ticks stay at "30 Light and dark, 5 Noisy floors". `build/HANDOFF.json` `number_sources` and `lane/REPORT.md` say Light and dark walks at 120. Reconcile the decision line with whatever `test/drivers/lab-stealth/lightdark.mjs` actually uses.

5. **NOTE.** `build/HANDOFF.json` `next_action` cites "lanes/tmpruns". The folder is `lane/tmpruns`.

6. **NOTE.** In `build/DECISIONS.md`, B-192 is stamped 18:32 but comes after B-190 and B-191, which are stamped 18:55. B-186 still says the Perception.h port is "kept in src/stealth.js PERCEPTION". B-190 records its removal, so add a pointer to B-190 in B-186 or correct the stamp so the record reads in order.

7. **NOTE.** The lab bar text in the logs, "Stand in the dark doorway (let go) — Reset [R] / pad Y", carries an em dash, which breaks the project rule. It comes from B1's `labBarHTML`, not this worker, so it is no finding against B6. B1's owner should change it to plain punctuation.

8. **NOTE, check 2 status.**
   - MUST 1 (done line): partly mended, but it hangs on finding 2.
   - MUST 2 (O5 load independence): claimed fixed by the period-1024 buffer, but not verifiable here (finding 3).
   - MUST 3 (hand-off wording): fixed, apart from finding 2.
   - MUST 4 (`hook.wet`): not fixed (finding 1).

VERDICT: PARTLY. The `hook.wet` fallback must come out, the second-pass evidence must be complete, and the scratch logs must go so the source can be checked; until then the build cannot take B6 in.

(Reviewed by claude-opus-5-5 through the Claude API.)

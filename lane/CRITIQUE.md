# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST: `src/ui.js`, the new `targets`/`list` hunk. Home still goes to item 0, which per J16's report is the `subSize` select, and a select owns the page keys. After Home, the next PageUp or PageDown changes the select instead of paging. This is the same trap the brief's task 1 says to remove ("never into a control that then eats them"). The report says "Home and End still take the first and last item" and does not say that Home lands on an owning control. No test covers Home followed by PageDown.
   - Fix: add an oracle that presses Home and then PageDown on the Settings panel and asserts the select value is unchanged and the focus moves.
   - Home must stay at index 0 for restored J14-O5, which may not be softened. If the oracle fails, say so plainly in the report and flag the conflict for the verifier, or have Home take the first non-owning item and report the J14-O5 consequence. Do not write it in as decided.

2. MUST: `lane/REPORT.md`, "git diff --stat against origin/stage-1-build". The stat does not match the files as committed.
   - It shows `lane/REPORT.md` at 102 lines, but the diff hunk gives 128.
   - It shows `lane/BASE-HANDOFF.md` at 26 lines, but the hunk gives 28.
   - The stat was taken before the final edits.
   - Fix: regenerate it after the last edit and paste the real output.

3. MUST: `lane/REPORT.md`, stat line `build/briefs/verify.md | 2 +-`. The brief limits the worker to `src/`, `test/` and its own `lane/`, and this path is outside all three. DIFF.md is filtered to the allowed paths, so it cannot show whose change this is.
   - Fix: say in the report whether it comes from J14 or J16 or from this slice. If it is this slice's, revert it.

4. NOTE: `test/oracles/J16/o3-title-controls.mjs`, header and select case. The header says "its value is unchanged", but the report says PageUp and PageDown change the select (Standard to Small and back). `selectOk` checks only the active control and `!prevented`, not the value. Correct the header so it matches the assertion. The text-box caret check (`selStart === 4`) depends on how Chromium treats PageUp and PageDown in a single-line input, so say so in a comment.

5. NOTE: `test/oracles/J16/o4-end-textarea.mjs`. It types `Meridian1990` with no space, and the report admits Space is still prevented in that text area. This is a real defect and the oracle steers around it. Keep the observation in the report, and say in the oracle's header why the text has no space.

6. NOTE: `lane/REPORT.md`, Task 4. Only A1 O1, O2, O4 to O6 and O8 to O11 were run; O3 and O7 were left out. `npm test` is described as not runnable and gets no result line. The brief asks for each result, so list O3 and O7 as not run, with the reason, in the results.

7. NOTE: `lane/REPORT.md`, Task 3, slider bullet. "The slider now keeps the keys unprevented" is not asserted by any oracle in this diff. O2's probe covers only `#tin`, and O1 is unchanged. The slider value changing does imply the key was not prevented. Either add `lastKey` checks to the slider steps in O1 and O2, or drop the wording.

VERDICT: PARTLY: the skip logic and the new O3 and O4 cases look sound, but Home still lands on a control that eats the next page key, which is untested and undisclosed, and the report's diff stat is stale, so a fix round is needed before the build takes this in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


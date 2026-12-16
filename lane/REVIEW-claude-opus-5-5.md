1. **MUST: done line not met.** `lane/REPORT.md`, "Tests on both seeds"; `build/HANDOFF.json` `tests_ran`. The done line asks for every B6 test passing twice on both seeds. The final build 6893da502a9f shows only one run per seed for each of these:
   - O1 keys, O2, O3, O4, O6 machine half and O7.
   - O1 routes P and R were not run on the final build at all.
   - O5 seed 1990 passed once solo and failed once at 6.2 dB.

   **Fix:** on 6893da502a9f, run `test/oracles/B6/run.mjs` in full twice on each seed, including O1 routes P and R. Record each run's result, and treat O5's load failure as a fault to mend, not as noise (see 2). `lane/HANDOFF.md` must not say `status: done` until this is shown.

2. **MUST: O5 is flaky.** `test/drivers/lab-stealth/noisyfloor.mjs` and `data/labs.json` `step_sound`.
   - One seed-1990 key run read 6.2 dB and failed the 1 dB tie.
   - The passing solo run read 5.4 dB, 0.1 dB inside the bound.
   - The pass depends on host load, so it will not hold "twice on both seeds" at verification.

   **Fix:** make the reading independent of wall time, either by the tick and rest pattern in the driver or by the burst's tail shape in data. Then show O5 passing twice per seed under the standard run.

3. **MUST: test probe masks faults.** `src/main.js` `hook.wet`, the `wetRow:` line.
   - Unpatched materials now report `lookWetRow(...)`. By the worker's own account (REPORT item 9), that row is only applied by `grime.js` to patched materials, so the hook reports a row the picture never draws. O7's "0 without a good row" cannot fail for an unpatched material.
   - Every patched material with a null row reports `[0, 1, 0, 0]`. That includes an outdoor one whose row is missing by fault.

   **Fix:**
   - Report `null` for unpatched materials unless the renderer really feeds them that row.
   - Give `[0, 1, 0, 0]` only when `under && !u.outdoor`. Leave a patched outdoor material with no row as `null`.

4. **MUST: claim not shown.** `lane/HANDOFF.md`, "What I did", last bullet: "on b3ca75ab634a they also passed both seeds twice" covers O2, O3 and O4. `lane/REPORT.md` shows only O3 and O4 run a second time on that build. **Fix:** say "O3 and O4 twice; O2 once".

5. **NOTE: O3 basis.** `lane/REPORT.md` O3 line says "2.2.3 figures judged by the port audit", but B-190 removed the port. **Fix:** say what O3 judged on the final build (the decision-line branch B-186), and drop "port audit".

6. **NOTE: undecided switch.** `src/render/look.js` `LIGHT_CUE`, `src/render/effects.js` `uCorner` and `src/main.js` `hook.look` `turnDrawn` add a switch that turns the AX-11 corner cue off. No decision line names it. **Fix:** add a decision line naming the oracle that needs `look({ lightCue: false })`, or remove the switch if none does.

7. **NOTE: bare numbers in code.** `src/stealth.js` `noiseReach` defaults to `hour` 3, and `labBot` uses the scene hours `12` and `3`. **Fix:** move them to `data/labs.json` `stealth.noise` or `stealth.bot` with a src, as was done for the margin and cap.

8. **NOTE: stale stat.** `lane/REPORT.md` `git diff --stat` shows `lane/REPORT.md | 50` and 878 insertions, which is the pre-final tree (the report is now 67 lines). **Fix:** regenerate the stat after the last commit.

9. **NOTE: model field.** `lane/TASKS.md` item 7 says the hand-off was written with model "DeepSeek V4.1 Flash (deepseek-flash)", but `build/HANDOFF.json` holds "DeepSeek V4.1 Flash". **Fix:** make TASKS.md match the schema choice explained in REPORT item 11.

Earlier check 1, MUST points:
- **1: fixed.** Smoothing is skipped only for a stepped drill with `light_zones`, and C5-O2 was re-run.
- **2: fixed.** The noise reach now takes its gait from `gaitAt(G.tom)`.
- **3: partly fixed.** The REPORT is honest, but `lane/HANDOFF.md` still overstates O2 (finding 4).
- **4: fixed.** The lints are recorded.

VERDICT: PARTLY. The build cannot take the work in until the B6 tests are shown passing twice on both seeds on the final build, O5 is made stable, the `hook.wet` probe stops masking missing rows, and the hand-off's O2 claim is corrected.

(Reviewed by claude-opus-5-5 through the Claude API.)

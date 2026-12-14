1. **MUST, earlier finding 3 (test section 3 of `test/builder/j25_law_rows.mjs`): only partly fixed.** The check is `f.stage === NAME` anywhere in `law.js`, not at the site it guards. Moving `ELLIS_STAGE_MANHUNT` to the wrong place passes. Concrete case: change `sign(f.stage === ELLIS_STAGE_MANHUNT ? 'police' : 'ellis', shown)` to `sign(f.stage === ELLIS_STAGE_INVESTIGATING ? ...)`. The test still passes, because the `else if` branch still contains `f.stage === ELLIS_STAGE_INVESTIGATING`, so the police sign fires one stage early. Fix: assert the exact comparison at each use site, for example `sign\(f\.stage === ELLIS_STAGE_MANHUNT \?` and `f\.stage === ELLIS_STAGE_INVESTIGATING && t\.space === 'mickeys'`, then re-run the mutation and show it fails.

2. **NOTE, `lane/REPORT.md` git diff --stat and scope.** The stat in the report lists `lane/CRITIQUE.md`, `lane/HANDOFF.md`, `lane/STATE.json` and `lane/TASKS.md`, which DIFF.md does not show. Its totals (440 insertions) therefore differ from DIFF.md (369). Say in the report whether these are the worker's own files or lane coordination files that others wrote. If they are the worker's and outside the brief's paths, take them off the branch. The brief asks for `lane/REPORT.md` only.

3. **NOTE, `data/tune.json` rows `code.law.ellis_sign_talk_hostile_regard_limit` and `code.law.challenge_bloodied_hurt_above`.** Both have `"unit": "number"`. That is a placeholder, not a unit. Use `"ratio"` or a plain dimensionless word, to match the other rows.

4. **NOTE, `lane/REPORT.md` and `lane/HANDOFF.md`, test runs.** The stage-1-build run is quoted as "186 faults", the same count as before the fix round, yet the test has gained checks (units, five constants, field comparisons). Re-run the stage-1-build fail on the amended test and quote the new count. The mutation runs (`ELLIS_OWED_BODY = 5`, swapped stage constants, wrong field) are reported as "fails" with counts, but no output is shown. Paste the output or the exit codes.

Earlier findings, status:
- Finding 1 (regard name): fixed. The name, constant, note and `EXPECTED` key all agree. The note's "at or below minus it" matches the code's `>`.
- Finding 2 (tell name): fixed. `scene_tell_seconds` covers both uses in `law.js` (lines 338 and 352).
- Finding 3 (five constants): partly fixed. See finding 1 above.
- Finding 4 (units): fixed, with the placeholder issue in finding 3 above.

Checked and found right: the 27 rows and the 27 `EXPECTED` entries match one to one; the constant values (1, 2, 3, 2, 3) and `ELLIS_STAGE_MANHUNT = INVESTIGATING + 1` give the original values; the `src` line numbers I sampled (for example 182 and 325) hold the named constant; no rule breaks in the notes or the report text.

VERDICT: PARTLY: the build can take this in once finding 1 is mended (a tighter test for the stage and owed comparisons), with the scope and stat question in finding 2 answered and the test runs re-quoted.

(Reviewed by claude-haiku-5-5 through the Claude API.)

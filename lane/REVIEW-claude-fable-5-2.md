1. MUST. `data/tune.json`, row `code.law.ellis_sign_talk_min_regard` (value 0.5); `src/game/law.js` const line and line 105; `test/builder/j25_law_rows.mjs` `EXPECTED`. The name states the wrong thing. The code reads `Q.mind.regard > -N_ELLIS_SIGN_TALK_MIN_REGARD`, so the lowest regard allowed is -0.5, and the row holds the size of a negative bound. Raising it in data loosens the test, where the name says it tightens it. Fix: keep the value 0.5 and the negation, and rename the key and constant to say what the number is, for example `code.law.ellis_sign_talk_dislike_limit` / `N_ELLIS_SIGN_TALK_DISLIKE_LIMIT`. Make the same rename in the test's `EXPECTED`.

2. NOTE. `src/game/law.js`, new constants block (`ELLIS_STAGE_MANHUNT = ELLIS_STAGE_INVESTIGATING + 1`, `ELLIS_OWED_WITNESSED_KILLING = ELLIS_OWED_BODY + 1`). The values are right (3 and 3), but writing 3 as 2 + 1 looks like a way round the numbers lint, and `lane/REPORT.md` does not say why it was done. An owed step is not "body plus one". Fix: write `3` plainly if `harness/numbers.mjs` allows it. If it does not, keep the form and say so in `lane/REPORT.md`, so the lint's owner can decide.

3. NOTE. `data/tune.json`, three more names are loose:
   - `spot_notice_tell_seconds` is also the time for the police tape line in `watchedStep` (`law.js:352`), which is not the spot notice. A name covering both, such as `scene_notice_tell_seconds`, would be truer.
   - `chase_out_of_sight_metres` (99) and `car_chase_out_of_sight_metres` (40) are not sight ranges. They are the stand-in distance handed to `EYES.fns.chase` when he cannot be seen. `..._unseen_stand_in_metres` would say so.
   - Every renamed row still has `"unit": ""` though its name now carries the unit. Fill it in if the schema uses it.

4. NOTE. `data/tune.json`, all 27 `src` fields. The rewrite dropped the old ending "builder's first value", which recorded where the value came from. Put it back after the line numbers.

5. NOTE. `test/builder/j25_law_rows.mjs`, the src-line loop and the "unexpected code.law row" check. The test pins each row to exact line numbers of `src/game/law.js` and to a closed list of 27 keys. The next job that adds or removes a line above line 516, or adds a law row, will fail this test with no fault of its own. Fix: say this in the test's header comment and in `lane/REPORT.md` so the next worker knows to update the `src` lines. Otherwise loosen the line check to "the constant is used in `law.js`".

6. NOTE. `lane/REPORT.md`. The brief says behaviour must not change, but nothing run exercises `law.js`; the new test reads text only. Read line by line, the diff is a one-for-one swap: each old constant maps to one new constant with the same value at the same sites, and the stage and owed comparisons keep 1, 2, 3 and 2, 3. So this does not block. Still, run the existing law tests under `test/` and add their result to the report.

Checked and not findings: all 27 `src` line numbers match the new `law.js`, counted from the hunks. The reported before-run count of 149 faults matches what the test would raise on the base.

VERDICT: PARTLY. The build can take the work in after one fix round that renames the `ellis_sign_talk_min_regard` row and its constant; nothing else blocks.

(Reviewed by claude-fable-5-2 through the Claude API.)

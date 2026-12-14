1. MUST (EARLIER-CHECK-1 finding 1): fixed. `data/tune.json` row is now `code.law.ellis_sign_talk_hostile_regard_limit`, read as `N_ELLIS_SIGN_TALK_HOSTILE_REGARD_LIMIT` at `src/game/law.js:105`, still negated. Its note says the speaker's regard must be above minus the value. Earlier NOTEs 2 (`scene_tell_seconds`), 3 (five constants checked by name and value) and 4 (units filled) are also done.

2. NOTE: `data/tune.json` row `code.law.beat_heard_range_factor` has `src` `law.js:182,335`, so it has two uses, but its note describes only the first (when the constable forgets he warned him).
   - Line 335 also uses it as the distance within which the officer at the spot can be noticed.
   - This is the same issue earlier NOTE 2 raised for the tell seconds.
   - Fix: extend the note to name both uses, or split line 335 into its own row with the same value 1.5.

3. NOTE: in `src/game/law.js` (constants hunk, after line 55), `ELLIS_STAGE_MANHUNT = ELLIS_STAGE_INVESTIGATING + 1` and `ELLIS_OWED_WITNESSED_KILLING = ELLIS_OWED_BODY + 1` hide the literal 3. This reads as a way round the numbers lint. It ties one identifier's value to another's, and `lane/REPORT.md` presents them as plain `= 3`.
   - Fix: write `= 3` plainly.
   - If the numbers lint then flags them, say so in the report and how the lint should treat named identifier constants.
   - Drop the `X + N` parsing in section 3 of `test/builder/j25_law_rows.mjs` to match.

4. NOTE: `test/builder/j25_law_rows.mjs`, section 2 (src-line check), only checks that each `src` line contains the row's constant somewhere. Two constants swapped within one shared line would therefore still pass, although the game's behaviour would change. The shared lines are:
   - `N_OFFICE_SEARCH_FROM_HOUR` / `N_OFFICE_SEARCH_UNTIL_HOUR` at 443
   - `N_BEAT_STEPS_VOLUME_FLOOR` / `_MAX` at 187
   - `N_CAR_CHASE_TRAIL_MAX_POINTS` / `_DROP_POINTS` at 410
   - `N_CHALLENGED_...` / `N_STOPPED_...` at 461

   Fix: for these shared lines, match the expected expression shape, for example `hourNow() < N_OFFICE_SEARCH_FROM_HOUR` and `Math.max(N_BEAT_STEPS_VOLUME_FLOOR,`.

5. NOTE: the new notes in `data/tune.json` call the player character "Tom", for example "tells him", "forgets he warned Tom" and "Tom counts as bloodied".
   - `G.tom` is only the code's variable name. Review 6 calls the character Frank, and the office scene addresses Mr Nowak.
   - Fix: say "the player" or use the character's canon name in the notes.

6. NOTE: the stat block under "git diff --stat" in `lane/REPORT.md` is stale. It lists `lane/REPORT.md | 51`, but the file as committed has 59 lines added, so the stat was taken before the fix-round rewrite. Fix: rerun `git diff --stat origin/stage-1-build...HEAD` as the last step and paste it in.

VERDICT: PASS. The build can take the work in: names, values, the identifiers moved back into code, the test and the oracle runs all hold, and the notes above can follow in a later round.

(Reviewed by claude-opus-5-5 through the Claude API.)

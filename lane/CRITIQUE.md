# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST: `data/tune.json` row `code.law.ellis_sign_talk_min_regard` (value 0.5), read as `N_ELLIS_SIGN_TALK_MIN_REGARD` at `src/game/law.js:105`. The name says a minimum regard of 0.5. The code is `Q.mind.regard > -N_ELLIS_SIGN_TALK_MIN_REGARD`, so the real floor is minus 0.5 and anyone who is not hostile qualifies. A reader who sets the row to 0.7 would think they were asking for friendly neighbours, and would get the opposite. The job was names that say what a row tunes, so this one fails it. Fix: rename the row and constant to say what it is, for example `ellis_sign_talk_hostile_regard_limit`, with a `note` saying the speaker's regard must be above minus this value. Keep the value 0.5 and update `src`, `law.js` and the test's `EXPECTED` key to match.

2. NOTE: `data/tune.json` row `code.law.spot_notice_tell_seconds` (7) is also read at `src/game/law.js:352`, in `watchedStep`, for the tape subtitle. The name suggests it only covers the constable at the spot. Rename it to a name that covers both uses, for example `scene_tell_seconds`, or give the tape line its own row.

3. NOTE: `test/builder/j25_law_rows.mjs`, section 3. The test only checks that some `ELLIS_STAGE_*` constant equals 3 and some `ELLIS_OWED_*` constant equals 3. It does not check that stage 1, stage 2 or owed 2 keep their values. It also does not check that each constant sits at the right comparison. Setting `ELLIS_OWED_BODY = 5` or swapping the two stage constants would still pass. Fix: assert each of the five constants by name and value (1, 2, 3, 2, 3).

4. NOTE: all renamed rows in `data/tune.json` still have `"unit": ""`, although each name now carries a unit (metres, seconds, game minutes, radians). Set `unit` to match. The `note` fields are still raw code lines, which is allowed but adds little.

VERDICT: PARTLY: the build can take this in once finding 1 is fixed, since the other done-line items (values unchanged, test, oracles, report) hold up.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


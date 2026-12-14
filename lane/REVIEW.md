1. NOTE: `data/tune.json`, row `code.law.beat_heard_range_factor` (note) and `src/game/law.js` line 335. The row's `src` correctly lists lines 182 and 335, but the note covers only line 182 ("forgets he warned Tom"). Line 335 uses the same factor for the distance within which Tom can read the officer at the spot. This is the same mistake as the earlier `scene_tell_seconds` finding. Fix: add to the note that it also sets how far off Tom can notice the officer at the spot.

2. NOTE: `data/tune.json`, row `code.law.chase_unseen_pause_after_real_seconds` (note). In `law.js` line 247 the pause fires when the constable has Tom in sight again after being out of sight for more than this many seconds (`los && c.unseen > ...`). The note reads as if he pauses once he has been out of sight that long. Fix: reword to "when the constable sights Tom again after more than this many seconds unseen, he pauses to look about".

3. NOTE: `lane/REPORT.md`, the closing `git diff --stat`. It is stale: it shows `lane/REPORT.md | 51` and 440 insertions, but the report itself is now 59 lines. Fix: re-run `git diff --stat origin/stage-1-build...HEAD` after the final commit and paste it.

All four MUST/NOTE points from EARLIER-CHECK-1 are fixed: the regard row is renamed `ellis_sign_talk_hostile_regard_limit` with a matching note and constant, `scene_tell_seconds` covers both tells, the test asserts all five stage and owed constants by name, value and field, and units are filled on all 27 rows.

VERDICT: PASS: no MUST finding remains, so the build can take this in, and the two note fixes can follow at any time.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

1. NOTE: src/game/mapstand.js, unstandRoom's new `else { placeNow(P); }` branch. The fallback for older saves, which have mapRoom set but no mapBack, is never exercised by test/builder/j24_save_room.mjs. Add a check that deletes `mapBack` from `people.sheila` in the stored save (`kept`) before `initStore`, then shows that after Continue and leaving she is out of mickeys_office with mapRoom cleared.

2. NOTE: lane/REPORT.md, "Cause" section. The brief asks for the cause in two or three lines; the section runs to five. Cut it to three.

3. NOTE: lane/REPORT.md, "Change by file". It says packPeople and unpackPeople already carry every non-derived field, but nothing in the diff or report names where that is. The after run (mapBack restored and then absent) shows it holds for this case. Name the file and function that copy the fields, so a later change to that whitelist is known to matter.

VERDICT: PASS. The fix is at the cause, the new test fails before and passes after, the A5 oracles pass, and the report is written, so the build can take the work in.

(Reviewed by claude-opus-5-5 through the Claude API.)

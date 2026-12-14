1. Earlier check 1, MUST 1 (the old-save `else { placeNow(P) }` branch, the `placeNow` import and the `src/routines.js` export): fixed. DIFF.md shows no `else` branch in `unstandRoom`, no new import, and no change outside `src/game/mapstand.js`, the test and `lane/REPORT.md`.

2. NOTE: `test/builder/j24_save_room.mjs`, the check "the stored save holds Sheila in the map room as she stood". It checks only `space` and `mapRoom`, which pass both before and after the fix. Add `&& savedSh.mapBack && savedSh.mapBack.space === 'mickeys'`. The check then pins the cause itself, a town place carried in the save, and does not rely only on the end-to-end result.

3. NOTE: `lane/REPORT.md`, "Cause" ("while he stood in the map room", "left him in the map room"), and the new comment in `src/game/mapstand.js` `standInRoom` ("while he stands in the map room ... puts him back"). The person stranded is Sheila. Write "the person" and "them", or "she" and "her", in both places.

VERDICT: PASS. The fix stores the town place on the person's record at its cause, and the new test fails on stage-1-build and passes on the branch with the A5 oracles still green, so the build can take the work in.

(Reviewed by claude-opus-5-5 through the Claude API.)

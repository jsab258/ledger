1. NOTE: `lane/REPORT.md` ("Test before and after") and `lane/TASKS.md` (step 2) give different build ids for the stage-1-build baseline: the report says `bda8bdbf9ced`, TASKS says `8830b4f22def`. Fix: state in the report which build the "before" run used and that it was built from the current `origin/stage-1-build` head. This does not block, since the test and the fix stand on the diff.

2. NOTE: `test/builder/j24_save_room.mjs`, the check "the stored save holds Sheila in the map room as she stood". It never asserts that `mapBack` is in the stored save, which is the thing the fix adds. The final record comparison would still catch a loss of `mapBack`, so the test fails on the fault. Adding `savedSh.mapBack` to that check would make a failure point at the cause.

Earlier round: MUST 1 (the `else`/`placeNow` fallback and the `src/routines.js` export) is fixed. The diff touches only `src/game/mapstand.js`, the new test and `lane/REPORT.md`. The earlier NOTE on the length of "Cause" is also fixed.

VERDICT: PASS: the fix is at its cause, confined to `mapstand.js` and one new test that fails on the fault, and the build can take the work in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

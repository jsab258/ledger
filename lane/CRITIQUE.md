# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST: `src/game/mapstand.js` (new `else { placeNow(P) }` branch in `unstandRoom`), `src/routines.js` (`placeNow` exported), `test/builder/j24_save_room.mjs`. The brief asked that a person's town place survive a save and reload. It did not ask for a path for saves made before the fix, and nothing decides that old saves must be supported.
   - The branch is not tested. The test only makes a new save, so `mapBack` is always present and the `else` never runs.
   - It is called while `P.mapRoom` is still set, and nothing shows `placeNow` copes with that.
   - It makes the job touch a second source file, `src/routines.js`, only to serve this path.
   - Fix: delete the `else` branch, the `placeNow` import and the `export` on `placeNow`, so the change stays in `mapstand.js` and the test. If the fallback is wanted, the brief's owner must decide that first, and then it needs its own test that loads a save with `mapRoom` set and no `mapBack`.

2. NOTE: `lane/REPORT.md`, "Cause". The brief asks for two or three lines and this runs to five. Trim it, for example to: the town place was only in the module Map `BACK`; the save wrote the map-room record without it; on a fresh page `unstandRoom` had nothing to restore.

VERDICT: PARTLY: the fix, the test and the oracle results meet the done line, but the untested old-save fallback and its `src/routines.js` export must come out before the build takes the work in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


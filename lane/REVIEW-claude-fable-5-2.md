Earlier round, MUST 1 (the untested old-save fallback, the `placeNow` import and the `src/routines.js` export): fixed. DIFF.md shows no `else` branch in `unstandRoom`, no `placeNow` import and no change to `src/routines.js`; the source change is `src/game/mapstand.js` alone. The earlier NOTE is also done: the Cause is three lines.

No MUST finding this round. The oracle and test results are taken from the worker's report; nothing in the diff contradicts them.

1. NOTE: `test/builder/j24_save_room.mjs`, check "the stored save holds Sheila in the map room as she stood". This check passes on both builds, because it only looks at `space` and `mapRoom`. The test as a whole still fails on the fault through the two later checks. To pin the cause at the save itself, also require `savedSh.mapBack && savedSh.mapBack.space === before.space`.

2. NOTE: `src/game/mapstand.js`, `standInRoom` hunk (`route: P.route` in `P.mapBack`), and `lane/REPORT.md`, "Change by file". The test only covers a person standing still (`route null`, `moving false`), and the diff does not show `packPeople`.
   - If `packPeople` treats a top-level `route` as derived, the copy nested in `mapBack` bypasses that handling and is written raw.
   - Fix: say in the report what `packPeople` does with `route`, and confirm that a non-null route inside `mapBack` is plain data that survives the save.

3. NOTE: `test/builder/j24_save_room.mjs`, `storedSave = kept[STORE + 5]`. The save version is written in as a literal. When the version moves, the check "writes the save" will fail as if the save were missing. Fix: take the one stored key that matches `/^ledger\.save\.v\d+$/` instead.

4. NOTE: `lane/REPORT.md`, "Oracles of A5". The change adds a field to what the save holds, and only A5's oracles were run, as the brief asked. Running A6's save and restore oracles once on the branch build before or at the merge would be worth doing.

VERDICT: PASS: the build can take the work in, since the earlier MUST is mended and every item of the done line is met by `mapstand.js`, the new test and the report.

(Reviewed by claude-fable-5-2 through the Claude API.)

1. **Earlier MUST 1 (old-save fallback, `placeNow`, `src/routines.js`): fixed.** The `else` branch, the `placeNow` import and export are gone from the diff, and `src/routines.js` is not in DIFF.md.

2. **Earlier NOTE 2 (REPORT "Cause" too long): fixed.** The Cause section is now three sentences.

3. **MUST, `lane/REPORT.md`, "Test before and after", and `lane/TASKS.md` step 2 and step 4: the before run's baseline does not match the recorded baseline.** REPORT.md says the before run was on "stage-1-build head (build bda8bdbf9ced)". TASKS.md step 2 records the baseline dist as built 8830b4f22def, and review-6 names stage-1-build 1d5e825b4 built as 8830b4f22def. Nothing in the hand-off explains the difference. The done line requires the new test to fail on stage-1-build, so the failing run must be shown on the stated base. Fix: state the stage-1-build commit hash the before run used. If it is not 1d5e825b4, rebuild that commit, rerun `node test/builder/j24_save_room.mjs DIST --seed 1990` on it, and replace the before figures with that run's output. Also record the branch build id that matches the final mapstand.js (REPORT gives 663e2f6b23f7, TASKS gives 731d01b11f6e).

4. **NOTE, `test/builder/j24_save_room.mjs`, the `hourRec.mapRoom` check:** if `recOf` returns null, `hourRec.mapRoom` throws and the run reports "did not throw" instead of the real failure. Use `hourRec && hourRec.mapRoom === null` as the other checks do.

5. **NOTE, `test/builder/j24_save_room.mjs`, `kept[STORE + 5]`:** the save key is built by adding 5 to the prefix string. It works, but a named constant for the save key (`ledger.save.v5`) would make a future save-version change visible.

6. **NOTE, `src/game/mapstand.js`, `unstandRoom`, saves made before this change:** a save written with `mapRoom` set and no `mapBack` still strands the person, as before. The earlier round decided this is the owner's call, so it does not block. It should be stated in REPORT.md as a known gap, so nobody reads "fixed" as covering existing saves.

7. **Done line, the rest:** the diff meets the brief. Sheila's town place is stored on her record in `mapstand.js` and restored by `unstandRoom`, with `mapRoom` and `mapBack` cleared. The test checks the claimed failure and pass cases, and no alcohol, gambling, children or em dashes appear. The A5 oracle results and the before and after runs are reported but not in the diff, so they cannot be verified from it; they should be confirmed when the baseline is fixed (finding 3).

VERDICT: PARTLY: the fix and the test are sound and the earlier MUST is gone, but the before run must be shown on the stated stage-1-build commit (finding 3), which a short fix round can mend, after which the build can take the work in.

(Reviewed by claude-haiku-5-5 through the Claude API.)

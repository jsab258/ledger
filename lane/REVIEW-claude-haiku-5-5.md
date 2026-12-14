1. **Done line, item "the new test failing before and passing after":** Met as reported (before: exit 1, 2 red; after: exit 0, 7 green). The before/after runs are not in the diff and I cannot rerun them, so I accept them as stated. See finding 1 for why the passing run may not show the fault is fixed.

2. **Done line, item "the fault gone at its cause":** Met in code. `mapstand.js` now keeps the town place on `P.mapBack`, which is a plain field on the person's record, instead of a module Map. The `placeNow` fallback is covered in finding 2.

3. **Done line, items "oracles still passing" and "lane/REPORT.md written":** Both claimed. The oracle results are not in the diff and I cannot check them. REPORT.md exists with the required sections.

4. **MUST, `test/builder/j24_save_room.mjs`, the "stored save holds Sheila" check and the final sameRecord check:** The test never asserts that `mapBack` survives the save. The stored-save check looks only at `space` and `mapRoom`, and the record checks run after Continue and after leaving. If `packPeople`/`unpackPeople` dropped `mapBack`, the `placeNow` fallback would run instead. Sheila's routine place probably matches her pre-entry town place (the test compares x, z, ang, goalKey, route, moving, state), so the test could still pass with the save path broken. Fix: in the stored-save check, assert `savedSh.mapBack` is present and equal to the town place recorded at the door. After Continue and before leaving, assert `recOf` shows `hasMapBack === true`. Then confirm the test goes red with `packPeople` stripping `mapBack`.

5. **MUST, REPORT.md, "Change by file" for `mapstand.js`:** The report says `packPeople` and `unpackPeople` "already carry every non-derived field". Neither file is in the diff, so this is an unverified code claim. Fix: name the lines in `packPeople`/`unpackPeople` that carry `mapBack`, or state that the test is the only evidence and point to the assertion from finding 4.

6. **NOTE, `src/game/mapstand.js` and `src/routines.js`, the `placeNow` fallback:** The brief asks for Sheila to come back "exactly as if no save had been made". Old saves (mapRoom set, no mapBack) are put by routine, not at the pre-save place. That is a reasonable way to unstrand existing saves, but it is a design choice the report presents as settled. Fix: state in REPORT.md that old saves get the routine place, or drop the fallback and accept that those saves stay stranded. Exporting `placeNow` is a change to a second file the brief did not name.

7. **NOTE, DIFF.md against REPORT.md:** DIFF.md lists 4 files (253 insertions). The REPORT.md three-dot stat lists 6 files (284 insertions), adding `lane/HANDOFF.md` and `lane/TASKS.md`. The three-dot stat should match the worker's own change, so reconcile the two. Confirm those lane files are the worker's own bookkeeping and allowed by its brief.

8. **NOTE, `test/builder/j24_save_room.mjs`, `STORE + 5`:** The save key `ledger.save.v5` is hard-coded through the version suffix. A save-version bump breaks the test silently. Fix: find the key by prefix, as `stored()` already does, and take the one that holds `people`.

9. **NOTE, `test/builder/j24_save_room.mjs`, the final check:** `hourRec.mapRoom` throws if `hourRec` is null. That is caught and reported as "the run did not throw", which hides the real failure. Fix: guard it with `hourRec && hourRec.mapRoom === null`.

VERDICT: PARTLY. The fix is in the right place, and findings 4 and 5 can be mended in a fix round; the build can take the work in once the test proves the save path and the report's unverified claim is cut or shown.

(Reviewed by claude-haiku-5-5 through the Claude API.)

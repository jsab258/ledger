# J24 tasks

1. Read brief, finding, mapstand, saving and people_save; write tasks. (done)
2. Build baseline dist from stage-1-build head into scratchpad for the before run. (check: build exits 0, built 8830b4f22def)
3. Write test/builder/j24_save_room.mjs: enter Mickey's office, Save and quit to the title, Continue on a fresh page with storage, leave office, check Sheila's record back in the prototype frame and not in mickeys_office; run it on baseline dist and show it fails. (check: exit 1 on baseline, 2 checks red: escaped record still in mickeys_office at 126.52, 11.82)
4. Fix cause in src/game/mapstand.js: keep each person's town place on their own record (saved with people) instead of module memory; rebuild. (check: build exits 0, built 731d01b11f6e)
5. Run the new test on branch dist: passes. (check: exit 0, all 7 checks pass)
6. Rebuild baseline dist confirm test still fails (already from step 3), run A5 oracles on branch dist per README. (check: O1 to O4 pass on both seeds 1990 and 20261207, exit 0)
7. Write lane/REPORT.md and lane/HANDOFF.md; commit. (check: git diff --stat and hand-off first line; done)
8. Fix round 1: remove else branch, placeNow import and export per CRITIQUE; rebuild and rerun test and oracles; trim REPORT. (check: test exits 1 on stage-1-build and 0 on branch, O1 to O4 pass, diff only mapstand.js and test)

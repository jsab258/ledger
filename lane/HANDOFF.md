status: done

What I did: fixed the cause of Sheila being stranded after a save inside Mickey's. Each person's town place
is now stored on the person's own record (P.mapBack), so it is saved and restored with people; unstandRoom
restores it and clears mapRoom and mapBack. The old-save fallback and the src/routines.js export were removed
as the Claude check asked, so the change is only src/game/mapstand.js and the new test. Report trimmed.

What is next: none; the brief's done line is met.

Files that matter:
- src/game/mapstand.js (the fix)
- test/builder/j24_save_room.mjs (new check)
- lane/REPORT.md, lane/TASKS.md

Checks and results:
- New test on stage-1-build build (bda8bdbf9ced), seed 1990: exit 1, 2 checks fail (Sheila stays in
  mickeys_office at 126.52, 11.82 after leaving and an hour on).
- New test on branch build (663e2f6b23f7), seed 1990: exit 0, all 7 checks pass; her record after leaving
  equals the record before entering, mapRoom and mapBack cleared, still in the town frame an hour on.
- A5 oracles on branch build, seeds 1990 and 20261207: O1, O2, O3, O4 all pass, exit 0.

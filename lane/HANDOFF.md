status: done

What I did: fixed the cause of Sheila being stranded after a save inside Mickey's. The person's town place
was kept only in a module-level Map in src/game/mapstand.js and never saved; it is now stored on the person's
own record (P.mapBack) so it is saved and restored with people, and unstandRoom restores it and clears
mapRoom and mapBack. A routine-based fallback (placeNow) covers older saves that already have mapRoom but no
mapBack; placeNow is exported from src/routines.js for that. Added test/builder/j24_save_room.mjs.

What is next: none; the brief's done line is met. The slice is complete.

Files that matter:
- src/game/mapstand.js (the fix)
- src/routines.js (exports placeNow for the fallback)
- test/builder/j24_save_room.mjs (new check)
- lane/REPORT.md, lane/TASKS.md

Checks and results:
- New test on stage-1-build build (8830b4f22def), seed 1990: exit 1, 2 checks fail (Sheila stays in
  mickeys_office at 126.52, 11.82 after leaving and an hour on).
- New test on branch build (731d01b11f6e), seed 1990: exit 0, all 7 checks pass; her record after leaving
  equals the record before entering, mapRoom and mapBack cleared, still in the town frame an hour on.
- A5 oracles on branch build, seeds 1990 and 20261207: O1, O2, O3, O4 all pass, exit 0.

status: done

V01 slice 1, 12 December 2026. The six blocking faults J02 found (2, 3, 4, 5, 7, 10) are mended in
tools/lane/build/verify_mech.py, each with a selftest; faults 1 and 6 too; 8 and 9 stay as notes. The
selftest passes whole: 35 of 35 (about 13 s). cover_check.py gained --repo (its selftest 11 of 11 still
holds). The note (build/notes/VERIFY-MECH-NOTE.md) says what changed and why.

Replay, with copies under /home/claude/v01-* at the verifier's merge commit and the same build ids the
real sessions recorded (A6 308ba44864b4, C5 24b1aa03c480, A4 61725b1385a0, A5 68db394671b9):
- A6: c1 pass; c2 pass on both seeds; c3 pass (10 pass twice, route applied); c6 flagged on B-088 and
  B-089 with the cover check reading the copy's plan (641 lines, 0 failures); c7 flagged, all 12 rows with
  empty code homes, AX-07, AX-04 and 6.4 among them. 15.4 min for c1 to c3.
- C5: c1 pass; c2 flagged "judged: C5-O6, C5-O8", never failed (18.9 min); c3 flagged, not n/a, with
  LEDGER_ROUTE=P: 6 pass, route applied in the records, O3 and O4 pass on both seeds, O6 and O8 judged
  (16.4 min).
- A4 and A5: c1 pass, same builds as the real sessions.

Next: nothing for this job. The six are mended and the replay agrees with the verifier where J02 found
the script disagreed. Not replayed in this slice: A5's c2 and c3, and C5's c4 to c7; A5's c3 shape (route
in top-level records) is covered by the selftest and by A6's c3, which writes records the same way.

Files that matter: tools/lane/build/verify_mech.py, tools/lane/build/cover_check.py,
build/notes/VERIFY-MECH-NOTE.md, lane/REPORT.md. Commits on lane-V01: the mends, the route-invalid
refinement, the shell LEDGER_ROUTE line, the replay report and this hand-off.

Checks run: verify_mech.py --selftest 35 of 35; cover_check.py --selftest 11 of 11; commit_guard.sh
--selftest 8 of 8; the replay table in lane/REPORT.md.

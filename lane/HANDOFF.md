status: continue

V01 slice 1, 12 December 2026. The six blocking faults J02 found (2, 3, 4, 5, 7, 10) are mended in
tools/lane/build/verify_mech.py, each with a selftest; faults 1 and 6 too; 8 and 9 stay as notes. The
selftest passes whole: 35 of 35 (about 13 s). cover_check.py gained --repo (its selftest 11 of 11 still
holds). The note (build/notes/VERIFY-MECH-NOTE.md) says what changed and why.

What was replayed, with copies under /home/claude/v01-* at the verifier's merge commit and the same build
ids the real sessions recorded:
- A4 c1 pass; A5 c1 pass; A6 c1 pass, c2 pass on both seeds, c3 pass twice per seed; A6 c6 now reads the
  copy's plan through --repo (0 failures) and c7 flags all 12 rows with empty code homes, including
  AX-07, AX-04 and 6.4.
- C5 c1 pass; C5 c2 flagged "judged: C5-O6, C5-O8", never failed (18.9 min).
- C5 c3 was started last with LEDGER_ROUTE=P; its result is not in this hand-off.

Next: read /home/claude/v01-c5-c3.json when the run (background task bv7mwst4k) exits; put its c3 line
in lane/REPORT.md, then write the five readiness lines and set this hand-off to done if the replay is
as expected. If c3 failed for the script's own reason, mend it or say so.

Files that matter: tools/lane/build/verify_mech.py, tools/lane/build/cover_check.py,
build/notes/VERIFY-MECH-NOTE.md, lane/REPORT.md. Commits on lane-V01: the mends, the route-invalid
refinement, the shell LEDGER_ROUTE line.

Checks run: verify_mech.py --selftest 35 of 35; cover_check.py --selftest 11 of 11; commit_guard.sh
--selftest 8 of 8; the replay table in lane/REPORT.md.

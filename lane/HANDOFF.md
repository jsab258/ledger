status: continue

What I did. Read VERIFY-MECH-NOTE.md and verify_mech.py's help, then ran its selftest:
24 of 24 hold, about 10 s. Made the four copies the real verifiers checked, outside the job
copy: the bring-up merge commit with the stage-1-build head it merged as base. All four
built the same build ids the real sessions recorded (A4 61725b1385a0, A5 68db394671b9, A6
308ba44864b4, C5 24b1aa03c480), so the set-up is right. The brief's A6 commit, c1005b86,
is the heartbeat's state-only line, not the copy the verifier checked (c63ef37e6); the
literal reading is recorded in the report but is not the A6 replay. A6's check 1 is clean
on the real copy; check 6 fails on the script's own cover-check path; check 7 flags 5 rows
where Opus named 6 unhomed (3 caught, 3 missed, 2 extra); check 3 catches the failure: the
route-pick run has O2 false on seed 1990 at character 3,823, and a direct O2 route R on
seed 20261207 failed at character 1,053, the place Opus wrote, so the failing seed and
route move with the run and the load (the real verifier's was 20261207/R). A4 reached a
clean check 1, and its check 3 through the script passed ("route pick: 4 pass, route applied in
the records"). A5 reached a clean check 1 and its check 2 would
pass on both seeds: seed 1990's two runs in the script's own c2 had identical details, and
seed 20261207 was run twice directly (four oracles passing both times, details and records
identical). A5's check 3 run directly passes on both seeds with the route applied complete
in the records, but the script's own c3 run flagged it "no applied field" (1.5 min; fault
4). The machine's load (10 to 18 on four cores, other lanes
running the same
oracles) forced the stop before c4. C5's check 1 is clean and its check 3 is n/a ("the
runner takes no --route"), though the real verifier counted check 3; C5-O6
run directly returns "judge owed", so check 2 would fail a step the verifier passed. The
A4 and C5 full runs, and A6's c2, c4 and c5, did not finish.

What is next. On a quiet machine run the four commands in lane/REPORT.md to the end; the
A6 check 3 question is answered, so the full A6 run matters for its exact status after the
re-run and for checks 2, 4 and 5. Copy any new verdict files into lane/evidence/. Then decide
over the faults: 2 (judge-owed oracles fail), 3 (check 3 n/a where the route is inside the
oracle), 4 (check 3 blind to the route in the records) and 5 (cover check looks for
production/ in the trusted folder) block a Monday landing as it stands.

The files that matter. lane/REPORT.md (set-up table, commands, results so far, five lines);
lane/SCRIPT-FAULTS.md (five faults with repros and proposed fixes, and one note); the copies at
/home/claude/j02-A4, j02-A5, j02-A6, j02-C5; logs /home/claude/j02-*-run.log; verdict files
/home/claude/j02-*-verify.json.

The checks I ran and their results. Selftest 24 of 24. Four build ids match. Check 1 clean
on every real copy. A4 check 3 through the script: pass. A5 check 2 passes on both seeds (seed 1990 in the script's run, seed
20261207 twice directly); A5 check 3 passes both seeds with the route applied, but the
script's c3 flagged "no applied field" (1.5 min). A6 c7: flagged 5 of 12. A6 c6: failed on
cover_check path. A6
check 3: the route-pick run fails O2 on seed 1990 at 3,823; a direct route R on seed
20261207 fails at 1,053. C5 O6 direct:
pass false, "judge owed: no verdicts record (C5_VERDICTS)"; C5 check 3: n/a. A4 and C5
full runs, and A6 checks 2, 4 and 5: not finished in this slice.

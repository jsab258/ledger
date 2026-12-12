status: done

V02 slice 1, 12 December 2026. R10's findings 1 to 4 and the three selftests it named are mended in
tools/lane/build/verify_mech.py; 41 of 41 selftests hold (V01: 35). Check 3's route evidence now reads
every oracle's detail and the top-level records, any explicit not-applied decides, complete true counts
only where it describes the route, and every run on every seed must show it. The --only rerun id is the
O-number. Every failing run's detail is read, so a machine miss beside a judged one fails. Check 1 matches
the heartbeat's whole identities, names its commits by hash and file list, fails a builder's edit to
STATE.json before a later heartbeat, and reports a heartbeat commit touching another path without a
breach. The shell's LEDGER_ROUTE is kept out of check 2's plain runs.

Runs: C5 check 3 with the default pick (copy ab196f267, base 70f936da0, build 24b1aa03c480) was flagged,
not failed, in 11.5 min. Pick chose H for seed 1990, the harness refused it at minute 1053 because an hour
would pass the 1085 window, so O3 and O4 were "not valid for this run"; O6 and O8 were judged. A5 check 3
(copy 6e8783f66, base 88cb35548, build 68db394671b9) passed in 2.4 min: pick chose R and P, the route was
applied on both seeds and both runs, all four oracles passed twice. For C5 the verifier should name route
P, as V01 did.

Next: nothing for this job. R12 may check the diff. R10's conditions are met; the C5 default pick is not a
valid route for its S01 clock, which the script correctly flags rather than fails.

Files that matter: tools/lane/build/verify_mech.py, build/notes/VERIFY-MECH-NOTE.md, lane/REPORT.md.

Checks run: verify_mech.py --selftest 41 of 41 (about 21 s); cover_check.py --selftest 11 of 11;
commit_guard.sh --selftest 8 of 8; the two runs above, both building the real sessions' build ids.

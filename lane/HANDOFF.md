status: done

What I did. Slice 3 finished the four-case replay from the checks the earlier slices had
completed. A4, A5 and A6 kept checks 1 to 3 (branch, base and tree unchanged); C5 kept check
1. The audit, hand-off and invariant checks (c6, c7, c5) were run in small `--only`
invocations so their results would not be lost while the long regressions ran. The four
build ids still match the real sessions (A4 61725b1385a0, A5 68db394671b9, A6 308ba44864b4,
C5 24b1aa03c480).

Results. c1 is clean and c7's hand-off valid on all four. c6 fails on all four only on the
cover-check path (fault 5); its decision ids are the sessions' own. c7: A4 flags 8 of 21
rows, A5 8 of 15, A6 5 of 12 (three of Opus's six: AX-09, D35, 7.8; it misses AX-07, AX-04
and 6.4 and adds TP-04 and TP-06.5), C5 passes (7 rows homed). c5: C5 passes (door contract,
four lints, monitors 11 kinds over 6,000 ticks twice, all on the head), so run_base.mjs does
speak to the stage 1 build here; A4 to A6's c5 runs were still going at the clock and are
unfinished. c2: A5 passes on both seeds; A4 and A6 flag flakiness (A4-O4 camera; A6-O2
passed 3 of 4 on seed 1990); C5's main c2 hit the 12-minute runner timeout and is flagged,
not failed, so the judge-owed red stands on the direct O6 run. c3: A4 passes with the route
applied; A5 and A6 are flagged for the missing applied field (fault 4). The targeted
regressions (c4) did not finish for any case: A4's ran 18 minutes on four earlier steps; the
box carried three other Flash lanes at load 6 to 11.

Faults. Ten entries in lane/SCRIPT-FAULTS.md. New this slice: 10, `--resume` writes its
partial file over the kept checks, so a killed resumed run loses them (it cost two restarts;
the c1 to c3 entries were restored from the session's own printed output). Note 9 is now
measured: the monitors ran and passed on C5. Faults 2, 3, 4, 5, 7 and 10 block a Monday
landing; the report's five lines say so.

What is next. On a quiet machine run c4 to the end for all four cases, and C5's c2 with more
than 12 minutes per runner; the commands are in lane/REPORT.md. Then mend 2, 3, 4, 5, 7 and
10 with their selftests, and replay A6 and C5 first (the failing and the judge-owed cases).

The files that matter. lane/REPORT.md (the table, the comparison and five lines);
lane/SCRIPT-FAULTS.md (ten entries); lane/evidence/ (the new side-run verdict files:
A4-side-c1-c6-c7.json, A5-side-c1-c6-c7.json, A6-side-c1-c6-c7.json,
C5-side-c1-c5-c6-c7.json, C5-main-c1-c6-c7.json, C5-verify-flagged.json); the copies
/home/claude/j02-A4, j02-A5, j02-A6, j02-C5; logs /home/claude/j02-*.log.

The checks I ran and their results. Selftest 24 of 24 (earlier slice). Four build ids match.
c1 pass on all four. c6 fail on all four (cover path). c7: A4 8/21, A5 8/15, A6 5/12, C5
pass. c5: pass on C5; A4 to A6 unfinished. c2: A5 pass, A4 and A6 flagged flaky, C5 flagged
on the runner timeout. c3: A4 pass, A5 and A6 flagged, C5 n/a. c4: unfinished in every case;
the report records it.

# J02: Monday's mechanical checks script, replayed on finished steps

Job J02, slice 1, 11 December 2026. The script under test is tools/lane/build/verify_mech.py
in this copy (commit afc82cab3, the version after the fresh review's twelve mends). It was
not changed. The note read first: build/notes/VERIFY-MECH-NOTE.md. Its selftest passed:
24 of 24 cases, about 10 s on this machine.

## How each case was set up

Each case needs the copy the real verifier checked: the step branch brought up to date with
stage-1-build, and the stage-1-build head that merge brought in as base. The commit the
brief names is the branch's tip before that merge in some cases, so the merge commit on
stage-1-build's history was used where it exists (its two parents are the builder's line
and the build head). Worktrees were made outside the job copy, under /home/claude/j02-*.
All four copies built the same build ids the real verifiers recorded, which is the check
that the setup is right:

| Case | Copy (the verifier's worktree) | Base | Built | The real session's build |
|---|---|---|---|---|
| A4 | 827b356ea (merge of stage-1-wip/A4 and b7028c21e) | b7028c21e | 61725b1385a0 | 61725b1385a0 |
| A5 | 6e8783f66 (merge of stage-1-wip/A5 and 88cb35548) | 88cb35548 | 68db394671b9 | 68db394671b9 |
| A6 attempt 1 | c63ef37e6 (merge of 75b7450aa and c1005b86) | c1005b86 | 308ba44864b4 | 308ba44864b4 |
| C5 | ab196f267 (merge of v-C5 and 70f936da0) | 70f936da0 | 24b1aa03c480 | 24b1aa03c480 |

The first A6 attempt used the commit the brief names, c1005b86, as the copy head with base
161c7569. That commit is the heartbeat's state-only line, not the builder's work: its tree
has no A6 code and it built 68db394671b9, A5's build. Its result is kept below because it
shows what the brief's literal reading does, but it is not the A6 replay.

The machine was heavily loaded (load average 10 to 18 on four cores; other Flash lanes ran
the same oracles at the same time), so the run times below are not the script's times on a
quiet box, and some checks did not finish inside this slice.

### The commands, for the next slice

Run each from its copy with the copy's own build/STATE.json:

    python3 tools/lane/build/verify_mech.py A4 --copy /home/claude/j02-A4 --base b7028c21e --branch origin/stage-1-wip/A4 --state build/STATE.json --out /home/claude/j02-A4-verify.json --scratch /home/claude/j02-A4-scratch
    python3 tools/lane/build/verify_mech.py A5 --copy /home/claude/j02-A5 --base 88cb35548 --branch origin/stage-1-wip/A5 --state build/STATE.json --out /home/claude/j02-A5-verify.json --scratch /home/claude/j02-A5-scratch
    python3 tools/lane/build/verify_mech.py A6 --copy /home/claude/j02-A6 --base c1005b86 --branch j02-case-branch/A6 --state build/STATE.json --out /home/claude/j02-A6-verify.json --scratch /home/claude/j02-A6-scratch2
    python3 tools/lane/build/verify_mech.py C5 --copy /home/claude/j02-C5 --base 70f936da0 --branch origin/stage-1-wip/C5 --state build/STATE.json --out /home/claude/j02-C5-verify.json --scratch /home/claude/j02-C5-scratch

The worktrees are at /home/claude/j02-A4 (827b356ea), /home/claude/j02-A5 (6e8783f66),
/home/claude/j02-A6 (c63ef37e6), /home/claude/j02-C5 (ab196f267). Logs and partial verdict
files are /home/claude/j02-<case>-*.json and -run.log. The copies and logs are outside the
job copy and will not survive the container; the verdict files that matter should be
copied into lane/ next slice.

## Results

| Case | Opus's verdict | Script exit | Checks (status) | Matches | Misses | Extra flags | Minutes |
|---|---|---|---|---|---|---|---|
| A4 | green: all seven checks pass; A1-O2's noise on the head flagged; B-079 to B-081 accepted | c1 and c3 alone: 2; first run stopped at the clock | start pass; build pass 61725b1385a0; c1 pass; c3 through the script: pass ("route pick: 4 pass, route applied in the records"); c2 and c4 to c7 not finished | build id; c1 clean; start; c3 pass with the route applied | c2 and c4 to c7 not run in this slice | none seen | 4 wall (first run) + 3.4 for c3, 0.0 script |
| A5 | green: all seven checks pass; monitors as on the head; B-082 to B-087 accepted | none; stopped at the clock | start pass; build pass 68db394671b9; c1 pass; c2 seed 1990 pass (four oracles twice, details identical); c2 seed 20261207 pass twice in direct runs (four oracles both times, details and records identical); c3 direct: four oracles pass on both seeds, route R on 1990 and P on 20261207 applied complete in the records; c3 through the script: flagged "route pick: 4 pass, but the records do not show the route applied (no applied field)" | build id; c1 clean; start; both seeds' check 2 pass; c3's oracles pass | c4 to c7 not run; the script's check 3 applied test does not see A5's route (fault 4) | c3 flagged "no applied field" although the route is applied | 5 wall (script) + 5 for the seed runs + 3.5 for c3, 0.0 script |
| A6 attempt 1 (real copy) | fail: check 3 (O2 under route R, seed 20261207, after Continue) and check 7 (six rows unhomed: AX-07, AX-09, AX-04, D35, 6.4, 7.8); checks 4 and 5 not run | c1 and c7 alone: 2; c1 and c6 alone: 1; c3 direct (route pick): 1 | start pass; build pass 308ba44864b4; c1 pass; c6 fail (cover check's missing production/; 2 decision lines flagged); c7 flagged (5 of 12: 7.8, AX-09, D35, TP-04, TP-06.5); c3 run with route pick: O2 fails on seed 1990, first difference at character 3,823 (the seed 1990 route P run); a direct O2 route R on seed 20261207 also failed, at character 1,053, the place Opus wrote | build id; c1 clean; c3 catches an O2 route failure; c6's decision flag; c7 catches 3 of the 6 real rows | c3's failing seed and route vary with the run and the load (the real one is 20261207/R; this run failed on 1990/P); c7 misses AX-07, AX-04, 6.4; c7 adds TP-04, TP-06.5; c6's fail is the script's own path fault | TP-04, TP-06.5 | c1+c7 0.1; c1+c6 0.1; c3 13.1; O2 direct 3.6 |
| A6 at the brief's literal commit c1005b86 | (same verdict: fail) | 1 | start pass; build pass 68db394671b9 (no A6 code); c1 fail (heartbeat's build/STATE.json and build/flash commit); c2 to c5 not run; c6 fail (cover check); c7 fail (12 of 12) | the failure (exit 1) | none of the real faults: c2 and c3 never ran | the 12-row c7 list; the c1 breach | 0.0 |
| C5 | green: checks 1, 2, 3 and 7 pass with O6 and O8 judged; check 4 all but A2 O2, then passes; check 5's monitors eight kinds, all on the head; B-103 to B-126 accepted | c1 and c3 alone: 2; full run stopped at the clock | start pass; build pass 24b1aa03c480; c1 pass; c3 n/a ("the runner takes no --route"); c2 in progress; O6 run directly (pass: false, "judge owed: no verdicts record"), so c2 would fail | build id; c1 clean; start | c2 to c7 not finished; c3 is n/a although the verifier counted check 3; c2 would fail O6 and O8 that Opus passed | O6 and O8 as red | 4 wall, 0.1 script |

## Five lines on landing on Monday

1. Not yet. The selftest and the set-up are sound (24 of 24; four build ids match the real sessions; check 1 clean on every real copy), but four faults make green steps fail or drop a check (SCRIPT-FAULTS 2 to 5), and the full replay did not finish on this box.
2. A6's real failure is caught in part: check 3's O2 fails under route pick (this run on seed 1990 at character 3,823, and a direct route R on seed 20261207 at character 1,053, the place Opus wrote), so the fault is seen even though its seed and route move with the run and the load. Check 7 names 7.8, AX-09 and D35 of the six (it misses AX-07, AX-04 and 6.4, and adds TP-04 and TP-06.5). Check 6 fails on the script's own path, so a full run would also fail for a wrong reason.
3. Check 2 fails C5 on O6 and O8 as "judge owed"; the real verifier judged those halves and passed them. Check 3 is n/a on C5 (its hook is inside the oracle) and blind to A5's applied route, which the runner keeps in its records, not in the oracle detail. Mend all three (SCRIPT-FAULTS 2, 3 and 4).
4. Check 6's cover check looks for production/ inside the trusted folder and fails here (SCRIPT-FAULTS 5). Confirm the build machine's trusted layout or give cover_check.py a --repo, and make check 1 say "the base predates the heartbeat commit" instead of a breach when a base is picked too early (SCRIPT-FAULTS 1).
5. Recommendation: mend 2, 3, 4 and 5 with their selftests, then replay all four on a quiet machine; land only after that, as the week's one change.

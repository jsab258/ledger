# J02: Monday's mechanical checks script, replayed on finished steps

Job J02, 11 December 2026 (slice 3 of 3). The script under test is
tools/lane/build/verify_mech.py in this copy, commit afc82cab3 (the version after the fresh
review's twelve mends). It was not changed. The note was read first:
build/notes/VERIFY-MECH-NOTE.md. Its selftest passes here: 24 of 24, about 10 s.

## How each case was set up

Each case needs the copy the real verifier checked: the step branch brought up to date with
stage-1-build, and the stage-1-build head that merge brought in as base. The commit the
brief names is the branch's tip before that merge in some cases, so the merge commit on
stage-1-build's history was used where it exists (its two parents are the builder's line and
the build head). Worktrees were made outside the job copy, under /home/claude/j02-*. All
four copies built the same build ids the real verifiers recorded, which is the check that
the setup is right.

| Case | Copy (the verifier's worktree) | Base | Built | The real session's build |
|---|---|---|---|---|
| A4 | 827b356ea (merge of stage-1-wip/A4 and b7028c21e) | b7028c21e | 61725b1385a0 | 61725b1385a0 |
| A5 | 6e8783f66 (merge of stage-1-wip/A5 and 88cb35548) | 88cb35548 | 68db394671b9 | 68db394671b9 |
| A6 attempt 1 | c63ef37e6 (merge of 75b7450aa and c1005b86) | c1005b86 | 308ba44864b4 | 308ba44864b4 |
| C5 | ab196f267 (merge of v-C5 and 70f936da0) | 70f936da0 | 24b1aa03c480 | 24b1aa03c480 |

The brief's A6 commit, c1005b86, is the heartbeat's state-only line, not the builder's work:
its tree has no A6 code and it builds 68db394671b9, A5's build. The replay used the copy the
verifier actually checked (c63ef37e6); the literal reading is kept in evidence because it
shows check 1 failing on the heartbeat's own commit (fault 1).

## How the replays were run

The four commands are the ones in the previous slices' report. Checks 1 to 3 for A4, A5 and
A6 were kept from the earlier slices (branch, base and tree unchanged) under `--resume`; C5
kept only check 1. The box was shared with three other Flash lanes (load 6 to 11 on four
cores). The targeted regressions (c4) are the long part: A4's ran 18 minutes without
finishing its four earlier steps, C5's check 2 ran 24 minutes without finishing its eight
oracles, and the slice's clock ran out while they were still going. To keep the other
results, the audit, hand-off and invariant checks (c5, c6, c7) were run in small
`--only` invocations against the same copies and bases; each is labelled below.

The script's own `minutes` are per invocation and do not add across resumed or side runs, so
the table gives both the script's minutes and the wall time on this loaded box. C5's main run
reached check 2 and hit the 12-minute per-runner timeout there (a 24-minute invocation); its
other checks came from the side runs.

## Results

"Exit" is the exit the script returned for the invocation named in the row; where a case
was completed from several invocations, the verdict is the union and the row says so.

Opus's verdict is the verify session line in origin/stage-1-build's build/STATE.json:
hb-20261209-1148-verify (A4, green), hb-20261209-1743-verify (A5, green),
hb-20261209-1946-verify (A6 attempt 1, failed on checks 3 and 7) and hb-20261210-1350-verify
with hb-20261210-1449-verify (C5, green over two sessions). build/PROGRESS.md carries the
builders' ready-to-verify lines and the A6 failure note's push, not a separate verifier
verdict; its step details agree with those session lines.

| Case | Opus's verdict | Script exit | Flags | Matches | Misses | Extra flags | Minutes |
|---|---|---|---|---|---|---|---|
| A4 | green: all seven checks pass (52 min); build 61725b1385a0; A1-O2's town-step noise seen on the head too; B-079 to B-081 accepted | main replay cut in c4 (no exit); side runs c6+c7 = 1, c5 unfinished | c2 flagged: A4-O4 "camera never inside" passed 3 of 4 (flaky); c6 fail: cover check's missing production/ (fault 5), 3 new decision lines (B-069, B-079 to B-081), a data line naming a door; c7 flagged: 8 of 21 rows with no code home and no touched file naming them | build id; start; c1 clean; c3 pass ("route pick: 4 pass, route applied in the records"); c6's decision lines and data line are the ones Opus read; c7's hand-off valid | c4 (A1 to A4a regression) and c5 not finished; c6 cannot pass on this box | c2's O4 flake on a green step; c6's red is the script's own path, not the step's | script 29.5 for c1-c3 (earlier slice), 0.1 for c6+c7; wall 18+ in c4, unfinished |
| A5 | green: all seven checks pass (49 min); build 68db394671b9; B-082 to B-087 accepted | main replay cut in c4 (no exit); side c6+c7 = 1 | c3 flagged: "route pick: 4 pass, but the records do not show the route applied (no applied field)" although the route is applied (fault 4); c6 fail: cover check path, 6 new decision lines (B-069, B-082 to B-087), no data line; c7 flagged: 8 of 15 rows unhomed | build id; start; c1 clean; c2 pass on both seeds, four oracles twice, records identical; c6's decision lines are the ones Opus accepted; c7's hand-off valid | c4 (A1 to A4 regression) and c5 not finished | c3's flag on a correctly applied route; c6's red is the path | script 8.0 for c1-c3 (earlier slice), 0.1 for c6+c7; c4 unfinished |
| A6 attempt 1 | fail: check 3 (O2 under route R, seed 20261207, after Continue, 3 of 3 and 1 of 8 other runs) and check 7 (AX-07, AX-09, AX-04, D35, 6.4 save and load screens, 7.8 per-deed autosave with no code home); checks 4 and 5 not run | main replay cut in c4 (no exit); side c6+c7 = 1 | c2 flagged: seed 1990 flaky, A6-O2 passed 3 of 4; c3 flagged: "route pick: 5 pass, but the records do not show the route applied" (this run's route passed, so the real failure is not reproduced); c6 fail: cover check path, 2 new decision lines (B-088, B-089); c7 flagged: 5 of 12 rows (7.8, AX-09, D35, TP-04, TP-06.5) | build id; start; c1 clean; c2 catches O2's flakiness on the other seed; c7 catches AX-09, D35, 7.8 of Opus's six; c6's decision lines are the ones Opus read | c3 does not catch Opus's route R on 20261207 this run (fault 7: one route run); c7 misses AX-07, AX-04, 6.4; c4 and c5 not finished | c7 adds TP-04 and TP-06.5; c6's red is the path | script 29.1 for c1-c3 (earlier slice), 0.1 for c6+c7; c4 unfinished |
| C5 | green: checks 1, 2, 3 and 7 pass with O6 and O8 judged (12 keyframes, 120 colour-blind pictures); check 4 all but A2-O2 then passes; check 5's monitors eight kinds, all on the head; check 6 B-103 to B-126 accepted (58 + 13 min) | main replay 2 (flagged): c2 flagged, c3 to c7 budget; side c1+c5+c6+c7 = 2 | main: c2 flagged "crash: did not finish within 12 minutes" (the runner timeout, not a verdict); side: c6 fail on the cover path with 24 new decision lines (B-103 to B-126); c7 pass (7 rows homed, hand-off valid); c5 pass: door outputs 622 lines valid, four lints clean, monitors 11 breach kinds over 6,000 ticks twice, all on the head | build id; start; c1 clean; c6's 24 lines are exactly Opus's; c7's pass agrees with Opus; c5's clean pass agrees with Opus (the monitors did run here) | c2's O6 and O8 judged halves: a direct O6 run still reports `pass: false, "judge owed: no verdicts record"` (fault 2), so a completed c2 would fail a step Opus passed; c3 is n/a where Opus counted it (fault 3); c4 not run | c2's runner timeout is a flag on a green step and hides the judge-owed red; c6's red is the path | main 24.0; side 13.4 |

## Did the script find what Opus found, and did it flag what Opus passed?

- A4 and A5. Opus passed both. The script would fail both on c6, but on this box c6's red is
  the script's own missing production/ folder (fault 5), not the step. It also flags A4's
  O4 flakiness and A5's applied route (fault 4), neither of which Opus counted against the
  step. On the machine the note was written for (the whole repository in the trusted folder)
  c6 would pass; the other two flags still need the verifier's ruling.
- A6. Opus's failure is caught in part. c2 sees A6-O2 flake on seed 1990 (3 of 4) though the
  real failure was route R on seed 20261207; c3 on this run passed all five oracles under
  the picked route and only flagged the missing applied field, so the route failure was not
  reproduced (it did fail on a direct route R run at character 1,053 in an earlier slice, as
  recorded in SCRIPT-FAULTS 7). c7 finds three of Opus's six rows (AX-09, D35, 7.8), misses
  AX-07, AX-04 and 6.4, and adds TP-04 and TP-06.5. So the step still comes out "flagged",
  not "fail for the right reasons", and a one-route-run pass is not evidence the route is
  sound.
- C5. Opus passed it. The script fails c2 on O6 and O8 because their reports say "judge
  owed" with `pass: false` (fault 2), and marks c3 n/a because C5's runner takes no
  `--route` although the route lives inside O3 and O4 (fault 3). c7 passes, agreeing with
  Opus.
- Across the four: check 1 and the build ids match everywhere; the audit lines (c6's
  decision ids) and the hand-off check agree with the sessions; the failures that would
  change a step's status are the script's own path (c6) and its judge-owed and route
  handling (c2, c3).

## Faults in the script

Ten entries in lane/SCRIPT-FAULTS.md: seven faults and two notes from the earlier slices,
and one new fault from this slice (10, `--resume` erases the kept checks when its first
partial file is written, which cost this replay two restarts). The faults that block a
Monday landing as it stands are 2 (judge-owed oracle read as fail), 3 (check 3 n/a where the
route is inside the oracle), 4 (check 3 cannot see the route in the runners' records),
5 (check 6's cover check looks for production/ inside the trusted tools folder) and 10
(resume can destroy the record it is resuming from).

## Five lines on landing on Monday

1. Not ready. The selftest and the set-up are sound (24 of 24; four build ids match the real
   sessions; check 1 clean on every copy), but on real finished steps the script fails green
   steps for its own reasons (A4, A5, C5) and does not reproduce A6's route failure on this
   run (faults 2, 3, 4, 5 and 7).
2. Fix 2, 3, 4 and 5 with their selftests first; add 10, which is a data-loss path in
   `--resume`, and 7, which lets a single green route run stand as evidence.
3. The audit and hand-off checks are the strongest part: c6's decision ids and c7's rows
   agree with the sessions (C5's c7 passes; A6's c7 catches three of the six rows Opus
   failed). They should not be lost in the mend.
4. The targeted regressions (c4) did not finish on this shared box in any slice, and C5's
   check 2 needs more than 12 minutes per runner: a quiet machine and a longer runner
   timeout are needed before the script's own time and the route/c2 evidence are complete.
   C5's monitors did run and pass; A4 to A6's monitor half was cut at the clock.
5. Recommendation: mend 2, 3, 4, 5, 7 and 10 with selftests, replay A6 and C5 first on a
   quiet machine (the failing and the judge-owed cases), and land only after both agree with
   the verifier; otherwise Monday's one change would turn green steps red.

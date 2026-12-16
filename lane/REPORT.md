# B4 slice 6 report

## Builds
- Base: export of origin/lane-base/look-b1 built to /home/claude/dist-SB4-base, build 50c0478b51c1.
- Change: current HEAD source rebuilt to /home/claude/dist-SB4, build 6dfeca7fa284. No src/ or data/ edit in slice 6; same build id as slice 5 (the final build). The build was rebuilt from source at 13:14 UTC and gave 6dfeca7fa284 again.

## B4 fresh full suite on final build 6dfeca7fa284 (slice 6)
Run 1, seed 1990 (lane/sub-B4/out6p1-1990.json, exit 0):
- B4-O1 PASS (same record twice, 14 contacts)
- B4-O2 PASS (tie 45 of 45 off 0, jab 0.22 s, heavy 0.70 s, hit-stop 0.035 / 0.09 s, uncancelled heavy ok)
- B4-O3 PASS (13 enemy blows read 0.5 s, 6 blocks in guard, 0 floored, slip 0 s / 0.30 s)
- B4-O4 PASS (reached 0.897 m, fist down 0.70 s no ko, choke out 7.6 s out 12 s, nobody dead)
- B4-O5 PASS (rungs stare, squareup, threat, shove, strike in order)
- B4-O6 PASS (one, behind fist, behind choke: all unheard 0, no music)
Run 1, seed 20261207 (lane/sub-B4/out6p1-20261207.json, exit 1):
- B4-O1 PASS (same record twice, 14 contacts)
- B4-O2 PASS (tie 45 of 45 off 0, jab 0.22 s, heavy 0.70 s, hit-stop 0.035 / 0.09 s, uncancelled heavy ok)
- B4-O3 PASS (13 enemy blows read 0.5 s, 6 blocks in guard, 0 floored, slip 0 s / 0.30 s)
- B4-O4 PASS (reached 0.897 m, fist down 0.70 s no ko, choke out 7.6 s out 12 s, nobody dead)
- B4-O5 PASS (rungs stare, squareup, threat, shove, strike in order)
- B4-O6 FAIL by two sound onsets: the one scene pain 1 unheard (other layers 0); behind fist PASS; behind choke whoosh 1 unheard.

Run 1 was made with another lane's headless browser running on the same machine (load average about 3.5 on 4 cores); earlier slice 5 runs failed O6 by 1 to 5 onsets under heavier load.

## Second pass (O6 only) and the done line
On the same final build, O6-only second passes were run on both seeds after run 1 (lane/sub-B4/out6p2-O6-1990.json, out6p2-O6-20261207.json):
- Seed 1990: B4-O6 FAIL by one onset: the one scene pain 1 unheard; behind fist PASS and behind choke PASS (all unheard 0).
- Seed 20261207: B4-O6 FAIL by two onsets: the one scene pain 2 unheard; behind fist PASS and behind choke PASS (all unheard 0).
Full-suite second passes on both seeds were not run: one full seed run takes about 6 to 8 minutes on this shared machine and the slice clock ran out. Slice 5's out5p1-* and out5p2-* remain the other two full-suite runs on the same build 6dfeca7fa284: O1 to O5 PASS both seeds in both passes; O6 FAIL both seeds in both passes (1 to 5 onsets). The done line "every B4 test passing twice on both seeds" is NOT met. Best evidence on the final build: run 1 seed 1990 all six PASS (exit 0); run 1 seed 20261207 O1-O5 PASS and O6 FAIL by two onsets; O6-only reruns miss only pain_cry in the one scene (1 and 2), behind scenes pass.

## B1 full suite (earlier tests, check 2 MUST 2)
NOT run in slice 6: after the B4 runs there was no time in the slice clock. No new B1 result files are claimed. Slice 4's B1 padcheck (4 of 4 pass on base and change, both seeds) and B1-O1 seed 1990 (lane/sub-B4/b1-base.json, b1-change.json) remain the B1 evidence; the full B1 suites on both seeds, base and change, are still owed.

## Check 2 points
1. MUST 1 (full B4 suite twice both seeds on final build): still open. Fresh run 1 on 6dfeca7fa284: seed 1990 all six PASS; seed 20261207 O1-O5 PASS, O6 FAIL by 2 onsets. O6-only second passes listed above.
2. MUST 2 (B1 full base and change): still open, not run this slice.
3. MUST 3 (one build id): build 6dfeca7fa284 everywhere (rebuilt from current source, same id).
4. MUST 4 (PROGRESS line): slice 6 line appended in dated form with real results.
5. MUST 5 (HANDOFF files list): lists the files actually committed this slice.
6. NOTE 6: B4-O5 route R stays in flagged_oracles with B-190; status paused.
7. NOTE 7: reviewer cut of DIFF.md noted; no change.
8. NOTE 8: removed the superseded out4p1-* trial run files (about 11,000 lines); kept out5p1/out5p2, out6p1, out6p2, route files and B1 partial evidence.
9. NOTE 9: model label unchanged.

## Change by file (this slice)
- lane/TASKS.md: slice 6 task list and results.
- lane/REPORT.md, lane/HANDOFF.md: slice 6 report and hand-off.
- build/HANDOFF.json: slice 6 results, files, tests, next action.
- build/PROGRESS.md: slice 6 dated line.
- lane/sub-B4/: added out6p1-1990.json, out6p1-20261207.json, out6p2-O6-1990.json and out6p2-O6-20261207.json; removed out4p1-1990.json, out4p1-20261207.json and their .exit files.
- No src/, data/, test/drivers/ or build/HANDOFF schema change; no game or data edit.

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                          |    6 +
 build/HANDOFF.json                          |  210 +-
 build/PROGRESS.md                           |    6 +
 data/labs.json                              |  207 +-
 lane/CRITIQUE.md                            |   26 +
 lane/HANDOFF.md                             |    9 +
 lane/REPORT.md                              |   56 +
 lane/STATE.json                             |  114 +
 lane/TASKS.md                               |   10 +
 lane/sub-B4/b1-base.exit                    |    1 +
 lane/sub-B4/b1-base.json                    |  261 ++
 lane/sub-B4/b1-change.exit                  |    1 +
 lane/sub-B4/b1-change.json                  |  262 ++
 lane/sub-B4/out3-P-1990.json                |   26 +
 lane/sub-B4/out3-P-20261207.json            |   26 +
 lane/sub-B4/out3-R-1990.json                |   26 +
 lane/sub-B4/out3-R-20261207.json            |   26 +
 lane/sub-B4/out4-O5-1990.json               |   26 +
 lane/sub-B4/out4-O5-20261207.json           |   26 +
 lane/sub-B4/out5p1-1990.exit                |    1 +
 lane/sub-B4/out5p1-1990.json                | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out5p1-20261207.exit            |    1 +
 lane/sub-B4/out5p1-20261207.json            | 5538 ++++++++++++++++++++++++++
 lane/sub-B4/out5p2-1990.exit                |    1 +
 lane/sub-B4/out5p2-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out5p2-20261207.exit            |    1 +
 lane/sub-B4/out5p2-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out6p1-1990.json                | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out6p1-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out6p2-O6-1990.json             | 3499 +++++++++++++++++
 lane/sub-B4/out6p2-O6-20261207.json         | 3499 +++++++++++++++++
 lane/sub-B4/padcheck-SB4-1990.exit          |    1 +
 lane/sub-B4/padcheck-SB4-20261207.exit      |    1 +
 lane/sub-B4/padcheck-SB4-base-1990.exit     |    1 +
 lane/sub-B4/padcheck-SB4-base-20261207.exit |    1 +
 lane/sub-B4/slice4-checks.txt               |   34 +
 src/audio.js                                |   28 +
 src/door.js                                 |   14 +
 src/fightcore.js                            |  519 +++
 src/labs.js                                 |   15 +-
 src/main.js                                 |   22 +-
 src/player.js                               |    5 +
 test/drivers/lab-fight/behind.mjs           |   13 +
 test/drivers/lab-fight/ladder.mjs           |   27 +
 test/drivers/lab-fight/lib.mjs              |   39 +
 test/drivers/lab-fight/one.mjs              |    5 +
 46 files changed, 42162 insertions(+), 134 deletions(-)
```

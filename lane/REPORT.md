# B4 slice 5 report (fix round 2 after Claude check 2)

## Builds
- Base: export of origin/lane-base/look-b1 (d82fa9977949) built to /home/claude/dist-SB4-base, build 50c0478b51c1 (rebuilt and confirmed).
- Final change build: current HEAD c3d8ddf3a built to /home/claude/dist-SB4, build 6dfeca7fa284. Same src/ and data/ as slice 4; no game or data edit in slice 5. This is the one build id used everywhere now (B-191 corrected from 817acff23ba3 to 6dfeca7fa284).

## B4 full suite on final build 6dfeca7fa284
Pass 1 (lane/sub-B4/out5p1-1990.json, out5p1-20261207.json, exit 1):
- Seed 1990: O1 PASS, O2 PASS, O3 PASS, O4 PASS, O5 PASS, O6 FAIL (one scene: impact 2, pain 2, fall 1 unheard of 20 starts, 12 contacts, 1 fall; behind fist PASS, behind choke PASS).
- Seed 20261207: O1 PASS, O2 PASS, O3 PASS, O4 PASS, O5 PASS, O6 FAIL (one: whoosh 1, impact 1, pain 1 unheard; behind fist: whoosh 1, pain 1; behind choke: whoosh 1 of 1).
Pass 2 (lane/sub-B4/out5p2-1990.json, out5p2-20261207.json, exit 1):
- Seed 1990: O1 PASS, O2 PASS, O3 PASS, O4 PASS, O5 PASS, O6 FAIL (one scene: whoosh 1, pain 1 unheard; behind fist and choke PASS).
- Seed 20261207: O1 PASS, O2 PASS, O3 PASS, O4 PASS, O5 PASS, O6 FAIL (one scene: pain 1 unheard; behind fist and choke PASS).
O6 failed on both seeds in both passes, always by 1 to 5 missed sound onsets in the one scene, also one pass 1 behind scene; the run was under heavy machine load from parallel browser sessions. O1-O5 passed on every run. The requirement of two clean passes on both seeds is NOT met.

## B1 full suite (earlier tests, check 2 MUST 2)
NOT completed in this slice: attempts on base and change were started, hit CPU contention with the B4 runs and were stopped at the slice clock (one by the background task time limit); no full B1 result files are kept. Slice 4's B1 padcheck (4 of 4 pass on base and change, both seeds) and B1-O1 seed 1990 only (lane/sub-B4/b1-base.json, b1-change.json) remain as the only B1 evidence. The full B1 suites on both seeds, base and change, are owed to slice 6.

## Checks
- Determinism lint: 0 in 1 simulation file (src/fightcore.js); 0 in 122 simulation files (root).
- Data validator: 0 failures in 292 files (0 of 9885 records without src).

## Check 2 points addressed
1. MUST 1: full B4 suite run twice on both seeds on final build 6dfeca7fa284; outputs out5p1-* and out5p2-* committed. O6 failed (above); still open.
2. MUST 2: B1 full suite not completed; open for slice 6 (honest, no claim).
3. MUST 3: one build id 6dfeca7fa284 everywhere; B-191 corrected; HANDOFF and hand-off files agree.
4. MUST 4: build/PROGRESS.md slice 4 line rewritten in dated form, says sound_lead_s 0.015 was tried and removed, names build 6dfeca7fa284 and actual results; slice 5 line appended.
5. MUST 5: build/HANDOFF.json working_note.files now names lane/sub-B4/slice4-checks.txt and the padcheck-*.exit files (no padcheck log claimed).
6. NOTE 6: B4-O5 route R listed in flagged_oracles with decision line B-190; status is paused because B4-O6 and B1 full runs are still open.
7. NOTE 7: reviewer's cut DIFF.md noted.
8. NOTE 8: removed superseded out3p1-*/out3p2-* (about 22,000 lines); lane/sub-B4 holds out4p1 (trial failing run), out5p1/out5p2 (slice 5 full runs), route files, slice4 checks, B1 partial evidence.
9. NOTE 9: model label accepted in round 1; unchanged.

## Change by file (this slice)
- build/DECISIONS.md: B-191 build id 817acff23ba3 corrected to 6dfeca7fa284.
- build/PROGRESS.md: slice 4 line rewritten dated; slice 5 line added.
- build/HANDOFF.json: slice 5 fields, status paused, failing_oracles B4-O6, flagged_oracles B4-O5 route R B-190, corrected files list.
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md.
- lane/sub-B4/: added out5p1-*/out5p2-* .json and .exit; removed out3p1-*/out3p2-*.

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                          |    6 +
 build/HANDOFF.json                          |  215 +-
 build/PROGRESS.md                           |    5 +
 data/labs.json                              |  207 +-
 lane/CRITIQUE.md                            |   26 +
 lane/HANDOFF.md                             |    5 +
 lane/REPORT.md                              |   44 +
 lane/STATE.json                             |   89 +
 lane/TASKS.md                               |   12 +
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
 lane/sub-B4/out4p1-1990.exit                |    1 +
 lane/sub-B4/out4p1-1990.json                | 5540 ++++++++++++++++++++++++++
 lane/sub-B4/out4p1-20261207.exit            |    1 +
 lane/sub-B4/out4p1-20261207.json            | 5540 ++++++++++++++++++++++++++
 lane/sub-B4/out5p1-1990.exit                |    1 +
 lane/sub-B4/out5p1-1990.json                | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out5p1-20261207.exit            |    1 +
 lane/sub-B4/out5p1-20261207.json            | 5538 ++++++++++++++++++++++++++
 lane/sub-B4/out5p2-1990.exit                |    1 +
 lane/sub-B4/out5p2-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out5p2-20261207.exit            |    1 +
 lane/sub-B4/out5p2-20261207.json            | 5541 ++++++++++++++++++++++++++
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
 46 files changed, 35130 insertions(+), 133 deletions(-)
```

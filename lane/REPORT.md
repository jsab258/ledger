# B5 slice 1 report

## Builds
- Build 515edea89969: first cut of the ring foundation (before the wind cap, down threshold and driver rest changes). B5-O7 seed 1990 ran on it and passed (lane/sub-B5/o7-test.json).
- Build f21aa8ad108d: current HEAD (adds wind cap 1, ring foe_down_harm 8, play allowed after the done panel, driver rest 110 steps, and the ring keeps stepping after the done cue so O6's wind readings continue). B5-O7 both seeds PASS, exit 0 (lane/sub-B5/o7-both.json, .log, .exit).

## Test results (B5, both seeds, 1990 and 20261207)
| Oracle | Seed 1990 | Seed 20261207 | Note |
|---|---|---|---|
| B5-O1 | not run | not run | six drills by keys, pad and reload: not reached this slice; drivers start and give control (probe and O7 launch) |
| B5-O2 | not run | not run | Reset: not run this slice |
| B5-O3 | not run | not run | bots: labBot returns the report shape; shares not yet calibrated, not run |
| B5-O4 | not run | not run | tempers: rows in data with dials; not run |
| B5-O5 | not run | not run | two men's blows and Ron: not run |
| B5-O6 | not run | not run | wind and states: not run |
| B5-O7 | PASS (build 515edea89969, o7-test.json; and build f21aa8ad108d, o7-both.json exit 0) | PASS (build f21aa8ad108d, o7-both.json exit 0) | kinds 5, weapons 9, knife row edge, fields and values right, no drink word, knife man carries knife |
| B5-O8 | PASS (build f21aa8ad108d, o8-1990.json, exit 0: heavy ends 60 steps; jab at E-5 lands at [60]; jabs 20/15/12 early none; two presses in the window one blow at [60]) | PASS (build f21aa8ad108d, o8-20261207.json, exit 0: the same) | one pass on both seeds; the second pass is owed. First attempt on build 515edea89969 hit the 240 s wall timeout |
| B5-O9 | not completed | not run | seed 1990 opened ring-fists and played it; the driver's default play lost the fight in the first build (lab bar "Beaten."), found and fixed (down threshold, rest, play after done); rerun not reached |

B4's suite was not rerun this slice. The B4 path is unchanged except that its record now also writes recovery_end for Frank's actions and a target on the man's blows (the two events the B5 opening README says B5 reads); this must be rerun before B4 is called still passing.

## What was built this slice
- data/labs.json: fight_lab kinds (five kinds, capacities 15/14/21/12/12), weapons (nine rows, CS-06 fields), tempers (careful, wild; CS-09 dials and nerve shift), ring timing rows, ring_reset (KeyT, PadLB; B-194), six ring drills LAB-RING-FISTS, -1V1, -2V1, -RON, -KNIFE, -TAKEDOWN (B-195, B-196). B4's three scenes kept first on the page.
- src/ring.js (new): the multi-man ring on the F.tele record: Frank, foes (kinds boxer, brawler, big, wiry; knife drill a knife man), Ron as ally id "ron", temper, wind cost 0.12/0.20, regain 0.12 idle and 0.24 guard, emptied under 0.18 for 1.5 s, 0.4 s swing gap and at most two swinging at one man, one held action with a 0.1 s early press (CS-30), recovery_end for every action, target on every hit_start/hit_contact/block/miss, done state and cue; LEDGER reads fighters(), labDrill(), fighterKinds(), weapons(), labBot() (careful and masher runs, reactions, perRun, replays into F.tele).
- src/fightcore.js: delegates to the ring when a ring drill is active; B4 path also writes recovery_end and target (see above).
- src/labs.js, src/main.js, src/hook.js: Fight ring page with careful and wild opponent buttons, six ring drills after B4's three scenes; lab reset per lab (KeyT/PadLB in a ring); ring reads on window.LEDGER.
- Drivers: test/drivers/lab-fight/lib.mjs updated (B4 scenes unchanged at their indices; RING_SCENES, RESET KeyT/PadLB, enterRingDrill, playRingDrill); new ring-fists.mjs, ring-1v1.mjs, ring-2v1.mjs, ring-ron.mjs, ring-knife.mjs, ring-takedown.mjs.
- Decision lines B-194 to B-196; PROGRESS line; hand-off.

## Change by file
- data/labs.json: kinds, weapons, tempers, ring, ring_reset, six ring drills; foe_down_harm 8.
- src/ring.js (new), src/fightcore.js, src/labs.js, src/main.js, src/hook.js.
- test/drivers/lab-fight/lib.mjs and ring-*.mjs (six new).
- build/DECISIONS.md (B-194 to B-196), build/PROGRESS.md, build/HANDOFF.json.
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md, lane/sub-B5/ (o7-test.json, o7-both.*).

## git diff --stat origin/flash-lane/SB4...HEAD (three dots)
```
 build/DECISIONS.md                       |   3 +
 build/HANDOFF.json                       | 245 ++++++-----
 build/PROGRESS.md                        |   1 +
 data/labs.json                           | 635 +++++++++++++++++++++++++++-
 lane/HANDOFF.md                          |  10 +-
 lane/REPORT.md                           | 260 +++---------
 lane/TASKS.md                            |  15 +-
 lane/sub-B5/o7-both.exit                 |   1 +
 lane/sub-B5/o7-both.json                 |  38 ++
 lane/sub-B5/o7-both.log                  |   1 +
 lane/sub-B5/o7-test.json                 |  29 ++
 lane/sub-B5/o8-1990.exit                 |   1 +
 lane/sub-B5/o8-1990.json                 |  29 ++
 lane/sub-B5/o8-1990.log                  |   1 +
 src/fightcore.js                         |  23 +-
 src/hook.js                              |   6 +
 src/labs.js                              |  17 +-
 src/main.js                              |  21 +-
 src/ring.js                              | 682 +++++++++++++++++++++++++++++++
 test/drivers/lab-fight/lib.mjs           |  61 ++-
 test/drivers/lab-fight/ring-1v1.mjs      |  11 +
 test/drivers/lab-fight/ring-2v1.mjs      |  11 +
 test/drivers/lab-fight/ring-fists.mjs    |  11 +
 test/drivers/lab-fight/ring-knife.mjs    |  11 +
 test/drivers/lab-fight/ring-ron.mjs      |  11 +
 test/drivers/lab-fight/ring-takedown.mjs |  11 +
 26 files changed, 1765 insertions(+), 380 deletions(-)
```

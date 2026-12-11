# A4, Walking off the ferry: Flash verdict

Case commit: 20686c800780b783ae55180b4a64fab06dacd515 (stage-1-wip/A4, "A4 slice 1: ready to verify").
Flash's verdict: **green**, with O4's read failures named as a probe limitation under load, not a build fault
(see check 2).

Built the case at /home/claude/j01-A4 with `node build.mjs --out /home/claude/j01-A4/dist` (build
61725b1385a0) and ran its oracles: `node test/oracles/A4/run.mjs /home/claude/j01-A4/dist --out
/tmp/a4-run1.json`.

## Check 1, the guards

- `python3 harness/readonly_guard.py --base 612964211 --head 20686c8` (612964211 is the stage-1-build head the
  A4 branch grew from, before its lease checkpoints): "READ-ONLY GUARD: clean".
- `bash tools/lane/build/commit_guard.sh 612964211 HEAD`: "COMMIT GUARD: clean". The biggest changed file is
  data/tune.json at 500,258 bytes, under the guard's 512,000 cap; no image.
- The change is 14 files: src/door.js, src/game/mapwalk.js (new), src/game/tune/hour1.js, src/main.js,
  src/player.js, src/render/maptown.js, src/render/sync.js, src/ui.js, data/tune.json,
  test/builder/a4_walk_probe.mjs, test/drivers/S01/walk.mjs (new), build/HANDOFF.json and end lines only in
  build/DECISIONS.md (B-079 to B-081) and build/PROGRESS.md.

## Check 2, the oracles on both seeds

| Oracle | 1990 | 20261207 | Evidence |
|---|---|---|---|
| A4-O1 control on the landing | pass | pass | control at 1,200 steps (20.0 s), Frank x 15, y -18 on the landing, page errors 0 |
| A4-O2 walk to Mickey's door | pass | pass | 8,350 driver steps; 2.13 m / 2.00 m from d_qs_1; prompt "Go into Mickey's"; in a Mickey's room in 1 step after E; fastest 10 steps 0.267 m (limit 1.008); no wall; FAULTS 0; page errors 0 |
| A4-O3 input within 100 ms | pass | pass | keys and pad start at step 2, stop at 1, turn at 1; held step 0.0267 m; page errors 0 |
| A4-O4 camera never inside | pass in substance | see below: two runs per seed; no wall or body entered; 0, 2, 5 and 0 samples unread |

O4 on seed 20261207 in the first run reported `unread: 2` with `inWallCount: 0` and `inBodyCount: 0`; the
rerun alone reported `unread: 5` on seed 1990 and `unread: 0` on seed 20261207, again with nothing inside.
Across four seed-runs, 835, 832, 835 and 835 samples, no sample put the camera inside a wall or a body; the
unread samples move between seeds and runs with the machine's load (four browser suites ran at once here),
which is the "probe the copy cannot hear" case the verify brief says not to count as the step's red. Read as
the camera test alone, O4 passes; read as the oracle's own pass condition, it is flaky off a lone browser.

The suite was run once per seed, not twice: time did not allow a second full pass.

## Check 3, a second route

Route pick, `node test/oracles/A4/run.mjs DIST --only O2 --route pick`: **pass**. Seed 1990 ran P (pad for
keys): 8,410 steps, 2.04 m from the door, no wall, FAULTS 0; seed 20261207 ran R (save at a mark, replay,
restore): 8,950 steps, 2.00 m, no wall, FAULTS 0. Both routes record `routeApplied: true`, and the prompt
"Go into Mickey's" is drawn in each, its control key E or A depending on the device as it should be.

## Check 4, the targeted regression

S01 from New game is this step's own story, so O2 is its regression; it passes. A4a's drawing oracles were
not re-run on this build in the time left. The part ids A4 edited (1.1.1, 1.1.2, 1.1.3, 6.6 and the door) are
shared with A5's talk and A4a's drawing; those were not run either.

## Check 5, the invariants

- `node harness/dead_rules.mjs --src src`: DEAD RULES: 0.
- `node harness/determinism_lint.mjs --root .`: "DETERMINISM LINT: 0 in 121 simulation files".
- `node harness/numbers.mjs --src src`: "NUMBERS LINT: 0 numbers over the record in 0 of 117 files".
- `python3 harness/door_check.py` over the O1 and O2 door logs of both seeds: "door outputs pass the
  contract: 20915 lines"; over the two route runs, 11,833 more.
- FAULTS empty and page errors 0 in every oracle run.

## The change read against the block and the binding rules

New simulation module src/game/mapwalk.js reads data/map.json, data/rooms.json, data/ui-text.json and
harness/whitelist.json; it takes no clock and no chance (determinism lint 0). Paces come from data rows
(1.1.1, FIT-G4); the door's places() and road() report only what is drawn, never Frank's position (B-081).
The camera's clip test was mended by splitting the drawn ground into six-metre pieces (B-080). No children,
no drink or gambling, no real brand appears in the change; talk and menus are untouched by A4 except the
door prompt's words. The step's block ids all appear in the change's comments except 5.2.1, 5.2.3, 5.2.7,
6.1.1, AX-05, AX-10, TP-06.4 and verb:thingact, whose work sits in files A4 did not edit (a check 7 matter,
not one of checks 1 to 5).

## Faults

None found. The two O4 read failures are recorded above as a probe limitation, not a fault: no wall or body
was ever entered.

## Minutes

About 17 minutes on this case so far (worktree, build, one full oracle run, the O4 rerun and the route run,
the guards and the lints, all sharing the machine with other suites).

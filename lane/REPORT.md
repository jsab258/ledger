# B4 slice 1 report

## Build and checks
- Build: node build.mjs --out /home/claude/dist-SB4 -> ledger.js 8259 KB, build b6e81eae34f1 (after B-188 fix). Runs below were on build 1d36ddfa465f unless named.
- data validator: 0 failures in 292 files.
- determinism lint: not runnable here (sparse copy lacks tools/lane/prototype/project/node_modules/acorn).

## Results by oracle and seed (build 1d36ddfa465f unless named)
- B4-O1 seed 1990: PASS (record, track and end identical twice; 14 player contacts; every press accepted).
- B4-O2 seed 1990: PASS (45 presses tied at offset 0; every blow starts at input; jab 0.22 s and hit-stop 0.035 s; heavy 0.70 s and hit-stop 0.09 s; uncancelled heavy lands, no guard-up in its wind-up).
- B4-O3 seed 1990: PASS (13 enemy blows read 0.5 s ahead; 6 blocks in the guard window; Frank never floored; slip answer 0 s, length 0.30 s).
- B4-O4 seed 1990 (build 6c0de7eef32b standalone): PASS (fist from behind reached 0.897 m, knock-down 0.70 s, no ko, nobody dead; choke out 7.6 s, out for 12 s, nobody dead).
- B4-O5 seed 1990: PASS (deeds stare, squareup, threat, shove, strike in order; driverError null).
- B4-O6 seed 1990 (build 1d36ddfa465f): FAIL. one scene: unheard impact 2, pain 3, fall 1 (starts 20, contacts 12, falls 1; heardMs 0 then gone behind a blocked frame); behind fist: PASS; behind choke: counts all 0 (no start or fall in fineT; the ko fell in the last 0.5 s before loop stop). Fixed in build b6e81eae34f1 (sound hold 1.0 s with tail 0.12 in audio.js rowSound; choke start emits hit_start + whoosh in startChoke, B-188); not yet rerun.
- Seed 20261207: not run. Second route P/R: not run. Twice on both seeds: not yet met.

## Change by file
- src/fightcore.js (new): the fight core, scene start, timings, guard/slip/block, ladder acts, grab/choke behind, sounds, record at F.tele, key/mouse/pad routing.
- src/audio.js: rowSound(id) plays data/sounds.json group fight recipes by row id with ledgerSound; layers held at least 1.0 s with tail 0.12.
- src/door.js: door.press takes device mouse, MouseLeft/MouseMiddle/MouseRight, mousedown on #c and mouseup on window.
- src/player.js: routes core keys/mouse before labKey; keyup releases; mouse button handling bypasses the old fight while core active.
- src/main.js: imports and hooks labfight/labfightback, coreStep in the lab branch, core cue in labDraw, startLabFight/stopLabFight on drill start and title, pad buttons to core.
- src/labs.js: Labs menu Fight ring button; fightLabHTML; walkingLabHTML filtered to LAB-WALK.
- data/labs.json: LAB-FIGHT built true; fight_lab timing, sound_hold_s/sound_tail_share, three scenes; LAB-FIGHT-ONE/BEHIND/LADDER drills and feel rows; open point.
- test/drivers/lab-fight/lib.mjs, one.mjs, behind.mjs (CHOKE), ladder.mjs (default): scene drivers by keys steering on the screen.
- build/DECISIONS.md: B-186, B-187, B-188. build/PROGRESS.md: two lines.

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                |   3 +
 build/HANDOFF.json                | 199 ++++++---------
 build/PROGRESS.md                 |   2 +
 data/labs.json                    | 303 ++++++++++++++++++++--
 lane/HANDOFF.md                   |   3 +
 lane/REPORT.md                    |  43 ++++
 lane/TASKS.md                     |  12 +
 src/audio.js                      |  28 ++
 src/door.js                       |  14 +
 src/fightcore.js                  | 519 ++++++++++++++++++++++++++++++++++++++
 src/labs.js                       |  15 +-
 src/main.js                       |  22 +-
 src/player.js                     |   5 +
 test/drivers/lab-fight/behind.mjs |  13 +
 test/drivers/lab-fight/ladder.mjs |  27 ++
 test/drivers/lab-fight/lib.mjs    |  39 +++
 test/drivers/lab-fight/one.mjs    |   5 +
 17 files changed, 1107 insertions(+), 145 deletions(-)
```

# B4 slice 3 report

## Builds and checks
- Build de44de8c1675: node build.mjs --out /home/claude/dist-SB4 (ledger.js 8260 KB). All slice 3 runs below are on it.
- data validator: 0 failures in 292 files (0 of 9885 records without src).
- determinism lint: not runnable in this sparse copy (tools/lane/prototype/project/node_modules/acorn missing).
- B1 walking tests: not run (base lane-base/look-b1 has B1 in progress, not green).

## Oracle results, pass 1, build de44de8c1675 (both seeds)
- B4-O1 seed 1990: PASS (same record, track and end twice; 14 player contacts; failedPress null).
- B4-O2 seed 1990: PASS (tie off 0, 45 of 45; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 1990: PASS (13 enemy blows read 0.5 s; 6 blocks in guard; 0 floored in guard; slip answer 0 s, length 0.3 s).
- B4-O4 seed 1990: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out 12 s, grab yes, nobody dead).
- B4-O5 seed 1990: PASS (five rungs in order: stare, squareup, threat, shove, strike).
- B4-O6 seed 1990 scene one: PASS (counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 1990 scene behind: PASS (counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 1990 scene behind: PASS (counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0}; unheard all 0; music none).
- B4-O1 seed 20261207: PASS (same record, track and end twice; 14 player contacts; failedPress null).
- B4-O2 seed 20261207: PASS (tie off 0, 45 of 45; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 20261207: PASS (13 enemy blows read 0.5 s; 6 blocks in guard; 0 floored in guard; slip answer 0 s, length 0.3 s).
- B4-O4 seed 20261207: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out 12 s, grab yes, nobody dead).
- B4-O5 seed 20261207: PASS (five rungs in order: stare, squareup, threat, shove, strike).
- B4-O6 seed 20261207 scene one: PASS (counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 20261207 scene behind: PASS (counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 20261207 scene behind: PASS (counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0}; unheard all 0; music none).

## Oracle results, pass 2, build de44de8c1675 (both seeds)
- B4-O1 seed 1990: PASS (same record, track and end twice; 14 player contacts; failedPress null).
- B4-O2 seed 1990: PASS (tie off 0, 45 of 45; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 1990: PASS (13 enemy blows read 0.5 s; 6 blocks in guard; 0 floored in guard; slip answer 0 s, length 0.3 s).
- B4-O4 seed 1990: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out 12 s, grab yes, nobody dead).
- B4-O5 seed 1990: PASS (five rungs in order: stare, squareup, threat, shove, strike).
- B4-O6 seed 1990 scene one: PASS (counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 1990 scene behind: PASS (counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 1990 scene behind: PASS (counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0}; unheard all 0; music none).
- B4-O1 seed 20261207: PASS (same record, track and end twice; 14 player contacts; failedPress null).
- B4-O2 seed 20261207: PASS (tie off 0, 45 of 45; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 20261207: PASS (13 enemy blows read 0.5 s; 6 blocks in guard; 0 floored in guard; slip answer 0 s, length 0.3 s).
- B4-O4 seed 20261207: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out 12 s, grab yes, nobody dead).
- B4-O5 seed 20261207: PASS (five rungs in order: stare, squareup, threat, shove, strike).
- B4-O6 seed 20261207 scene one: PASS (counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 20261207 scene behind: PASS (counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1}; unheard all 0; music none).
- B4-O6 seed 20261207 scene behind: PASS (counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0}; unheard all 0; music none).

## Routes (O5, build de44de8c1675)
- O5 route P seed 1990: PASS (rungs 5: stare, squareup, threat, shove, strike; driverError None; why None).
- O5 route P seed 20261207: PASS (rungs 5: stare, squareup, threat, shove, strike; driverError None; why None).
- O5 route R seed 1990: PASS (rungs 5: stare, squareup, threat, shove, strike; driverError None; why None).
- O5 route R seed 20261207: PASS (rungs 5: stare, squareup, threat, shove, strike; driverError None; why None).
- Route notes: route P maps the driver's keys to the stubbed pad and O5 passes on both seeds (pad presses in the driver start). Route R's mark (156 on seed 1990, 215 on seed 20261207, replay 120) lies beyond the drivers' start ticks (24; 41 with the ladder default), so route R is not applied and O5 passes only because O5 does not judge the applied flag; decision line B-190 asks the verifier to pick route P or amend the B4 oracle mark window.

## Change by file (whole branch since lane-base/look-b1)
- src/fightcore.js (new): fight core, scenes, timings, guard/slip/block, ladder acts, grab/choke behind, sounds, record at F.tele, key/mouse/pad routing.
- src/audio.js: rowSound(id) plays data/sounds.json group fight recipes by row id with ledgerSound; hold 1.0 s, tail 0.12, lead 0.015 s (B-188, B-189).
- src/door.js: door.press takes device mouse, MouseLeft/MouseMiddle/MouseRight.
- src/player.js: core keys/mouse routed before labKey/old fight; keyup releases.
- src/main.js: labfight/labfightback hooks, coreStep, core cue, startLabFight/stopLabFight, pad buttons to core.
- src/labs.js: Labs menu Fight ring button and page; walking drills filtered to LAB-WALK.
- data/labs.json: LAB-FIGHT built, fight_lab timing/sounds/scenes, three LAB-FIGHT drills and feel rows (sound_lead_s added B-189, sound_hold_s/sound_tail_share B-188).
- test/drivers/lab-fight/{lib,one,behind,ladder}.mjs: scene drivers by keys on the screen; behind CHOKE; ladder default Q/R cues then left mouse.
- build/DECISIONS.md: B-186 to B-189 from slices 1 and 2; B-190 added in slice 3 (route R mark falls outside the driver's start; no padding).
- build/HANDOFF.json: slice 3 ready to verify hand-off.
- lane/: TASKS.md, REPORT.md, HANDOFF.md, sub-B4 oracle output JSONs (out3p1 and out3p2 both seeds, out3-P and out3-R O5).

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
build/DECISIONS.md                                 |    5 +
 build/HANDOFF.json                                 |  202 +-
 build/PROGRESS.md                                  |    2 +
 data/labs.json                                     |  303 +-
 lane/HANDOFF.md                                    |    3 +
 lane/REPORT.md                                     |   76 +
 lane/STATE.json                                    |   56 +
 lane/TASKS.md                                      |    9 +
 lane/sub-B4/out-1990.json                          | 5541 ++++++++++++++++++++
 lane/sub-B4/out-20261207.json                      | 5541 ++++++++++++++++++++
 lane/sub-B4/out-P-1990.json                        |   26 +
 lane/sub-B4/out-P-20261207.json                    |   26 +
 lane/sub-B4/out-R-1990.json                        |   26 +
 lane/sub-B4/out-R-20261207.json                    |   26 +
 lane/sub-B4/out-fix-1990.json                      | 3498 ++++++++++++
 lane/sub-B4/out-fix-20261207.json                  | 3499 ++++++++++++
 lane/sub-B4/out2-1990.json                         | 5541 ++++++++++++++++++++
 lane/sub-B4/out2-20261207.json                     | 5541 ++++++++++++++++++++
 production/lane/openings/B4/OPENING.md             |   73 +
 .../lane/openings/B4/test/oracles/B4/README.md     |  141 +
 .../lane/openings/B4/test/oracles/B4/b4lib.mjs     |  461 ++
 .../lane/openings/B4/test/oracles/B4/run.mjs       |  111 +
 src/audio.js                                       |   28 +
 src/door.js                                        |   14 +
 src/fightcore.js                                   |  519 ++
 src/labs.js                                        |   15 +-
 src/main.js                                        |   22 +-
 src/player.js                                      |    5 +
 test/drivers/lab-fight/behind.mjs                  |   13 +
 test/drivers/lab-fight/ladder.mjs                  |   27 +
 test/drivers/lab-fight/lib.mjs                     |   39 +
 test/drivers/lab-fight/one.mjs                     |    5 +
 32 files changed, 31246 insertions(+), 148 deletions(-)
```

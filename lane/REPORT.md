# B4 slice 2 report

## Builds and checks
- Build b6e81eae34f1: node build.mjs --out /home/claude/dist-SB4 (ledger.js 8259 KB). All slice 2 runs below are on it unless named.
- Build de44de8c1675: after B-189 (sound_lead_s 0.015 s in data/labs.json and src/audio.js rowSound). O6-only rerun results at the end.
- data validator: 0 failures in 292 files.
- determinism lint: not runnable in this sparse copy (tools/lane/prototype/project/node_modules/acorn missing).
- B1 walking tests: not run (base lane-base/look-b1 has B1 in progress, not green).

## Oracle results, pass 1, build b6e81eae34f1 (both seeds)
- B4-O1 seed 1990: PASS (same record, track and end twice; 14 player contacts; 45 of 45 presses tied; failedPress null).
- B4-O1 seed 20261207: PASS (same twice; 14 contacts; failedPress null).
- B4-O2 seed 1990: PASS (tie off 0, 45 of 45; jab 0.22 s, heavy 0.70 s; hit-stop 0.035/0.09 s; uncancelled heavy hit_contact at 6.70 s, no guard-up in its wind-up).
- B4-O2 seed 20261207: PASS (same values).
- B4-O3 seed 1990: PASS (13 enemy blows read 0.5 s; 6 blocks in guard; 0 floored in guard; slip answer 0 s, length 0.30 s).
- B4-O3 seed 20261207: PASS (same values).
- B4-O4 seed 1990: PASS (fist reached 0.897 m, knockdown 0.70 s, no ko, nobody dead; choke out 7.6 s, out 12 s, nobody dead).
- B4-O4 seed 20261207: PASS (same values).
- B4-O5 seed 1990: PASS (five rungs in order: stare, squareup, threat, shove, strike).
- B4-O5 seed 20261207: PASS (same five rungs).
- B4-O6 seed 1990: PASS (one: starts 20, contacts 12, enemyBlows 13, blocks 7, slips 1, falls 1, unheard all 0; behind fist pass; behind choke pass; no music).
- B4-O6 seed 20261207: PASS (same counts, unheard all 0; behind fist and choke pass; no music).

## Oracle results, pass 2, build b6e81eae34f1 (both seeds)
- B4-O1 seed 1990: PASS (same twice, 14 contacts). Seed 20261207: PASS (same twice, 14 contacts).
- B4-O2 seed 1990: PASS (tie 45 of 45, timings as above). Seed 20261207: PASS.
- B4-O3 seed 1990: PASS (reads 0.5 s, blocks 6, floored 0, slip 0 s / 0.30 s). Seed 20261207: PASS.
- B4-O4 seed 1990: PASS (fist knockdown 0.70 s, choke out 7.6 s / out 12 s, no death). Seed 20261207: PASS.
- B4-O5 seed 1990: PASS (five rungs). Seed 20261207: PASS.
- B4-O6 seed 1990: PASS (unheard all 0, behind fist and choke pass, no music).
- B4-O6 seed 20261207: FAIL (one scene: 1 of 12 impacts unheard, all other layers 0; behind fist and choke pass). Cause: the 1.0 s hold let a new hit_light first read at the same heardMs as the previous read, so the onset rule missed it. Fixed in B-189 (sound lead 0.015 s), build de44de8c1675; O6 rerun below.

## Routes
- O5 route P seed 1990: PASS (pad presses: PadDown 5, PadA 3, PadLT 1, PadRT 3, PadX 1).
- O5 route P seed 20261207: PASS (pad presses).
- O5 route R seed 1990: PASS (rungs five), but the route mark (60 to 600 steps) was never reached: the driver start ticked 24 steps and the ladder climb 5, so perturb applied no save/restore (complete false). Owed to the verifier.
- O5 route R seed 20261207: PASS (same; route not applied).

## Change by file (whole branch since lane-base/look-b1)
- src/fightcore.js (new): fight core, scenes, timings, guard/slip/block, ladder acts, grab/choke behind, sounds, record at F.tele, key/mouse/pad routing.
- src/audio.js: rowSound(id) plays data/sounds.json group fight recipes by row id with ledgerSound; hold 1.0 s, tail 0.12, lead 0.015 s (B-188, B-189).
- src/door.js: door.press takes device mouse, MouseLeft/MouseMiddle/MouseRight.
- src/player.js: core keys/mouse routed before labKey/old fight; keyup releases.
- src/main.js: labfight/labfightback hooks, coreStep, core cue, startLabFight/stopLabFight, pad buttons to core.
- src/labs.js: Labs menu Fight ring button and page; walking drills filtered to LAB-WALK.
- data/labs.json: LAB-FIGHT built, fight_lab timing/sounds/scenes, three LAB-FIGHT drills and feel rows (sound_lead_s added B-189).
- test/drivers/lab-fight/{lib,one,behind,ladder}.mjs: scene drivers by keys on the screen; behind CHOKE; ladder default Q/R cues then left mouse.
- build/DECISIONS.md: B-186, B-187, B-188, B-189. build/PROGRESS.md: two lines.
- lane/: TASKS.md, REPORT.md, HANDOFF.md.

## O6 rerun on B-189 build de44de8c1675 (O6-only, both seeds)
- B4-O6 seed 1990: PASS (one: starts 20, contacts 12, enemyBlows 13, blocks 7, slips 1, falls 1, unheard all 0; behind fist pass; behind choke pass; no music).
- B4-O6 seed 20261207: PASS (same counts, unheard all 0; behind fist and choke pass; no music).

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                |   4 +
 build/HANDOFF.json                | 202 ++++++---------
 build/PROGRESS.md                 |   2 +
 data/labs.json                    | 303 ++++++++++++++++++++--
 lane/HANDOFF.md                   |   3 +
 lane/REPORT.md                    |  56 ++++
 lane/STATE.json                   |  34 +++
 lane/TASKS.md                     |   9 +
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
 18 files changed, 1152 insertions(+), 148 deletions(-)
```

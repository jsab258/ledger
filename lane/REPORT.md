# SC6 slice 8 report

Status: continue. Slice 8 tried grade contrast on the five views and found what the day's oracles allow: a day-wide contrast gain (1.08 with a spell gain 1.07) raised the spreads toward F01's (landing-grey 42.2, landing-bright 52.2, landing-rain 39.4, Mickey's front grey 46.3, bright 47.0) but broke C6-O1 and C6-O5 on both seeds, because their 6 m magenta probe laid on the road read 0.24% (O1) and 0.19 to 0.24% (O5 control) of the picture under 0.5%: AgX desaturates the saturated bright probe under raised day contrast (the same source with contrast 1.0 passed C6-O1 both seeds, build 82167d725a13). The day-wide gain was removed; the grade contrast now rises only in a bright spell (`look.spell_contrast_gain` 1.12) and damp outdoor ground is darkened a little (`look.wet_ground_dark` 0.72, `grime.js` GROUND_A). On final build 477cd419f9d3 the bright frames gain spread (landing-bright 51.2 against F01's 52.9, Mickey's front bright 46.0 against F01's 58.2; slice 7: 46.4 and 42.0) but stay brighter than F01's; the grey and rain frames are as slice 7 with the ground slightly darker. C6-O1, O2, O3, O5 pass both seeds and O7 no-render passes both seeds; C6-O3 at Mickey's front improved to 0.831 (slice 7: 0.821). The five views are still not at F01's floor: the bright frames lack a low sun read, glare and long cast shadows (the spell's real afternoon sun lies outside the landing frame and behind the camera at Mickey's front, against F01's fixed 140/20 sun: advisor ruling, B-190), and Mickey's front flags still read pale at steep viewing angles.

## Tests (final build 477cd419f9d3, both seeds 1990 and 20261207)
- C6-O1 official run.mjs --only O1,O2,O5 (lane/o125-final.json): PASS both seeds, identical. drawnLit 198, outdoor 96, listed 198; kinds default, paving, asphalt, kerbstone, paint, glass, metal.
- C6-O2 official: PASS both seeds, identical. paving dry 0.25 x 0.57 = 0.1425; asphalt 0.104 x 0.72 = 0.0749; kerbstone 0.203 x 0.57 = 0.1157.
- C6-O5 official: PASS both seeds, identical. landing control 0.0062, quay_street_from_quay control 0.0051; worst 0, framesOver 0 both stands.
- C6-O3 official run.mjs --only O3 (lane/o3-final.json): PASS both seeds, identical. landing shadeShare 0.574, grey 0.4036, spell 0.5377, ratio 1.333; quay_street_from_quay 0.490, 0.5179, 0.4622, ratio 0.892; mickeys_front 0.119, 0.5959, 0.4951, ratio 0.831; mickeys_yard 0.095 (under the 0.10 count).
- C6-O7 no-render (test/builder/SC6/o7fast.mjs, lane/o7-final.txt): PASS both seeds, identical: stepsToInside 1, space mickeys_office, minuteIn 995.558, coat door 1, one minute 0.8992, ten minutes 0.
- C6-O4, C6-O6: not run (O4 is 100 frames a seed, hours here; O6 needs the verifier's judge record).
- A second full run of O1, O2, O3, O5, O7 was not done this slice (clock); earlier steps' tests not rerun.
- python3 harness/data_validator.py --data data: 0 failures in 292 files.

## Trial that failed and was reverted
- Day-wide grade contrast gain look.day_contrast_gain 1.08 with spell gain 1.07 (build 11b8bed2a078, with wet_ground_dark 0.72): frames one seed landing-grey 103.2 / 42.2, landing-bright 133.8 / 52.2, landing-rain 103.8 / 39.4, mickeys_front-grey 98.9 / 46.3, mickeys_front-bright 99.7 / 47.0. Official C6-O1 FAIL both seeds (probe 0.24% and 0.25% of the picture, under 0.5%) and C6-O5 FAIL both seeds (controls 0.24% and 0.19%, under 0.5%). Rebuild with both contrast gains 1.0 (build 82167d725a13): C6-O1 PASS both seeds. Day-wide gain removed; effects.js applies look.spell_contrast_gain only when L.spell && !L.indoor.

## Five views (final build 477cd419f9d3, 1600 by 900 JPEG under test/builder/SC6/, F01 beside)
| View | Game mean / std | Slice 7 mean / std | F01 mean / std | Result |
|---|---|---|---|---|
| landing-grey | 103.1 / 39.7 | 103.6 / 38.3 | 101.7 / 45.7 | slightly more spread; still duller than F01 |
| landing-bright | 133.1 / 51.2 | 132.2 / 46.4 | 108.2 / 52.9 | spread near F01; still brighter and no low sun or glare |
| landing-rain | 103.7 / 37.1 | 104.0 / 36.2 | 101.7 / 45.7 | slightly sharper; still a milky veil |
| mickeys_front-grey | 98.9 / 43.7 | 98.9 / 44.7 | 85.1 / 43.6 | ground darker; flags still pale |
| mickeys_front-bright | 99.7 / 46.0 | 101.2 / 42.0 | 86.5 / 58.2 | more spread; flags pale; shadows weak |

## Change by file (this slice)
- src/render/effects.js: gu.uContrast multiplied by look.spell_contrast_gain 1.12 while L.spell && !L.indoor; day and night grades unchanged.
- src/render/grime.js: GROUND_PARS gains uniform float uGndDark; GROUND_A multiplies diffuseColor.rgb by mix(1.0, uGndDark, clamp(damp * (0.85 + 0.15 * gRainF), 0, 1)); grimed() sets own.uGndDark from look.wet_ground_dark.
- data/look.json: new rows look.wet_ground_dark 0.72 and look.spell_contrast_gain 1.12 (a trial day row look.day_contrast_gain was added and removed before commit).
- test/builder/SC6/game-*.jpg: five views retaken on build 477cd419f9d3 (1600 by 900, 236 to 300 KB).
- build/DECISIONS.md: B-192 appended.
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md, lane/o3-final.json, lane/o125-final.json, lane/o7-final.txt.

## git diff --stat origin/lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |   9 +
 build/HANDOFF.json                              | 219 ++++++++----------------
 data/look.json                                  |  36 ++-
 lane/HANDOFF.md                                 |   9 +
 lane/REPORT.md                                  |  70 ++++++++
 lane/STATE.json                                 | 141 +++++++++++++++
 lane/TASKS.md                                   |   8 +
 lane/o125-new.json                              | 155 +++++++++++++++++
 lane/o3-new.json                                |  75 ++++++++
 src/main.js                                     |  62 +++++--
 src/render/core.js                              |   1 +
 src/render/effects.js                           |  18 +-
 src/render/grime.js                             |  11 +-
 test/builder/SC6/fable-*.jpg                    | Bin (4 files)
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-*.jpg                     | Bin (5 files)
 test/builder/SC6/{maskshot,norender,o3one,o3probe,o7fast,probe,probe2,probe3}.* | added
```
(see `git diff --stat origin/lane-base/look-b1...HEAD` for the exact table)

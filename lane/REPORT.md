# SC6 slice 6 report

Status: continue. Slice 6 tried the bright spell's contrast levers and the grey day's ground levers and reverted them all: every trial either failed C6-O3 at Mickey's front (0.724 to 0.729 against 0.8; the masked shade there is wet pavement mirroring the sky, so grade contrast and sky gain move it while the hemisphere light does not) or made the bright frames brighter without more contrast (landing-bright mean 134.7, std 46.9 against slice 5's 130.6, 47.3; F01 108.2, 52.9). The final build a534fcc4d8b9 is identical to slice 5's (src/render/effects.js and data/look.json restored byte for byte), and the official C6 tests were run again on it: O1, O2, O3, O5 pass both seeds with slice 5's figures, and O7 passes both seeds on the no-render copy. The five views remain short of F01's floor, with two measured causes: the bright spell's sun is the real afternoon sun of the game minute (bearing 227.7 degrees, elevation 16.7 at 15:50 BST, 15 October 1990) against F01's fixed 10:15 sun (bearing 140, elevation 20), so its cast shadows fall away from the eye at the two stands; and the day exposure pin and C6-O3's 0.8 shade line pin the bright spell's sky gain at 1.78 and exposure at 1.15.

## Tests (final build a534fcc4d8b9, both seeds 1990 and 20261207)
- C6-O1 official run.mjs --only O1,O2,O5: PASS both seeds, identical. drawnLit 198, outdoor 96, listed 198; kinds default, paving, asphalt, kerbstone, paint, glass, metal.
- C6-O2 official: PASS both seeds, identical. paving dry 0.25 x 0.57 = 0.1425; asphalt 0.104 x 0.72 = 0.0749; kerbstone 0.203 x 0.57 = 0.1157.
- C6-O3 official run.mjs --only O3: PASS both seeds, identical: landing shadeShare 0.574, grey 0.4048, spell 0.5226/0.5227, ratio 1.291; quay_street_from_quay 0.490, 0.5248/0.5249, 0.4520/0.4521, 0.861; mickeys_front 0.119, 0.6053, 0.4851, 0.801; mickeys_yard 0.095 (under the 0.10 count). Same figures as slice 5 on the same build hash: this is the second official pass on it.
- C6-O5 official: PASS both seeds. landing control 0.0095, worst 0, framesOver 0; quay_street_from_quay control 0.0118 (1990) and 0.0119 (20261207), worst 0, framesOver 0.
- C6-O7 no render (test/builder/SC6/o7fast.mjs on the final build): PASS both seeds, identical: stepsToInside 1, space mickeys_office, minuteIn 995.558, coat door 1, one minute 0.8992, ten minutes 0; no indoor material wet.
- C6-O4, C6-O6: not run (O4 is 100 frames a seed, hours here; O6 needs the verifier's judge record).
- Earlier steps' tests: not rerun this slice; source and data are identical to slice 5 and the build hash matches.
- python3 harness/data_validator.py --data data: 0 failures in 292 files.

## Trials (all reverted; evidence in build/DECISIONS.md B-190)
- Spell sun gain: new look.spell_sun_gain 2.5, then 1.8, then 1.5 multiplying the spell's directional sun in effects.js and uSunGlint. Frames: landing-bright mean 144.2 (2.5), 133.5 (1.8), 134.7 (1.5) against slice 5's 130.6; std 46.9 to 50.7; F01 108.2, std 52.9. Reverted.
- Spell grade contrast 1.15 and sky gain 1.35 with sky light share 1.8 then 2.05: frames landing-bright 131.4, std 50.1; mickeys_front-bright mean 111.4, std 49.4 (F01 86.5, 58.2). C6-O3 single seed 1990: mickeys_front 0.729 and 0.724, quay_street_from_quay 0.796 and 0.790, both under 0.8; raising sky light share 1.8 to 2.05 left spell shade at mickeys_front unchanged (0.4413 to 0.4380), showing the masked shade there is the wet ground's mirror of the sky scaled by spell_sky_gain, not the sky light. Reverted.
- Grey-day ground: probes confirmed the landing deck is ground at mirror level 0 and that hill pavement loses the street mirror by look.wet_mirror's own fade (0.18 to 0.5 m over the datum, F01's), so Mickey's front flags sheen rests on the sky dome reflection; no safe change was tried in the time left.

## Findings for the next pass
1. The bright spell's sun is the real sun of the game minute the spell opens (data/light-weather.json): at the stands in the test sequence (15:50 BST, 15 October 1990) it is at bearing 227.7 degrees, elevation 16.7. F01's bright frames used a fixed quarter-past-ten sun (bearing 140, elevation 20). At the landing the sun is ahead-left and at Mickey's front behind the camera, so long shadows fall away from the eye. RULINGS 7 Oct holds the real sun.
2. C6-O3's 0.8 shade line at Mickey's front is pinned by look.spell_sky_gain 1.78 and look.spell_exposure 1.15; grade contrast 1.15 costs about 0.07 of the ratio. A wider margin first needs a lever on the wet ground's mirror share in a spell.
3. The grey frames' remaining gaps are local contrast and sheen, not mean: landing-grey mean 103.2, std 38.7 against F01 101.7, 45.7; landing-rain 103.4, 36.8; mickeys_front-grey 95.8, 43.2 against F01 85.1, 43.6.

## Change by file (this slice)
- test/builder/SC6/probe2.mjs, test/builder/SC6/probe3.mjs: new probe scripts (shadow map state and sun; ground material heights).
- test/builder/SC6/game-*.jpg: unchanged from slice 5 (same final build a534fcc4d8b9, 1600x900 JPEG, 218-352 KB).
- build/DECISIONS.md: B-190 appended.
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md.

## git diff --stat origin/lane-base/look-b1...HEAD
 build/DECISIONS.md                              |   5 +
 build/HANDOFF.json                              | 203 +++++++-----------------
 data/look.json                                  |  20 ++-
 lane/HANDOFF.md                                 |   9 ++
 lane/REPORT.md                                  |  31 ++++
 lane/STATE.json                                 | 102 ++++++++++++
 lane/TASKS.md                                   |   8 +
 src/main.js                                     |  62 ++++++--
 src/render/effects.js                           |  11 +-
 test/builder/SC6/fable-landing-bright.jpg       | Bin 0 -> 356226 bytes
 test/builder/SC6/fable-landing-grey.jpg         | Bin 0 -> 300543 bytes
 test/builder/SC6/fable-mickeys_front-bright.jpg | Bin 0 -> 341544 bytes
 test/builder/SC6/fable-mickeys_front-grey.jpg   | Bin 0 -> 336519 bytes
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-landing-bright.jpg        | Bin 0 -> 245740 bytes
 test/builder/SC6/game-landing-grey.jpg          | Bin 0 -> 237665 bytes
 test/builder/SC6/game-landing-rain.jpg          | Bin 0 -> 217645 bytes
 test/builder/SC6/game-mickeys_front-bright.jpg  | Bin 0 -> 275642 bytes
 test/builder/SC6/game-mickeys_front-grey.jpg    | Bin 0 -> 265798 bytes
 test/builder/SC6/maskshot.mjs                   |  15 ++
 test/builder/SC6/norender.js                    |   1 +
 test/builder/SC6/o3one.mjs                      |  59 +++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 ++++++
 test/builder/SC6/probe.mjs                      |  28 ++++
 test/builder/SC6/probe2.mjs                     |  26 +++
 test/builder/SC6/probe3.mjs                     |  30 ++++
 27 files changed, 540 insertions(+), 173 deletions(-)

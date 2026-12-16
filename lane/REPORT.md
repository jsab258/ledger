# SC6 slice 4 report

Status: continue. The bright spell is tuned darker and its wet ground mirrors more sky: look.spell_exposure 2.7 to 2.15, look.spell_sky_light_share 1.3 to 1.6, and in effects.js the spell's wet-ground mirror now stands at look.rain_film's 1.9 multiple by day (uSkyMir). Official C6-O3 passes on both seeds on the rebuilt build 2e1c938bca3f. The bright frames still read paler and flatter than F01's; the grey and rain views are unchanged this slice.

## Tests
- C6-O3 bright-spell shade: PASS both seeds (identical): landing shadeShare 0.574, grey 0.4048, spell 0.563, ratio 1.391; quay_street_from_quay 0.490, 0.5248, 0.4662/0.4663, ratio 0.888; mickeys_front 0.119, 0.6052/0.6054, 0.4901/0.4902, ratio 0.810; mickeys_yard shadeShare 0.095 (under the 0.10 count, not read). Official run.mjs --only O3 on dist-SC6 (build 2e1c938bca3f).
- C6-O1, O2, O5, O7 and the look's earlier tests: not rerun this slice; slice 3 reported O1, O2, O5 passing both seeds and slice 2 O7 on the no-render copy, on code paths this slice does not change (only data/look.json rows and the spell branch of uSkyMir in effects.js).
- C6-O4, O6: not run (O6 needs the verifier's judge record; O4 is slow here).
- python3 harness/data_validator.py --data data: 0 failures in 292 files.
- node build.mjs --out /home/claude/dist-SC6: built, build 2e1c938bca3f.
- Frames retaken on the final build, seed 1990, 1600x900 JPEG under 500 KB: test/builder/SC6/game-{landing-grey,landing-bright,landing-rain,mickeys_front-grey,mickeys_front-bright}.jpg beside fable-*.jpg. Landing-bright and mickeys_front-bright still read washed and flat beside F01's (pale sky, faint shadows, brick less saturated).

## Measurements (probe.mjs, seed 1990, 270 steps settle)
- Slice 2 state (exposure 2.7, sky share 1.3, spell mirror 1.0): O3 ratios landing 1.458, quay 1.011, mickeys_front 0.898; eye adaptation 0.6 (at its floor) at landing and Mickey's front.
- exposure 1.25, sky share 2.6, spell mirror 1.9: ratios 1.325 / 0.519 / 1.314. Quay's shade is wet road in building shadow at grazing view where the mirror lift eases to 1 (grime.js GROUND_REFL gSk), so it tracks exposure.
- exposure 1.75, sky share 1.6, spell mirror 1.9: ratios 1.301 / 0.801 / 0.725.
- exposure 2.0, sky share 1.6, spell mirror 1.9: ratios 1.360 / 0.858 / 0.780.
- exposure 2.15, sky share 1.6, spell mirror 1.9 (final, official O3): 1.391 / 0.888 / 0.810.
- White sunlit-view clear trial (sky/water excluded from the shade set) reverted: official O3 failed both seeds with "1 stands with at least 10% shade, under two" (landing 0.230 and 1.429; quay 0.100 and mickeys_yard 0.095 under the count because the oracle's screenshot includes the UI hint bars and real shadowed surface is under 10%).

## What is next
1. The bright spell still reads washed beside F01's: the eye is clamped at its 0.6 floor and exposure is the only lever on C6-O3 at Mickey's front (0.810, thin); a highlight-shoulder or sun/sky balance change in the tone map or spell lights is needed to cut the pale sky and brick without losing the 0.810.
2. The grey day and rain landing deck still gives back little sky beside F01's; the wet-ground mirror / film rows are the place to look.
3. Retake frames and rerun C6-O4, O6 and the earlier steps' tests when the look is final.

## git diff --stat lane-base/look-b1...HEAD (this slice's files among it)
This slice touched: src/render/effects.js, data/look.json, test/builder/SC6/frames-*.jpg (five game-*.jpg retaken), test/builder/SC6/maskshot.mjs (new debug), build/DECISIONS.md (B-188), build/HANDOFF.json, lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md.

## git diff --stat origin/lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |   3 +
 build/HANDOFF.json                              | 206 ++++++++----------------
 data/look.json                                  |  10 +-
 lane/HANDOFF.md                                 |   9 ++
 lane/REPORT.md                                  |  27 ++++
 lane/STATE.json                                 |  70 ++++++++
 lane/TASKS.md                                   |   8 +
 src/main.js                                     |  62 +++++--
 src/render/effects.js                           |   9 +-
 test/builder/SC6/fable-landing-bright.jpg       | Bin 0 -> 356226 bytes
 test/builder/SC6/fable-landing-grey.jpg         | Bin 0 -> 300543 bytes
 test/builder/SC6/fable-mickeys_front-bright.jpg | Bin 0 -> 341544 bytes
 test/builder/SC6/fable-mickeys_front-grey.jpg   | Bin 0 -> 336519 bytes
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-landing-bright.jpg        | Bin 0 -> 243132 bytes
 test/builder/SC6/game-landing-grey.jpg          | Bin 0 -> 237644 bytes
 test/builder/SC6/game-landing-rain.jpg          | Bin 0 -> 217689 bytes
 test/builder/SC6/game-mickeys_front-bright.jpg  | Bin 0 -> 284387 bytes
 test/builder/SC6/game-mickeys_front-grey.jpg    | Bin 0 -> 265832 bytes
 test/builder/SC6/maskshot.mjs                   |  15 ++
 test/builder/SC6/norender.js                    |   1 +
 test/builder/SC6/o3one.mjs                      |  59 +++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 ++++++
 test/builder/SC6/probe.mjs                      |  28 ++++
 25 files changed, 449 insertions(+), 161 deletions(-)
```

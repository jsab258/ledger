# SC6 slice 9 report

Status: continue. Slice 9 tried two ways to close the five views' gap to F01 and kept neither; the tree is back at slice 8's source, data and frames, and the rebuilt bundle is the same build 477cd419f9d3 slice 8 passed its tests on.

## What was tried and why it was reverted
- Trial 1 (build 84dfc18cf126), data rows only: look.wet_ground_dark 0.55 (was 0.72), look.rain_film roughness 0.11 (was 0.16) and mirror multiple 1.65 (was 1.9), look.puddle_from_wet exponent 3.5 (was 1.5). Five views seed 1990: landing-grey 102.4 / 43.3 (slice 8 103.1 / 39.7; F01 101.7 / 45.7), landing-bright 132.0 / 51.8 (F01 108.2 / 52.9), landing-rain 103.4 / 39.5 (slice 8 37.1), mickeys_front-grey 97.8 / 43.2 (F01 85.1 / 43.6), mickeys_front-bright 97.6 / 46.7 (F01 86.5 / 58.2). Official C6-O1, C6-O2, C6-O3 PASS both seeds (O3: landing 1.333, Quay Street from the quay 0.890, Mickey's front 0.825; lane/c6-trial-84dfc18cf126.json), but C6-O5 FAIL both seeds at quay_street_from_quay: the laid magenta probe read 0.27% of the picture, under 0.5% (landing 0.56%; slice 8 read 0.51% and 0.62%). The darker wet ground raised the eye's exposure and AgX desaturated the unlit magenta probe below the oracle's threshold, the same limit as B-192's day-contrast trial. C6-O7 no-render PASS both seeds on the same build.
- Trial 2 (build 0dc7ba168838): bright-spell exposure 0.95 (was 1.15), sky light share 2.05 (was 1.72), sky gain 1.55 (was 1.78), new spell sky mirror row 1.43, spell contrast 1.16 (was 1.12), and grime.js GROUND_REFL weighted the rain film's mirror by Fresnel (look.rain_film's straight-down share rising to whole at grazing). Frames seed 1990: landing-bright 123.2 / 48.7 (F01 108.2 / 52.9), mickeys_front-bright 88.1 / 45.1 (F01 86.5 / 58.2), landing-grey 102.2 / 44.0, landing-rain 103.3 / 39.9, mickeys_front-grey 97.5 / 43.2. Official C6-O3 FAIL both seeds: quay_street_from_quay shaded street 0.3889 against 0.5188 grey (0.750) and mickeys_front 0.4102 against 0.5999 (0.684), under 0.8; landing 1.224 passed. The shaded street in a spell follows the sky picture and sky reflection product closely, so lower exposure or sky gain costs the ratio directly.
- Both trials reverted (effects.js, grime.js, data/look.json, the five frames); rebuild reproduces build 477cd419f9d3, slice 8's verified build. DECISIONS B-193 records both.

## Tests
- On slice 8's verified build 477cd419f9d3 (identical to this slice's committed build): C6-O1, C6-O2, C6-O3, C6-O5 PASS both seeds (lane/o125-new.json, lane/o3-new.json); C6-O7 no-render PASS both seeds (slice 8 record). Not rerun on the reverted build this slice after the reversion (clock).
- On trial build 84dfc18cf126: C6-O1, C6-O2, C6-O3 PASS both seeds; C6-O5 FAIL both seeds; C6-O7 no-render PASS both seeds (lane/c6-trial-84dfc18cf126.json).
- C6-O4, C6-O6: not run (O4 is 100 frames a seed, hours here; O6 needs the verifier's judge record).
- python3 harness/data_validator.py --data data: 0 failures in 292 files.

## Five views (unchanged from slice 8, build 477cd419f9d3, 1600 by 900 JPEG under test/builder/SC6/, F01 beside)
| View | Game mean / std | F01 mean / std | Result |
|---|---|---|---|
| landing-grey | 103.1 / 39.7 | 101.7 / 45.7 | slightly more spread; still duller than F01 |
| landing-bright | 133.1 / 51.2 | 108.2 / 52.9 | spread near F01; still brighter and no low sun or glare |
| landing-rain | 103.7 / 37.1 | 101.7 / 45.7 | slightly sharper; still a milky veil |
| mickeys_front-grey | 98.9 / 43.7 | 85.1 / 43.6 | ground darker; flags still pale |
| mickeys_front-bright | 99.7 / 46.0 | 86.5 / 58.2 | more spread; flags pale; shadows weak |

## Change by file (this slice)
- No source, data or frame change kept: src/render/effects.js, src/render/grime.js, data/look.json and test/builder/SC6/game-*.jpg are identical to slice 8.
- build/DECISIONS.md: B-193 appended (both trials, their numbers and the reversion).
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md, build/HANDOFF.json, lane/c6-trial-84dfc18cf126.json.

## git diff --stat origin/lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |  10 +
 build/HANDOFF.json                              | 206 ++++++---------------
 data/look.json                                  |  36 +++-
 lane/HANDOFF.md                                 |   9 +
 lane/REPORT.md                                  |  31 ++++
 lane/STATE.json                                 | 157 ++++++++++++++++
 lane/TASKS.md                                   |   9 +
 lane/c6-new.json                                | 236 ++++++++++++++++++++++++
 lane/c6-trial-84dfc18cf126.json                 | 231 +++++++++++++++++++++++
 lane/o125-final.json                            | 155 ++++++++++++++++
 lane/o125-new.json                              | 155 ++++++++++++++++
 lane/o3-final.json                              |  75 ++++++++
 lane/o3-new.json                                |  75 ++++++++
 lane/o7-final.txt                               |   1 +
 src/main.js                                     |  62 +++++--
 src/render/core.js                              |   1 +
 src/render/effects.js                           |  18 +-
 src/render/grime.js                             |  11 +-
 test/builder/SC6/fable-landing-bright.jpg       | Bin 0 -> 356226 bytes
 test/builder/SC6/fable-landing-grey.jpg         | Bin 0 -> 300543 bytes
 test/builder/SC6/fable-mickeys_front-bright.jpg | Bin 0 -> 341544 bytes
 test/builder/SC6/fable-mickeys_front-grey.jpg   | Bin 0 -> 336519 bytes
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-landing-bright.jpg        | Bin 0 -> 278949 bytes
 test/builder/SC6/game-landing-grey.jpg          | Bin 0 -> 263684 bytes
 test/builder/SC6/game-landing-rain.jpg          | Bin 0 -> 242129 bytes
 test/builder/SC6/game-mickeys_front-bright.jpg  | Bin 0 -> 308076 bytes
 test/builder/SC6/game-mickeys_front-grey.jpg    | Bin 0 -> 281077 bytes
 test/builder/SC6/maskshot.mjs                   |  15 ++
 test/builder/SC6/norender.js                    |   1 +
 test/builder/SC6/o3one.mjs                      |  59 ++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 +++++
 test/builder/SC6/probe.mjs                      |  28 +++
 test/builder/SC6/probe2.mjs                     |  26 +++
 test/builder/SC6/probe3.mjs                     |  30 +++
 36 files changed, 1554 insertions(+), 186 deletions(-)
```

# SC6 slice 10 report

Status: continue. Slice 10 of at most 10 tried four more levers toward F01 and kept none; source, data and frames are back at slice 8 and rebuild to build 477cd419f9d3.

## What was tried and why it was reverted
- Bright trial A (build 4fa8296aa232): look.spell_sky_gain 1.78 to 1.25 and look.spell_sky_light_share 1.72 to 2.05. Seed 1990 frames: landing-bright mean 121.3, std 48.9 (slice 8 133.1 / 51.1; F01 108.2 / 52.9); mickeys_front-bright mean 95.5, std 46.4 (slice 8 99.0 / 46.1; F01 86.5 / 58.2). The bright mean moved near F01 (about 12 points lower at the landing), but the fast single-seed O3 probe failed: quay_street_from_quay 0.748 (0.3876 against grey 0.5180) and mickeys_front 0.687 (0.4095 against 0.5960), under 0.8; landing 1.233.
- Bright trial B: same sky gain 1.25, look.spell_sky_light_share 2.45, and a new row look.spell_sky_mir 1.25 (effects.js uSkyMir in a spell). O3 still failed: quay_street_from_quay 0.754 (0.3908 against 0.5180), mickeys_front 0.691 (0.4117 against 0.5960), landing 1.248. Raising the sky light share and the spell mirror barely moved the masked shade; it is wet ground mirroring the spell sky, as B-190 recorded. No frames taken on trial B.
- Grey trial C (build 044b929cf574): look.puddle_from_wet exponent 1.5 to 1.0. Seed 1990 frames: landing-grey 103.5 / 39.3 (was 103.2 / 39.8), mickeys_front-grey 98.1 / 43.9 (was 98.6 / 44.1). No visible change; reverted.
- Grey trial D (build 4e02e3ed968f): look.rain_film roughness 0.16 to 0.11. Seed 1990 frames: landing-rain 103.6 / 37.1 (was 103.7 / 37.2), landing-grey 103.3 / 39.7 (was 103.2 / 39.8), mickeys_front-grey 98.6 / 44.2 (was 98.6 / 44.1). No material change; reverted.
- All trials reverted; the tree rebuilds to build 477cd419f9d3. DECISIONS B-194 records them.

## Tests on the final build 477cd419f9d3 (both seeds 1990 and 20261207)
- C6-O1: PASS both seeds (198 drawn lit, 96 outdoor, 198 listed; misses []). Record: lane/c6-s10-o125.txt.
- C6-O2: PASS both seeds (paving 0.25 x 0.57 = 0.1425; asphalt 0.104 x 0.72 = 0.0749; kerbstone 0.203 x 0.57 = 0.1157). Record: lane/c6-s10-o125.txt.
- C6-O3: PASS both seeds (misses []): landing 1.333 / 1.332 (grey 0.4030 / 0.4035, spell 0.5373 / 0.5377), quay_street_from_quay 0.893 / 0.893 (0.5176 / 0.5179, 0.4620 / 0.4623), mickeys_front 0.831 / 0.831 (0.5957 / 0.5960, 0.4949 / 0.4951). Records: lane/c6-s10-o3.json.
- C6-O5: PASS both seeds (misses []): laid probe control 0.62% and 0.51% (seed 1990), 0.61% and 0.51% (seed 20261207) at landing and quay_street_from_quay; sunk probe worst 0, framesOver 0. Record: lane/c6-s10-o5.json. (The combined O1, O2, O5 run was stopped by its 10-minute background limit before writing its JSON; O1 and O2 lines are in lane/c6-s10-o125.txt and O5 was run alone.)
- C6-O7 no-render: PASS both seeds (coat door 1, one minute 0.8992, ten minutes 0; misses []). Record: lane/o7-s10.txt.
- python3 harness/data_validator.py --data data: 0 failures in 292 files (0 of 9878 records without src).
- Not run: C6-O4 (100 frames a seed, hours here); C6-O6 (needs the verifier's judge record); earlier steps' tests (source and data identical to slice 8's build 477cd419f9d3).

## Five views (unchanged from slice 8, build 477cd419f9d3, 1600 by 900 JPEG under test/builder/SC6/, F01 beside)
| View | Game mean / std | F01 mean / std | Result |
|---|---|---|---|
| landing-grey | 103.2 / 39.8 | 101.7 / 45.7 | deck and quay dull; bottom band 80 against F01 62 |
| landing-bright | 133.1 / 51.1 | 108.2 / 52.9 | too bright; sky and water pale; weak shadows and glare |
| landing-rain | 103.7 / 37.2 | 101.7 / 45.7 | milky veil; reflections weak and blurred |
| mickeys_front-grey | 98.6 / 44.1 | 85.1 / 43.6 | flags pale and dry-looking; bottom band 103 against F01 68 |
| mickeys_front-bright | 99.0 / 46.1 | 86.5 / 58.2 | ground dry and matte; shadows weak; bright wall band high |

## Change by file (this slice)
- No source, data or frame change kept: src/render/effects.js, src/render/grime.js, data/look.json and test/builder/SC6/game-*.jpg are identical to slice 8.
- build/DECISIONS.md: B-194 appended (the four trials, numbers and reversion).
- build/HANDOFF.json, lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md, lane/c6-s10-o125.txt, lane/c6-s10-o5.json, lane/c6-s10-o3.json, lane/o7-s10.txt.

## git diff --stat origin/lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |  12 ++
 build/HANDOFF.json                              | 212 +++++++--------------
 data/look.json                                  |  36 +++-
 lane/HANDOFF.md                                 |   9 +
 lane/REPORT.md                                  |  77 ++++++++
 lane/STATE.json                                 | 173 +++++++++++++++++
 lane/TASKS.md                                   |   8 +
 lane/c6-new.json                                | 236 ++++++++++++++++++++++++
 lane/c6-s10-o125.txt                            |   2 +
 lane/c6-s10-o3.json                             |   1 +
 lane/c6-s10-o5.json                             |   1 +
 lane/c6-trial-84dfc18cf126.json                 | 231 +++++++++++++++++++++++
 lane/o125-final.json                            | 155 ++++++++++++++++
 lane/o125-new.json                              | 155 ++++++++++++++++
 lane/o3-final.json                              |  75 ++++++++
 lane/o3-new.json                                |  75 ++++++++
 lane/o7-final.txt                               |   1 +
 lane/o7-s10.txt                                 |   1 +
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
 40 files changed, 1633 insertions(+), 181 deletions(-)
```

# SC6 slice 2 report

Status: continue. C6-O1, C6-O3, C6-O7 and C5b-O6 pass on both seeds (one run each; O7 on a no-render copy). The five views are framed beside F01's but not yet judged at least as good as F01: the bright spell at exposure 2.7 reads washed out.

## Tests (dist build after spell_exposure 2.7; seed 1990 and 20261207 read alike)
- C6-O1 every lit outdoor material has a wet row: PASS both seeds (198 lit, 96 outdoor, all listed, kinds asphalt, paving, kerbstone, glass, metal, paint, default; no misses).
- C6-O3 bright-spell shade keeps 0.8 of grey: PASS both seeds. Ratios: landing 1.458 (spell 0.5901 grey 0.4048), Quay Street from the quay 1.011 (0.5306/0.5248), Mickey's front 0.898 (0.5436/0.6052).
- C6-O7 coat dries 0.1 a game minute indoors: PASS both seeds on a no-render copy of the oracle's flow (test/builder/SC6/o7fast.mjs): coat 1 at the door, 0.899 one game minute in (mickeys_office), 0 ten minutes in; no indoor material with wetness not 0. The oracle as it stands was not run this slice (the S01 walk with pictures is over 20 minutes a seed here).
- C5b-O6 glare not blown in the bright spell: PASS both seeds (0 blown pixels below the horizon at all three stands; counts below level 235: landing 9, Quay Street 2, Mickey's 0).
- C6-O2 wet albedo: not finished; my 240 s cap closed it with no result. It reads material colours and factors, untouched by this slice; LOOK-1c read pass.
- C6-O4, C6-O5, C5b-O1, C5b-O4, C5-O1, C5-O2: not run this slice.
- python3 harness/data_validator.py --data data: 0 failures in 292 files.
- node build.mjs --out /home/claude/dist-SC6: built.
- Frames (seed 1990, 1,700 steps to clear the opening hints, 270-step settle, 1600x900 JPEG under 500 KB): test/builder/SC6/game-{landing-grey,landing-bright,landing-rain,mickeys_front-grey,mickeys_front-bright}.jpg beside fable-{landing-grey,landing-bright,mickeys_front-grey,mickeys_front-bright}.jpg. His eye state: grey landing 0.848, grey Mickey's 0.930; both bright stands at the 0.6 floor.

## Frames read beside F01's
- landing bright: washed out beside F01 (sky and water near white, deck pale, shadows faint).
- Mickey's front bright: brick reads warmer and shadows show under the car and crates, but the flags stay pale and grey, the sky is dark storm-cloud and there is no low sun glare like F01's; below F01.
- landing grey, landing rain, Mickey's front grey: not yet compared in this slice.

## What changed, by file
- src/main.js: hook.wet() material merge fixed for a material drawn both indoors and outdoors (outdoor flips true and the row/wetness update), glass row forced to 0,1,0,0 whenever kind is glass; kind falls back to default. (Plus slice 1's wet() footprint rule, coat wetness and coatStep.)
- src/render/effects.js: wetLook coat fields (slice 1).
- data/look.json: look.spell_exposure 1.46 to 2.7 with its src note; look.spell_sky_light_share left at 1.3 (tried 2.6: the eye adaptation cancels it, O3 read 0.723 and 0.660).
- build/DECISIONS.md: B-186 (slice 1), B-187 (spell exposure 2.7).
- test/builder/SC6/: frames.mjs, o3one.mjs, o3probe.mjs, o7fast.mjs, norender.js, game-*.jpg, fable-*.jpg.
- lane/TASKS.md, lane/REPORT.md, build/HANDOFF.json.

## git diff --stat origin/lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |   2 +
 build/HANDOFF.json                              | 209 +++++++++---------------
 data/look.json                                  |   6 +-
 lane/HANDOFF.md                                 |   9 +
 lane/REPORT.md                                  |  24 +++
 lane/STATE.json                                 |  38 +++++
 lane/TASKS.md                                   |   7 +
 src/main.js                                     |  62 +++++--
 src/render/effects.js                           |   2 +-
 test/builder/SC6/fable-landing-bright.jpg       | Bin 0 -> 356226 bytes
 test/builder/SC6/fable-landing-grey.jpg         | Bin 0 -> 300543 bytes
 test/builder/SC6/fable-mickeys_front-bright.jpg | Bin 0 -> 341544 bytes
 test/builder/SC6/fable-mickeys_front-grey.jpg   | Bin 0 -> 336519 bytes
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-landing-bright.jpg        | Bin 0 -> 271444 bytes
 test/builder/SC6/game-landing-grey.jpg          | Bin 0 -> 259945 bytes
 test/builder/SC6/game-landing-rain.jpg          | Bin 0 -> 238273 bytes
 test/builder/SC6/game-mickeys_front-bright.jpg  | Bin 0 -> 312908 bytes
 test/builder/SC6/game-mickeys_front-grey.jpg    | Bin 0 -> 290993 bytes
 test/builder/SC6/norender.js                    |   1 +
 test/builder/SC6/o3one.mjs                      |  59 +++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 ++++++
 23 files changed, 370 insertions(+), 152 deletions(-)
```

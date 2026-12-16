# SC6 slice 3 report

Status: continue. Source and data are as slice 2 left them (look.spell_exposure 2.7), rebuilt at /home/claude/dist-SC6. No tuning of the bright spell held both the washout and C6-O3, so the experimental settings were reverted; the probe that measured them is kept (test/builder/SC6/probe.mjs) with its numbers below.

## Tests (dist-SC6, slice 2 source, rebuilt build e17372b1ed45)
- C6-O1 every lit outdoor material has a wet row: PASS both seeds (198 lit, 96 outdoor, all listed, kinds default, paving, asphalt, kerbstone, paint, glass, metal).
- C6-O3 bright-spell shade keeps 0.8 of grey: PASS both seeds, official run.mjs --only O1,O3 this slice on the rebuilt dist-SC6 (both seeds identical: landing 1.458, Quay Street from the quay 1.011, Mickey's front 0.898; mickeys_yard shadeShare 0.095, under the 0.10 count).
- C6-O7 coat dries 0.1 a game minute indoors: PASS both seeds on the no-render copy (slice 2).
- C5b-O6 glare not blown: PASS both seeds (slice 2).
- C6-O2 wet albedo: PASS both seeds (official run.mjs --only O2 this slice; asphalt dry 0.104 x 0.72 = 0.0749, paving 0.25 x 0.57 = 0.1425, kerbstone factor 0.57, dry 0.203).
- C6-O5 nothing under the ground in a reflection: PASS both seeds (official run.mjs --only O5; worst 0 in 25 frames a stand, frames over 0.02% allowance 0; control probe seen 0.95% landing, 1.19% Quay Street).
- C6-O4, O6 and C5b-O1/O4, C5-O1/O2: not run this slice.
- python3 harness/data_validator.py --data data: 0 failures in 292 files.
- node build.mjs --out /home/claude/dist-SC6: built.
- Frames: test/builder/SC6/game-{landing-grey,landing-bright,landing-rain,mickeys_front-grey,mickeys_front-bright}.jpg beside fable-{landing-grey,landing-bright,mickeys_front-grey,mickeys_front-bright}.jpg (slice 2's frames from this unchanged source, 1600x900).

## What I tried on the bright spell (probe.mjs, seed 1990, stands in O3 order, 270 steps settle)
Each run: three stands landing, quay_street_from_quay, mickeys_front. Spell mean is display luma 0..1; ratio = shaded pixels in spell / same pixels grey (O3 needs 0.8 or more at every stand with 10% shade or more; all three count).
- Slice 2 state (exposure 2.7, sky light share 1.3, sun share 1): mean 0.583 / 0.532 / 0.540; ratios 1.458 / 1.011 / 0.898.
- Exposure 1.75, sky share 2.3, sun share 0.65: mean 0.497 / 0.427 / 0.449; ratios 1.274 / 0.813 / 0.719 (Mickey's fails).
- Exposure 1.55, sky share 4.5, sun share 0.6, sky dome gain 1.15, visible sky 0.65: ratios 1.289 / 0.668 / 0.578 (fails).
- Exposure 2.7, sky share 4.0, sun share 1: mean 0.633 / 0.571 / 0.639; ratios 1.538 / 0.992 / 0.921. Raising sky light share from 1.3 to 4.0 moved Mickey's shaded mean only from 0.544 to 0.558 while lifting the frame mean by about 20%: the eye's measured scene rises with it, and shaded pixels are mostly wet ground mirroring the sky, not hemisphere-lit diffuse.
- Exposure 1.8, sky dome gain 1.5, visible sky 0.55, water gain 0.7, glint 1.5: mean 0.495 / 0.427 / 0.428; ratios 1.334 / 0.758 / 0.567 (fails). Exposure is the dominant lever on the shaded mean.
- Exposure 2.7 with only visible sky gain 0.55 (mirror sky kept at 0.9 by a separate uniform in the mirror pass): Mickey's shaded mean fell from 0.544 to 0.442, ratio 0.730. Cause: the sunlit view (grime.js VIEW_F) leaves sky and water pixels as the picture draws them; once the sky is darker than 128 in that view those pixels join the shade set, and in the spell they are dark. So O3's shade at Mickey's front includes sky pixels, and darkening the visible sky lowers the O3 ratio.
- All experimental source and data changes were reverted with git checkout; only test/builder/SC6/probe.mjs remains.

## What is next
1. Decide the bright spell with the O3 mask's sky pixels known: either the sunlit view patches the sky/water to black (so shade means street only) and then the exposed sky can be lowered, or keep exposure 2.65 to 2.7 and find another way to deepen the sunlit brick and shadows without touching pixels in the shade set.
2. Retake the five frames and judge them beside F01's; the bright frames at exposure 2.7 read washed out on landing and Mickey's front.
3. Run C6-O4, O6 and the earlier steps' tests (O2 and O5 now pass both seeds).

## What changed, by file
- test/builder/SC6/probe.mjs (new): eye/exposure and O3 probe at the three stands in O3 order.
- lane/TASKS.md, lane/REPORT.md, build/HANDOFF.json.

## git diff --stat lane-base/look-b1...HEAD
```
 build/DECISIONS.md                              |   2 +
 build/HANDOFF.json                              | 193 +++++++-----------------
 data/look.json                                  |   6 +-
 lane/HANDOFF.md                                 |   9 ++
 lane/REPORT.md                                  |  37 +++++
 lane/STATE.json                                 |  54 +++++++
 lane/TASKS.md                                   |   8 +
 src/main.js                                     |  62 ++++++--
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
 test/builder/SC6/o3one.mjs                      |  59 ++++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 ++++++
 test/builder/SC6/probe.mjs                      |  28 ++++
 24 files changed, 408 insertions(+), 156 deletions(-)
```

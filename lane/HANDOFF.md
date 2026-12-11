status: done

## What I did (slice 2)
- Fixed `build.mjs`: `owed` was used before its `const` (slice 1's bug), so the build failed until the declaration moved above the face copy.
- Built 5.12.5, the largest visible gap slice 1 named: new `src/render/grime.js` gives every map-town material a world-space macro row (two noise octaves about 1.25 m and 3.5 m, colour 0.14, asphalt 0.2; dirt film 0.08/0.12; roughness 0.1), sampled from the same noise tile the ground puddles use. The prototype town's lamp-lit materials get the same variation at colour 0.14 and dirt 0.06 through `lit()` in `core.js`. Cost: two texture reads, no pass.
- Removed the nine ellipses from the asphalt tile and the 26 vertical run marks from the brick tile: a stain drawn into a repeating tile comes back every tile. Their seeded draws stay, so later textures keep their sequence.
- Brick now carries a height canvas and a relief normal, 28 courses over the 2.4 m wall tile (86 mm). The ground tiles' normal maps, made earlier and never used, are now applied (normalScale 0.75). `town.js` updated for the new `brickTex` shape.
- DECISIONS lines added in `build/DECISIONS.md` (2026-12-11 J06d).

## The sixteen frames
Made from this run's artifacts: the six O6 keyframes a seed (1280 by 720, as slice 1's) and O8's street-to-shop normal frames 2 and 3 a seed, in `lane/frames/`, 88 to 160 KB each. O6's keyframes are `build/artifacts/keyframes/C5/`, O8's `build/artifacts/ax11/C5/`.

## Checks and results (node test/oracles/C5/run.mjs /tmp/dist-c5c; one build, both seeds)
- O1 pass: worst lift 0.00523 and 0.00393 against tolerance 0.008.
- O2 pass: pin 4.0 at 18.47 and 17.41 degrees, the six grade fields, AgX 0.25, renderer tone mapping none.
- O3 pass: residual at 4.5 s 5.87% and 3.39% against 6%; picture within 0.006 at settle and end.
- O4 pass: 153 pictures a seed, worst near-black 0.0349 and 0.0343 against 0.9.
- O5 pass: six faces used and loaded from the game folder, six photographs owed.
- O6 machine half passes (six keyframes a seed, near-black 0 to 0.0151, spread 38 to 59); fails only "judge owed: no verdicts record", which belongs to the verifier.
- O7 pass: 187 files, nothing on 5.12.9's list.
- O8 machine half passes (40 frames a seed through the three simulations); fails only "judge owed", the verifier's record.
- Build: `node build.mjs --out /tmp/dist-c5c` exits 0, no console errors in the keyframe bundles.

## What is next
- The finish pass (LOOK-RECIPE-DRAFT 2.5: FXAA, unsharp, display grain, dither) and the energy-conserving bloom (2.6) are still not built; the bloom is still UnrealBloomPass. These are the recipe's next two ranks after grime.
- `grime.js` `surfacesWithout` is the 5.12.5 audit, written but not yet called by a check.

## Sources read (one line, as the brief asks)
- My own copy only, plus origin/flash-lane/J04's lane/LOOK-RECIPE-DRAFT.md and lane/LOOK-STUDY.md, production/lane and build/briefs. Nothing from origin/stage-1-build's src/, data/ or test/builder/, and no c5cmp branch.

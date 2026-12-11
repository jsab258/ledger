status: continue

## What I did (slice 2)
- Fixed build.mjs: `owed` was used before its `const` (slice 1's bug); the build failed until it moved above the face copy.
- Wrote the largest visible gap slice 1 named (5.12.5): new `src/render/grime.js` gives every map-town material a world-space macro row (two noise octaves about 50 m and 140 m, colour 0.14, asphalt 0.2; dirt film 0.08/0.12; roughness 0.1), sampled from the same noise tile the ground puddles use. Cost: two texture reads, no pass.
- Removed the nine ellipses from the asphalt tile and the 26 vertical run marks from the brick tile (a stain in a repeating tile comes back every tile); their seeded draws stay so later textures keep their sequence.
- Brick now carries a height canvas and a relief normal, 28 courses over the 2.4 m wall tile (86 mm). The ground tiles' normal maps, generated before this step and never used, are now applied (normalScale 0.75). `town.js` updated for the new brickTex shape.
- Wrote the DECISIONS lines (build/DECISIONS.md, 2026-12-11 J06d).

## What is next
- Run the full C5 suite on this build once more without contention (O1 takes about 15 minutes alone); see the results below for what finished in this slice's clock.
- The finish pass (LOOK-RECIPE-DRAFT 2.5, FXAA/unsharp/display grain/dither) and the energy-conserving bloom (2.6) are still not built; the bloom is still UnrealBloomPass.
- O6 and O8 still fail only on "judge owed": their machine halves pass and their records belong to the verifier.
- `grime.js` `surfacesWithout` is the 5.12.5 audit but is not yet called by a check.

## Files that matter
- src/render/grime.js (new): grimed(), macroFor(), surfacesWithout().
- src/render/core.js: brickTex returns {map, normalMap}; asphalt ellipses and brick run marks removed (seeded draws kept); brick rows 28.
- src/render/maptown.js: every L/ground/brick material grimed; ground normal maps on; brickL().
- src/render/town.js: brickTex shape; build.mjs: `owed` fix.
- build/DECISIONS.md: the departure lines. lane/frames/: the sixteen JPEGs.

## Checks and results
- to be filled

## Sources read (one line, as the brief asks)
- My own copy only, plus origin/flash-lane/J04's lane/LOOK-RECIPE-DRAFT.md and lane/LOOK-STUDY.md, production/lane and build/briefs. Nothing from origin/stage-1-build's src/, data/ or test/builder/, and no c5cmp branch.

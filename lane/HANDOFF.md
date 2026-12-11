status: continue

## What I did

Read the C7 block and its parts (5.4.2, 5.11.4, TP-06.3, 5.12.6 to 5.12.8), the codebase map, the two Saltline notes
and the C5/C6 oracle plumbing. Wrote `lane/checks/c7_night_quick.mjs`, a working end to end night check on
puppeteer-core and the ready start's Chrome (no playwright in this copy), and measured the night baseline. Made one
candidate code change: the map town's grime materials now also carry the lamp-light shader patch, which they lacked
entirely. Wrote `lane/REHEARSAL.md` in full.

## What is next (slice 2, if any)

1. Get a redraw-safe picture (one step before each capture, fresh-frame check) and confirm the lamp patch lifts the
   night; then add the 5 m floor and measure the near-black share against C5's 24 level.
2. Build 5.12.6's shadow map (sun, box that follows Frank, per-preset size) before 5.12.8's air, which reads its
   shadow matrix and the scene depth texture.
3. Replace the local `QUAL` table with 5.12.7's presets from data and its dynamic-resolution triggers; recheck C5's
   O1 and O6 after that and after shadows.
4. C6 must be merged first: the wet mirror, rain and wet rows are named by C7's Finish and absent here.
5. Fix the three measurement definitions with the verifier at the opening (near-black level, 5 m disc projection,
   the "midpoint" of the 10 to 1 ratio).

## Files that matter

- `lane/REHEARSAL.md`: the full findings, collisions, slice estimate and advice.
- `lane/checks/c7_night_quick.mjs`: the working quick check (build a dist, run it as `node lane/checks/c7_night_quick.mjs DIST --out lane/frames`).
- `lane/frames/c7-night-*.jpg`: the baseline night pictures (roofline only; the map town is black).
- `src/render/grime.js` and `src/render/core.js` (exported `LAMP_PARS`): the candidate lamp patch, unverified as a
  night lift.
- `test/oracles/C5/c5lib.mjs`, `test/oracles/A4a/a4alib.mjs`, `harness/keyframes.mjs`: the real picture and stand
  machinery C7's check must copy; oracles use playwright, which this copy lacks.

## Checks I ran and their results

- `node build.mjs --out /tmp/j12a-dist`: builds cleanly before and after the change (7985 KB, build ids
  24b1aa03c480 and 001175cbf898).
- `node lane/checks/c7_night_quick.mjs /tmp/j12a-dist`: runs end to end (launch, control, night at minute 1320,
  four stands, benchmark). Night near-black 0.82 to 0.99 against the 0.45 cap; disc stand-in 0.003 to 0.020
  against the 0.05 floor; 434 draw calls and 236,706 triangles at 1280 by 720; about 570 ms a frame on SwiftShader
  (not a real frame time). Some screenshots were of an unredrawn frame (two stands return identical pixels), so the
  measurements are a baseline, not a verdict.
- The lamp-patch rebuild ran the same check with no visible change in the same frames; whether the patch works is
  unproven, there.

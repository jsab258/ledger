# J07b: painted textures and a held-back palette

What it is: a throwaway direction on origin/stage-1-build (C5, Fable's grey-day look), pushed toward surfaces that
read as painted and a palette held to slate grey, wet black, brick and the odd warm window. Nothing here goes into
the build unless Jafar picks it. The branch is lane-J07b; the only files changed are the five below.

## What changed, and where

1. Painted surface detail, on every lit material: a stretched world-space noise is a brush stroke (fast across,
   slow along, so a wall's strokes run up and down and a road's run along it), and a second, broad wash lays a cool
   slate cast in patches. In the map town's materials this sits beside 5.12.5's existing macro variation and grime
   (`src/render/grime.js`, uniforms `uBrush`, `uBrushCast`); for the prototype town, rooms, props and cars it sits
   in the shared lamp-light patch every `lit()` material carries (`src/render/core.js`, uniforms `uPaintA`,
   `uPaintW`).
2. Painted tiles: every surface tile (brick of all kinds, stone, slate, asphalt, flags, setts, boards, planks,
   concrete, iron and the room floor tiles) is softened at load by laying a blurred copy of it over itself, then
   floating broad soft washes of slate and brick over the surface (`paintCanvas()` in `src/render/core.js`). The
   tile generator keeps its own seed, so every tile drawn after a painted one is exactly as before. Window panes and
   lettering are not softened.
3. Softened edges across the frame: the final pass mixes each pixel with its four nearest neighbours
   (`src/render/effects.js`, `uSoft`), after C5's FXAA and unsharp mask, before grain.
4. Held-back palette in the grade, after the tone curve: colour is pulled toward a slate ramp (the display luma
   times a cool cast); saturation is cut to 0.55 of the original for everything that is not both warm and lit. A
   warm, lit surface (a lit window, a sodium lamp, and to a lesser degree brick, which is warm but darker) keeps
   most of its colour, so the only warmth in the picture is the windows and the lamps.
5. The numbers live in `data/look.json` as look rows (`look.paint_brush`, `look.paint_brush_rgb`,
   `look.paint_wash`, `look.paint_soften`, `look.paint_edge_soft`, `look.palette_hold`, `look.palette_sat`,
   `look.palette_warm_sat`, `look.palette_slate_rgb`), read once in `src/render/look.js`. No game state, nothing
   saved; looking only.

## Cost in frame time

Not separately measured: the benchmark would run on SwiftShader with another lane's browser beside it on the same
machine, and a number from that would not mean a frame cost on Jafar's PC. In work: the grade pass gains about 10
arithmetic operations a pixel and no extra texture reads; the final pass reuses the five samples FXAA already
takes, so no further reads; each lit surface pixel pays one stretched value-noise evaluation (8 hashes) in the
grime path or two in the `lit()` path. The tile softening and washes are load-time only, on canvases.

## C5's tests

- O6 (grey-day rubric): machine screens pass on every keyframe both seeds (near-black share 0.007 to 0.18, under
  the rubric's 0.9; luma spread 32 to 52); the oracle still reports "judge owed" because no verdicts record
  (C5_VERDICTS) exists, exactly as it does on the stock build. Pictures are in `build/artifacts/keyframes/C5`.
- O8 (cues under colour-blind simulations): 40 frames kept, every simulated picture neither flat nor near black on
  the machine half; "judge owed" for the fresh reviewer's record, as on the stock build. Its own frames, which the
  job also saves as the street-to-shop set, are in `build/artifacts/ax11/C5`.
- O1, O2, O3, O4, O5 and O7 were not run for this job. Nothing in these changes touches the exposure pin, eye
  adaptation, the data grade's numbers, lettering faces or 5.12.9's banned list, so they are expected to stand;
  the palette and paint act on the display picture after the grade's own numbers, and O2 reads those numbers only.

## What a real step needs to adopt it

- Choose the row values against the Hook sheet, not by eye alone: the first values here (0.12 brush strength, 0.55
  palette hold, 0.55 saturation share) are a bold reading, and a build step should tune them with C5's grey-day
  rubric beside the Hook sheet.
- Decide whether the finish pass's edge softening belongs after FXAA at all; a painted look may want a small
  median or a directional blur rather than a 5-tap average, and the cost and softness of lettering should be judged
  at a sign's reading distance.
- The palette must keep AX-11's cues readable: a cue that relies on a saturated colour loses colour under the
  hold. The lamp/window keep should be checked at night, where the warmth matters most.
- Wet ground: the brush wash sits over the reflection path, so a wet street's mirror stays but its own colour is
  pulled to slate; the wet-row checks of C6 should be rerun before adopting.
- The tile softening is baked once per load; a real step should measure load time on Jafar's PC and make the
  softening amount per material, not one number for every tile. The broad washes baked into a tile repeat with it:
  move them to world-space noise if the patchwork reads as tiling at a ground's middle distance.
- The painted layer is on people and cars as well as buildings, because `lit()` carries it; a real step should
  decide whether clothes and skin should take the brush or sit outside it.

## Files

- `data/look.json`: nine new look rows.
- `src/render/look.js`: reads them into `LOOK.paint` and `LOOK.palette`.
- `src/render/core.js`: the brush and wash patch on `lit()`; `paintCanvas()` on the surface tiles.
- `src/render/grime.js`: the brush and wash on the map town's grime materials.
- `src/render/effects.js`: the palette in the grade pass, the edge softening in the final pass.

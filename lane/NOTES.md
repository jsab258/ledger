# J07c: a lower-resolution render with ordered dither and strong shapes

Direction: draw at about 540 lines, scale up sharp, an ordered (Bayer) dither in the grade, and stronger
silhouettes and edges. Exploration only: nothing here belongs in the build unless he picks it.

## What changed, and where

One file: `src/render/effects.js`. Presentation only; no game data, canon or world content changed.

1. **Drawn at 540 lines** (`resize`, lines 328 to 332 and the sizes that follow). The scene and the whole post
   chain (measure, contact shadow, bloom, grade, finish) now render into a target whose height is at most 540
   pixels, keeping the screen's aspect ratio. At the 1280 by 720 viewport the oracles use, that is 960 by 540
   (a 1.33 times stretch); on his 3440 by 1440 screen it would be 2025 by 540 (a 2.67 times stretch, much
   chunkier). The wet-ground reflection target and the contact shadow scale with it.
2. **Ordered dither in the grade** (finish pass, lines 438 and 486). The final grade now quantises the display
   picture to four bits a channel (15 levels) and uses an 8 by 8 Bayer matrix on two-pixel cells to carry the
   steps. This replaces the old plus or minus 1/255 hash dither (grain is unchanged). The pattern is drawn at the
   low resolution, so it stretches with the picture rather than sitting as a screen-space overlay.
3. **Ink on the edges** (finish pass, line 478). A one-pixel darkening (up to 0.55) where the display luma turns
   sharply, with a low threshold so building corners, window frames, figures and kerbs read as drawn shapes.
   This is the stronger silhouette and edge part; no geometry or material changed.
4. **Sharp stretch** (new last pass, lines 492 to 516). A sharpened bilinear upscale from the low picture to the
   screen, plus a small unsharp mask on the low picture's own texels (0.35). The image is crisp, not blurred, at
   the larger size; nearest neighbour was rejected because 540 into 720 is not an integer ratio and would give
   uneven pixel steps.

The numbers are first values, chosen by eye on the sixteen frames. They live in code for this experiment, not in
`data/look.json`; adoption would move them into rows there (see below).

## The frames

Sixteen JPEGs, about 1600 px wide, in `lane/frames/`:

- `o6-1990-01.jpg` to `o6-1990-06.jpg`: C5-O6's keyframes, seed 1990 (the landing, Quay Street from the quay,
  Mickey's front, Mickey's yard, inside the office, the game's own camera).
- `o6-20261207-01.jpg` to `o6-20261207-06.jpg`: the same for seed 20261207.
- `street-to-shop-1990-02.jpg`, `street-to-shop-1990-03.jpg`: C5-O8's frames 2 and 3, seed 1990 (at Mickey's
  door, then inside it).
- `street-to-shop-20261207-02.jpg`, `street-to-shop-20261207-03.jpg`: the same for seed 20261207.

Made with `node test/oracles/C5/run.mjs dist-low --only O6,O8` on a build of this branch, then converted with
Pillow (1600 px wide, JPEG quality 90). The runs used `C5_KEYFRAMES` and `C5_AX11` to keep the raw pictures apart;
the raw folders are not committed.

## Which C5 tests still pass

- **O6 (grey-day rubric), machine half: passes on both seeds, all twelve keyframes.** Near-black share 0.018 to
  0.196 against the rubric's 0.9 limit; luma spread 30 to 53 against the 6 floor. The only miss is the known one:
  "judge owed" because no fresh reviewer's verdict record was supplied. No machine screen fails.
- **O8 (cues under three colour-blind simulations), machine half: 40 frames kept (20 a seed), every simulated
  picture neither flat nor near-black.** The only miss is the known one: "judge owed" without a fresh reviewer's
  record.
- **O7 (nothing on 5.12.9's list in the look code): passes.** 190 source files scanned, no named part found.
- The other four oracles (O1 to O5 excluding O7) were not run to completion in this slice. The change is post-grade
  only, so the data and source screens (O2, O5) cannot move; O1 and O4 could in principle move through the
  picture's luminance and near-black share, and O3 through the settle picture, so they are the ones to run before
  any adoption. O1 compares adaptation on with adaptation off on the same frame, so the ink, dither and stretch
  apply equally to both; O4's limit is 0.9 and the worst frame here is 0.196.

The 0.75 grey-day frame is a little darker than before (near-black at keyframe 3 rose from 0.154 to 0.196), as
the four-bit floor rounds the darkest values down. That is within the ruling's "one stop darker, never
brightened", and the machine screens accept it, but a night scene's near-black share (0.45 limit, C7) has not
been checked.

## Cost in frame time

The work machine draws through SwiftShader, a software rasteriser, so the absolute milliseconds do not describe
his RX 6700. A relative reading is still honest, measured with the game's own bench (`window.LEDGER.benchmark`,
40 frames, 1280 by 720, same page and seed, both builds on the same software card):

- The current look: 581.7 ms a frame.
- This look: 427.6 ms a frame, about 26 per cent cheaper.
- Draw calls 427 before and 428 after (the new upscale pass); triangles unchanged at 199,810.

The saving comes from drawing the scene and every full-resolution post pass at 0.5625 of the pixels (960 by 540
against 1280 by 720). The new upscale pass adds about nine texture taps an output pixel at the full screen size;
the finish pass adds five taps for the ink. On his card the scene and post-chain saving should still dominate at
720p, and at 1440p the low picture saves more while the upscale costs more screen pixels, so the net is his bench's
to say. Nothing here was measured on his hardware.

## What a real step would need to adopt it

1. Move the first values into `data/look.json` with `src` lines: internal lines (540), dither bits (4), Bayer
   cell (2 low pixels), ink strength (0.55) and threshold (0.03 to 0.22), upscale sharpen (0.35).
2. Decide whether it is the game's fixed look or a quality/artist switch. If it is a switch, the settings menu
   needs a row and the quality presets need a rule; if fixed, the low line should probably scale with the screen
   rather than stay at 540 on a 4K display.
3. Run the other C5 oracles: O1, O3 and O4 in particular, then O2, O5, O7 as regression screens; the judged halves
   of O6 and O8 need a fresh reviewer's records (C5_VERDICTS, C5_AX11_VERDICTS).
4. Check the night (C7): the four-bit floor and the ink could push the near-black share past 0.45 and could
   swallow the dark gaps between lamp pools. Check rain: at 540 lines the streaks read as short hooked dashes in
   these frames, which 5.12.4's "rain reads as rain, never as screen static" may not allow. A real step could draw
   the rain at the screen's own size, or thin the ink on thin bright features.
5. Check the mirror: the wet-ground reflection is now drawn at the low size too. If its roughness reads badly at
   night, keep the mirror at full size while the scene stays low.
6. Measure on his PC with the bench and compare the sixteen frames at 1600 px beside the Hook sheet and the
   photographs before anyone calls it better than the current look.

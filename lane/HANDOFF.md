status: continue

Job J06c, slice 1 of 2, best of three run 3: Flash builds C5 with the recipe. Model: DeepSeek V4.1 Flash.

What I did
- Built C5's look in src/render/look.js (new): the exposure pin from light-weather.json's exposure_pin curve at the sun elevation computed from the game clock; the eye adaptation advanced on the logic step's clock (1.5 s, outdoor clamp 0.6 to 1.0, indoor to 2.0); the grade from colour_grade.by_state; the ACES and AgX blend at 0.25; the renderer's own tone mapping off; and window.LEDGER.look() with look({adaptation:false|true}).
- Rewrote the grade pass in src/render/effects.js: one pass after bloom drawing exposure, white balance, lift/gamma/gain, contrast, saturation, tone map, the display tone curve after the sRGB encode, the vignette with the light cue, display-space grain at 24 fps and dither. Room lamp 34 x look.room_light_share 0.31.
- Removed the sky shader's two noise cloud layers and lowered the gradient by 0.92 (5.12.9 item 3); renamed the same words in src/design_notes_text.js.
- Period lettering: data/letters-and-print.json world_faces (five rows: Oswald, Alfa Slab One, Marcellus SC, Fraunces, Courier Prime; each with file, served, licence, licence text, the 1990 letter it stands in for, and its dated photograph owed). build.mjs copies the font files and OFL texts from world_faces. src/index.html carries the @font-face rules. The FONTS table and three stray "Georgia" uses in maptown.js/extras.js now name only listed faces.
- Added data/light-weather.json "look" block (tone map, adaptation, scene gain, room light share, finish, sky) with its src.

Tests run (node test/oracles/C5/<file> /tmp/j06c-dist, build ca65a9193b36)
- O2 pass (both seeds): pin 4.0 at 18.51 and 17.45 degrees, grade day exact, AgX 0.25, renderer tone mapping none.
- O5 pass (both seeds): five faces used, five loaded from the game's folder, OFL texts shipped, five photographs listed as owed art.
- O7 pass: no part on 5.12.9's list in src/.
- O6 machine screens pass (all six keyframes both seeds, near-black 0 to 0.032); fails only "judge owed", as expected. Keyframes in build/artifacts/keyframes/C5.
- O8 machine half pass (40 frames kept, 20 a seed, every simulated picture readable); fails only "judge owed", as expected. Frames in build/artifacts/ax11/C5.
- O1, O3, O4 not run this slice (the eye and the office settle are built but untested).

Frames in lane/frames/
- o6-1990-01..06.jpg and o6-20261207-01..06.jpg from O6's keyframes (1600 px, under 500 KB).
- street-to-shop-1990-02.jpg, -03.jpg and street-to-shop-20261207-02.jpg, -03.jpg from O8's frames. All sixteen are in place.

What is next
1. Run O1, O3, O4; check the grade's exposure level and the near-black shares (the frame is a little blue and the fog reads as haze).
2. 5.12.5 is not built: grime, macro rows, world-space texture variation, the nine asphalt ellipses and the brick dark runs, bevels, surfacesWithout. It is the largest visible gap (the road ovals show in every frame).
3. Contact shadow (5.12.5) and a real finish pass (FXAA, unsharp) are not built; grain and dither are.
4. The eye does not yet measure the scene: the indoor target is a builder's first value (1.5). Build the 7x5 MeasurePass per the recipe.
5. Bloom is still UnrealBloomPass (additive, threshold before exposure); replace with the energy-conserving chain.
6. Re-run the full node test/oracles/C5/run.mjs once O1 and O3 are checked, and judge O6's and O8's halves.

Files that matter
- src/render/look.js (new), src/render/effects.js, src/main.js (lookStep in fixedStep, hook.look), src/render/core.js (FONTS), src/render/maptown.js, src/render/extras.js, src/index.html, build.mjs, data/light-weather.json, data/letters-and-print.json.

Sources read (one line, as the brief asks)
- build/briefs/build.md; STAGE-1-PROMPT headings 2 to 5 (C5's block); build/CODEBASE-MAP.md; test/oracles/C5/ (README and every oracle); origin/flash-lane/J04's lane/LOOK-RECIPE-DRAFT.md and LOOK-STUDY.md; the two Saltline notes; canon.md and RULINGS.md not read whole (the step block's rules were taken from STAGE-1-PROMPT heading 2). Nothing from stage-1-build's src/data/test/builder, nothing from stage-1-wip/C5, nothing from any c5cmp-* branch.

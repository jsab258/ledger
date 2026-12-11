status: continue

What I did
Slice 1 built C5's core look from the block, the tests and the recipe, without reading any other C5 build (sources read: STAGE-1-PROMPT headings 2 to 5, build/briefs/build.md, build/CODEBASE-MAP.md, test/oracles/C5/ (README, run.mjs, all eight oracles, c5lib), A4a and A1 oracle libs, harness/keyframes.mjs and keyframe-rubric.json, the J04 LOOK-RECIPE-DRAFT and LOOK-STUDY, the two SALTLINE notes, light-weather.json, letters-and-print.json, part.py for 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 and AX-11).
- src/render/look.js: the sun's elevation from the file's own sun anchors, the exposure pin curve, the state, the six grade fields from colour_grade.by_state, a measured eye adaptation (a 7 by 5 render of the raw scene before bloom and exposure, centre-weighted log average, eased on the step clock at 1.5 s), look()'s public data and the switch, and the Machado filters.
- src/render/effects.js: the renderer's own tone mapping off; a grade pass (exposure, white balance, lift/gamma/gain, contrast, saturation, ACES and AgX at 0.25, the display tone curve after the sRGB encode, split tone off by day and half at night, the AX-11 corner light cue, chromatic aberration, the filter hook) and a finish pass (FXAA-lite, unsharp, display-space grain, dither); the room lamp at 34 x 0.31; the sky's procedural deck removed (O7); the tiled road ovals and brick run marks removed and 28 courses (86 mm) in the brick.
- window.LEDGER.look() added in src/hook.js; lookStep on the logic step in src/main.js.
- One world face: Arimo (Liberation Sans, SIL OFL 1.1) served from src/fonts with OFL.txt, wired through @font-face, build.mjs, data/letters-and-print.json world_faces and every canvas lettering site. A dated photograph of a Hull shopfront in Helvetica or Arial is owed art.
- B-103 in build/DECISIONS.md records the data home, the face and the tone curve's placement.

Tests run (node test/oracles/C5/<file> dist), build fd6e34803a80 in dist:
- O1 pass on both seeds (worst lift 0.00143 against 0.008).
- O2 pass on both seeds.
- O3 pass on both seeds (residual 4.78% of the step, bound 6%).
- O5 pass on both seeds (one face used and loaded, two font files from the game's folder, OFL text shipped; its owed photograph listed).
- O6 machine screens pass on all 12 keyframes; the oracle's only miss is "judge owed" (no verdicts record), as expected before verification.
- O7 pass.
- O4 and O8 were running at the hand-off; O8's result is expected to be machine-pass with "judge owed" only.

Frames
lane/frames/ holds the twelve grey-day keyframes: o6-1990-01..06 and o6-20261207-01..06, JPEG 1600 px wide, 141 to 218 KB. The four street-to-shop frames come from O8's set when it finishes (street-to-shop-1990-02, -03 and -20261207-02, -03).

What is next (slice 2)
1. Finish O8 (its 20 frames a seed with cues) and copy 1990-02, 1990-03, 20261207-02, 20261207-03 as street-to-shop-1990-02.jpg, street-to-shop-1990-03.jpg, street-to-shop-20261207-02.jpg, street-to-shop-20261207-03.jpg (JPEG 1600 px, under 500 KB).
2. Run O4 (regression guard) and O5/O6 again on the final build.
3. The look is thinner than the recipe's: 5.12.5's vertex grime, macro rows, world-space variation, paint layer, bevels and the contact shadow, and 5.12.2 step 1's own energy-conserving bloom chain, are not built yet; UnrealBloomPass remains with a low strength. The blind judges named these as the visible gap. The recipe (J04) ranks grime and contact darkening third and fourth, so slice 2 should build grime.js and the contact pass before any tuning.
4. The indoor measurement at a door is taken just before the camera snaps into the room; it settles at the clamp's top (2.0). Measure again on the first frame inside so the office's own light sets the eye.

Files that matter
src/render/look.js (new), src/render/effects.js (chain), src/hook.js (look()), src/main.js (lookStep), data/light-weather.json (look_browser), data/letters-and-print.json (world_faces), src/fonts/ (two faces + OFL.txt), build.mjs (font copy), src/render/core.js (faces, brick, asphalt), build/DECISIONS.md (B-103).

Checks and results
- node build.mjs --out dist: built 8077 KB.
- O1 pass, O2 pass, O3 pass, O5 pass, O7 pass; O6 machine half pass, judged half owed. O4 and O8 in flight at the hand-off (their outputs are /tmp/o4.json and /tmp/o8.json).
- No oracle failed on its machine half.

status: done

What I did
Built C5 from its block, its tests, the recipe and the Saltline notes, reading no other C5 build (sources read: STAGE-1-PROMPT headings 2 to 5, build/briefs/build.md, build/CODEBASE-MAP.md, test/oracles/C5/ README and all eight oracles with c5lib, the A1 and A4a oracle libs, harness/keyframes.mjs and keyframe-rubric.json, the J04 LOOK-RECIPE-DRAFT and LOOK-STUDY, both SALTLINE notes, data/light-weather.json, data/letters-and-print.json, and part.py for 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 and AX-11; nothing from origin/stage-1-build's src, data or test/builder and nothing from a c5cmp branch).
- src/render/look.js (new): the sun's elevation from the file's own sun anchors, the exposure pin curve, the state, the six grade fields from colour_grade.by_state, a measured eye adaptation (7 by 5 render of the raw high-range scene before bloom and exposure, centre-weighted log average, eased at 1.5 s on the game's step clock, outdoors 0.6 to 1.0 and indoors 0.6 to 2.0), look()'s public data and its switch, the Machado colour-blind filters.
- src/render/effects.js: the renderer's own tone mapping off; a grade pass (exposure, white balance, lift/gamma/gain, contrast, saturation, ACES and AgX at 0.25, the display tone curve after the sRGB encode, split tone off by day and half at night, the AX-11 corner light cue, chromatic aberration, the filter hook); a finish pass (FXAA-lite, unsharp, display-space grain, dither); the room lamp at 34 x 0.31 = 10.54; the sky's procedural layer removed (5.12.9 item 3, O7); no drawn stains in the asphalt tile and no run marks in the brick, brick courses at 28 in 2.4 m (86 mm).
- window.LEDGER.look() in src/hook.js and lookStep on the logic step in src/main.js.
- One world face: Arimo (Liberation Sans, SIL OFL 1.1) served from src/fonts with OFL.txt, wired through @font-face, build.mjs, data/letters-and-print.json world_faces and every canvas lettering site. A dated 1986 to 1992 photograph of a Hull shopfront in Helvetica or Arial is owed art.
- B-103 in build/DECISIONS.md records the data home (light-weather.json look_browser), the face choice and the tone curve's placement.

Tests run, all against dist (build fbe1411e5951):
- O1 pass on both seeds (worst lift 0.00143 against TOL 0.008).
- O2 pass on both seeds (pin 4.0 at 19.1 degrees, grade equal to by_state.day, AgX 0.25, renderer tone mapping none).
- O3 pass on both seeds (flip on the use key, indoor adaptation settles at 2.0, residual 4.78% of the step against 6%).
- O4 pass on both seeds (153 pictures a seed, worst near-black share 0.5978 against 0.9).
- O5 pass on both seeds (used face Arimo, loaded from the game's folder; two font files; OFL text shipped; the owed photograph listed).
- O6 machine half pass on all 12 keyframes (near-black 0.0058 to 0.0725, luma spread 34.5 to 54.7); the oracle's only miss is "judge owed", as before verification.
- O7 pass (no part on 5.12.9's list in src/).
- O8 machine half pass (40 frames with cues, 20 a seed, all readable, none flat or near-black); the oracle's only miss is "judge owed".
So the machine halves of O6 and O8 pass; their judged halves need a fresh reviewer's record at verification.

Frames
lane/frames/ holds all sixteen: o6-1990-01..06.jpg and o6-20261207-01..06.jpg from O6's keyframe set, street-to-shop-1990-02.jpg, street-to-shop-1990-03.jpg, street-to-shop-20261207-02.jpg and street-to-shop-20261207-03.jpg from O8's frame set (02 at Mickey's door, 03 inside the office). All JPEG, 1600 px wide, 141 to 218 KB.

What is next (slice 2, if the advisor wants the recipe's full depth)
The machine screens all pass, but the recipe's bigger picture work is not built yet and the blind judges named it the visible gap: 5.12.5's vertex grime, macro rows, world-space variation, paint layer, bevels and the contact shadow, and 5.12.2 step 1's own energy-conserving bloom chain (UnrealBloomPass stays at a low strength). Build grime.js and the contact pass first. Also measure again on the first frame inside a door: the present measurement is taken just before the camera snaps in, so the indoor eye settles at its clamp top (2.0) and the office reads bright.

Files that matter
src/render/look.js (new), src/render/effects.js, src/hook.js, src/main.js, data/light-weather.json (look_browser), data/letters-and-print.json (world_faces), src/fonts/ (two faces and OFL.txt), build.mjs, src/render/core.js, src/render/maptown.js, src/render/extras.js, src/index.html, build/DECISIONS.md (B-103), lane/frames/ (16 pictures).

Checks and results
node build.mjs --out dist: built 8077 KB, build fbe1411e5951. Every oracle's machine half passes on both seeds; O6 and O8 report only "judge owed" for their judged halves. Commits: 4fb4e42d5 (the look), 864b89252 (hand-off and twelve keyframes), plus this hand-off and the four street-to-shop frames.

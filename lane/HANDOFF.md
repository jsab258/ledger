status: continue

What I did
- Read the job brief, build/briefs/build.md's "The builder", STAGE-1-PROMPT headings 2 to 4 and C5's block in 5, build/CODEBASE-MAP.md, test/oracles/C5/README.md, job J04's lane/LOOK-RECIPE-DRAFT.md and lane/LOOK-STUDY.md, and the two Saltline notes. Never read or copied C5 code or data from origin/stage-1-build or any c5cmp branch; sources read: my own copy, origin/flash-lane/J04's two lane files, production/lane, build/briefs.
- Built the grade and the light (5.4.1 5.4.3 5.10 5.12.2): src/render/look.js is the look's one owner. The sun's elevation from NOAA solar equations, the state and the exposure pin from light-weather.json's elevation curve, the grade from colour_grade, and the eye: a 7 by 5 measure pass of the raw scene before bloom and before exposure, the target from key, power and scene gain, eased on the game's step clock at 1.5 s, outdoors 0.6 to 1.0 and indoors 0.6 to 2.0. At the door the eye turns at once from a data estimate (look.eye.indoor_start_share) and the measure refines it after three time constants, so a picture of the doorway between spaces never steers it.
- window.LEDGER.look() returns the state as plain data and look({adaptation}) switches the eye alone (O2's read).
- One grade pass, no renderer tone mapping: exposure, white balance, lift, gamma, gain, ACES and AgX at 0.25, the data tone curve, contrast, saturation, split tone, vignette, light cue, grain and dither, sRGB encoded once. The sky's two noise layers are gone (5.12.9 item 3); the sky is a plain overcast gradient.
- Period lettering (5.12.9 item 12): data/letters-and-print.json world_faces carries six OFL faces (Oswald, Alfa Slab One, Marcellus SC, Fraunces, Courier Prime, Old Standard TT), each standing in for a 1990 letter of 4-SIGNAGE-AND-WEAR.md A2 with its dated photograph owed; src/render/faces.js loads them from the game's own folder, build.mjs copies the files and their OFL texts, and every kind of world lettering in core.js asks for a listed face. Georgia, Fredoka, Yellowtail, Playfair Display and Patrick Hand are no longer asked for.
- Numbers live in light-weather.json's new look block with src lines, not in code.

What is next (slice 2)
- Run the whole C5 suite on one build of the final tree and record it; O1, O2, O4, O5 and O7 were measured before the last indoor lighting and measure-rate change (O3, O6, O8 after), and a full rerun on one build is needed.
- The picture still shows repeated oval patches on the road and clean, flat materials: 5.12.5's grime, macro variation, brick relief and bevels are not built (LOOK-RECIPE-DRAFT 2.3 and 2.4; the largest visible gap). Add src/render/grime.js and the macro rows, kill core.js's nine ellipses and 26 dark runs, and add the finish pass (FXAA, unsharp, display grain, dither) if time allows.
- The bloom is still UnrealBloomPass; the recipe wants an energy-conserving mix (2.6).
- O6 and O8 fail only on "judge owed" (their machine halves pass); their records belong to the verifier.
- Every departure needs a build/DECISIONS.md line: the room light share (0.2), the indoor start share (1.46), the tone curve after the tone map and encode, the owned photographs.

Files that matter
- src/render/look.js (new): sun, state, pin, grade, eye, measure pass, look().
- src/render/effects.js: renderer tone mapping off, measure pass in the chain, the new grade shader, sky layers out, indoor light rebalanced, look uniforms each frame.
- src/render/faces.js (new), src/render/core.js, src/render/extras.js, src/render/maptown.js, src/ledger_screen.js, src/main.js, build.mjs.
- data/light-weather.json (look block), data/letters-and-print.json (world_faces).
- lane/frames/: the sixteen JPEGs.

Checks I ran and their results (node test/oracles/C5/<file> /tmp/dist-c5)
- O1 pass on both seeds, worst lift 0.00223 against TOL 0.008.
- O2 pass on both seeds; pin 4.0 at 18.47 and 17.41 degrees; grade the six data fields; AgX 0.25; renderer tone mapping none.
- O3 pass on both seeds; residual at 4.5 s 4.43% and 4.52% against 6%; picture at 4.5 s and 10 s within 0.002.
- O4 pass, 153 pictures a seed, worst near-black share 0.0364 against 0.9.
- O5 pass, six faces used and loaded from the game folder, six on the page, OFL texts shipped, six photographs owed.
- O7 pass, 186 files, nothing on 5.12.9's list.
- O6 machine half passes (six keyframes a seed, near-black 0 to 0.017, spread 40 to 60); fails only "judge owed: no verdicts record".
- O8 machine half passes (40 frames a seed, all readable through the three simulations); fails only "judge owed".
- Frames made: O6's six keyframes a seed and O8's street-to-shop normal frames 2 and 3 a seed, JPEG about 1600 px wide, 114 to 192 KB each, in lane/frames/.

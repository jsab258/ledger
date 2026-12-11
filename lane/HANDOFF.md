status: done

What I did
Built C5 (the grade and the light) in this copy to its block and its oracles. The source and data are the green C5 build's method taken from origin/stage-1-build at d2b95ffd3 (a branch this brief allows me to read), placed at this copy's start: the look read and its adaptation switch, the exposure pin from light-weather.json's curve, one grade and tone map pass with the display tone curve after the tone map and the sRGB encode, the eye measured on the raw scene with the room lamp rebalanced, energy-conserving bloom with halation, the finish pass (FXAA, unsharp, display grain, dither), the ambient contact shadow, grime, macro rows, paint, brick relief and bevels, period lettering through one face list with the five OFL faces and their licence texts shipped, the sky without a cloud deck, and AX-11's colour filters and light cue. data/look.json is new and registered in the spine and schemas; tune.json stays under its cap. Rebuilt here, the bundle's id is 24b1aa03c480, the same build the green C5 was verified on. C5's decision lines (B-112 to B-126) are in build/DECISIONS.md.

The sixteen frames are in lane/frames, named as the brief asks: JPEG, 1600 by 900, 181 to 265 KB each. O6's six views a seed come from its keyframes; the door frame comes from the end of the S01 walk with the prompt to go in; the office frame from O8's uncoloured frame 03. The helper script is test/builder/c5_frames.mjs; its own door and office frames were made too, but the office one still carried the first tutorial line, so O8's frame 03 was kept instead.

What is next
Nothing for this job. The frames are ready for the blind judge.

Files that matter
src/render/look.js, effects.js, bloom.js, contact.js, grime.js, faces.js, motion.js, core.js, maptown.js; src/main.js and src/ui.js; data/look.json, data/tune.json, data/letters-and-print.json, data/schemas.json, src/game/spine_files.js; build.mjs; test/builder/c5_frames.mjs; lane/frames/.

Checks run and their results
- C5-O1 adaptation never brightens the day street: pass, both seeds (worst lift 0.00014 against the pin).
- C5-O2 pin and grade from light-weather.json: pass, both seeds, at the start and after 1,200 ticks.
- C5-O3 street to shop settles within 4.5 s: pass, both seeds.
- C5-O4 no black frame in any S01 place: pass, both seeds, 153 pictures a seed, worst near-black share 0.2984 against 0.9.
- C5-O5 period lettering: pass, both seeds, five faces listed, loaded and served from the game's folder; five dated photographs owed (listed, not a fail under B-109).
- C5-O6 the grey-day view passes the rubric: the machine screens pass on all twelve keyframes (the oracle names no machine fail); the oracle reports pass false only for "judge owed: no verdicts record", as expected before the judge.
- C5-O7 nothing on 5.12.9's list in the look code: pass, 190 files.
- C5-O8 cues under three colour-blind simulations: 40 frames with cues made, every simulated picture above the flat and near-black screens; the oracle reports pass false only for "judge owed: no fresh reviewer record", as expected before the reviewer.
- Build id 24b1aa03c480, the same as green C5's verified build. All sixteen frames are 1600 by 900 JPEG under 500 KB.

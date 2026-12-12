status: continue

Job L01, slice 7 of at most 8: Mickey's corner to Saltline's standard, by day. This round went worst first on the critique: the white slab over the harbour, the flat sky, the blank gable, the garbled ghost sign and a plain shopfront. It is the first slice since 4 that could open the page, so every earlier unviewed change is now seen.

What I did, by critique point
- 3, the white glare slab (the worst fault in 02): found by probing. The visible harbour is the matt standard-material plane, not the shader water; its roughness 0.28 and metalness 0.3 threw one broad specular sheet off the flat sea into white. It is now roughness 0.74, metalness 0, dark. The three large harbour-mist planes were also stacking to a pale wall (fog colour blended 12 per cent to white, amount 0.16 plus 0.12 before nine); their colour is now fog times 0.88 and the amount roughly halved. In 02 the slab is a soft grey haze on the water with no hard blown edge.
- 3, sky: the cloud deck is heavier (up to a third of the sky at its thickest, was 15 per cent), its edges are torn by a finer noise octave, and the thin breaks catch a pale silver seam. Still held below white.
- 4, the blank gable: a bricked-up opening with its stone lintel and sill, three iron tie plates, a flue scar and a three-smear weather stain under the coping, chosen by place hash on the street-facing flank. The chimney stack got a corbelled foot course, a cement flaunching and a third pot at its own height.
- 5, Mickey's shopfront and ghost sign: the ghost sign's paint loss was carving the words apart (700 chips at up to 0.75 alpha and 16 full-height streaks); it is now 260 lighter chips and 8 streaks, so "SHIP STORES" reads and still looks faded. The shop glass got glazing bars in the fascia colour, a transom and a bottom rail, and the door a brass push plate and letterbox.
- 4, roofs: the slate texture has 16 courses (was 12) with a shadow line under each, a wider tone range, moss and a few faint wet streaks.

Blocked, and still the important part
- The ready-made start is still missing: /home/claude/ready-start does not exist and /home/claude/trusted/harness/ready-start holds only one-sim.wasm. The thirteen art files were copied as 2 by 2 grey placeholders from L03's /tmp/distL03 so the page would run; the world faces were restored from this repo's production/fonts (they were only sparse-checkout absent). So the frames carry the game's procedural brick, slate, stone and timber, but the road, plaza, wood, plaster and stone photo textures are flat grey, which understates material wear in the frames.
- No Claude reviewer round this slice: the frames are for the next critique.

Checks run and their results
- Build: node build.mjs against L03's node_modules and a stub ready start; passes, build b34736ff9326, art owed, same missing-font warnings as before (the build reads ready/art, which holds the grey placeholders).
- O6: machine screens pass both seeds (six keyframes a seed; worst near-black 0.1619 against 0.9; luma spread 18.07 to 56.82); fails only "judge owed" (no verdicts record).
- O8: machine half passes both seeds (40 frames, 20 a seed, every simulation neither flat nor near black); fails only "judge owed".
- Frames: lane/frames/ regenerated from this build's C5-1990 keyframes and ax11 1990-03-normal, 1600 px wide, 130 to 188 KB each.

Still standing, worst first
- The visible water is the matt plane; the shader water (chop, glints, swell, glint path) sits on another layer and does not cover this view, so the sea still reads as a hazy sheet at distance. Next probe: make the shader planes the visible surface, or give the matt plane the same chop and glints.
- The taxi is still a flat blue wedge with no paint reflection (fault 6); the interior is bright and flat (fault 8); the deck has no standing water in low boards or salt bleaching (fault 7); footpaths still repeat their black squares (fault 10); light remains even, with no strong key or cast shadow from the eaves (fault 1).

Files that matter
- src/render/maptown.js: M.water; the gable dressing and corbel/flaunch in building(); the shop glazing bars; ghostTex's paint loss.
- src/render/effects.js: the sky deck and seam; the water shader's glints and its own thinner fog.
- src/render/extras.js: the harbour mist's colour and amount.
- src/render/core.js: slateTex's courses.

status: continue

Job L03, slice 2 (Flash lane). Worked the Claude reviewer's Saltline critique worst first: the flat light first, then the dry wet surfaces, then the yard's empty stage. Build 1f1ab980ae1b. No C5 test has failed; O6 still fails only as "judge owed".

What I did
- Fault 1, light with a source (src/render/effects.js): one warm low sun all day, 13 to 23 degrees above the horizon over the water end, against a cool overcast fill; a single directional shadow map (2048, PCF soft, 70 m ortho box, bias and normal bias set, the projection updated after the bounds), as Saltline's 2.1 and 2.2; the sky shader got a pale warm break over the water and a lighter horizon band, held grey and never brightened; sun and hemisphere colours and levels retuned so fronts keep detail while edges catch the sun.
- Fault 2, wet ground does not look wet (src/render/core.js, src/render/maptown.js): the ground pass now has a wider puddle mask, a stronger planar reflection and a low sky sheen on every wet face, with a darker albedo; asphalt, flags, setts, planks and the ferry deck are glossier (roughness 0.55, 0.62, 0.52, 0.55, 0.48).
- Fault 1's local lights and fault 4's lit interior (src/render/maptown.js): a warm additive pool under every lamp column and a soft warm spill on the slabs outside each lit shop window, both drawn in code with no extra point lights; a faint haze material is defined but its cone was removed because it read as a grey triangle in the first frames.
- Fault 9, the yard (src/render/maptown.js): the bin and crates moved out of the outhouse footprint into the open; a stripped cab front end added (dark cab green bonnet, wings, grille, chrome bumper, headlamps and cut screen pillars); the bay lines dulled and broken more by the seed.
- lane/frames/corner-01.jpg, corner-02.jpg, corner-03.jpg: O6 views 02, 03 and 04, seed 1990, 1600 px wide, from build 1f1ab980ae1b.

What is next
- Cast shadows were enabled this slice but are still hard to see in the three frames (lamp posts stand without a shadow); check the shadow camera and the sun's side first next round, then make the terrace's long shadow across the road read.
- The cab bonnet reads as a dark green box from the high yard camera; give it a sunken open cabin, wheels and a lighter highlight so the shape says car.
- Still standing, worst first: brickwork still needs patched bricks, repointing and stronger soot (fault 3); shopfronts still need moulded depth, window lettering and clutter behind the glass (fault 4); sky still lacks cloud structure and the street lacks far silhouettes (fault 5); the pier and figure (fault 6); the office interior (fault 7); more street furniture and a cambered patched road (fault 8); rain still varies between views (fault 10); the caption box still cuts rooflines (fault 10's last item).
- The two judged halves (O6's verdicts, O8's cue verdicts) are owed as in every slice.

Files that matter
- src/render/effects.js: sun position, colour and intensity, the shadow map, the sky's sun break and horizon band.
- src/render/core.js: the ground wet pass, puddle mask, reflection strength and sky sheen; Batch meshes now cast and receive.
- src/render/maptown.js: lamp pools and shop spill, the yard's moved pieces and cab bonnet, dulled and broken bay paint.
- lane/frames/: the three JPEGs this round.

What I took from Saltline's code, and where it went
- 2.1 lighting: one low warm directional sun against cool ambient, no separate flat fill doing the work. Reimplemented in effects.js as a low warm sun and a reduced hemisphere light.
- 2.2 shadows: one directional shadow map, soft, with bias and normal bias, redrawn each frame. Reimplemented in effects.js; maptown.js and core.js make the merged town meshes cast and receive.
- 2.5 wet ground: a ladder from dry to damp to soaked to puddle, with the puddle a mirror and wet albedo darker. Reimplemented in core.js's ground pass and in the ground materials' roughness in maptown.js, without Saltline's shader text.
- 2.1 local lights: warm pools under lamps and light spilling from lit windows. Reimplemented as additive glows in maptown.js rather than extra point lights.
- Not taken: the post chain, planar sea, volumetric fog, the weapon and any Saltline code.

Checks run and their results
- Build: node build.mjs --out /tmp/distL03, build 1f1ab980ae1b.
- O6 both seeds on this build, captured twice: machine screens pass all six keyframes (worst near-black 0.0449 against 0.9; luma spreads 23.55 to 50.05); fails only as "judge owed", as before.
- The full C5 suite (O1 to O8) ran to the end on this build, in /tmp/c5run.txt and /tmp/c5-final.json:
  - O1 PASS both seeds; O2 PASS both seeds; O3 PASS both seeds; O4 PASS both seeds; O5 PASS both seeds; O7 PASS (188 files read).
  - O6 machine half PASS both seeds (six keyframes a seed; worst near-black 0.0449 against 0.9; luma spreads 23.55 to 50.05); fails only as "judge owed: no verdicts record (C5_VERDICTS)", as before.
  - O8 machine half PASS both seeds (40 frames through three colour-blind simulations); fails only as "judge owed: no fresh reviewer record (C5_AX11_VERDICTS)", as in the base hand-over.
  - The suite command: NODE_PATH=/opt/node-tools/node_modules C5_KEYFRAMES=/tmp/kf-final node test/oracles/C5/run.mjs /tmp/distL03 --out /tmp/c5-final.json.

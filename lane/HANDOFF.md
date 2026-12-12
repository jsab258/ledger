status: continue

Job L03, slice 5 (Flash lane). Worked the Claude critique's worst fault, light and cast shadow, first. The sunlight and shadow map were right, but two builders never gave their meshes cast and receive flags: map town sets its own as it builds, yet the prototype town, the rooms and the pieces outside map town kept three.js's defaults of false. src/main.js now calls effects.js's shadowScene() once after buildMapTown, so those parts cast and catch the sun's shadow. The map town's own leaves on buildings were already set.

The ready-made start is missing on this machine (/home/claude/ready-start has no wasm or art), so the game cannot be built as the real thing. A build was made with --scratch-no-town for a look only; it says FAULTS town on every frame and is not the game. The C5 oracle's page server also dies on any 404 (it writes 200 before reading the file, then writes 404 after the headers are gone), so the missing art had to be stood in for by tiny placeholders inside /tmp/distL03, never in the repository. No frame from this slice is fit to judge.

What I did
- src/main.js: import shadowScene and call it after buildMapTown. This is the one code change; effects.js is back exactly as slice 3 left it.
- Diagnosed the missing shadow: a probe page proved headless swiftshader draws a directional shadow map at 2048; the live scene had every standard mesh marked castShadow true and the sun map present at 4096, but the prototype town and rooms had no flags until shadowScene ran. With the call, the title view shows a cast roofline shadow on a brick wall.
- One sun retune was tried (swung across the quay, lower) and reverted: it raised the elevation to about 37 degrees and dropped the O6 luma spread from 52.6 to 49.9, against the low 13 to 23 degree sun the code promises. Not kept.

What is next
- Re-take the three corner frames on a machine with the ready-made start. The frames in lane/frames/ are still slice 3's build 0018658987be and do not show the new flags.
- Then the standing list, worst first: the sun still needs long soft shadows across the pavement (the azimuth is close to the street axis, so shadows fall along it); brick repeat and no patched bricks; fog depth and quay silhouette; road and pavement furniture; flat shopfronts; the figure; the office; the yard coping; the pier; roofs, gutters and aerials.

Files that matter
- src/main.js: the shadowScene import and call (line about 431).
- src/render/effects.js: shadowScene() at line 394, unchanged; sun and hemisphere levels unchanged from slice 3.

What I took from Saltline's code, and where it went
- 2.2 one directional shadow map, cast and catch on every static piece: this is the call added in main.js. No Saltline code copied.
- 2.1 key light against a cool fill: slice 3's sun 4.6 and fill 1.45 stand; this slice only made the map receive them.
- 2.7 contact darkening and per-vertex grime: already in matkit's facade patch from earlier slices; unchanged.
- Not taken: PCSS, the post chain, the planar sea, volumetrics.

Checks run and their results
- Build: node build.mjs --out /tmp/distL03 --scratch-no-town, build de2aa87941dd, then one experimental build 895f3d53b261 (sun retune, reverted).
- O6 on both builds: machine half fails on the scratch page because three to five of six keyframes are the black title screen (near black 94.5 per cent); the corner keyframe measures near black 0.015 and luma spread 52.6 on build de2aa87941dd, inside the rubric. "judge owed" as always.
- O1 to O5, O7 and O8 were not run: only one line changed and the build is not the real game without the ready-made start.
- No commit contains a frame or placeholder art.

A note for the lane: the 404 crash in test/oracles/A1/lib.mjs (writeHead 200 before readFileSync) will kill any oracle run whenever one requested file is missing; it is worth a verifier's one-line fix, read the file before writing the head.

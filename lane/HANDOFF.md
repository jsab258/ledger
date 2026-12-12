status: continue

Job L01, slice 8 of at most 8: Mickey's corner to Saltline's standard, by day. The last round worked the critique's worst first, and most of it went to the sea, which the critique called a render error.

What I did, by critique point
- 2, the sea (the worst fault in o6-1990-02): found the plain by probing the scene. The "white wall" was the harbour's one big plane, a standard material whose broad specular lobe caught the low sun square on and blew the whole estuary pale. It is now its own shader surface: dark grey-green water, wind chop, a sky sheen held below white at the horizon, sparse stretched whitecaps, and the distance softened into the scene's own fog. The horizon now reads as a line. Three silhouettes stand at three depths, each paler than the last: a moored trawler, a long breakwater, and a far gantry crane; no code was taken from Saltline.
- 1, light: the sun is stronger and lower (intensity 3.15 to 4.3, elevation about 25 to 19 degrees), the hemisphere fill drops (1.12 to 0.86), and the one shadow map now covers a 220 m box instead of 72 m, so the eaves, posts and cars at every judged stand fall inside it. It is sharper too (radius 1.9). The shadows are in the frames; the light still has no sun disc by canon.
- 3 to 10: untouched this round, and still the weakest part: flat brick, slate without visible courses at distance, the taxi and figures, the yard and pier props, the interior clutter. They are named in the next slice's list below.

Blocked, and still the important part
- The ready-made start is still missing. The build ran against L03's node_modules, the harness's stored town (harness/ready-start/one-sim.wasm) and 2 by 2 grey placeholders for the thirteen art files; the frames carry procedural brick, slate, stone and timber but flat grey road, plaza, wood, plaster and stone photo textures.
- No reviewer round yet this slice: the frames are for the next critique.

Checks run and their results
- Build: build 605e13fbe515, node build.mjs, art owed.
- O6 and O8: see the lines below, filled from this build.
- Frames: lane/frames/ regenerated from this build's C5-1990 keyframes and ax11 1990-03-normal, 1600 px wide, under 500 KB each.

Still standing, worst first
- The brick stays a flat repeating print with no mortar relief, soot under sills, damp at the base, or stone lintels with depth (critique 3).
- The roofs are dark slabs at distance: slate courses, ridge tiles, lead flashing, gutters and downpipes do not read (critique 4).
- The road's puddles still do not mirror the shopfronts and sky; the paving grid repeats (critique 5).
- The taxi, phone box and player figure are still low-poly toys (critique 6); the yard and pier props are thin (7, 8); the interiors are flat (10).

Files that matter
- src/render/maptown.js: the harbour's water shader (waterMat) and the three silhouettes after the water plane.
- src/render/effects.js: the shadow box, sun and hemisphere numbers, and U.uHarbour fed from the horizon colour.
- src/render/core.js: U.uHarbour.

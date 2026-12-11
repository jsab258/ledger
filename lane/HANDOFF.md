status: continue

Job L01, slice 1 of at most 8: Mickey's corner and the terrace towards Saltline's standard, by day. Worked worst first, a little of each: shape detail, then materials, then light and shadow. No C5 test regressed.

What I did, by critique point
- Fault 2, brick and stone: the wall brick is rebuilt in 86 mm courses with recessed mortar, per-brick tone and a height-derived normal map; the 26 dark runs and the coarse block tile are gone. A world-space macro tone in lit() breaks the tile across a wall, and building vertices carry a foot band darker for the first 0.9 m, so walls meet the pavement in shadow. Stone, kerb and trim share a dull stone family with the same macro. Render and pebbledash are still plain.
- Fault 6, light and shadow: one soft directional shadow map (PCFSoft, 2048, fitted to the view) now casts from the sun; the sun is a little stronger and the hemisphere fill weaker, so eaves, reveals and posts have form. Foot shading is baked into the building meshes. Shop-window light onto the pavement is not built yet.
- Fault 9, lettering, shopfront and street furniture: every sash is in a projecting stone surround with jambs, head, keystone and projecting sill; sashes have six-pane glazing bars and a sky reflection. House doors have stone cases and two worn steps. Shopfronts have a boarded fascia standing proud, a moulded cornice with dentils, pilasters with bases and caps, a panelled stall riser, a door frame and a step. Roofs have ridge tiles, painted eaves fascias and soffits, stacks with caps and terracotta pots; gutters have brackets, hopper heads, clipped downpipes and shoes. Kerbs are granite strips with a face and a dirty gutter band; cast-iron gully gratings sit in the gutters. One Mickey's cab waits at the rank (it also shows through the office window) and a hatchback sits up the street, each with a soft contact shadow. The road's TAXI marking is now worn buff paint, not a modern yellow bay box. Posters, cables, bins, a post box and pedestrians are still to come.
- Fault 8, the yard: wall copings are dull stone and the two bay outlines are now broken, dashed and partly missing rather than crisp white rectangles. Bins, crates, a drain and clutter are still missing.
- Fault 5, colour and air: day fog density is down from 0.0042 to 0.0028 so the street fades instead of walling off; the sky keeps its flat overcast but gains broad, slow tonal variation, no drawn deck. The cold blue-violet grade itself is untouched this slice.
- Faults 1, 3, 4, 7 and 10 (wet look, office, street-to-shop step, landing, figure) are unchanged and still the worst standing.

What is next
- Work the office and the street-to-shop step next (faults 3 and 4), then the figure (10), the landing (7) and the remaining street detail (posters, cables, bins, phone-box glass, pedestrians), then wet wall streaks and splash detail on the improved brick.

Files that matter
- src/render/core.js: brickTex (86 mm courses, mortar relief normal map), lit() (world-space macro; the extra tNoise declaration non-ground materials need).
- src/render/maptown.js: stone window surrounds, door cases, shopfront depth, ridge and eaves, gutters and pots, granite kerbs and gutter grime, drains, the rank cab and hatchback, footShade/put, worn bay marks, sash texture, worn TAXI marking.
- src/render/effects.js: the shadow map, sun and hemisphere balance, fog density, sky tonal variation.
- src/main.js: shadowScene() after the town is built.
- lane/frames/: o6-1990-01.jpg to o6-1990-05.jpg and street-to-shop-1990-03.jpg, 1600 px wide, 126 to 199 KB, converted by lane/convert.py.

Checks run and their results
- Build: node build.mjs --out /tmp/dist-l01, build 90cefdab215d (the full suite build); the frames are from build 390b7d13a279, the final build after the last geometry-only tidy.
- Full C5 suite on 90cefdab215d, both seeds: O1 PASS, O2 PASS, O3 PASS, O4 PASS, O5 PASS, O7 PASS. O6 machine screens PASS both seeds (worst near-black 0.0325 against 0.9; luma spread 23.47 to 48.86) and O8 captured 40 frames, 20 a seed, with cues; both fail only as "judge owed".
- Final O6,O8 on 390b7d13a279: O6 near-black worst 0.0317, luma spread 22.73 to 48.84, judge owed only; O8 40 frames with cues, judge owed only.
- Frames: all six under 500 KB.
- Read first: lane/BASE-HANDOFF.md, lane/CRITIQUE.md, SALTLINE-LOOK-NOTE and SALTLINE-CODE-NOTE, the J04 look recipe and study, and J07a's notes.

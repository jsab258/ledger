status: done

# F01 hand-off: Quay Street in one shot (the Fable look test)

One session, no helpers, nothing fetched from the web. The page is `/home/claude/fable-test/quay-street.html` (288 KB, one file; its only outside load is three.js r180 from cdnjs at a pinned version). Its parts are kept in `work/src/` and joined by `work/build.py`; the page itself is what counts.

## What I built

- The street from the game's data, never guessed. `work/extract_data.py` copies what the picture needs out of `data/map.json` (roads, quay edge, plots, doors, lamps, bollards, ladders, kiosks, furniture, name plates, ranks, props), the kit rows of `data/tune.json` (storey heights, window and door sizes, shopfront riser, head and pier, roof pitch, cope, yard wall, shelter, gangway, the hill's flat 12 m), `data/look.json`, `data/light-weather.json`, `data/places.json` (landmarks, door signs, Mickey's number), `data/rooms.json` (Mickey's office and yard), `data/vehicles.json` (colours, plate style) and the stands of `test/oracles/A4a/s01-places.json`. It is embedded as one constant.
- Cameras as the harness places them (`harness/reads/reads.js` view): map x east, y north, z up to world x, up, minus north; 50 degrees upright; near 0.1. `#stand=landing|quay_street_from_quay|mickeys_front&look=grey|bright` draws that stand still at 1600 by 900 and then sets `window.__ready = true` (after waiting for the card to finish). The other two stands of the file (`mickeys_yard`, `mickeys_office_inside`) are accepted by id and draw (the yard with a car in its bay; the office looking out through its lettered glass), but they were not worked on: rain still falls indoors in the inside view. `#eye=x,y,z&at=x,y,z` takes any camera. No hash: look round with the mouse (drag, W A S D, R and F, L for the other weather).
- Two weathers. Grey: a full cloud deck, rain falling, wetness 1, puddles full, the data's fixed soft key (bearing 200, 25 up) with wide faint shadows and no highlight of its own. Bright spell: low sun, broken cloud, the rain going off as a dark bank on the far side, wet ground drying in patches, glare on the wet, cloud shadows drifting over the ground.
- About 455,000 triangles in 32 meshes (one a material). Ready in 15 to 18 s a stand on this session's software renderer.

## How

- Builder (`10-util-builder.js`): one bucket a material, merged to one mesh each; all modelling in the map's own frame and turned to the world at the last step, as the harness does. Bevelled box, lathe, tube, sheared bar, profile extrusion, smooth loft (car bodies, hulls, net heaps), wheels. Colour lives in the vertices: a dirt rule on every part (wide and fine noise, tops lighter, a brown band in the bottom 0.2 m).
- Generators with seeds: terrace unit (carcass with real reveals, two over two sashes on two planes, stone sills and lintels, four panel door with fanlight and step, dentil course, slate roof laid in stepped courses, ridge tiles, verge fillets, fascia board, half round gutter on brackets, downpipe with clips, stack with oversailing courses, lead, pots and the odd aerial); timber shopfront (pilasters, consoles, panelled stall riser, mullions and transom, glazed door, canted fascia lettered from the sheet, moulded cornice with lead, blind, hanging board, the pawnbroker's three balls, TO LET board, roller shutters) with a room behind the glass (Mickey's office from rooms.json with its counter, bench, radio desk, cars' board and lit tubes); yard walls with copings, piers and plank gates; kerb stones one by one; the landing (boards, piles, walings, rails, gates, gangway, lower stage, company board, chalk board); lamp column, mooring and lane bollards, quay ladder, KX100 kiosk, pillar box, dustbins, benches, grit bin, crates, fish boxes, tubs, A boards, bicycles, litter and leaves, gullies and covers, drums, net heaps, lobster pots, rope coils, gulls, coal smoke from six pots; a lofted saloon and hatchback; cobles, two trawlers and the ferry.
- Placement: every map row in its place; the map's 241 props each grown into a small cluster; short authored lists for the landing, the quay and outside each shop.
- Textures (`40-textures.js`): baked on canvas at load, colour and height together, height turned into a normal map. Brick in English garden wall bond at 28 courses to 2.4 m (four tones from the Hook sheet's red), render, pebbledash, slate, three by two flags, granite setts, road metal, sawn boards, concrete. One label sheet for every sign, plate, notice, window and number plate, with a wear pass.
- Materials (`50-materials.js`): one patch on every lit material (wet row and macro row a material, streaks on walls, splash band at the foot that follows the hill, beads on paint and car paint). Ground kinds (tarmac, flags, setts, deck, road paint) add hollows, the dry to mirror ladder, rain rings and the mirror. Rooms behind glass take no sky light and carry their own. Far things sink into the horizon's own tone.
- Light: one sun with a 4,096 shadow map fitted to each stand, soft shadows by blocker search (penumbra from the data's source angle on the grey day, tight in the bright spell); sky shader captured once into the environment map; two planar mirrors (road level and harbour level).
- Post chain (`70-render.js`): half-float scene, contact shadow from depth at half size, air marched against the shadow map (capped by the data's fog ceiling, so never fog), bloom in six levels, exposure, ACES and AgX blended at 0.25, the data's day grade (lift, gamma, gain, contrast 1.06, saturation 0.8, rain's cuts), vignette, a trace of fringe, unsharp, grain, dither. The still is drawn several times with the lens nudged part of a pixel and averaged (8 times with 4x multisampling on a real card; 6 times without multisampling on a software renderer).

## From Saltline, by module and function

Read in its source: where the modules sit; the sky shader (SALTLINE_SKY); the shadow replacement (SALTLINE_SHADOW); the ground shader with its ripple, bicubic and reflection blocks. The level, props and backdrop code is minified into single lines of up to 180 KB; I did not read those line by line and leaned on the two notes for them. Nothing is copied; all code is my own.

- render: renderer tone mapping off and a half-float chain; the order of passes; contact shadow (12 taps on a three-turn spiral, radius 0.9 m growing with distance, faded on lit pixels, cool tint); the air march (steps packed toward the eye, two-lobe phase, 5.5 m height fall-off, near weight, far haze); bloom (weighted first level, tent upsample, 0.62 between levels, clamp 400); ACES with AgX at 0.25; unsharp 0.3 eased on edges, grain 0.02, dither. From the sky shader: cloud on a flat ceiling with warped noise, a second sample toward the sun for relief, the aureole's powers, far cloud melting into the horizon, one capture into the environment map with the disc left out. From the shadow code: blocker search, a disc turned by interleaved gradient noise, receiver plane bias, penumbra from blocker distance, edge fade.
- mats: the patch through onBeforeCompile; the wet and macro rows (the note's values as first values); upward faces wet fully, stretched-noise streaks on upright ones, the splash band, saturation up then darkening, beads.
- ground: the ladder's steps and numbers; ring ripples in three layers; the mirror from the eye's image under the plane, mip by roughness with the note's two formulas, the three stretched taps, the clamp at 48. Hollows come from world-space noise plus a gutter value in the vertices, where Saltline paints a mask.
- sea: a grid coarser with distance, near-black body, roughness by distance, wind patches, scum at the wall; no swell.
- fx: rain as instanced streaks in a box wrapped round the eye, never thinner than a pixel, faded near and at the box's edge, additive.
- level and props (from the scene note): the builder pattern and its helpers; authored lists with seeds, no scatter of my own; clusters of two to five along edges; relief modelled down to a centimetre; the dirt rule and the ground band; the lumpy sheet over hidden lumps (nets); labels drawn on canvas, worn by cutting chips out, packed on one sheet.
- backdrop: flat far geometry with colour in the vertices dimmed by distance; ships, one crane at low detail, gulls.
- Left out as the brief and 5.12.9 say: containers, hazard stripes, cranes at full punch, the amber grade, lens streak and flare, thunder, swell.

## Where the data or canon left me guessing

1. Four views or three. The brief names three stands and six frames but speaks of four views. I added a fourth of my own, `street_to_shop` (eye 119.4, 6.9, 1.8 looking at 125.1, 10.6, 2.1), guessed from L04n's picture; its two frames are in `frames/` as extras.
2. The bright spell's hour. The data gives no time, only "the real elevation for the date and the hour". An afternoon sun sits behind stands two and three and flattens them, so I took 10.15 on the morning of 15 October 1990 (bearing 140, 20 up, worked out for the data's latitude, itself marked a working assumption). Sun colour is 1, 0.89, 0.74, paler than the note's 1, 0.72, 0.42, to keep clear of amber. Cloud shadows on the ground are my addition.
3. Mickey's rank is a plain bay. vehicles.json says the firm's cars say CARS, never taxi; the build letters both ranks TAXIS. Only the public rank at the landing is lettered.
4. The map's scatter puts some props on the junction mouth and stands four foot-way bollards in a carriageway. The carriageway rule wins: those props are dropped and the bollards drawn at the pavement's back.
5. The map forbids pallets, skips and wheeled bins; there are none (L04n has pallets). The kiosk is the map's KX100, not a red box. The west cottages are single storey, as the map says.
6. The landing. The kit takes the gangway to minus 1.2 m but the water lies at minus 3.2, so I gave it a lower stage on piles at minus 1.2 and laid the ferry there. Neither is in map.json. "9.20" on the chalk board is from the S01 source line; MERIDIAN FERRY is places.json's owner.
7. Lettering. Fascia names, landmarks and door numbers are the data's. Sub-lines, A board texts, the Pilot's bill, the timetable and Agar and Co's number (960 233, in the data's 960 block) are mine. Faces are the browser's serif and sans, since nothing but three.js may come from the web (the map asks Marcellus SC for plates).
8. Values set by eye against the Hook sheet, not from data: exposure (no adaptation in a still), wet roughness between puddles 0.3 (the data's 0.06 made the whole road a mirror), air density at 0.3 of the data's with its ceiling kept, the grey key's own highlight switched off.
9. What lies beyond the map (far bank, dock sheds, the town on the hill) follows the build's own skyline kinds (bank, docks, town); every shape is mine.
10. West-side double yellow lines stop at 17.6 m so cars may park above them; my choice.

## What I would do next

1. A painted puddle mask a street (camber, gutters, broken flags) in place of noise.
2. Dry under cover: blinds, eaves and doorways, with drip bands; splash crowns in the rain.
3. Local reflections for plate glass (it mirrors only sky now) and a proper room behind every shop.
4. Three car bodies with cut arches; fuller smoke; washing and yard clutter behind the west side.
5. The night look with lamp light in the air, then the same street walked at eye height.
6. The two stands not worked on (the yard, inside the office).

## Checks

- All three stands and the extra view drawn in both weathers from the built page with `work/shot.js`; no page errors; free look tested.
- Not seen: the page on a real graphics card. There it takes the other path (4x multisampling, 8 averaged frames); that path ran here early in the session with 4 frames, on the software renderer only. Lettering uses the machine's own serif and sans faces, so signs may differ a little from machine to machine.
- No alcohol or gambling shown or lettered; no people; every name the game's or invented; no pallets, containers or hazard stripes.
- Page 288 KB; frames 1600 by 900, each under 500 KB (270 to 395 KB), taken from the built page by `work/shot.js` at the page's own defaults.

## Frames

`/home/claude/fable-test/frames/`: `landing-grey.jpg`, `landing-bright.jpg`, `quay_street_from_quay-grey.jpg`, `quay_street_from_quay-bright.jpg`, `mickeys_front-grey.jpg`, `mickeys_front-bright.jpg` (the six), and `street_to_shop-grey.jpg`, `street_to_shop-bright.jpg` (extras).

## Time

Started 11:03 UTC. All stands drawing in both weathers at 11:57 (54 minutes). Stopped at 12:31 UTC, judged done: 1 hour 28 minutes.

status: continue

Job L03, slice 1 (Flash lane). Read Saltline's own code and the two look notes, then rebuilt the fronts and street kit of
Mickey's corner the Saltline way: every mesh and texture generated in code, from parameters and a seed, never a loaded
file. No C5 test regressed: O1, O2, O3, O4, O5 and O7 pass; O6 and O8 pass their machine halves on both seeds and fail only
as "judge owed" for the fresh reviewer's records, exactly as in the base J05 hand-over.

What I did
- src/render/matkit.js (new): a seeded bake at load of every surface, made the way the Saltline code note's 2.6 and 2.7
  describe, reimplemented in LEDGER's own code. A tileable value-noise, fbm and Voronoi toolkit draws each tile's colour,
  height and roughness, and a Sobel pass turns height into a normal map. Recipes: brick in 24 courses by 8 in a 1.8 m tile
  (running bond, mortar that wanders, per-brick firing colour, pitting, soot, efflorescence, three clays); lime render
  (damp, hairline cracks, blown patches, lime bloom); dressed stone (tooling, chips, moss); slate courses with moss and
  rain; pavement flags (chips, tar repair, damp, sand joints); granite setts; asphalt (two Voronoi aggregates, crack
  sealant, a patch and oil); painted joinery; a four-pane sash-glass atlas (dark room, net curtains, a lit lamp, newspaper
  over a derelict pane).
- src/render/matkit.js facade(): a shader patch over the town's own lit() lamp light that varies albedo and roughness by
  world position (so a wall of many pieces reads as one wall and a 1.8 m tile never stamps a repeat), darkens the foot of
  walls, draws vertical rain streaks, a splash band, and makes wet faces darker and glossier from the weather's wetness.
- src/render/frontkit.js (new): generators. A front wall 26 cm thick built round real rectangular openings (stacked
  openings handled, so shop holes and upper windows share a wall); sash windows with a 20 cm reveal, painted linings, stone
  sill and lintel or a brick soldier course with keystone, an outer frame and two sashes with glazing bars; door cases with
  jamb, head, cornice on brackets, fanlight and stone steps; the shopfront with panelled stall riser, pilasters and caps,
  display glazing split by mullions with a transom, a recessed door and fanlight, and the fascia board and cornice; gutters
  on brackets and a swan-neck downpipe with a shoe; a ridge along the street and an eaves fascia; chimney cap and two
  terracotta pots, one set askew by the seed. Also the street kit: a cast-iron lamp column (stepped base, tapered shaft,
  ladder rest, four-sided lantern), a K6 red telephone box with three panes a side and a dome, a pillar box, a ribbed bin,
  cast-iron drain covers, and granite kerb stones laid as individual setts.
- src/render/maptown.js: the map town's fronts now go through frontParts(), each plot seeded by its name, its carcass set
  26 cm back so the openings are real; enterable shops (Mickey's) get their upper storey cut and glazed the same way; the
  shop display glass keeps Mickey's own room behind it. Added faded painted ghost advertisements (MURRAY'S TEA and
  QUAY SOAP, drawn in code) on the gable ends the two Quay Street rows turn to the quay, a worn bay-line paint in the yard,
  stone yard copings, and yard life: a drain by the gate, a bin, crates, puddles, moss at the wall foot and a downpipe.
- lane/frames/corner-01.jpg, corner-02.jpg, corner-03.jpg: the O6 views 02 (Quay Street from the quay), 03 (Mickey's
  front) and 04 (the yard), seed 1990, 1600 px wide, from this build.

What is next
- Give a share of the plots the lime-render bake (the bake exists and is not yet placed on a building) and split the front
  material by plot so a terrace mixes brick and render.
- In Mickey's yard the bin and crates fall inside the two outhouse footprints, so corner-03 still reads empty; move them
  into the open, and add the cab bonnet, more puddles and drain marks the critique asks for. The lamp lantern is too
  pale in daylight, and Mickey's fascia could use stronger hand-painted lettering.
- True instancing for the repeated sash parts, and more street furniture (post box already in, bus-stop flag, bins), period
  vehicles and a distant pedestrian, and the yard's cab bonnet and clutter the J05 critique asks for.
- The caption box still sits over rooflines (the J05 critique's fault 10), and the office furniture and blocky counter
  remain (fault 3); both are outside this slice's front-and-street kit.
- Act on the Claude reviewer's notes on these three frames, worst first, next slice.

Files that matter
- src/render/matkit.js: the bakes, the glass atlas and the facade wet/grime patch.
- src/render/frontkit.js: frontParts(), wallPieces(), sashWindow(), doorCase(), shopFront(), and the street kit
  (lampPost, phoneBox, pillarBox, streetBin, drain, kerbRun).
- src/render/maptown.js: the integration (materials M, frontParts call, upper storey for enterable shops, ghost signs,
  yard life, street pieces).
- lane/frames/: the three JPEGs this round.

What I took from Saltline's code, and where it went
- 2.6 procedural textures: one recipe per surface writing colour, roughness and height, then a normal map from height.
  Reimplemented in JS canvas bakes in matkit.js (brick, render, stone, slate, flags, setts, asphalt, joinery, glass atlas).
- 2.6 material shader injection: a four-number wet setting and macro variation per material, streaks on vertical faces, a
  splash band at the foot, wet albedo darkened and saturated, lower roughness when wet. Reimplemented as facade() in
  matkit.js, driven by the town's uWet, without Saltline's code.
- 2.7 geometry detail that reads as texture: real depth in openings, reveals, rounded/stepped trim, contact darkening.
  frontkit.js gives the openings and reveals real depth and the sills/lintels/cornices real projections; the foot grime
  darkening stands in for contact occlusion.
- 2.12 static batching: everything repeated is merged per material (maptown's put()), and every repeat is varied by a seed
  from the plot name, the way Saltline merges its statics and tints its containers.
- Not taken: the post chain, planar reflection, volumetric fog and rain (LEDGER already has its own look and wet ground),
  the first-person weapon, and any Saltline code itself.

Checks run and their results
- Build: node build.mjs --out /tmp/distL03, build 90d5f5eebd8e.
- O6 on this build, both seeds (run alone and again in the full suite): machine screens pass on all six keyframes (worst near-black 0.0398 against 0.9; luma
  spreads 29.8 to 50.2); fails only as "judge owed", as before.
- The full C5 suite (O1 to O8) ran to the end on this build; its result is recorded at the bottom of this file.

C5 suite result (complete, build 90d5f5eebd8e)
- O1 PASS both seeds (worst lift 0.00018 and 0.00073 against the 0.004 tolerance).
- O2 PASS both seeds (pin 4.0 at 18.5 degrees, day grade and tone map as light-weather.json and colour_grade).
- O5 PASS both seeds (all five world faces used, loaded and served; five dated photographs owed as before).
- O7 PASS (no line of src names a part on 5.12.9's list; 188 files read).
- O3 PASS both seeds (indoor adaptation settles to 1.1997; residual share 4.78% against the 6% limit; picture means 0.2218 and 0.2228).
- O4 PASS both seeds (no near-black frame at any stand, on the S01 walk or in the office).
- O8 PASS machine half both seeds (40 frames through three colour-blind simulations; none flat or near black); fails only as
  "judge owed: no fresh reviewer record (C5_AX11_VERDICTS)", as in the base hand-over.
- The full suite command: NODE_PATH=/opt/node-tools/node_modules C5_KEYFRAMES=/tmp/kf-final node test/oracles/C5/run.mjs
  /tmp/distL03 --out /tmp/c5-final.json.

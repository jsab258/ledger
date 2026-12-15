status: ready for review

# LOOK-1 hand-off: the prototype's whole look in one pass, in the game itself

One session on branch `look-1` (worktree `/home/claude/lookjob`), no helpers, nothing fetched from the web. Everything below is the game's own source and data; nothing is a second copy beside the old code. The final frames are in `/home/claude/lookjob-frames/`.

## What was built

1. The street as F01 draws it, on every plot the prototype shows. Each plot's building is F01's terrace unit: walls with real reveals, sashes on two planes, stone sills and lintels, panelled doors with fanlights and steps, slate roofs in courses with ridge tiles, gutters on brackets, downpipes, stacks with pots, and the timber shop fronts (pilasters, stall riser, mullioned glass, lettered fascia, cornice, blinds, hanging boards, the pawnbroker's balls, the to let board, a room behind the glass). Yards have brick walls with copes and plank gates; the landing has its deck, beams, piles, rails and gangway; the street has F01's lamp columns, bollards, ladders, kiosk, pillar box, bus stop and name plates, and a bus shelter at the stop the map names. Chimney smoke rises from the pots the data lights a fire under.
2. Baked textures and one label sheet. Brick (English garden wall bond), render, pebbledash, slate, flags, setts, road metal, boards and concrete are baked at load from the Hook sheet's tones in `data/look.json`; every sign, plate, window and notice is drawn once on one sheet. No crimson brick and no pink flag: the brick's tones are the sheet's as the advisor measured them, with F01's mix of burnt headers and dark stretchers quietened; the flags are the sheet's four greys drawn toward their mean.
3. Materials. Every lit surface of the map town is three's standard material under one patch: variation that breaks the tile, a dirt film, soot under ledges, a dark foot band, wet rows (upward faces wet whole, upright ones in streaks, beads on paint), dry under cover (blinds, the roofed shelters, the bus shelter, parked cars). Ground kinds add hollows, the gutter's share baked in the vertices, the ladder from damp to standing water, rain rings and the street's own mirror.
4. Light. The key always casts soft shadows (a blocker search and a disc filter): tight in a bright spell, faint and wide on the grey day from the data's fixed direction. The grey sky is a modelled deck of cloud over the game's own two tones. Surfaces mirror the sky as a smooth dome made from the frame's own sky tones; the level ground's mirror holds the sky itself and is read wider by roughness. A half-size pass adds the light the air throws back: the sun's shafts in a spell and the cones under the lanterns by night.
5. The weathers run through the game's own state: `LEDGER.setWeather` as before, and `LEDGER.wet()`, which is new and gives the wet state and its switches as `test/oracles/C6/README.md` asks (weather, wetness, puddles, brightSpell, view 'wetness' and 'sunlit'). The game keeps no puddle level of its own, so the picture takes one from the wetness (`look.puddle_from_wet`) unless a test sets one. Rain drops are not drawn under cover.
6. The night. One map of the lamps' pools is baked at load (the sodium lanterns by the data's cone with a skirt, the lit shop fronts' spill, the ground's height) and read by every surface and by the people; the lanterns' bowls, the lit windows and the rooms behind glass carry their own light; the six lanterns nearest the eye lay their own highlight on wet ground; the lanterns' cones hang in the air; the sky light by night is the town's glow on low cloud.
7. The fault. On the stepped clock the picture is drawn at once whenever control has changed hands since it was last drawn (`src/main.js` `lookAfterSteps`, `turnNow`), so the first frame of play shows Frank on the landing (`first_frame-grey.jpg`, taken with no step and no wait after control came back).
8. The frame's cost. A plot keeps only its walls as its own mesh; every other bucket of every front, yard wall and outhouse is pooled into one mesh a material for the town, and the props and rooms are left out of the mirror. Read on this session's machine at 1280 by 720 through `LEDGER.benchmark` (shadow pass, mirror and picture together): 671 draw calls and 1.23 million triangles at `quay_street_from_quay` in the bright spell, the busiest of the stands (the first pass stood at 1,477 calls). Frame time on his card was not measured: this machine draws in software (about 2.5 s a frame), so 8.11.1's 16.7 ms is still to be read on the RX 6700.

## How, by file

- `src/render/maptown.js` (rewritten in place): the game's own plan, levels, doors, places, rooms and interiors are kept; the carcass, fronts, ground detail, yards, landing, shelters and street things are replaced by the generators below, one builder a plot. The tail bakes the lamp map, takes the one picture the plate glass mirrors, pools the buckets and sets out the smoke.
- `src/render/fronts.js` (new): the generators, on the kit's measures from `data/tune.json` and the authored fronts of `data/street-dress.json` `fronts`.
- `src/render/bake.js` (new): the baked tiles and the label sheet.
- `src/render/grime.js` (rewritten in place): the one patch (`grimed`), the sky dome (`SKY_GLSL`), the soft shadow read (`softShadows`), the lanterns' highlights (`GLINTS`), the room glow, the calibrated dry albedo (`calibrate`), the list of patched materials for `LEDGER.wet()`.
- `src/render/dressbuilder.js` (extended): the dirt rule, the foot band, the gutter share, wall uv offsets, bucket suffixes.
- `src/render/effects.js` (extended): the shadow type and box, the grey key, the sky's deck and its turn for the mirror, the mirror with the sky and its smaller copies, the sky tones for the dome, the wet state (`wetState`, `wetLook`), the lamps by night, the sheltered boxes nearest the eye, the wet views (`drawWetView`), no rain under cover.
- `src/render/airlight.js` (new): the light in the air.
- `src/render/dress.js`, `src/render/parkedcars.js`, `src/render/core.js`, `src/render/look.js`: the dressing and the cars take the town's materials; new shared uniforms; readers for the new data rows.
- `src/main.js`: `LEDGER.wet()` and the redraw fault.
- `data/look.json`: new number rows and, a material, its wet row, its ground rows and its finish; `data/street-dress.json`: `fronts`; `data/schemas.json`: both amended. `python3 harness/data_validator.py --data data` gives 0 failures.

## What came from F01, by file and function

All of it is written anew as the game's code on the game's data; F01's page is not loaded or copied whole.

- F01 `10-util-builder.js` (builder, dirt rule) to `dressbuilder.js` `Dresser` (`dirt`, `g0`, `aux`, `uo`, `sfx`, `tri`, `extrude`).
- F01 `40-textures.js` (bake, the tiles, the label sheet, `drawBoard`, `distress`) to `bake.js` `bakeTextures`, `Sheet`, `drawBoard`, `distress`; the tones now come from `look.colour.*` rows.
- F01 `50-materials.js` (`GLSL_COMMON`, `GLSL_SURF_A`, `GLSL_SURF_R`, `GLSL_BEADS`, `GLSL_GROUND_PARS`, `GLSL_GROUND_A`, `GLSL_GROUND_REFL`, `GLSL_SHADOW`, `makeMat`) to `grime.js` `COMMON_F`, `SURF_A`, `SURF_R`, `BEADS`, `GROUND_PARS`, `GROUND_A`, `GROUND_REFL`, `shadowRead`, `grimed`.
- F01 `60a-ground.js` (lanes with a gutter value, kerb stones, cope stones) to `maptown.js` `lanes`, `kerbStones` and the cope.
- F01 `60b-buildings.js` and `60c-fronts.js` (`wallHoles`, window cells, `sash`, `houseDoor`, `roof`, `downpipe`, `chimney`, `shopfront`, the room behind glass, the terrace unit, `FRONTS`) to `fronts.js` of the same names (`winCell`, `shopRoom`, `terrace`) and to `data/street-dress.json` `fronts`.
- F01 `60d-things.js` (`lampColumn`, `mooringBollard`, `laneBollard`, `quayLadder`, `kiosk`, `pillarBox`) to `fronts.js` of the same names; `60z-street.js` (the landing's deck and fittings) to `maptown.js` `landing`.
- F01 `70-render.js`: `GLSL_SKY` (the grey deck) to `effects.js` `SKY_F`; `renderMirror` to `renderReflection` (the sky in the mirror, read by its smaller copies); `LOOKS.grey` and `LOOKS.bright` with `placeShadow` to the key in `frame()`; `GLSL_WATER_A` to the harbour's patch in `maptown.js`; `GLSL_VOL` and `GLSL_VBLUR` to `airlight.js`; its coal smoke to the smoke in `maptown.js`.
- Not F01's: the night (F01 has none), the smooth sky dome (F01 blurs a picture of its sky; see the guesses), the lanterns' highlights, the pooled buckets, `LEDGER.wet()`.

## What came from Saltline's methods

Saltline's code was not copied and, in this session, not read line by line: its methods reached the game through F01's port of them, which F01's hand-off lists by Saltline module (render, mats, ground, sea, fx, level). They are: the patch through onBeforeCompile with a wet row and a macro row a material (`grime.js` `grimed`); the ground's ladder, ring ripples and the mirror read by roughness with three stretched taps and a clamp (`grime.js` `GROUND_A`, `GROUND_REFL`); soft shadows by blocker search (`grime.js` `shadowRead`); the air walked along the line of sight with two lobes of forward scatter and a blur that keeps to depth (`airlight.js`); the near-black harbour with chop that dies with distance (`maptown.js`); the builder with one bucket a material, the dirt rule and labels worn on one sheet (`dressbuilder.js`, `bake.js`). I searched Saltline's source once for a night method (lamps, lanterns, sodium) and found none: the night is this session's own, on the data's lamp.

## Test results

RESULTS

## What I would do next

1. Read the frame time on his card (8.11.1) and run the oracles that could not run here with their pictures (below).
2. The mirror stands at one level (the quay road's). Quay Street climbs 3 m, so on the hill the wet ground mirrors the sky's dome and the lanterns' highlights but not the buildings. A second plane up the hill, or a short screen-space read, would mend it.
3. A painted puddle mask a street in place of noise, and the simulation's own puddle level (`wet_road.puddles` is in the data and unbuilt) in place of `look.puddle_from_wet`.
4. Frank's coat and the townspeople under the wet patch (C6-O7 and part of C6-O1): `LEDGER.wet()` reports `coat: 0` and lists people's materials with no wet row.
5. The night on the real card: the lamp levels are set by eye on a software renderer. The landing has no lamp of its own in `data/map.json`, so by night it stands in the sky's glow alone; a lit ferry and the far bank's lights on the water would lift it.
6. Rooms behind every shop (only Mickey's is a real room), drip bands under blinds, the pavement's puddles from a painted mask (they read as wet patches from above, the yard's as water).
7. Rows no code reads any more can be dropped once the tests are amended: `look.grime_contact_height_m`, `look.grime_up_gain`, `look.grime_film_share`, `look.brick_course_mm`, the nine `look.paint_*` rows, `look.colour.mortar_rgb`, `look.colour.mortar_soot_rgb`, `look.colour.jitter`, `look.gable_window`, `look.gable_name`, `look.wet_blend`, `look.wet_puddles`, `look.wet_glint`, `look.wet_grazing`, `look.wet_upright`; and `look.shadow_reach_m` and `look.shadow_radius`, which `effects.js` still reads into two constants nothing uses.

## Where the data or canon left me guessing

1. The fronts. F01's table of authored fronts is now data. Two rows are mine: Dobson's chip shop and Harrison's pawn, lettered with the map's names and trades, paints of my choosing. Which shops are lit late is my guess (Mickey's office, the Washeteria, the chip shop); canon gives no hours.
2. The snooker hall's board. The map names the plot the snooker hall and F01 lettered a board for it; I kept it as the map's own place and a game of skill. If the content rule reads it as too near gambling, drop the `board` from the `quay_snooker` row.
3. Sky and light levels are by eye beside F01's frames: the grey key at half the old key with the sky light at 1.5; the spell's sky light raised to 1.3 so shade keeps about the grey day's light (C6's Finish); the departing rain bank at 0.7 of F01's (C5b had 0.25, which left the wet street nothing light to mirror on that side).
4. What surfaces mirror. three's blurred set of a sky picture is drawn through a lens, and the harness's fixed view takes every lens over; under a fixed view any change of weather left the harbour black. So surfaces read a smooth dome from the sky's own tones instead. Clouds show in the level ground's mirror but not on glass or on the harbour.
5. Standing water gives back 0.18 of what stands over it looking straight down (water's own is about 0.02; F01 used 0.06), so that puddles on pale flags read as water from a high camera. The flag's dry reflectance is 0.25, the dark end of C6's band.
6. The night. Sodium colour is the game's own (`core.js` uSodium). The lamp's lumens are not carried through a physical chain: pool, skirt, bowl, window and room levels are set by eye. The night frames are at 22:30 in drizzle.
7. The bus shelter's measures, the share of windows lit by night, the puddle level from the wetness and the smoke's thickness are builder's first values, each a row with its src.
8. Kept from F01's guesses: Mickey's rank is a plain bay and only the public rank is lettered TAXIS; foot-way bollards the map stands in a carriageway are not drawn. The radio's face in the office was redrawn so it cannot read as a die.
9. The dropped paint layer. C5's chips and rust runs on paint are no longer drawn (their rows stay in data); F01's dirt rule and beads stand in.

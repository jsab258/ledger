status: ready for review

# LOOK-1 hand-off: the prototype's whole look in one pass, in the game itself

One session on branch `look-1` (worktree `/home/claude/lookjob`), no helpers, nothing fetched from the web. Everything below is in the game's own source and data; nothing is a second copy beside the old code. The final frames are in `/home/claude/lookjob-frames/`.

## What was built

1. The street as F01 draws it, on every plot the prototype shows. Each plot's building is now F01's terrace unit: walls with real reveals, sashes on two planes, stone sills and lintels, panelled doors with fanlights and steps, slate roofs in courses with ridge tiles, gutters on brackets, downpipes, stacks with pots, and the timber shop fronts (pilasters, stall riser, mullioned glass, lettered fascia, cornice, blinds, hanging boards, the pawnbroker's balls, the to let board, a room behind the glass). Yards have brick walls with copes and plank gates; the landing has its deck, beams, piles, rails and gangway; the street has F01's lamp columns, bollards, ladders, kiosk, pillar box, bus stop and name plates, and a bus shelter at the stop the map names.
2. Baked textures and one label sheet. Brick (English garden wall bond), render, pebbledash, slate, flags, setts, road metal, boards and concrete are baked at load from the Hook sheet's tones in `data/look.json`; every sign, plate, window and notice is drawn once on one sheet. No crimson brick and no pink flag: the brick's tones are the sheet's as the advisor measured them, the flags' are its four greys drawn toward their mean.
3. Materials. Every lit surface of the map town is three's standard material under one patch: variation that breaks the tile, a dirt film, soot under ledges, a dark foot band, wet rows (upward faces wet whole, upright ones in streaks, beads on paint), dry under cover (blinds, the roofed shelters, the bus shelter, parked cars). Ground kinds add hollows, the gutter's share baked in the vertices, the ladder from damp to standing water, rain rings and the street's own mirror.
4. Light. The key always casts soft shadows (a blocker search and a disc filter): tight in a bright spell, faint and wide on the grey day from the data's fixed direction. The grey sky is a modelled deck of cloud over the game's own two tones. The sky's picture is what every surface mirrors. The street's mirror now holds the sky and is read wider by roughness. A new half-size pass adds the light the air throws back: the sun's shafts in a spell and the cones under the lanterns by night.
5. The weathers run through the game's own state. `LEDGER.setWeather` as before; `LEDGER.wet()` is new and gives the wet state and its switches as `test/oracles/C6/README.md` asks (weather, wetness, puddles, brightSpell, view). The game keeps no puddle level of its own, so the picture takes one from the wetness (`look.puddle_from_wet`) unless a test sets one.
6. The night. One map of the lamps' pools is baked at load (the sodium lanterns by the data's cone, the lit shop fronts' spill, the ground's height) and read by every surface and by the people; the lanterns' bowls, the lit windows and the rooms behind glass carry their own light; the six lanterns nearest the eye lay their own highlight on wet ground; the lanterns' cones hang in the air.
7. The fault. On the stepped clock the picture is now drawn at once whenever control has changed hands since it was last drawn (`src/main.js` `lookAfterSteps`, `turnNow`), so the first frame of play shows Frank on the landing.
8. Draw calls. A plot keeps only its walls as its own mesh; every other bucket of every front, yard wall and outhouse is pooled into one mesh a material for the whole town.

## How, by file

- `src/render/maptown.js` (rewritten in place): the game's own plan, levels, doors, places, rooms and interiors are kept; the carcass, fronts, ground detail, yards, landing, shelters and street things are replaced by the generators below, one builder a plot. The tail bakes the lamp map, takes the one picture the plate glass mirrors, and pools the buckets.
- `src/render/fronts.js` (new): the generators, taking the kit's measures from `data/tune.json` and the authored fronts from `data/street-dress.json` `fronts`.
- `src/render/bake.js` (new): the baked tiles and the label sheet.
- `src/render/grime.js` (rewritten in place): the one patch (`grimed`), the soft shadow read (`softShadows`), the room glow, the sky picture's hand-over, the calibrated dry albedo (`calibrate`), the list of patched materials for `LEDGER.wet()`.
- `src/render/dressbuilder.js` (extended): the dirt rule, the foot band, the gutter share, wall uv offsets, bucket suffixes.
- `src/render/effects.js` (extended): the shadow type and box, the grey key, the sky's deck and its turn for the mirror, the mirror with the sky and its smaller copies, the sky's picture for surfaces (`skyPicture`), the wet state (`wetState`, `wetLook`), the lamps by night, the sheltered boxes nearest the eye, the wet views (`drawWetView`).
- `src/render/airlight.js` (new): the light in the air.
- `src/render/dress.js`, `src/render/parkedcars.js`, `src/render/core.js`, `src/render/look.js`: the dressing and the cars take the town's materials; new shared uniforms; readers for the new data rows.
- `src/main.js`: `LEDGER.wet()` and the redraw fault.
- `data/look.json`: new number rows and, a material, its wet row, its ground rows and its finish; `data/street-dress.json`: `fronts`; `data/schemas.json`: both amended. The data validator passes.

## What came from F01, by file and function

All of it is written anew as the game's code on the game's data; F01's page is not loaded or copied whole.

- F01 `10-util-builder.js` (builder, dirt rule) to `dressbuilder.js` `Dresser` (`dirt`, `g0`, `aux`, `uo`, `sfx`, `tri`, `extrude`).
- F01 `40-textures.js` (bake, the tiles, the label sheet, `drawBoard`, `distress`) to `bake.js` `bakeTextures`, `Sheet`, `drawBoard`, `distress`; the tones now come from `look.colour.*` rows.
- F01 `50-materials.js` (`GLSL_COMMON`, `GLSL_SURF_A`, `GLSL_SURF_R`, `GLSL_BEADS`, `GLSL_GROUND_PARS`, `GLSL_GROUND_A`, `GLSL_GROUND_REFL`, `GLSL_SHADOW`, `makeMat`) to `grime.js` `COMMON_F`, `SURF_A`, `SURF_R`, `BEADS`, `GROUND_PARS`, `GROUND_A`, `GROUND_REFL`, `shadowRead`, `grimed`.
- F01 `60a-ground.js` (lanes with a gutter value, kerb stones, cope stones) to `maptown.js` `lanes`, `kerbStones` and the cope.
- F01 `60b-buildings.js` and `60c-fronts.js` (`wallHoles`, window cells, `sash`, `houseDoor`, `roof`, `downpipe`, `chimney`, `shopfront`, the room behind glass, the terrace unit, `FRONTS`) to `fronts.js` of the same names (`winCell`, `shopRoom`, `terrace`) and to `data/street-dress.json` `fronts`.
- F01 `60d-things.js` (`lampColumn`, `mooringBollard`, `laneBollard`, `quayLadder`, `kiosk`, `pillarBox`) to `fronts.js` of the same names; `60z-street.js` (the landing's deck and fittings) to `maptown.js` `landing`.
- F01 `70-render.js`: `GLSL_SKY` (the grey deck) to `effects.js` `SKY_F`; `renderMirror` to `renderReflection` (the sky in the mirror, read by its smaller copies); `LOOKS.grey` and `LOOKS.bright` with `placeShadow` to the key in `frame()`; `GLSL_WATER_A` to the harbour's patch in `maptown.js`; `GLSL_VOL` and `GLSL_VBLUR` to `airlight.js`.

## What came from Saltline's methods

Saltline's code was not copied and, in this session, not read line by line: its methods reached the game through F01's port of them, which F01's hand-off lists by Saltline module (render, mats, ground, sea, fx, level). They are: the patch through onBeforeCompile with a wet row and a macro row a material (`grime.js` `grimed`); the ground's ladder, ring ripples and the mirror read by roughness with three stretched taps and a clamp (`grime.js` `GROUND_A`, `GROUND_REFL`); soft shadows by blocker search (`grime.js` `shadowRead`); the air walked along the line of sight with two lobes of forward scatter and a blur that keeps to depth (`airlight.js`); the near-black harbour with chop that dies with distance (`maptown.js`); the builder with one bucket a material, the dirt rule and labels worn on one sheet (`dressbuilder.js`, `bake.js`). I searched Saltline's source once for a night method (lamps, lanterns, sodium) and found none: the night is this session's own, on the data's lamp.

## Test results

RESULTS_TABLE

## What I would do next

1. The mirror stands at one level (the quay road's). Quay Street climbs 3 m, so on the hill the wet ground mirrors the sky's picture and the lanterns' highlights but not the buildings. A second mirror plane up the hill, or a short screen-space read, would mend it.
2. A painted puddle mask a street in place of noise, and the simulation's own puddle level (`wet_road.puddles` is in the data and unbuilt), in place of `look.puddle_from_wet`.
3. Frank's coat and the townspeople under the wet patch (C6-O7 and part of C6-O1): `LEDGER.wet()` reports `coat: 0` and lists people's materials with no wet row.
4. The night on the real card: the lamp levels are set by eye on a software renderer; the bloom on the lantern bowls and the cones in mist want his eye.
5. Rooms behind every shop (only Mickey's is a real room), chimney smoke (the places are recorded in `mapTown.smokes`, nothing is drawn), drip bands under blinds.
6. The rows no longer read by any code (listed below) can be dropped once the amended tests are in.

## Where the data or canon left me guessing

GUESSES

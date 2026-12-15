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
8. The frame's cost. A plot keeps only its walls as its own mesh; every other bucket of every front, yard wall and outhouse is pooled into one mesh a material for the town, and the props and rooms are left out of the mirror. Read on this session's machine at 1280 by 720 through `LEDGER.benchmark` (shadow pass, mirror and picture together, at commit f88691df3; the smoke has added one call since and the merged ground taken three away): 671 draw calls and 1.23 million triangles at `quay_street_from_quay` in the bright spell, the busiest of the stands read (the first pass stood at 1,477 calls); 8.11.1 allows 1,000 and 1.5 million. Frame time on his card was not measured: this machine draws in software (about 2.5 s a frame), so 8.11.1's 16.7 ms is still to be read on the RX 6700.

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

How they were run. This session's machine draws in software: a frame at 1,280 by 720 costs about 2.5 s by `LEDGER.benchmark` (the head's frame was not measured here), and on the stepped clock the look draws a picture for the eye's measure about every 30 steps. With pictures, A4-O2's walk got through 2,250 of its 8,310 steps in six minutes before I stopped it, so a walk is over 20 minutes a seed; A6's ten minutes of play would by that rate be over an hour a seed; and only one browser fits in this machine's memory at a time. So the oracles were run in two ways, each as it stands in `test/oracles`, each on both seeds (1990 and 20261207):

- With pictures, against the build of commit 016925a2e: A4a (all four), A4-O1, A4-O3 and the look oracles listed below.
- Without pictures, against a copy of the same build whose page sets the game's own `window.LEDGER_NORENDER` switch before the game loads (as the harness's own monitors do: `harness/monitors/run_base.mjs`): A4-O2, A5 (all four) and A6 (all five). These judge the walk, the talk and the save, not the picture.
- The final commit (00e05cd2c) differs from 016925a2e by one line of `grime.js`: the key's own highlight is held under the glare cap, which changes nothing outside a bright spell. On it I ran C5b-O6 and C6-O3 and took the bright frames again.

| Test | Result | Seeds | How |
|---|---|---|---|
| A4-O1 control on the landing | pass (control at 1,200 steps, Frank on the landing) | both | with pictures |
| A4-O2 walk to Mickey's door | pass (8,310 steps, at the door, the prompt names Mickey's) | both | no pictures |
| A4-O3 input within 100 ms | pass | both | with pictures |
| A4-O4 camera never inside | not run as it stands (about 50 minutes here). A copy with one line changed passes: see below | both | no pictures, my copy |
| A4a-O1 places on their plots | pass | both | with pictures |
| A4a-O2 doors whitelisted | pass | both | with pictures |
| A4a-O3 fixed-camera keyframes | machine screens pass; "judge owed" (the verifier's record), as on the head | both | with pictures |
| A4a-O4 no black frame | pass | both | with pictures |
| A5-O1 to O4 | pass, all four | both | no pictures |
| A6-O1 to O5 | pass, all five | both | no pictures |
| C5-O2 pin and grade from data | pass | both | with pictures |
| C5-O5 period lettering | pass | both | with pictures |
| C5-O7 nothing on 5.12.9's list | pass | both | with pictures |
| C5-O1, O3, O4, O6, O8 | not run (time) | | |
| C5b-O1 the three stands in both weathers | pass (machine screens) | both | with pictures |
| C5b-O3 cars passed or absent | fails as run: no verdicts record was given ("judge owed"). The five models' names are those in the record of 15 Dec, so the cars' shapes and colours are unchanged | both | with pictures |
| C5b-O4 brick and paving colour | pass (brick hue 46.5 and 50.3, chroma 9.2 and 10.8, pink share 0.05 and 0.08; paving chroma under 2) | both | with pictures |
| C5b-O5 far street not haze | FAIL: broken by the new look, see below | both | with pictures |
| C5b-O6 glare not blown | pass on the final commit (it failed before the cap: 0.0017 of the landing's pixels, 0.001 allowed) | both | with pictures |
| C5b-O2 (judged), C5b-O7 (runs C5 and A1 again) | not run | | |
| C6-O1 every lit outdoor material has a wet row | FAIL, see below | both | with pictures |
| C6-O2 wet albedo | pass (asphalt 0.0749, flags 0.1425, kerb factor 0.57) | both | with pictures |
| C6-O3 bright-spell shade | FAIL at one stand of three: the landing 1.33 and Quay Street from the quay 0.81 hold, Mickey's front 0.66 (0.8 wanted); see below | both | with pictures |
| C6-O5 nothing under the ground in a reflection | pass (worst frame 0.00005 of the picture; red on the head) | both | with pictures |
| C6-O4 dry under cover | not run (100 frames a seed, each after 270 steps: hours here). The sheltered boxes it reads are in place (`shelter_landing`, `shelter_bus_qs`), drops are left out under cover and stay in the wetness view | | |
| C6-O6 (judged), C6-O7 coat | not run. O7 would fail: no coat wetness is built | | |

A4-O4. The oracle reads the camera of the last drawn picture, so it cannot run without pictures. Its rule was run from a copy (in the session's scratch folder, not in the repository) with one line changed, the camera read (the game's own camera, which the logic step places, in place of the harness's read): both seeds pass, 831 samples a seed, 425 solid boxes, no box and no body entered. A first look with it found a real fault, now mended: the asphalt edges of the ways made one mesh exactly 60 m across and 3 m high over the foot of Quay Street, which the rule reads as a solid (ground must be wider than 60 m). They are now part of the town-wide made ground. The oracle itself should be run with pictures on a real card.

Broken by the new look, and why:

- C5b-O5 (far street not haze), on the grey day: the far band's spread is 0.0951 where the oracle wants 0.1609 (1.25 times F01's), and its structure 0.1103 where it wants 0.111. The grey day now has a soft key and a brighter sky light, and the brick and flags are quieter than C5b's, so the far band holds a narrower range of tones. It is not haze (the air's rows are unchanged). The oracle's bounds want setting again against the new frames, or the grey key raised.
- C6-O1: the kinds it asks for are all drawn with rows (asphalt, paving, kerbstone, glass, metal, paint, default). It fails on what is not under the patch: 33 materials drawn in the town with no wet row (the people's, the old rooms' own floor, ceiling and screen, the harbour), and 131 materials of the old far town that `LEDGER.wet()` lists as outdoor where the oracle wants them not. The people and Frank's coat are C6's own work still to do.
- C6-O3 (red on the head, as all of C6 was): in a bright spell the shade at Mickey's front stands at 0.66 of the grey day's, where 0.8 is wanted. The spell's sky light is already raised to 1.3 (`look.spell_sky_light_share`); what takes the rest is the eye closing down on the sunlit brick that fills that frame. The row to raise is that one, or `look.spell_exposure`; I did not have the time left to try it and look at the bright frames again.
- C5's shared paint layer (chips and rust runs) is gone from the shader; no oracle run here failed on it, but any that reads the `look.paint_*` rows' effect will.

## The frames

In `/home/claude/lookjob-frames/`, 1,600 by 900, each under 500 KB, all from the final commit's build (seed 1990, the harness's fixed views; night is 22:30 in drizzle; bright is a spell at wetness 1 and puddles 1):

- the three stands in four weathers: `landing`, `quay_street_from_quay` and `mickeys_front`, each `-grey`, `-bright`, `-rain` and `-night`;
- `yard-bright.jpg`: the yard behind Mickey's (C6's yard keyframe) in the bright spell after rain;
- four more places: `quay_street_hill-grey.jpg` (up Quay Street from its foot, at eye height), `quay_street_top-bright.jpg` (down the street to the harbour), `quay_east-rain.jpg` (the chandler's store and the boxing club), `chip_shop-night.jpg` (Dobson's on Back Parade);
- `first_frame-grey.jpg`: the page as it stood the moment control came back after New game, with no step and no wait (the fault's proof).

## What I would do next

1. Read the frame time on his card (8.11.1) and run there, with pictures, the oracles that could not run so here (A4-O2, A4-O4, A5, A6, C6-O4 and the rest of C5); then settle C6-O3 and C5b-O5 (above).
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

## LOOK-1b, the grey day

One more short pass, on the grey day alone, on the same branch and worktree (one session, no helpers, nothing from the web). Two blind judges had set LOOK-1's frames beside F01's at the three stands. The bright spell held (6 and 7 against F01's 6.5); the grey day did not (5 and 5.5 against 6). Both named the same things: flat, dim and murky, a little grainy; the road matte and dead and the ground not reading wet; the brick low in contrast and noisy; the landing deck a flat dark slab, its cobbles matte, the sea flat. I worked with F01's three grey frames (`production/previews/look-F01/fable-*-grey.jpg`) beside my own throughout.

### What was wrong, and what changed

1. The wet ground mirrored a sky far darker than the light it stood in. The sky's picture is drawn at about 0.27 to 0.38 in scene units, while the sky light that lit the street stood at 3.1 times 1.5, which as a sky is about 0.89. So a wet road gave back a third of what a real one does and read as matte, dark road metal. On top of that, between the puddles the road gave back only 0.6 of the street's mirror, broken by its own grain (LOOK-1 set that beside the bright frames, where it is right: there the road is drying), and at the grey day's wetness (0.8, drizzle) hardly any water stands. Now, while rain falls, the open ground between the puddles carries a film of water (`grime.js` GROUND_A and GROUND_REFL; one new row, `look.rain_film`). The film is smoother (roughness 0.16), gives the street's mirror back whole and reads it sharper, and keeps most of the surface's own relief, so the deck's planks and the quay's setts catch the light one by one. Where it is whole the ground is as dark as the data's full wet figure; on the crowns it is thinner and the ground lighter, which gives wet patches that read from above. While rain falls by day, what the ground mirrors stands at 1.9 times its picture's level where the eye looks down on it, easing off to 1 where the eye looks along the ground, so a far road is never lighter than the sky over it (`core.js` uSkyMir, set in `effects.js`). The film is whole from a rain level of 0.25, so drizzle (0.28) and rain both have it. It is not drawn under cover, indoors, or when no rain falls.
2. The eye closes on the grey day, and a lighter ground closes it further. LOOK-1 had raised the grey day's sky light to 1.5 to lift the street. With the film in and the sky light still at 1.5, the eye stood at 0.66 to 0.86 of the pin at the three stands (read from `LEDGER.look()`), so that gain gave the street little and drew the sky, the far town and everything the wet ground mirrors darker. The gain is now 1.4 (`look.grey_key`, fourth number), a small step: the eye stands at 0.78 at the landing, 0.71 at Quay Street from the quay and 0.89 at Mickey's front. I tried 1.25 first (the eye at 0.74 to 0.94, a visibly lighter sky), but under the lighter air the walls drew dimmer, and the brick's chroma at Quay Street from the quay fell to 8.1 against C5b-O4's floor of 8, so I stepped back. The pin, the eye's own rows and the grade are untouched.
3. The brick. Under the grey day's flat light the joints drew darker than the brick, so a wall read as low in contrast with a scatter of dark bricks. The mortar's tone is raised from 0.5, 0.47, 0.42 to 0.6, 0.57, 0.5 (`look.colour.mortar_bed_rgb`; F01 uses 0.66, 0.62, 0.54), which draws the bond as pale joints. The brick's own tones are the Hook sheet's, as before.
4. The sea. Falling rain now steepens the harbour's chop by a data row (`look.harbour_rain_chop`, 0.45 a unit of rain level; the patch carried 0.1 in code), so the grey harbour shows its ripples.

Files: `src/render/grime.js` (the film, the mirror's lift), `src/render/effects.js` and `src/render/core.js` (the lift's level each frame; what the mirror leaves out, see the tests), `src/render/maptown.js` (the chop's row), `data/look.json` (two new rows, two amended, each with its source). `python3 harness/data_validator.py --data data` gives 0 failures. No new mesh, pass or texture: the frame's cost is as LOOK-1 left it.

### What this does to the other weathers

- The bright spell: no rain falls in a spell, so there is no film and the mirror's lift stands at 1; `look.grey_key` is not read in a spell. The one change that reaches it is the paler mortar: against LOOK-1's, with the grain averaged out (means of 16 by 16 pixels), the four bright frames differ by 0.2 to 1.9 of 255 in luma, the landing, with no brick in view, least. The night frames differ by 0.5 to 2.3, the rain frames by 4.5 to 12.1 and the grey frames by 4.4 to 10.8.
- The rain: the same film and lift as the grey day, whole (rain 0.6), over full standing water. It now sits closest to F01's grey frames, which were themselves taken at the rain profile (see the guesses).
- The night: the film is there when rain falls by night (the frames are in drizzle), so wet flags and road hold the lanterns and the lit fronts more sharply. The lift is a day thing and stands at 1 by night; the night's sky light is its own row.

### Test results

Run with pictures, as they stand in `test/oracles`, on both seeds (1990 and 20261207, which read alike to the last figure shown), on this session's software renderer. The first six rows are on the build of commit a6aed6837 (the film, the lift, the sky light at 1.4, the mortar, the chop). One code commit follows it (e7197d63e, the mirror's leaving-out by box, below); C6-O5 was run again on it and passes. A4a was not reached in the time.

| Test | Result | What it read |
|---|---|---|
| C5b-O1 the three stands in both weathers | pass | the spell's picture differs from the grey day's by 0.123, 0.111 and 0.123 (0.09 wanted); 220 pieces, none without grime or a macro row |
| C5b-O4 brick and paving colour | pass, with less room | brick at Quay Street from the quay: hue 47.4, chroma 8.4, pink share 0.07; at Mickey's front: hue 51.7, chroma 10.4, pink share 0.05; paving chroma 2.2 and 1.8. The brick's chroma has a floor of 8: LOOK-1 read 9.2 and 10.8, so the room at Quay Street from the quay has gone from 1.2 to 0.4 |
| C5b-O6 glare not blown | pass | no blown pixel at any of the three stands |
| C6-O2 wet albedo | pass | asphalt 0.0749, flags 0.1425, kerb factor 0.57, as before |
| C6-O3 bright-spell shade | as LOOK-1 left it: FAIL at one stand of three | the landing 1.32 and Quay Street from the quay 0.804 hold (LOOK-1: 1.33 and 0.81); Mickey's front 0.66 (0.8 wanted), unchanged. Quay Street from the quay holds by 0.004 |
| C6-O5 nothing under the ground in a reflection | FAIL on a6aed6837; pass on e7197d63e | on e7197d63e the sunk probe shows in no frame of 50 a seed over the allowance (worst 0.000% of the picture, 0.02% allowed; laid on the ground as the control it fills at least 6.8%) |
| A4a-O1 places on their plots, A4a-O2 doors whitelisted, A4a-O4 no black frame | not run | on the list to run, and not reached: the mend below took their place in the last minutes. Nothing in this pass moves a plot, a door or a frame toward black (C5b-O1 read the grey stands at 0.04 to 0.09 near black), but that is an expectation, not a result |

C6-O5, which LOOK-1 had passing, failed on a6aed6837: the oracle's probe, a flat slab sunk 0.4 m under the road, showed in the reflection in 25 of 25 frames at both stands (0.10% of the picture at the landing, 0.38% at Quay Street from the quay; 0.02% allowed). The cause is older than this pass: the mirror left out a thing under its level only when the thing's bounding sphere lay under it, and a wide flat slab's sphere reaches well over the level, so the probe was always drawn into the mirror. LOOK-1 read it at 0.005% because only puddles gave the mirror back whole; the rain's film gives it back over all the open ground. The mend (`effects.js` renderReflection, e7197d63e): a mesh is left out when the highest corner of its box lies under the level; an instanced mesh keeps the sphere, since its own box says nothing of where its copies stand.

C5b-O4's and C6-O3's thin room both hang on one number, the grey day's sky light (`look.grey_key`, fourth number). They pull opposite ways: lower lightens the air and dims the walls (the brick's chroma falls: 8.1 at 1.25), and from 1.5 to 1.4 the shade's share at Quay Street from the quay went from 0.81 to 0.804. If either tips on his card, that number is the lever; 1.5 is LOOK-1's.

### The frames

In `/home/claude/lookjob-frames/`, retaken from the final build (commit e7197d63e) with LOOK-1's own script and settings (seed 1990, the harness's fixed views, 1,600 by 900, each under 500 KB): the twelve stand frames (`landing`, `quay_street_from_quay`, `mickeys_front`, each `-grey`, `-bright`, `-rain`, `-night`) and `yard-bright.jpg`. The grey frames are drizzle at wetness 0.8, the game's opening weather. LOOK-1's five other frames in the folder are LOOK-1's own, not retaken.

Measured on the three grey stand frames (display luma, 0 to 255; the landing, Quay Street from the quay, Mickey's front): the whole frame's mean is 84, 84 and 78 (LOOK-1's 84, 83 and 77; F01's 102, 109 and 86), held where it was by the eye. The lower half, where the ground is, went from 57, 60 and 70 to 63, 64 and 72 (F01: 67, 72 and 73) and its spread from 23, 25 and 34 to 26, 28 and 35 (F01: 27, 31 and 36).

### What I could not do, and where I guessed

1. Dim. The grey day's overall level did not move and could not in this pass: it is held by the day's exposure (his ruling of 29 October: one stop darker, never brightened again) and by the eye, which closes as the picture's mean rises. F01's page has neither and stands about a fifth brighter. What changed is where the light sits: a lighter ground with more range in it, and walls a little dimmer for it. If "dim" is named again, that ruling is the thing to weigh; nothing in this pass touches it.
2. Like for like. F01's grey frames are its rain profile (wetness 1, puddles 1, rain 0.6: F01 `70-render.js` LOOKS.grey). The game's grey day is drizzle at wetness 0.8, where the data stands little water (puddle cap 0.35; the picture already draws 0.54). So the grey frames read wet by their film and mirror, not by pools; the pools are in the `-rain` frames. A judge comparing F01's grey with the game's should see both sets.
3. Grainy. The grade's grain and vignette are the data's and stand. What went is the road's mirror broken by its own grain while rain falls.
4. The brick is only helped by its mortar. Its blotches (the macro rows and the wet streaks) are every weather's and I left them, since the bright spell was judged well; its tones are the Hook sheet's (C5b-O4), so it will not be F01's red.
5. Props lay no reflection on wet ground (LOOK-1 left them out of the mirror for the frame's cost); walls and fronts do.
6. The sea shows its chop but keeps its tone (the sky's by its share), darker than F01's.
7. The film's numbers are by eye, on a software renderer, beside F01's frames: its roughness (the data's table says 0.07 to 0.11 at drizzle, F01 and LOOK-1 kept 0.3 between puddles; 0.16 here), what it gives back looking down (0.07), the lift (1.9) and the relief kept. One row serves every ground kind; flags and setts may want their own on his card.
8. Not run in this pass: every oracle outside the nine above (C5b-O5, which LOOK-1 left failing on the grey day's far band, among them), and the frame time on his card.

For the recipe (to carry into RECIPE.md when the look goes into the build): when wet ground reads dead under an overcast sky, compare the level of the sky as drawn with the level of the sky light before touching roughness: a mirror can only give back what the picture's sky holds. And read the eye's state before raising any light: a gain the eye takes back darkens everything the gain did not reach. Cost: about an hour. Evidence: the frames above and this section.

## LOOK-1c, exposure and grain

One short pass on branch `look-1-exp` (from `look-1`, worktree `/home/claude/lookjob`; one session, no helpers, nothing from the web). Two blind judges had called the grey day dim, low in contrast and grainy, noisy, muddy. His ruling of 15 Dec 21:18 replaces the one of 29 Oct (the day one stop darker, never brightened): the day stands half a stop brighter than the 29 Oct pin, and the visible grain goes.

### Exposure

1. `data/light-weather.json` `elevation_keys.curves.exposure_pin`: the day keys times 1.414, 6 degrees 4.0 to 5.656 and 3 degrees 3.4 to 4.808; dusk and night keys as they were; the note cites his ruling. The 52 hourly rows derived from the curve (those whose elevation the change reaches) and the day state's text follow it; `bright_spell.exposure_note` and the file's sources say the same.
2. The 29 Oct pin was also held in code. `src/render/look.js` set the browser scene's light share against the curve's top (`PIN_TOP / pin`), so exposure was `pin x share`, the same at every elevation: no change to the curve could ever reach the picture, and raising the top would have lifted the night too. The share is now set against the 29 Oct pin itself (new row `look.scene_pin_ref`, 4.0), and where the pin stands over it the share of the rise lifts the picture after the eye's adaptation (`dayLift`). The eye measures the scene before exposure and aims by `pin x share`, which is unchanged, so it does not take the lift back.
3. What it reaches: by day from about 2 degrees of elevation up (1.2 at 3 degrees, 1.414 from 6; the stands' afternoon is far above it); not dusk or night (the pin is under 4.0 there; the night frames read exposure 1.758, as before); not a bright spell, which keeps its own exposure (`look.spell_exposure` over what the eye settles at; its frames read lift 1). Indoors by day is lifted with the street.
4. Read at the three stands (`LEDGER.look()`, grey, seed 1990): the eye at 0.86, 0.73 and 0.90 (LOOK-1b: 0.78, 0.71, 0.89), the lift 1.414. The grey frames' mean display luma went from 84, 84 and 78 to 103, 103 and 97 (F01's: 102, 109 and 86), their lower half from 63, 64 and 72 to 77, 81 and 90 (F01's: 67, 72 and 73). The rain frames went the same way (83, 84 and 78 to 103, 102 and 96); the bright frames stand where they were (105, 91 and 90 to 107, 91 and 89) and the night frames too (10, 26 and 40 to 10, 26 and 42).
5. `look.adapt_outdoor_max` stays 1 (the eye never lifts the street above the pin; the pin is now the higher one).

### The grain: what it was

Measured on the frames themselves (high-frequency energy: each pixel less the mean of its 3 by 3, standard deviation in 0 to 255 luma), with crops at full size beside F01's:

1. The film grain. On the flat grey sky the whole of the pixel-to-pixel noise was the grain: 2.4 to 2.5 against F01's 0.3 to 0.7 (F01 draws none). 0.02 sounds small but it is white noise of plus or minus 5 levels on every pixel. Now `look.grain_day` 0.005 (dusk and night keep their ratios to it); the dither (one level) stays against banding.
2. Aliased shader noise. The patch's value noise reads a 256 by 256 random texture with no mipmaps, and the ground's grain runs at 43 cells a metre (2.3 cm), its fine noise at 9, the walls' wet streaks at 31: past about 15 m from the eye a cell is under a pixel, so each pixel drew a random cell. That speckle went into the road's roughness, into its mirror (between puddles the mirror was scaled 0.55 to 1.45 by the grain, pixel by pixel), into the film's edges and the walls' streaks: the road's and wall's "noisy, muddy". Now `qn` and `qn2` fade to their mean as their cells shrink from 0.2 to 0.5 of a pixel (`grime.js` `qAA`, row `look.noise_aa`), the clamping method of procedural texturing; near to, nothing changes. The rain beads (170 a metre) fade the same way.
3. Specular aliasing. The rain's film keeps the setts' and planks' relief under a smooth, bright sheen (LOOK-1b), and relief finer than a pixel sparkles: at the landing the quay's setts drew as a hard white grid. Every patched material now adds the shading normal's spread across the pixel to its roughness (geometric specular anti-aliasing, `SPEC_AA`, row `look.specular_aa`: twice the filter's variance 0.25 and the clamp 0.18). Where relief is finer than a pixel the sheen widens to what the pixel really holds; near to, the setts still catch the light one by one, and the wet road still mirrors the street.
4. The unsharp mask. At 0.3 it lifts every pixel-sized difference by up to 60%, the shadow filter's rotation and what aliasing was left among them. Now `look.sharpen` 0.15; edges keep FXAA.
5. Looked at and left: the soft shadows' disc is turned pixel by pixel (interleaved gradient noise, 8 and 16 taps). With no temporal pass to average it this leaves a fine pattern in wide penumbrae; on the grey day the key is half the old one and the penumbrae faint, and with the mask halved I could not single it out in the frames. More taps or a temporal pass is the mend if it shows on his card. Rain streaks are drawn rain.

The noise measure on the grey frames (whole frame; the landing, Quay Street from the quay, Mickey's front): LOOK-1b 9.0, 5.8 and 7.4; LOOK-1c 6.5, 4.7 and 6.8 (F01's 9.1, 6.6 and 9.3), lower though the picture is a fifth brighter and every difference with it. On the rain frames 7.2, 5.4 and 7.2 to 5.4, 4.5 and 6.6; the bright 8.5, 6.1 and 7.9 to 8.6, 4.8 and 6.7; the night 2.2, 4.7 and 6.6 to 1.2, 3.0 and 5.1. The flat sky: 2.5 and 2.4 to 1.0 and 0.8.

### Files

`data/light-weather.json` (the curve, its rows and notes), `data/look.json` (new rows `look.scene_pin_ref`, `look.noise_aa`, `look.specular_aa`; `look.sharpen` amended), `data/tune.json` (`look.grain_day` amended), `src/render/look.js` (the reference pin and `dayLift`; `look()` reports `dayLift`), `src/render/grime.js` (`qAA`, the band-limited `qn` and `qn2`, the beads' fade, `SPEC_AA`; program cache key `L1c`). `python3 harness/data_validator.py --data data`: 0 failures. No new pass, mesh or texture; the shader adds two derivative reads a noise call and one a pixel for the specular term.

### The frames

In `/home/claude/lookjob-frames-exp/`: the twelve stand frames (`landing`, `quay_street_from_quay`, `mickeys_front`, each `-grey`, `-bright`, `-rain`, `-night`) and `yard-bright.jpg`, taken with LOOK-1b's script and settings (seed 1990, the harness's fixed views, 1,600 by 900, under 500 KB, 1,700 steps before the first so the opening's hint has gone).

### Test results

Run with pictures, as they stand in `test/oracles`, on both seeds (1990 and 20261207, which read alike), against the build of commit 7fcecc926 (the only code commit of this pass), on this session's software renderer.

| Test | Result | What it read |
|---|---|---|
| C5-O1 adaptation never brightens the day street | pass | 19 pairs a seed; the worst lift of "on" over "the pin alone" 0.00044 and 0.00041 (0.008 allowed); adaptation 0.943 at the stands. The pin alone now carries the lift, so it compares against the new pin |
| C5-O2 pin and grade from data | pass | look().pin 5.656 at 18.2 and 17.2 degrees, the curve's 5.656 (state day; the grade, AgX 0.25 and tone mapping as before) |
| C5b-O1 the three stands in both weathers | pass, with less room at the landing | the spell's picture differs from the grey day's by 0.103, 0.122 and 0.113 (0.09 wanted; LOOK-1b: 0.123, 0.111 and 0.123): the grey landing now stands nearly as bright as the spell's, which keeps its own exposure. Near-black shares 0.01 to 0.08; 220 pieces, none without grime or a macro row. The deck's gloss spread (logged, no pass line) 0.20 grey and 0.29 bright |
| C5b-O4 brick and paving colour | pass | brick at Quay Street from the quay: hue 53.6, chroma 11.0, pink share 0.04; at Mickey's front: hue 55.5, chroma 12.8, pink share 0.02; paving chroma 3.1 and 2.5. The chroma's room over its floor of 8 is back (LOOK-1b: 8.4 and 10.4), but the brighter picture draws the brick yellower: the hue band ends at 56.7, so Mickey's front has 1.2 of room (LOOK-1b: 51.7) |
| C5b-O6 glare not blown | pass | no blown pixel at any stand (the spell is not lifted) |
| C6-O2 wet albedo | pass | asphalt 0.0749, flags 0.1425, kerb 0.1157, as before (the data's figures) |
| C6-O5 nothing under the ground in a reflection | pass | the sunk probe in no frame over the allowance (worst 0); the control fills 3.7% and 4.8% |

C5-O1 and C5-O2 and the old pin. Both read the pin from `data/light-weather.json`, so both pass on the new curve as they stand. What still carries the 29 Oct pin is their text, and through it the blueprint's: C5-O2's source line and its README row quote 5.12.2 step 2 ("day 4.0, night 0.4", "held 4.0 above +6 degrees"); C5-O1's quotes step 2's "never makes the street brighter than the pin". Read against the old figure, O2 would fail by 41% (5.656 against 4.0, 2% allowed). The amended values his ruling needs: day 5.656, held above +6 degrees; 3 degrees 4.808; dusk and night unchanged (2.0 at sunset, 0.4 at night); the planted fault "pin 4.0 at night elevation" still a fault. C5-O1's rule holds as written once "the pin" is the new one. C5-O6's grey-day line ("one stop darker, never brightened (29 Oct)") and C5b-O5's note (the pin of 29 Oct that "forbids brightening") need the same words. I did not edit `test/oracles/`.

### What I could not do, and where I guessed

1. The lift's reach near sunset is mine: the browser scene's picture had never followed the pin (the share cancelled it), so the half stop is carried from where the pin passes the 29 Oct day pin (about 2 degrees) and is whole from 6 degrees. Under 2 degrees the picture is as before; the data's curve between 3 degrees and sunset is higher than before, but nothing in the browser draws it.
2. Indoors by day is lifted with the street; the ruling names the day, not the street. If rooms by day now read too bright, `dayLift` can be kept to the street.
3. The numbers are first values: the grain at 0.005, the mask at 0.15, the noise's fade from 0.2 to 0.5 cells a pixel; the specular term's are the published defaults as I recall them (nothing fetched). The frames were judged by eye at full size and by the high-frequency measure above, beside F01's and LOOK-1b's.
4. The landing's deck is lighter and its sheen wider: the half stop, and the specular term, which no longer lets plank relief finer than a pixel sparkle. It still reads wet; whether it reads wet enough beside F01 is a judge's call.
5. The soft shadows' per-pixel disc turn is left as it was (see the grain, item 5).
6. Not run: every other oracle (A4a, C5b-O3 and O5, C6-O1, O3 and O4, the rest of C5); the frame time on his card. The shader's added cost (two derivative reads a noise call, one a pixel for the specular term) is small but not measured.

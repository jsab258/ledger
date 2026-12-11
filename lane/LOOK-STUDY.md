# LOOK-STUDY: what Fable's C5 does that Flash's does not

Job J04, slice 1, 11 December 2026. A code study of the three blind C5 builds, the judges' reports, and the Saltline notes. It changes no game code.

## 0. The blind result, and what it measured

The three builds start from the same commit, `9cbb85149` (stage-1-build with C5's oracles, O5 as ruled in B-109):

| Arm | Branch and head | Builder | Result |
|---|---|---|---|
| A | `origin/c5cmp-flash-wip/C5`, build head `f6ec79702`, build `5bc259bf09e6` | DeepSeek V4.1 Flash | ready to verify |
| B | `origin/c5cmp-opus-wip/C5`, head `48a6d6680` | Claude Opus 5.5 | judged second |
| C | `stage-1-build`, C5 green `d2b95ffd3` | Claude Fable 5.2 | judged first |

The sealed key (`test/builder/c5cmp/judging/KEY.json`) reads A=flash, B=opus, C=fable. Both judges ranked C > B > A. Judge 1's means: A 4.9, B 5.6, C 6.6. Judge 2's per-frame table gives the same order, with C at 6 or 7 for every frame and A at 3 to 5.

Flash's own results file records every machine oracle passing: O1 to O5 and O7 pass on both seeds; O6 and O8 are "judge owed" only, as the oracles expect before verification. So Flash built a look that passed the screens and still lost the eye by a wide margin. That is the central fact of this study: the machine oracles check that the parts exist and are wired; the blind judges check whether the picture is a 1990 British port street on a grey day. The recipe in `LOOK-RECIPE-DRAFT.md` is written to close that gap.

One comparison caveat: judge 1 records that Fable's 2026 seed door frame sits at a different camera from the other five door frames, so that one pair is not like for like. No conclusion here rests on that frame.

## 1. The three builds at a glance

| Technique | Flash's C5 | Opus's C5 | Fable's C5 |
|---|---|---|---|
| Grade and tone map | One `ShaderPass` in `effects.js`; tone curve applied in linear light before the tone map | Own `look.js` pass; tone curve after the tone map but before the sRGB encode | Own grade pass; tone curve after the tone map and after the sRGB encode |
| Eye adaptation | Reads the finished canvas after the grade; inverts ACES only | Renders the scene small from the game camera, before exposure, then reads it | Renders a 7 by 5 measure pass of the high-range scene, before bloom and exposure, 16-bit log |
| Room lamp | Left at 34 | Left at 34 | `34 * look.room_light_share` = 10.54 |
| Bloom | `UnrealBloomPass(0.065, 0.55, 0.92)` | Own 6-level energy-conserving chain | Own 6-level energy-conserving chain with halation |
| Final pass | None | FXAA, unsharp, grain, dither | FXAA (Lottes 3.11), unsharp, display-space grain, dither |
| Contact shadow | None | Half-res SSAO from depth | Half-res SSAO from depth |
| Grime, macro, paint layer | None | Inline in `maptown.js` and `core.js` | `grime.js`, applied through `grimed()` and `grimeBake()` |
| Tiled patches in textures | Left in | Left in for asphalt; added new kerb, slate, pebbledash, timber recipes | Removed the nine asphalt ellipses and the brick dark runs; added brick relief and bevelled edges |
| Period lettering | Added `world_faces` rows; fonts copied by `build.mjs` | Added faces and rows | Added `faces.js`, full rows with file and licence paths, page faults |
| AX-11 filters | Not built | Built | Built |
| Sky cloud deck | Removed (`5.12.9` item 3) | Removed | Removed, and the overcast gradient multiplied by 0.92 |
| Look data home | `data/tune.json` `look.*` | `data/look.json` | `data/look.json` for new rows, `data/tune.json` for adaptation and tone-map rows |
| Motion blur | None | Built, off by default | Built, off by default |

## 2. Technique by technique

### 2.1 The exposure pin is not the scene's light

Flash folds the whole scene exposure into one flat multiplier. `src/render/look.js` reads `look.pin_scale` from `data/tune.json`, a builder's first value of `0.23`, and sets `exposure = pin * 0.23 * adaptation`. At the day pin of 4.0 that is 0.92. The pin already falls with the sun's elevation, so the scene's light falls with it, and the grade carries the whole difference between states. The sun and state functions are simplified (`sunElevationDeg`, `stateAt`), and `GRADE_STATE` snaps dawn to dusk and small hours to night, so a state change is a cut.

Fable separates the two. `src/render/look.js` has `sceneGain(pin, inside) = GAIN_DAY * (PIN_TOP / pin) * (inside ? 1 : mix(1, GAIN_NIGHT_LIFT, nightF()))`, with `look.scene_gain_day` 0.295, `PIN_TOP` 4.0, and `look.scene_gain_night_lift` 1.49. Exposure is `pin * sceneGain * adaptation`, so the scene's light in pin units stays at the approved day level as the pin moves, and the pin sets the display's day or night level. `gradeAt(state, elev)` mixes day to dusk to night through the fall, carries a `nightShare` for the split tone, and `whiteBalance(K)` uses the CIE daylight locus with luminance kept. `data/look.json` and `data/tune.json` hold every number with its source.

The visible result in the frames is not that Fable is simply darker. It is that Fable's grey day holds its approved level across the view, while Flash's day level is the product of a pin and a made-up scale, and its dawn or dusk is a cut. The judge's "one stop darker, never brightened" is a statement about the day level, not about every pixel being darker than every other build's.

Source: code note 2.10 items 6 and 7; blueprint 5.12.2 step 2; Fable `look.js` `sceneGain`, `lookNow`; Flash `look.js` `applyLook`, `K.pinScale`.

### 2.2 The eye is measured before exposure, and the room lamp is rebalanced

This is the largest single cause of the office faults. Flash's `meterPicture(src)` draws the finished `renderer.domElement` into a 7 by 5 2D canvas after `composer.render(dt)`, then undoes the tone map with `invAces` and divides by the exposure. That reading is not scene luminance: the displayed pixel has passed through ACES blended with AgX at 0.25, the grade's tone curve, contrast about mid grey, saturation, split toning, the vignette and grain, and the shader's own sRGB encode. Inverting only the ACES curve cannot recover what was in the scene. The target is therefore set from a biased number, and sometimes not set at all if the read fails. The indoor clamp can ask for up to 2.0, but it has no trustworthy reading to act on.

On top of that, `setInside` in `src/render/effects.js` leaves `roomLight.intensity = 34`. Fable's `setInside` sets it to `34 * LOOK.roomLight`, and `look.room_light_share` is 0.31, so the lamp is 10.54. The room's walls and counter are then lit by a point light the pin can hold, and the eye can adjust upward into the dim room instead of being flooded before it starts.

Fable's `MeasurePass` in `effects.js` renders the high-range scene, before bloom and before exposure, into a 7 by 5 target. Each cell averages an 8 by 8 set of taps and writes `log2(luminance)` as a 16-bit value across the red and green channels; `renderer.readRenderTargetPixels` brings it back. `lookMeasured` takes the centre-weighted log average, with the centre counting three times a corner (`look.adapt_centre_weight` 2), and `lookStep` sets `target = clamp((KEY / (scene * pin * sceneGain)) ^ POWER, bounds)`, with key 0.12, power 0.85, time constant 1.5 s of step time, outdoors 0.6 to 1.0, indoors 0.6 to 2.0. The measure runs at most 10 times a second (`look.measure_per_s`), with a dead band of 0.08, and a new place is measured at once for 1.5 s of frames (`look.flip_frames_s`).

Oracle and frame: C5 O3 (street to shop settles within 4.5 s, within 6 per cent of the step from the street's value); C5 O1 (by day the mean with adaptation is never above the pin alone); the office frames `flash-o6-1990-05` and `flash-street-to-shop-1990-03` beside `fable-o6-1990-05` and `fable-street-to-shop-1990-03`. Flash's room is cream and flat; the red sofa is salmon; the counter front is nearly black. Fable's room is dim and warm, the sofa is deep red, and the outside is brighter than the inside, which is what a street-to-shop step should read.

### 2.3 The grade's order, and the tone curve's home

Flash's `makeLookPass` fragment shader runs, in order: exposure, white balance, lift/gain, gamma, the 256-step tone curve, contrast `(c - 0.18) * 1.06 + 0.18`, saturation `mix(luma, c, 0.8)`, the ACES Hill fit and AgX blend, the night split tone, the vignette, grain, then `linToSrgb`. The tone curve is applied to linear scene values before the tone map. The curve's points are (0, 0), (0.18, 0.15), (0.5, 0.48), (0.82, 0.8), (1, 0.97): a gentle S with a low toe. Applied in linear light, before a filmic tone map, it compresses the shadows and the shoulder twice, and it removes contrast from the exact values the tone map is about to shape. The extra `contrast` at 0.18 then pushes the compressed values about, and the saturation is applied in linear light. Flash's `aceHill` is the Narkowicz ACES fit, not the Hill fit the blueprint names; Fable uses three's `ACESFilmicToneMapping`, which is the Hill fit, and three's `AgXToneMapping`. The tone-map curve itself is therefore a second difference between the two builds, not only its placement.

Fable's grade shader runs exposure, white balance, lift/gain/gamma, contrast as `0.18 * pow(c / 0.18, contrast)`, saturation, the ACES and AgX blend at 0.25 AgX, the colour-blind filter, then `enc(c)` to sRGB and only then the tone curve, the split tone and the corner vignette. The tone curve is used as a display S-curve, after the tone map and after the encode. The `data/light-weather.json` `colour_grade.order` list puts `tone_curve` before `tonemap`; the green C5 build departs from that list, and it won the blind comparison. That makes the domain the first thing to test. A builder who follows the list should compare the two pictures against the grey-day target and log the choice as a DECISIONS line, with both pictures as evidence.

Opus put the curve after the tone map but before the sRGB encode, which is a third ordering. Its street was judged lighter than Fable's and its office sepia. That ordering is the first thing to test if its result is reproduced.

Numbers: day grade 7000 K, contrast 1.06, saturation 0.8, lift [-0.004, 0, 0.008], gamma [1.0, 1.0, 1.02], gain [0.99, 1.0, 1.01]; AgX share 0.25; ACES input gain 1.3; split shadows [0.80, 1.01, 1.13] and highlights [1.07, 1.0, 0.90], edges 0.03 and 0.55, night shadow share 0.5; vignette base plus 0.25 times (1 minus light at Frank), clamp 0.7; chromatic aberration 0.0013 radial by radius squared.

Oracle: C5 O2 checks the pin, the state and the six grade fields; C5 O6 is the grey-day rubric. Frames: all the street and office pairs.

### 2.4 The finish pass: grain, FXAA, unsharp, dither

Flash removed `OutputPass` and replaced it with the single grade pass. Nothing follows the grade. There is no FXAA, no unsharp mask and no dither. Grain is present in the grade shader, but it is added to linear values as `(g - 0.5) * uGrain * w`, where `uGrain` is 0.02 and `w = 4 * luma * (1 - luma)`. The maximum is plus or minus 0.01 in linear light, and it is then encoded to sRGB, which shrinks it further in the darks. At the values a grey street actually occupies, it is below what a viewer reads as grain. Both judges said there was no grain and the picture was clean and digital.

Fable's separate `finish` pass, after the grade, does four things in display space: FXAA with the Lottes 3.11 quality path (thresholds 0.0312 and 0.10, sub-pixel share 0.5), a four-tap unsharp mask of 0.3 eased off on edges between local luma range 0.15 and 0.45, animated grain of 0.02 at 24 frames a second (lighter in highlights and in black), and dither of plus or minus 1/255. The grain is applied after the sRGB encode, where 0.02 means 0.02 of a display value, roughly five levels out of 255 at mid grey. That is what reads as film.

The FXAA and the unsharp mask also change how lettering and brick edges read. Flash's edges are raw pixel edges; Fable's are resolved and then given a little acutance. Judge 2's "bolder and more modern-looking" lettering is at least partly this, not only the face.

Fable also builds camera-only motion blur (`src/render/motion.js`), off by default: 9 taps, at most 0.018 of the screen, shutter `min(0.5, (1/190) / frame time)`, and a cut when the camera moved more than 60 m/s between frames. It blurs the camera's own turn, not moving cars or people, and it is a switch, not part of the grey-day look.

Oracle and frame: C5 O6 and the keyframe rubric; the street frames `flash-o6-1990-02` and `fable-o6-1990-02`. Cost, note estimate: 0.3 to 0.6 ms at output size.

### 2.5 Bloom, energy-conserving with halation

Flash keeps `UnrealBloomPass` and changes its arguments to strength 0.065, radius 0.55, threshold 0.92. `UnrealBloomPass` adds its bloom to the picture, and its threshold is applied to the raw high-range scene before exposure. Very little of a grey day is above 0.92 before exposure, so the bloom is almost invisible; where it does fire, it adds light rather than mixing it, so it can wash a bright edge without taking energy from the source. Judge 1 saw "a modern bloom filter" around the office counter edge; that is most likely the undimmed room lamp's falloff, with the additive bloom on the bright edge, not a film halation.

Fable's `src/render/bloom.js` `BloomChain` follows the code note: six levels from half size, a 13-tap downsample with a Karis average on the first level (weight 1 / (1 + luma * 0.08)), a clamp of 400, a 9-tap tent upsample with a mix of 0.62, and an energy-conserving mix at 0.065. Halation is `colour_grade.bloom_halation.halation_red` 0.1 on the red channel, so a sodium lamp or a lit window bleeds faintly red. The bloom is a mix, not an add, so it weights lamps and lit windows by their brightness and takes the same light out of the picture as it spreads.

Oracle and frame: C5 O6; C7's night view will show it more. Cost, note estimate: 0.3 to 0.6 ms.

### 2.6 Contact shadow: the screen's own occlusion

Flash has none. `UnrealBloomPass` and the grade are the whole chain, so nothing darkens the foot of a wall or the join of a prop to the ground. The judges' "flat", "crisp and clean", "plastic" and "floating" readings follow directly: the geometry is lit but not grounded.

Fable's `src/render/contact.js` adds a half-resolution pass that rebuilds each pixel's place from the depth texture and counts the taps between it and the open sky: 12 taps in a three-turn spiral, radius 0.9 m growing as `0.6 + 0.4 * clamp(z / 12)`, bias `0.015 + 0.004 * z`, a fade from 70 to 140 m, a 7-tap depth-aware bilateral blur, and a full-size mix that applies the occlusion to ambient light only, faded on lit pixels by `smoothstep(0.16, 0.85, luma * exposure)`, strength `0.95 * (1 - 0.8 * lit)`, with a faint cool tint (0, 0.03, 0.07) and an occlusion sum scale of 1.4 (`look.contact_share`). The ambient-only rule is what stops a dirty grey wash on lit surfaces. Every number is in `data/look.json` under `look.contact_*`.

Oracle and frame: C5 O6; the pavement and wall bases in `fable-o6-1990-02`. Cost, note estimate: 0.4 to 0.8 ms including the blur.

### 2.7 Grime, world-space variation, paint, bevelled edges and brick relief (5.12.5)

Flash built none of 5.12.5. Its `src/render/core.js` changes only the lettering font table; `maptown.js` changes only font calls. The base textures and materials therefore reach the frame unchanged:

- `groundTex('asphalt')` draws nine ellipses into a 512 pixel tile at 0.12 to 0.35 m, and the ground UVs repeat the tile every 2 m, so the same nine dark ovals appear in rows down the whole road. Both judges saw them as "footprints", "paw marks", "stamps", repeated. This is the single most obvious artefact in Flash's set, and it is in the base code, not in Flash's grade.
- `brickTex` draws 26 vertical dark runs into the tile and lays 32 courses over 2.4 m, with no normal map. The runs repeat every tile along a wall, which is the "vertical streaking" and "smear" both judges named on gables and side walls. The 32 courses are about 75 mm, against the research's 85 to 88 mm, and the flat 512 tile with no relief reads as blocky when it is magnified.
- Every map town material is a plain `MeshLambertMaterial` in `maptown.js`. There is no macro row, no per-vertex grime, no contact band, no paint layer and no bevelled edge. Walls and props are clean and flat; edges are razor sharp.

Fable's 5.12.5 work, all in the C5 Builds list, is what removes those readings:

- `src/render/grime.js`: `grimeBake(geo)` writes each piece's foot height, a piece tint and a standing flag into an `aGrime` attribute. `grimed(mat, name)` patches the material through `onBeforeCompile` with the macro row (colour variation, roughness variation, noise frequency a metre, grime amount), a two-scale world-space noise for colour, a dirt film, upward faces brighter by 0.08, and the bottom 0.2 m darkened with a slight brown tint. The default macro row is [0.14, 0.1, 0.8, 0.2]; the asphalt row is [0.2, 0.1, 0.3, 0.3]. The same patch carries the shared paint layer for painted rows: chips in clusters with an oxide halo, rust runs stepping down four times by 0.034 m, scratches between knee and hand height, chalking, a dirt film and wash streaks; roughness rises by chalk * 0.26 and dirt * 0.3.
- `src/render/core.js`: `brickTex(kind, courseMm, reliefGain)` takes the 86 mm course and builds a height canvas, then a normal map from it, so the joints sit back and the faces catch light; the tile no longer carries the 26 dark runs. `groundTex` no longer draws the nine ellipses; the same seeded draws are still consumed, so every later texture keeps its sequence. `bevelBoxG` and `bevelCylG` cut a 0.02 m bevel into free-standing boxes and cylinders, and `wallBox` carries the face axis so the UVs stay in metres. `maptown.js` applies `grimed()` to every material, bakes every piece in `put()`, marks ground rows, and bevels kerbs, copes, sills, posts and bins.
- `surfacesWithout(root, scene)` is the S line's audit: it names every building piece or prop with no vertex grime or no macro row. Flash has no equivalent, so the missing work could not show as a fault.

Oracle and frame: C5 O6; the road and brick in `flash-o6-1990-02` beside `fable-o6-1990-02`; the office counter and floor in the `street-to-shop` pair. Cost: zero per frame for the vertex grime and the macro noise; load time only for the tile relief and the bevels. The texture baker on the graphics card is not built by any of the three (Fable's carried note B-123/B-126 lists it as still owed); the canvas recipes are the interim.

### 2.8 Period lettering and 5.12.9

Both Flash and Fable removed the procedural cloud deck from the sky shader, which is 5.12.9 item 3's requirement. Flash's sky is the plain gradient at its base level; Fable multiplies the gradient by 0.92, which lowers the sky a little and helps the grey day sit below the white point. The sky photograph of 15 September is still owed art in both; neither build has it.

Lettering: Flash adds a `world_faces` list to `data/letters-and-print.json`, loads the five OFL families in `index.html`, and copies the font files in `build.mjs` from a hard-coded list. Its rows have family, stands-in-for, licence and an owed photograph, but no `file`, `served` or licence text path, and the build list is not read from the data. Fable adds `src/render/faces.js` with `worldFont(kind, px)` and `loadWorldFaces()`, rows that name `file`, `served`, `licence_text` and `licence_served`, a `build.mjs` copy driven by those rows, and a page fault when a face does not load. O5 passes for both, but Fable's is the shape the oracle and the audit ask for, and the missing face is a named fault rather than a silent fallback.

The judges' lettering comments are mostly about the finish and the face weight, not about the load: judge 1 calls Flash's lettering plain and period; judge 2 calls it bolder and more modern. The bigger point for a builder is that lettering is drawn through one mapping (`worldFont`) and one list, so a sign cannot quietly use an unlisted face.

### 2.9 AX-11

AX-11 has two halves: the light cue at the frame's corners, and the colour-blind filters. All three build the light cue: corner darkness = the state's base + 0.25 * (1 - light value at Frank), clamped at 0.7. Only Fable and Opus build the filters. Fable's `colourFilter()` implements the three Machado 2009 matrices at severity 1 in linear RGB and shifts the lost colour across by `look.colour_filter_shift` 0.7; `effects.js` sets the 3 by 3 uniform. Flash's pass has no filter. The C5 O8 oracle checks the frames through the three simulated colour blindness with a fresh reviewer, not the filter setting itself, so this did not cost Flash a machine pass, but it is a Builds row (AX-11) and a gap in the feature.

### 2.10 Data homes and the reads

Flash adds 20 `look.*` rows to `data/tune.json` (508,117 bytes, under the 512,000 cap) and a `lookRead` hook that returns the state. Fable adds 47 numbers and 4 material rows to a new `data/look.json` (11,049 bytes), keeps adaptation and tone-map rows in `tune.json` (509,528 bytes), and gives `lookNum(id)` a throw when an id is missing. The throw is a useful fault: a missing number stops the game at start instead of becoming a silent default. Fable's hook also offers `look({ surfaces: true })` for the 5.12.5 audit and `look({ motion: true })` for the motion-blur state; Flash's hook offers only the look state.

The data-home choice matters because `tune.json` is near its cap and because the look numbers need their sources. Blueprint 5.12 says every number lives in a data file the code reads; the step blocks say which file is item 14's to name. A builder should not add look numbers to `tune.json` without checking the cap and the home, and should carry a `src` on every row. Fable also registers `data/look.json` in `src/game/spine_files.js` and `data/schemas.json`, and adds the colour-filter and motion-blur settings in `src/ax_options.js` with their words in `data/ui-text.json`; a data file the spine does not carry would not reach the page, and a setting without a words row would not draw.

## 3. Each judge fault, traced to Flash's code

| Fault named by the judges | Frame | Cause in Flash's build | Confidence |
|---|---|---|---|
| Road covered in repeated dark ovals, like footprints | o6-02 both seeds, door | `core.js groundTex('asphalt')` draws nine ellipses into a 512 tile at 2 m repeat, unchanged from the base. Fable removes them and moves variation to world-space noise (`B-123`, `B-124`). | traced |
| Brick blocky, pixelated, vertical streaking on gables and walls | o6-02, 03, 04, door | `core.js brickTex` keeps 26 dark runs drawn into the tile and 32 courses with no normal map. The runs repeat every 2.4 m along a wall. Fable removes the runs, sets 86 mm courses and adds a relief normal. | traced |
| Pavement flat mid-grey slabs, brick crisp and clean, no grime | o6-03 | No 5.12.5 in Flash: `maptown.js` materials are plain `MeshLambertMaterial`; no macro row, no `grimeBake`, no contact band, no bevel. Fable's `grime.js` and `maptown.js` apply all of them. | traced |
| Office lit like a bright summer day, walls and counter washed out, sofa salmon, haze and glow at the counter edge | o6-05 both seeds | `effects.js setInside` leaves `roomLight.intensity = 34`; Fable sets `34 * 0.31`. The lamp's falloff across the cream wall and counter is the haze; the additive `UnrealBloomPass` adds the glow on the bright edge. Flash's `meterPicture` reads the finished canvas and inverts only ACES, so the indoor adaptation target is not scene luminance. | traced |
| The eye does not adjust from street to shop; door glass pink and cream against a near-black street | door both seeds | The same undimmed room lamp and the same unreliable meter. The tone curve on linear values before the tone map crushes the street's lower range; there is no contact shadow or ambient fill to hold it. | traced |
| Heavy navy-blue cast on shadows and road, more like a stylised night | nearly every street frame | The scene's shadow fill is the base hemisphere `#c2ccd4` at intensity 3.1, and Flash's grade keeps saturation and contrast in linear light, so the blue is not neutralised. Fable's display-space curve, CIE white balance, 0.92 sky and contact shadow give a neutral grey. The exact split between fill colour and grade is not settled by code alone. | mostly traced |
| Road and lower third near black in the door frame | door both seeds | Tone curve applied in linear light, contrast pivot 0.18, exposure 0.92 with no lift from a reliable adaptation target, no contact/ambient detail. | traced |
| No grain, no visible bloom or fringe; clean and digital, reads modern and fake | all street frames | No `finish` pass: no FXAA, no unsharp, no dither. Grain added in linear light at 0.02, which is almost invisible after the sRGB encode. Bloom threshold 0.92 before exposure, strength 0.065, additive. | traced |
| Office flat and evenly lit, no sense of an old room, interior plastic | o6-05, office | No contact shadow, no macro or paint variation on room materials, no display grain; undimmed room lamp. | traced |
| Lettering bolder and more modern than the other sets | street frames | The face list is the same OFL set, but the edges are raw (no FXAA) and the picture is clean. Judge 1 read the same lettering as period. Mostly a finish effect, not a face fault. | likely |
| Sky and fog read as a game depth haze, not a grey day | o6-02 | The base `FogExp2(0x8a8f90)` and the flat sky are unchanged; Flash's grade darkens the near ground and leaves the far fog, so the contrast reads as a depth haze. Fable lowers the sky by 0.92 and grounds the near ground. | likely |
| Fable's 2026 door frame at a different camera | door 2026 | The capture, not the look: judge 1 records it as unfair and this study draws no conclusion from it. | not a look fault |

## 4. What Opus did between them

Opus's C5 is much closer to Fable's in machinery than Flash's. It wrote its own `look.js` pass with the pin, the grade and the tone map; a `bloom.js` six-level energy-conserving chain; an `ssao.js` half-resolution contact shadow; a `motionblur.js` camera blur, off by default; a `contrast.js` high-contrast edge; and a `makeFinalPass` with FXAA, unsharp, grain and dither. It measured the eye by rendering the scene small from the game camera before exposure, not by reading the finished canvas. It added grime, world-space variation, a paint layer and 0.02 m bevels, inline in `maptown.js` and `core.js`, and new canvas recipes for slate, kerb, pebbledash and timber, with a reflectance calibration for the ground. It put the look numbers in `data/look.json` (43,508 bytes) and added a `browser_exposure_unit` curve to `light-weather.json` with a day key of 0.2949, matched to the prototype's approved day.

That is why it beat Flash by a clear margin (5.6 against 4.9 for judge 1): the eye was measured correctly, the finish pass existed, the picture was grounded and the surfaces had grime. It lost to Fable for four execution reasons the judges name:

1. The street was lifted, with a blue-purple cast, against Fable's darker, cooler grey. Opus left the room lamp at 34, as Flash did, and did not have Fable's scene-gain normalisation; its grade also put the tone curve before the sRGB encode, a different domain from Fable's display-space placement. The judges' "brightened" reading is the observable, and these are the two code differences to test first.
2. The office was warm, sepia and too bright, with the sofa still salmon. The room lamp at 34 and the warm `0xffd9a0` colour are the common cause with Flash; Fable's 0.31 share is the fix.
3. The whole frame was soft, with fringing and smeared lettering. Opus's FXAA is its own shorter path, not the Lottes path Fable uses, and its unsharp mask backs off on many edges; the judge called it a cheap post filter. The chromatic aberration shows on high-contrast window frames. These are the likely causes from the code, not a measurement.
4. The kerb had glitchy pixel blocks and the brick still had the base's blocky vertical stripes. The kerb blocks most likely come from the new 256 pixel granite kerb texture applied to a narrow, stretched kerb strip whose UV scale was not checked in the frame; that is the first place to look. The brick stripes are the untouched base `brickTex` runs that Fable removed.

The lesson is not that Opus's list of techniques was wrong. It was nearly Fable's list. The difference was in the numbers, the placement of the tone curve, the room lamp, and whether each new surface was checked in the picture before it was kept.

## 5. What Saltline does that none of the three did

Saltline's look is not made by its grade. The look note puts the effect in this order: light against the viewer (1), wet ground that mirrors (2), air with depth (3), two temperatures (4), surfaces with detail and wear (5), weather that moves (6), a dramatic sky (7), and finish (8). The code note's top five for a wet 1990 street are the wet material injection, the tone map and grade, the puddle ground, the rain, and per-vertex grime with world-space variation.

C5 builds only the grade, the light, the look rules, the lettering and the grime and contact work. It does not build the wet material patch, the puddle ground, the rain, the volumetric air, the night lamps or the soft shadows; those are C6 and C7 (and the later checks at B9 and C1b). So the three C5 builds all stop before the techniques that carry most of Saltline's picture. That is the honest answer to "even Fable's look is far from Saltline": C5 is a grade-and-light step, and Saltline's quality is mostly in the wet ground and the air.

Within C5's own scope, these Saltline techniques are still missing from all three:

- The sky as the environment light. Saltline captures its sky shader once into a PMREM and uses it as `scene.environment` at intensity 2, with the capture clamped at 6, so every material's ambient and reflection comes from the sky the viewer sees. All three keep the base hemisphere and directional light; none makes the sky the scene's environment. The base has one 256 pixel cube probe for the shop glass only, which all three keep; there is no general facade or interior probe. The sky photograph of 15 September is still owed, so this is the next real gain after C5.
- The GPU texture baker. Saltline bakes colour, roughness, metalness and height on the graphics card at load, with a Sobel normal pass and a shared paint damage model. All three draw canvases on the CPU; Fable and Opus add recipes, but none bakes on the GPU and none builds the label atlas. Fable's carried note lists the baker as owed (B-123, B-126).
- Local reflection probes. Saltline has one interior cube probe for its shed; the blueprint asks for one per enterable interior and one per facade block. None of the three adds one beyond the base's shop-glass probe.
- The planar reflection, the puddle mask and its roughness ladder, the rain ripples, the volumetric fog with the sun shadow lookup, the PCSS soft shadows and the rain with the pixel-width floor and the backlight phase. These are C6 and C7's parts (5.12.1, 5.12.3, 5.12.4, 5.12.6, 5.12.8). None of the C5 builds has them, and none could: they are not in C5's Builds list.
- The lens finish: Saltline's anamorphic streak, lens dirt and sun flare ghosts are deliberately left out by 5.12.9 item 5, so their absence is correct, not a gap. Bloom and halation are kept.

What a builder should take from this: do not try to reach Saltline's picture with grade-only moves. The grade is worth its cost, but the wet ground and the air are where the look is actually won, and they are C6 and C7. A C5 build that tries to buy the wet look with a darker grade and a stronger bloom will produce the office and road faults the judges named in Flash's set.

## 6. What this means for Flash

1. Read the step's Builds and build every part. Flash built 5.12.2, 5.4.1, 5.4.3 and most of 5.10 and AX-11, and silently skipped 5.12.5. That one omission accounts for the road ovals, the brick stripes, the flat pavement, the missing grime and the ungrounded props: most of the visible gap.
2. Measure the eye on the raw scene, before bloom and exposure, and read it back from a small render target. Do not read the finished canvas and invert one tone-map curve.
3. Match the room lamp to the exposure. A lamp of intensity 34 against a day pin of 4.0 makes a shop brighter than the street; the eye's indoor range cannot fix a room that starts blown out.
4. Put the display S-curve after the tone map and the sRGB encode. If the data's order says otherwise, test both and log the choice.
5. Build the finish pass: FXAA, a little unsharp, display-space grain and dither. They cost under a millisecond and they are the difference between film and a clean digital render.
6. Fix tiled artefacts at the texture, not in the grade. A patch drawn into a repeating tile will repeat; world-space noise and per-vertex grime do not.
7. Keep every number in its data home with a source, throw on a missing id, and carry the audit that lists surfaces without grime or a macro row.
8. Treat the machine oracles as screens. Flash passed them and ranked last. The keyframe rubric, the three finish pictures and the blind judge are the gate.

The companion file `LOOK-RECIPE-DRAFT.md` turns these into an ordered builder's recipe.

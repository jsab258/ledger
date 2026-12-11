# LOOK-RECIPE-DRAFT: a builder's recipe for any look step

Job J04, slice 1, 11 December 2026. A draft recipe for the Flash lane and any builder on a look step in this codebase. It keeps to canon and the blueprint: a grey October day in a 1990 British port, never brightened, nothing modern, no alcohol or gambling shown or spoken of, tobacco allowed, no children.

It is written from the three C5 builds, the Saltline code and look notes, blueprint 05 (5.4.1, 5.4.3, 5.10, 5.12.1 to 5.12.9) and the C5, C6 and C7 step blocks. It changes no code. Every number is a note value, a LEDGER data value or a builder's first value, as marked; none is measured unless it says so.

## 0. How to use this recipe

1. Read the step block first. It names the Builds, the Reads, the Proves and the Finish. Every Builds row must have a home in the code. A look step that builds only the grade is not the step.
2. Read every part with `part.py`. The parts under 5.12 are the method; the parts they supersede (5.4.1, 5.4.3, 5.10) are the standards.
3. Read `FINISH-1.md`, the step's oracles and `harness/keyframe-rubric.json`. The oracles are screens. The judge's eye, the three finish pictures and the blind comparison are the gate.
4. Every number goes in a data file with a `src`. A number missing at start is a fault, never a default written in code. Register a new data file in `src/game/spine_files.js` and `data/schemas.json` so it reaches the page and is validated. A departure from the blueprint is a DECISIONS line with the two pictures.
5. The finish pictures are one grey day, one bright spell after rain and one night, on Quay Street, beside the Hook sheet, KCD2 frames and the dated photographs. The grey day comes first; the other two prove the same grade and light carry.
6. Keep the cost ledger. Use the bench (`perf()`) and label every cost as a note estimate until it is measured on his PC.

## 1. The order: most picture for the cost

Costs marked "note estimate" come from the Saltline code note, plus or minus 50 per cent by its own words. "Zero" means baked or load time only.

| Rank | Technique | Cost | What it buys | Steps |
|---|---|---|---|---|
| 1 | The grade and tone map in one pass | 0.3 to 0.6 ms | The whole frame's mood and colour | C5, C6, C7, B2, C1b |
| 2 | The eye measured on the raw scene, room lamp rebalanced | under 0.1 ms | The street-to-shop read, the office | C5, C6, C7, C1b |
| 3 | Grime, contact darkening, world-space variation | zero per frame | Removes the clean, tiled, computer-made look | C5, B9, C1b, B2 |
| 4 | Kill tiled patches, brick relief, bevelled edges | zero per frame | Removes the repeating ovals, stripes and razor edges | C5, B9, C1b |
| 5 | The finish pass: FXAA, unsharp, display grain, dither | 0.3 to 0.6 ms | Film instead of a clean digital render | C5, C6, C7, all |
| 6 | Bloom, energy-conserving, with halation | 0.3 to 0.6 ms | Lamps, lit windows and signs read as light | C5, C7, C1b |
| 7 | Contact shadow (SSAO, ambient only) | 0.4 to 0.8 ms | Grounds props, walls and people | C5, B9, C1b |
| 8 | Wetness on every material | 0.2 to 0.5 ms | Every surface looks rained on | C6, B3, B9, C1b |
| 9 | Puddle ground and sky reflections | 0.3 to 0.6 ms, mirror later | The street mirrors the sky and buildings | C6, B9, C1b |
| 10 | Rain streaks and splashes | 0.3 to 0.8 ms plus 0.1 to 0.3 | Rain reads as rain, not static | C6, B9, C1b |
| 11 | Air with depth, and lamp scatter at night | 1 to 2 ms at 24 steps | Distance, light shafts, pools with darkness between | C7, C16 |
| 12 | Night lamps, lit windows and the brightness floor | small | The 1 October night look | C7, C4, C16, C1b |
| 13 | PCSS soft shadows and the follow box | 1 to 2 ms plus the map | Contact-hard, distance-soft shadows; Frank's shadow does not lag | C7, C1b |
| 14 | Period lettering through one face list | load time | Signs that read 1990, never a fallback face | C5, B2, C1b |
| 15 | Sky: no cloud deck, lowered to the Hook | zero | A grey day, not a procedural cloudscape | C5, C6, C7 |
| 16 | AX-11: the light cue and the colour-blind filters | under 0.1 ms | The frame's meaning survives three colour blindnesses | C5, B6, C4 |
| 17 | Presets and dynamic resolution | about zero | Keeps 60 frames on his RX 6700 | C7, B9, C1b |
| 18 | Sky as environment light and reflection probes | load time | Real ambient and reflections (not built by any C5) | C6, C7, later |

The order is a judgement from the C5 frames. Rank 3 and 4 together are the largest visible gap between Fable and Flash after rank 1; rank 2 is the largest single cause of the office and door faults. Ranks 8 to 13 are C6 and C7's, where most of Saltline's picture actually lives.

## 2. The techniques

### 2.1 The grade and tone map in one pass

What it is: the scene is drawn into a high-range half-float target with the renderer's own tone mapping off. One pass after it applies exposure, white balance, lift, gamma and gain, contrast, saturation, a fixed blend of ACES and AgX, a display tone curve, split toning, the vignette and a little chromatic aberration. The output is encoded to sRGB once, at the end.

How here: `src/render/effects.js` `resize()` builds the grade `ShaderPass`; `src/render/look.js` supplies the state (`lookNow`, `gradeAt`, `whiteBalance`, `lookNum`). The numbers are `light-weather.json` `colour_grade` (day 7000 K, contrast 1.06, saturation 0.8, lift [-0.004, 0, 0.008], gamma [1.0, 1.0, 1.02], gain [0.99, 1.0, 1.01], tone curve points (0, 0), (0.18, 0.15), (0.5, 0.48), (0.82, 0.8), (1, 0.97)) and `data/look.json` or `data/tune.json` (`look.agx_share` 0.25, `look.aces_input_gain` 1.3). Split tone is off by day and dusk and at half its shadow share by night; the cool shadow side is (0.80, 1.01, 1.13) and the warm highlight side (1.07, 1.0, 0.90), split by `smoothstep(0.03, 0.55, luma)`. Chromatic aberration is radial, by the radius squared, 0.0013.

The important choice is the domain. Apply the tone curve after the tone map and after the sRGB encode, as Fable's green C5 does, and test it. The `colour_grade.order` list puts `tone_curve` before `tonemap`; the winning picture put it after. If you follow the list, compare the two pictures against the grey-day target and log the choice. Do not let the curve and the tone map compress the shadows twice.

Source: code note 2.10 items 4 to 9; look note item 4; blueprint 5.12.2 steps 2 to 7; Fable `src/render/look.js` and the grade shader in `effects.js`.

Where it shows: C5 O2 (the six grade fields and the pin); C5 O6 (the grey-day rubric); every street frame. The office pair shows the room light and the eye, not the grade alone.

### 2.2 The eye measured on the raw scene, room lamp rebalanced

What it is: a 7 by 5 grid of the scene, sampled before bloom and before exposure, gives a centre-weighted log average of scene luminance. The target factor is `(key / (scene * pin * sceneGain)) ^ 0.85`, clamped outdoors 0.6 to 1.0 so the day is never brightened, and indoors 0.6 to 2.0 so the eye can adjust in a dim shop. The factor eases with a 1.5 s time constant on the step clock, not the frame clock.

How here: add a `MeasurePass` to the composer in `src/render/effects.js`, before the contact shadow, bloom and grade. Render the high-range read buffer into a 7 by 5 target, 8 by 8 taps a cell, and pack `log2(luminance)` into 16 bits as Fable's `MeasurePass` does. Read it with `renderer.readRenderTargetPixels` at most 10 times a second of step time (`look.measure_per_s`), with a dead band of 0.08 (`look.adapt_dead_band`). Put the maths in `src/render/look.js`: `lookStep` on the logic step, `lookMeasured(cells)`, `lookInside(inside)` on the street-to-room turn. Measure again at once for 1.5 s of frames after the turn (`look.flip_frames_s`). The room lamp is `34 * look.room_light_share`, and `look.room_light_share` is 0.31. Numbers: key 0.12, power 0.85, time constant 1.5 s, outdoor 0.6 to 1.0, indoor 0.6 to 2.0; `look.scene_gain_day` 0.295 and `look.scene_gain_night_lift` 1.49 keep the scene's light in pin units constant as the pin moves.

Do not read the finished canvas. The finished canvas has passed through the tone map, the curve, contrast, saturation, the vignette and grain; undoing one curve does not recover the scene. Do not leave the room lamp at 34 against a day pin of 4.0.

Source: code note 2.3 pass 11; blueprint 5.12.2 step 2; Fable `MeasurePass` in `effects.js`, `lookStep` and `lookMeasured` in `look.js`, `setInside` room light.

Where it shows: C5 O1 (never brighter than the pin), C5 O3 (street to shop settles in 4.5 s), the office and door frames; C6 O3 (the shaded street keeps 0.8 of the grey day) and C7's night floor.

### 2.3 Grime, contact darkening and world-space variation

What it is: every building piece and prop carries a little grime baked into its vertices: its foot, a piece tint, upward faces a little brighter, and the bottom 0.2 m darkened with a slight brown tint. Every material carries a four-number macro row (colour variation, roughness variation, noise frequency a metre, grime amount). The noise is in world space, so a tile never repeats across a wall or a road. Painted rows also carry the shared paint layer.

How here: `src/render/grime.js` (`grimeBake`, `grimed`, `surfacesWithout`) and `src/render/maptown.js` (`L`, `ground`, `relief`, `paint`, `put`). Bake each piece before it is merged; give each material its row by name. The default macro row is [0.14, 0.1, 0.8, 0.2]; the asphalt row is [0.2, 0.1, 0.3, 0.3]. The foot band is 0.2 m; the up gain 0.08; the piece tint 0.05; the dirt film 0.35; the least standing piece 0.3 m. The paint layer uses chips in clusters, an oxide halo, rust runs of four steps by 0.034 m, scratches between knee and hand height, chalk and dirt; roughness rises by chalk * 0.26 and dirt * 0.3. `surfacesWithout(root, scene)` is the audit: it names every building piece or prop with no vertex grime or no macro row.

Source: code note 2.6 and 2.7; look note item 5; blueprint 5.12.5; Fable `grime.js` and `maptown.js`. Cost: zero per frame; the bake is at load.

Where it shows: C5 O6 (the grey-day rubric); the pavement, wall tops, kerbs, bins and the counter in the frames; B9's lab materials and C1b's crowd props carry the same rows.

### 2.4 Kill the tiled patches, add brick relief and bevelled edges

What it is: a patch or a stain drawn into a repeating texture comes back every tile. Move the variation to world-space noise. Lay the brick at a real course height and give it a relief normal so the joints sit back and the faces catch light. Cut a small bevel into free-standing boxes and cylinders so edges catch light. Do not draw vertical run marks into a wall tile.

How here: `src/render/core.js` `groundTex` must not draw the nine ellipses into the asphalt tile; `brickTex` must take the course height (86 mm, from the 85 to 88 mm research) and a relief gain, and must not draw the 26 dark runs into the tile. Build a height canvas with the bricks and turn it into a normal map. Keep the seeded draw count when you remove a draw, so later textures keep their sequence. `bevelBoxG` and `bevelCylG` cut a 0.02 m bevel; `wallBox` carries the face axis so UVs stay in metres. `maptown.js` uses them for kerbs, copes, sills, posts, bins and free-standing pieces. Do not bevel a piece that meets its neighbours flush.

Source: code note 2.7; blueprint 5.12.5; Fable `core.js` and `maptown.js`, and its notes B-121 to B-126.

Where it shows: the road ovals and brick stripes in Flash's side `flash-o6-1990-02`; the same view in `fable-o6-1990-02` has neither. C5 O6. Cost: load time only.

### 2.5 The finish pass: FXAA, unsharp, display grain, dither

What it is: a last pass on the display picture, after the grade, that removes jaggies, restores a little acutance, adds film grain and dithers the 8-bit output. It is what separates a render from a photograph of a screen.

How here: a separate `ShaderPass` after the grade in `src/render/effects.js`. FXAA as published (Lottes 3.11, the quality path): a pixel is on an edge when the luma range among it and its four neighbours is over 0.0312 and over 0.10 of the brightest; walk the edge both ways and read a part of a pixel across it, or the sub-pixel share 0.5 where it stands alone. Then a four-tap unsharp mask of 0.3, eased off on edges between local luma range 0.15 and 0.45. Then grain of 0.02 at 24 frames a second, lighter in highlights and in black, and dither of plus or minus 1/255. Grain goes after the sRGB encode, in display values.

Source: code note 2.3 row 13; blueprint 5.12.2 step 8; Fable's `finish` pass in `effects.js`; Opus's `makeFinalPass`.

Motion blur is a switch, off by default; when on, it is the camera-only reprojection: 9 taps, at most 0.018 of the screen, shutter `min(0.5, (1/190) / frame time)`, and a cut when the camera moved more than 60 m/s between frames. It does not blur moving cars or people, so do not use it to sell motion in the street.

Where it shows: C5 O6; the judges' "fine grain, film-like" for Fable against "no grain, clean and digital" for Flash. Cost, note estimate: 0.3 to 0.6 ms at output size.

### 2.6 Bloom, energy-conserving, with halation

What it is: a soft glow around bright things that takes its light from the picture rather than adding to it, so a lamp or a lit window reads as light without washing the frame. A faint red halation on sodium lamps.

How here: `src/render/bloom.js` `BloomChain` before the grade, in high range. Six levels from half size; a 13-tap downsample with a Karis average on the first level (weight 1 / (1 + luma * 0.08)); clamp 400; a 9-tap tent upsample with a mix of 0.62 between levels; a mix (never an add) at the state's strength. The day mix is 0.065; dusk and night keep the data's ratios (0.091 and 0.117). Halation is the red channel mixed a further 0.1. Do not keep `UnrealBloomPass` at a 0.92 threshold and a 0.065 strength: its threshold is applied before exposure, so it almost never fires, and its add washes bright edges when it does.

Source: code note 2.3 rows 8 to 10; blueprint 5.12.2 step 1; Fable `bloom.js`.

Where it shows: C5 O6; C7's night lamps and lit windows. Cost, note estimate: 0.3 to 0.6 ms.

### 2.7 Contact shadow, ambient only

What it is: a screen-space occlusion that darkens where things meet the ground and each other, applied to ambient light only, so it grounds a prop without putting a grey wash on lit walls.

How here: `src/render/contact.js` `ContactShadow` at half resolution, reading the depth texture of the scene target. 12 taps in a three-turn spiral; radius 0.9 m growing as `0.6 + 0.4 * clamp(z / 12)`; bias `0.015 + 0.004 * z`; fade from 70 to 140 m; a 7-tap depth-aware blur; a full-size mix with strength `0.95 * (1 - 0.8 * lit)` and a fade on lit pixels by `smoothstep(0.16, 0.85, luma * exposure)`; a faint cool tint (0, 0.03, 0.07); and a sum scale of 1.4. All numbers in `data/look.json` under `look.contact_*`; the exposure comes from the look each frame. Off on the low preset.

Source: code note 2.3 passes 1 to 3 and 6; blueprint 5.12.5; Fable `contact.js`; Opus `ssao.js`.

Where it shows: C5 O6; the wall bases, kerbs, bins and the counter in the frames; B9's labs. Cost, note estimate: 0.4 to 0.8 ms including the blur.

### 2.8 Wetness on every material (C6)

What it is: one patch on every lit outdoor material makes it look rained on. Each material carries four numbers: darkening, roughness multiplier when wet, wetness on vertical faces, and rain beads. One wetness value for the street drives them all.

How here: C6 builds 5.12.1. Put the patch where the material helpers live (`src/render/core.js` and the step's own module) and apply it to every lit outdoor material in `maptown.js`, the rooms, the car and the clothes. The wetness value is `light-weather.json` `wet_road.wetness` (0 to 1, never under the damp floor of 0.4 outdoors). The rows are default [0.42, 0.38, 0.5, 0]; paint [0.05, 0.62, 0.65, 0.7]; metal [0, 0.7, 0.55, 0.5]; asphalt [0.45, 0.3, 0.5, 0]; glass and water [0, 1, 0, 0]. Faces up wet fully by `smoothstep(0.15, 0.85, N.y)`; vertical faces take streaks from stretched noise; walls take a splash band in the bottom 0.5 m; rain beads come from 3D noise at 170 and 410 cells a metre and fade by screen-space derivatives. Wet colour rises in saturation by `1 + 0.5 * wet * darkening` and darkens by `1 - darkening * wet`; wet normals flatten by up to 0.45 on up faces; specular anti-aliasing widens roughness by the normal's own variation. The road, paving and kerb use `wet_street_table`: at wetness 1 the colour falls to 0.72, 0.57 and 0.57 of dry, and the wet roughness targets are 0.06, 0.10 and 0.15. Dry under awnings: a sheltered box around every awning, blind, canopy, porch, bay roof, deep doorway and car underside, multiplying wetness by 0.12 inside, with a 0.3 m soft edge and a drip band at the front. People and clothes carry their wetness in and dry at 0.1 of wetness a game minute indoors.

Source: blueprint 5.12.1; code note 2.6; look note items 5 and 6; C6 O1, O2 and O7.

Where it shows: C6 O1 (a wet row on every lit outdoor material), O2 (the wet asphalt 0.07 to 0.08 and wet flags 0.13 to 0.22), O7 (the coat dries in ten game minutes and every indoor material is 0); B9's labs and C1b's cab, props and clothes. Cost, note estimate: 0.2 to 0.5 ms.

### 2.9 The puddle ground and its reflections (C6)

What it is: a mask under the street says where water stands; a ladder of states takes the ground from dry asphalt to a mirror puddle; the sky and the buildings reflect in it; rain rings move on the puddles.

How here: C6 builds 5.12.3. The mask is 80 by 80 m at 1024 pixels (512 on low), sampled with bicubic filtering; its channels are puddle height, dampness, oil, and wear. The hollows are authored from the street's camber, gutters, kerbs and broken paving. Water depth is 0.5 times the puddle level minus the mask height plus shoreline noise. The ladder: dry 0.90 asphalt and 0.85 paving and kerb; damp halo 0.42 and colour times 0.7; soaked band 0.2 and times 0.5; film 0.13; puddle 0.055 with specular colour 0.075, on a `smoothstep(0, 0.035, depth)` ramp. Between puddles use `wet_street_table`. Rain ripples are three layers (cells 0.83 m, 1.31 m rotated, 0.57 m); the share active is 0.16 + 0.5 times the rain level; only within 34 m, fading from 10 m. Reflections start with the sky: the photographed sky captured into a prefiltered environment at load, environment intensity 2, capture clamped at 6. Then the planar mirror: a camera below the road plane, oblique near-plane clipping at 0.01, half resolution, mips by roughness, reflected colour clamped at 48 and direct specular at 40, one plane at road level. The mirror is the line to watch, 2 to 4 ms at half scale (note estimate); add it when there are lit shopfronts and lamps to reflect.

Source: blueprint 5.12.3; code note 2.1, 2.5 and 2.4; look note item 2; C6 O2 and O5.

Where it shows: C6 O2 and O5; the bright spell and the night view. Cost, note estimate: 0.3 to 0.6 ms for the ground, 0.1 to 0.2 for ripples, 2 to 4 for the mirror at half scale.

### 2.10 Rain (C6)

What it is: instanced streaks in a box that wraps round the camera, lit by the light and brighter toward it, never thinner than a pixel so far drops fade instead of flickering, plus splashes on the puddle mask, and no rain under cover.

How here: C6 builds 5.12.4. `round(9000 * preset rain density)` quads in a 26 by 15 by 26 m box that wraps with `mod()`; velocity (-2.6, -9.4, 1.1) m/s per drop times 0.82 to 1.18; length 0.03 times speed; width `max(w0, distance * pixel size * 0.75)` and alpha scaled by `w0 / w`; fade in from 0.7 to 2.6 m and out at the box edge; additive, no depth write; removed in the vertex shader under cover, inside buildings and below ground. Light: ambient (air colour times 0.15) plus the key or low sun times 1.9 and a Henyey-Greenstein phase with g 0.72; at night every lit lamp and window within 30 m adds its own term in its own colour. Splashes: `round(900 * density)` crown sprites on a 4 m grid within 30 m, mostly where the mask says puddle, faded by 11 to 15 m, also on car roofs and bonnets; drips from eaves and awning edges onto the drip band.

Source: blueprint 5.12.4; code note 2.8; look note item 6; C6 O4.

Where it shows: C6 O4 (nothing wet inside the sheltered boxes; rain seen in the open), the bright spell and the night view. Cost, note estimate: 0.3 to 0.8 ms for streaks and 0.1 to 0.3 for splashes.

### 2.11 Air with depth, and lamp light in it at night (C7)

What it is: a half-resolution march through the air that darkens shadowed air and glows in lit air, with density falling with height and a far haze; at night, each nearby lamp adds in-scatter inside its own cone, so pools of light have darkness between them.

How here: C7 builds 5.12.8. A half-resolution raymarch from the eye to 170 m, with 12 to 40 steps by preset (never under 6), packed toward the eye, jittered and bilaterally blurred, then a joint bilateral upsample. Each step reads the key light's shadow map. Density `0.30 + 0.70 * exp(-max(h, 0) / 5.5)`; extinction starts at 0.0034 a metre and is scaled by `light-weather.json` `fog_density` and each weather's multipliers; two-lobe phase `min(HG(0.78) * 0.55 + HG(0.25) * 0.45, 1.15)`; near weight `mix(2.3, 0.55, smoothstep(4, 85, t))`; ambient in-scatter `air colour * 0.2 * (0.40 + 0.60 * shadow)`; far haze 0.42 beyond 170 m. The opacity ceiling is `fog_max_opacity` plus the weather's add; nothing the player sees is called fog, and the hill is built, not hazed. At night, the 8 nearest lit lamps within 60 m add in-scatter inside a cone of inner 22 and outer 46 degrees, the lamp 4.83 m up, its colour from `lamp` and `lamp_rule`; lamps cast no shadow in the march in stage 1. Lit shop windows add a short soft glow in front of the glass.

Source: blueprint 5.12.8; code note 2.4; look note item 3; C7 Finish (near-black at most 0.45, the 5 m disc above 0.05, under-lamp to midpoint at least 10 to 1, the midpoint with air at most 1.25 times without).

Where it shows: C7's night view and S05's dark way at C16. Cost, note estimate: 1 to 2 ms at 24 steps, 2 to 3.5 at 40, plus the lamp loop.

### 2.12 Night lamps, lit windows and the brightness floor (C7)

What it is: night is pools of lamp light with darkness between, lit windows and signs, and the ground and Frank always readable. Not one orange wash.

How here: C7 builds 5.4.2 and the night half of 5.12.3. Lamps are the two Quay Street columns (4.1.1, A4a); the pool under a lamp is about ten times the night fill; the lamps use the SOX warm-up curve in `light-weather.json` `lamp` and `lamp_rule`; lit windows, signs and the shop tubes carry their colours; the wet ground mirrors them. The floor is `tune.json` `light.night_floor` 0.05 over the 5 m disc round Frank; the near-black share is at most 0.45; the under-lamp to midpoint ratio is at least 10 to 1. The air's lamp loop (2.11) keeps the gaps dark. Never one orange wash.

Source: blueprint 5.4.2 and 5.12.3; look note item 2 and its "What the code changed"; his ruling of 1 October; C7 Finish.

Where it shows: C7's night view; the garage and the shops at C4; C16's dark way. Cost: small.

### 2.13 PCSS soft shadows and the follow box (C7)

What it is: contact-hard, distance-soft shadows from one directional map, with the box following Frank so his shadow never lags or shimmers.

How here: C7 builds 5.12.6. One directional shadow map with percentage-closer soft shadows: a receiver-plane depth bias, a Vogel disc rotated per pixel by interleaved gradient noise, 8 blocker-search taps and 16 filter taps (10 on low), an edge fade, and the penumbra `clamp(distance * 0.022 * radius, 0.012 * radius, 0.60 * radius)`; bias -0.00012 and normal bias 0.02. Redraw every frame on every preset, with a box that follows Frank, snapped to whole texels, first 80 by 80 m. On a grey day the fixed soft key is azimuth 200 degrees, elevation 25 degrees, source angle 30 degrees, full softness; in a bright spell the low sun is at its real elevation and softness 0.35. In a bright spell, a fill or rim on Frank alone rises as the camera turns toward the sun, so he never goes black against the sky (the `viewFill` idea).

Source: blueprint 5.12.6; code note 2.2 and 4; look note "What the code changed"; C7 Finish (Frank's shadow offset within a texel; no shimmer; grey-day shadows faint and wide).

Where it shows: C7's night and day views; C1b's crowd. Cost, note estimate: 1 to 2 ms in the scene pass, 1 to 2.5 ms a redraw of a 4096 map; the bench decides the map size.

### 2.14 Period lettering through one face list (C5)

What it is: every face used to draw text on a texture canvas is a font the page loads from the game's own folder, listed in the data with its 1990 letter, its dated photograph or an owed note, and its licence. A face that will not load is a page fault, never a silent fallback.

How here: `data/letters-and-print.json` `world_faces` with `id`, `family`, `weight`, `file`, `served`, `licence`, `licence_text`, `licence_served`, `stands_in_for`, `use`, `photo` or `photo_owed`, `src`. `src/render/faces.js` `worldFont(kind, px)` maps each kind of lettering to one row, and `loadWorldFaces()` loads every row before the town's textures are drawn. `build.mjs` copies each `file` and its licence text to `served` and `licence_served`. `src/main.js` puts a failed face on the page as a fault. The faces are the OFL set in production/fonts: Oswald, Alfa Slab One, Marcellus SC, Fraunces, Courier Prime. No modern display face, no unlisted fallback. Interface text is AX-01's own face and is not this list.

Source: blueprint 5.12.5 labels and 5.12.9 item 12; Fable `faces.js` and `data/letters-and-print.json`; C5 O5.

Where it shows: C5 O5; the shopfronts in every view; B2's cab front and C1b's crowd signs. Cost: load time only.

### 2.15 The sky: no cloud deck, lowered to the Hook (C5)

What it is: the sky is a flat overcast gradient from the horizon's grey to the top's, with the dusk glow and the town's glow at night, and no procedural cloud drawn in the shader. The sky photograph is owed art; until it comes, the gradient stands.

How here: `src/render/effects.js` `initRenderer` sky shader. Remove the two noise-driven cloud layers and their uniforms; multiply the gradient by 0.92 (Fable) so the grey day sits below the white point; keep the dusk's warmth and the night glow. Do not add a cloud deck, thunder, lightning or a sun disc (5.12.9 items 3 and 8). The sky as the environment light is 2.18, later.

Source: blueprint 5.12.9 item 3 and 5.4.1; Fable `effects.js` sky shader; C5 O7.

Where it shows: C5 O7 (no cloud deck in the look code); the sky in every street frame. Cost: zero.

### 2.16 AX-11: the light cue and the colour-blind filters (C5)

What it is: the frame's corners darken with the same light value the watchers use, so the picture carries the stealth cue; and three colour-blind filters move the colour a viewer cannot tell apart into channels they can. Neither cue may rely on colour alone.

How here: the light cue is in the grade pass: `corner = clamp(base + 0.25 * (1 - lightAtFrank), 0, 0.7)`, multiplied by a radial `smoothstep` with the inner and outer radii moved by `light`. The filters: `src/render/look.js` `colourFilter()` with the three Machado 2009 matrices at severity 1 in linear RGB, shifting the lost colour across by `look.colour_filter_shift` 0.7; set the 3 by 3 uniform in the grade. The setting is a row in `src/ax_options.js` (`COLOUR_FILTER`) with its words in `data/ui-text.json`; the motion-blur switch is the same pattern. The high-contrast edge is optional (AX-11 item 10b, off by default). Test the cues through the three simulations, not only on the normal picture.

Source: blueprint AX-11; Fable `colourFilter` and the grade shader; C5 O8 and B6.

Where it shows: C5 O8; B6's light cue at the frame's corners; C4's act menu and Ledger pages. Cost: under 0.1 ms.

### 2.17 Presets and dynamic resolution (C7)

What it is: four presets, an automatic first pick, a pixel budget and a dynamic scale that keeps 60 frames on his PC without dropping below 30.

How here: C7 builds 5.12.7. Render scale 0.7, 0.85, 1, 1; pixel budget 1.0, 1.5, 2.3, 3.7 megapixels; MSAA 0, 0, 0, 2; shadow map 2048, 2048, 4096, 4096; texture size 512, 1024, 1024, 2048; air steps 12, 16, 24, 40; occlusion off, 12, 12, 16 taps; planar reflection 0, 0.5, 0.5, 1; rain density 0.5, 0.8, 1, 1; streaks at most 4500, 7200, 9000, 9000; splashes 450, 720, 900, 900. Automatic pick: phones low; software, Mali, Adreno, PowerVR and non-Arc Intel medium; everything else high; ultra never automatic, so his RX 6700 starts on high. Dynamic resolution: after a 3.5 s settle, the mean frame time over at least 45 frames or 900 ms; over 21.5 ms drop 0.1, over 30 ms drop 0.2, over 45 ms go to 0.6; under 17.4 ms rise 0.1 with a back-off doubling to 60 s; at the 0.6 floor, two readings over 26 ms drop a preset. Device pixel ratio capped at 2. The final pass's stretch is an edge-adaptive upscale and sharpen, not a plain stretch. Log the refresh rate and set the trigger against the median on his display.

Source: blueprint 5.12.7; code note 2.11 and 2.12; look note; C7 Finish and TP-06.3.

Where it shows: C7's perf() over 600 ticks with the wet mirror on, on High; C1b's frame rows with the crowd. Cost: about zero.

### 2.18 Sky as environment light, reflection probes, the GPU baker (later)

What it is: Saltline's biggest remaining lesson. The sky is captured into a prefiltered environment map and used as the scene's ambient and reflection at intensity 2, with the capture clamped at 6. Each enterable interior gets one cube probe at 128 pixels half float, and each facade block gets a local reflection probe. Tiling textures are baked on the graphics card at load into colour, roughness, metalness and height, with a Sobel normal pass, a shared paint damage model and one label atlas.

How here: the sky photograph (15 Sep, owed art) becomes the sky mesh and the PMREM source, captured at load and again when the state or weather changes the sky. Add the interior probe on the room build and the facade probes at the block build. The base already has one 256 pixel cube probe for the shop glass; that is not the scene environment and does not cover the facades or the rooms. The GPU baker is a load-time program, not a per-frame pass; the labels are canvases in one atlas so labelled meshes merge. Fable's carried note lists the baker and the atlas as still owed (B-123, B-126); no C5 build made them. Put the new recipes in data with their sources, and check each new texture's UV scale in the frame before keeping it (Opus's kerb blocks are the warning).

Source: code note 2.1 and 2.6; look note items 1 and 5; blueprint 5.12.3 and 5.12.5. Cost: load time only.

Where it shows: after C6 and C7; the grey day's ambient and the night's reflections; B9 and C1b. No oracle yet; the keyframe rubric and the Hook sheet judge it.

## 3. Mistakes to avoid, from Flash's C5

1. Building only the grade. Flash implemented 5.12.2 and skipped 5.12.5. The road ovals, the brick stripes, the flat pavement, the missing grime and the ungrounded props are one omission.
2. Reading the finished canvas to meter the eye. Inverting only ACES on a picture that has passed through AgX, the tone curve, contrast, saturation, the vignette and grain does not recover scene luminance. Measure the raw scene, before bloom and exposure.
3. Leaving the room lamp at 34 against a day pin of 4.0. The shop starts brighter than the street, and no indoor adaptation can rescue it.
4. Applying the display tone curve to linear values before the tone map. It compresses the shadows and shoulder twice and removes contrast the tone map is about to shape. Test the curve after the map and the encode; log the departure.
5. Trusting `UnrealBloomPass` with a 0.92 threshold and 0.065 strength. Its threshold is before exposure and its add washes bright edges. Use an energy-conserving mix.
6. Adding grain in linear light. At 0.02 it vanishes after the sRGB encode. Put it in display space, at 24 frames a second, lighter in highlights and black.
7. Omitting FXAA, the unsharp mask and dither. The picture reads clean and digital, which the judges called modern and fake.
8. Leaving patches drawn into a repeating tile. Nine ellipses every 2 m read as footprints; 26 dark runs every 2.4 m read as vertical stripes. Move variation to world space.
9. Leaving every material a plain `MeshLambertMaterial`. No macro row, no foot band, no paint layer, no bevel: flat, clean and floating.
10. Keeping a procedural cloud deck or an unlisted lettering face. Both are 5.12.9 items; remove the deck and route every face through the one list.
11. Not carrying the 5.12.5 audit. Without `surfacesWithout` the missing grime and macro rows cannot show as a fault.
12. Adding look numbers to `data/tune.json` without checking its cap or its home. `tune.json` is near 512,000 bytes; new numbers belong in the file the step names, with a `src`.
13. Trusting the machine oracles. Flash passed O1 to O5 and O7 and ranked last. The keyframe rubric, the three finish pictures and the blind judge are the gate.
14. Copying Saltline's lens dirt, anamorphic streak, flare ghosts, cloud deck, thunder, weapon camera or modern palette. 5.12.9 forbids them without a ruling; the grey day is the base.

## 4. Before hand-off

- Every Builds row has a home in `src/render/` or `src/`, named in the file's header.
- Every number is in its data home with a `src`; a missing id throws at start.
- The step's oracles pass twice on both seeds, and the earlier steps' oracles still pass (check 4).
- C5: O1 to O8, with O6's keyframes and O8's colour-blind pictures judged and recorded.
- C6: O1 to O7, with O6's bright-spell keyframes judged; the wet rows, the reflectance bands, the dry mask, the mirror with nothing under the ground.
- C7: the night view's near-black share, the 5 m disc, the under-lamp ratio, the frame rows with the mirror on, and the day and night keyframes judged.
- The three finish pictures beside the Hook sheet, KCD2 frames and dated photographs; no film warmth added; one stop darker by day; nothing modern.
- The look is not saved; a launch resets the eye; `look()` returns the state and the switch works with no step.
- DECISIONS lines for every departure (the tone-curve domain, the room-light share, an owed photograph); the evidence frames under `build/diag/` or the lane's own folder.
- The frame costs labelled note estimate until the bench measures them on his PC.

## 5. The grey-day bar, in numbers

- Day exposure pin 4.0, night 0.4; the day is one stop darker than the approved pin and never brightened (RULINGS 29 Oct). C5 O1: the mean with adaptation is never above the same frame at the pin alone, tolerance 0.008.
- Street to shop settles within 4.5 s, within 6 per cent of the step from the street's value (C5 O3).
- No black frame: near-black share at most 0.9 (C5 O4, a regression guard).
- Grey day grade 7000 K, contrast 1.06, saturation 0.8, a cool lift, no film warmth; split tone off by day and dusk, at half the shadow side by night (blueprint 5.12.2).
- Bright spell: the shaded street keeps at least 0.8 of the grey day's luminance (C6 O3); the low sun's warmth comes from the sun, never the grade.
- Night: near-black share at most 0.45; the 5 m disc round Frank above 0.05; under-lamp to midpoint at least 10 to 1; the midpoint with the air on at most 1.25 times without (C7 Finish, blueprint 5.12.8).
- Wet asphalt 0.07 to 0.08 and wet flags 0.13 to 0.22 at wetness 1 (C6 O2; 5.3.2's measured values).
- Frame rows: median up to 16.7 ms, worst 25 ms, never over 33.3 ms, on High, in rain, at night and in the busiest view (8.11.1, TP-06.3).

The Hook sheet governs mood, palette and composition. Measured values and the Hook sheet win on colour; photographs win on shape and material. The Saltline notes come after those. Nothing here overrides canon or a ruling.

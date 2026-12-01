=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: outside. Coverage row: 5.3.2.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, grime, contact darkening, world-space variation and the texture baker are 5.12.5. This part's rules stand over it (the seeded wear layer calibrated to real reflectances; damage stays until mended). The Unreal side and this part's status are unchanged.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: outside. Coverage row: 5.3.3.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, the wet street is made by 5.12.1 (wetness on every material), 5.12.3 (the puddle ground and its reflections) and 5.12.4 (rain), all driven by this part's one wetness value. The bars of 3 Oct stand. The Unreal side and this part's status are unchanged.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: outside. Coverage row: 5.4.1.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, exposure, eye adaptation and the tone map are 5.12.2, and the sky light and sky reflections are 5.12.3's first step. The pin stays as ruled: adaptation may darken the day but never brighten it. The bright spell's low sun is held fixed for the spell (no moving sun, 7 Oct). The Unreal side and this part's status are unchanged.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: ruled (his ruling or canon). Coverage row: 5.4.2.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, lit windows, signs and lamp pools mirror in the wet street through 5.12.3. Lamps light the rain (5.12.4) and the air inside their own cones only (5.12.8), so the gaps stay dark. This part's ruling, its floor and its tests bind all three.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: outside. Coverage row: 5.4.3.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, the grade is designed in 5.12.2 on light-weather.json's colour_grade numbers, which stay shared with Unreal. The Unreal side and this part's status are unchanged.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: - Status: outside (Unreal work; his rulings bind it, as noted above). Coverage row: 5.9. Conflicts settled: C-302.
TEXT:
- Browser method (13c, 1 Dec 2026): in the browser build, rain is 5.12.4, and smoke, exhaust, steam and breath use 5.12.7's instanced effects (lit soft particles, a few draw calls). The rules above stand. The Unreal side and this part's status are unchanged.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR: Frame, memory, lights and drawing smaller also stand in chapter 08 (8.1.1 and 8.11).
TEXT:


## 5.12 The browser look: methods taken from Saltline

Added 1 Dec 2026 by design queue item 13c, after his catch of 1 Dec 15:56: the look work goes into the blueprint, and the stage 1 prompt cites the blueprint alone.

Sources:
- production/lane/blueprint/look/SALTLINE-CODE-NOTE-2026-12-01.md ("the code note"). Saltline is a browser game (three.js r180, WebGL2) set in a container port at dawn after rain. The code note was read from the code of both its versions. The two versions look the same, so everything taken here comes from the one-shot.
- SALTLINE-LOOK-NOTE-2026-12-01.md, beside it ("the look note"), written by the advisor. Where the two notes differ, the code note wins.

These parts take Saltline's methods, never its picture. Judging goes in this order:
1. The Hook sheet comes first (5.10).
2. Measured values and the Hook sheet win on colour, and photographs win on shape and material (his ruling of 24 Nov, R7).
3. The two notes come after those.

Order of work, from the look note: 5.12.1, 5.12.2, 5.12.3, 5.12.4 and 5.12.5, then 5.12.8. Parts 5.12.6 and 5.12.7 hold the frame they sit in. The proof is stage 1's three finish pictures on his PC: a grey day, a bright spell after rain, and a night (5.4.1).

How values are marked:
- Note value: read from Saltline's code by the code note. It is a first value for LEDGER only, to be measured and judged in the build, and is never a LEDGER measurement.
- Note estimate: the code note reader's estimate of a frame cost on his RX 6700 at about 2.3 megapixels inside, plus or minus 50 per cent by its own words. None is measured. The build measures each one (5.12.7, the bench).
- LEDGER data: a value already in LEDGER's data files. Where LEDGER data and a note value give the same quantity, LEDGER data wins.
- Chosen 13c: chosen in this pass where no source gives a figure. It is a first value, logged, to be measured or judged in the build.

Each part says what the browser build uses (stage 1) and what carries to Unreal. "Concept" means the idea and its numbers carry, but not the code (the code note's own word).

Every number lives in a data file the code reads, never in rule or shader code, as the build's binding rules ask. Which file holds each table is item 14's to name.

What is left out is listed in 5.12.9.

### 5.12.1 Wetness on every material

- How it works: one patch on every lit material makes it look rained on. In three.js the patch is added to MeshStandardMaterial through onBeforeCompile (note).
  - What drives it: the street's one wetness value (light-weather.json wet_road: 0 to 1, never under the damp floor of 0.4 outdoors; LEDGER data). Saltline fixes wetness at full; LEDGER does not.
  - Each material carries four numbers, its wet row: darkening, roughness multiplier when wet, wetness on vertical faces, and rain bead amount.
  - What the patch does (note values):
    - Faces turned up wet fully: smoothstep(0.15, 0.85, the normal's up part). Faces turned down stay dry.
    - Vertical faces take streaks from stretched noise.
    - Walls take a splash band in their bottom 0.5 m.
    - Rain beads come from 3D noise at 170 and 410 cells a metre, roughness 0.05. They fade out by screen-space derivatives, so they never shimmer at distance.
    - Wet colour: saturation rises by 1 + 0.5 x wet x darkening, then the colour is darkened by (1 - darkening x wet).
    - Wet normals are flattened by up to 0.45 on faces turned up.
    - Specular anti-aliasing widens roughness by the normal's own variation (factor 0.6), so bumpy wet surfaces do not sparkle.
  - The note's rows (note values; each row is darkening, roughness multiplier, vertical wetness, beads):
    - default: 0.42, 0.38, 0.5, 0
    - paint: 0.05, 0.62, 0.65, 0.7
    - metal: 0, 0.7, 0.55, 0.5
    - asphalt: 0.45, 0.3, 0.5, 0
    - glass and water: 0, 1, 0, 0
  - LEDGER's materials:
    - Brick: the default row (chosen 13c, the nearest row).
    - Render, pebbledash included: the default row (chosen 13c).
    - Asphalt road, paving flags and kerbstone: LEDGER data wins (light-weather.json wet_street_table). At wetness 1 the colour falls to 0.72 of dry for asphalt and 0.57 for paving and kerb, so darkening is 0.28 and 0.43. Wet roughness is an absolute target, not a multiplier: 0.06, 0.10 and 0.15, blended from dry by smoothstep(0.15, 0.85, wetness). The note's asphalt row gives only vertical wetness (0.5) and beads (0), for kerb faces. The ground's own ladder is 5.12.3.
    - Painted shopfronts, doors and railings: the paint row (note values). Base colour follows 5.3.2's prior research: gloss paint is its light reflectance value minus 0.04, floor 0.02.
    - Car paint: the paint row (chosen 13c, the nearest row).
    - Glass (windows, shop glass, car windows): the glass row, plus the baked glass texture's dust, drips and rain trails (the note's glass recipe). Shop glass stays as 5.3.4 rules it.
    - Bare metal street furniture (lamp columns, gutters, drainpipes): the metal row. The same pieces painted take the paint row (chosen 13c).
    - Slate, timber, tarpaulin, cardboard and rope: the default row until judged (chosen 13c).
    - Clothes: wool and cotton take the default row; leather and nylon take the default row with beads at 0.5 (chosen 13c). They are judged on Frank at talking distance.
  - Dry under awnings: a mask, the note's suggestion, with its figures chosen 13c except where marked.
    - Every awning, shop blind, canopy, porch, bay roof, deep doorway recess and car underside carries a sheltered box in the kit or map data.
    - Inside the box, the patch's wetness is multiplied by 0.12 (the note's value for inside its shed).
    - The box has a soft edge of 0.3 m.
    - A wet drip band runs along the front edge of each awning and eave, where drips land (5.12.4).
    - Indoors the patch is off.
- Standard: every lit outdoor material carries a wet row. At the damp floor of 0.4, a dry overcast street still reads damp. At 1.0 it is dark and glistening and mirrors sky and buildings (his ruling of 3 Oct). Nothing under cover is wet beyond the drip band, and no bead or streak shimmers at distance. Test: S: a material audit lists any lit outdoor material without a wet row (pass: none). H: the grey-day and rain views at wetness 0.4, 0.8 and 1.0, beside the Hook sheet and photographs of a wet overcast street (5.3.2). S: 100 frames under an awning in full rain show no wet pixel more than 0.3 m inside the mask's edge. Cost: note estimate 0.2 to 0.5 ms across the scene, measured by the bench (5.12.7).
- Source: code note 2.6 (material shader injection), 4 (the "wet material injection" row) and 5 (top five, item 1); look note items 5 and 6, and its "What the code changed" (fixed wetness). His rulings of 3 Oct (the wet street) and 30 Nov 13:53 (grey the base, bright spells after rain); canon (weather and grime are the strategy). Designed in: 5.3.2, 5.3.3; light-weather.json wet_road and wet_street_table.
- Browser build (stage 1): this patch on every material, reading its rows from data. Unreal: concept. A wetness material function with the same four numbers is driven by the same wetness value (the code note's Unreal column). 5.11.4's wet ground row stands.
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.1 (new). Stage 1.

### 5.12.2 Exposure, tone map and grade for a grey British October

- How it works: the scene renders into a high-range half-float target, with the renderer's own tone mapping off (note). One post chain then applies exposure, tone map and grade, carrying LEDGER's colour grade (5.4.3; light-weather.json colour_grade, shared with Unreal). In order:
  1. Bloom, in high range before exposure (note method). Six levels from half size; a 13-tap downsample with a Karis average on the first level; a 9-tap tent upsample; 0.62 between levels; clamp 400 (note values). It is mixed energy-conserving. Strength by state comes from colour_grade.bloom_by_state: day 0.25, dusk 0.35, night 0.45 (LEDGER data). These are scaled so that day mixes at the note's 0.065 (note value), and dusk and night keep the data's ratios, giving 0.091 and 0.117 (chosen 13c). Sodium halation is 0.1 (LEDGER data).
  2. Exposure: the pin from light-weather.json's exposure_pin curve (day 4.0, night 0.4; his ruling of 29 Oct: one stop darker, never brightened), times eye adaptation.
     - Adaptation as the note does it: a 7 by 5 grid, centre-weighted, log average; factor (key / average) to the power 0.85; key 0.12; time constant 1.5 s (note values).
     - Clamped for LEDGER (chosen 13c): outdoors 0.6 to 1.0, so it never makes the street brighter than the pin. The day stays one stop darker and the gaps between lamp pools stay dark.
     - Indoors 0.6 to 2.0 (the note's range), so walking from the street into a dim shop reads as the eye adjusting.
     - In a bright spell the outdoor clamp holds: the low sun and its glare on wet ground clip to glare, while the shaded street keeps the grey day's level. This is how "its own exposure so glare reads as glare" (light-weather.json bright_spell) is met; that the clamp meets it is chosen 13c.
  3. White balance, lift, gamma and gain, the tone curve and saturation, by state and by weather from colour_grade (LEDGER data; day 7000 K, contrast 1.06, saturation 0.8, a cool lift). These replace the note's own S-curve (0.22), its teal black lift and its gameplay-driven saturation.
  4. Tone map: a fixed blend of ACES (Hill fit, input x 1.3) and AgX, at 0.25 AgX (note values). AgX's look power and saturation are held at 1.0. The note's punchy 1.18 and 1.22 are left out: saturation belongs to the grade alone.
  5. Split toning in display space, the note's method: cool shadows (0.80, 1.01, 1.13) and warm highlights (1.07, 1.0, 0.90), split by smoothstep(0.03, 0.55, luma) (note values). Retuned for a grey British October by state (chosen 13c, from colour_grade's mood line: "cool desaturated grey day", shadows cool so the sodium pools read as the only warmth, no film warmth added):
     - Grey day and dusk: off. The data's cool lift already does the shadow side, and a grey day has no warm highlight.
     - Bright spell: on at full, warming the low sun on wet brick.
     - Night: the shadow side at half; the warm side off. Warmth then comes only from lamps, lit windows and signs (his ruling of 30 Nov).
  6. Vignette by state, plus the light term (LEDGER data): corner darkness = base + 0.25 x (1 - the light value at Frank), clamp 0.7. This is AX-11's light cue. The note's 0.3 equals the data's day base.
  7. Chromatic aberration: colour_grade's 0.04 (LEDGER data), radial with the radius squared as the note does it.
  8. The final pass: FXAA (thresholds 0.0312 and 0.10), an unsharp mask of 0.3 eased off on edges, and dither of plus or minus 1/255 (note values). Grain intensity by state (0.18, 0.24, 0.30) and its 24 fps animation come from colour_grade (LEDGER data), lighter in highlights and in black as the note does it. The stretch to the screen is 5.12.7's spatial upscaler.
- Switches: depth of field is off in the browser, and motion blur is off by default; each has its own switch (LEDGER data; AX-03). Switched on, motion blur is the note's camera-only reprojection (note values): 9 taps, at most 0.018 of the screen, sky skipped, shutter min(0.5, (1/190) / frame time). It does not blur moving cars or people.
- Standard:
  - The grey day reads cool, desaturated and one stop darker, never brightened (29 Oct).
  - The bright spell reads as low sun and glare on wet ground (30 Nov).
  - The night keeps pools with darkness between, with its colour from lamps, windows and signs, never one orange wash (1 Oct, 30 Nov).
- Test: H: the three finish pictures beside the Hook sheet. S: by day outdoors, the street's mean display luminance with adaptation on is never above the same frame at the pin alone. S: at night, the near-black share is at most 0.45, and the 5 m disc round Frank stays above the floor of 0.05 (light-weather.json night.brightness_floor; LEDGER data). S: indoors, the step from street to shop settles within three time constants (4.5 s). Cost: note estimates 0.3 to 0.6 ms for the grade pass at output size, 0.3 to 0.6 ms for bloom, and under 0.1 ms for adaptation.
- Source: code note 2.3, 2.10, 4 (grade, bloom, adaptation, FXAA and motion blur rows) and 5 (item 2); look note item 4. light-weather.json colour_grade, exposure_pin, bright_spell and night; his rulings of 29 Oct, 30 Nov, 1 Oct and 15 Sep (grain, grade and depth of field owed). Designed in: 5.4.1, 5.4.3; AX-03, AX-11.
- Browser build (stage 1): the whole chain above. Unreal: concept. colour_grade's shared numbers go into Unreal's grading, and the display-space split tone into a colour table (LUT) baked from the browser grade, so one grade is shared as 5.4.3 asks. Bloom, adaptation and motion blur are Unreal's own.
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.2 (new). Stage 1.

### 5.12.3 The puddle ground and its reflections

- How it works:
  - The ground mask (note method). Each street's ground carries a mask texture: Saltline's is 80 by 80 m at 1,024 px, 512 on low textures (note values). It is sampled with bicubic B-spline filtering, so shorelines stay smooth up close.
    - Its channels: puddle height (hand-placed hollows, noise, and ruts along the traffic lanes); dampness; oil; wear and traffic polish.
    - For LEDGER the hollows are authored per street from its camber, gutters, kerbs and broken paving, and from rail or tram grooves where the map has them (the note's fit).
    - The pavement takes its own mask at kerb height (note).
    - Road markings sit on a separate canvas, in period form from photographs.
  - Where water stands: water depth = 0.5 x the puddle level, minus the mask height, plus shoreline noise. The note's 0.5 is its full depth; scaling it by the puddle level is chosen 13c. The puddle level comes from light-weather.json puddles (0 to 1; LEDGER data). Drizzle (the 0.35 cap) fills only the deepest hollows and rain fills the rest. Puddles drain over game days as the file says.
  - The dampness channel lets a drying street dry unevenly: local wetness = the wetness value x (0.8 + 0.2 x dampness) (chosen 13c).
  - The ladder (note values unless marked):
    - Dry: roughness 0.90 for asphalt and 0.85 for paving and kerb at wetness 0 (LEDGER data, replacing the note's 0.74).
    - The damp halo, about 1 m round a puddle: roughness 0.42, colour x 0.7.
    - The soaked band, 10 to 30 cm: 0.2, x 0.5.
    - The water film: 0.13, darker.
    - The puddle: a 5 cm ramp to a full mirror, roughness 0.055, specular colour 0.075.
    - Between puddles the surface follows wet_street_table (LEDGER data; at wetness 1: asphalt 0.06, paving 0.10, kerb 0.15). Each step takes the smoother of its own roughness and the surface's, and the darker of its own colour factor and the table's (chosen 13c). So halos show on a drying street and vanish in full rain.
  - Detail in the same shader (note): slab joints with tar seal, cracks, aggregate, oil, and worn and chipped markings with world-space chip noise. Joint spacing and slab sizes come from dated photographs. The note suggests 600 by 600 or 600 by 900 mm flags, but photographs win.
  - Rain ripples on puddles (note values): three layers of ring ripples (cells 0.83 m, 1.31 m rotated, and 0.57 m). The share of rings active is 0.16 + 0.5 x the rain level. They show only within 34 m of the camera, fading from 10 m. Wind wavelets come from a scrolling detail normal. The rain level is the weather's own (light-weather.json rain_level: drizzle 0.28, rain 0.6; LEDGER data); there are no ripples when dry.
  - Reflections, in two steps (look note):
    1. The sky first.
       - Every material's ambient light and reflections come from LEDGER's photographed sky (his ruling of 15 Sep, the sky a photograph; 5.4.1).
       - The sky is captured into a prefiltered environment map at load, and again when the state or weather changes the sky. Environment intensity is 2, and the capture is clamped at brightness 6 (note values).
       - Each enterable interior gets one cube probe, 128 px half float (note value).
       - Facades get local reflection probes, one per block (the note's fit).
    2. The mirror, once the street has lit shopfronts and lamps to reflect (stage 1's night view). A true planar reflection (note values):
       - A camera mirrored below the road plane draws the street into a half-float target with mips.
       - Oblique near-plane clipping, offset 0.01.
       - Size: the inside resolution x the preset's planar scale (5.12.7), rounded to multiples of 16 and 8.
       - While it draws, ground, rain and splashes are hidden and small props are left out. It is off with the camera under 3 cm.
       - Roughness picks the mip level and grazing angles sharpen it: lodP = clamp(r x 9.5 - 0.45, 0, 6.5) + 0.9; lodD = clamp(3 + r x 6.5 - 3.4 x grazing, 2, 7.5).
       - Reflected colour is clamped at 48 and direct specular at 40.
       - There is one plane, at road level. Pavement puddles, 10 to 15 cm higher (the note's figure), show a small error, which is accepted in stage 1 and logged. A second plane at kerb height, for near puddles only, comes only if his look finds the error (chosen 13c).
  - Harbour water, where the street meets the quay: the note's sea method without the swell, for a sheltered basin (the note's fit; note values).
    - A mesh that coarsens with distance: 0.75 m cells at the quay, growing x 1.075 a row.
    - Three scrolling detail normals.
    - A foam and scum band along the quay wall.
    - Near-black colour (0.0045, 0.013, 0.017).
    - Wind patches, and roughness from 0.1 to 0.32 over 12 to 380 m.
    - The look stays dark, near-neutral and reflection-led, with centimetre chop (5.3.3's prior research).
- Standard: the wet street is dark and glistening, mirroring sky and buildings, with puddles as water (3 Oct). At night, lit windows, signs and lamp pools mirror in the street (look note; his ruling of 30 Nov). Test: H: the grey-day, bright-spell and night views beside the Hook sheet. S: puddle cover logged at puddle levels 0, 0.35 and 1.0. S: on 50 frames, nothing at or under the ground shows in the reflection. Cost (note estimates): 0.3 to 0.6 ms for the ground shader; 0.1 to 0.2 ms for ripples; the mirror 2 to 4 ms at scale 0.5 and 5 to 8 ms at 1.0. The mirror is the line to watch.
- Source: code note 2.1 (environment light and probe), 2.5, 4 (puddle mask, ripples, planar reflection and sea rows) and 5 (item 3); look note item 2 and its "What the code changed" (sky reflections first, the mirror later). light-weather.json wet_road, puddles and wet_street_table; his rulings of 3 Oct, 15 Sep and 30 Nov. Designed in: 5.3.3, 5.4.1, 5.4.2.
- Browser build (stage 1): all of the above, with sky reflections from the first look step and the mirror from the night view. Unreal: concept for the mask, ladder and ripples (material layers driven by a painted mask or a runtime virtual texture, with the same numbers). The mirror's code does not carry: Unreal's own reflections serve, as the Unreal phase chooses. 5.11.4's wet ground row stands.
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.3 (new). Stage 1.

### 5.12.4 Rain

- How it works:
  - Streaks (note values unless marked):
    - Instanced quads in a 26 by 15 by 26 m box that wraps round the camera, so the same drops are reused.
    - The most drawn is round(9,000 x the preset's rain density); the densities are in 5.12.7.
    - The share drawn follows the weather: the rain level / 0.6, at most 1, so rain draws all of them and drizzle about half (chosen 13c). On a change of spell it eases toward its target at 0.8 a second (note value). There is none in dry overcast.
    - Velocity (-2.6, -9.4, 1.1) m/s, each drop x 0.82 to 1.18; length 0.03 x speed.
    - Width is never under a pixel: w = max(w0, distance x pixel size x 0.75), with alpha x w0 / w. Far drops fade instead of flickering, so fewer drops still look dense.
    - Drops fade in from 0.7 to 2.6 m and out at the box's edge.
    - Additive blending, with no depth write.
    - Drops are removed in the vertex shader under cover (5.12.1's dry mask), inside buildings, and below ground or water.
  - Light on the rain: ambient (the air's colour x 0.15) plus a backlight term, light colour x 1.9 x a Henyey-Greenstein phase with g = 0.72 (note values), so rain shines when you look toward a light. LEDGER's lights:
    - By day, the key light: the fixed soft key on a grey day (light-weather.json fixed_key_light), or the low sun at its fixed elevation in a bright spell, where backlit rain is strongest.
    - At night, every lit lamp and lit shop window near the camera adds its own term, toward itself and in its own colour. This is the lamp extension the code note names as a gap. Up to the 8 nearest within 30 m count, each falling off as its own light does (chosen 13c). Rain glitters in each pool and stays dark between them (his ruling of 1 Oct).
  - Splashes (note values unless marked):
    - round(900 x the rain density) crown sprites, on a 4 m grid snapped round the camera within 30 m, denser near Frank.
    - They land mostly where the ground mask says puddle, and fade by 11 to 15 m.
    - They also land on car roofs and bonnets (the note's fit).
    - Footsteps and landings in puddles splash and sound wet (note; 5.5.1).
    - Drips fall from eaves and awning edges onto 5.12.1's drip band. The note had 260 from one eave; LEDGER's count is set at build.
- Standard: rain reads as rain, never as screen static; streaks never flicker at distance; no rain falls under cover. Test: H: the rain view by day, in a bright spell and at night, beside the Hook sheet. S: 100 frames under an awning in full rain show no streak inside the mask. S: streak count and share logged by weather. Cost (note estimates): streaks 0.3 to 0.8 ms (bound by overdraw); splashes 0.1 to 0.3 ms.
- Source: code note 2.8, 4 (the rain and splash rows) and 5 (item 4); look note item 6 and its "What the code changed" (lamp backlight). light-weather.json weather profiles, fixed_key_light and bright_spell; his rulings of 1 Oct and 30 Nov. Designed in: 5.3.3, 5.4.2, 5.9.
- Browser build (stage 1): all of the above. Unreal: concept (rain in Niagara with the same rules).
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.4 (new). Stage 1.

### 5.12.5 Grime, contact darkening and world-space variation

- How it works:
  - Grime per vertex on every building piece and prop, baked at load (note): noise, upward faces brighter, and the bottom 0.2 m darkened with a slight brown tint (contact darkening). For LEDGER this covers every building piece, kerb, bollard, lamp column, bin and car (the note's fit).
  - Rounded edges: a bevel of 0.02 m on boxes (note value), so edges catch light.
  - World-space variation: every material carries a four-number macro row (colour variation, roughness variation, noise frequency a metre, grime amount). The default is 0.14, 0.1, 0.8, 0.2 (note values). The noise is in world space, so tiling never shows. Optional triplanar mapping, blended by the sixth power of the normal's parts (note).
  - The shared paint layer, for painted shopfronts, doors, railings and cars (note values): chips in clusters, scratches and wear, an oxide halo round each chip, and rust runs that step down four times by 0.034. Chalking, a dirt film and wash streaks; roughness = base + chalk x 0.26 + dirt x 0.3.
  - Contact shadow from the screen: half-resolution SSAO rebuilt from depth (note values).
    - 12 taps in a three-turn spiral (16 on ultra; off on low, 5.12.7).
    - Radius 0.9 m, growing with distance as 0.6 + 0.4 x clamp(z / 12); bias 0.015 + 0.004 x z; faded out between 70 and 140 m.
    - A 7-tap depth-aware blur.
    - It is applied to ambient light only, and faded on lit pixels by smoothstep(0.16, 0.85, luma x exposure). Strength is 0.95 x (1 - 0.8 x lit), with a faint cool tint (0, 0.03, 0.07).
    - The ambient-only rule stops the dirty-grey look (note).
  - The texture baker (note method). Tiling textures are baked on the graphics card at load from shared noise recipes into colour, roughness and metalness, and height, then turned into a normal map. UVs are in metres, and size follows the preset (5.12.7).
    - Recipes taken: asphalt, concrete, brick, rust, paint and glass, as the note's.
    - New recipes the note proposes: paving flags, granite kerbs, pebbledash render, slate roofs and painted timber shopfronts.
    - Brick bond, course height (85 to 88 mm, 5.3.1's prior research) and slab sizes come from the dated photographs, which win on shape and material (24 Nov, R7).
    - Reflectances are checked against 5.3.2's measured values: wet asphalt 0.07 to 0.08, wet flags 0.13 to 0.22.
  - Labels (note method): drawn on 2D canvases with real fonts, then distressed with flecks, scratches, specks and blots, and packed in one atlas so labelled meshes merge. They cover shop signs, street name plates, notices and fly-posters.
    - Every name is fictional (canon, brands and law).
    - Nothing touches drink or gambling (canon's content rule), and nothing is from after 1992.
    - Printed things read close keep 6.10's final 2D look (his ruling of 24 Nov).
  - 5.3.2's rules stand over all of this: the seeded wear layer calibrated to real reflectances, and damage kept until mended.
- Standard: no tiling visible at the street camera; every prop and building piece is grounded by contact darkening; occlusion puts no grey wash on lit surfaces. Test: H: frames beside the Hook sheet and the dated photographs. S: a script lists any building piece or prop without vertex grime or a macro row (pass: none). Cost (note estimates): about 0 ms for vertex grime and macro variation (baked); 0.4 to 0.8 ms for occlusion with its blur; load time only for the baker and labels.
- Source: code note 2.3 (passes 1 to 3), 2.6, 2.7, 4 (texture baker, labels, grime and occlusion rows) and 5 (item 5); look note item 5. 5.3.1, 5.3.2; canon (grime is the strategy; brands and law; the content rule); his ruling of 24 Nov.
- Browser build (stage 1): all of the above. Unreal: concept for grime and variation (vertex paint, mesh decals); occlusion is Unreal's own. The baker carries in part: bake once in the browser, save as pictures, and import; the recipes become material functions (note).
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.5 (new). Stage 1.

### 5.12.6 Soft shadows for a third-person lead

- How it works:
  - One directional shadow map with percentage-closer soft shadows, PCSS (note values):
    - A receiver-plane depth bias, and a Vogel disc rotated per pixel by interleaved gradient noise.
    - 8 blocker-search taps and 16 filter taps (10 on low).
    - An edge fade at the map's border.
    - Penumbra from blocker distance: clamp(distance x 0.022 x radius, 0.012 x radius, 0.60 x radius).
    - Bias -0.00012, normal bias 0.02.
    - If PCSS fails to compile, a soft PCF fallback with radius 2.
    - Map size by preset as in 5.12.7, capped at the card's maximum.
  - For Frank, who is always on screen (the note's fit):
    - The map is redrawn every frame on every preset. Saltline redraws every second frame below ultra, which would show as Frank's shadow lagging.
    - Its box follows Frank, snapped to whole texels so it does not shimmer, instead of a box fitted to one level.
    - First size: an 80 by 80 m square centred on Frank, about Saltline's level box (78 by 64 m; note values), deep enough to take casters up the street (chosen 13c).
    - Two cascades replace it if the street's length needs them (the note's alternative). The bench chooses at build, and the choice is logged.
  - Softness follows LEDGER's light (LEDGER data):
    - On a grey day, the fixed soft key: azimuth 200 degrees, elevation 25 degrees, source angle 30 degrees, full softness, so shadows are faint and wide and never read as sunshine (light-weather.json fixed_key_light). Its source angle sets the PCSS light size.
    - In a bright spell, the low sun at its real elevation for the hour, held for the spell (no moving sun, 7 Oct), softness 0.35 (light-weather.json bright_spell).
  - Frank against bright sky: in a bright spell, a fill on Frank alone rises as the camera turns toward the sun's azimuth, so he never goes black against the sky. This is the note's viewFill idea (1.1 to 1.7 in Saltline's advanced version; note values), reused as a rim and fill on the lead (chosen 13c). At night, 5.4.2's floor keeps Frank and the ground 5 m round him visible.
- Standard: Frank's shadow never lags him; there is no shimmer as the box steps; grey-day shadows are faint and wide and never sunshine (5 Oct; light-weather data). Test: S: Frank walking and turning over 300 frames; his shadow's offset from his feet stays constant within a texel. S: a still camera while the box steps shows no shimmer. H: the grey day and bright spell beside the Hook sheet. Cost (note estimates): PCSS 1 to 2 ms in the scene pass; 1 to 2.5 ms for each redraw of a 4,096 map. Redrawing every frame doubles that second cost against Saltline's high preset, so the bench decides map size.
- Source: code note 2.2 and 4 (the PCSS and shadow box rows; "things that change for third person"; the viewmodel row); look note's "What the code changed" (redraw every frame or a box that follows Frank). light-weather.json fixed_key_light and bright_spell; his rulings of 5 Oct, 7 Oct and 30 Nov. Designed in: 5.4.1, 5.4.2.
- Browser build (stage 1): all of the above. Unreal: the code does not carry. Unreal's own shadow method serves, as the Unreal phase chooses (5.11.4: Nanite off, so every triangle is drawn again into each cascade).
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.6 (new). Stage 1.

### 5.12.7 Quality presets and dynamic resolution

- How it works:
  - Target: his PC (RX 6700, Chrome, 3440 by 1440, which is 4.95 megapixels) at 60 frames a second, never under 30 (ruling of 23 Sep). 8.11.1's frame rows apply: median 16.7 ms, worst 25 ms, never over 33.3 ms, in rain, at night and in the busiest view.
  - Presets (note values, except the lines marked LEDGER or chosen 13c). Each line reads low, medium, high, ultra:
    - Render scale: 0.7, 0.85, 1, 1.
    - Pixel budget inside, in megapixels: 1.0, 1.5, 2.3, 3.7.
    - Anti-aliasing on the high-range target (MSAA): 0, 0, 0, 2 (chosen 13c; the note has 0, 2, 4, 4). The bench tries 2 on high.
    - Shadow map: 2,048, 2,048, 4,096, 4,096.
    - Shadow redraw: every frame on all (LEDGER, 5.12.6; the note redraws every second frame below ultra).
    - PCSS filter taps: 10, 16, 16, 16.
    - Texture size: 512, 1,024, 1,024, 2,048. The hero asphalt goes to 2,048 only on ultra.
    - Air steps: 12, 16, 24, 40.
    - Occlusion: off, 12 taps, 12 taps, 16 taps.
    - Planar reflection scale: 0 (off), 0.5, 0.5, 1.
    - Bloom: on, on, on, on.
    - Motion blur: off by default on all, with its own switch (LEDGER data; AX-03).
    - Rain density: 0.5, 0.8, 1, 1.
    - Rain streaks at most: 4,500, 7,200, 9,000, 9,000. Splashes at most: 450, 720, 900, 900.
    - The note's test preset is for development only.
  - Inside size: when the screen has more pixels than the budget, the inside picture is scaled down by sqrt(budget / screen pixels) (note). At 3440 by 1440, high gives about 2345 by 982 (68 per cent an axis) and ultra about 2975 by 1245 (86 per cent) (the note's arithmetic). Device pixel ratio is capped at 2.
  - First pick, automatic, by the note's rule: phones get low; software renderers, Mali, Adreno, PowerVR and Intel other than Arc get medium; everything else gets high. Ultra is never picked automatically, so his RX 6700 starts on high (note). The settings menu offers all four, and the choice is remembered (AX-06).
  - Upscaling: the final pass replaces the note's plain stretch with an FSR 1-style spatial upscaler, an edge-adaptive upscale and sharpen in the same pass (the note's fit). No temporal upscaler: it needs motion vectors.
  - Dynamic resolution (note values):
    - After a 3.5 s settle, the mean frame time over at least 45 frames or 900 ms is read.
    - Over 21.5 ms the scale drops by 0.1; over 30 ms by 0.2; over 45 ms straight to 0.6.
    - Under 17.4 ms it rises by 0.1, with a back-off that doubles up to 60 s.
    - At the floor of 0.6, two readings over 26 ms drop the preset one step.
    - The note suggests relaxing the 21.5 ms trigger for a 30 fps floor. LEDGER keeps it, since 8.11.1 asks a 16.7 ms median and not only the floor (chosen 13c).
    - At high's floor the inside picture is about 1400 by 590 (note).
  - Other frame methods (note):
    - Half-resolution occlusion and air, with noise jitter, a bilateral blur and a depth-aware upsample.
    - Static meshes merged per material and per shadow flag, with labels in one atlas so labelled meshes merge too.
    - Instancing for rain, splashes, particles, debris and shells. Saltline's whole effects system is 5 draw calls (1,400 lit particles, 3,200 additive particles, 160 decals, 256 debris, 60 shells; note values); LEDGER sizes these to its own effects (smoke, exhaust, steam, breath, glass, blood; 5.9).
    - Lost rain drops are thrown off screen in the vertex shader.
    - Shaders are compiled at load (compileAsync), so the first frames do not stutter.
    - A pool of 6 point lights is reused for flashes.
  - The bench: perf() reports the frame's median, 99th percentile and worst, read with PresentMon on his PC (8.11.1). Per-pass costs are read by switching each pass off in turn (the note's switches: post, occlusion, air, bloom, motion blur, dynamic resolution) and taking the difference. So every note estimate in 5.12 gets a measured row, and none is ever reported as measured before then.
  - A rough total to test against (note estimate): at high-like settings, 2.3 MP inside, planar 0.5, no MSAA and 24 air steps, about 11 to 20 ms. The mirror is the line to watch.
- Standard: 8.11.1's frame rows on his PC, in rain, at night and in the busiest view; never under 30 frames a second. Test: S: perf() over 600 ticks in the three finish views and the busiest view, at each preset, with the dynamic resolution log; PresentMon on his PC once a loop. S: the automatic first pick logged on his PC (expected: high).
- Source: code note 2.11, 2.12 and 4 (assumptions; the MSAA, FXAA, dynamic resolution and static merging rows; the rough total); look note (presets with an automatic first pick; 4x too costly at 3440 by 1440; the planar cost to watch). Ruling of 23 Sep; 8.11.1; AX-03, AX-06.
- Browser build (stage 1): all of the above. Unreal: the code does not carry. Unreal's own upscaler and dynamic resolution serve, and the Unreal build keeps 8.1.1's fixed 55 per cent until 5.11.4's "try a dynamic range once the voice shares the card".
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.7 (new). Stage 1.

### 5.12.8 Air with depth, and lamp light in it at night

- How it works:
  - A half-resolution raymarch from the eye out to 170 m, with the preset's steps (12 to 40, never under 6) (note values).
    - Steps are packed toward the eye (t = the far distance x f x (0.35 + 0.65 x f)), jittered by interleaved gradient noise, then put through a bilateral blur (tolerance 0.30) and a joint bilateral upsample.
    - Each step reads the key light's shadow map, so shadowed air is dark and lit air glows. In a bright spell, this is the light between buildings.
  - Density and colour:
    - Density falls with height as 0.30 + 0.70 x exp(-max(h, 0) / 5.5) (note value).
    - Extinction starts from the note's 0.0034 a metre. It is scaled by LEDGER's air values: light-weather.json's fog_density curve by sun elevation, and each weather's fog_density_mult and mist (LEDGER data). The conversion is set once at build and logged (chosen 13c).
    - Two-lobe phase: min(HG(0.78) x 0.55 + HG(0.25) x 0.45, 1.15). Near air is weighted by mix(2.3, 0.55, smoothstep(4, 85, t)).
    - Ambient in-scatter = the air's colour x 0.2 x (0.40 + 0.60 x shadow) (note values). The air's colour comes from light-weather.json's fog_rgb_linear curve (LEDGER data).
    - Beyond 170 m, an analytic far haze (strength 0.42, note value) leans toward the horizon and ambient colours.
  - Never fog. There are three weathers and no fog (his pick of 25 Nov 20:19; the 5 Oct weather line in RULINGS; CS-12), and the hill is built, not hazed (3 Oct). This part draws only the depth already in LEDGER's air values, never a fog state or a whited-out distance. If the far haze hides the hill's shape, the haze gives way.
  - Lamp light at night, the extension the code note names as a real gap:
    - Inside the same march, the 8 nearest lit lamps within 60 m of the camera each add in-scatter inside their own cone only (chosen 13c). The cone is inner 22 and outer 46 degrees, the lamp 4.83 m up, its colour following the SOX warm-up curve (light-weather.json lamp and lamp_rule; LEDGER data). Each uses its own falloff and the same phase.
    - Lamps cast no shadow in the march in stage 1 (chosen 13c).
    - Lit shop windows add a short, soft glow in front of the glass (chosen 13c).
    - The air between two pools gets no lamp in-scatter beyond the cones' edges, so the gaps stay dark.
- Standard: depth down the street without fog; at night, pools of lamp light with darkness between, never one orange wash (1 Oct); the hill built, not hazed (3 Oct). Test: H: the three finish pictures beside the Hook sheet. S: in the night view, under-lamp to midpoint stays at least 10 to 1 (light-weather.json lamp; LEDGER data). The midpoint's luminance with the air on is at most 1.25 times its luminance with the air off (chosen 13c). The near-black share stays at most 0.45. S: the hill's outline in the grey-day view stays readable by a fresh reviewer, with the air on and off. Cost (note estimates): 1 to 2 ms at 24 steps; 2 to 3.5 ms at 40. The lamp loop adds to that and is measured.
- Source: code note 2.4, 4 (the volumetric row; "lamp light will not scatter in fog unless you add it") and 5 ("next in line"); look note item 3, its "What the code changed" and its "For stage 1's prompt". light-weather.json elevation_keys, lamp and lamp_rule; his rulings of 25 Nov, 3 Oct, 1 Oct and 30 Nov. Designed in: 5.4.1, 5.4.2.
- Browser build (stage 1): all of the above, the lamp loop from the night view. Unreal: concept (Exponential Height Fog with Volumetric Fog, where lights scatter too), within the same no-fog ruling.
- Status: decided (adopted by queue item 13c, for him to overturn); every value is a first value, unmeasured. Coverage row: 5.12.8 (new). Stage 1.

### 5.12.9 What is left out of Saltline, and why

- How it works: these parts of Saltline are not taken.
  1. Every first-person part: the weapon camera at 54 degrees with its depth-range trick, the weapon's own key light, viewmodel bob, sway and wall push-back, gloves meshed from distance fields with their finger IK, and the reflex sight. LEDGER is third person, never first person (canon), and hands are too small on screen in third person (note). The advanced version's two hours went into these parts (code note 3), so nothing is taken from it except the viewFill idea, kept as Frank's backlit fill (5.12.6).
  2. 4x anti-aliasing on the high-range target at 3440 by 1440. It costs roughly 1.5 to 3 ms (note estimate), and FXAA with the spatial upscaler smooths instead (5.12.7; look note).
  3. A modern-port, military palette and look: the container terminal, its stencilled shipping lines and hazard stripes, the warm-amber-against-steel grade at full punch (AgX look 1.18 and 1.22), and the procedural dramatic sky with its cloud deck. The Hook sheet governs palette (5.10), the sky is a photograph (15 Sep), and grey is the base (30 Nov).
  4. Its 74-degree field of view. The camera is LEDGER's: 86 degrees, 3.1 m back (5.8.1).
  5. Lens marks: the anamorphic streak (a strong film look, note), the sun flare's ghosts and halo ring, and lens dirt. LEDGER keeps bloom and halation only (colour_grade); his look may ask for more.
  6. The grade's gameplay drives: a red edge when hit, saturation falling on death, vignette at low health, and edge blur when aiming. LEDGER has no health readout and no game over, and its vignette carries the light cue (AX-11).
  7. Always wet and always raining. Saltline fixes wetness at full; LEDGER's one wetness value drives it (5.12.1).
  8. Thunder and sheet lightning. They are not among LEDGER's three weathers (5 Oct).
  9. Swell on the water. LEDGER's water is a sheltered dock basin (note's fit; 5.12.3).
  10. A shadow redrawn every second frame, and a box fitted to one level (5.12.6).
  11. Saltline's game: its weapons, drones, legged robot, explosive barrels, modes and music. Bullet decals, debris and brass come only as LEDGER's fights and rare guns need them; guns in the town are stage 3.
  12. Its display fonts, drawn into its textures. LEDGER's text is AX-01's one plain face.
- Standard: nothing on this list appears in the build without a ruling. Test: S: at each look step, the look code is read against this list.
- Source: code note 3 and 4 (the fit column and "things that change for third person"); look note ("Not for LEDGER"; "What the code changed"). Canon (third person; brands); his rulings of 15 Sep, 5 Oct, 30 Nov and 28 Oct (the camera).
- Status: decided (adopted by queue item 13c, for him to overturn). Coverage row: 5.12.9 (new). Stage 1.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: insert-after
ANCHOR: - Status: decided. Coverage row: 6.4.
TEXT:
- Labs (13c, 1 Dec 2026): the title screen carries a Labs entry beside New game, Continue and Quit. It opens the feel labs (6.11). Back from the Labs menu returns to the title screen (AX-06).
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: insert-after
ANCHOR: - Status: decided. Coverage row: 6.6.
TEXT:
- The PS5 pad in the browser (13c, 1 Dec 2026; BUILD-METHOD section 5, heading 6). In Chrome and in Edge the pad is read through the browser's standard gamepad layout.
  - The verb book's pad layout (its "The pad, first values") is read by position: A as Cross, B as Circle, X as Square, Y as Triangle, LB as L1, RB as R1, LT as L2, RT as R2, View as Create, Menu as Options.
  - Prompts follow the device last used (as above). With a DualSense they show PlayStation glyphs (6.1.1). Another pad shows the verb book's own names (chosen 13c).
  - Every act is reachable by pad alone (N02, N06).
  - That a DualSense reports the standard layout on his PC is unverified until he plugs it in (BUILD-METHOD shortfall 8). So the walking lab opens with a button check (6.11.2).
  - Law 8. Rules: G24. Stage 1.
  - Test: S: each pad input in the verb book fires its act through the one input layer, with a stubbed pad. H: his DualSense in Chrome and in Edge, each button lighting its own glyph.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: insert-after
ANCHOR: - Rules (question passes, 25 Nov; BLUEPRINT-12): G13, G05.
TEXT:

## 6.11 The feel labs

Added 1 Dec 2026 by design queue item 13c. Five small places reached from the title screen, where he can test how the game feels without forcing rare situations in the town (his ask of 1 Dec 14:02). The gun range comes with the other labs (his ruling of 1 Dec 15:48). Sources: DESIGN-QUEUE item 14's labs text; BUILD-METHOD 4.1 phase B, section 5 heading 6, and steps B1 to B5.

The labs are placed in this chapter, not in 08, for three reasons:
- They are something the player sees and drives, reached from the title screen (6.4) and played with the controls and prompts of 6.6 and 6.1.1.
- Chapter 08 holds what runs underneath: budgets, step, saves and settings.
- The labs add nothing to that chapter. They run on 8.11's fixed step and inside 8.11.1's budgets, like the town.

### 6.11.1 The Labs menu, drills, reset and notes

- How it works:
  - The Labs menu lists five labs: Walking and camera, the Driving yard, the Fight ring, the Stealth yard and the Gun range.
  - Each lab is a small built place running the game's own code and tuning data: the same rules and the same data rows as the town. A rule written only for a lab is a fault, as a rule written for one story is (BUILD-METHOD 4.1).
  - Drills: each lab lists drills. A drill fixes a repeatable start (the place, the people and their temper, weather, wetness, hour and seed) and runs it.
  - Reset puts the drill back at its start at once, with the same seed. It is one press on the pad and one key.
  - Notes: each drill has a notes box where he types what he felt. A note is kept with the drill's id, the build, the date and the feel rows in force. Notes are kept in browser storage and the account database, as saves are (8.11.3), and are read at the next fix round (chosen 13c).
  - The drill's pause opens a page listing its feel rows, each with its source label: "simulator first value", "design value" or, once measured, "measured" (chosen 13c). It is a page out of play; nothing is drawn in a drill.
  - A lab is outside the story (chosen 13c): nothing done there is a deed in any save, no one in the town holds it, and leaving a lab returns to the Labs menu.
  - Every feel number is a data row with its source, "simulator first value" or "design value", and measured rows replace these later (BUILD-METHOD section 5, heading 6).
  - The labs are published as a playable page when ready, early in stage 1, right after the foundation, so he can try them before stage 1 ends (DESIGN-QUEUE item 14; BUILD-METHOD phase B).
- Standard: every lab and drill plays whole by pad alone and by keyboard and mouse; Reset gives the same start every time; no lab-only rule exists; a note survives a reload. Test: S: each drill reset and run twice on one seed, with the first 10 s of state compared (as 8.11.2's seeded runs). S: a reverse trace over the lab code finds no rule used only in a lab. S: a note written, the page reloaded, the note read back. B: every drill completed on a stubbed pad.
- Source: his ask of 1 Dec 14:02 and his catch of 1 Dec 15:56 (DESIGN-QUEUE items 14 and 13c); BUILD-METHOD 4.1, 5 and 6 (F14: feel bound to the cloud, the late car). Designed in: 6.4, 6.6, 8.11.
- Status: decided (adopted by queue item 13c, for him to overturn). Coverage row: 6.11.1 (new). Stage 1.

### 6.11.2 Walking and camera

- How it works:
  - It opens with the pad's button check: each button pressed lights its PlayStation glyph (6.6, the PS5 pad in the browser).
  - Drills:
    - Pace: walk slowly, walk and run, on dry and wet flags and cobbles.
    - Turns: by stick and by mouse.
    - Tight rooms: the room camera row, never inside a wall.
    - Doors and prompts: a door, a stair and a person in reach together (6.1.1).
    - Camera re-centre.
  - First values come from the blueprint's own rows: the camera rig by state (5.8.1, tune.json cam rows), the verb book's walk, run, walk slowly and crouch, and CS-12's speeds (walking 1.6 m/s, crouched 1.2 m/s). Every action answers within 100 ms (6.6).
- Standard: 5.8.1's (street camera at 86 degrees and 3.1 m back with his feet in frame; blends 1 s or less; never inside a wall, body or car) and 6.6's (100 ms; the first hour completes on pad alone). Test: S: 5.8.1's frame count and clip detector over every drill. H: he tries it on his PC and writes notes.
- Source: BUILD-METHOD step B1 and shortfall 8; DESIGN-QUEUE item 14 ("pace, turns, tight rooms"). Designed in: 5.8.1, 6.1.1, 6.6; CS-12.
- Status: decided (adopted by queue item 13c, for him to overturn). Coverage row: 6.11.2 (new). Stage 1.

### 6.11.3 The driving yard

- How it works:
  - The car is the driving study's car, as the cab, from the start (BUILD-METHOD B2 and F14).
  - Drills: corners, the handbrake, wet and dry, a chase, a fare stop, and the quay edge.
  - Grip follows the one wetness value: grip = 1 - 0.31 x wetness (light-weather.json wet_road.grip; LEDGER data). Wet and dry are the same drill at wetness 0.4 (the damp floor) and 1.0.
  - Pad (verb book): RT, which is R2, drives; LT, which is L2, brakes; B, which is Circle, is the handbrake; a left stick click sounds the horn.
  - His rulings bind it: fun first, not a simulation, judged by 1990 sound, sway, look and relative speed; an automatic gearbox; a car hurts, never kills (17 and 18 Nov).
- Standard: the driving gate's rules (BUILD-METHOD B2). Test: lab drills; H: he drives each drill and writes notes.
- Source: BUILD-METHOD step B2; DESIGN-QUEUE item 14; RULINGS 17 and 18 Nov (cars). Designed in: light-weather.json wet_road; the verb book.
- Status: decided (adopted by queue item 13c, for him to overturn). Coverage row: 6.11.3 (new). Stage 1.

### 6.11.4 The fight ring

- How it works:
  - Drills:
    - Fists, guard, slip and counter.
    - One on one.
    - Two on one.
    - Two on two, with Ron.
    - A knife.
    - A takedown from behind.
  - Each drill is played against a careful or a wild opponent, read from temper as in the town (CS-09).
  - Rules: COMBAT-SYSTEM CS-01 to CS-05, CS-08, CS-11 and CS-13, under the chance rule. Readable rules decide; no hidden roll overrules a correct play. No lock-on, no meters and no health bars.
  - First values: the combat simulator's (SIM/combat_sim.py, revision 1, seed 1990, 2,000 runs a scenario, results.json), as COMBAT-SYSTEM gives them. For example:
    - A jab lands in 0.25 to 0.40 s and a heavy in 0.63 to 0.85 s; hit-stop 0.025 to 0.13 s; a counter within 0.45 s of a good guard or slip (CS-02, CS-03).
    - Wind costs: jab 0.12, heavy 0.20, kick 0.10, grab 0.08; wind returns at 0.12 a second (CS-04).
  - Pad (verb book): X, which is Square, strikes; Y, which is Triangle, grabs; RB, which is R1, guards; B, which is Circle, held, backs off.
- Standard: CS-03's feel and FIT-P18 (a skilled player wins a fair two on one about one time in four; a masher under one in ten). Test: B: a careful and a wild bot each play each drill 200 times. Where a drill holds the simulator's scene, the results are set beside results.json's: for example, a careful Frank wins 2 on 1 about 29% and 2 on 2 with Ron 73% (CS-11), and a careful choke from behind takes the man out 87% (CS-13). A gap of more than 5 points (chosen 13c) is logged as a finding. H: "did you see the blow coming?" (CS-03).
- Source: BUILD-METHOD step B3; DESIGN-QUEUE item 14; COMBAT-SYSTEM.md.
- Status: decided (adopted by queue item 13c, for him to overturn); the fist timings are a lead (CS-03 pending). Coverage row: 6.11.4 (new). Stage 1.

### 6.11.5 The stealth yard

- How it works:
  - Drills: light and dark, noisy floors, a watcher's glance, and a foot tail.
  - Rules: CS-12 and CS-13. Light values: day 1, lamp 0.7, unlit street 0.25, doorway 0.12. A calm man's routine glance comes every 6 to 20 s for 1 to 2 s, and he turns 0.8 s after a footstep inside his hearing. Every noise the rule hears, the player hears at the same strength. No meters: alertness reads in heads, posture and voice.
  - The glance and approach drills repeat CS-12's simulator scenes: an approach from 12 m behind an unaware man, in a dark doorway, an unlit street, under a lamp, by day, and on a metal deck, on wet cobbles. Lab results can then be set beside the simulator's.
- Standard: CS-12's: in the dark, crouched, it mostly works; under a lamp or by day it mostly does not; a loud surface is felt. Test: B: a careful bot plays each scene 200 times. Its out share is set beside CS-12's (careful, dark doorway 99.6%; unlit street 86%; under a lamp 19%; by day 7%). A gap of more than 5 points (chosen 13c) is a finding. H: he plays and writes notes.
- Source: BUILD-METHOD step B4; DESIGN-QUEUE item 14; COMBAT-SYSTEM CS-12, CS-13.
- Status: decided (adopted by queue item 13c, for him to overturn); CS-12's numbers are judgement until the seeing study. Coverage row: 6.11.5 (new). Stage 1.

### 6.11.6 The gun range

- How it works:
  - Drills:
    - Targets at 3, 8 and 15 m.
    - Moving targets.
    - A hold-up.
    - Armed men who take cover.
    - A revolver and a sawn-off.
    - Both weapons are fictional, with no real make or mark (canon, brands and law).
  - Built from the blueprint's gun rules:
    - CS-23: a gun is a weapon row with the highest menace. Men without guns run or take cover behind anything solid, which blocks a shot. Men with guns shoot from where they stand and run when outmatched (RT-10, as CS-23 carries it). A hold-up is a threat at menace 1.0 through CS-10. Where the shot goes is where the barrel points: the barrel sways with range, with Frank moving and with his wind, and the sway shows in Frank's arms and the gun. There is no reticle and never a hidden roll.
    - CS-31: what each zone does. An aimed shot to the arm makes a man drop what that hand holds; one to the leg stops a runner; a miss on a small target may go into the body; the sawn-off's spread is by range.
  - Targets are lab figures that take hits by CS-31's zone table and show its effects.
  - First values: the simulator's gun table as CS-23 gives it (revision 1, aimed and steady):
    - Revolver at 3 m aimed at the arm: hits it 63% (54% drop the weapon); strays into the body 37%.
    - Revolver at 8 m aimed at the legs: hits them 47%; the body 44%; misses 9%.
    - Revolver at 8 m aimed at the body: hits 79%.
    - Sawn-off at the body: kills 50% at 3 m, 18% at 10 m and 1% at 20 m.
  - The hold-up's first values are the simulator's threat table (CS-10): at the start (menace 0.3), a revolver shown folds 68% of lone men and 12% of two together.
  - At 15 m the table gives no revolver row. Moving targets have no simulator value either. Both take design values set at build and logged.
  - Every feel number is a data row marked "design value" until measured, and the gunfight pass's measured sheet replaces these rows when it lands ("feel numbers to be measured", RT-10 as CS-23 gives it). The feel numbers: time to draw from the coat, time to raise, sway by range, by movement and by wind, recoil and recovery, time between shots, and reload.
  - Pad (verb book): LT, which is L2, held, aims; RT, which is R2, fires.
  - The photosensitivity line shows once, before the first shot. 'Reduce flashing' and 'loud noise softening' apply (5.9, AX-03, AX-04).
  - Guns in the town itself stay stage 3, rare and late (his ruling, CS-23). The range changes nothing in the town.
- Standard: AAA when used, with feel numbers measured (CS-23, RT-10); the zone effects as CS-31. Test: B: a bot fires 200 steady aimed shots in each of CS-23's cases. Its hit shares sit within 5 points of the simulator's (chosen 13c), or the sway rows are retuned and logged. S: every feel row carries its source label. H: he shoots each drill and writes notes.
- Source: his ruling of 1 Dec 15:48 (DESIGN-QUEUE item 14); BUILD-METHOD step B5; COMBAT-SYSTEM CS-10, CS-23 and CS-31 (RT-10's arm and leg shots kept there, Y1.5); the verb book's shoot row. Designed in: 5.9, AX-03, AX-04, AX-05 (aim assist three steps once guns exist).
- Status: decided for zones and outcomes (CS-23, D3 yes); feel pending until measured. Coverage row: 6.11.6 (new). Stage 1 for the range; stage 3 for guns in the town.
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-08-technical.md
ACTION: insert-after
ANCHOR: - Prep: TECH-PLAN section 6: each budget row is read by the gate; the gate's 8 ms logic limit (TICK_BUDGET_MS) is replaced by the 4 ms 99.9th percentile row; the 1.5 times slower check (SLOWER_FAILS) stays against a frozen baseline; only the frame figure is Unreal-derived (Study 12), every other row is marked proposed here.
TEXT:
- The look and the frame (13c, 1 Dec 2026). In the browser build, the frame rows above are held by BLUEPRINT-05 5.12.7: quality presets with an automatic first pick (high on his RX 6700), and dynamic resolution between 0.6 and 1.0 of the preset's inside size, with a preset step down at the floor. The per-pass costs in 5.12 are the Saltline code note's estimates until 5.12.7's bench measures them. The feel labs (BLUEPRINT-06 6.11) run inside these same budgets. Stage 1.
=== END

=== EDIT
FILE: ledger-13c-inputs/CATALOGUE.md
ACTION: insert-after
ANCHOR: - **The street and its look**: shopfronts, aaa-street, texture-pipeline, phase5-procedural, asset-plan, asset-coverage, asset-packs, photoreal-on-a-budget, 1990-on-film-stock, evening-light-1990, broken-window-look, chimney-smoke, shop-glass-reflections, street-wear, shop-window-interiors, interior-blockout, cab-office-interior-1990, street-clutter-1990, period-vehicles-and-props, unreal-frame-budget, unreal-cache-cap, hardware-floor, third-person-camera-interiors, footsteps, atlas-01 (atlas evidence), south-quay.
TEXT:
- **Saltline code note** (production/lane/blueprint/look/SALTLINE-CODE-NOTE-2026-12-01.md, 1 Dec): how the browser game Saltline makes its look, read from its code. A source, not a home: what LEDGER takes lives in BLUEPRINT-05 5.12, and the look row above stays the home of the Unreal look. Its frame costs are its reader's estimates, never measurements.
- **Saltline look note** (production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md, 1 Dec, with saltline-berth4-2026-12-01.jpg beside it): what makes that game look good and what stage 1 takes, corrected from the code note, which wins. A source, not a home; adopted through BLUEPRINT-05 5.12.
=== END

What changed
- BLUEPRINT-05 gets a new section, 5.12, "The browser look: methods taken from Saltline". It has eight parts in the chapter's entry format: wetness on every material, exposure and tone map and grade, the puddle ground with its reflections, rain, grime, soft shadows, presets with dynamic resolution, and air with lamp light. A ninth part, 5.12.9, lists what is left out. Each part says what the browser build uses and what carries to Unreal. Every number is tagged note value, note estimate, LEDGER data or chosen 13c.
- Pointer lines were added to 5.3.2, 5.3.3, 5.4.1, 5.4.2, 5.4.3 and 5.9. No existing part's text, status or id changed.
- BLUEPRINT-06 gets a new section, 6.11, "The feel labs", with six parts: the menu with drills, reset and notes; walking and camera; the driving yard; the fight ring; the stealth yard; and the gun range. 6.4 gains the Labs entry, and 6.6 gains the PS5 pad rule for Chrome and Edge.
- Why 06 and not 08: the labs are something he sees and drives from the title screen, with 06's menus, controls and prompts. Chapter 08 holds budgets, saves and settings, and the labs add nothing there; a pointer in 8.11.1 says they run inside its budgets.
- CATALOGUE.md gets two lines, one for each note, both marked as sources rather than homes, per its homes table.

What was left out, and why
- First-person parts, 4x anti-aliasing at 3440 by 1440, and the modern-port palette, as asked.
- Also: Saltline's procedural sky (his 15 Sep ruling: the sky is a photograph); the lens streak, flare ghosts and lens dirt; the grade's health and death drives; thunder (not one of the three weathers); the swell; and the AgX "punchy" look.
- I did not change any data file. Where light-weather.json already gives a value, it wins over the note's.

Open points
1. Fog. RULINGS says "no fog" (25 Nov; CS-12 says three weathers, no fog), but row 13c asks for the half-resolution fog. 5.12.8 reads the ruling as no fog weather, so the air only draws the depth already in light-weather.json and must never read as fog or haze the hill. This needs his or the advisor's confirmation.
2. Grade order. light-weather.json colour_grade.order puts bloom after the tone map; 5.12.2 puts it before, in high range, as Saltline does. The data file's order should be corrected by its owner, or the difference logged.
3. New ids. 5.12.1 to 5.12.9 and 6.11.1 to 6.11.6 need rows in COVERAGE, STAGES.csv and COVERAGE-1.csv, and entries in the BLUEPRINT.md index. None of those files were in the zip.
4. Which data file holds the new tables (wet rows, macro rows, presets, lab feel rows) is left to item 14 to name.
5. The bright spell needs its own sky photograph (low sun through breaking cloud). No source says one exists.
6. The gun range has no simulator row for the revolver at 15 m or for moving targets, so the build sets design values there. RT-10's own text was not in the zip; I used it only as COMBAT-SYSTEM quotes it.
7. Every "chosen 13c" value is a first value for review. The 5-point bot tolerances, the 8 lamps within 60 m (air) and within 30 m (rain), the 0.3 m awning edge and the 80 m shadow box are the main ones.
8. Night shadows. Whether the night fill casts a shadow map is not settled by any source.
9. Row 13c is ticked only after a fresh reviewer's pass, which has not been run.
10. File paths. The paths in the FILE lines carry the zip's top folder (ledger-13c-inputs/). Strip that prefix if your script applies the edits from the repository root.

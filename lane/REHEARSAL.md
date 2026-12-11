# J12a: rehearsal of C7, Night and air (slices 1 and 2)

The build: this copy is origin/stage-1-build as it is now (C5 green; C6 half built on stage-1-wip/C6 and absent here).
Built to the C7 block: 5.4.2 5.11.4 TP-06.3 5.12.6 5.12.7 5.12.8; reads 5.12.2, 8.11.1 and data/tune.json.
Nothing is pushed; only lane/ and a candidate change in src/render are here.

## What I built

1. A quick check that plays the real game in this copy: `lane/checks/c7_night_quick.mjs`. It serves a built dist,
   starts Chrome (Google Chrome with SwiftShader) through the ready start's puppeteer-core, injects the harness's
   own reads, launches a seeded game through the door, reaches control the way A4a does, sets the game minute to
   22:00, and takes the night picture at the game's camera and at A4a's stands (Mickey's yard, the landing, Quay
   Street from the quay). It measures the near-black share, the mean display luminance and a rough lower-centre
   luminance (a stand-in for the 5 m disc round Frank), and logs `benchmark()`'s frame time, draw calls and
   triangles. It works and writes the frames in `lane/frames/`.
2. A first code change, in `src/render/grime.js` (and one export in `src/render/core.js`): the map town's materials
   now carry the same lamp-light patch the old prototype town's materials have. Before it, every map-town surface was
   a Lambert material with the grime patch only; `lampLight()` was never applied to it, so the map town had no lamp
   pools, no lit wall faces and no window spill at night. The first version of the patch sampled the lamp field
   without turning the map's frame into the lamp field's frame; slice 2 found that and fixed it (see "Slice 2"
   below). With the fix the night picture is visibly lit and the measured near-black share falls from 0.99 to 0.68.

## The baseline (measured, 11 Dec, this copy)

Night at minute 1320 on S01's day, in this copy before the change:

- the game's own camera at control: near-black share 0.9922, mean display luminance 0.0242;
- Mickey's yard: 0.9922, 0.0242 (the same frame as above, a sign the picture had not been redrawn);
- the ferry landing: 0.8207, 0.0327;
- Quay Street from the quay: 0.8381, 0.0340.
- The Finish asks for a near-black share of at most 0.45 and the 5 m disc above 0.05. Neither is close.
- `benchmark()` at 1280 by 720 on SwiftShader: 434 draw calls, 236,706 triangles, about 570 ms a frame. The call
  and triangle counts are real (they are renderer counts); the frame time is the software renderer's and cannot judge
  the 16.7 ms row. The busiest view is not this view, so TP-06.3 is not measured.

The night pictures show a roofline against a faint pink horizon and everything else black: no lamp pool, no lit
window, no shop glow on the ground. The sky, sun and hemi lights are the only lights doing anything.

## Slice 2: the lamp patch corrected, and the check made redraw-safe

The slice 1 patch called `lampLight(vWp)` on the map town. `lampLight()` is written for the prototype town: it
subtracts `uOld` (the 3,000 m offset) to get the prototype's own frame, and the prototype's frame has its z along
plus map y. The map town stands in map.json's frame, world z = minus map y, a quarter turn. So the patch sampled
the lamp field 3,000 m away and, after a first offset-only fix, with the wrong sign. The correct sample is
`vec3(vWp.x, vWp.y, -vWp.z) + uOld`: mirror z into the prototype's frame and let the function's own `uOld`
subtraction undo. That one line is the difference between an unlit and a lit map town.

Measured on build c18bccb62665 (same check, C5's 160 by 90 read, near black at level 24):

- the game's own camera at control on Quay Street: near-black 0.6819, mean 0.0584 (slice 1: 0.9922, 0.0242);
- the ferry landing: 0.6932, 0.0493; the 5 m disc round Frank (rehearsal projection) 0.0367 of the frame visible,
  mean 0.0902, above the 0.05 floor;
- Quay Street from the quay at A4a's fixed stand: 0.8451, 0.0325 (that stand's ground has no lamp close enough);
- Mickey's yard at A4a's fixed stand: 0.9638, 0.0054, and Frank is not in that view (disc visible share 0).

So the patch works, the main night view is about a third of the way to the 0.45 target in near-black share, and the
unlit parts are now the places the lamp field itself leaves dark, not every map-town surface. The landing's lit
ground is visible in `lane/frames/c7-night-landing.jpg`; the main camera in `c7-night-quay.jpg`.

The check's redraw problem is also solved in the rehearsal, and its cause is now known: on the stepped clock a
frame is drawn at most every 250 ms after a drawn frame ends (`tech.stepped_clock_draw_gap_ms`) and one SwiftShader
frame takes about 650 ms, so the slice 1 waits of 150 ms never caught a redraw. Screenshots of the un-drawn frame
are byte-identical, not merely similar. The check now waits 1.2 s per shot, takes up to five, and retakes when the
picture's signature equals the one before; every frame in slice 2 has a different signature.

## What was hard, and why

- No playwright in this copy. The real oracles (`test/oracles/*/lib.mjs`) open the page with playwright; this copy
  has only the ready start's puppeteer-core. I wrote the quick check around puppeteer. Puppeteer 25 removed
  `page.waitForTimeout` and wants `waitForFunction(fn, options)` with a non-null options object; both cost a run.
- The stepped clock draws only after a step. The C5 README records this for pictures; my first check took black
  frames because it screenshotted between steps. Slice 2 found the exact rule: a drawn frame is followed by at
  least `tech.stepped_clock_draw_gap_ms` (250 ms) of rest, and a SwiftShader frame costs about 650 ms more, so a
  wait shorter than about a second catches the same canvas. Two captures of a stale canvas are byte-identical.
  A check for C7 must take pictures the way `harness/keyframes.mjs` does (a step before every capture, retakes
  until the picture changes and is not blank), not with short ad hoc waits.
- Setting the clock. The quick check writes `window.LEDGER.G.t = 1320` because no door call sets the time. The
  simulation's light state and the picture's uniforms read `G.t`, so the night state is right, but routines and
  weather are not advanced to it. The real oracle should reach night the way the harness allows (a route that plays
  into the night, or a named start save), not by writing G.t.
- Two towns. The old prototype town hangs under `OLD` off the map town's frame (A4a). Some stands show the prototype's
  rooftops (the silhouette picture), and its materials do have `lit()`; the map town's do not. Fixing one and measuring
  the other gives a false "no change". A C7 check must name which town the camera is looking at.
- The first-save notice stayed on screen through every shot. It is not a game fault, but it dominates the mean when
  the scene is black; a check should dismiss boxes before measuring.

## What was missing

- C6 (wet streets and rain) is not in this copy, and C7 needs it: the Finish's frame rows are "with the wet mirror
  on" (5.12.7), the night view's money shot is lit windows and lamps in the wet street (5.12.3's mirror, built at
  C6), the rain's lamp backlight (5.12.4) is part of 5.12.8's night air, and 5.11.4's wet ground row is C6's. A
  C7 builder in this copy can only build the pieces that do not touch wetness, and must note the rest as owed.
- `LEDGER.wet()` and `LEDGER.scene` (C6's owed reads) are absent. The night check cannot read wetness or force a
  wetness value for comparison.
- A night start. Every oracle starts at S01's 15:36 afternoon; reaching a clean night means playing 6.4 game hours
  (about 13 real minutes) or taking an H route past the lamps-on minute. The block gives no night start save and
  C6's saves are not here.
- `tune.json` is at its word cap (B-112). C7's numbers must go in `data/look.json`, whose `numbers` list and
  `lookNum()` are ready, and the night floor's one home is `tune.json light.night_floor` (0.05), which already
  exists. Check before adding any row.
- A key light shadow map. 5.12.8's air reads "the key light's shadow map", but the sun has `castShadow` off and no
  map (5.12.6 builds it in the same step). The two parts are ordered by the code, not by the block: shadows first,
  the air pass second, and the air pass needs the sun's shadow matrix and depth texture handed to it.

## What the block leaves unclear or contradicts

- "Near-black share at most 0.45" does not say at what level a pixel is near-black. C5's rubric and oracles use
  max channel at or under 24 of 255 on a 160 by 90 read. C7 should use the same definition or the two steps can
  disagree about the same picture.
- "The 5 m disc round Frank above 0.05" does not say how the disc is projected when Frank is at the frame's edge
  or behind the camera. The data row `light-weather.json night.brightness_floor.picture_floor_mean_display_luminance_linear`
  says "mean over the 5 m disc round Tom in the night view"; the oracle needs a projection rule (his feet, the
  ground plane, a 5 m circle) and a minimum visible share, or the check is not reproducible.
- "Under-lamp to midpoint at least 10 to 1" names a "midpoint" that is not defined as a place (between two lamps?
  the darkest gap? at what height and distance?). `light-weather.json lamp.pool_to_fill_ratio` 10.3 is the design
  figure; the check needs two sample points or it cannot be run twice the same way.
- 5.12.7's preset table says planar reflection scale low 0, medium 0.5, high 0.5, ultra 1, and MSAA high 0; the
  current `QUAL` in `effects.js` has planar 0, 0.4, 0.5 and MSAA high 4. The data table and the code already
  disagree; C7 must replace `QUAL` with the table and log the change.
- 5.11.4's "at most 6 shadow-casting lights in view at night" sits beside 5.12.8's "8 nearest lit lamps within 60 m"
  for the air. The 8 are scatter-only and cast no shadow, so both can hold, but the block should say so, or a
  verifier may count the lamp loop as lights.
- 5.12.8 says "never fog" and "nothing the player sees is called fog", yet `effects.js` today sets
  `scene.fog = new THREE.FogExp2(0x8a8f90, 0.006)` and updates its density in `frame()`. The air pass must replace
  that fog (or the fog must be off when the air is on), and the far haze's ceiling must be read from
  `light-weather.json fog_max_opacity` (0.10 by day to 0.45 at night) plus the weather's add. The block names no
  home for the conversion; 5.12.8 says "the conversion is set once at build and logged".
- TP-06.3's 1,000 draw calls and 1.5 million triangles are for "the busiest view"; C7's Finishes name "the frame
  rows on High with the wet mirror on", and C1b adds the crowd. The rehearsal copy has 434 calls and 0.24 M
  triangles at Quay Street from the quay without the mirror and without C6's rain; that is not the row and should
  not be reported as one.

## Where it collided with existing code

1. `src/render/grime.js` (C5) writes its own `onBeforeCompile` and `customProgramCacheKey`, replacing any earlier
   patch. The lamp-light patch (`lit()` in `core.js`) is not chained. The map town therefore never got lamp light.
   My candidate change adds `LAMP_PARS` and the `outgoingLight += diffuseColor.rgb * lampLight(...)` line inside
   grime's own patch, reusing `U`; it keeps one onBeforeCompile and one cache key. The call must convert the map's
   frame to the lamp field's: world z = minus map y on the map town, plus map y in the prototype's frame, so
   `lampLight(vec3(vWp.x, vWp.y, -vWp.z) + uOld)`. A plain `lampLight(vWp)` (slice 1) samples 3,000 m away and
   looks exactly like a shader that does nothing; do not read "no picture change" as "the patch is in the wrong
   place". The real builder should decide whether to generalise this (a shared "town light" patch both wrappers call,
   with the frame conversion named in one place) rather than duplicating a mirrored string in each.
2. `effects.js` has one composer (C5's). Air and occlusion need the scene's depth texture; today it exists only
   when contact shadows or motion blur are on (`rt.depthTexture`), so adding the air pass means always carrying
   depth or rebuilding the composer when the air switch changes.
3. `scene.fog` is C5's FogExp2 and is used by the prototype town, water, sky and rain. 5.12.8's air pass cannot
   simply be added beside it or the distance will be hazed twice.
4. The sun is a plain `DirectionalLight` with `castShadow` off. Adding 5.12.6 means a shadow camera that follows
   Frank, a map size by preset, and PCSS; the current lighting code moves the sun every frame from the hour, so the
   shadow camera must move with it.
5. `setQuality` today does five things (rain count, reflection on/off, pixel cap, MSAA, contact) from a local
   `QUAL` table. 5.12.7 wants a different table plus an internal pixel budget and dynamic resolution whose trigger
   is a median over 45 frames; the existing `frame()` dynamic scaler uses a 0.6 s mean and different thresholds
   (44 and 57 fps, 0.5 to maxScale). Replacing it will change C5's picture and must be rechecked against C5's O1
   and O6.
6. The night fill (`fill` PointLight, intensity n*5) follows the camera, not Frank. 5.4.2's floor is about Frank's
   disc; when the camera looks away from Frank the disc can starve. The floor likely wants a small lamp or emissive
   term tied to Frank's feet, not the camera.

## How many real slices

Three to four, and C6 must be green first:

1. Night lighting (5.4.2): the lamp patch on the map town, lit windows and signs lighting the ground and nearby
   faces, the 5 m floor, and the near-black measurement. One slice.
2. Soft shadows (5.12.6): shadow map, PCSS, the box that follows Frank, per preset. One slice, and it changes every
   C5 picture, so C5's O1 and O6 must be rerun.
3. Air (5.12.8): half-res raymarch with the sun's shadow matrix, lamp cones and windows, the far haze, and the
   no-fog ruling. One slice, probably two with the lamp loop and its measurement.
4. Presets and dynamic resolution (5.12.7) plus TP-06.3's frame rows and draw calls: one slice, mostly data and the
   bench, but it needs his PC for a real frame time.

## Advice for the real builder, most useful first

1. Build the lamp patch on the map town first, before any night tuning. Without it the whole map town is unlit at
   night and every other number is measured against a black picture. The lamp field is baked in the prototype's
   frame (x, up, plus map y); the map town draws world z = minus map y. Mirror z and undo the 3,000 m offset in one
   expression (`lampLight(vec3(vWp.x, vWp.y, -vWp.z) + uOld)`); a call without the mirror samples empty lamp map.
2. Get C6 merged first. The wet mirror, rain and wet rows change both the night picture and the frame cost; C7's
   Finish names the mirror and cannot pass without it.
3. Take pictures like `harness/keyframes.mjs`, one step before each capture, and retake until the picture changes;
   on the stepped clock a draw comes at most every 250 ms and costs about 650 ms on SwiftShader, so shorter waits
   return byte-identical stale frames. My slice 1 baseline was measured on such frames.
4. Put C7's numbers in `data/look.json` (tune.json is at its cap) and read the night floor from
   `tune.json light.night_floor`, its one home. Do not add a second floor.
5. Order the code shadows then air: 5.12.6's shadow matrix and depth texture are inputs to 5.12.8's march. Carry
   the depth texture whenever the air is on.
6. Kill or reconcile `scene.fog` before adding the air pass. Two distance treatments will fight, and the ruling is
   no fog.
7. Fix the measurement definitions before writing the oracle: near-black level (use C5's 24), the 5 m disc
   projection, and the "midpoint" for the 10 to 1 ratio. Ask the verifier to pin them at the opening.
8. Run the frame rows only on his PC; SwiftShader in the cloud reports about 640 ms a frame and says nothing about
   16.7 ms. Log draw calls and triangles here, and leave the frame rows to the bench on his machine.
9. Recheck C5's O1 and O6 after 5.12.6 and 5.12.7, since the shadow map, presets and dynamic resolution change the
   day picture C5 made.

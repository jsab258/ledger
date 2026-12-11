status: continue

Job J05, slice 1 (Flash lane). Built C5's look: the pinned exposure and the eye's adaptation, one colour grade and tone map, period lettering faces from the game's own folder, and the procedural cloud deck removed.

What I did
- Added src/render/look.js: LEDGER.look() (state, indoor, adaptation, pin, sunElevationDeg, grade, toneMap.agx 0.25, rendererToneMapping "none"), the pin interpolated from data/light-weather.json elevation_keys in log space, sun elevation from the game clock (NOAA equations, Hull), the state by elevation (day/dusk/night), and the eye eased on the step clock (1.5 s tau, outdoors 0.6 to 1.0, indoors 0.6 to 2.0).
- src/render/effects.js: renderer tone mapping off; the composer now runs RenderPass, bloom, then one grade pass that applies white balance, pin x eye x scene gain, a 0.75 ACES / 0.25 AgX tone map, sRGB encode, lift/gamma/gain, the data tone curve, contrast, saturation, vignette and grain. Sky shader reduced to a flat overcast gradient (no cloud deck). The shop's room lamp share is 0.30 and the indoor fill 0.9, with the indoor eye target 1.2 doing the lift, so Mickey's office no longer starts brighter than the street (the J04 recipe's third mistake).
- src/render/faces.js + data/letters-and-print.json world_faces + build.mjs: five OFL period faces (Oswald, Alfa Slab One, Marcellus SC, Fraunces, Courier Prime) loaded as FontFace from fonts/ in the game folder, with their OFL texts copied beside them; every Georgia/Fredoka/Yellowtail/Playfair fallback on a texture canvas replaced by a listed face.
- src/render/core.js: the nine ellipses drawn into every asphalt tile and the twenty-six dark runs drawn into every brick tile are gone (they repeat as footprints and stripes every few metres, 5.12.5's tiled-patch fault in the J04 recipe).
- data/light-weather.json: a "look" block (builder's first values) holding scene gain, adaptation numbers, AgX share, room light share, grain.
- src/main.js: lookStep on the fixed logic step; boot loads the world faces.

Checks run
On the final build (861f206651b3, node build.mjs --out /tmp/dist1), both seeds:
- O1 adaptation never brightens the day street: PASS (adaptation 1.0, indoor false, worst lift well under the 0.008 tolerance).
- O2 pin and grade from data: PASS (state day, pin 4.0 at both reads, six grade fields exact, AgX 0.25, renderer tone mapping none).
- O3 street to shop settles: PASS (flip at once, residual 4.78% of the step at 4.5 s, office picture means at 4.5 and 10 s differ by 0.0004; indoor mean 0.353).
- O4 no black frame: PASS (153 pictures a seed; worst near-black 0.105 and 0.087 against 0.9).
- O5 period lettering: PASS (five faces used, all loaded, five font files from the game folder; five photographs owed).
- O6: the twelve machine screens PASS (near-black 0 to 0.031 against 0.9, luma spread 34 to 52); the oracle's only miss is "judge owed", the verifier's record.
- O7 nothing unruled: PASS (186 files, no cloud deck or other named part).
- O8: the machine half PASSES (40 frames with cues, every simulation neither flat nor near black, 20 a seed); the judged half is owed to the verifier.
The judged halves of O6 and O8 fail as "judge owed" by design until the verifier writes the records.

What is next
- Read lane/CRITIQUE.md when it comes and fix what it names, worst first, without breaking O1 to O5, O7 and O8's machine half.
- The frames now read: street cool blue-grey (mean about 0.31 to 0.39), Mickey's front dark (about 0.30), the office warm and about level with the street (0.35), the yard dim. If the critique finds the grey day too flat or too dark, the levers are scene_gain_day and the tone curve in data/light-weather.json, not code.
- Grime and the material macro rows (5.12.5) are still not built: that is the largest remaining picture gap from the J04 recipe and the likely first critique point.
- The five world faces still owe their dated photographs (listed as owed art): a named photograph per row can replace photo_owed when one is found in the library.

Files that matter
- src/render/look.js (new): the look's whole state and numbers.
- src/render/effects.js: the grade pass and the sky.
- src/render/faces.js, data/letters-and-print.json, build.mjs: the face list and its shipping.
- data/light-weather.json "look": every new number, marked builder's first value.
- lane/frames/: the sixteen frames (o6-1990-01..06, o6-20261207-01..06, street-to-shop-1990-02/03, street-to-shop-20261207-02/03), JPEG about 1600 px.

Checks and their results
- Each oracle above was run on its own with node test/oracles/C5/<oracle>.mjs /tmp/dist1 (O6 and O8 in the same run; their judged halves owed).
- Build: node build.mjs --out /tmp/dist1, build 861f206651b3.
- The sixteen lane frames are convertible again from build/artifacts/keyframes/C5/C5-<seed>/ (O6) and build/artifacts/ax11/C5/<seed>-02-normal.png, <seed>-03-normal.png (O8) with Pillow, about 1600 px wide, under 500 KB.

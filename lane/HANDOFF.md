status: continue

Job J05, slice 1 (Flash lane). Built C5's look: the pinned exposure and the eye's adaptation, one colour grade and tone map, period lettering faces from the game's own folder, and the procedural cloud deck removed.

What I did
- Added src/render/look.js: LEDGER.look() (state, indoor, adaptation, pin, sunElevationDeg, grade, toneMap.agx 0.25, rendererToneMapping "none"), the pin interpolated from data/light-weather.json elevation_keys in log space, sun elevation from the game clock (NOAA equations, Hull), the state by elevation (day/dusk/night), and the eye eased on the step clock (1.5 s tau, outdoors 0.6 to 1.0, indoors 0.6 to 2.0).
- src/render/effects.js: renderer tone mapping off; the composer now runs RenderPass, bloom, then one grade pass that applies white balance, pin x eye x scene gain, a 0.75 ACES / 0.25 AgX tone map, sRGB encode, lift/gamma/gain, the data tone curve, contrast, saturation, vignette and grain. Sky shader reduced to a flat overcast gradient (no cloud deck). Room light and indoor hemi lowered, indoor eye target 1.2.
- src/render/faces.js + data/letters-and-print.json world_faces + build.mjs: five OFL period faces (Oswald, Alfa Slab One, Marcellus SC, Fraunces, Courier Prime) loaded as FontFace from fonts/ in the game folder, with their OFL texts copied beside them; every Georgia/Fredoka/Yellowtail/Playfair fallback on a texture canvas replaced by a listed face.
- data/light-weather.json: a "look" block (builder's first values) holding scene gain, adaptation numbers, AgX share, room light share, grain.
- src/main.js: lookStep on the fixed logic step; boot loads the world faces.

Checks run
- O2 pin and grade from data: PASS, both seeds (state day, pin 4.0, six grade fields exact, AgX 0.25, tone mapping none).
- O1 adaptation never brightens the day street: PASS, both seeds (worst lift 0.0012, adaptation 1.0, indoor false).
- O3 street to shop settles: PASS, both seeds (flip at once, residual 4.78% of the step, picture means differ by 0.0004).
- O5 period lettering: PASS, both seeds (five faces used, all loaded, five font files from the game folder, photographs owed).
- O7 nothing unruled: PASS (186 files, no cloud deck).
- O6: the machine screens PASS on all twelve keyframes (both seeds; near-black 0 to 0.032 against 0.9, luma spread 35.7 to 52.2); the oracle reports only "judge owed", which is the verifier's record at check time.
- O8: the machine half keeps 40 frames with cues; the judged half is owed to the verifier. Frames for seed 1990 are written; seed 20261207 was still rendering at hand-off (see next).
- O4 (no black frame): not re-run after the look change; the O1 and O6 near-black readings (0 to 0.032) leave a wide margin.

What is next
- Finish O8 if its second seed had not landed: rerun `node test/oracles/C5/o8-cues-colour-blind.mjs /tmp/dist1`, then rebuild the lane frames (the script is described below). The four street-to-shop frames come from build/artifacts/ax11/C5/<seed>-02-normal.png and <seed>-03-normal.png.
- Read lane/CRITIQUE.md when it comes and fix what it names, worst first, without breaking O1/O2/O3/O5/O7.
- Run O4 on the built look and record its numbers.
- Judge the frames against the Hook sheet: the office reads warm and, before the room light cut, brighter than the street. If the eye's indoor lift is not visible enough, raise indoor_target and lower the room light further together.

Files that matter
- src/render/look.js (new): the look's whole state and numbers.
- src/render/effects.js: the grade pass and the sky.
- src/render/faces.js, data/letters-and-print.json, build.mjs: the face list and its shipping.
- data/light-weather.json "look": every new number, marked builder's first value.
- lane/frames/: the sixteen frames (o6-1990-01..06, o6-20261207-01..06, street-to-shop-1990-02/03, street-to-shop-20261207-02/03), JPEG about 1600 px.

Checks and their results
- node test/oracles/C5/o1..o3, o5, o7 on /tmp/dist1: all pass, both seeds.
- Build: node build.mjs --out /tmp/dist1, build 3ee54df70279.

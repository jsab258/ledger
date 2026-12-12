status: continue

# L04b slice 1: building fronts and lettering

What I did
- Added src/render/fronts.js, one generator per building called once from maptown.js's building pass (one import and one call there, nothing else changed in that file). It adds: window cases whose jambs stand 0.1 m proud so each sash sits in a real reveal, glazing bars in geometry, net curtains, roller blinds, boarded and whitewashed panes; door cases with stone steps, fanlight bars, brass letter plates and knobs, and the map's own house numbers; gutter brackets and joints, bracketed downpipes and shoes, a soil pipe and hopper at the back, a second brick chimney stack with stone cap and pots on wide fronts, stone caps on the existing stacks, ridge tiles and a few aerials; shopfront cornices, dentils, pilaster capitals and plinths, stall-riser battens, a roller shutter box with a part-lowered shutter on some, a striped sun blind on one, lettering on the shop glass, a projecting sign (Mickey's first: CABS), a TO LET board on the empty unit, fly-posters, door cards and small tradesman plates; quoins only at an exposed front corner; tie plates and meter boxes by seed.
- Added src/render/labels.js: the label atlas C5 left out. One 2,048 by 4,096 canvas with 4 px bleed, drawn on its own for shop fascias, hanging signs, glass lettering, door numbers 1 to 14 as data/map.json numbers the street, street name plates (drawn and held for the merge; their posts are still maptown's), fly-posters (Harbour Market, Pier Head Ferry, Town Silver Band), notices (Closed, Cabs, Deliveries), all in the five period faces of faces.js, distressed Saltline's way on the alpha (chips, scratches, speckle, smudges, grime streaks). Every labelled mesh shares one material.
- Added data/look.json rows look.front_* and look.label_* (38 rows) for the measures, shares and distress amounts.

What is next
- A Claude reviewer sets lane/frames beside Saltline; act on that critique in slice 2.
- Part 3 (L04c) owns kerbs, ground and street furniture; part m (L04m) will merge the three. No other part's files were touched.

Files that matter
- src/render/fronts.js, src/render/labels.js (new); src/render/maptown.js (one import line and one dressFront call in building()); data/look.json (rows appended); lane/frames/o6-1990-01.jpg, o6-1990-02.jpg, o6-1990-03.jpg and lane/frames/street-to-shop-1990-03.jpg (the O6 stands and Mickey's door at 1600 px JPEG).

Checks run
- node build.mjs --out ... --ready-start /home/claude/ready-start: builds, 8,015 KB bundle, no page error in the built page (checked with a Playwright load and by O6).
- node test/oracles/C5/run.mjs DIST --only O6: machine screens pass on both seeds; the oracle reports pass false with the one miss "judge owed: no verdicts record", as the build before this slice did; frames written to build/artifacts/keyframes/C5 and copied to lane/frames.
- C5 O5 (period lettering) passes on both seeds, its only notes being photographs owed for two faces as before; C5 O7 (nothing on 5.12.9's list in the look code) passes, 192 files read.
- Visual check by eye on the O6 frames and close views: casings, blinds, numbers, hanging signs, glass lettering, TO LET, shutter box, chimney pots, ridge, aerial all read; an early build had one page error (a texture maker returned a canvas where a texture was needed, which broke the shader and froze frames) and was fixed before the frames.
- C5 O1 to O4 and O8 were started after the above and did not finish before the slice ended; no result, so they are owed on the next slice.
- A1 frame budget was NOT run in this slice; the fronts add about 10 to 12 merged meshes and one material per building, roughly 1,500 to 2,000 vertices a front.

Saltline, by module and function
- /home/claude/saltline/saltline.html was not present in this environment, so the scene note served as Saltline, read whole.
- Took: the builder with per-material buckets and one merge per material (note 2.1) into dressFront's G buckets and put(); the 12 mm bevel rule (2.1) is left to maptown's own bevel; the label method of note 3 (quads 3 mm proud, distress on the canvas alpha with chips, scratches, speckle and smudges, one 2,048 px atlas with 4 px bleed) into labels.js's Atlas, distress() and streaks(); the terrace relief and rainwater recipe of note 7.2 (reveals, sills, downpipe brackets every 1.2 m, stack and pots, ground splash) into the window, door and rainwater sections; the shopfront fascia, roller shutter and sun blind of note 7.3 into the shopfront section. Its picture, palette and hour are not taken.

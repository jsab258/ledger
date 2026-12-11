# J07: bolder looks

Why: Jafar finds even Fable's look far from Saltline, a Fable one-shot that made a wet port look good. Three workers each push the current game's look in one bold direction, on a throwaway copy, so he can see the range against Saltline. This is exploration: nothing here goes into the build unless he picks it.

Your direction is named in your job title:
- Saltline's method pushed all the way: every technique in production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md applied at full strength, by day as the game is.
- Painted textures and a held-back palette: surfaces that read as painted (shader noise and brush-like detail, softened edges), and a limited palette of slate greys, wet blacks, brick, and the odd warm window, everything else pulled toward it.
- A lower-resolution render with ordered dither and strong shapes: draw at about 540 lines, scale up sharp, an ordered (Bayer) dither in the grade, and stronger silhouettes and edges.

Your copy is origin/stage-1-build (C5, the grade and the light, is green there: Fable's look). Read build/CODEBASE-MAP.md, src/render/ and data/look.json or the look data it uses, C5's block in production/lane/build-plan/STAGE-1-PROMPT.md heading 5, and production/lane/blueprint/BLUEPRINT-05-looks-sound.md. Stay inside canon: a grey October day in a 1990 British port town, nothing modern; the direction may change how it is drawn, not what is there.

Then make the same sixteen frames as C5's tests: run node test/oracles/C5/run.mjs DIST --only O6,O8 (O6 leaves keyframes in build/artifacts/keyframes/C5; O8 its street-to-shop frames), and save them as JPEG, about 1600 px wide, under 500 KB each, into lane/frames/, named o6-1990-01.jpg to o6-1990-06.jpg, o6-20261207-01.jpg to o6-20261207-06.jpg, street-to-shop-1990-02.jpg, street-to-shop-1990-03.jpg, street-to-shop-20261207-02.jpg, street-to-shop-20261207-03.jpg (Pillow converts them; pip install --user pillow if missing). Write lane/NOTES.md: what you changed and where, its cost in frame time if you can measure it, which of C5's tests still pass, and what a real step would need to adopt it.

Done: the direction built, the sixteen frames saved, lane/NOTES.md written.

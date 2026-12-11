# L03: Mickey's corner built the Saltline way, detail made in code

Why: Saltline, the Fable one-shot Jafar holds up as the bar, loads no model, texture or sound files at all: every mesh, texture and sound is generated in the browser by code (instanced meshes, textures baked on the GPU at load, a planar reflection on the wet ground, a post chain). LEDGER's buildings are plain boxes made in code. This job rebuilds Mickey's corner the Saltline way, learning from Saltline's own code.

Your copy is origin/flash-lane/J05 (build C, the look Jafar picked).

Study Saltline's source itself: /home/claude/saltline/saltline.html, if the session has saved it (about 6,200 lines; the bundled three.js library is stock code, the game's own modules, render, mats, level, backdrop, ground, fx and props, are what to read), and the line-by-line note on it, production/lane/blueprint/look/SALTLINE-CODE-NOTE-2026-12-01.md, with SALTLINE-LOOK-NOTE-2026-12-01.md. Learn the techniques and write LEDGER's own code: never paste Saltline's code into the game.

Then, in LEDGER's renderer (build/CODEBASE-MAP.md says how the map town builds its fronts), as generators with parameters and a seed, never one-off meshes:
1. Terrace fronts of a 1990 British port town's late-Victorian two-storey terraces, with the detail Saltline gives its containers and cranes: window openings with real depth, sills and lintels, sash frames with glazing bars, door cases, gutters and downpipes, chimney stacks with pots, ridge and eaves; repeated with instancing and varied by seed.
2. Materials baked at load the way Saltline bakes its paint, rust and rain: brick with mortar and variation, render, grime at the foot of walls and under sills, wet and dry patches.
3. The shop front at Mickey's (fascia, pilasters, stall riser, recessed door, display glazing) and street pieces: kerbs with depth, drain covers, bollards, a period lamp post, a bin, a red telephone box.
Keep C5's tests passing and stay inside canon: a 1990 British port town in October, nothing modern.

Each round, end with frames as JPEG, about 1600 px wide, under 500 KB, into lane/frames/: corner-01.jpg (Quay Street from the quay, as C5's O6 view 02), corner-02.jpg (Mickey's front, as O6 view 03), corner-03.jpg (the yard, as O6 view 04), taken with C5's oracle runner (node test/oracles/C5/run.mjs DIST --only O6). A Claude reviewer looks at them beside Saltline after each round and names what is wrong: act on it, worst first. In your hand-off, list what you took from Saltline's code and where it went.

Done: after your sixth round, or earlier if the latest critique says the corner stands comfortably beside Saltline.

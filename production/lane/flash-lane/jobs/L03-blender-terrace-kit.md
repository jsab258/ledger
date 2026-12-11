# L03: a terrace kit made in Blender, for Mickey's corner

Why: the best 3D work people have built with AI models this autumn (GPT-6 Astra's showcases among them) shares one method: real references, then assets modelled by script in Blender with no screen, then assembly in the game engine, then a critic comparing renders with references, round after round. LEDGER's buildings are plain boxes made in code; Saltline, the look Jafar wants to reach, is full of shape detail. This job makes the detail as real models.

Your copy is origin/flash-lane/J05 (build C, the look Jafar picked). You may install Blender's Python module (pip install --user bpy; it needs a matching Python, so if it will not install, try a Blender release from the Python package index under another name, and if nothing works, build the same kit as three.js geometry in code and say so).

Make, by Python scripts under lane/kit/ that a later session can rerun (generators with parameters, never one-off meshes):
1. A terrace front generator for a 1990 British port town's late-Victorian two-storey terraces: width, storeys, condition and a seed as inputs; brick courses with mortar, window openings with real depth, stone or concrete sills and lintels, sash frames with glazing bars, door cases and fanlights, gutters, downpipes with brackets, chimney stacks with pots, ridge and eaves detail.
2. A shop front generator: fascia board with a sign panel, pilasters, stall riser, recessed door, display glazing.
3. Street pieces: kerb with depth, drain cover, bollard, cast-iron lamp post of the period, litter bin, a red telephone box.
Export each as GLB under lane/kit/out/ (small: under 1 MB each, simple materials the game's renderer can take, textures only if small). Render each piece with Blender headless to a JPEG under lane/frames/ (about 1600 px wide, under 500 KB): kit-terrace.jpg, kit-shopfront.jpg, kit-street.jpg.

Then place them at Mickey's corner in the game (replace the box fronts there; keep C5's tests passing) and save the corner frames as JPEG into lane/frames/: corner-01.jpg (Quay Street from the quay, as C5's O6 view 02), corner-02.jpg (Mickey's front, as O6 view 03), corner-03.jpg (the yard, as O6 view 04). A Claude reviewer looks at your frames beside Saltline after each round and names what is wrong: act on it, worst first.

Stay inside canon: a 1990 British port town in October, nothing modern. Read first: production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md, the look recipe (git show origin/flash-lane/J04:lane/LOOK-RECIPE-DRAFT.md), and build/CODEBASE-MAP.md for how the map town builds its fronts.

Done: after your sixth round, or earlier if the latest critique says the corner stands comfortably beside Saltline.

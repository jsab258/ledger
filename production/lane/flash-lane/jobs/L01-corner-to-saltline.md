# L01: Mickey's corner to Saltline's standard, by day

Why: Jafar picked build C (Flash with Claude's critiques) as the best of four C5 looks, and called all four "absolute shit" next to Saltline, a Fable one-shot browser game of a wet container port. He is right. The four differ in colour and fog, but share plain box buildings and flat brick: Saltline wins on detail in its shapes, deep shadow, strong light and materials. Saltline is a browser game too, so this standard is reachable here. You get many rounds; after each, a Claude reviewer looks at your frames beside Saltline and names what is wrong.

Your copy is origin/flash-lane/J05 (build C). Keep C5's tests passing (test/oracles/C5/, read-only) and stay inside canon: a grey October day in a 1990 British port town, nothing modern. Canon fixes what is there and the weather; how well it is drawn is yours.

Read first: on your first round, lane/BASE-HANDOFF.md and lane/CRITIQUE.md in your copy (build C's last hand-off and critique; later rounds have your own lane/HANDOFF.md and a new critique); production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md (how Saltline does it); the look recipe and study (git show origin/flash-lane/J04:lane/LOOK-RECIPE-DRAFT.md, LOOK-STUDY.md); and the bold direction that pushed Saltline's method (git show origin/flash-lane/J07a:lane/NOTES.md and its src/ changes) for techniques you may take.

Work worst first, in this order of payoff, a little of each every round rather than one thing perfectly:
1. Shape detail on Mickey's corner and the terrace either side: window reveals with depth, sills, frames and glazing bars, door cases, gutters and downpipes, chimney pots, roof edges and ridge tiles, shop-front fascias, stall risers and doors, kerbs with depth, drain covers, bollards, a phone box, bins, litter, a parked car, posters and signs in period lettering. Repeat good pieces with variation rather than one-offs.
2. Materials: brick with mortar and variation at every distance, stone and render, wet and dry patches, grime under sills and at the foot of walls, moss, rust on metal, glass that reflects.
3. Light and shadow: contact shadows and ambient occlusion where things meet, light from shop windows onto the pavement, a sky with form, depth in the air without a fog wall.

Each round, end with frames: build DIST, run node test/oracles/C5/run.mjs DIST --only O6,O8 and save as JPEG, about 1600 px wide, under 500 KB, into lane/frames/ (replacing the last set): o6-1990-01.jpg to o6-1990-05.jpg and street-to-shop-1990-03.jpg (Pillow converts them). In your hand-off, list what you changed for which critique point, and C5's test results.

Done: after your eighth round, or earlier if the latest critique says the frames stand comfortably beside Saltline.

Saltline's own source is at /home/claude/saltline/saltline.html if the session has saved it (about 6,200 lines; read the game's modules, not the bundled three.js): study how it builds its detail, materials, light and wet ground, and write LEDGER's own code from what you learn. Never paste Saltline's code into the game.

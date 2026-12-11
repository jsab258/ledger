# L02: the same corner at dusk, wet, lamps coming on

Why: Saltline's pull comes partly from its hour: low light, dark shapes against a bright sky, wet ground catching every light. LEDGER's town has its hours and weather too (dusk falls early in October; steps C6, wet streets, and C7, night and air, are planned). Show Mickey's corner at that hour to the Saltline standard. After each round a Claude reviewer looks at your frames beside Saltline and names what is wrong.

Your copy is origin/flash-lane/J05 (build C, the look Jafar picked). Stay inside canon: a 1990 British port town in October, nothing modern. You may take the lamp-light fix and the night check from the C7 rehearsal (git show origin/flash-lane/J12a:lane/REHEARSAL.md and its changes in src/render/grime.js and src/render/core.js, and lane/checks/c7_night_quick.mjs) and techniques from J07a (git show origin/flash-lane/J07a:lane/NOTES.md).

Read first: production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md; the look recipe (git show origin/flash-lane/J04:lane/LOOK-RECIPE-DRAFT.md); the C7 block in production/lane/build-plan/STAGE-1-PROMPT.md heading 5.

Set the game clock to about 16:50 on an October day with the ground wet after rain (a short spell of drizzle is fine): the sky still light in the west, the street going dark, street lamps and shop windows on. Work worst first, a little of each every round: wet ground that mirrors lamps and windows; light pooling from lamps and windows; silhouettes against the sky; shape detail on the corner (window reveals, sills, gutters, downpipes, chimney pots, kerbs, street furniture, signs); grime and wetness on walls.

Each round, end with frames at that hour from the same places as C5's O6 views: write a small capture script under lane/checks/ (the C7 rehearsal's check shows how to set the clock and take pictures through the harness), and save six JPEGs, about 1600 px wide, under 500 KB, into lane/frames/ (replacing the last set): dusk-01.jpg (the ferry landing from the quay road), dusk-02.jpg (Quay Street from the quay), dusk-03.jpg (Mickey's front), dusk-04.jpg (the yard), dusk-05.jpg (the office from the counter) and dusk-06.jpg (the game's own camera). Keep C5's tests passing at their own hour. In your hand-off, list what you changed for which critique point.

Done: after your eighth round, or earlier if the latest critique says the frames stand comfortably beside Saltline.

Saltline's own source is at /home/claude/saltline/saltline.html if the session has saved it (about 6,200 lines; read the game's modules, not the bundled three.js): study how it builds its detail, materials, light and wet ground, and write LEDGER's own code from what you learn. Never paste Saltline's code into the game.

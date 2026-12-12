status: continue

Job L02, slice 4 of up to 8. The wet-ground and lamp-light round, working the Claude reviewer's order worst first (slice 3 did no work: its run stopped at once, so this round starts from slice 2's frames and the newest critique).

What I did, by critique point
1-3 (wet ground, its worst point): the ground shader no longer lays broad puddle blobs over the road. There is a thin film everywhere and sparse, crisp standing water; the reflection is splayed into long vertical streaks (seven taps), cooled and lifted towards the sky's blue, and blended at a lower strength, so brick reflected in the road is a dark shape under a pale sky instead of rust-coloured mottling. The orange-brown decal is gone from the deck because the planks are now grey-brown wet boards with gaps and darker water along the joints, not a warm brown tile. A cool sheen lightens the road into the distance.
2 (lamps light nothing): every drawn lamp post now lays a warm additive pool on the pavement under its head, sized with the halo (15 by 10 m), faded with lightState; every shop except the empty one throws a soft warm spill from its window across the pavement while its window is open. The frames now show warm light lying on the ground and the lamp's own streak on the wet road.
2 (the upper windows in dusk-03): a third of the front sashes are lit rooms behind the glass, chosen once from the building id so they never flicker; warm by dusk and dim cool glass by day.
5 (flat sky): the sky shader has two noise layers drawing low cloud bands and one pale tear in the cloud, held under the white point; silhouettes of roofs and chimneys now read against it.
6 (deck): the plank texture was redrawn as individual boards with joints, grain and standing water (it also serves the yard and any boards).

What is next (worst first)
- Dusk-01 and dusk-04 are still mostly empty and near black (near-black share 0.46 and 0.48): the pier needs the detailed bollards, rails, crates and wet deck the critique asks for, and the yard its bins, crates and a vehicle.
- Kerbs and gutters: the kerb is still a thin line; no gullies, drain grates or manholes; the taxi box still floats.
- Sills and fascia shadows: no shadow map, so sills and eaves have no dark underside; painted or a low sun map is still needed.
- Brick and roof relief: the tile repeats and has no raised courses, and the chimneys are identical stubs.
- Shopfront detail: stall risers, grilles, handles, gilt lettering, glass reflections are still missing.
- The Act I line "There is not enough in the book for wages" still fires over the game view; the capture hides #subs, the fault itself stands.

Files that matter
- src/render/core.js: GROUND_APPLY rewritten (film, crisp puddles, cool streaked reflection, lamp term, sky sheen); plainTex planks redrawn.
- src/render/maptown.js: litSashTex and M.sashLit; win() picks lit sashes; spillTex and M.spill per shop; lamp pool geometry and material; mapTown.poolMat, spillMat, sashLit.
- src/render/effects.js: sky shader cloud bands and tear; per-frame pool, spill and lit-sash colour.
- lane/frames/dusk-01..06.jpg: this round's six frames.

Checks run and their results
- Build: node build.mjs --out <scratch>/dist --ready-start /home/claude/ready-start, build a2067127248d (the fonts and world faces are still owed; 404s as before, frames drawn without them).
- Capture: lane/checks/dusk_capture.mjs, clock 4.50pm Tue 30 Oct, look dusk, sun -3.14 degrees, drizzle, wet 1. Six frames 1600 by 900, 159 to 196 KB. Near-black share 0.07 to 0.48, mean display luminance 0.10 to 0.20.
- The C5 suite was not run: playwright is not in this copy. The ground shader and texture are shared with the prototype town, so the day-hour screens must be re-run by the next slice or the reviewer before this round is trusted there.

Note
- The lamp pools and window spills are presentation only: geometry and additive quads drawn by maptown, their strength read from the existing lightState and shop-window hours. They add no simulation and no new data.

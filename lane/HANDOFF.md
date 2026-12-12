status: continue

Job L03, slice 6 (the last allowed). The done line is not met: the corner does not yet stand beside Saltline, so this is a continue at the slice cap, for the lane to decide. The ready-made start is still missing on this machine, so the page is the scratch build and every frame carries its red FAULTS banner. No frame is the real game; none is fit to pass, only to judge the look.

What I did
- Ran C5's O6 on the current code. Its machine screens pass except keyframes 1 and 3, which catch the black title screen (nearBlack 0.945, the same frame both seeds); 2, 4, 5, 6 draw.
- Retook the three corner views at A4a's stands with a small capture loop that keeps trying until the frame is not the title screen, because O6's own capture took the title at two stands. Frames are 1600 x 900 JPEGs under lane/frames/.
- Worked the yard's diagram fault (critique 9) in code: its painted bay lines were pale (#575346); they are now dark worn paint (#3b3931), and more of each stroke is rubbed away (a stroke survives about 38 per cent of the time, not 56). Yard copings were pale stone; they are now soot brick, weathered dark against the wall. Corner-03 reads as a yard, not a plan.
- Tried a lighting retune (sun 4.6 to 5.4, hemisphere 1.45 to 1.02). Reverted: corner-01's luma spread moved only 52.64 to 53.09, no visible gain, and it risked the low-sun promise.

What is next, worst first
- Light and cast shadow remains the largest gap: walls and lamps throw no readable shadow across the pavement, and the man has no contact shadow in the game camera. The sun's azimuth is about 51 degrees west of south at 09:00 with 16 degrees elevation, so shadows run up the street rather than across it. One reviewed swing toward the east or west axis is worth a try, checked against the 13 to 23 degree promise and O1.
- Ground: wet road patches are blotches, with no mirror puddles, no lamp or window reflections, and no gutter line or drain in view.
- Sea and port air: sea is a flat pale plane, no swell, foam, masts or crane silhouettes in the haze.
- Roofs: slate courses do not read at street distance; gutters and downpipes exist on the fronts but are thin dark lines in the frame.
- Brick now warm red on the gables and yard walls; the fronts remain dark under the fascias, where the paint and the display carry the eye.

Files that matter
- src/render/maptown.js: the yard fix, furnishing bay paint at line about 874 and yard copings at 1130 and 1155.
- lane/frames/corner-01.jpg, corner-02.jpg, corner-03.jpg: the three views from build 47c4294f30d9.
- src/render/frontkit.js, src/render/matkit.js: the fronts and baked materials from earlier slices, unchanged here.

Checks run and their results
- Build: node build.mjs --out /tmp/distL03 --scratch-no-town, build 47c4294f30d9. The real build is impossible without the ready-made start.
- O6 on build 47c4294f30d9: pass false; misses are keyframes 1 and 3 near black on both seeds (0.945, the title screen) and keyframe 6 near black on seed 1990 this run (the same title frame, which the previous run missed on that seed), plus "judge owed". Which captures catch the title varies run to run. The drawn frames measure: kf2 0.0146 near black with 52.67 spread, kf4 0.033 with 24.32, kf5 0.0343 with 47.84, kf6 0.0176 with 39.02 on seed 20261207. The other oracles were not run: the change is presentation only and the page is not the game.
- Corner capture: luma spread 52.66, 49.12, 24.34 for the three views.
- Note for the lane: O6's capture accepts the title screen as a valid frame when the fade is up (its blank retry only rejects 98 per cent near black or a flat picture). It costs two frames a set. A wait for control, or for a read that is not the title, before capture would fix it.

What I took from Saltline's code, whole job, and where it went
- 2.2, one directional shadow map with cast and catch on every static piece: shadowScene() in effects.js, called from main.js after buildMapTown (slice 5).
- 2.6, materials baked in code: matkit.js bakes brick, render, stone, slate, flags, setts, asphalt and paint, each with colour, height to normal and roughness; glass and signs likewise.
- 2.7, contact and rain darkening: the facade() shader patch adds world-space macro variation, streaks, damp and soot rising from the pavement, and wet gloss.
- 2.1, low key against a cool fill: effects.js sets the sun and hemisphere by hour with the sun at 13 to 23 degrees.
- 3 and 4, geometry in code with repeated parts: frontkit.js builds each terrace front once and maptown.js merges it by material; real openings cut from wall pieces give 20 cm reveals (no CSG).
- 4.5, street furniture in code: lampPost, phoneBox, pillarBox, streetBin, drain and kerbRun in frontkit.js.
- Not taken: PCSS shadows, the planar sea, the post chain, volumetrics. Our textures bake on canvas at load rather than on the GPU; the method (procedural, seeded, tileable) is the same, the implementation is ours.

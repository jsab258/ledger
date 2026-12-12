status: continue

# L04m slice 1: the three parts put together

What I did
- Started from L04b, merged origin/flash-lane/L04a and then origin/flash-lane/L04c, keeping every part's work. The only code clashes were maptown.js's import block and data/look.json's rows; both sides are kept. All three parts are called: bakeSurface and bakeSize (materials), buildStreet (furniture), dressFront (fronts). data/look.json holds all 151 rows with no duplicate id and no row lost from any branch. lane/ stays L04b's; the other parts' lane files are left out.
- Built with node build.mjs --out ... --ready-start /home/claude/ready-start: clean, 8,130 KB, build b208b0a5a94d, no page error in the built page.
- Took the four frames at C5's own stands with lane/checks/frames.mjs, which hides the save notice and the subtitle and hint layer in the page before each screenshot (nothing in the game's code changed). The three O6 stands plus a close view of Mickey's front from the road, seed 1990, JPEG 1600 px, 186 to 215 KB each.

What is next
- A fresh reviewer sets lane/frames beside Saltline and names what is wrong, worst first. Slice 2 acts on that critique. The old lane/CRITIQUE.md is L04b's alone and its worst points (light, ground, glass) are still the merged scene's; they are named below.

What the three parts left unfinished (read from their hand-offs)
- L04a: the lime render and pebbledash bakes are ready but no front calls them; road markings stay with L04c; no oracle writes a street-to-shop pair.
- L04b: house doors carry no fanlight because their wall is solid in the town kit; the shop glass reflection and the room behind it belong to the interior kit; light, ground, fog and furniture were outside that part and are now merged in.
- L04c: the landing's far corners are still the barest, the net reads darker than real netting at distance, the lantern glass has had no night check, and the wet surface, light, brick, roofs, glass and sky points are the other parts' or lighting's.

What is still missing against Saltline, and what I would do
- One strong key light and its cast shadows: the merged frame is still flat grey. Saltline's mass comes from a low sun, rim light and long shadows. Next: a low cold key under the cloud with a shadow map over the street, plus occlusion at wall feet and in reveals.
- Wet ground: puddles and stains are flat dark patches with no sky or shop glow in them. Next: a wet asphalt response with roughness breaks, and puddle faces that reflect the sky and the lit signs.
- Layered fog: it is one grey wall at a fixed distance. Next: two or three distance planes (far chimneys, lamp row, hull or crane silhouettes), lamp halos, and light seen through rain.
- Shop glass and the room behind it: the reflection is a smeared light wash and the interior is bare white. Next: a sharper street reflection and a furnished room with a strip light, desk, counter and notices.
- Surface and colour wear on the new clutter: some flags read as a pale checkerboard and some papers and crates are brighter and cleaner than the street. Next: calm the flag tone spread and mute and wet the paper, crates and bin colours. The old critique named the pale pavement tiles; they are still there.
- Port identity in the skyline: no cranes, hulls, gulls or distant lights. Next: the scene note's cheap merged silhouettes and distance dimming, if the light pass leaves time.

Files that matter
- src/render/baker.js, src/render/street.js, src/render/fronts.js, src/render/labels.js, src/render/maptown.js; data/look.json; lane/checks/frames.mjs; lane/frames/ (four pictures).

Checks run and results
- Build: clean, 8,130 KB, build b208b0a5a94d, no page error.
- C5 O1, O2, O3, O5, O6 and O7 pass. O6's only miss is "judge owed: no verdicts record"; O5's only notes are the five dated photographs owed. O4 (no black frame) was still running when the runner's ten minute background limit stopped it, so it has no result this slice; O8 (colour-blind cues) was not run this slice for the clock.
- A1: O1, O2 (tick budget), O4, O5, O6, O7, O8, O9, O10 and O11 pass. O3 (two whole game weeks, twice a seed) was still running when the runner's ten minute background limit stopped it, so it has no result on this merge; the merge adds no simulation code, and O3 passed on L04b's branch.

Saltline, by module and function
- Nothing new this slice: I merged the three parts and wrote no new technique. The three hand-offs' lists stand: baker.js from render/mats (the three-target bake, square-root albedo, Sobel normals, the noise toolkit), street.js from scene note 7.1 to 7.6 and note 2.4 to 2.5 (clusters, barrel and pallet recipes, quay clutter), fronts.js and labels.js from note 3 and 7.2 to 7.3 (label method and distress, reveals, fascia, ironwork). The scene note's backdrop, light and hour are still not taken.

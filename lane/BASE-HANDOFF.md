status: done

Job J05, slice 4 (Flash lane, final slice). Worked the Claude reviewer's critique in its order, worst first, without breaking any C5 test.

What I did
- Fault 1, wetness: the street's ground now carries core.js's reflection and puddle pass. Asphalt, pavement flags, setts, the yard ground and the ferry deck are standard materials with their normal maps, lit with per-surface puddle amounts, so they darken, gloss and mirror the sky, lamp light and the skyline; the road shows patches of standing water. Rain drops now vary in length and strength per drop and fall denser.
- Fault 4, the office after entering: the room camera is higher and steeper again (pitch 0.57), so Tom no longer fills the lower half; the room's fill light is raised (10) and the spot cut (9), so the desk lamp and blotter no longer blow out and the counter front reads in shadow.
- Fault 10, the figure: every character's cloth is dulled 10 per cent towards its own luminance and darkened towards the hem, so the player's coat and trousers sit in the street instead of glowing.
- Faults 2, 3, 5 to 9: unchanged from slice 3 where the slice-3 handoff says they were fixed or partly fixed; the rest still stand in part (see next).

What is next
- Still standing, worst first: the brick tile's coarse repeat and missing mortar at distance (fault 2); the office's blocky furniture and flat wall dressing (fault 3); the cold blue-violet cast and fog wall (fault 5); sparse cast shadows under lamp posts (fault 6); the landing's bare stage, the yard's clean bay lines, the modern yellow rank marking and the empty street (faults 7 to 9); the caption box over rooflines (fault 10). Grime and the material macro rows (5.12.5) are still not built.
- The two judged halves (O6's verdicts, O8's cue verdicts) are owed to the verifier as in every slice.

Files that matter
- src/render/maptown.js: the new ground() (lit standard material with normal map, puddle amount per surface) and its use for asphalt, flags, setts, planks, deck.
- src/render/effects.js: rain drop length and density; room fill 10 and spot 9.
- src/render/figures.js: cloth dulling and hem darkening in buildChar's add().
- data/tune.json: code.top.player.pitch_0p62 is 0.57 (the room camera).
- lane/frames/: the sixteen frames from this build's artifacts.
- Sources read this slice: build/briefs/build.md (the builder section), STAGE-1-PROMPT headings 2 to 4 and C5's block, build/CODEBASE-MAP.md, test/oracles/C5/README.md, and the look recipe and study from origin/flash-lane/J04. No C5 code, data or tests were read from any other build.

Checks run and their results
- Build: node build.mjs --out /tmp/dist4, build 4b9f60dd7565.
- Full C5 suite on that build, both seeds (node test/oracles/C5/run.mjs):
  - O1 PASS both seeds; O2 PASS both seeds; O3 PASS both seeds; O4 PASS both seeds; O5 PASS both seeds; O7 PASS.
  - O6 machine screens PASS both seeds (six keyframes a seed; worst near-black 0.0322 against 0.9; luma spread 33.57 to 48.62); fails only as "judge owed".
  - O8 machine half PASS (40 frames, 20 a seed, with cues); fails only as "judge owed".
- The sixteen frames in lane/frames/ are converted from this build's build/artifacts/keyframes/C5/C5-<seed>/NN-kind.png and build/artifacts/ax11/C5/<seed>-02-normal.png and <seed>-03-normal.png with Pillow, 1600 wide, 126 to 181 KB each.

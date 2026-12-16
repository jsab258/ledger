# LOOK-1 checked before it goes into the build

The verifier's record (job runner, 15 Dec 2026, model claude-opus-5-5). Brief: production/lane/openings/LOOK-1-CHECK.md.

The copy: origin/look-1 at 67b8a16c4 with origin/stage-1-build at 75deea06 merged in locally (clean, the log driver set first; never pushed), sparse on src data test harness build tools content production/lane production/specs production/previews/look-F01 ue-probe/perception-golden. Built with `node build.mjs --out DIST` from the ready-made start (assembled from the prototype page's 13 art files; ready_start.py: "ready-made start matches its manifest", exit 0): build f59bebd86254. Stage-1-build's head built the same way for the comparisons: build 5f6a5d317194 (C5b's). Trusted tools from origin/stage-1-build (harness, tools/lane/build, tools/lane/checkers) in /home/claude/trusted.

## Check 1: the read-only guard

`readonly_guard.py --base a3630a1c (merge base of look-1 and stage-1-build) --head origin/look-1`, from the trusted copy:
"GUARDED production/lane/blueprint/look/LOOK-1/HANDOFF.md: outside the builder's own paths; 1 guarded change". That is the one file the brief expects outside the builder's paths (the advisor moves it). Every other change is in src/ and data/ (16 files). Pass.

## Check 6: review 9's finding against C5b (the picture not redrawn at control after New game)

The oracle: amend/test/oracles/C5b/f1-picture-at-control.mjs (to go in as test/oracles/C5b/f1-picture-at-control.mjs; run `node test/oracles/C5b/f1-picture-at-control.mjs DIST`). Each seed, three trials: launch; wait until a frame of the title has been drawn (the harness's camera() frame count for the world scene moves); Enter, one tick, Escape, single ticks until control() says movesFrank; then, after two animation frames and no more, the world must have been drawn since Enter (that frame count moved on); read again two steps later; no page error. Waiting for a title frame first takes the machine's clock out of it: the stepped clock rests 250 to 800 ms after each drawn frame, so on a fast or slow machine the fault shows or hides by chance unless the keys come inside that rest. Two earlier drafts were thrown away on the way: a camera-to-Frank distance (the harness's camera() reads the live camera object, and the play camera starts 24 m off at the landing's high view, so it judged nothing) and a sync on a ferry-shot frame (the ferry shot's last frame already shows the landing, so it hid the fault).

| Build | Seed 1990 trials | Seed 20261207 trials | At control | Two steps later |
|---|---|---|---|---|
| stage-1-build head (5f6a5d317194) | fail, fail, fail | fail, fail, fail | no world frame drawn since Enter (frame 89 to 91 before and after); the screen still shows the title's backdrop street with the save notice over it (pictures/check6-head-1990-at-control.jpg), review 9's picture exactly | drawn (passes on this machine; review 9's machine saw the fault here too) |
| LOOK-1 copy (f59bebd86254) | pass, pass, pass | pass, pass, pass | drawn at once (frame 90 to 94 before, 96 to 99 after); Frank on the landing (pictures/check6-look1-1990-at-control.jpg) | drawn |

No page error in any trial. Records: check6-head.json, check6-look.json. Red on the head, green on the copy: LOOK-1's mend (src/main.js lookAfterSteps, turnNow) holds. Pass.

## Check 7: the frame's cost

`LEDGER.benchmark(3)` at 1280 by 720, seed 1990, at the three stands through the harness's fixed view (as the hand-off read it), each weather set as the C5b and C6 oracles set it (bright: setWeather as C5b's brightSpell; rain: rain 0.6, wetness 1, puddles 1). The 8.11.1 caps: 1,000 draw calls, 1.5 million triangles, 16.7 ms a frame.

| Stand, weather | LOOK-1 calls | LOOK-1 triangles | stage-1-build head calls | head triangles |
|---|---|---|---|---|
| landing grey | 386 | 1,159,529 | 301 | 688,756 |
| Quay Street from the quay grey | 659 | 1,226,498 | 1,082 | 745,170 |
| Mickey's front grey | 652 | 1,222,560 | 1,033 | 740,722 |
| landing bright | 412 | 1,159,952 | 1,445 | 1,303,059 |
| Quay Street from the quay bright | 669 | 1,229,058 | 2,226 | 1,359,475 |
| Mickey's front bright | 666 | 1,226,070 | 2,177 | 1,355,027 |
| rain, the three stands | 386, 659, 652 | 1.16 to 1.23 million | 301, 1,082, 1,033 | 0.69 to 0.75 million |
| spell after rain (LEDGER.wet brightSpell, wetness 1, puddles 1), the three | 412, 670, 666 | 1.18 to 1.25 million | not read | |

Calls and triangles are within the caps at every stand and weather (busiest: 670 calls, 1.25 million triangles); the head was over the call cap at four of nine (2,226 at most). Frame time: not measured on his card. This machine draws in software (llvmpipe), so its figures are not 8.11.1's; read for the ratio only, LOOK-1's frame took 1.4 to 2.7 s against the head's 0.76 to 1.6 s at the same stands, 1.6 to 2.3 times as long, which points to heavier shading per pixel and is the thing to read first on the RX 6700. Records: check7-look-capture.json, check7-head-capture.json. Pass on calls and triangles; frame time owed on his card.

## Check 8: never worse than before (F01's floor)

Judged by a fresh subagent (the blind judge exited 3: no key in this environment), given only check8/STANDARD.txt, F01's six floor frames (renamed by stand and weather, no maker in the names) and the game's nine frames (check8/game-*.jpg, seed 1990, 1280 by 720, taken after the 270-step settle at the three stands: the grey day as reached, the bright spell as C5b's oracles set it, and rain at F01's rain profile). It was not told who built either. Its record: check8/VERDICTS.json.

| Comparison | F01 | LOOK-1 | Verdict |
|---|---|---|---|
| landing, grey | 7 | 5.5 | worse: deck and paving dull, give back little sky; flatter, milky |
| Quay Street from the quay, grey | 6 | 7 | at least as good: far street holds its shapes, truer brick |
| Mickey's front, grey | 7 | 6.5 | worse: flags pale and nearly dry-looking, no sheen |
| landing, bright | 7 | 5 | worse: no low sun read, no glare, faint shadows, ground barely mirrors |
| Quay Street from the quay, bright | 6 | 6.5 | at least as good |
| Mickey's front, bright | 7 | 6 | worse: ground dry and matte, weak shadows |
| landing, rain (against F01's grey) | 7 | 6 | worse: puddles there but reflections weak and blurred, milky veil |
| Quay Street from the quay, rain | 6 | 7.5 | at least as good |
| Mickey's front, rain | 7 | 7.5 | at least as good |

Five of nine worse: check 8 fails. My own look agrees with the landing in the bright spell (the frame reads overcast; F01's has the sun's glare on the water and long shadows), and a second capture with the spell lit through LEDGER.wet (brightSpell, wetness 1, puddles 1), the hand-off's own setting, shows the same faint-shadowed landing, so it is not the way the spell was set. Note against the judge: F01's grey frames are F01's rain profile, so the game's grey day (drizzle at 0.8) is judged against wetter frames, as the hand-off says; but the rain frames at the same profile still lose at the landing.

## Check 3: C6's oracles O1 to O7, twice on both seeds

Runs: runs/C6-p1 and runs/C6-p2 (`node test/oracles/C6/run.mjs DIST`, each run both seeds, C6_KEYFRAMES kept per run). The two seeds read alike to the fourth figure in every oracle, in both runs.

| Oracle | Run 1 (1990, 20261207) | Run 2 (1990, 20261207) | Reading |
|---|---|---|---|
| O1 every lit outdoor material has a wet row | fail, fail | fail, fail | 198 lit materials drawn and listed; kinds asphalt, paving, kerbstone, glass, metal, paint, default all present with rows; but 131 materials listed outdoor true are drawn outside map.json's footprint (the old far town), and 33 outdoor materials have no wet row (the people's, the old rooms' floor, ceiling and screen, the harbour) |
| O2 wet albedo | pass, pass | pass, pass | asphalt 0.104 x 0.72 = 0.0749; paving 0.25 x 0.57 = 0.1425; kerb factor 0.57 |
| O3 bright-spell shade keeps 0.8 | fail, fail | fail, fail | landing 1.323, Quay Street from the quay 0.804, Mickey's front 0.660 (0.8 wanted); the yard too little shade to count |
| O4 dry under cover | fail, fail | fail, fail | no sheltered box holds the map's bus shelter point (116.4, 34.5): the box is built at the bus stop's own point set back to the pavement (src/render/maptown.js, the bus_stop branch), not at map.json's shelters row; and under shelter_landing 11,663 floor readings over the 0.15 allowed (0.20 to 0.37 at full rain, the control ground 0.874): the floor under the roof is drier than the open ground but not dry |
| O5 nothing under the ground in a reflection | pass, pass | pass, pass | sunk probe in no frame (worst 0); laid probe 6.8% to 11.9% |
| O6 bright spell after rain, the rubric | judged fail (12 of 12 frames) | judged fail (12 of 12 frames) | machine screens pass on all 12 frames a run. Two fresh blind judges (one a run): action_matches_state fails at every stand, the pictures read as overcast and stormy with no low sun, no glare on wet ground or brick and little mirroring; frame 01 in both shows the game's camera behind Frank, not the fixed landing stand (stale picture, see C5-O6 below: the head does the same); judge 2 also fails frame 05's scene (flat untextured counter and block in the office). keyframe_rubric.py: 0 problems, 12 rubric fails a run. Records: verdicts/c6-p1.json, c6-p2.json |
| O7 coat dries indoors | no output | no output | C6's runner stops each oracle at 25 minutes and the S01 walk with pictures does not finish in that on this software renderer. Run again without the runner's cap: below |

My own look at C6's frames: the spell's sun does reach the fronts on Quay Street faintly (warm walls, soft shadows), so "no sun at all" is harsher than I would put it; but every judge in this check (here, C5b-O2's, check 8's) finds the bright spell weak, and the verdicts stand.

Check 3: fails (O1, O3, O4, O6; O7 by the hand-off's own word not built).

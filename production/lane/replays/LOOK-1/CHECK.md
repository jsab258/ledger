# LOOK-1 checked before it goes into the build

The verifier's record (job runner, 15 Dec 2026, model claude-opus-5-5). Brief: production/lane/openings/LOOK-1-CHECK.md.

The copy: origin/look-1 at 67b8a16c4 with origin/stage-1-build at 75deea06 merged in locally (clean, the log driver set first; never pushed), sparse on src data test harness build tools content production/lane production/specs production/previews/look-F01 ue-probe/perception-golden. Built with `node build.mjs --out DIST` from the ready-made start (assembled from the prototype page's 13 art files; ready_start.py: "ready-made start matches its manifest", exit 0): build f59bebd86254. Stage-1-build's head built the same way for the comparisons: build 5f6a5d317194 (C5b's). Trusted tools from origin/stage-1-build (harness, tools/lane/build, tools/lane/checkers) in /home/claude/trusted.

## Check 1 (the brief's 1): the read-only guard

`readonly_guard.py --base a3630a1c (merge base of look-1 and stage-1-build) --head origin/look-1`, from the trusted copy (its output, whole, is runs/check1-guard.txt):
"GUARDED production/lane/blueprint/look/LOOK-1/HANDOFF.md: outside the builder's own paths; 1 guarded change". That is the one file the brief expects outside the builder's paths (the advisor moves it). Every other change is in src/ and data/ (16 files). Pass.

## Check 6 (the brief's 6): review 9's finding against C5b (the picture not redrawn at control after New game)

The oracle: amend/test/oracles/C5b/f1-picture-at-control.mjs (to go in as test/oracles/C5b/f1-picture-at-control.mjs; run `node test/oracles/C5b/f1-picture-at-control.mjs DIST`). Each seed, three trials: launch; wait until a frame of the title has been drawn (the harness's camera() frame count for the world scene moves); Enter, one tick, Escape, single ticks until control() says movesFrank; then, after two animation frames and no more, the world must have been drawn since Enter (that frame count moved on); read again two steps later; no page error. Waiting for a title frame first takes the machine's clock out of it: the stepped clock rests 250 to 800 ms after each drawn frame, so on a fast or slow machine the fault shows or hides by chance unless the keys come inside that rest. Two earlier drafts were thrown away on the way: a camera-to-Frank distance (the harness's camera() reads the live camera object, and the play camera starts 24 m off at the landing's high view, so it judged nothing) and a sync on a ferry-shot frame (the ferry shot's last frame already shows the landing, so it hid the fault).

| Build | Seed 1990 trials | Seed 20261207 trials | At control | Two steps later |
|---|---|---|---|---|
| stage-1-build head (5f6a5d317194) | fail, fail, fail | fail, fail, fail | no world frame drawn since Enter (frame 89 to 91 before and after); the screen still shows the title's backdrop street with the save notice over it (pictures/check6-head-1990-at-control.jpg), review 9's picture exactly | drawn (passes on this machine; review 9's machine saw the fault here too) |
| LOOK-1 copy (f59bebd86254) | pass, pass, pass | pass, pass, pass | drawn at once (frame 90 to 94 before, 96 to 99 after); Frank on the landing (pictures/check6-look1-1990-at-control.jpg) | drawn |

No page error in any trial. Records: check6-head.json, check6-look.json. Red on the head, green on the copy: LOOK-1's mend (src/main.js lookAfterSteps, turnNow) holds. Pass.

## Check 7 (the brief's 7): the frame's cost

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

Calls and triangles are within the caps at every stand and weather (busiest: 670 calls, 1.25 million triangles); the head was over the call cap at seven of nine (2,226 at most). Frame time: not measured on his card. This machine draws in software (llvmpipe), so its figures are not 8.11.1's; read for the ratio only, LOOK-1's frame took 1.4 to 2.7 s against the head's 0.76 to 1.6 s at the same stands, 1.4 to 2.3 times as long, which points to heavier shading per pixel and is the thing to read first on the RX 6700. Records: check7-look-capture.json, check7-head-capture.json. Pass on calls and triangles; frame time owed on his card.

## Check 5 (the brief's 5; BUILD-METHOD 4.5's check 8): never worse than before (F01's floor)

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

Five of nine worse: this check fails. My own look agrees with the landing in the bright spell (the frame reads overcast; F01's has the sun's glare on the water and long shadows), and a second capture with the spell lit through LEDGER.wet (brightSpell, wetness 1, puddles 1), the hand-off's own switch, shows the same faint-shadowed landing; that capture read the weather as drizzle (rain 0.28, wetness 0.98 to 0.99) with the spell lit, since wet() left the drizzle in place, so it is not quite the hand-off's frame, and C6-O6's frames (its own spell after rain) read the same. Note against the judge: F01's grey frames are F01's rain profile, so the game's grey day (drizzle at 0.8) is judged against wetter frames, as the hand-off says; but the rain frames at the same profile still lose at the landing.

## Check 3 (the brief's 3): C6's oracles O1 to O7, twice on both seeds

Runs: runs/C6-p1 and runs/C6-p2 (`node test/oracles/C6/run.mjs DIST`, each run both seeds, C6_KEYFRAMES kept per run). The two seeds read alike to the third figure in every oracle, in both runs.

| Oracle | Run 1 (1990, 20261207) | Run 2 (1990, 20261207) | Reading |
|---|---|---|---|
| O1 every lit outdoor material has a wet row | fail, fail | fail, fail | 198 lit materials drawn and listed; kinds asphalt, paving, kerbstone, glass, metal, paint, default all present with rows; but 131 materials listed outdoor true are drawn outside map.json's footprint (the old far town), and 33 outdoor materials have no wet row (the people's, the old rooms' floor, ceiling and screen, the harbour) |
| O2 wet albedo | pass, pass | pass, pass | asphalt 0.104 x 0.72 = 0.0749; paving 0.25 x 0.57 = 0.1425; kerb factor 0.57 |
| O3 bright-spell shade keeps 0.8 | fail, fail | fail, fail | landing 1.323, Quay Street from the quay 0.804, Mickey's front 0.660 (0.8 wanted); the yard too little shade to count |
| O4 dry under cover | fail, fail | fail, fail | no sheltered box holds the map's bus shelter point (116.4, 34.5): the box is built at the bus stop's own point set back to the pavement (src/render/maptown.js, the bus_stop branch), not at map.json's shelters row; and under shelter_landing 11,663 floor readings over the 0.15 allowed (0.20 to 0.37 at full rain, the control ground 0.874): the floor under the roof is drier than the open ground but not dry |
| O5 nothing under the ground in a reflection | pass, pass | pass, pass | sunk probe in no frame (worst 0); laid probe 6.8% to 11.9% |
| O6 bright spell after rain, the rubric | judged fail (12 of 12 frames) | judged fail (10 of 12 frames: the game's camera at the end passes) | machine screens pass on all 12 frames a run. Two fresh blind judges (one a run): action_matches_state fails at every fixed stand, the pictures read as overcast and stormy with no low sun, no glare on wet ground or brick and little mirroring; frame 01 in both shows the game's camera behind Frank, not the fixed landing stand (stale picture, see C5-O6 below: the head does the same); judge 2 also fails frame 05's scene (flat untextured counter and block in the office). keyframe_rubric.py: 0 problems, 12 rubric fails a run. Records: verdicts/c6-p1.json, c6-p2.json |
| O7 coat dries indoors | no output (runner's cap); uncapped: fail, fail | no output (runner's cap); uncapped: fail, fail | C6's runner stops each oracle at 25 minutes and the S01 walk with pictures does not end in that on this software renderer; run uncapped (runs/C6-o7-p1, -p2, 40 minutes each): Frank reaches Mickey's office, but wet().coat reads 0 after wet({coat: 1}) and 0 one and ten game minutes inside (above 0.85, then 0.01, wanted): no coat wetness is built, as the hand-off says |

My own look at C6's frames: the spell's sun does reach the fronts on Quay Street faintly (warm walls, soft shadows), so "no sun at all" is harsher than I would put it; but every judge in this check (here, C5b-O2's, check 8's) finds the bright spell weak, and the verdicts stand.

Check 3: fails (O1, O3, O4, O6, O7); O2 and O5 pass.

## Check 2 (the brief's 2): every earlier green step's oracles, twice on both seeds

Each run is one `test/oracles/<id>/run.mjs` over both seeds (1990 and 20261207), on the stepped clock, from the ready-made start; run 1 and run 2 are separate runs (runs/<id>-p1, -p2). One browser at a time. Pictures kept for every judged half (keyframes per run), and A4-O4 in full with pictures. Where a runner's own per-oracle cap stopped an oracle with "no output" (the S01 walk with pictures outruns C5's and C6's 25 minutes and A4's 20 minutes on this software renderer), the oracle file was run again by itself, as it stands, with no cap: those are the "uncapped" runs. C5's oracles were taken from their own uncapped runs and from the C5 run inside C5b-O7; the separate C5 run.mjs was not repeated, since its O3, O4 and O8 had already stopped at the cap twice inside C5b-O7. The machine restarted once (00:12, 16 Dec) in the middle of C5b's second run; that run was started again from the beginning.

| Oracle | Run 1 | Run 2 | Reading |
|---|---|---|---|
| A1 O1 to O11 | pass (11) | pass (11) | the week twice from one seed the same; tick budget p999 2.8 and 3.2 ms (run 1), 2.5 and 3.0 ms (run 2), 4 wanted |
| A2 O1 dead rules, O2 live readers, O3 town goldens | pass (O3 failed first on my sparse copy, which lacked production/specs; widened and run again: pass) | pass | DEAD RULES: 0 |
| A3 O1 to O4 | pass | pass | validator 0 failures in 291 files; numbers lint 0 |
| A4a O1 places, O2 doors, O4 no black frame | pass | pass | 28 of 28 doors; worst near-black 0.19 |
| A4a O3 keyframes (judged) | judge owed at the runner; judged: pass | the same | machine screens pass, 6 frames a seed; the runner says "judge owed" (no record when it ran); one fresh blind judge then judged both runs' four sets (24 frames), no fail, and keyframe_rubric.py check over each run's own sets with that record: 0 problems, 0 fails (verdicts/A4a-p1-VERDICTS.json, -p2-) |
| A4 O1 control on the landing | pass | pass | control at 1,200 steps, Frank on the landing |
| A4 O2 walk to Mickey's door | cap; uncapped pass | cap; uncapped pass | 8,310 steps, 2.17 m from the door, no wall, prompt names Mickey's |
| A4 O3 input within 100 ms | pass | pass | |
| A4 O4 camera never inside | cap; uncapped pass | cap; uncapped pass | with pictures, in full: 831 samples a seed, 431 solids, no wall or body entered, no page error, both runs |
| A5 O1 to O4 | pass | pass | |
| A6 O1 to O5 | pass | pass | 2 h 12 min and 2 h 18 min a run |
| C5 O1, O2, O5, O7 (inside C5b-O7) | pass | pass | |
| C5 O3 street to shop settles | cap; uncapped pass | cap; uncapped pass | 46 and 47 minutes |
| C5 O4 no black frame in S01 | cap; uncapped pass | cap; uncapped pass | 153 pictures a seed, worst near-black 0.32 |
| C5 O6 grey-day keyframes (judged) | judged fail | judged fail | one fail a set: frame 01, the landing stand, shows the game's camera behind Frank, not the stand (a picture not redrawn after the view moved). stage-1-build's head does the same on this machine (pictures/c5-o6-frame1-head-1990.jpg beside -look1-), so it is not LOOK-1's: see ruling 6. Every other frame passes |
| C5 O8 cues colour-blind (judged) | cap; uncapped, reviewed: pass | cap; uncapped, reviewed: pass | 40 frames, 120 simulated pictures a run, two fresh reviewers a run, one a seed: every cue readable; each also named the subtitle "SHEILA DUNN A word, when you're ready.", which the harness's cue list leaves out (review 8's finding against A5, carried), and noted Sheila is not in view while it shows (review 4's, carried) (records verdicts/c5-ax11-p1.json, -p2.json, checked against the run's frames.json by the oracle's own rule) |
| C5b O1 stands both weathers | pass | pass | spell changes each stand 0.111 to 0.123 |
| C5b O2 judged against Saltline and F01 | pass (7 and 7) | fail (grey 7, bright 6) | judge 2: the bright spell at Quay Street and Mickey's hardly mirrors and the glare is weak; the five faults pass in both. Run 1's first judge, on a standard that left out the fixed-stand line, failed scene_readable at the stands for that alone and scored 7 and 7; a second fresh judge on the mended standard is the record (both kept: verdicts/C5b-p1-JUDGE.json the first, -JUDGE2.json the second, the standards C5b-STANDARD-v1.txt and C5b-STANDARD.txt) |
| C5b O3 cars | judge owed at the runner; with the record: pass | the same | the runner fails it with no record (no pass record for the five cars); run again by itself with each run's record (runs/C5b-o3-p1, -p2): pass both seeds, five marked cars of 7,498 to 7,694 triangles, none loose in the road. The car entries in those records are carried from the record of 15 Dec at the same five model hashes, not judged again here (LOOK-1 changed only the cars' materials) |
| C5b O4 brick and paving | pass | pass | brick chroma 8.4 at Quay Street (floor 8) and 10.4; hue 47.4 and 51.7; pink share 0.07 and 0.05 |
| C5b O5 far street not haze | fail | fail | grey: spread 0.0941 (0.1609 wanted), structure 0.1076 (0.111 wanted); bright passes. See ruling 1 |
| C5b O6 glare not blown | pass | pass | no blown pixel |
| C5b O7 C5 and A1 again | fail | fail | run 1: A1 O2 and O10 pass; run 2: A1 O10 passes, A1 O2 fails on seed 1990 (one town step 2.6 ms, 2 allowed; see check 4); both: C5 fails on its runner's cap (O3, O4, O8 no output) and O6's judge owed, read through C5's own rows above |
| C5b-F1 (new, check 6) | pass | | |

The judged halves were judged by fresh subagents given only the frames, the rubric, the standard lines and the references (Saltline's frame, F01's six frames renamed by stand and weather, the Hook sheet), never told who built the work: the blind judge exits 3 here (no key). Their records and the standards they were given are in verdicts/.

Check 2: fails on C5b-O2 (run 2), C5b-O5 and C5-O6 (frame 01, not LOOK-1's); A1-O2 inside C5b-O7's run 2 slipped once and passed when run again; everything else passes twice (C5b-O3, A4a-O3 and C5-O8 once their judges' records were given).

## Check 4 (the brief's 4; BUILD-METHOD 4.5's check 5): the invariants over all those runs

- Door outputs: harness/door_check.py over every door and screen log of every run (121 logs, read after the last uncapped runs; runs/check4-invariants.txt): "door outputs pass the contract: 241549 lines"; the lints and the validator in the same file.
- FAULTS: 0 at every reading that reports them (A1-O3's 168 hourly readings a week, twice a seed; the walks' and A6's records).
- Page errors: 0 in every per-seed record that reports them (32).
- Dead rules: 0 (A2-O1, both runs). Determinism lint: 0 in 122 simulation files. Numbers lint: 0 in 118 files. Data validator: 0 failures in 291 files.
- Tick budget: A1-O2 p999 2.5 to 3.2 ms (4 wanted) in both A1 runs and in C5b-O7's run 1 (2.8 and 3.1). In C5b-O7's run 2, A1-O2 failed on seed 1990: one town step took 2.6 ms against the 2 ms cap (p999 2.8; seed 20261207 passed, p999 3.3, town worst 0.9). LOOK-1 changes nothing in the simulation; a single slow town step on a two-core machine reads as noise, but the rule is to run it once more before it fails: run again by itself (`run.mjs DIST --only O2,O10`, runs/A1-o2-rerun) it passes on both seeds (p999 2.9 and 2.1 ms, town worst 0.9 and 1.6 ms), so it does not fail the check; recorded as the one timing slip in 13 tick-budget readings.
- Position guard and doors: A4a-O2 28 of 28 doors whitelisted; A4-O2 and A4-O4 no wall entered; the monitors' position guard raised no fault in any run.
- Sound mix, money flows, Ledger traces: no run here exercises a new sound, holder or Ledger line (LOOK-1 changes only src/render, src/main.js's look hooks and data/look.json, street-dress.json and schemas.json); A5-O4 (each line heard once its file has come) passes twice. Not read beyond that.
- Cheap scans: no fault from the monitors' scans in any run. One content point for the advisor, the hand-off's own guess 2: the snooker hall keeps its lettered board (data/street-dress.json fronts, quay_snooker); snooker is a game of skill, not gambling, so I raise no fault, but it is his rule.

Check 4: holds.

## The rulings proposed (the brief's 8)

1. C5b-O5, far street not haze. Source: STAGE-1-PROMPT 5 C5b Finish (far street and quay fade into flat haze with a thin middle distance); F01 JUDGING.md. Measured, both runs, both seeds: grey spread 0.0941 (bar 0.1609), structure 0.1076 (bar 0.111), haze 0.1083 (floor 0.08); the head's fog wall reads spread 0.1171, structure 0.0478. Ruling: the grey spread line is stale for the new look, as the bright one was found stale on 14 Dec: spread there measures the light's range (LOOK-1's soft grey key and quieter brick), not haze, and it now reads lower on a street four blind judges pass for far haze than on the fog wall it was written to catch; structure separates the two and stays. Amended file: amend/test/oracles/C5b/o5-far-street-not-haze.mjs (SPREAD_IN grey false, with its reason). The gain numbers are the advisor's own (the escalation note), so this is his to take. With it, LOOK-1 still owes 0.0034 of structure on the grey far band (0.1076 against 0.111): a real gap, small; the hand-off names the lever (the grey key).
2. C6-O1, every lit outdoor material has a wet row. Source: C6 Finish; 5.12.1 Standard and S line. Measured: 198 lit materials drawn and listed, every kind present with rows; 131 listed outdoor true are drawn outside map.json's footprint (the old far town), 33 outdoor with no row (the people's, the old rooms' floor, ceiling and screen, the harbour). Ruling: a real gap the builder owes: the people under the wet patch (C6's own, with the coat), the old rooms' materials listed outdoor false (they are indoors), and the old far town either under the patch with rows or listed outdoor false. One part is open to the advisor: the harbour is water, and a wet row on water means nothing; if he agrees, O1 skips a material whose kind is water (not amended here, since wet() gives the harbour no kind of its own to skip by).
3. C6-O3, the shaded street keeps 0.8. Source: C6 Finish "the shaded street keeps 0.8 of the grey day's luminance"; 5.12.2 step 2. Measured, both runs, both seeds: landing 1.323, Quay Street from the quay 0.804, Mickey's front 0.660. Ruling: not stale (the threshold is the Finish's own figure, not one measured on the old look); a real gap at Mickey's front, and Quay Street holds by 0.004. Owed: the spell's shade at Mickey's front to 0.8, by the levers the hand-off names (look.spell_sky_light_share or look.spell_exposure), with Quay Street kept above 0.8.
4. C6-O4, dry under cover. Source: C6 Finish "nothing wet over 0.3 m under an awning"; 5.12.1. Measured: the map's bus shelter (shelter_bus_qs at 116.4, 34.5) is held by no sheltered box, since the box is built at the bus stop's own point set back to the pavement; under shelter_landing the floor reads 0.20 to 0.37 wet at full rain (0.15 allowed; open ground 0.874), 11,663 readings over. Ruling: a real gap: the bus shelter where map.json's shelters row stands (or, if the stop's place is the right one, map.json's row moved to it, which is the data's and the advisor's call), and the dry mask under the landing shelter made whole.
5. C6-O6 and C5b-O2's second run, the bright spell judged. Source: C6 Proves; 5.12.1 and 5.12.3 H lines; C5b Finish (7 and 7). Read: four fresh judges across C6-O6 and C5b-O2, and check 5's judge, find the bright spell weak: little low-sun glare on wet ground and brick, the street hardly mirroring sky and buildings at Quay Street and Mickey's, the landing flat; C6-O6 fails action_matches_state at every fixed stand in both runs. Ruling: not stale (the standard lines are the blueprint's); a real gap, the main one: the bright spell after rain to read as low sun on wet ground, with the street mirroring, at the three stands. Check 5 adds the grey day's ground at the landing and Mickey's front, which reads dull and nearly dry beside F01.
6. The first stand's stale picture (C5-O6 frame 01, C6-O6 frame 01). Source: harness/keyframe-rubric.json action_matches_state; test/oracles/A4a/a4alib.mjs standAt. Read: on this software renderer the picture at the first stand is the game's camera behind Frank, on stage-1-build's head (5f6a5d317194) and on LOOK-1 alike, because standAt waits 150 ms and the stepped clock rests 250 to 800 ms after a drawn frame. Ruling: the oracle plumbing is stale for a slow renderer, not LOOK-1's fault. Amended file: amend/test/oracles/A4a/a4alib.mjs (standAt waits until the harness's drawn-frame count moves, up to 10 s). Tried on LOOK-1: C5-O6's first stand then shows the landing from the quay road (pictures/amend-a4alib-c5-o6-frame1-look1.jpg).
7. The runners' caps (C5 and C6 run.mjs 25 minutes an oracle, A4 run.mjs 20). Read: on the cloud's software renderer LOOK-1's frame costs 1.4 to 2.3 times the head's (check 7), and every S01 walk with pictures now outruns the cap (C5 O3 46 to 47 minutes, O4 55 to 57, O8 43 to 45, C6-O7 40, A4 O2 39 to 40, A4 O4 39), leaving "no output" for walks that pass when let run. Ruling: stale for the new look's cost; amended files amend/test/oracles/C5/run.mjs, C6/run.mjs, A4/run.mjs (90 minutes). The cost itself is a real point for the advisor: every verifier and builder session runs on this renderer, so LOOK-1 doubles the time of every check that walks with pictures.
8. C6-O7, coat. Source: 5.12.1 Dry under awnings and its S line. Measured: wet().coat 0 after wet({coat: 1}) and at one and ten minutes indoors. Ruling: a real gap, as the hand-off says: Frank's coat wetness (and the people's) to be built.
9. Check 5, never worse than F01. Source: STAGE-1-PROMPT 4.5 check 8, his yes of 14 Dec. Read: worse at 5 of 9 (landing and Mickey's front on the grey day; landing and Mickey's front in the bright spell; the landing in rain against F01's rain-profile grey frames). Ruling: not stale; real gaps, the same two as ruling 5 (the bright spell; the grey day's wet ground at the landing and Mickey's front) and the landing's rain mirror (puddles there, reflections weak and blurred).

## Verdict

Not ready to land as it stands. What holds: the read-only guard; every earlier green step's play oracles twice on both seeds (A1 to A6, A4a, C5's machine halves, C5b's O1, O4, O6), the invariants, review 9's finding mended (C5b-F1 red on the head, green here), the frame's calls and triangles well inside 8.11.1 (670 and 1.25 million at most, from the head's 2,226 calls), brick and paving colour, the far street's shapes, glare never blown, nothing under the ground in a reflection. What stops it: never worse than before fails at 5 of 9 stand-weathers against F01's floor, and C5b-O2, an earlier green step's judged oracle, fails its second run (bright 6), both on the same two looks: the bright spell after rain does not read as low sun on a wet, mirroring street, and the grey day's ground at the landing and Mickey's front reads dull and dry. Mend those two, then it is ready to land with these gaps named for a later C6 slice: C6-O1 (people, rooms and far town under the patch), C6-O3 (Mickey's front shade 0.66 to 0.8), C6-O4 (the bus shelter's box and the landing shelter's dry floor), C6-O7 (the coat), and C5b-O5's 0.0034 of structure once ruling 1 is taken. The frame time on his card is still to be read (8.11.1's 16.7 ms), and in software it is 1.4 to 2.3 times the head's.

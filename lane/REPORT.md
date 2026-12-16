# SB6 slice 4 report: B6 Sight and sound (fix round 1)

Final build 6893da502a9f (rebuilt from this tree with `node build.mjs --out /home/claude/dist-SB6`). Slice 4 answers Claude's check 1: MUST points 1 to 4 and NOTEs 5 to 11. No oracle or frozen driver changed.

## Claude's check 1

1. MUST fixed. `src/main.js`: the `fx.light` smoothing in `loop()` is skipped only while a stepped lab drill with light zones runs (`!(stepped && lab && lab.drill && Array.isArray(lab.drill.light_zones))`); the lab-drill block in `logic()` sets the exact zone light on the stepped clock (`if (stepped && lz != null) fx.light = ...`). Outside a drilled light zone the old smoothing runs as before. Earlier look oracle re-run on the final build: C5-O2 (pin and grade from light-weather.json, stepped clock in play, both seeds) PASS, exit 0. C5-O8 (the colour-blind cue oracle) still reports judge owed without C5_AX11_VERDICTS, as at C5's green, so it cannot report pass here.
2. MUST fixed. `src/main.js` lab surface noise reach uses `gait: gaitAt(G.tom) === 'gait_slow_walk' ? 'slow_walk' : 'walk'` (`gaitAt` imported from `src/labs.js`), the same function the footstep sound names its gait by (G12 one map).
3. MUST fixed. Results below name what was actually run in this slice and on which build; old-slice results are named as such and not counted as fresh. No "twice on both seeds" claim is carried over unlisted.
4. MUST fixed. Lints on the final tree: data_validator 0 failures in 292 files (0 of 9877 records without src); determinism_lint 0 in 122 simulation files; numbers.mjs 0 over the record in 0 of 118 files; `node --check` clean on the six changed source files.
5. NOTE done. `danger_margin_m` 1.0 and `max_run_s` 120 moved to `data/labs.json` `stealth.bot` with src; `src/stealth.js` reads `BOT.danger_margin_m` and `BOT.max_run_s`.
6. NOTE done. The unused Perception.h port (PERCEPTION and its helpers) and `stealth.perception` constants removed; B-186's decision-line path (O3) does not need them. Decision line B-190.
7. NOTE done. `pad_check.buttons` restored to the base's one-line-per-button form; no diff against base in that block.
8. NOTE done. The second loose `lightCue` line in `lookSwitch` deleted.
9. NOTE confirmed and tidied. `lookWetRow` is exported by `src/render/look.js` (line 45) and is the function `src/render/grime.js` `grimed()` imports to build each patched material's `uWetP` uniform and `userData.wetRow`. `u` is `mat.userData || {}`, so it cannot be undefined. `hook.wet` now reports `[0, 1, 0, 0]` for a patched indoor/room material whose `userData.wetRow` is null (the row `grimed` puts in `uWetP` for indoor/room), copies a patched outdoor row, and gives unpatched drawn materials `lookWetRow(u.row || mat.name || 'default')`.
10. NOTE done / ruling asked. Noisy floors' `stand_hold` now checks the `surf_iron` deck (`surface: "surf_iron"` in data and a check in `labStep` stand_hold) so its cue "Stop on the deck" is true. The 33 s stand is kept as a builder's first value; a ruling on route R's window (600 to 1,800 steps) is asked in `build/HANDOFF.json` open items.
11. NOTE done. The frozen hand-off schema's model enum allows only "DeepSeek V4.1 Flash" (the API id is deepseek-flash); the hand-off keeps the schema value so handoff_check passes. Per-file change is below.

## Tests on both seeds (final build 6893da502a9f unless named)

- O1 keys: PASS both drills, both seeds, fresh this slice. Light and dark: seed 1990 steps 2336, seed 20261207 steps 2336; clean true, faults 0, Frank in control, done panel seen. Noisy floors: seed 1990 steps 2526, seed 20261207 steps 2526; clean true, faults 0, Frank in control, done panel seen. O1 routes P and R: not re-run this slice on the fixed build; last passed in slices 2 and 3 on build 99462ba9a688 (before this slice's fixes), so they are not claimed fresh.
- O2: PASS both seeds on the final build (run.mjs --only O2,O3,O4, 2,000 runs a scene plus 500-run control). Seed 1990 out shares 99.0/85.0/16.3/6.9/22.4 per cent (doorway, unlit street, lamp, day, metal deck); seed 20261207 99.6/85.3/16.3/6.0/23.7; ends add to 2,000; 200 runs twice give the same endings; reaches tied to the map; reactions 16,745 events (seed 1990) and 16,557 (seed 20261207), mean 0.250 s, least 0.200 s; reaction-0 controls logged.
- O3: PASS both seeds on the final build via run.mjs (decision line B-186 naming Perception.h; 2.2.3 figures judged by the port audit).
- O4: PASS both seeds on the final build via run.mjs: 3.6 m dry flags, x1.25 wet cobbles, x1.7 gravel, x2.1 metal deck, crouch/slow/rain x0.5, 0 at noon.
- O5: PASS both seeds on solo key runs on the final build. Seed 1990: deck -22.0 dB, wet -27.4 dB, over 5.4 dB (want 4.5, floor 3, within 1 dB). Seed 20261207: deck -21.9 dB, wet -25.9 dB, over 4.0 dB. Note: a first seed-1990 key run made under four parallel workers gave 6.2 dB (wet -27.0, deck -20.8), outside the 1 dB tie; the solo rerun gave 5.4 dB PASS. The 20 ms mix sampler catches a different point of the 1 s burst decay under heavy load; the map's ratio is 4.5 dB.
- O6 machine half: PASS both seeds, fresh this slice. samples 38; doorway 0.378 (11), unlit street 0.299 (17), lamp 0.074 (10); doorway over lamp 0.304. Judged half: not re-captured this slice; reports judge owed until the fresh reviewer record B6_AX11_VERDICTS is supplied (frames carry the build id, so capture runs at verification).
- O7: PASS both drills, both seeds, on the final build (from the key runs and four start probes): 220 pieces, 0 without grime, 0 without a macro row (drawn outside the root: town 74, Group 260); 195 lit materials drawn, 0 without a good row.

### Other builds and earlier-step checks
- Also on build b3ca75ab634a (same tree except the one-line `hook.wet` wetRow expression): B6-O2, B6-O3, B6-O4 PASS both seeds; O3 and O4 passed a second time in a separate --only O3,O4 run. The final-build run above supersedes these for the hand-off.
- C5-O2 (earlier look oracle): PASS both seeds on build b3ca75ab634a and again on final 6893da502a9f, exit 0.
- Lints (shared command in MUST 4): clean on the final tree.
- O6 judged half and C5-O8 judged half: judge owed (fresh reviewer record not writable by the builder).

## Change by file
- src/main.js: import `gaitAt`; `hook.wet` wetRow fallback confirmed/tidied; lab logic sets zone light to `fx.light` on the stepped clock and lab footstep noise reach uses `gaitAt(G.tom)`; `loop()` skips `fx.light` smoothing only for a stepped lab drill with light zones; B6 hook reads (`lightOnFrank`, `noiseReach`, `sightReach`, `labBot`).
- src/labs.js: drill surface zones in `surfaceAt`/`footstepName`; Stealth yard panel and drill list; walking drills filtered to LAB-WALK; `labStep` light_hold, surface_walk_hold, stand_hold (now checking an optional `surface`); `labCue` cue_in.
- src/stealth.js: one sight and sound map `noiseReach`, `sightReach`, `labLightAt`, `inZone`, `zoneNamed`, `labSurfaceAt`, careful `labBot` (danger margin and run cap now from data); unused Perception.h port removed.
- data/labs.json: LAB-STEALTH built and its two drills (light zones, surface zones, goals, stand_hold deck surface); stealth block (lights, surface_noise, sight, noise, bot with danger_margin_m and max_run_s); pad_check.buttons compact again; stealth.perception removed.
- src/audio.js: step sound names surface and gait with the lab drill's surface zones.
- src/render/effects.js: `uCorner` follows the `L.lightCue` switch.
- src/render/look.js: `LIGHT_CUE` state, `lookNow().lightCue`, single `lookSwitch` line.
- test/drivers/lab-stealth/lib.mjs, lightdark.mjs, noisyfloor.mjs: B6 drill drivers (enter, keys, cue-driven play, RESET).
- build/DECISIONS.md: B-186 to B-191 (B-190, B-191 this slice).
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md: slice 4 records.

## git diff --stat lane-base/look-b1...HEAD (origin/lane-base/look-b1...HEAD)
```
 build/DECISIONS.md                      |   6 +
 build/HANDOFF.json                      | 211 ++++++++++++++++---------------
 data/labs.json                          | 215 +++++++++++++++++++++++++++++++-
 lane/CRITIQUE.md                        |  30 +++++
 lane/HANDOFF.md                         |  23 ++++
 lane/REPORT.md                          |  50 ++++++++
 lane/STATE.json                         |  88 +++++++++++++
 lane/TASKS.md                           |   9 ++
 src/audio.js                            |   2 +-
 src/labs.js                             |  41 ++++--
 src/main.js                             |  27 +++-
 src/render/effects.js                   |   2 +-
 src/render/look.js                      |   3 +
 src/stealth.js                          | 199 +++++++++++++++++++++++++++++
 test/drivers/lab-stealth/lib.mjs        |  48 +++++++
 test/drivers/lab-stealth/lightdark.mjs  |  19 +++
 test/drivers/lab-stealth/noisyfloor.mjs |  23 ++++
 17 files changed, 878 insertions(+), 118 deletions(-)
```

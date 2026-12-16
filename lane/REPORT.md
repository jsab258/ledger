# SB6 slice 6 report: B6 Sight and sound (done line met on final build 25a716ccc916)

Final build 25a716ccc916 (`node build.mjs --out /home/claude/dist-SB6`, 8255 KB, this tree). Every B6 oracle was run twice on both seeds on this build: pass 1 is slice 5's pass B (keys, both drills, both seeds) and pass R (routes P and R, both drills, both seeds); pass 2 is slice 6's full pass A2 (all 12 plays keys, P and R, both drills, both seeds) and the oracle's own `run.mjs --only O2,O3,O4` for the rule and bot reads.

O6's judged half needs the fresh blind judge record B6_AX11_VERDICTS, which the builder cannot write; O6's machine half passed twice on both seeds, and O6 reports judge owed on its judged half alone (listed in build/HANDOFF.json `failing_oracles`, as at slice 4).

## Tests, twice on both seeds, final build 25a716ccc916

Pass 1 (slice 5): pass B, keys only, both seeds, pool 4 (`lane/tmpruns/passB.json`, log `passB.out`); pass R, routes P and R only, both seeds, pool 4 (`lane/tmpruns/passR.json`, log `passR.out`).
Pass 2 (slice 6): pass A2, full 12 plays both seeds, pool 4 (`lane/tmpruns/passA2.json`, log `passA2.out`); rule and bot reads via the oracle's own runner `node test/oracles/B6/run.mjs /home/claude/dist-SB6 --only O2,O3,O4 --out lane/tmpruns/rulesA2.json` (`lane/tmpruns/rulesA2.out`, exit 0).

Note on pass A2's O2: the pooled background command hit the tool's 10-minute limit as it wrote `passA2.json`, and its two bot reads were cut ("Target page, context or browser has been closed"). Its O1 (all 12 plays), O5, O6 machine and O7 completed and are clean; O2, O3 and O4's second run are taken from `rulesA2.json`, made cleanly with the oracle's own script. No build fault.

- O1 (both drills, keys, P and R, both seeds): PASS twice. Pass 1: keys 4 of 4 PASS and routes 8 of 8 PASS. Pass 2: all 12 plays PASS (seed 1990: lightdark and noisyfloor, keys, P, R; seed 20261207: lightdark and noisyfloor, keys, P, R); menus, Frank in control, clean page, faults 0, done panel, route applied.
- O2 (careful bot, 2,000 runs a scene, 200 twice, control 500): PASS both seeds in both runs. Seed 1990: out 99.0/85.0/16.3/6.9/22.4% of doorway/unlit/lamp/day/deck against 99.8/86.8/18.7/6.4/25.2 (gaps -0.8, -1.8, -2.4, +0.5, -2.8 points; window -10 to +5); reaches tie the map (doorway sight 2.784/1.392, hearing 1.125 at 3:00; unlit 4.5/2.25, 1.125; lamp 17.4/8.7, 1.125; day 24/12, 0 at 12:00; deck 4.5/2.25, 1.89); reactions 16,745 events, mean 0.250 s, least 0.200 s; control logged reaction 0. Seed 20261207: out 99.6/85.3/16.3/6.0/23.7% (gaps -0.2, -1.5, -2.4, -0.4, -1.5); reaches tie; reactions 16,557 events, mean 0.250 s, least 0.200 s; 200 runs twice identical; control logged.
- O3 (decision-line branch): PASS both seeds in both runs. No `LEDGER.perception`; decision line B-186 found naming Perception.h. 2.2.3's figures are not read by the oracle and are judged by the decision line's audit at green.
- O4 (`noiseReach` table): PASS both seeds in both runs: 3.6 m dry flags; x1.25 wet cobbles, x1.7 gravel, x2.1 metal deck; crouched, slow and rain x0.5; noon 0.
- O5 (Noisy floors step sound): PASS both seeds in both runs. Seed 1990 and seed 20261207: deck -14.0 dB, wet -18.5 dB, over 4.5 dB against want 4.5 dB (1 dB tie), gait_walk, two step names. Pass 2 ran pooled with load and still read exactly 4.5.
- O6 (light cue): machine half PASS both seeds in both runs: samples 11; doorway 0.378 (2), unlit_street 0.298 (6), lamp 0.055 (3); doorway over lamp 0.323. Judged half: judge owed (no fresh reviewer record B6_AX11_VERDICTS; not writable by the builder).
- O7 (grime and wet rows): PASS both drills both seeds in both runs: look surfaces 220 pieces, 0 without grime, 0 without a macro row (drawn outside the root without grime: town 74, Group 260); wet rows 195 lit materials drawn, 0 without a good row.

### Claude's check 2 points
1. MUST 1 (done line): met on final build 25a716ccc916 as above (each oracle twice per seed on the final build, routes P and R included).
2. MUST 2 (O5 load independence): the period-1024 harmonic step buffer reads deck -14.0, wet -18.5, over 4.5 against want 4.5 on both seeds in both passes, pass 2 under pooled load.
3. MUST 3 (hand-off wording): corrected; claims state only what was run and on which build.
4. MUST 4 (`hook.wet`): report shows O7 cannot run on the base null line (pass A on 7c7a99d5b29c failed 131 of 195 lit materials null), so the `lookWetRow(...)` fallback (slice 1's line, no invented constant) stays and O7 passes on the final build (195 drawn, 0 bad). B-193 records it.
5. NOTE (O3 wording): O3 is worded as the decision-line branch only.
6. NOTE (day hearing ruling) and NOTE (route R window ruling): asked in build/HANDOFF.json `next_action` and `open_items.cannots`.
7. NOTE (`noiseReach` comment): comment names the mapped surfaces only (`surf_tarmac`, `surf_setts`, `surf_boards_lino` return 0 until mapped).
8. NOTE (model): schema enum confirms `DeepSeek V4.1 Flash`; `handoff_check.py build/HANDOFF.json --step B6` prints VALID.

### Earlier build 7c7a99d5b29c (pass A, full 12 plays, pool 4; `lane/tmpruns/passA.json`)
- O1: PASS all 12. O2/O3/O4: reads failed ENOENT because the sparse worktree lacked `ue-probe/perception-golden` (materialised for the final passes; not a build fault). O5: 5.7 dB seed 1990 (fixed by the periodic step buffer). O6 machine PASS. O7: 131 of 195 lit materials null on the base line (fixed by the lookWetRow fallback).

### Lints on the final tree
data_validator 0 failures in 292 files; determinism_lint 0 in 122 simulation files; numbers 0 over the record in 0 of 118 files; `node --check` clean on src/main.js, src/audio.js, src/stealth.js, test/drivers/lab-stealth/*.mjs and lane/b6_pass.mjs.

## Change by file (whole branch from lane-base/look-b1)
- src/main.js: B6 hook reads (stealth light, noiseReach, labBot, hook.wet wetRow fallback to lookWetRow, no invented constant), lab logic, light cue.
- src/stealth.js: sight and sound map (sightReach, noiseReach with mapped-surfaces comment, labBot careful bot), B-186 map choice.
- src/audio.js: lab step sound steady envelope and dedicated period-1024 harmonic buffer; step/door delay past draw.
- src/labs.js: Labs menu Stealth yard entries, stealth drill logic.
- src/render/effects.js, src/render/look.js: light cue and wet row look helpers.
- data/labs.json: Stealth yard drills, stealth values, step_sound attack_s/release_s, driver values.
- test/drivers/lab-stealth/lib.mjs, lightdark.mjs, noisyfloor.mjs: key drivers for the two drills (standing tick 300; walking ticks 120 and 5).
- build/DECISIONS.md: B-186 to B-193 appended.
- lane/b6_pass.mjs: builder's pooled oracle pass runner (imports test/oracles/B6/b6lib.mjs).
- lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md, lane/STATE.json, lane/CRITIQUE.md, lane/tmpruns/*: slice records and logs.
- build/HANDOFF.json: slice 6 hand-off.

## git diff --stat lane-base/look-b1...HEAD
```
 build/DECISIONS.md                                 |     8 +
 build/HANDOFF.json                                 |   207 +-
 data/labs.json                                     |   220 +-
 lane/CRITIQUE.md                                   |    41 +
 lane/HANDOFF.md                                    |    19 +
 lane/REPORT.md                                     |   127 +
 lane/STATE.json                                    |   131 +
 lane/TASKS.md                                      |     7 +
 lane/b6_pass.mjs                                   |    86 +
 lane/tmpruns/logA/drill-lightdark-1990-P.jsonl     |   125 +
 lane/tmpruns/logA/drill-lightdark-1990-R.jsonl     |   213 +
 lane/tmpruns/logA/drill-lightdark-1990-keys.jsonl  |   149 +
 lane/tmpruns/logA/drill-lightdark-20261207-P.jsonl |   125 +
 lane/tmpruns/logA/drill-lightdark-20261207-R.jsonl |    96 +
 .../logA/drill-lightdark-20261207-keys.jsonl       |   149 +
 lane/tmpruns/logA/drill-noisyfloor-1990-P.jsonl    |   346 +
 lane/tmpruns/logA/drill-noisyfloor-1990-R.jsonl    |   354 +
 lane/tmpruns/logA/drill-noisyfloor-1990-keys.jsonl |   346 +
 .../tmpruns/logA/drill-noisyfloor-20261207-P.jsonl |    15 +
 .../logA/drill-noisyfloor-20261207-keys.jsonl      |   220 +
 lane/tmpruns/logA2/bot-1990.jsonl                  |    15 +
 lane/tmpruns/logA2/bot-20261207.jsonl              |    15 +
 lane/tmpruns/logA2/drill-lightdark-1990-P.jsonl    |    69 +
 lane/tmpruns/logA2/drill-lightdark-1990-R.jsonl    |   119 +
 lane/tmpruns/logA2/drill-lightdark-1990-keys.jsonl |    91 +
 .../tmpruns/logA2/drill-lightdark-20261207-P.jsonl |    69 +
 .../tmpruns/logA2/drill-lightdark-20261207-R.jsonl |   107 +
 .../logA2/drill-lightdark-20261207-keys.jsonl      |    91 +
 lane/tmpruns/logA2/drill-noisyfloor-1990-P.jsonl   |   346 +
 lane/tmpruns/logA2/drill-noisyfloor-1990-R.jsonl   |   354 +
 .../tmpruns/logA2/drill-noisyfloor-1990-keys.jsonl |   346 +
 .../logA2/drill-noisyfloor-20261207-P.jsonl        |   346 +
 .../logA2/drill-noisyfloor-20261207-R.jsonl        |   350 +
 .../logA2/drill-noisyfloor-20261207-keys.jsonl     |   346 +
 lane/tmpruns/logA2/rules-1990.jsonl                |    15 +
 lane/tmpruns/logA2/rules-20261207.jsonl            |    15 +
 lane/tmpruns/logB/bot-1990.jsonl                   |    15 +
 lane/tmpruns/logB/bot-20261207.jsonl               |    15 +
 lane/tmpruns/logB/drill-lightdark-1990-keys.jsonl  |    91 +
 .../logB/drill-lightdark-20261207-keys.jsonl       |    91 +
 lane/tmpruns/logB/drill-noisyfloor-1990-keys.jsonl |   346 +
 .../logB/drill-noisyfloor-20261207-keys.jsonl      |   346 +
 lane/tmpruns/logB/rules-1990.jsonl                 |    15 +
 lane/tmpruns/logB/rules-20261207.jsonl             |    15 +
 lane/tmpruns/logR/drill-lightdark-1990-P.jsonl     |    69 +
 lane/tmpruns/logR/drill-lightdark-1990-R.jsonl     |   119 +
 lane/tmpruns/logR/drill-lightdark-20261207-P.jsonl |    69 +
 lane/tmpruns/logR/drill-lightdark-20261207-R.jsonl |   107 +
 lane/tmpruns/logR/drill-noisyfloor-1990-P.jsonl    |   346 +
 lane/tmpruns/logR/drill-noisyfloor-1990-R.jsonl    |   354 +
 .../tmpruns/logR/drill-noisyfloor-20261207-P.jsonl |   346 +
 .../tmpruns/logR/drill-noisyfloor-20261207-R.jsonl |   350 +
 lane/tmpruns/passA.json                            | 36558 +++++++++++++++++++
 lane/tmpruns/passA.out                             |    26 +
 lane/tmpruns/passA2.json                           |     1 +
 lane/tmpruns/passA2.out                            |    25 +
 lane/tmpruns/passB.json                            | 15564 ++++++++
 lane/tmpruns/passB.out                             |    18 +
 lane/tmpruns/passR.json                            | 29130 +++++++++++++++
 lane/tmpruns/passR.out                             |    12 +
 lane/tmpruns/quick1990.out                         |     0
 lane/tmpruns/quick1990.time                        |     0
 lane/tmpruns/rulesA2.json                          |   982 +
 lane/tmpruns/rulesA2.out                           |     4 +
 src/audio.js                                       |    45 +-
 src/labs.js                                        |    41 +-
 src/main.js                                        |    27 +-
 src/render/effects.js                              |     2 +-
 src/render/look.js                                 |     3 +
 src/stealth.js                                     |   201 +
 test/drivers/lab-stealth/lib.mjs                   |    48 +
 test/drivers/lab-stealth/lightdark.mjs             |    20 +
 test/drivers/lab-stealth/noisyfloor.mjs            |    23 +
 73 files changed, 90968 insertions(+), 134 deletions(-)
```

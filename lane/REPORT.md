# SB6 slice 5 report: B6 Sight and sound (fix round 2)

Final build 25a716ccc916 (this tree: `node build.mjs --out /home/claude/dist-SB6`, 8255 KB). Earlier build 7c7a99d5b29c is the same tree before the `hook.wet` fallback and the periodic step buffer.

## Claude's check 2

1. MUST 1 (done line). Final build 25a716ccc916: keys run on both drills and seeds (pass B) and routes P and R on both drills and seeds (pass R, below) were run with `lane/b6_pass.mjs`, which imports `test/oracles/B6/b6lib.mjs` and makes the same `playDrill`/`ruleReads`/`botRuns` calls and the same judges as `run.mjs`, playing in a pool of four (the software renderer is the cost; `run.mjs` plays one at a time and a full pass took over nine minutes). Also on build 7c7a99d5b29c: a full pass A of all 12 plays (keys, P and R, both drills, both seeds) passed O1 all 12 (lane/tmpruns/passA.out). On the final build O2, O3, O4, O5, O7 pass both seeds once and O6's machine half passes both seeds once; each of these passed on 7c7a too where run (O2, O3, O4 and O6 machine on pass A; O5 and O7 failed there for the two faults fixed in this slice). A second full pass on the final build is the next action: the done line's "twice on both seeds" is not yet met on the final build.
2. MUST 2 (O5). The step sound for a lab step now plays a dedicated 1024-sample buffer of 24 harmonics of that period (loop), so any 1024-sample analyser window carries the same energy; the 20 ms `mix()` sampler reads the plateau at any timer phase or load. On the final build O5: seed 1990 deck -14.0 dB, wet -18.5 dB, over 4.5 dB; seed 20261207 deck -14.0, wet -18.5, over 4.5 dB; want 4.5 dB both (the map's 20 log10(2.1/1.25)), within 1 dB, 0.0 dB gap both seeds. (On 7c7a the noisy steady envelope gave 5.7 dB seed 1990 from band-limited noise RMS variance over the 21 ms window.)
3. MUST 3. This report and the hand-off state only what was run and on which build; no "twice" claim is carried over.
4. MUST 4 (hook.wet). Base line restored first and tested: on 7c7a pass A O7 failed both drills and seeds with 131 of 195 lit materials drawn giving `wetRow` null. The report thus shows O7 cannot run on the base null line, so `src/main.js` keeps the fallback `Array.isArray(u.wetRow) ? [...u.wetRow] : lookWetRow(u.row || mat.name || 'default')` (slice 1's line; looked up from the data row, no invented constant), and keeps the `lookWetRow` import. On final build 25a716ccc916 O7 passes all four starts: 195 lit materials drawn, 0 without a good row.
5. NOTE (O3 wording). O3 passes on its decision-line branch only: decision line B-186 names Perception.h; `LEDGER.perception` is not exposed; the 2.2.3 figures are not read by the oracle and are judged by the decision line's audit at green. No port audit is claimed here (B-190 records the port's removal).
6. NOTE (day hearing ruling). Asked in build/HANDOFF.json `next_action` and `open_items.cannots`: whether CS-12 allows the careful bot to judge loud ground by the map's night reach in the day scene (B-188's split; G12 one map).
7. NOTE (noiseReach comment). `src/stealth.js` `noiseReach` now carries a comment that only CS-12's four surfaces and the drills' data/sounds.json ids `surf_wet`, `surf_iron`, `surf_flagstone` are mapped; the town's other surface ids (`surf_tarmac`, `surf_setts`, `surf_boards_lino`) return 0 until a later step maps them.
8. NOTE (route R window ruling). Asked in build/HANDOFF.json `next_action` and `open_items.cannots`: the 33 s stand-and-listen in Noisy floors (builder's first value, kept so the drill outlasts route R's 600 to 1,800 step mark on seed 20261207) against route R's window.
9. NOTE (model). Confirmed against `harness/handoff.schema.json`: its `model` enum allows only "Claude Fable 5.2", "Claude Opus 5.5", "DeepSeek V4.1 Flash", so `build/HANDOFF.json` keeps "DeepSeek V4.1 Flash" (the API id is deepseek-flash).

## Tests on the final build 25a716ccc916

Driver note: both drill drivers tick 300 logic steps while standing and keep their walking ticks (Light and dark 120, Noisy floors 5); both passes on the final build used this driver. Light and dark route P has no corner samples (the oracle's own rule: corners only when route is not P).

Pass B, keys only, both seeds, pool 4 (`lane/b6_pass.mjs --keys-only`, logs `lane/tmpruns/logB`, result `lane/tmpruns/passB.json`):
- O1 keys: PASS both drills both seeds (4 of 4): lightdark 1990/20261207 clean, faults 0, done panel, menus; noisyfloor 1990/20261207 clean, faults 0, done panel, menus.
- O2: PASS both seeds. Shares 1990: 99.0/85.0/16.3/6.9/22.4%; 20261207: 99.6/85.3/16.3/6.0/23.7% (all inside -10/+5 points of 99.8/86.8/18.7/6.4/25.2). Reaches tie to the map at every scene (e.g. doorway sight 2.784/1.392, hear 1.125; lamp 17.4/8.7; day 24/12, hear 0; deck hear 1.89). Reactions 16,745 and 16,557 events, mean 0.250 s, least 0.200 s; controls reaction 0 logged; 200 runs twice identical.
- O3: PASS both seeds on the decision-line branch: no LEDGER.perception, decision line B-186 found naming Perception.h; 2.2.3 figures not read (judged by the decision line's audit at green).
- O4: PASS both seeds: 3.6 m dry flags; x1.25 wet, x1.7 gravel, x2.1 metal deck; crouch/slow/rain x0.5; noon 0.
- O5: PASS both seeds. Both: deck -14.0 dB, wet -18.5 dB, over 4.5 dB against want 4.5 dB (1 dB tie), gait_walk, two step names.
- O6: machine half PASS both seeds (identical): samples 11; doorway 0.378 (2), unlit_street 0.298 (6), lamp 0.055 (3); doorway over lamp 0.323. Judged half: judge owed (no fresh reviewer record B6_AX11_VERDICTS; not writable by the builder; frames carry the build id, capture at verification). Oracle O6 therefore reports fail on its judged half alone, as at slice 4.
- O7: PASS both drills both seeds: look surfaces 220 pieces, 0 without grime, 0 without a macro row (drawn outside the root without grime: town 74, Group 260); 195 lit materials drawn, 0 without a good row.

Pass R, routes P and R only, both seeds, pool 4 (`lane/b6_pass.mjs --routes-only`, logs `lane/tmpruns/logR`): - O1 path P, lightdark, seed 1990: PASS
- O1 path R, lightdark, seed 1990: PASS
- O1 path P, noisyfloor, seed 1990: PASS
- O1 path R, noisyfloor, seed 1990: PASS
- O1 path P, lightdark, seed 20261207: PASS
- O1 path R, lightdark, seed 20261207: PASS
- O1 path P, noisyfloor, seed 20261207: PASS
- O1 path R, noisyfloor, seed 20261207: PASS

All 8 route plays passed on final build 25a716ccc916: menus, Frank in control, clean page (no driver/page error, faults 0), done panel, and the route applied completely.

### Earlier build 7c7a99d5b29c (pass A, full 12 plays, pool 4; result lane/tmpruns/passA.json)
- O1: PASS all 12 (both drills, both seeds, keys, P and R), all clean, faults 0, done panels, menus; routes complete.
- O2, O3, O4: oracle reported FAIL because the sparse worktree lacked `ue-probe/perception-golden` (`ENOENT` in `ruleReads`, so the map reads were missing); materialised for the final pass from `origin/lane-2026-11`; not a build fault. O2's shares and reactions on 7c7a matched the final build.
- O5: FAIL seed 1990 read over 5.7 dB (deck -20.2, wet -25.9) against want 4.5, 1.2 dB off; seed 20261207 4.4 dB passed. Fixed by the periodic step buffer above.
- O6 machine half: PASS both seeds (samples 11; doorway 0.378 (2), unlit 0.298 (6), lamp 0.055 (3); over 0.323). Judged half judge owed.
- O7: FAIL 131 of 195 lit materials drawn with `wetRow` null on the base line; fixed by the fallback above; final build passes 0 bad.

### Lints on the final tree
data_validator 0 failures in 292 files (0 of 9877 records without src); determinism_lint 0 in 122 simulation files; numbers 0 over the record in 0 of 118 files; `node --check` clean on src/main.js, src/audio.js, src/stealth.js and the two drivers.

## Change by file
- src/main.js: hook.wet wetRow fallback restored to lookWetRow(...) (no invented constant); lookWetRow import back. (Slice 4's fx.light/gait changes remain.)
- src/audio.js: lab step sound steady envelope (attack_s, steady gain, release_s) and dedicated period-1024 harmonic buffer so every 1024-sample analyser window has the same energy; door and other bursts keep random noise and tail.
- data/labs.json: step_sound attack_s 0.004, release_s 0.001 replacing tail_share; src updated (steady level).
- src/stealth.js: comment in noiseReach naming the mapped surfaces only.
- test/drivers/lab-stealth/lightdark.mjs: stand tick 300 steps, walk tick 120.
- test/drivers/lab-stealth/noisyfloor.mjs: stand tick 300 steps, walk tick 5 unchanged.
- build/DECISIONS.md: B-192, B-193 appended.
- lane/b6_pass.mjs: builder's pooled oracle pass (imports test/oracles/B6/b6lib.mjs).
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md: slice 5 records.

## git diff --stat lane-base/look-b1...HEAD
```
 build/DECISIONS.md                      |   8 ++
 build/HANDOFF.json                      | 205 ++++++++++++++---------------
 data/labs.json                          | 220 +++++++++++++++++++++++++++++++-
 lane/CRITIQUE.md                        |  41 ++++++
 lane/HANDOFF.md                         |  22 ++++
 lane/REPORT.md                          |  63 +++++++++
 lane/STATE.json                         | 104 +++++++++++++++
 lane/TASKS.md                           |   8 ++
 lane/b6_pass.mjs                        |  86 +++++++++++++
 src/audio.js                            |  45 +++++--
 src/labs.js                             |  41 ++++--
 src/main.js                             |  27 +++-
 src/render/effects.js                   |   2 +-
 src/render/look.js                      |   3 +
 src/stealth.js                          | 201 +++++++++++++++++++++++++++++
 test/drivers/lab-stealth/lib.mjs        |  48 +++++++
 test/drivers/lab-stealth/lightdark.mjs  |  20 +++
 test/drivers/lab-stealth/noisyfloor.mjs |  23 ++++
 18 files changed, 1039 insertions(+), 128 deletions(-)
```

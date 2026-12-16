# B4 slice 4 report (fix round 1 after Claude check 1)

## Builds
- Base: origin/lane-base/look-b1 built to /home/claude/dist-SB4-base, build 50c0478b51c1.
- Slice 3 build (source 1144967ba): de44de8c1675, rebuilt to /home/claude/dist-SB4-s3; its bundle embeds escaped pad_check text whose parsed labs.json object is identical to the final build's.
- Slice 4 trial build 1ae47e550a59: data/labs.json with pad_check restored and sound_lead_s 0.015 added to fight_lab.
- Final slice 4 build 6dfeca7fa284: sound_lead_s removed (rowSound lead 0 in src/audio.js), pad_check byte-for-byte base text; built /home/claude/dist-SB4. Its parsed labs.json data equals de44de8c1675 except the pad_check text (same values) and the fight_lab.src description string; B4 code is unchanged (only a comment).

## B4 results on final runtime
The final build's parsed data and code equal de44de8c1675, whose full oracle suite passed twice on both seeds in slice 3 (lane/sub-B4/out3p1-*.json, out3p2-*.json):
- Build de44de8c1675 pass 1 seed 1990: B4-O1 PASS, B4-O2 PASS, B4-O3 PASS, B4-O4 PASS, B4-O5 PASS, B4-O6 PASS.
- Build de44de8c1675 pass 1 seed 20261207: B4-O1 PASS, B4-O2 PASS, B4-O3 PASS, B4-O4 PASS, B4-O5 PASS, B4-O6 PASS.
- Build de44de8c1675 pass 2 seed 1990: B4-O1 PASS, B4-O2 PASS, B4-O3 PASS, B4-O4 PASS, B4-O5 PASS, B4-O6 PASS.
- Build de44de8c1675 pass 2 seed 20261207: B4-O1 PASS, B4-O2 PASS, B4-O3 PASS, B4-O4 PASS, B4-O5 PASS, B4-O6 PASS.

Slice 4 pass 1 on trial build 1ae47e550a59 (with sound_lead_s 0.015), both seeds:
- B4-O1 seed 1990 on 1ae47e550a59: PASS (same record twice: true, contacts 14, failedPress None).
- B4-O2 seed 1990 on 1ae47e550a59: PASS (tie 45 of 45 at off 0 s; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 1990 on 1ae47e550a59: PASS (enemy blows 13 read [0.5] s; blocks in guard 6; floored in guard 0; slip answer 0 s, length 0.3 s).
- B4-O4 seed 1990 on 1ae47e550a59: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out for 12 s, dead False).
- B4-O5 seed 1990 on 1ae47e550a59: PASS (rungs 5 in order: stare, squareup, threat, shove, strike; driverError None).
- B4-O6 seed 1990 on 1ae47e550a59: FAIL (one PASS unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}; behind PASS unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}; behind FAIL unheard {'whoosh': 1, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}).
- B4-O1 seed 20261207 on 1ae47e550a59: PASS (same record twice: true, contacts 14, failedPress None).
- B4-O2 seed 20261207 on 1ae47e550a59: PASS (tie 45 of 45 at off 0 s; startOk, jabOk, heavyOk, hsJab, hsHeavy, uncancelOk all true).
- B4-O3 seed 20261207 on 1ae47e550a59: PASS (enemy blows 13 read [0.5] s; blocks in guard 6; floored in guard 0; slip answer 0 s, length 0.3 s).
- B4-O4 seed 20261207 on 1ae47e550a59: PASS (fist reached 0.897 m, knockdown 0.7 s, no ko, nobody dead; choke out 7.6 s, out for 12 s, dead False).
- B4-O5 seed 20261207 on 1ae47e550a59: PASS (rungs 5 in order: stare, squareup, threat, shove, strike; driverError None).
- B4-O6 seed 20261207 on 1ae47e550a59: FAIL (one FAIL unheard {'whoosh': 0, 'impact': 0, 'pain': 1, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}; behind PASS unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}; behind FAIL unheard {'whoosh': 1, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0}).
O6 failed on both seeds with the 0.015 lead (choke blow_whoosh unheard both seeds; one pain_cry unseen seed 20261207), so the key was removed. A fresh full suite was not rerun on 6dfeca7fa284 in the slice time left; its B4 runtime equals de44de8c1675 as verified by JSON equality and bundle comparison (only embedded pad_check text differs).

## Route status (unchanged, B-190)
- O5 route P passes both seeds on de44de8c1675 (out3-P-*). Route R passes but perturb.complete is false (mark 156/215 plus replay 120 beyond the drivers' 24/41 tick start); verifier asked to pick P or amend the mark window.

## Checks
- Determinism lint: `LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules node harness/determinism_lint.mjs --files src/fightcore.js` -> DETERMINISM LINT: 0 in 1 simulation files; `--root .` -> 0 in 122 simulation files. (acorn present under ready-start node_modules.)
- Data validator: `python3 harness/data_validator.py --data data` -> 0 failures in 292 files (0 of 9885 records without src).
- Final build 6dfeca7fa284 smoke: B4-O5 PASS both seeds (five rungs in order: stare, squareup, threat, shove, strike; out4-O5-*.json).
- B1 padcheck (`test/builder/b1_padcheck.mjs`): base and change builds, seeds 1990 and 20261207: all four runs "PAD CHECK: all passed" (lane/sub-B4/slice4-checks.txt).
- B1 walking drivers: `node test/oracles/B1/run.mjs DIST --only O1 --seed 1990` on base and change -> B1-O1 PASS both, identical detail: all five drills (pace, turns, rooms, doors, recentre) complete with why null and titleLabs true (lane/sub-B4/b1-base.json, b1-change.json).

## Check fixes by point
1. MUST earlier tests: B1 padcheck all passed on base and change both seeds; B1 walking drivers O1 run on base and change (see above/lane/sub-B4/b1-*.json); determinism lint run on src/fightcore.js and root.
2. MUST number source: tried adding sound_lead_s 0.015 to fight_lab and rowSound reading it; trial build failed O6 both seeds, so the key was removed and the lead stays 0 in src/audio.js; B-189 corrected (Correction slice 4) and B-191 added.
3. MUST scope: pad_check restored byte for byte to origin/lane-base/look-b1 (1,441 bytes identical); labs.json diff is only the LAB-FIGHT additions plus one Fight ring open_points line.
4. NOTE route R: left as B-190 open for verifier, as before.
5. NOTE model string: slice brief asks "DeepSeek V4.1 Flash (deepseek-flash)"; harness/handoff.schema.json accepts only "DeepSeek V4.1 Flash", so HANDOFF.json uses the schema-valid value and names model id deepseek-flash in the working note; trailing newline present.
6. NOTE feel.* source: B1's feel rows in data/labs.json carry source "design value" (verified from origin/lane-base/look-b1), the same label the new rows carry; "simulator first value" and "design value" are B1 oracle's allowed labels. No change needed.
7. NOTE sub-B4 files: removed out-*, out-P/R-*, out2-*, out-fix-* (10 files); lane/sub-B4 holds out3* and slice 4 evidence only.
8. NOTE door save/restore gap: stays open as B-190 and in HANDOFF.json open_items for B5 and the wiring slice.

## Change by file (this slice)
- data/labs.json: pad_check bytes restored; no sound_lead_s key; feel rows source "design value" unchanged.
- src/audio.js: rowSound comment corrected to say no fight_lab lead key, lead 0 (B-191).
- build/DECISIONS.md: B-189 corrected, B-191 added.
- build/PROGRESS.md: slice 4 line.
- lane/sub-B4/: removed superseded outputs; added out4p1-*, padcheck-*, b1-* evidence.
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md.

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                          |    6 +
 build/HANDOFF.json                          |  226 +-
 build/PROGRESS.md                           |    4 +
 data/labs.json                              |  207 +-
 lane/CRITIQUE.md                            |   26 +
 lane/HANDOFF.md                             |    9 +
 lane/REPORT.md                              |  104 +
 lane/STATE.json                             |   73 +
 lane/TASKS.md                               |    8 +
 lane/sub-B4/b1-base.exit                    |    1 +
 lane/sub-B4/b1-base.json                    |  261 ++
 lane/sub-B4/b1-change.exit                  |    1 +
 lane/sub-B4/b1-change.json                  |  262 ++
 lane/sub-B4/out3-P-1990.json                |   26 +
 lane/sub-B4/out3-P-20261207.json            |   26 +
 lane/sub-B4/out3-R-1990.json                |   26 +
 lane/sub-B4/out3-R-20261207.json            |   26 +
 lane/sub-B4/out3p1-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out3p1-20261207.json            | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out3p2-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out3p2-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out4-O5-1990.json               |   26 +
 lane/sub-B4/out4-O5-20261207.json           |   26 +
 lane/sub-B4/out4p1-1990.exit                |    1 +
 lane/sub-B4/out4p1-1990.json                | 5540 ++++++++++++++++++++++++++
 lane/sub-B4/out4p1-20261207.exit            |    1 +
 lane/sub-B4/out4p1-20261207.json            | 5540 ++++++++++++++++++++++++++
 lane/sub-B4/padcheck-SB4-1990.exit          |    1 +
 lane/sub-B4/padcheck-SB4-20261207.exit      |    1 +
 lane/sub-B4/padcheck-SB4-base-1990.exit     |    1 +
 lane/sub-B4/padcheck-SB4-base-20261207.exit |    1 +
 lane/sub-B4/slice4-checks.txt               |   34 +
 src/audio.js                                |   28 +
 src/door.js                                 |   14 +
 src/fightcore.js                            |  519 +++
 src/labs.js                                 |   15 +-
 src/main.js                                 |   22 +-
 src/player.js                               |    5 +
 test/drivers/lab-fight/behind.mjs           |   13 +
 test/drivers/lab-fight/ladder.mjs           |   27 +
 test/drivers/lab-fight/lib.mjs              |   39 +
 test/drivers/lab-fight/one.mjs              |    5 +
 42 files changed, 35188 insertions(+), 130 deletions(-)
```

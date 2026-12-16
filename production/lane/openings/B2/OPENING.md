# B2 The cab: opened ahead of the build

Opened 15 December 2026 (20:45 to about 21:45 Swiss time) by the opening job (OPENING-BRIEF.md, STEP = B2), the work of
build/briefs/verify.md "Open a step" with its oracles written here instead of to stage-1-build. Model: claude-opus-5-5.
The advisor lands test/oracles/B2/ from this folder on stage-1-build under the build's lease, commits "B2 tests red"
and adds the audit line below to build/DECISIONS.md.

## The ready-made start

Read (the 13 art files of the prototype's page, one Artifact read) and assembled with ready_start.py: "ready-made start
matches its manifest" (exit 0).

## The mark

"first, Fable": checked and right. The cab as the driving study's car, in the Labs' Driving yard, drawn, on the study's
chase camera, the same saved state at three frame rates and the door's frames call kept to its contract are a
capability the build has not made. On the head the game's one cab drives on the study's physics (src/qr/cab.js) but in
the prototype's frame, with no cab drawn where it stands; src/qr/camera.js is in the game unused; B1's Labs menu (not
yet green) lists the Driving yard as not built. Reuse: EARLIER-WORK.json serves B2 with QR-CAR (floor of four corner
pictures), QR-CAM and QR-GATE; the step block names all three; QR-CAR's floor is O5's comparison and check 8's.

## The oracles

Seven, in test/oracles/B2/ (README.md names each one's source line, the builder's debts and the measured values):
O1 verb:drive by keys and pad in the Driving yard; O2 the same save text at 30, 60 and 144 fps after 600 steps of one
recorded input (with route R's reload twin); O3 the door check (144 fps bank, untilSteps already met, frames with
steps); O4 the cab's camera inside M10; O5 the cab drawn as the study's car, judged beside QR-CAR's floor; O6 the cab
named through AX-11's three colour-blind simulations; O7 the study's vehicle, settings and chase camera in the code.

## Calibration

Head: stage-1-build 27efb853 (build 5f6a5d317194). Scratch copy: that head with stage-1-wip/B1 52aaf1f1 merged locally,
never pushed (build f9eaf2e668c4), the ready-made start, and a scratch driver outside the commit that seats Frank in
the head's cab through the page (the copy has no yard). Planted copy: the scratch copy with present() adding to a saved
counter each frame (build bade4e62fd23).

| Oracle | Seed | Value | Threshold | Red for what |
|---|---|---|---|---|
| all but O3, O7 | both | no driver | a driver at test/drivers/lab-driving/cab.mjs | on the head: no driver, no Driving yard |
| O1 | both | moved 14.685 / 14.841 m in 180 steps; turn 40.3 (keys) and 49.8 (pad) deg; 0.408 m/s at the brake | > 10 m; > 15 deg; > 6 m/s | no panel offers the Driving yard as built; on the head's street the cab meets a building within 4 s (hence the owed open ground) |
| O2 | 1990 | 30/60/144 fps all 4fb911be727b; frames 300/600/1,440; start 33 steps; 23.029 m; still run d0c39f94be28 | one SHA; frames within 2; > 20 m; still differs | passes on the scratch seat: red only for the missing yard; regression guard of the Finish line |
| O2 | 20261207 | all three 56ce37e1a713; 27.997 m; still 2f35c5493f8f | as above | as above |
| O2 noise | 1990 | 1 of 21 runs at 60 fps ended 63041f053413 (the first run of the first process), 20 ended 4fb911be727b, 4 of them fresh processes | none | open: see what is owed |
| O2 planted | 1990 | three texts e2f42200, f609bb75, 7cc51363 | one SHA | caught: the frame rate written into the saved state |
| O2 route R | 1990 | mark 409; save and restore ok; e8faba0a88dd against 4fb911be727b | the same SHA | a mid-drive save and load does not carry the cab whole on the head |
| O3 (a) | both | 60, 120 ... 600; one-frame steps 0 or 1; 60 a second | within 1 step | passes: regression guard of the 144 fps bank |
| O3 (b) | both | {ok: true, frames: 0, steps: 41} twice; after 83 against the control's 83 | an answer the contract allows; no step; nothing banked | the answer breaks the contract (a frames answer reports at least one frame) |
| O3 (c) | both | frames 10 run with steps 5 given: counter 41 to 51, then 93 against 83 | refused, no step, nothing banked | the door runs a call the contract forbids |
| O4 | 1990 | rest 5.800 m back, 1.801 m up, 62.021 deg; to 24.6 mph no band miss; never inside; 0 to 0.02 deg behind | 5 to 6.5 m; 1.6 to 2.0 m; 60 to 65 deg; bands by speed; 25 deg | passes on the scratch seat: regression guard of M10 (the head's camera already reads the study's numbers) |
| O4 | 20261207 | camera inside a building's box, 4.75 m up, 41 samples after the cab met it | never inside | a true clip on the head's street; the probe hears it |
| O5 | 1990 | 5 keyframes, machine screens pass; no car-sized mesh at (4.1, 37.4); the same read finds 15 parked cars 4.3 by 1.7 m, 1.39 m high | a mesh of a car's size within 1.5 m | no cab drawn where it stands; judge owed |
| O6 | 1990 | 6 frames, 18 simulations, none flat or black; no cab in them | 12 frames over two seeds; the reviewer names the cab | no cab drawn; judge owed |
| O7 | none | vehicle, params, camera as the study's; cab.js steps the Vehicle at 1/120 s; no `new ChaseCam(` | ChaseCam made by game code | the study's chase camera unused |

## What is owed

- Runs: O1, O2, O4, O5 and O6 have never been seen to pass, since no yard exists; their probes were heard on the
  scratch seat (motion, turn, speed, save text, camera, mesh boxes, pictures). The judged halves of O5 and O6 are owed
  at verification (blind_judge.py with QR-CAR's floor for O5; a fresh reviewer for O6). The full run on both seeds with
  a real driver is owed to the verifier taking B2 in.
- O2's one divergent run in 21: the cause was not found and its text was not kept. The verifier taking B2 in runs O2
  five times on the first green candidate, keeping every save text (they are written to B2_LOG_DIR), and diffs any
  that differ before it trusts a pass or a fail; a difference found is a finding against the build, never a reason to
  loosen O2.
- B3 carries 1.2.1's game set M1 to M9 (its drills reuse drives D1 to D8): a note for whoever opens B3, since B2 builds
  1.2.1 and B3 only reads it.

## The fresh reviewer

A fresh subagent read the oracles against the step block, the parts, the door contract and the earlier oracles, and
made 11 findings (5 must-fix). Fixed once: the owed open ground raised to 80 m ahead and 40 m each side; route R's
mark moved into the input's quiet stretch (steps 395 to 415, every key up, the cab braked) and the save and restore of
the whole cab owed; O2's noise measured further (four fresh-process runs) and owed above; O5's size test allows any
heading; --route pick uses perturb.mjs pickRoute; the driver may not call launch or restore; the verifier's own
thresholds labelled as first values; wording mended; O7's step text loosened; the handbrake and the 40-minute soak
named under "Not checked here". Kept as written: O1 reads the Driving yard in the Labs menu's words (control and the
cab's motion under the oracle's keys show the start is in the cab; a yard marker would be the builder's to invent).

## The audit line for build/DECISIONS.md

Audit, 15 Dec 2026, the B2 opening job (opened ahead, landed by the advisor): B2 tests red with seven oracles in
test/oracles/B2/ (O1 verb:drive by keys and pad in the Driving yard; O2 one save text at 30, 60 and 144 fps after 600
steps of one recorded input, read as 600 steps from the cab's start; O3 the door check; O4 the camera in M10; O5 the
cab drawn as the study's car beside QR-CAR's floor, judged; O6 the cab named through AX-11's three simulations, judged;
O7 the study's vehicle, settings and ChaseCam in the code). Red on stage-1-build 27efb853 for no driver or yard (O1,
O2, O4 to O6), the door's frames call answering frames 0 and running a call that carries steps (O3), and the ChaseCam
unused (O7). Calibrated on 27efb853 with stage-1-wip/B1 52aaf1f1 merged locally and a scratch seat: O2, O3 (a) and O4
pass there and stand as guards; O2 caught a planted frame-rate fault; one O2 run in 21 diverged, cause open, five
kept runs owed at the check. Mends before landing, from the fresh review: open ground owed 80 m ahead and 40 m each
side; route R's mark in steps 395 to 415; O5's size test at any heading; pickRoute for --route pick.

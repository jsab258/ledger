# B4 The fight core: opened ahead of the build

Opened 15 December 2026 (20:46 to about 23:45 Swiss time) by the opening job (OPENING-BRIEF.md, STEP = B4), the work
of build/briefs/verify.md "Open a step" with its oracles written here instead of to stage-1-build. Model:
claude-opus-5-5. The advisor lands test/oracles/B4/ from this folder on stage-1-build under the build's lease, commits
"B4 tests red" and adds the audit line below to build/DECISIONS.md.

## The ready-made start

Read (the 13 art files of the prototype's page, one Artifact read) and assembled with ready_start.py: "ready-made start
matches its manifest" (exit 0).

## The mark

"first, Fable": checked and right. The fight core as the blueprint sets it (one fight model with no combat mode, the
verb book's strike, guard and grab, the blow timings, the takedown from behind, the four named sound layers) is a
capability the build has not made. On the head the prototype's street ladder (src/fight.js) runs on its own keys (Q,
R, J, U, K, Space) inside a fight state that drops presses outside it; the door wires no mouse, though the verb book
binds strike and guard to it; every fight sound is unnamed; F with a man ahead is the cab key; B1's Labs menu (not yet
green) lists the Fight ring as not built. Reuse: EARLIER-WORK.json serves B4 with MELEE-DRILLS (melee_drills.py and
FEEL-TARGETS-MELEE), no floor; the step block names both; the oracles read the fight through melee_drills.py's event
format, so check 8 has nothing to compare and the same record later scores Unreal.

## The oracles

Six, in test/oracles/B4/ (README.md names each one's source line, the builder's debts and the measured values):
O1 the one on one the same twice from one seed; O2 blow timings, hit-stop and the uncancellable heavy (1.3.1); O3 the
man's blows read 0.45 to 0.80 s ahead, blocks under the held guard, the slip (1.3.2); O4 the takedown from behind, a
fist floors and the choke puts out in 6.5 to 10 s (CS-13); O5 the ladder's rungs as deeds in order (1.3.4); O6 every
blow in four named layers at SND-19's timings, every block, slip and fall heard, no music (5.5.6).

## Calibration

Head: stage-1-build 75deea065. Scratch copy: that head with stage-1-wip/B1 52aaf1f10 merged locally, never pushed
(build f9eaf2e668c4), the ready-made start, and scratch drivers outside the commit that start the head's own fight on
the nearest man through the page, with the head's fight keys in place of the verb book's (calibration only).

| Oracle | Seed | Value | Threshold | Red for what |
|---|---|---|---|---|
| all | both | no driver | drivers at test/drivers/lab-fight/one.mjs, behind.mjs, ladder.mjs | no Fight ring scene, no drivers |
| all but O4, O5 | 1990 | every mouse press refused: "only the keyboard and the pad are wired to the door yet (mouse)" | every press accepted | the verb book's strike and guard unreachable by the door |
| O1 | 1990 | same record, track and end twice; 5 blows landed | same; 2 landed | passes on the head's keys: red only for lab, driver and mouse; regression guard after |
| O1 | 20261207 | same twice; 1 blow landed (the head's man gave way) | 2 landed | the head's fight ends at once |
| O2 | both | tie offset -0.033 s, matched presses at 0 s; jab 0.283 s, heavy 0.700 s; hit-stop 0.050 / 0.100 s; start 0 s | 0.16 to 0.27 (+1 step); 0.63 to 0.85; 0.025 to 0.05 / 0.06 to 0.12; 0.10 | 6 (1990) and 1 (20261207) of 45 strike presses in the record: the head's fight drops presses outside it (a combat mode) |
| O3 | 1990 | reads 0.517 and 0.750 s, 9 blows; blocks in guard 0; no slip in the record | 0.45 to 0.80; at least 1; answer 0.10, length 0.25 to 0.35 | the head's guard comes up only from idle; no slip |
| O3 | 20261207 | no enemy blow (the fight over before the guard phase) | at least 1 | as above |
| O4 | both | reached 0.892 m by slow walk; no input, knockdown or knock-out in the record | 1 m; down within 1.5 s; out 6.5 to 10 s, out 10 to 60 s | no blow or grab outside a fight; F is the cab key |
| O5 | 1990 | stare, squareup, threat, shove, strike in order | five of five | passes on the head's keys: red only for the driver; regression guard after |
| O5 | 20261207 | four of five (the man gave way at the shove) | five | the scratch driver's blow met no fight |
| O6 | 1990 | 15 starts, 9 contacts, 10 enemy blows, 3 blocks, 1 slip all heard as "unnamed"; B1's step.surf_wet.gait_slow_walk named in the same read; no music | every layer by its row id in its window | the fight's sounds carry no source.ledgerSound |

## What is owed

- Runs: no oracle has been seen to pass on the verb book's bindings, since no lab, driver or mouse exists; their
  probes were heard on the head's own fight (record tie, timings, reads, approach, rung deeds, sound names). The last
  mend (the uncancelled heavy moved from step 330 to 360) came after the calibration runs. The full run on both
  seeds, with the builder's drivers and with --route P, is owed to the verifier taking B4 in. A full run takes about
  40 minutes on the cloud's software renderer, one browser at a time (two in parallel ran out of memory here).
- The second route P changes only the drivers' start: harness/perturb.mjs maps MouseLeft, MouseMiddle and MouseRight
  to PadX, PadRT and PadRB, but the oracle presses its fight controls through the recorder's door, so they stay
  mouse and keys on every route. The core verbs by pad are proved at C34's sweep (COVERAGE-1.csv's verb rows).
- Not oracles here (README "Not checked here"): 5.2.2 and 5.2.8 by the review's and gate's keyframes; the two-on-one
  limits, shares and drills at B5; the body rule's golden rows at C25 and the gate.

## Audit line for build/DECISIONS.md

B4 opened ahead of the build (opening job, 15 Dec 2026, claude-opus-5-5): six oracles in test/oracles/B4/ from the B4
block, 1.3.1 to 1.3.4, CS-02, CS-03, CS-08, CS-13 (revision 1), 1.3.7, 5.5.6 and SND-19; calibrated on stage-1-build
75deea065 with stage-1-wip/B1 merged locally, both seeds, through scratch drivers on the head's own fight; red for the
missing Fight ring scenes, the door's missing mouse, the combat mode that drops presses, the missing grab and
takedown, and the unnamed fight sounds; O1 and O5 pass on the head's own keys and stand as regression guards once
the lab exists; mended after a fresh reviewer (counters out of the bands, a lighter opening, a slow approach to 1 m,
the choke timed by the driver, every press tied, deeds once and in order); full runs owed at landing.

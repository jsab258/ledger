# B8c Crews, flanks and the hunt: opened ahead of the build

Opened by a verifier session ahead of the build (16 December 2026, the job runner, Claude Opus 5.5 at high effort), by
production/lane/openings/OPENING-BRIEF.md with STEP = B8c and build/briefs/verify.md "Open a step", on his pick A of
16 Dec 10:49 (the remaining B steps opened in parallel). The oracles to land are in test/oracles/B8c/ beside this file,
exactly as they should go to stage-1-build. Nothing here was pushed to stage-1-build, the lease, a wip branch, main or
wip. B8 and B8b were opened at the same time in other sessions; these oracles are written from B8c's own block.

## The ready-made start

Made: the 13 art files read from the prototype's page with the Artifact tool, then ready_start.py assemble from
stage-1-build's tools: exit 0, "ready-made start matches its manifest".

## The mark

first, Fable: checked. The build has not made this capability. On stage-1-build's head (dfcb2c02) with
origin/stage-1-wip/B1 (02f2ca9d) merged locally (build 43b2b6de1ab9), data/labs.json lists the Gun range (LAB-GUN) as
not built; src/ has no range, no armed lab man, no order, no count of shots, no flank and no hunt; there is no lab bot
and no read of the sight map or the cover rows. data/tune.json already holds the B8c rows at their source values,
without a source label. EARLIER-WORK.json has no entry serving B8c (no reuse, no floor).

The block read is stage-1-build's: its Finish now ends "its lab's materials and props carry C5's grime (5.12.5) and
C6's wet rows, checked over every drill start's drawn scene", and its Reads add verbs.json (the copy on lane-2026-11
lacks both): O7 holds the first.

## The oracles

Seven, in test/oracles/B8c/ (README.md, b8clib.mjs, run.mjs): O1 the three drills whole by keys, pad and a reload,
and twice by pad from one seed with the same world; O2 CS-38's flank share over 2,000 runs, its places on the cover
rows, the map's controls and the lone gunman; O3 CS-38's S lines (no flanker in Frank's sight by the map, every dash
in a gap the events show); O4 CS-40's four B lines and its S line (friends on the line worked out by the oracle);
O5 CS-41's two B lines and its S line over 2,000 hunts; O6 the rows and their source labels; O7 C5's grime and C6's
wet rows at each drill start (B6's judge, imported). Every verdict is worked out from the events and positions the
lab bot reports, never taken from a verdict the game gives.

## Calibration

The scratch copy: stage-1-build's head with stage-1-wip/B1 merged locally, never pushed; built with build.mjs from the
ready-made start. Scratch drivers outside the commit (Labs, Walking and camera, Pace; W for 900 steps) so the oracles
reach a running lab. Plants: copies of the same build with a plain JavaScript file appended that attaches
LEDGER.labBot, sees, coverBetween and noiseReach (a yard with Frank behind a wall, two men behind cars, a fence and a
route round it), each with one planted fault or none; a data plant adds the source labels and the three drill rows.
No simulator gives B8c's cases a figure, so the plant's shares are made to sit on either side of the floors, not
measured: the calibration proves the oracles' working, not the rule.

| Oracle | Copy | Seed | Value | Threshold | Red for |
|---|---|---|---|---|---|
| all | head, no driver | both | every oracle red | | "no driver at test/drivers/lab-range/pinnedflanker.mjs" (and the others); O6 the missing labels and drills |
| O1 | head, scratch drivers | both | 18 runs clean (no driver, page or start error), none with a Gun range or done panel; the pad twice: 926 and 926 steps, the same world | Gun range and its three drills, a done panel | no Gun range, no drill, no done panel |
| O2 to O5 | head, scratch drivers | both | no runs | 2,000 and 10 a case | no LEDGER.labBot read |
| O6 | head | | 8 rows at their source values, none labelled; no LAB-RANGE drill in labs.json | labels and drills | the labels and drills (the values pass: a regression guard) |
| O7 | head, scratch drivers | both | grime: 754 pieces, none without grime or a macro row | grime and wet rows | the grime half passes on the head; red on the missing LEDGER.wet() read alone (C6's) |
| O2 | plant, sound | 1990, 20261207 | flank 99.2%, 99.1%; places 50, 47 clear; controls seen and covered; lone 0 flanks; same 200 twice | 70% | passes |
| O3 | plant, sound | both | 621 and 606 flanking moments asked, none seen; 6,000 dashes, none outside a gap | none | passes |
| O4 | plant, sound | both | heard at 30 m 10 of 10, at 40 m 0; refused 10; rushed within 1 s 10, none early; held back quiet 10; 12,060 shots, none near a friend | every run | passes |
| O5 | plant, sound | both | not found 70.0%, 70.9%; ends at 120 s; roles right; turned 10; constable at once 10 | 60%; every run | passes |
| O6 | data plant, labels and drills added | | all rows labelled, three drills | | passes |
| O2 | plant, flanker waits up to 9 s | 1990 | 58.5% | 70% | fails |
| O2 | plant, a lone gunman flanks | 1990 | 10 lone flanks | 0 | fails |
| O2 | plant, the rule runs with flank_max_s 25 | 1990 | 25 | 20 | fails |
| O2, O5 | plant, runs report no steps | 1990 | 1,983 flanks and 1,400 hunts short | their time | both fail |
| O3 | plant, one dash a run without covering fire | 1990 | 2,000 of 6,000 dashes outside a gap | 0 | fails |
| O3 | plant, the flanker's route crosses Frank's front in the open | 1990 | 225 of 647 moments seen | 0 | fails |
| O4 | plant, the shout heard at 40 m | 1990 | heard 10 | 0 | fails |
| O4 | plant, a rush with the sixth held back | 1990 | quiet 0 of 10 | 10 | fails |
| O4 | plant, a friend 0.3 m off the line | 1990 | 50 shots | 0 | fails |
| O5 | plant, found half the time | 1990 | 49.4% | 60% | fails |
| O5 | plant, the hunt ends 0.5 s after the constable | 1990 | 0 of 10 at once | 10 | fails |
| O6 | data plant, dash_rise_s 0.6 | | 0.6 | 0.5 | fails |

Each planted fault failed its own oracle and no other (bar the step floors, which two share by design). A fresh
reviewer read the oracles against CS-38 to CS-41, 6.11.6 and the block before the final version; mended once on its
findings: the Finish's grime and wet half added (O7); Frank never pinned (CS-39), so every flanking moment is asked of
the sight map and a dash's gap is a reload, a click or covering fire; a flank must start after Frank is held and its
place match the flanker's own samples; controls on sees and coverBetween so a stub cannot pass; friends on the line
taken from the samples; three men checked; distances for the shout worked out from positions; noiseReach required
for the gravel reach; times from the hunt's start; day hours stated (07:00 to 19:00); null-safe judges.

## Owed runs

- O2 and O5 at 2,000 runs on the game's own bot, both seeds, at the first verification: a hunt is up to 7,200 steps,
  about 14 million steps a seed for the still case; if the bot steps the whole town (about 3,700 steps a real second)
  that is over an hour a seed, so the builder should step the lab's rule code alone.
- O1's drills and O7 on the built range (not reachable on the head); O7's wet half after C6's wet() read lands (as
  B6's O7).

## For the advisor

- The lab bot's lab argument is 'LAB-RANGE', as B8b's oracles ask it; data/labs.json's id for the range is LAB-GUN.
  B8 and B8b may name further reads (the sight map, the cover rows): at B8c's first check the verifier reconciles any
  second name for the same read with an audit line, one function serving both.
- CS-38's "7 of 10" and CS-41's "6 of 10" are counted as 70% and 60% floors over 2,000 runs (6.11.6: 2,000 runs where a
  share is checked; 10 runs could not hold the line). No figure from a simulator exists for these cases.
- The gravel case needs B6's LEDGER.noiseReach; B6 is before B8c in the order.

## The audit line for build/DECISIONS.md

Verifier (opening ahead, job runner, 16 Dec 2026, production/lane/openings/B8c): B8c tests red. Mark first, Fable,
checked (no Gun range, armed lab men, orders, shot counts, flank, hunt, lab bot, sight or cover read on the head;
tune rows present unlabelled; no EARLIER-WORK entry). Seven oracles O1 to O7 in test/oracles/B8c/, each naming its
source line (CS-38, CS-40, CS-41 Test lines; 6.11.6; the Finish's twice-by-pad and grime and wet halves); on
stage-1-build dfcb2c02 with stage-1-wip/B1 02f2ca9d merged (build 43b2b6de1ab9), both seeds, with the ready-made start:
every oracle red with no driver and with scratch drivers, each on its own missing capability (O6's values and O7's
grime half pass as guards). Calibrated on plain JavaScript plants: the sound plant passes O2 to O6 on both seeds and
each of eleven planted faults fails its own oracle. Mended once after a fresh review (O7 added, Frank never pinned,
controls on the map's reads, friends from samples, three men, shout distance from positions, noiseReach required,
hunt times from its start). Owed: O2 and O5's 2,000-run counts on the game's bot, O1 and O7 on the built range, O7's
wet half after C6's read.

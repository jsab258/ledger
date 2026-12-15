# B6 Sight and sound: opened ahead of the build

Opened by a verifier session ahead of the build (15 December 2026, the job runner, Claude Opus 5.5 at high effort),
by production/lane/openings/OPENING-BRIEF.md with STEP = B6 and build/briefs/verify.md "Open a step". The oracles to
land are in test/oracles/B6/ beside this file, exactly as they should go to stage-1-build. Nothing here was pushed to
stage-1-build, the lease, a wip branch, main or wip.

## The ready-made start

Made: the 13 art files read from the prototype's page with the Artifact tool, then ready_start.py assemble from a
trusted copy of stage-1-build's tools: exit 0, "ready-made start matches its manifest".

## The mark

first, Fable: checked. The build has not made this capability. On stage-1-build's head with stage-1-wip/B1 merged
locally (build f9eaf2e668c4) the Labs menu shows the Stealth yard as not built; there is no stealth drill, no lab bot,
no read of the sight and sound map (no light value on Frank, no noise reach by surface, no port of the town code's
perception) and no light cue at the picture's corners. src/seeing.js and src/game/pieces/eyes.js are the prototype's
own seeing (its own multipliers): earlier work, not the capability. Reuse: EARLIER-WORK.json serves B6 with
TOWN-PERCEPTION (no floor); the block's Reads names its paths, and O3 holds "the lab follows them, or a decision line
says why not".

## The oracles

Seven, in test/oracles/B6/ (README.md, b6lib.mjs, run.mjs, cue_judged.mjs): O1 both drills whole by keys, pad and a
reload; O2 the careful bot's shares at 2,000 runs a scene against CS-12, its reaction times and its reaches tied to the
map; O3 the town code's perception port against its 1,766 golden rows and 2.2.3's figures, or a decision line; O4 the
noise reach table of 1.4.3 and 2.2.4; O5 the deck heard louder than wet cobbles by the map's own ratio; O6 the light
cue at the corners, machine and judged (three colour-blind simulations); O7 C5's grime and C6's wet rows at every
drill start. The README names each oracle's source line and what the builder owes.

## Calibration

The scratch copy: stage-1-build's head (75deea06) with origin/stage-1-wip/B1 (52aaf1f1) merged locally, never pushed;
built with build.mjs from the ready-made start (build f9eaf2e668c4). Scratch drivers outside the commit (Labs, Walking
and camera, Pace; W for 900 steps) so the oracles reach a running lab. Plants: scratch copies of the same build with a
plain JavaScript file appended that attaches the reads (the simulator's stealth rule with an anticipating careful bot
and 6.11.1's reaction times; Perception.cpp transliterated; CS-12's reach table), each with one planted fault or none.
Measured on this machine (about 3,700 town logic steps a real second).

| Oracle | Copy | Seed | Value | Threshold | Red for |
|---|---|---|---|---|---|
| all | head, no driver | both | every oracle red | | "no driver at test/drivers/lab-stealth/lightdark.mjs" (and noisyfloor.mjs) |
| O1 | head, scratch drivers | both | 12 runs (2 drills, keys, P and R, 2 seeds), all clean, none with a Stealth yard or done panel | Stealth yard and its drills, a done panel | no Stealth yard, no drill, no done panel (runs clean: no driver, page or start error) |
| O2 | head, scratch drivers | both | no runs | 2,000 a scene | no LEDGER.labBot read |
| O3 | head, scratch drivers | both | no port, no line | port or line | no LEDGER.perception and no B6 decision line |
| O4 | head, scratch drivers | both | no reach | the table | no LEDGER.noiseReach read |
| O5 | head, scratch drivers | both | steps heard, no deck step | deck over wet cobbles, 3 dB and the map's ratio within 1 dB | no step on a deck (surf_iron) heard; the head's steps are named (step.surf_flagstone.gait_walk, step.surf_wet.gait_walk) |
| O6 | head, scratch drivers | both | 0 samples, 0 frames | doorway, unlit street, lamp seen; darkening order; 0.05 | no LEDGER.lightOnFrank read; no frames for the judge |
| O7 | head, scratch drivers | both | grime: 754 pieces, none without grime or a macro row (drawn outside the root without grime: the town group 75, an unnamed group 90, reported) | grime: pieces above 0, none without; wet: every lit material drawn with a row | the grime half passes on the head (a regression guard); O7 red on the missing LEDGER.wet() read alone (see below) |
| O2 | plant, sound (day heard as at night) | 1990 | out 99.5, 87.0, 16.4, 5.7, 22.9% (gaps -0.3, +0.2, -2.3, -0.8, -2.2); reactions 35,662 events, mean 0.250 s, least 0.200 s; control 100.0, 88.6, 16.8, 4.6, 25.0% | figure -10 to +5 points; reactions 1,000 or more, 0.2 to 0.3 s, none under 0.15 s | passes on the four night scenes and by day only by hearing at 03:00 by day; with the scene-hour check added after the review the day scene's tie fails ("the hour is not the scene's", seed 1990 rerun): the day conflict below |
| O2 | plant, sound (day heard as at night) | 20261207 | out 99.2, 84.5, 17.2, 7.2, 25.0% (gaps -0.6, -2.2, -1.5, +0.8, -0.2); reactions 36,086 events, mean 0.249 s; control 100.0, 86.8, 18.6, 7.4, 26.0% | as above | as above |
| O2 | plant, the map silent at noon (2.2.4) | both | by day 20.6% and 21.1% (gaps +14.2, +14.6) | +5 | fails by day: the sources' conflict below |
| O2 | plant, bot only reacts to a glance (0.2 to 0.3 s), no anticipation | both | under a lamp 5.7% and 7.2% (gaps -13.1, -11.5) | -10 | fails under a lamp |
| O2 | plant, runs report no steps for runs out | both | doorway 30,631 and 50,571 steps for 1,990 and 1,983 runs out | 525 a run out (1,044,750 and 1,041,075) | fails the step floor |
| O2 | plant, metal deck at 1.5 times | both | deck 87.0% and 84.5% | +5 | fails (the deck's share) |
| O3 | plant, port sound | both | 1,766 of 1,766 golden rows agree; 2.2.3's six figures right; the map's sight reach upright and moving 24, 17.4, 7.5, 4.64 m against the port's 40, 28, 10, 4.8 m | rows to 1e-9; reach within 1% | fails on the reach: the sources' conflict below |
| O3 | plant, LightFactor exponent 0.8 | both | 4 golden rows disagree (LightFactor at 0.05, 0.25, 0.5, 0.75) | 0 | fails |
| O3 | plant, no port, a scratch B6 decision line naming Perception.h | both | decision line found | a line | passes |
| O4 | plant, sound | both | 3.6 m; x1.25, x1.7, x2.1; halves 0.5, 0.5, 0.5; noon 0 | 3.6 within 5%; ratios within 0.02; deck 1.8 to 2.2; noon 0 | passes |
| O4 | plant, metal deck at 1.5 times | both | deck x1.5 | 1.8 to 2.2 | fails |

O5's machine half (the 1 dB tie to the map's ratio), O6's machine half (the cue against the cue switched off) and its
judged half could not be calibrated on a sound plant here: no plant of a corner cue or a lab's deck sound was built.

## Three things the advisor should settle before B6 opens

1. Sight: the town code and CS-12 disagree. Perception.cpp sees a moving figure to DetectRangeMetres 40 m times the
   light factor (InSight): 4.8 m in a doorway, 10 m on an unlit street, 28 m under a lamp, 40 m by day. CS-12's
   simulator, which sets every figure in the Finish, sees to 2 + 22 times the light: 4.64, 7.5, 17.4 and 24 m (and a
   crouched figure in the dark at 0.6 of that). The block asks for both ("the lab follows them, or a decision line
   says why not" and the careful shares within CS-12). Run through the simulator's own careful play with no reaction
   time, the town code's reaches give 99.2, 72.3, 6.0, 5.6 and 17.6% (seed 1990), so unlit street -14.5, lamp -12.7
   and deck -7.6 points: outside even 6.11.1's 10-point allowance. A builder cannot pass O2 and O3's port branch
   together; O3's decision-line branch exists for this. Recommended: the advisor rules now which reaches the one map
   uses (CS-12's, with a decision line that the town code's InSight is not followed for the stage 1 browser build, is
   the cheaper path the oracles already allow), so the builder does not spend an attempt finding it.
2. Hearing by day: 2.2.4 ("a footstep at 3 am carries about 3.6 m and at noon nothing") and 1.4.3 ("the day's traffic
   drowns it") against CS-12's simulator, which hears a footstep by day as at night. With the map silent at noon a
   sound careful bot need not slow on loud ground by day and takes the man 20.6 to 21.1% of the time against the
   figure 6.4% (+14 points). O2 requires the bot's reaches to be the map's at a day hour for the day scene, so a build
   cannot pass by quietly hearing by day in the lab only. Recommended: the advisor says whether the by-day figure
   stands (then the map hears a footstep by day near the watcher, against 2.2.4's noon line, with a decision line) or
   is replaced by the measured share with the map as 2.2.4 says (an oracle amendment with an audit line).
3. Under a lamp the 0.25 s reaction time costs about 12 points to a bot that only reacts to a glance (the simulator
   with 6.11.1's reaction added: 6.0 and 6.8% against 18.7%; the plant: 5.7 and 7.2%), beyond the 10-point allowance.
   A careful bot that watches the glance rhythm (6 to 20 s, which CS-12 calls "a rhythm the player can watch") and
   stops just before each glance it expects comes within the window (the plant: 16.4 and 17.2%). Not a conflict, but the builder should know the bot must
   anticipate as a careful player does.

## Owed outside this step

- O7's wet half reads LEDGER.wet(), C6's read. C6 is set aside, held for the look job (STATE.json, his pick A of
  15 Dec 15:48), so on today's head O7 is red on that read alone; its grime half already passes there. If B6 opens
  before the look job lands wet(), O7's red is not the B6 builder's to mend: open B6 after the look job, or rule that
  B6's builder supplies the wet rows for the lab's materials through a wet() read of its own form (C6-O1's).
- FINISH-1 section 6's "Stealth yard" row (within 5 points of 99.6, 86, 19, 7, 25%) is older than the block's figures
  and allowance; a B6 green 5 to 10 points below a figure meets that row again at the gate.

## Owed runs

- O2's deciding count on the game's own bot (2,000 a scene, both seeds) and its cost: at the first verification; the
  plant took under a minute a seed, a bot that steps the whole town would take 40 to 90 minutes a seed.
- O5's 1 dB tie and O6's machine half on a sound cue and a sound deck: not calibrated on a plant at the opening; the
  first verification sees each pass on the built drills before it counts a red against them.
- O6's judged half: no frames exist on the head (no light value read); the blind judge runs at the first
  verification.
- O7's wet half: after the look job lands C6's wet() read.

## The audit line for build/DECISIONS.md

Verifier (opening ahead, job runner, 15 Dec 2026, production/lane/openings/B6): B6 tests red. Mark first, Fable,
checked (no Stealth yard, lab bot, sight and sound map read, perception port or light cue on the head). Seven oracles
O1 to O7 in test/oracles/B6/, each naming its source line; on stage-1-build's head with stage-1-wip/B1 merged (build
f9eaf2e668c4), both seeds, with the ready-made start: every oracle red, with no driver and with scratch drivers, each
on its own missing capability (O7 on C6's wet() read alone, its grime half passing). Calibrated on plants: O2, O3 and
O4 pass sound reads and fail each planted fault; mended before landing after a fresh review: key runs never routed,
the done panel only after the drill starts, the bot's reaches tied to the map at the scene's hour, the port's reach
tied to InSight, O5 tied to the map's ratio within SND-07's 1 dB, O6 measured against the cue switched off, the judged
half tied to the build and picture, O7 counting pieces. Open for the advisor before B6 opens: the town code's sight
reach against CS-12's (O3's port branch and O2 cannot both pass), footsteps heard by day (2.2.4 against CS-12's by-day
figure, +14 points), and O7's wet half waiting on the look job.

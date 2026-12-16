# B7 The stealth yard: opened ahead of the build

Opened by a verifier session ahead of the build (16 December 2026, the job runner, Claude Opus 5.5 at high effort),
by production/lane/openings/OPENING-BRIEF.md with STEP = B7 and build/briefs/verify.md "Open a step". The oracles to
land are in test/oracles/B7/ beside this file, exactly as they should go to stage-1-build. Nothing here was pushed to
stage-1-build, the lease, a wip branch, main or wip. The step block read is stage-1-build's (Builds 1.1.5 1.1.6 CS-28
1.4.1 1.6.11 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL verb:crouch verb:hide verb:follow; its Finish includes C5's grime
and C6's wet rows at every drill start); lane-2026-11's copy of STAGE-1-PROMPT.md still carries the older block.

## The ready-made start

Made: the 13 art files read from the prototype's page with the Artifact tool, then ready_start.py assemble from a
trusted copy of stage-1-build's tools: exit 0, "ready-made start matches its manifest".

## The mark

first, Fable: checked. The build has not made this capability. On stage-1-build's head (dfcb2c02) with
stage-1-wip/B1 (02f2ca9d) merged locally (build 43b2b6de1ab9) the Labs menu shows the Stealth yard as not built; there
is no watcher's glance or foot tail drill, no LEDGER.tail() or watchers() log, no catchRung read and no foot-tail lab
bot. Crouch already works by key C and pad B at 1.156 m/s (the prototype's foot code, src/game/foot.js): O6's speed
half passes on the head as a regression guard. Reuse: EARLIER-WORK.json serves B7 with GAME-FOOT (no floor), and the
block's Reads says to extend foot.js, never a second system: the verifier's audit at green.

## The oracles

Nine, in test/oracles/B7/ (README.md, b7lib.mjs, run.mjs): O1 both drills whole by keys, pad and a reload; O2 the
foot tail's look-backs at 20 to 40 s over 100 careful-bot runs (10 to 20 in doubt, on the close bot); O3 the foot tail
by keys, its look-backs logged and drawn as head turns; O4 the tail ladder (doubt at two fresh mark sightings in a
leg, made at three, no hidden distance fail, losing sight not failing) over three bots, tied to the map's catch rung;
O5 the watcher's glance (6 to 20 s, 1 to 2 s, 0.8 s after a heard step, 0.8 s of warning), by keys and over B6's bot;
O6 crouch and hiding (speeds, the crouched step's level, 1.1.5's catch rules tied to sightReach); O7 no meter or
"hidden" on screen; O8 B6's shares through B6-O2 as it stands; O9 C5's grime and C6's wet rows at B7's drill starts
through B6-O7's judge. The README names each oracle's source line and what the builder owes.

## Calibration

The scratch copy: stage-1-build's head (dfcb2c02) with origin/stage-1-wip/B1 (02f2ca9d) merged locally, never pushed,
build.mjs from the ready-made start (build 43b2b6de1ab9). Scratch drivers outside the commit (Labs, Walking and
camera, Pace; W for 900 steps) so the oracles reach a running lab. Plants: scratch copies of the same build with a
plain JavaScript file appended that attaches the reads (a foot-tail simulator with the three bots, a catch rung and
sight reach by 1.1.5's rules), each with one planted fault or none. Every run one at a time (two at once ran the
machine out of memory and crashed pages, which the oracles reported as page errors, not passes).

| Oracle | Copy | Seed | Value | Threshold | Red for |
|---|---|---|---|---|---|
| all | head, no driver | both | every oracle red | | "no driver at test/drivers/lab-stealth/glance.mjs" (and foottail.mjs; O6's walk uses B1's Pace driver and ran) |
| O1 | head, scratch drivers | both | 12 runs (2 drills, keys, P and R, 2 seeds) clean, none with a Stealth yard naming four drills or a done panel | menus, done panel | no Stealth yard drills, no done panel |
| O2 | head, scratch drivers | both | no runs | 100 a bot | no LEDGER.labBot read |
| O3 | head, scratch drivers | both | 0 look-backs, 15 screens read, no person drawn | one look-back, target drawn in half | no LEDGER.tail() log |
| O4 | head, scratch drivers | both | no runs | the ladder | no LEDGER.labBot read |
| O5 | head, scratch drivers | both | 0 glances, no person drawn; no bot runs | one glance; 2,000 a scene | no LEDGER.watchers() log, no Stealth yard light-and-dark driver (B6's) |
| O6 | head | both | walk 1.6, crouched 1.156 m/s by keys and by pad; no named footstep heard; catchRung missing | 1.6 and 1.2 within 0.05; -6.0 dB within 1; the rules | the speeds pass (regression guard); red for no step.<surface>.<gait> names (B1's, not yet green) and no catchRung |
| O7 | head, scratch drivers | both | 16 screens read while playing, no meter words | none | passes on the head (a regression guard: the head has no meter) |
| O8 | head | both | no runs | B6-O2 | no B6 driver or labBot (B6 not built) |
| O9 | head, scratch drivers | both | grime: 754 pieces, none without grime or a macro row (drawn outside the root: town 75, an unnamed group 90, reported); no wet() | grime and wet rows | the grime half passes; red on C6's missing wet() read alone (as B6-O7) |
| O2 | plant, sound | 1990 | 100 runs, 26,059 s, 1,563,571 steps; undoubted gaps 20.056 to 39.901 s, 98 of 261 under 25 s, 32 over 35 s; close bot 128 gaps in doubt, 217 over a doubt's start or end, none outside | 20 to 40; 10 to 20; one in ten each end; 200 gaps | passes |
| O2 | plant, sound | 20261207 | 100 runs, 25,912 s; gaps 20.05 to 39.92 s, 90 of 245 under 25, 34 over 35; close bot 103 in doubt, none outside | as above | passes |
| O2 | plant, gaps 15 to 40 s | both | 81 and 66 gaps under 20 s (least 15.01 s) | 20 | fails |
| O2 | plant, gaps pinned at 20 to 20.5 s | both | 640 and 644 gaps, all under 25 s, none over 35; close bot's in-doubt gaps 20.5 s | spread one in ten; 10 to 20 | fails (spread, and the doubted rhythm) |
| O2 | plant, in doubt still 20 to 40 s | both | close bot 10 and 5 in-doubt gaps over 20 s (21.26, 26.18 s ...) | 10 to 20 | fails |
| O4 | plant, sound | 1990 | careful kept 100; close made 97, doubted 3; lagging kept 53, lost 47, 95 picked up at the next routine place; 2,509 sightings at the map's rung | the ladder | passes |
| O4 | plant, sound | 20261207 | careful kept 100; close made 96, doubted 4; lagging 95 picked up; 2,459 sightings at the map's rung | the ladder | passes |
| O4 | plant, doubt at the first sighting | both | 157 and 168 breaks ("doubt with 1 counted sighting") | at the second | fails |
| O4 | plant, an ending too_close under 7 m | both | 70 runs each ending too_close | no hidden distance fail | fails |
| O4 | plant, no doubt and no made | both | 442 and 434 breaks ("a second fresh sighting and no doubt", "a third and not made") | the ladder | fails |
| O6 | plant, sound | both | catchRung over 560 reads: every rule held | 1.1.5's rules | the catch half passes; red only for the footstep names above |
| O6 | plant, crouch halves the reach under a lamp | both | 4 breaks (3 and 4 m under a lamp, rung 3 to 2) | unchanged within 4 m | fails |

Measured cost on this machine: the three tail bots (300 runs of plain rule code) and the catch grid about two minutes
a seed; O6 about a minute a run; a drill run by keys about a real second a second played (screen() reads the drawn
frame).

## Mends after the fresh review (before landing)

The fresh reviewer read the oracles against the block and parts. Mended: the block read from stage-1-build (its Finish
adds C5's grime and C6's wet rows: O9 added; 1.2.6, CS-12 and 6.11.5 are not B7's Builds); the picture tie leaves
Frank out and starts from the picture's centre (coordinates are 0 to 1); dense picture reads last 1.5 s after a new
log record, so a turn 0.8 s after a heard step is read; turned_s only on the step that turned him; a corner or stop
look-back may or may not restart the 20 to 40 s rhythm (either reading passes); "every 6 to 20 s" start to start or
end to start; the ladder judged leg by leg (a missing doubt or made fails; a later doubt event in a leg is a further
showing); the drills owe one look-back and one glance, not two and three; route R's window from the same drill's run
by keys (B1's routeWindow); glance_s judged only where he is caught; O5 checks the bot's run count; drawn turns with no
logged moment reported, not judged; "unseen" and "visible" dropped from the meter words. Kept as judgement, said in the
README: the 60-degree facing read of a look-back (a look back at the man behind him faces the camera behind Frank), the
spread, and the close bot showing gaps wholly in doubt.

## Owed

- O3's and O5's picture halves were not seen to hear: the head draws no person in the walking lab (screen().people
  empty in every sample, Frank included), and a plant of the logs could not drive the drawn heads. The first
  verification sees each pass on the built drills, with the target and watcher drawn, before it counts a red against
  them; A5's oracle reads people through the same harness read in the town.
- O5's bot half and O8 run B6's lab bot: not calibrated here (B6 is not built); their cost is B6-O2's.
- O6's level half needs B1's footstep names (B1 at its third attempt): on the head it is red for them, not for crouch.
- O9's wet half waits on C6's wet() read, as B6-O7's does (C6 held for the look job; B6's OPENING.md, owed outside the
  step).
- O1, O3, O5, O7 and O9 by real drivers on both seeds, and O2 and O4 on the game's own bots: at the first verification
  (O1's twelve drill runs about 30 to 40 minutes with drills of a few minutes).
- B6's three open points (its OPENING.md) carry into O8 unchanged: O8 judges B6-O2 as it stands when B7 runs.

## The audit line for build/DECISIONS.md

Verifier (opening ahead, job runner, 16 Dec 2026, production/lane/openings/B7): B7 tests red. Mark first, Fable,
checked (no watcher's glance or foot tail drill, no tail or watcher log, no catch rung or foot-tail bot on the head;
crouch already moves Frank at 1.156 m/s from foot.js). Nine oracles O1 to O9 in test/oracles/B7/, each naming its
source line; on stage-1-build's head with stage-1-wip/B1 merged (build 43b2b6de1ab9), both seeds, with the ready-made
start: every oracle red with no driver; with scratch drivers each red on its own missing capability, O6's speeds, O7
and O9's grime half passing as regression guards. Calibrated on plants: O2, O4 and O6's catch half pass sound reads
and fail each planted fault (gaps from 15 s, pinned gaps, a slow doubted rhythm, an early doubt, a hidden distance
fail, a missing doubt and made, crouch acting under a lamp). Mended before landing after a fresh review: the block read
from stage-1-build with O9 added for the grime and wet clause, Frank left out of the picture tie, either reading of a
corner's restart and of "every 6 to 20 s", the ladder judged leg by leg, route R's window from the drill's own run.
Owed: O3's and O5's picture halves (no person drawn on the head), O5's bot half and O8 (B6 not built), O6's level half
(B1's footstep names), O9's wet half (C6's wet()).

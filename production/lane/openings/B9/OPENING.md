# B9 The labs page: opened ahead of the build

Opened by a verifier session ahead of the build (16 December 2026, the job runner, Claude Opus 5.5 at high effort;
his pick A of 16 Dec 10:49), by production/lane/openings/OPENING-BRIEF.md with STEP = B9 and build/briefs/verify.md
"Open a step". The oracles to land are in test/oracles/B9/ beside this file, exactly as they should go to
stage-1-build. Nothing here was pushed to stage-1-build, the lease, a wip branch, main or wip.

The block used is the one on stage-1-build (amended 15 Dec, commit 25830f41): Builds 6.11.1's labs page (9.9 not
built); Finish "the published page opens to Labs and every drill starts; the row asking for about 20 minutes on his
pad and his notes is open in production/approvals/needs-you/items.json, its text naming the labs page link", a
read-only grime and wet-row sweep at every lab's first drill start with no fixes at B9, and no lab frame black (at or
under 0.9 near black at each drill start and every 30 ticks of its first 300). The copy of STAGE-1-PROMPT.md on
lane-2026-11 still carries the older block; the first draft of these oracles was written from it, and the fresh
reviewer caught that before landing.

## The ready-made start

Made: the 13 art files read from the prototype's page with the Artifact tool, then ready_start.py assemble from a
trusted copy of stage-1-build's tools: exit 0, "ready-made start matches its manifest".

## The mark

volume, Fable or Opus: checked, and built as first of its kind. Gathering the labs into one menu is B1's pattern, and
B1 is not green (red for its third attempt on stage-1-wip/B1), so the pattern is not proved (verify.md: "a volume step
whose pattern is not yet proved is built as first of its kind, with a line in build/DECISIONS.md saying why"). The
edition flag that keeps the labs out of the friends' build and the release is a piece no step has made. EARLIER-WORK
serves B9 with nothing. The builder's model stays heartbeat.py's ("opus, fable rescue" in STATE.json).

## The oracles

Six, in test/oracles/B9/ (README.md, b9lib.mjs, run.mjs): O1 the labs edition opens to Labs, by itself and after a
launch; O2 all 31 drills (29 coverage rows and 6.11.2's two) start from the labs page by keys (route P by pad), each
with its own running mark, Reset, Frank in control and the notes box; O3 his build shows Labs, the friends' build and
the release carry no Labs word, no drill mark and no lab id in what they ship; O4 no lab frame over 0.9 near black at
ticks 0 to 300 of every drill; O5 the open item in items.json naming the published page's link, with lab_notes.page_up;
O6 the read-only grime and wet-row sweep at each lab's first drill, its failures listed as findings on the lab's own
step. The README names each oracle's source line and what the builder owes.

## Calibration

The scratch copy: stage-1-build's head (dfcb2c02) with origin/stage-1-wip/B1 (02f2ca9d) merged locally, never
pushed; his build 43b2b6de1ab9 from the ready-made start. A scratch labs-page driver outside the commit (the walking
lab's five drills through B1's own drivers' menu path; any other drill "not on the page"). Plants: a scratch copy of
the same tree with build.mjs taking --edition (labs opens on the Labs menu with all five labs named, drill marks on the
walking lab's list and bar; friends and release with the Labs entry hidden, then with the lab module left out of the
bundle), and a black plant (the canvas filtered to black). Measured on this machine.

| Oracle | Copy | Seed | Value | Threshold | Red for |
|---|---|---|---|---|---|
| all | head, no driver | 1990 | O2, O4 red "no driver at test/drivers/labs-page/start.mjs" | | no driver |
| O1 | head | both | no panel on load, none after launch (the labs build is his build, on its unmarked title) | Labs and five labs, none not built | no labs edition |
| O2 | head, scratch driver | both | the five walking drills: started by 6 to 10 key presses, Reset shown, movesFrank, 0 running marks; 26 other drills not on the page | one running mark, the drill's | no drill marks; four labs not built |
| O3 | head | both | his build: Labs on the title; friends and release: Labs on the title and 16 lab ids in ledger.js | no Labs word, no mark, 0 ids | no edition flag |
| O4 | head, scratch driver | both | walking drills' worst near-black share: Pace 0.867, 0.872; Turns 0.819, 0.819; Tight rooms 0.864, 0.872; Doors 0.513, 0.509; Re-centre 0.833, 0.829 (seeds 1990, 20261207) | 0.9 | passes on the walking drills (a guard), red on the 26 drills not built |
| O5 | head | n/a | no open item asking for his notes (open items: marvelous-box-2026-11-19, licence-rule-2026-11-20); lab_notes {} | an open item naming lab_notes.page | no page published, no item |
| O6 | head, scratch driver | both | read at the walking lab's first drill: 754 pieces, 0 without grime under the root, drawn outside the root without grime: town 75, unnamed group 90; no LEDGER.wet(); the other four labs not read | every lab's first drill read | four labs not built (findings below) |
| O1 | plant, labs edition | 20261207 | Labs panel on load and after launch, five labs named | as above | passes |
| O1 | plant, Labs opened once only | 1990 | on load yes, after launch no panel | as above | fails: a launch must open to Labs too |
| O2 | plant | both, and P | the five walking drills pass by keys (3 to 10 presses) and Pace and Doors by route P (pad only); the drill not on the page fails (seed 20261207 and route P before the review's mends; seed 1990 by keys, Pace and Doors, after them, notes box and one running mark included) | | passes and fails as it should |
| O3 | plant, Labs entry hidden, lab code kept | 1990 | no Labs word; 16 lab ids in ledger.js | 0 ids | fails on the shipped ids alone |
| O3 | plant, lab module left out | 20261207 | no Labs word, no mark, 0 ids; his build shows Labs | | passes |
| O4 | plant, canvas black | 1990 | Doors and prompts 0.965 at every tick | 0.9 | fails |
| O5 | offline cases | | an open item with "20 minutes", "pad", "notes" and the page link passes; another link, state done, no page_up: each fails | | as it should |

## Things the advisor should settle before B9 opens

1. The walking lab is very dark. It stands at dusk, and 82 to 87% of the picture is near black (no ground, Frank
   barely seen). It passes the block's 0.9 bar, so B9 does not hold it. Recommended: a finding on B1 (its drill's
   hour or lamps), or a line in the labs page row asking him to judge it, since he tests the walking lab first.
2. O6's grime half fails at every lab because 165 pieces are drawn outside the lab's root without grime (the town
   group 75 and an unnamed group 90). B6's opening reported them without judging; here, on the reviewer's point
   ("every lab's materials and props"), they count. They are findings on each lab's step, not B9's, so B9's verdict
   does not wait on them, but they will reach his notes round. Recommended: the advisor says whether the town drawn
   around a lab counts against the lab.
3. The wet half fails everywhere until the look job lands C6's LEDGER.wet() (C6 is held for it). Same handling.
4. O5 needs the labs page published. Publishing asks him for approval (BUILD-METHOD 4.6), so B9's green waits on the
   advisor's daytime publish and the item in items.json. Recommended: the advisor plans that job for the day B9 is
   ready.
5. O3 reads what the friends' build and the release ship and fails any lab id left in them: a hidden entry is not
   enough. This is stricter than the words of 6.11.1's Test S, for its reason (a gun before stage 3). The builder
   must leave the lab module out of those bundles (the plant did it with one build alias).
6. The mock-bot conformance test is a harness piece due before B9 (STATE.json harness_due); it is a verifier's job and
   should be built before B9's first check.

## Owed runs

- O1 to O4 and O6 on the built page with the real driver, both seeds (about 60 to 90 minutes; the opening's full run
  on the head took 36 minutes with 26 drills failing fast).
- O2 on route P over all 31 drills at check 3.
- O5 after the advisor's publish and the item.

## The audit line for build/DECISIONS.md

Verifier (opening ahead, job runner, 16 Dec 2026, production/lane/openings/B9): B9 tests red. Mark volume, checked;
built as first of its kind because B1, whose menu it gathers, is not green, and the edition flag is new. Six oracles O1
to O6 in test/oracles/B9/, each naming its source line, from the block as amended on 15 Dec; on stage-1-build's head
with stage-1-wip/B1 merged (build 43b2b6de1ab9), both seeds, with the ready-made start: O1, O2, O3, O5 and O6 red on
their own missing capability (no labs edition, no drill marks, four labs not built, no edition flag, no published page
or item); O4 passes on the five walking drills (worst 0.872 against 0.9) and is red on the drills not built.
Calibrated on plants: an edition flag, drill marks, a stripped bundle and a black canvas, each passing or failing as
it should. Mended before landing after a fresh review: the block's current Finish (0.9 bar, ticks 0 to 300, the item
in items.json, the sweep as findings), the driver barred from launch, save and restore, exactly one running mark, the
notes box, a recursive and case-blind scan of clean edition folders, and one-seed runs counted as parts.

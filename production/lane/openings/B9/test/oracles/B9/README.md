# B9 oracles: The labs page

Written by a verifier session opening B9 ahead of the build (16 December 2026, the job runner, Claude Opus 5.5 at
high effort; production/lane/openings/B9), from STAGE-1-PROMPT heading 5 B9 as it stands on stage-1-build (Builds
6.11.1's labs page, the COVERAGE-1.csv row labs-page; 9.9 is machinery with no coverage row and is not built here;
Reads 6.11.1 to 6.11.6, 5.12.5, 5.12.1; Proves the labs page; Finish; Routes P), the parts by part.py (6.11, 6.11.1,
6.11.2, 6.11.4, 6.11.6, 9.9), COVERAGE-1.csv's labs-page row (driver folder test/drivers/labs-page/) and its 29 rows of
kind "lab drill", FINISH-1 sections 3 and 5, BUILD-METHOD 4.5 (gate 1 and his notes), C5-O4 and verify.md. Read-only
to the builder from "B9 tests red" on (BUILD-METHOD 4.4).

Mark: volume, Fable or Opus. Checked: gathering the labs into one menu is B1's pattern, and B1 is not green (its third
attempt, stage-1-wip/B1), so the pattern is not yet proved and B9 is built as first of its kind (verify.md); the
decision line is in OPENING.md. The edition flag that hides the labs from the friends' build and the release is a piece
no step has made. EARLIER-WORK.json serves B9 with nothing.

Run: `node test/oracles/B9/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O3] [--route P] [--pics DIR]
[--drills ID,ID]`. DIST is his build (build.mjs with no flag), as every other oracle is given; the labs page, the
friends' build and the release are built by run.mjs from the same tree into clean folders with
`build.mjs --edition labs|friends|release` and the ready-made start. Two seeds, 1990 and 20261207, on the stepped clock
(60 logic steps a real second). --route P is the verifier's second route at check 3 (the block's Routes: P), applied
under the driver, untold. --seed or --drills makes a part run: its lines are kept, its verdicts are not the step's.
With every drill in place the whole run takes about 60 to 90 minutes (31 drills a seed, about 60 s each on this
machine with 11 pictures, plus the editions); a verifier with less time runs it in parts and reads them together.

## What the builder owes these oracles

- The editions (6.11.1 "Who sees the labs ... A build flag sets it"): `node build.mjs --out DIR --edition E` with E one
  of `labs` (the published labs page), `friends` (the friends' build), `release` (the release); no flag is his build,
  as today.
- The labs page opens to Labs: opened in a browser with no door call and no press, and again after the door's launch
  on a seed, it shows a panel marked data-door="panel" whose words carry "Labs" and the five labs (Walking and camera,
  Driving yard, Fight ring, Stealth yard, Gun range), none of them shown as not built.
- The friends' build and the release: no "Labs" on the title screen, no element marked data-drill, and no lab or drill
  id (LAB-WALK, LAB-DRIVE, LAB-FIGHT, LAB-RING, LAB-STEALTH, LAB-GUN, LAB-RANGE, any case) or "data-drill" in any text
  file the edition ships, in any folder: the lab code and data are left out of those bundles, not hidden behind a
  switch. His build keeps Labs on the title screen.
- One driver, `test/drivers/labs-page/start.mjs`, exporting `start(door, { seed, drill, name })`: handed the door
  right after launch on the labs page, it starts the drill whose COVERAGE-1.csv id is `drill` (or, for 6.11.2's two
  drills with no row, whose name is `name`: "Doors and prompts", "Camera re-centre") from the page as it opens, by key
  presses alone, steering by what the screen shows, and returns once the drill runs with Frank in control (control()
  movesFrank, not paused), no key left held. It never plays the drill, and never calls launch, save or restore (the
  oracle refuses them). It speaks only through the door, navigates by cues, never tick counts, and presses only mapped
  keys (heading 2).
- Drill marks: every drill entry in a lab's drill list carries `data-drill="<id>"`; while a drill runs, exactly one
  drawn element carries `data-drill="<id>"` and `data-drill-running` (the COVERAGE-1.csv id, or the game's own id for
  the two drills with no row, its words then naming the drill). Reset shown as words in a drill (a prompt or a panel
  naming Reset). Escape in a drill draws its pause with the notes box, data-door="notes" (6.11.1; FINISH-1 section 5 "a
  Reset button and a notes box").
- No lab frame black: at each drill's start and every 30 ticks of its first 300 with no input, at most 90% of the
  screenshot (decoded at 160 by 90) near black at black level 24.
- Nothing for the sweep (O6): B9 fixes no lab's grime or wet rows; what the sweep finds is a finding on the lab's own
  step.
- At green, the verifier (not the builder) publishes the labs edition, sets build/STATE.json's lab_notes.page_up and
  lab_notes.page (the published page's claude.ai artifact link), and opens the item in
  production/approvals/needs-you/items.json asking for about 20 minutes on his pad and his notes, naming that link.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the labs edition, both seeds: opened with no door call and no press, within 30 s a panel carries Labs and the five labs, none "not built"; then launched on the seed by the door, the same; no page error | B9 Finish "the published page opens to Labs"; 6.11.1 (five labs; "published as a playable page ... at B9"); FINISH-1 section 5; A1-O11 (launch on load) |
| O2 | the labs edition, both seeds, all 31 drills (COVERAGE-1.csv's 29 lab drill rows and 6.11.2's two): the driver's start by at least one key press and none by pad or mouse (route P: at least one pad press and none by key or mouse, the route applied), no launch, save or restore by the driver; exactly one drawn running mark, the drill's, at the start and 300 ticks later; Reset shown; control() movesFrank and not paused at the start, not paused 300 ticks later; the notes box drawn on Escape; FAULTS empty; no driver or page error | B9 Finish "every drill starts"; FINISH-1 section 5 (the drills; "a Reset button and a notes box"); 6.11.2; 6.11.1 (Reset, notes); heading 2 (keys alone) |
| O3 | both seeds: his build's title names Labs; the friends' and release editions launch clean with no Labs word, no drill mark, and no lab or drill id in what they ship | 6.11.1 "Who sees the labs" and Test S ("no Labs entry on the title screen and no route into a lab; his builds and the labs page do"); B1's README (left to B9) |
| O4 | in O2's runs, at ticks 0, 30, ..., 300 with no input: each screenshot's near-black share at or under 0.9 at black level 24 (taken as harness/keyframes.mjs takes them: up to 12 shots 250 ms apart, the first neither flat nor 98% near black); the luma spread recorded | B9 Finish "no lab frame is black: at each lab's drill start and every 30 ticks of its first 300 ... at or under 0.9 at black_level 24 (C5-O4's bar)"; keyframe-rubric.json |
| O5 | an item in production/approvals/needs-you/items.json with state open whose words ask for about 20 minutes ("20 minutes"), his pad and his notes, naming (in its words or links) build/STATE.json's lab_notes.page, a claude.ai artifact link; lab_notes.page_up a time | B9 Finish "the row asking for about 20 minutes on his pad and his notes is open in production/approvals/needs-you/items.json (BUILD-METHOD 4.5), its text naming the labs page link"; verify.md (lab_notes.page_up) |
| O6 | the read-only sweep, both seeds: at each lab's first drill start (the first COVERAGE-1.csv row of each lab), look({ surfaces: true }) and wet() read; passes when every lab's first drill was read; each lab's grime (pieces above 0, none without grime or a macro row, none drawn outside the root without them) and wet rows (every lit material drawn in wet() with four finite numbers in C6-O1's ranges; glass 0, 1, 0, 0) listed as findings on that lab's step | B9 Finish "a read-only sweep re-runs each lab's grime and wet-row check at every lab's first drill start, with no fixes at B9"; 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1; C6-O1 |

O5 is the verifier's own act at green, read back: run O1 to O4 and O6 first; when they pass with checks 1 to 7,
publish the labs edition this run built (publishing may ask him for approval: then it is the advisor's daytime job,
BUILD-METHOD 4.6, and the step waits on it), open the item, set lab_notes, run O5, then commit green.

Not checked here, and why: 9.9 is machinery, not built here (the block). Each drill played whole, its shares and its
sounds are each lab's own step's (B1 to B8c), replayed at gate 1. The wet walk trusts LEDGER.scene as B6-O7 does; C6-O1's
probe is C6's. That a drill's id is drawn over its own lab's scene is not compared (a lab's own oracles play it). The
mock-bot conformance test is a harness piece due before B9 (STATE.json harness_due), a verifier's job.

## Red at the opening, and calibration (16 December 2026)

See production/lane/openings/B9/OPENING.md for the table and the measured values. In short, on stage-1-build's head
with stage-1-wip/B1 merged locally (his build 43b2b6de1ab9), both seeds: O1 red (no edition flag: the labs build is
his build, opening to an unmarked title); O2 red with no driver, and with a scratch driver red on the missing drill
marks (the walking drills start, Reset shown, Frank in control) and on the four labs not built; O3 red (the friends' and
release builds show Labs and carry lab ids); O4 passes on the walking drills that start (worst 0.86, against 0.9) and is
red on the labs not built; O5 red (no open item, lab_notes empty); O6 red on the four labs not built, its findings for
the walking lab: no wet() read (C6, held for the look job) and pieces drawn outside the root without grime.

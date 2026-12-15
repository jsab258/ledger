# B1 oracles: The Labs menu and the walking lab

Written by the verifier opening B1 (run hb-20261215-1727-verify, 15 December 2026), from STAGE-1-PROMPT heading 5 B1
(Builds 5.5.1 5.5.2 6.11.1 6.11.2 LAB-WALK-PACE LAB-WALK-TURNS LAB-WALK-ROOMS; Reads 1.1.1 1.1.2 5.8.1 6.6,
data/sounds.json, tools/lane/gate/feel_numbers.py, the quay-run walker; Proves lab-walking; Finish; Routes P R), the
parts by part.py (6.11.1, 6.11.2, 5.5.1 with SND-05, 5.5.2 with SND-18, 6.1.1, 5.8.1), COVERAGE-1.csv's B1 rows
(driver folder test/drivers/lab-walking/; twins "another seed, pad for keys, Reset mid-drill"), FINISH-1 section 3
("Every lab") and section 5, and STAGE-1-PROMPT heading 6. Read-only to the builder from "B1 tests red" on
(BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the labs are a capability the build has not made. On the head the title screen reads
NEW GAME, HOW THE TOWN WATCHES, SUBTITLES, SETTINGS, DESIGN NOTES, SOURCE AND FILES, CREDITS, QUIT: no Labs entry, no
lab, no drill, no Reset, no notes box; footsteps are not named by surface and gait. Reuse: EARLIER-WORK.json serves
B1 with QR-WALK (the quay-run walker) and FEEL-NUMBERS (feel_numbers.py), both with no floor, so check 8 has nothing
to compare; the step block names both.

Run: `node test/oracles/B1/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207, on the stepped clock (60 logic steps a real second). Every drill is played whole once by keys and
once by the stubbed pad (harness/perturb.mjs route P: the driver's keys turned into the pad by VERB-BOOK's map,
untold); O1 and O6 judge the runs by keys. --route is the verifier's second route at check 3 on the runs by keys
(P, or R a reload with its mark inside the drill; pick by seed). Route R's window (amended 15 Dec 2026 by
hb-20261215-2117-verify on the builder's flag B-183): first the drill is played by keys on the same seed, giving S, the
steps its start took, and L, all its steps; the mark falls by seed in the first half of the play (S + 1 to
S + (L - S) / 2, and at most L - replay - 1) and the restore a quarter of the play later (replay = (L - S) / 4, at least
1 step), so both land inside the drill. A play under 4 steps has no room for a reload and is played by route P instead,
the record saying so. The window was steps 600 to 1,800 from launch with a 600-step replay, which assumed drills of
30 s and more; no blueprint line sets a drill's length. The whole run takes
about 25 minutes with drivers in place; --only runs a part.

## What the builder owes these oracles

- One driver a drill in `test/drivers/lab-walking/`: `pace.mjs` (Pace), `turns.mjs` (Turns), `rooms.mjs` (Tight
  rooms), `doors.mjs` (Doors and prompts), `recentre.mjs` (Camera re-centre). Each exports:
  - `start(door, { seed })`: handed the door after launch, at the title, it opens Labs from the title screen, then
    Walking and camera, then its drill, by keys alone, steering by what the screen shows, and returns at the drill's
    start with Frank in control (control() says movesFrank). It never plays the drill.
  - `default(door, { seed })`: called right after start; plays the drill whole, by keys (or mouse), and returns once
    the game shows the drill complete.
  - `RESET = { key, pad }`: the door control names of Reset on the keyboard and on the pad (6.11.1 "one press on the
    pad and one key"), the game's own bindings from data. The oracle presses them itself.
  Drivers speak only through the door, navigate by cues, never tick counts, press only mapped keys (heading 2).
- The title screen shows Labs as words a player can read (page text, any case).
- The Labs menu drawn as a page element marked data-door="panel" whose words carry "Labs" and the five labs:
  Walking and camera, Driving yard, Fight ring, Stealth yard, Gun range (6.11.1; the other four may be shown as not
  built yet). The walking lab's drill list drawn as a panel naming "Walking and camera" and its five drills: Pace,
  Turns, Tight rooms, Doors and prompts, Camera re-centre (6.11.2).
- Each drill shows, when it is done, a panel naming the drill and one of the words complete, completed, done or
  finished.
- While a drill runs, Reset shown as words (a prompt or a panel naming Reset: FINISH-1 section 5 "a Reset button").
  Reset puts Frank back at the drill's start within 6 steps (100 ms), and the same input then gives the same track.
- Escape in a drill opens its pause page (6.11.1): a panel listing its feel rows with their source labels
  ("simulator first value", "design value" or "measured") and the notes box, a text box marked data-door="notes".
  The note typed there is kept under browser storage key `ledger.notes.LAB-WALK-PACE` for the Pace drill as one JSON
  record {drill: "LAB-WALK-PACE", build: the launch answer's build, date, feelRows: a non-empty list, text}, and shown
  again in the box after a reload.
- Footsteps: every footstep played carries source.ledgerSound = `step.<surface id>.<gait id>` with ids from
  data/sounds.json's footsteps (surfaces surf_*, gaits gait_slow_walk, gait_walk, gait_run); a door's sound carries
  its own sound_list row id from the doors group (door_creak_house, door_close_shop, door_latch_house, ...).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | in every drill's run by keys, both seeds: the title screen's words name Labs; a panel carries Labs and the five labs; a panel names Walking and camera and the five drills; no press came by pad; no page error | B1 Finish "Labs on the title screen"; 6.11.1 (five labs); 6.11.2 (five drills); heading 2 "Every menu, the title screen and every box works by keys alone" |
| O2 | each of the five drills, both seeds, once by keys and once by the stubbed pad (route P, every press the game got was a pad press): start returns with Frank in control, the drill's done panel is seen, FAULTS empty, no driver or page error | B1 Finish "each drill whole by keys and by stubbed pad"; 6.11.1 Standard and Test B ("every drill completed on a stubbed pad"); FINISH-1 section 3 "Every lab" |
| O3 | Pace started, both seeds, by key and by pad: Reset shown; 240 steps of fixed input move Frank more than 0.5 m; Reset's one press puts Frank within 0.01 m of the start, same space, within 6 steps; the same 240 steps again give the same track relative to the start (every 30 steps, to the millimetre); FAULTS empty | B1 Finish "Reset gives the same start"; 6.11.1 ("at once, with the same seed", "one press on the pad and one key"); 6.6 (100 ms) |
| O4 | Pace started twice from fresh launches on one seed, the same 600 steps of fixed input (walk, run, turn, stop): the monitored record every 30 steps (20 samples, A1's worldRecord) identical; Frank moved more than 0.5 m | B1 Finish "one seed and input give the same first 10 s twice"; 6.11.1 Test (8.11.2's seeded runs) |
| O5 | Pace started, Escape: the pause page shows at least one source label; the notes box drawn; the oracle types "turns feel slow on the stick" by keys, Escape; the page reloaded, launched on the same seed, Pace started and paused again: the box shows the same text; ledger.notes.LAB-WALK-PACE holds {drill, build (the launch's), date, feelRows (non-empty), text} with that text | B1 Finish "a note survives a reload"; 6.11.1 (notes, record shape, key, source labels; Test S) |
| O6 | in Pace's run by keys, mix() carries footsteps named step.<surface>.<gait>, every id a data/sounds.json row, covering surf_flagstone, surf_setts and surf_wet and all three gaits; in Doors and prompts' run, a door heard by its own doors row and a prompt drawn | B1 Finish "footsteps named step.<surface id>.<gait id> and doors heard by mix(), each from its data/sounds.json row"; 6.11.2 (Pace on dry and wet flags and cobbles, walk slowly, walk and run; Doors and prompts); 5.5.1, SND-05 Test A; 5.5.2, SND-18; 6.1.1 |

Not checked here, and why: the labs hidden from the friends' build and the release (6.11.1 Test S) needs build
flags the door cannot set; it is B9's, when the labs page is published. The lab bots' reaction times are 6.11.4 to
6.11.6's (B5, B7, B8). The camera never inside a wall in Tight rooms and feet in frame (5.8.1's frame count and clip
detector) and the 100 ms answer of every action are judged by the keyframes of the two-hourly review and the gate;
the same end at 30, 60 and 144 frames a second is the shares' standard (6.11.4 to 6.11.6). No rule used only in a lab
is audited at green (the reverse trace of 6.11.1, heading 2 "a rule written for one story is a fault").

## Red at the opening, and calibration (15 Dec, hb-20261215-1727-verify)

On stage-1-build's head (build 5f6a5d317194, the ready-made start matching its manifest), both seeds: O1 to O6 red,
"no driver at test/drivers/lab-walking/pace.mjs" (and each other drill's driver).

With scratch drivers outside the commit (start: Enter for New game, then single polls until Frank is in control;
play: walk slowly, walk and run on W for 360 steps, RESET named as KeyR and PadY), on the head, both seeds:
- O1 red on its own capability: the title screen's words name no Labs (the head's eight entries), and no panel
  carries Labs or the walking lab's drills; the start and play ran with no error, so the red is not the driver's.
- O2 red on its own capability: every drill's run, by keys and by the stubbed pad (route P applied, the game got only
  pad presses), started with Frank in control and ended with no done panel, since no drill exists.
- O3 red on its own capability (seed 1990, key and pad): no Reset shown; 240 steps of fixed input moved Frank
  6.317 m; after the Reset press he stood 6.384 m off the start (threshold 0.01 m), so the red is Reset missing, not
  noise. The probe hears: the same 240 steps from where he stood gave the same track relative to its start
  (6.317 m north, both times, to the millimetre), so sameTrack is not what fails.
- O4 passes on the head (seed 1990: two fresh launches, 20 samples identical, Frank moved 8.943 m both times): the
  stepped clock and seeded source already give the same first 10 s. Kept as a regression guard, marked so.
- O5 red on its own capability (seed 1990): Escape paused the game (control() paused) but drew no source labels and
  no notes box.
- Seed 20261207 (hb-20261215-1828-verify, the same build): O3 the same (6.317 m moved, 6.384 m off the start
  after Reset, sameTrack true, by key and by pad); O4 passes (8.943 m, 20 samples identical); O5 the same.
- O6 red on its own capability, both seeds (hb-20261215-1828-verify): in Pace's and Doors' scratch runs (walk
  slowly, walk and run) mix() heard sounds, but every one as "unnamed": the head's footsteps carry no
  source.ledgerSound, so no step.<surface>.<gait> name and no door row is heard; no prompt was drawn on that stretch
  of street. The read is the harness's frozen mix() (harness/reads/reads.js, names from source.ledgerSound), the same
  read A5's and C5b's oracles hear named sounds through; the red is the missing names, not the probe.

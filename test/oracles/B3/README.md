# B3 oracles: The driving yard

Written by the verifier opening B3 ahead of the build (job opening-B3, 15 December 2026, production/lane/openings/
OPENING-BRIEF.md with STEP = B3), from STAGE-1-PROMPT heading 5 B3 (Builds 1.2.3 1.2.10 GV-01 5.5.5 6.11.3
LAB-DRIVE-CORNERS LAB-DRIVE-HANDBRAKE LAB-DRIVE-WETDRY LAB-DRIVE-CHASE LAB-DRIVE-FARESTOP LAB-DRIVE-QUAYEDGE SND-GEARS
verb:getin; Reads 1.2.1 1.2.2 5.3.2, data/light-weather.json, sounds.json, driving_drives.py and its README, the
driving gate's README, the quay-run audio.js, police.js, traffic.js and signals.js; Proves lab-driving; Finish; Routes
P R), the parts by part.py (6.11.3, 6.11.1, 5.5.5 with SND-08 and SND-09, 1.2.3, 1.2.10, GV-01, 8.11.2), VERB-BOOK
(the drive, horn and getin rows and the pad paragraph), COVERAGE-1.csv's B3 rows (driver folder
test/drivers/lab-driving/; twins "another seed, pad for keys, Reset mid-drill" and "twins of S02 off the path"),
FINISH-1 section 3 ("Driving yard", "Every lab") and section 5, BUILD-METHOD's B3 row, and STAGE-1-PROMPT heading 6.
Read-only to the builder from "B3 tests red" on (BUILD-METHOD 4.4). B3 builds on B2's cab (opened at the same time);
these oracles rest on B3's block and on what B2's block promises (the driving study's car as the cab at 60 logic steps
with its own 120 substeps; the frames call of the door; the same saved state at 30, 60 and 144 frames a second).

Mark: first, Fable. Checked on the head with stage-1-wip/B1 merged in (build f9eaf2e668c4): the Labs menu lists the
Driving yard as "(not built yet)", with no drill; getting in is instant (player.js carKey sets inCar on the press);
the cab's grip follows the study's three weather steps, not the one wetness value (src/qr/world.js: 1.0 at wetness
0.4, the study's wetGrip 0.72 at 1.0); the engine is heard by mix() but unnamed, and no gear change is named. A
capability the build has not made. Reuse: EARLIER-WORK.json serves B3 with QR-GATE, QR-DRIVES, QR-SOUND and QR-CHASE,
all with no floor, so check 8 has nothing to compare; the step block names each (reuse_check.py: REUSE OK).

Run: `node test/oracles/B3/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207, on the stepped clock (60 logic steps a real second). Every drill is played whole once by keys and
once by the pad: the oracle turns each key the driver presses into the pad press VERB-BOOK binds to it, untold (on
foot and in menus harness/perturb.mjs route P's map; at the wheel the drive, horn and getin rows: W to RT, S to LT,
A and D to the left stick, Space to B, H to a left stick click, C to a right stick click, F to Y, the drill's Reset
key to its Reset pad press). --route adds the verifier's second route at check 3 beside the runs by keys (P that pad
run, R perturb's reload with its mark 600 to 1,800 steps from launch; pick by seed); route R's runs are judged whole
(O2) and never timed, since a lab is outside every save (6.11.1) and R restores the week's save: if R drops Frank out
of a drill on a correct build, R is not a valid second route for the labs, which the verifier at check 3 records
rather than failing the step. The oracle splits the driver's step ticks into single steps to time what happens; the
whole run takes about 60 minutes with drivers in place; --only runs a part.

## What the builder owes these oracles

- One driver a drill in `test/drivers/lab-driving/` (B2's cab driver may share the folder): `corners.mjs` (Corners),
  `handbrake.mjs` (Handbrake), `wetdry.mjs` (Wet and dry), `chase.mjs` (Chase), `farestop.mjs` (Fare stop),
  `quayedge.mjs` (Quay edge). Each exports:
  - `start(door, { seed })`: handed the door after launch, at the title, it opens Labs from the title screen, then
    the Driving yard, then its drill, by keys alone, steering by what the screen shows, and returns at the drill's
    start (control() says movesFrank). Every drill but Fare stop starts with Frank at the cab's wheel; Corners
    starts with the cab at rest and at least 30 m of clear road ahead (O4, O5 and O7 drive it straight from there).
    It never plays the drill.
  - `default(door, { seed })`: called right after start; plays the drill whole by keys and returns once the game
    shows the drill complete. Wet and dry plays the drill at both of its wetness values, 0.4 and 1.0, driving at
    each for at least a second.
  - `RESET = { key, pad }`: the door control names of the yard's Reset on the keyboard and on the pad, the game's
    own bindings from data. At the wheel its pad press may not be one VERB-BOOK gives another act there (Y gets out,
    B the handbrake, RT, LT): "no input does two acts in one context".
  - `farestop.mjs` also exports `sides(door, { seed })`: called after default on the same page; by keys, it gets
    Frank out and in again so that, with default's run, he has got in at least twice, once by each side of the cab,
    and out at least once, each by the getin row's own keys (E at the door, F to get out).
  Drivers speak only through the door, navigate by cues, never tick counts, press only mapped keys (heading 2). They
  tick by `{ steps }`, never by a frames call: the oracle splits step ticks to time getting in and out and to read
  the mix.
- The Labs menu drawn as a page element marked data-door="panel" naming "Labs" and the Driving yard; the yard's drill
  list drawn as a panel naming "Driving yard" and its six drills: Corners, Handbrake, Wet and dry, Chase, Fare stop,
  Quay edge (6.11.3).
- Each drill shows, when it is done, a panel naming the drill and one of the words complete, completed, done or
  finished.
- While a drill runs, Reset shown as words (a prompt or a panel naming Reset). Reset puts the cab back at the drill's
  start place and heading within 6 steps (100 ms), Frank at the wheel, and the same input then gives the same track.
- The drive log, `window.LEDGER.driveLog(from)`: the cab's rows from index `from` on, kept from launch (Reset does
  not clear it), one row a logic step while Frank is at the wheel: `{ step, drill, wetness, grip, gear, mph, change,
  rock }`. step: the logic step counter after that row's step, counted from launch (the first row after a launch that
  steps once carries 1; the counter the door's frames call answers, set to 0 by launch); drill: the drill's id
  (LAB-DRIVE-CORNERS and so on) or null outside a drill; wetness: the road's one wetness value under the cab, the
  weather's own (LEDGER.G.weather.wet); grip: the factor for that wetness that the cab's tyre forces are multiplied
  by in that step, taken from the tyre model's own value, never worked out beside it (a second copy is a fault,
  BUILD-METHOD 4.12); gear: the gear engaged; mph: the cab's speed; change: true on the first step of a change
  between two forward gears (never into or out of reverse);
  rock: the body rock's control value in degrees in that step (0 when none). A test read like C6's wet(): no driver
  calls it.
- Sounds: the engine carries source.ledgerSound = `car_engine`, and each gear change is heard under `car_gear_dip`
  for its length (data/sounds.json rows; 5.5.5's Data line). car_gear_dip is a control row (it bends the engine's
  note and the body's pitch), so it has no output of its own: the change is made audible on the engine's own chain,
  through a node that carries only the engine during the change and is marked car_gear_dip, or as a sound of its
  own so named. While a change carries the engine under car_gear_dip, the engine counts as heard (O4).
- `window.LEDGER.saveText()`, as now (main.js, saving.js): the save text O5 compares, holding the cab's record.
- Frank's record (monitor-paths frank) keeps `inCar` true from the moment he is seated to the moment he is out, and
  the cab's record (monitor-paths vehicles.car) its place in `x` and `z` and its heading `ang` (forward along
  x = sin(ang), z = cos(ang)), as now.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | in every drill's run by keys, both seeds: a panel carries Labs and the Driving yard; a panel names the Driving yard and the six drills; no press came by pad; no page error | B3 Finish "the six drills"; 6.11.1 (five labs); 6.11.3 (six drills); heading 2 "Every menu ... works by keys alone" |
| O2 | each of the six drills, both seeds, once by keys and once by the pad (every press the game got a pad press): start returns with Frank in control, the drill's done panel seen, FAULTS empty, no driver or page error | B3 Finish "the six drills whole by pad"; 6.11.3 Standard and Test B; 6.11.1 Standard ("by pad alone and by keyboard and mouse"); FINISH-1 section 3 "Every lab" |
| O3 | Wet and dry, both seeds, by keys and by pad: every logged row of that drill with the cab moving (over 1 mph) has grip within 0.01 of 1 - 0.31 x wetness; at least 60 such rows (a second) at wetness 0.4 (grip 0.876) and at 1.0 (grip 0.69); the log's wetness equals the weather's within 0.001 at every step both are read | B3 Finish "logged grip within 0.01 of 1 minus 0.31 times wetness, at 0.4 and 1.0"; 6.11.3 (grip rule; wet and dry at 0.4 and 1.0; Test S); light-weather.json wet_road.grip; FINISH-1 section 3 "Driving yard"; REVIEW-13c M4 |
| O4 | Corners started, both seeds, the oracle's own drive (throttle 240 steps from rest, brake 60, then rest), the mix read every 2 steps and, after a logged change, each of the next 6 steps after 25 real ms: at least one gear change logged; every logged change followed by car_gear_dip present in the mix within 6 steps; no dip heard whose first read has no change in the 30 steps before; car_engine heard at every read while the throttle is held; the log's rock above 0 within 30 steps of every change; FAULTS empty. And in every drill's run by keys (mix read every 5 steps): every logged change with a read in the 15 steps after it heard within them, at least one change among them | B3 Finish "each gear change heard by mix()"; 5.5.5 and SND-09 (a manual's change made by the game, 0.45 s, the body rock at each change; Test A "the body rock value is present at every change"); sounds.json car_gear_dip, car_engine; 6.6 (100 ms) |
| O5 | Corners started by its driver, both seeds, then the oracle's recorded input (throttle, steer, handbrake, brake, throttle again: run.mjs RECORDED) pressed at fixed steps from the start through the frames call (fps, untilSteps at each press), to the start's step plus 600, at 30, 60 and 144 frames a second: each run reaches exactly 600 steps; the save text (LEDGER.saveText(), its real-time "at" dropped), the cab's and Frank's places and heading, the logged gears and changes all identical across the three; the save changed over the run; the cab moved more than 5 m; at least one gear change; Frank still at the wheel; FAULTS empty | B3 Finish "the same recorded input, its gears included, ends in the same saved state when the step counter reaches 600 ... at 30, 60 and 144 frames a second (B2's door frames call ...)"; 6.11.3 Test S; 8.11.2 |
| O6 | Fare stop, both seeds, by keys and by pad (default then sides): every entry seated 90 to 150 steps (1.5 to 2.5 s) after the getin press that began it; every exit on foot under 120 steps (2 s) after its press; the cab moving (0.1 m) within 60 steps (1 s) of the later of seated and the first drive press; at least two entries, one from each side (Frank 0.3 m or more across the cab's centre line at the press), and one exit in each run | B3 Builds 1.2.3, verb:getin; 1.2.3 Standard and Test S ("enter and exit timed from both sides"); VERB-BOOK getin; COVERAGE-1.csv 1.2.3 ("the fare-stop drill") |
| O7 | Corners started, both seeds, by key and by pad: Reset shown; 240 steps of fixed input move the cab more than 2 m; Reset's one press puts the cab within 0.01 m and 0.001 rad of its start, Frank at the wheel, within 6 steps; the same 240 steps again give the same track relative to the start (every 30 steps, to the millimetre); FAULTS empty | FINISH-1 section 3 "Every lab ... Reset gives the same start"; 6.11.1 (Reset at once, one press on the pad and one key); COVERAGE-1.csv lab twins "Reset mid-drill"; 6.6 |

The oracle's own guards, not taken from a source (each well clear of a working build's values, each failing only a
broken one): the cab "moving" at 0.1 m; Frank on a side at 0.3 m across the centre line; a press that began an entry
or exit at most 4 s before it; the cab moved more than 5 m (O5) and 2 m (O7) so a run proves something; tracks
compared to the millimetre; Corners' 30 m of clear road, which the oracle's own straight drives need (a decision
line for the builder if the yard cannot give it). O5 runs Corners alone and from the drill's start, not from launch:
B3's Finish names "the same recorded input", not every drill (6.11.3's Test S says "each drill"; the reading is
recorded in OPENING.md). Exits are timed but not by side: the seat he leaves from may fix his side.

Not checked here, and why. The blocked door that never traps (1.2.3 ER-DRIVE-07) and forcing a locked parked car
(1.2.10, light in stage 1) need a placed obstacle or a locked car the six drills do not hold; they are S02's twins off
the path (COVERAGE-1.csv) and verb:force's at C33. The boot seen by a watcher (GV-01) needs a watcher, and a lab is
outside the story with no one in the town holding what is done there (6.11.1); it is C11's and C15's (verb:put,
verb:boot). The engine note's frequency within 5% of the engine speed (SND-08), the change's drop of 15 to 25% for 0.1
to 0.25 s and the change count over a 0 to 50 mph drive (SND-09 Test A) need a frequency read mix() does not give and a
straight longer than a yard drill promises; they are judged by ear (5.5.5 Test H) and at the gate. The tyre squeal
from 80% of grip and the horn's 60 m reach (5.5.5) are not in B3's Finish. The driving gate's seven checks and the
drives' M1 to M10 bands are the Reads' method (the drills reuse their controllers, gains and end conditions), not
B3's Finish; 6.11.3 says the gate's rules "are written in no source" until item 14 names them. A car that hurts and
never kills (his rulings of 17 and 18 Nov) has no one to hurt in a drill; the chase's police car is judged whole by
O2. No rule used only in a lab is audited at green (the reverse trace, 6.11.1).

## Red at the opening, and calibration (15 Dec, the B3 opening job)

On stage-1-build 75deea06 with stage-1-wip/B1 52aaf1f1 merged locally (build f9eaf2e668c4, the ready-made start
matching its manifest), both seeds: O1 to O7 red, "no driver at test/drivers/lab-driving/<drill>.mjs".

With scratch drivers outside the commit (each opens Labs and the walking lab's first drill by keys, then seats Frank in
the head's cab on open road through the page; the fare stop's sends E and F and makes their effect at once, as the
head's carKey does; for O3 a scratch drive log carrying the head's own grip rule), both seeds, measured against each
threshold:
- O1 red on its own capability: the Labs panel reads "Driving yard (not built yet)"; no panel names the yard with its
  six drills.
- O2 red on its own capability: 24 runs (six drills, two seeds, keys and pad) started in control with FAULTS 0 and no
  page error; done panel 0 of 24. Mended before landing: B1's Labs menu says "Nothing done here is a deed" beside the
  yard's name, which read as a done panel in every run; the done panel now names its drill, fewer than three drills,
  and leaves that sentence out (checked both ways on the records).
- O3 red on its own capability: grip 1.000 at wetness 0.4 (169 and 173 rows; threshold 0.876 within 0.01) and 0.720
  at 1.0 (7 and 117 rows; threshold 0.690); the log's wetness against the weather's: 0 mismatches, so the probe hears.
- O4 red on its own capability: the own drive moved the cab 44.786 m with no change logged and car_engine in no read
  (the head's engine is unnamed). The positive half (car_gear_dip within 6 steps of a change) has never been seen.
- O5: at 30, 60 and 144 fps one save text (57,928 bytes seed 1990, 58,188 seed 20261207), the same end (5.2341,
  16.5007, heading -2.763, at the wheel), 600 steps reached, frames 300, 600 and 1,440 (threshold within 11 of 10 x
  fps), moved 20.93 m (threshold 5 m). The determinism half passes on the head's cab and stands as a guard; red only
  for no logged gear change.
- O6 red on its own capability: seated 1 step after the getin press (threshold 90 to 150), from both sides (across
  -1.6 and +1.6 m; threshold 0.3 m); out 1 step after its press (under 120: passes); moving 38 steps after the drive
  press (within 60: passes).
- O7 red on its own capability: the cab moved 20.968 m (keys) and 20.945 m (pad; threshold 2 m); after the walking
  lab's Reset (R, pad Y) it stood at its parked place, 0.000 m from the scratch start but turned 3.142 rad (threshold
  0.001), and the second track differed.

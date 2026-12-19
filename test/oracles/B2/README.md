# B2 oracles: The cab

Written by the verifier opening B2 ahead of the build (the opening job of 15 December 2026, from
production/lane/openings/OPENING-BRIEF.md with STEP = B2), from STAGE-1-PROMPT heading 5 B2 (Builds 1.2.1 1.2.2 FIT-G2
4.6.1 INV-26 verb:drive; Reads 8.11.2, data/vehicles.json and tune.json, quay-run CAR.md and README.md, src/qr/camera.js,
tools/lane/driving-gate/README.md, DRIVING-ROUND4-FINDINGS.md; Proves lab-driving; Finish; Routes P R), the parts by
part.py (1.2.1, 1.2.2, FIT-G2, 4.6.1, INV-26, 8.11.2; verb:drive has no part, its row is data/verbs.json "drive"),
COVERAGE-1.csv's B2 rows (driver folder test/drivers/lab-driving/; twins "of S02 off the path"), EARLIER-WORK.json's
entries serving B2 (QR-CAR with its floor, QR-CAM, QR-GATE) and harness/door-contract.schema.json. Read-only to the
builder from "B2 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the cab as the study's car in the Labs' Driving yard is a capability the build has not
made. On the head the Labs menu (B1, not yet green) lists the Driving yard as not built; the game's one cab (LEDGER.G.car)
drives on the study's physics (src/qr/cab.js) but in the prototype's frame, away from the Hook as drawn, with no cab mesh
drawn where it stands, and src/qr/camera.js is in the game but unused. Reuse: QR-CAR (carmodel.js and CAR.md; floor of
four pictures), QR-CAM (src/qr/camera.js) and QR-GATE (the driving gate and its round 4 findings); the step block names
all three. QR-CAR's floor is O5's comparison and check 8's.

Run: `node test/oracles/B2/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207. O1 to O4 and O7 decide by machine; O5 and O6 have a judged half (the blind judge,
tools/lane/build/blind_judge.py, or the verifier when it exits 3) named by B2_LOOK_VERDICTS and B2_AX11_VERDICTS. The
pictures go to B2_KEYFRAMES (default build/artifacts/keyframes/B2) and B2_AX11 (default build/artifacts/ax11/B2).
--route is the verifier's second route at check 3 (pick: harness/perturb.mjs pickRoute(['P', 'R'], seed)): P carries the driver's start by the stubbed pad in O2's three runs
(O1's pad half is route P every time); R adds O2's reload twin (a save at a mark picked by seed in steps 395 to 415 of
the drive, where every key is up and the brake has held the cab 90 steps, 60 more steps of the input, the save
restored, the drive played again from the mark: the same end state as the plain run). The whole run takes about 40 minutes; --only runs a part. B2_CALIBRATE=1 is the verifier's scratch
switch (it hands the page to a scratch driver for calibration on a copy that has no yard); it is never set in a
deciding run.

## What the builder owes these oracles

- One driver, `test/drivers/lab-driving/cab.mjs`, exporting `start(door, { seed })`: handed the door after launch, at
  the title, it opens Labs from the title screen, then the Driving yard, by keys alone (Enter or arrows, steering by
  what the screen shows, never by tick counts; it never calls launch or restore), and returns with Frank in the cab's driving seat at the yard's start,
  the cab at rest and control his (control() says movesFrank). It never drives. Route P carries its presses by the pad.
- The Labs menu's Driving yard entry built at B2 (6.11.1: the menu lists it; its drills are B3's 6.11.3), opening on
  the cab. The menu panel drawn with "Labs" and "Driving yard" in its words (as B1's oracles read it).
- The yard's start: the cab on open, level road at height 0 (the Hook's ground, src/qr/world.js) with at least 80 m
  clear ahead and 40 m clear to each side, so the oracles' fixed drives (four seconds of throttle with a right turn,
  then the brake; O2's ten seconds), at 1.2.1's quickest game-set car (0 to 30 mph in 3.0 s), meet no wall, post or
  car (the reviewer's estimate: about 50 m ahead and 27 m to the right at most).
- The cab is the game's one cab, LEDGER.G.car (INV-26: cars, 1, the S02 cab), the record the monitor channel reads
  (harness/monitor-paths.json vehicles.car); its x and z are its place in the frame the harness's camera() and
  boxes() read (as on the head, where the camera at rest reads 5.8 m from that place). No second cab and no mirror of
  it (the second-copy rule).
- Keys: W drives, S brakes, A and D steer (verb:drive). Pad: the right trigger drives, the
  left trigger brakes, the left stick steers (verb:drive; the door's stubbed pad PadRT, PadLT, PadStickL).
- The game's own save text, `LEDGER.saveText()`, carries the cab in the yard as a save would (G.car is among the save's
  keys); its one wall-clock field "at" is left out of every comparison. For route R, the door's save and restore in the
  yard carry the cab whole (the study Vehicle's state as well as G.car's, so the drive after a restore is the drive
  without one) and land back in the yard with Frank at the wheel; a save writes nothing of its own into the save text.
- The door's frames call (src/door.js, game code): a call carrying both steps and frames is refused and runs nothing;
  a frames call whose untilSteps is already met runs no step, banks nothing and answers by the contract (the contract's
  frames answer reports at least one frame, so a refusal {ok: false, error} fits, or a frames answer with the counter
  unchanged if a frame was shown without banking).
- The cab's camera is the study's ChaseCam (src/qr/camera.js) made by the game's own code, with src/qr/camera.js,
  src/qr/params.js and src/qr/vehicle.js (but for its one marked "LEDGER:" import line) as the study's files are, the
  cab stepped by the study's Vehicle at a 1/120 s step, and no second chase camera class in src/.
- The cab drawn at its place: the study's car (QR-CAR, carmodel.js), a shown mesh whose box is a car's size (3.3 to
  5.5 m long on its long side, at least 1.4 m on its short side at any heading, its top 1.2 to 2.1 m up) centred
  within 1.5 m of LEDGER.G.car's place.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | both seeds, by keys and by the pad (the driver's start by route P, then the oracle's own pad presses): the start returns in the cab with control; the Labs menu with the Driving yard seen; the oracle's fixed input (W 240 steps, D for the last 60, then S 300 steps) moves the cab more than 10 m in the first 180 steps, turns its track more than 15 degrees (heading over steps 150 to 180 against 230 to 240), has it faster than 6 m/s when the brake goes on and slower than 0.5 m/s at some sample in the next 300 steps; the key run had no pad press, the pad run's start no key press; FAULTS empty; no page error | verb:drive (keys "W A S D", pad "left stick steers, RT drives, LT brakes"; COVERAGE-1 "reachable by pad and keys"); Proves lab-driving; 6.11.1 (the Driving yard); 1.2.1 ("the pad is analogue"; 0 to 30 mph in 3.0 to 4.5 s; braking from 30 mph in 8 to 11 m); INV-26 |
| O2 | both seeds: the cab started three times, the recorded input (INPUT in b2lib.mjs: throttle, a right turn, the brake, away again turning left; W A S D only) played for 600 logic steps from the cab's start by the door's frames call at 30, 60 and 144 fps, each press applied when the counter reaches its step, the last call stopping on it: the game's save text (less "at") the same SHA-256 in all three; the start's step count the same; frames 300, 600 and 1,440 within 2; the cab moved more than 20 m; a still run (no press) ends in a different save text, so the cab's moves are in it; FAULTS empty; no page error. Route R: the reload twin ends in the same save text | B2 Finish ("one seed and one recorded input, applied at the same logic step, end in the same saved state (the game's save text) when the step counter reaches 600 logic steps played as 10 real seconds at 30, 60 and 144 frames a second"); 8.11.2 Standard and Test |
| O3 | both seeds, from the title (no driver): (a) ten frames calls of 144 frames at 144 fps answer the counter 60, 120 ... 600 (within a step), then 144 calls of one frame run 0 or 1 step each and 60 in all; (b) after 100 frames at 144 fps, a frames call with untilSteps equal to the counter and one with untilSteps 1: each answer keeps the contract, runs no step, and the next 100 frames answer the same counter as a launch that made neither call; (c) a frames call that also carries steps is refused ({ok: false, error}), runs no step and banks nothing (the same control) | B2 Finish "Door check: a 144 fps frames call with a true step accumulator, a frames call when untilSteps is already met, and a frames call that also carries steps"; door-contract tickArgs and tickAnswer; 8.11.2 |
| O4 | both seeds: the cab still 120 steps at the start, then the game's camera (camera()) 5.0 to 6.5 m from the cab's place, 1.6 to 2.0 m up, its horizontal field of view 75 to 83 degrees (from the vertical camera() gives, at the 16:9 viewport; amended 19 Dec 2026, below); through O2's input every 10 steps, the horizontal field of view inside the band for the speed then (75 to 83 at rest, 80.5 to 88.1 at 30 mph, 88.1 to 98.1 at 60, straight between), never inside a solid box (A4-O4's reading), and on the first straight at more than 5 m/s the camera behind the cab's travel within 25 degrees (at least 3 samples); FAULTS empty | 1.2.2 Standard M10 and How it works ("about 5.8 m back (band 5 to 6.5 m) and 1.6 to 2.0 m high"; "60 to 65 degrees at rest, 64 to 70 at 30 mph, 70 to 78 at 60"; "never enters a wall, a car or a post"); B2 Reads (src/qr/camera.js, "the cab's camera is it") |
| O5 | both seeds, the cab at rest at the start: the machine half, a car-sized mesh drawn at the cab's place (boxes(); the world-axis box's long side 3.3 to 5.5 m, short side at least 1.4 m, top 1.2 to 2.1 m), and a keyframe set (harness/keyframes.mjs) of four fixed views at its corners (front and rear, both sides, 6 m out, 1.5 m up, its heading from the camera behind it) and the game's own camera, every machine screen passed; the judged half, the blind judge with QR-CAR's floor (`--floor production/previews/look-quay-run-car`, its four quay-run-car-own corner pictures): keyframe_rubric.py accepts the record and its floor comparison passes, the standard being the study's own car (CAR.md: the lofted body, glass seen through to seats and wheel, mirrors, wipers, a readable invented plate), no real make or badge, the firm's roof sign and plate (4.6.1), at least as good as the floor | B2 Reads (CAR.md: "the cab's look starts from the study's own car"); EARLIER-WORK QR-CAR; 4.6.1; heading 4 check 8 |
| O6 | both seeds: six frames of the cab (three fixed views: side on from 12 m, front corner from 10 m, behind and above from 14 m; three of the game's camera during O2's input at steps 120, 270 and 480), each put through C5-O8's protanopia, deuteranopia and tritanopia simulations, none flat or near black; the judged half: a fresh reviewer told only that a cab is in each picture names it in every frame and simulation ({frame, sim, cab: {named: true, where, how}}, how saying the shape and light it reads by) | B2 Finish "From C5 (LOOK-FIRST-1): the cab distinct by shape and light through AX-11's three colour-blind simulations, a fresh reviewer naming it"; AX-11 Standard and Test |
| O7 | the code read: src/qr/vehicle.js (less its marked import line) and src/qr/params.js as the study's; src/qr/camera.js as the study's; a src/ file makes the study's Vehicle and names its 120 a second step; a src/ file other than camera.js makes the ChaseCam; no other chase camera class in src/ | B2 Finish "the driving study's car is the cab, at the game's 60 logic steps a second (the cab's own physics at 120 substeps a second inside it)"; B2 Reads "src/qr/camera.js ... the cab's camera is it, never a second one"; quay-run README.md |

Reading of the Finish: "when the step counter reaches 600 logic steps" is read as 600 steps of the recorded input from
the cab's start (the counter since launch reaching the start's count plus 600), since the driver's menus come first and
their length is the builder's; the start's count must be the same in all three runs, and the frames call stops on the
counter since launch as its contract says. O2 compares the save text whole (less "at"), so anything the frame rate
writes into the saved state fails it, not only the cab.

Thresholds of the verifier's own (first values, the sources giving a direction but no number): O1's 10 m, 15
degrees, 6 m/s and 0.5 m/s (each well inside what 1.2.1's game set implies: 0 to 30 mph in 3.0 to 4.5 s, braking from
30 mph in 8 to 11 m); O4's 25 degrees behind and its 5 m/s floor for reading it; the straight lines between M10's three
field-of-view bands; the frames slack of 2 and O3's slack of one step (a float's bank). All others are the sources'.

Not checked here, and why: verb:drive's handbrake (Space, pad B) is B3's LAB-DRIVE-HANDBRAKE; 1.2.2's "B: 40-minute
soak with no clipped frame" is the gate's soak, O4 holding the clip reading over O2's drive; INV-26's one cab is owed
above and O1 to O5 read only LEDGER.G.car; 1.2.1's game set M1 to M9 by drives D1 to D8 inside their bands, the handbrake and the wet
grip, and the clumsy-player gate's seven checks are B3's (its drills reuse D1 to D8's controllers and its Reads name the
driving gate); FIT-G2's 60 mph on the 420 m straights and the patrol's stop band need a 420 m straight and the patrol
car (B3's yard, C13, C7b); 1.2.2's lag of 0.1 to 0.25 s needs a step response the yard has no drill for, and the look
behind is the lookbehind verb, not in B2's Builds (O7 holds the study's camera, whose camLag is 0.17 s); 1.2.1's cold
start and cooling tick are the car's sound and belong with SND-GEARS and 5.5.5 at B3; the cab among the Hook's traffic
and its high-contrast edge are C1b's and C4's (COVERAGE-1 notes on 5.11.4, 5.12.1 and AX-11).

## Red at the opening, and calibration (15 Dec 2026, the opening job)

On stage-1-build's head (27efb853, build 5f6a5d317194, the ready-made start matching its manifest), both seeds: O1,
O2, O4, O5 and O6 red, "no driver at test/drivers/lab-driving/cab.mjs"; O3 and O7 red on their own (below).

Calibration on a scratch copy: stage-1-build's head with origin/stage-1-wip/B1 merged locally (never pushed; build
f9eaf2e668c4), with the ready-made start, and a scratch driver outside the commit (New game, then the cab's keys given
and Frank put by it and seated by F through the page, since the copy has no yard). Values measured beside each
threshold:

- O1 (the head's cab starts in the same place on both seeds, so a heading gives the same numbers on both): the probes hear a drive by
  keys and by the pad alike: 14.685 m in the first 180 steps heading north and 14.841 m heading south (threshold 10 m);
  the turn read 40.3 and 49.8 degrees (keys, pad; threshold 15) on the first input. Red on its own capability: no panel
  carries the Driving yard as a place to go (B1's menu lists it as not built); and on the head's street the cab meets a
  building inside four seconds whichever way it faces (0.408 m/s when the brake went on, threshold 6), which is why the
  yard's open ground is owed.
- O2: seed 1990 (heading north): 30, 60 and 144 fps all ended in save text 4fb911be727b (frames 300, 600, 1,440; the
  start 33 steps; the cab 23.029 m on; the still run d0c39f94be28, different); seed 20261207 (heading south): all three
  56ce37e1a713 (27.997 m; still 2f35c5493f8f). So the stepped clock and the bank already give one end at three frame
  rates on the head's cab: O2 is red at the opening only for the missing yard and driver, and stands as the guard of the
  Finish line. Noise: of 17 runs of seed 1990's 60 fps drive, one (the first) ended in 63041f053413, the other 16 in
  4fb911be727b; its text was not kept, so the cause is open. Four more runs, each the first of a fresh process (the case
  that diverged), ended in 4fb911be727b. Owed: the verifier taking B2 in runs O2 five times on the build's first green
  candidate, keeping every text, before it trusts a pass or a fail (OPENING.md). A planted fault (present() adding to a saved
  counter once a frame, on a third copy) gave three different texts (e2f42200, f609bb75, 7cc51363): O2 hears the frame
  rate in the saved state.
- O2's route R twin, seed 1990 (mark 409 by pickMark): the door's save (87,575 bytes) and restore both answered ok, but
  the drive after the restore ended in e8faba0a88dd against the plain 4fb911be727b: on the head a save and load in mid
  drive does not carry the cab whole. Red on its own capability when R is the route picked.
- O3, both seeds: (a) passes on the head (60, 120 ... 600; one-frame steps 0 or 1; 60 in a second), kept as the
  regression guard of the 144 fps bank; (b) red on its own capability: both calls answered {ok: true, frames: 0,
  steps: 41}, which the contract's frames answer (at least one frame) refuses; no step ran and nothing was banked (83
  after, as the control's 83); (c) red on its own capability: the call with steps ran its 10 frames (counter 41 to 51,
  then 93 against the control's 83).
- O4, seed 1990 (north, the scratch seat): rest 5.800 m back (5 to 6.5), 1.801 m up (1.6 to 2.0), 62.021 degrees
  (60 to 65); to 24.6 mph with no field-of-view sample outside its band, never inside a box, 0 to 0.02 degrees off
  behind (25). The head's cab camera already reads the study's numbers (camDist 5.8, camHeight 1.8, camFovRest 62), so
  O4 is a regression guard for M10; that the camera is the study's ChaseCam is O7's. Seed 20261207 (south): red, the
  camera inside a building's box at 4.75 m up in 41 samples after the cab met the building: a true clip, and the probe
  hears it.
- O5, seed 1990: five keyframes taken, every machine screen passed, but red on its own capability: no car-sized mesh
  at the cab's place (4.1, 37.4); the fixed views and the game's own camera show open ground and the town far off, no
  cab. The same boxes() read finds the street's parked cars (4.3 by 1.7 m, 1.39 m high, 15 of them), so the probe hears
  a drawn car. Judge owed.
- O6, seed 1990: six frames and their three simulations taken, none flat or near black; no cab in them on the head.
  Judge owed.
- O7: vehicle.js, params.js and camera.js as the study's; src/qr/cab.js makes the Vehicle and steps it at 1/120 s;
  red on its own capability: no src/ file makes the ChaseCam.

## Amendment of 19 December 2026 (hb-20261219-0310-verify, at B3f's check)

O4's field of view follows his pick of 18 Dec 15:10, which B3f's Why carries: "the car's field of view at rest from the
footage band (75 to 83 degrees, about 78; the driving sheet's M10 row ... and its test changed together, the widening
with speed kept in proportion)". At rest the band is his, 75 to 83; at 30 and 60 mph M10's bands (64 to 70, 70 to 78)
times 78/62 (his about 78 over M10's 62 at rest), 80.5 to 88.1 and 88.1 to 98.1, straight between. Distance, height,
the clip reading and the behind reading are unchanged. B3f's build (B-229) reads 78 at rest, 84.3 at 30 mph and 93.1
at 60, inside. The sheet itself (production/research/lane/FEEL-TARGETS-DRIVING-2026-11-17.md, M10) is the advisor's
to change; this is only its test.

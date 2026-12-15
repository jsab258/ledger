# B3 The driving yard: opened ahead of the build

Opened 15 December 2026 (about 20:45 to 22:30 Swiss time) by the opening job (OPENING-BRIEF.md, STEP = B3), the work of
build/briefs/verify.md "Open a step" with its oracles written here instead of to stage-1-build. Model: claude-opus-5-5.
The advisor lands test/oracles/B3/ from this folder on stage-1-build under the build's lease, commits "B3 tests red" and
adds the audit line below to build/DECISIONS.md. B2 (the cab) was opened at the same time by another session; its
opening is in production/lane/openings/B2/ and was read before this one was finished.

## The ready-made start

Read (the 13 art files of the prototype's page, one Artifact read) and assembled with ready_start.py: "ready-made start
matches its manifest" (exit 0).

## The mark

"first, Fable": checked and right. The Driving yard's six drills, grip following the one wetness value, gear changes
heard, getting in and out timed and a yard Reset are a capability the build has not made. On the head with B1's branch
merged, B1's Labs menu lists the Driving yard as "(not built yet)"; getting in is instant (player.js carKey sets inCar
on the press); the cab's grip follows the study's three weather steps (src/qr/world.js: grip 1.0 at wetness 0.4, the
study's wetGrip 0.72 at 1.0); the engine is heard but unnamed and no gear change is named. Reuse: EARLIER-WORK.json
serves B3 with QR-GATE, QR-DRIVES, QR-SOUND and QR-CHASE, none with a floor (check 8 has nothing to compare); the
step block names all four (reuse_check.py: REUSE OK).

## The oracles

Seven, in test/oracles/B3/ (README.md names each one's source line and the builder's debts): O1 the Driving yard
and its six drills in the Labs menu, by keys; O2 each drill whole by keys and by pad; O3 the logged grip within 0.01
of 1 - 0.31 x wetness at 0.4 and 1.0; O4 each gear change heard by mix() as car_gear_dip, the engine as car_engine,
the body rock at each change; O5 the same save text, places, gears and changes at 30, 60 and 144 frames a second
after 600 steps of one recorded input with its gears; O6 getting in 1.5 to 2.5 s from either side, moving within 1 s,
out under 2 s (the fare stop); O7 the yard's Reset by key and pad. The drive log (LEDGER.driveLog) is the one new
read the builder owes; it carries grip, gear, change and rock from the cab's own model.

B3 against B2's block: the oracles take from B2 only what B2's block and its opening promise: the Driving yard entry
opening on the cab, the cab as LEDGER.G.car on the study's physics, LEDGER.saveText() carrying it, the door's frames
call. B3's drill drivers share test/drivers/lab-driving/ with B2's cab.mjs.

## Calibration

Head: stage-1-build 75deea06. Scratch copy: that head with stage-1-wip/B1 52aaf1f1 merged locally, never pushed (build
f9eaf2e668c4), the ready-made start, both seeds. Scratch drivers outside the commit (the copy has no yard): each
opens Labs and the walking lab's first drill by keys, then seats Frank in the head's cab on open road through the
page (as B2's opening did); the fare stop's scratch driver sends E and F through the door and makes their effect at
once, as the head's carKey does; for O3 a scratch drive log carried the head's own grip rule (world.js and vehicle.js)
so the judge could be seen to separate (without it every oracle that reads the log is red for "no drive log").

| Oracle | Seed | Value | Threshold | Red for what |
|---|---|---|---|---|
| all | both | no driver (first run, before the scratch drivers) | a driver at test/drivers/lab-driving/<drill>.mjs | no driver, no yard |
| O1 | both | the Labs panel reads "... WALKING AND CAMERA Driving yard (not built yet) ..."; no panel names the yard with its six drills | a panel with the Driving yard and Corners, Handbrake, Wet and dry, Chase, Fare stop, Quay edge | no drills in the yard (B3's own); the yard's entry itself is B2's |
| O2 | both, keys and pad, 24 runs | start in control 24 of 24, FAULTS 0, page errors 0; done panel 0 of 24 after the mend below | a done panel naming each drill | no drill exists |
| O3 | both, keys and pad | at wetness 0.4 grip 1.000 (169 and 173 rows), at 1.0 grip 0.720 (7 and 117 rows); the log's wetness against the weather's: 0 mismatches | 0.876 and 0.690 within 0.01, 60 rows at each | grip follows the study's steps, not the one wetness value |
| O4 | both | own drive: cab moved 44.786 m, no change logged, car_engine absent from every read (the engine is unnamed); drill runs: no change | at least one change; car_gear_dip within 6 steps; car_engine at every read | no named engine, no named change (and, on the head, no drive log); the positive half (a dip heard) has never been seen |
| O5 | 1990 | 30, 60, 144 fps: one save text (57,928 bytes), the same end (5.2341, 16.5007, heading -2.763, at the wheel), 600 steps, moved 20.93 m, the save changed; frames 300 / 600 / 1,440 in 10 segments | identical; frames within the segments plus one of 10 x fps; over 5 m; at least one change | the determinism half passes on the head's cab and stands as a guard; red only for no logged gear change (B3's own) |
| O5 | 20261207 | the same three ends, one save text (58,188 bytes), moved 20.93 m, frames 300 / 600 / 1,440 | as above | as above |
| O6 | both, keys and pad | entries seated 1 step after the press, from both sides (across -1.6 and +1.6 m); exits 1 step after the press; moving 38 steps after the drive press | 90 to 150 steps; under 120; within 60 | getting in is instant on the head |
| O7 | both, key and pad | moved 20.968 and 20.945 m; after the walking lab's Reset (R, pad Y) the cab stood at its parked place, 0.000 m from the scratch start but turned 3.142 rad, and the second track differed | within 0.01 m and 0.001 rad; the same track | no yard Reset |

Mends made in calibration: O2's done panel was read as seen in every run, because B1's Labs menu says "Nothing done
here is a deed" beside the yard's name; the done panel now names this drill, names fewer than three drills and does
not count that sentence (checked both ways on the records). O5 and O7's scratch placements were moved to open road
after a first placement left the cab 4.66 m in 10 s against a wall (the oracle's 5 m guard caught the scratch seat,
not the game), which is why the README owes Corners a clear straight. O6's first scratch run had E open a scene in the
walking lab, which no part of getting in does; the scratch driver kept the lab from acting on the press.

Which reds come from B2's missing cab: none measured. The head's cab already drives on the study's physics, its save
text carries it, and O5's three frame rates already end alike on both seeds. What B3 needs of B2 and the head lacks
is the Driving yard opening on the cab: every drill driver's start goes through it, so until B2 is green O1 to O7
cannot pass whatever B3 builds. B2's opening found route R's save and load not carrying the cab whole on the head;
B3's route R runs are judged whole only (O2) and never timed, for that reason and because a lab is outside every save.

## What is owed

- Runs: no oracle has been seen to pass, since no yard exists; each probe was heard on the scratch seat (positions,
  headings, the save text, the frames call, the trace's wetness, the getin timings and sides, the mix). The full run
  on both seeds with the real drivers is owed to the verifier taking B3 in (about 60 minutes).
- O4's positive half: a car_gear_dip heard within 6 steps of a logged change has never been seen, since the head names
  no change. The verifier taking B3 in looks at O4's reads on the first candidate before trusting a pass or a fail.
- O5 noise: B2's opening saw 1 of 21 runs at 60 fps end differently (cause open). The verifier taking B3 in runs O5
  three times on the first green candidate, keeping the save texts, and diffs any that differ before it trusts a pass
  or a fail; a difference is a finding against the build, never a reason to loosen O5.
- Route P at check 3: harness/perturb.mjs's route P carries foot keys only (W is the left stick forward, Space has no
  pad press), so it cannot carry a driver at the wheel. B3's own pad run and its --route P use VERB-BOOK's drive,
  horn, look-behind and getin rows inside b3lib.mjs; B2's route P at check 3 meets the same gap. A harness amendment
  giving perturb.mjs the cab rows would serve both (the advisor's or a verifier's, with an audit line).
- B2's opening asks B3 to carry 1.2.1's game set M1 to M9 (the drives D1 to D8). B3's Finish does not name them and
  1.2.1 is B2's built part, so no B3 oracle checks them; the drivers reuse the drives' controllers as B3's Reads say.
  For the advisor: either B2 or B3 should own the M1 to M9 bands before stage 1's finish, or they stay a gate item.
- Readings the advisor may overturn: O5 runs Corners alone, from the drill's start (B3's Finish names "the same recorded
  input"; 6.11.3's Test S says "each drill"); the Corners straight of 30 m is the oracle's need, below B2's 80 m;
  exits are timed but not by side.

## The fresh reviewer

A fresh subagent read the oracles against the step block, the parts, VERB-BOOK, the sound rows and the earlier
oracles, and made 15 findings (2 must-fix). Fixed once: --route now adds the second route's runs beside the runs by
keys instead of replacing them; the mix is judged on presence, and after a logged change the oracle's own drive waits
25 real ms before each of the next 6 reads (the mix samples on real time); the log's step counter defined (after the
step, from launch); O5 counts frames against 10 x fps; the pad run maps C (look behind) and the drill's Reset, sends a
key's release the way its press went and lets go of the stick when Frank is seated or out; seat changes with no getin
press are listed apart, not timed; a change means between forward gears and the own drive brakes 60 steps only; the
engine counts as heard while a change carries it; car_gear_dip, a control row, is owed as a node on the engine's
chain; the rock is tested by its size; saveText, step ticks and the car's x and z added to the debts; the oracle's own
guards labelled. Kept as written: O5's scope and the exits by side (recorded above).

## The audit line for build/DECISIONS.md

Audit, 15 Dec 2026, the B3 opening job (opened ahead, landed by the advisor): B3 tests red with seven oracles in
test/oracles/B3/ (O1 the Driving yard's six drills in the Labs menu; O2 each drill whole by keys and pad; O3 the logged
grip within 0.01 of 1 - 0.31 x wetness at 0.4 and 1.0; O4 each gear change heard by mix() as car_gear_dip with the
engine and the body rock; O5 one save text, place and gears at 30, 60 and 144 fps after 600 steps of one recorded
input; O6 getting in 1.5 to 2.5 s from either side, moving within 1 s, out under 2 s; O7 the yard's Reset). Red on
stage-1-build 75deea06 with stage-1-wip/B1 52aaf1f1 merged locally for no driver or drill (all), grip by the study's
weather steps (O3), no named engine or gear change (O4), instant getting in (O6) and no yard Reset (O7); O5's
determinism half passes on the head's cab and stands as a guard. Mends before landing: the done panel no longer read
from the Labs menu's "Nothing done here"; the fresh review's 15 findings fixed once. Owed: the full run with real
drivers, O4's dip seen heard, three kept O5 runs, and route P's cab rows in perturb.mjs.

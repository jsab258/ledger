# B2f oracles: the labs mended from the AI playtest

Written by the verifier opening B2f (run hb-20261217-1605-verify, 17 December 2026), from STAGE-1-PROMPT heading 5 B2f
(Builds, mends of B1 and B2: 1.2.1 1.2.2 6.11.1 6.11.2; Proves lab-walk and lab-driving, pieces; its Finish line; Routes
P R), B1's and B2's open findings (review 12 finding 1 on B1, review 13 finding 2 on B2) and the playtester's own
checks. Read-only to the builder from "B2f tests red" on (BUILD-METHOD 4.4).

Mark: first, Opus (share 0; the shares stay B1's and B2's).

Run: `node test/oracles/B2f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O7] [--quick]`. Two seeds, 1990 and
20261207, on the stepped clock. Every command that runs it starts with the key-clearing env -u of the verify brief.

## How it plays

1. The frozen AI playtester, pt/: a copy of production/lane/playtest from lane-2026-11 at f26deb5bf (his ruling of 17
   Dec: every lab played by the AI tester as if it were him), run with no model on each lab and seed, with B2f's own
   lists, checks/drive.txt and checks/walk.txt: the owner's lists less the lines on words naming keys and buttons,
   dots and dashes (B2f: "Not in this step: the words naming keys and buttons (B3b)") and less the judged looks, plus
   the get-outs on flat ground, a slope and a wall by pad and by keys, Frank's ground in the yard and a never-say line
   for the crash line. Its faults.json is read by fault kind. The verifier's check runs it whole; --quick (one pass
   at each edge, 35 s a drill's cues) is for scratch runs and calibration only.
2. The oracle's own plays (b2flib.mjs), for what the playtester does not measure: the brake lamps; each walking
   drill's picture and banner 120 steps after its frozen driver's start; the yard's Reset against data/verbs.json.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the driving run: no cab-under-ground (a wheel over 0.15 m under the drawn ground, each drawn wheel against its own ground at every drawn frame), cab-floating (all four drawn wheels over 0.6 m above it) or cab-off-ground (no drawn ground under any of the four), on both seeds; amended 17 Dec 2026 (B-215), below | B2f Finish "the cab's wheels within 0.15 m of the drawn ground on every slope and rise of the yard ... never floating"; 1.2.1 |
| O2 | no placeholder-slab (flat near-black faces over 0.2 m2 low at either end of the drawn cab) | B2f Finish "no flat near-black face low at the cab's ends" |
| O3 | no placeholder-boxes (three or more plain eight-corner boxes inside the glass line) | B2f Finish "no plain eight-corner box seen through the cab's glass" |
| O4 | no camera-ignores-stick, camera-ignores-mouse or camera-no-full-turn in the driving run (stick at rest and driving, all the way round; the mouse) | B2f Finish "the right stick and the mouse turn the camera all the way round the cab"; 1.2.2. O4b (own play): in the cab at rest the right stick up and down 1.5 s each moves the camera's height by at least 0.3 m, opposite ways; the stick right 1 s turns it at least 45 degrees, and 4 s after letting go it is back within 25 degrees of where it rested behind the cab |
| O5 | no cannot-get-out in the driving run (pad and keys, flat, slope, wall); O5b: the yard's Reset (data/labs.json drive_yard.reset) bound to no act at the wheel, on foot or always in data/verbs.json controls, by its key or its pad button; O5c (own play, a guard): the cab driven 5.8 m, then the yard's Reset by its pad button and by its key each puts it back within 1 m of where control was given within 120 steps. The playtester's own reset-wrong is not read for the yard: its reset step presses Triangle whatever the lab says (pt/lib/checklist.mjs reset) | B2f Finish "getting out by pad and by keys on flat ground, a slope and against a wall, Reset on a button that clashes with nothing"; 6.11.1 |
| O6 (regression guard) | no camera-in-solid in the driving run (the edges script backs away from every wall and building); passes already on the head (the full run, seed 1990), kept as a guard | B2f Finish "the camera never inside a solid when the cab reverses into a wall"; 1.2.2 |
| O7 | the yard by the frozen cab driver's start; at rest after 120 steps, then W 150 steps and S held 24: the picture while braking holds at least 150 more saturated red pixels (R 150 or over, G and B 90 or under, R at least twice G) than at rest | B2f Finish "the brake lamps lit while braking"; B2 finding 2 (review 13) |
| O8 | no too-dark or black-frame in the walking run (the playtester's own thresholds: 55% near black or mean brightness under 40 for three drawn frames); and O8b: each of the five drills 120 steps after its start, the picture at most 55% near black and mean luma at least 40 | B2f Finish "every street drill readable (the playtester's too-dark check passes)"; B1 finding 1 (review 12) |
| O9 | no frank-in-solid or cab-in-solid in either run | B2f Finish "no drill start inside a solid" |
| O10 | no camera-jump (over 4 m in one logic step while what it follows moved under a metre) in the walking run | B2f Finish "the re-centre drill without a camera jump"; 6.11.2 |
| O11 | no frank-under-ground or frank-floating in either run | B2f Finish "Frank's feet on the drawn ground" |
| O12 | no line "... is clipped by the cab" or "... is knocked down by the cab" on screen in the driving run (the yard has no people) | B2f Finish "no crash line about people out of sight in the yard" |
| O13 | each drill's banner as the page lays it out (innerText), 120 steps after the start: its name followed by a colon, or on a line of its own, before the cue | B2f Finish "the drill banner's name and cue separated" |

Each needs its runs read: a playtester run that wrote no faults.json fails the oracles that read it, never passes them.
Together O1 to O13 are the Finish's "The playtester's machine run on both labs finds none of these".

## Not checked apart

- "the body pitched and rolled with it" is read through O1's four drawn wheels: a rigid body drawn level, or tilted
  the wrong way, on a slope puts a wheel more than 0.15 m under the drawn ground or lifts all four once the slope
  passes about 1 in 9 over the cab's wheelbase; on gentler ground a level body is not told apart from a pitched one.

## Calibration (hb-20261217-1605-verify, 17 Dec 2026)

Head: stage-1-build 35aae7e93 (game build a8eaf200814a, the playtest's own "before" build). Branch: stage-1-wip/B2f
1e15a432c as it stands, not brought up to date (build 635e2067f611), with these oracles copied in for the run only.

Own plays, both seeds (the two seeds gave the same figures on each build):

| Oracle | Threshold | Head | Branch |
|---|---|---|---|
| O4b | height 0.3 m each way, turned 45 degrees, back within 25 | up 0, down 0, turned 0 (the stick moves nothing in the cab): red | up +1.74 m, down -1.22 m, turned 128.7, 4 s later 0.0: pass |
| O5b | no clash | Reset pad X clashes with key.strike and key.strike_heavy (X), key R with key.car_way: red | F4 and RB: no row at the wheel, on foot or always: pass |
| O7 | 150 more red pixels | 0 at rest, 0 braking: red | 0 at rest, 3,349 braking: pass |
| O8b | 55% near black, mean 40 | pace 86%/7.2, turns 80%/8.4, rooms 85%/4.3, recentre 82%/8.2 (doors 40%/65.3 passes): red | worst rooms 22%/52.4, doors 40%/65.5: pass |
| O13 | colon or own line | "Pace Walk slowly ...", "Turns Turn left ..." (the name its own inline element): red | "Pace: Walk slowly ...": pass |

The playtester, head, seed 1990, --quick (17 minutes): driving NOT YET with cab-under-ground (1,318 trips, first
0.16 m), placeholder-slab (rear 1.25 m2, front 0.63 m2), placeholder-boxes (6 boxes), camera-ignores-stick (0 and 9
degrees against 298 and 596), camera-ignores-mouse (0 and 1 degree), camera-no-full-turn, reset-wrong (Triangle left
the cab 45.4 m off) and frank-under-ground (1.14 m): O1, O2, O3, O4, O5 and O11 red. No camera-in-solid and no crash
line in the quick run: O6 and O12 are not yet seen red on the head (the playtest saw both in its full runs: old report
P39 and P40, drive P24 and P29); they are calibrated by the full runs, below.

The walking lab, head, seed 1990, --quick (16 minutes): NOT YET with too-dark (9 groups, 81 to 97% near black,
mean brightness 1 to 8), frank-in-solid (a lamp post, 7 trips) and camera-jump (7.3 m, 3 trips): O8, O9 and O10 red;
no frank-under-ground in the walking run (O11 is red on the driving run).

The full driving run on the head, seed 1990 (33 minutes, hb-20261217-1658-verify): NOT YET; the crash line "A man is
clipped by the cab and goes down ..." 42 times: O12 red. No camera-in-solid in the full run either: O6 passes on the
head and is kept as a regression guard (marked so above); the fault it guards was seen in an older playtest (old
report P39, P40) and is not reproduced by this one.

The branch, the playtester --quick, driving, seed 1990 (20 minutes, hb-20261217-1658-verify; stage-1-wip/B2f 1e15a432c
not brought up to date): NOT YET. Passing there: O2, O3, O6, O11, O12 (no slab, boxes, camera in a solid, Frank under
the ground or crash line). Still failing there, each to be settled before "B2f tests red" (a fault of the branch, or
an oracle reading wrong): O1, cab-under-ground 404 trips (first 0.15 m, the hand-off's own note: the tester checks the
wheels at the logic step against the last drawn frame's height, a saw-tooth of 0.16 to 0.20 m on slopes) and
cab-floating 124 trips; O4, the mouse turned the camera 16 and 19 degrees against the tester's bar of 20 (the stick
passes); O5, cannot-get-out by pad on flat ground (Cross moved the cab, then Triangle) and reset-wrong ("Reset
(Triangle) left the cab 45.4 m off": the tester's reset in the drive-basics script, to be read against the branch's
Reset on R1 and F4).

Settled by hb-20261217-1753-verify: reset-wrong on the branch is the playtester's own Triangle (O5 reads O5c instead, which
passes on the branch: RB and F4 bring the cab back from 5.8 m within 10 steps; and on the head, by X and R, as a guard);
O1's worst trip on the branch is 1.84 m and its floating trips stand at the yard's east edge (the hand-off's own open
point), so its red there is the game's, not the reading's; O4's mouse at 16 and 19 degrees falls short of the
tester's bar and stays red; cannot-get-out by pad on flat ground on the branch is left to the builder to show either
way (its replay is in the run's replays).

The playtester, head, seed 20261207, --quick, driving (18 minutes, hb-20261217-1753-verify): NOT YET with
cab-under-ground (1,230 trips), placeholder-slab and placeholder-boxes, camera-ignores-stick and -mouse,
camera-no-full-turn, frank-under-ground (0.27 m) and the crash line 12 times: O1, O2, O3, O4, O11 and O12 red on the
second seed too; no camera-in-solid (O6, the guard). The walking lab, seed 20261207, --quick (15 minutes): too-dark (9) and black-frame,
frank-in-solid (the lamp post, 7) and camera-jump (7.3 m, 3): O8, O9 and O10 red.

Every oracle but O6 is red on the head on both seeds, each from the fault it names; O6 and O5c are guards. Left for the
check, not the opening: the playtester's runs on the branch brought up to date, both labs, both seeds, whole.

## Amendment of O1 (hb-20261217-2045-verify, 17 Dec 2026, on the flag B-215)

Flag: B2f slice 1 (B-215) flagged O1's logic-step reading. Checked against its source lines (B2f Finish "the cab's
wheels within 0.15 m of the drawn ground on every slope and rise of the yard, the body pitched and rolled with it,
never floating"; 1.2.1) and against the frozen probe itself (pt/lib/probe.js cabWheelsLogic): between drawn frames it
set all four wheels at one height, the mean of the four drawn wheels at the last drawn frame (one frame a second in the
playtester's run). On a slope the uphill wheels' ground stands half the wheelbase times the grade over that mean, so a
cab drawn exactly as the Finish asks, pitched with the ground, trips it once the grade passes about 1 in 9 (the
builder's probe on the east bank: 180 trips in 180 steps at rest, worst 0.28 m, no drawn-frame trip), and at speed
the height is up to a second stale (worst 1.73 and 2.23 m up the bank). The reading tested something the Finish does
not ask (a level, one-height cab) and failed what it does ask. Amended, in the frozen copy only:

- pt/lib/probe.js: the logic-step trips are now kinds cab-under-ground-logic, cab-floating-logic and
  cab-off-ground-logic, listed in the report and read by no oracle. The drawn-frame check, unchanged for
  cab-under-ground, now also trips cab-floating (all four drawn wheels over floatTolM, 0.6 m, above their own drawn
  ground) and cab-off-ground (no drawn ground under any of the four), each detail starting "drawn:".
- pt/lib/report.mjs and pt/playtest.mjs: the three new kinds named and grouped like the others.
- run.mjs is unchanged: O1 reads cab-under-ground, cab-floating and cab-off-ground, now the drawn-frame trips alone.

The pitch and roll ("Not checked apart" above) are still read through the four drawn wheels, each against its own
ground. The faults the flag named as the game's stay red: the drawn check saw the cab run 1.42 m into raised setts
past the bank's top and 0.18 m onto a pavement's flags.

Calibration of the amended O1: the branch's final slice 1 build (f551f4f1f88f, stage-1-wip/B2f 18af55629), the
playtester --quick, driving, seed 1990, O1 alone (21 minutes): FAIL on 8 drawn-frame cab-under-ground trips, worst
0.159 m on the land round x 85, y 65 (the east bank), all in the owner list; no drawn cab-floating or cab-off-ground.
The same run's logic-step reading, now cab-under-ground-logic and read by nothing, tripped 519 times, worst 0.86 m,
in the same place. Against the branch as it came (1.84 m worst, 408 under and 139 floating trips, the slice's own
run), the false trips are gone and a real drawn fault still shows: O1 stays red on the branch for the game's own
reason. Not run on the head under the amendment (time): whether the head is red on the drawn-frame reading alone is not yet
measured. The opening's head runs saw the head's cab drawn sunk (cab-under-ground first 0.16 m, 1,318 trips, logic and
drawn together) and its placeholder slab and boxes; owed: the amended O1 on the head on both seeds, by the next verify
session before the check, recorded here.

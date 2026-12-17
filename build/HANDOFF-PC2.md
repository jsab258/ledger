# PC2 hand-off: fixing the walking lab (B1) and the driving yard (B2)

Branch pc2/fix-b1b2, from origin/stage-1-wip/B3 (4e4a7c7a0), 17 December 2026. Worked on the Mac, alone.

## 1. The judged playtest (before any fix)

The game as it stood (build a8eaf200814a) was played in full by the AI tester on both labs, with no model
(--no-model). Verdicts: driving yard NOT YET, 22 machine faults; walking lab NOT YET, 21 machine faults. With no
model the tester keeps no keyframe a second, only its look views and one picture per fault, so the judge saw all
96 pictures that exist (3 look views and 32 fault pictures of the drive, 1 look view and 60 fault pictures of the
walk). One fresh helper judged them all with the task "You are a demanding player of a 2026 open-world game ...".

What it found, grouped. Faults 1 to 10 are the brief's; 11 onwards are new ones the judge or the machine checks
found. "Not mine" marks the words that name keys and buttons, which B3b redoes.

| Item | What the judge or tester saw | Pictures | Status |
|---|---|---|---|
| 1 | Cab sunk into the ground, up to its windows or roof | drive keyframe 001, 002; P13, P14, P15, P18 | brief's fault 1 |
| 2 | Black block under the rear bumper, a square shadow slab | drive P01 to P12, P19 to P21, P28 to P30 | brief's fault 2 |
| 3 | Plain boxes inside the cab | drive P01 (machine check: 6 boxes) | brief's fault 3 |
| 4 | Camera does not move in the cab (identical frames in a row) | drive P08 to P12, P20, P21 | brief's fault 4 |
| 5 | Getting out by pad, Reset on Triangle | drive P19 (Reset left the cab 45 m off) | brief's fault 5 |
| 6 | Camera inside a building when reversing into a wall | old report P39, P40 | brief's fault 6 |
| 7 | Brake lamps never light | (review 13) | brief's fault 7 |
| 8 | Walking lab far too dark, Frank invisible | walk keyframe 000, P01 to P30, P35 to P44, P56 to P60 | brief's fault 8 |
| 9 | A lamp post through Frank and the camera at the Turns start | walk P19, P20 | brief's fault 9 |
| 10 | Camera jumps in the re-centre drill | walk F03 (7.3 m) | brief's fault 10 |
| 11 | Frank's feet sink into the ground: to his chest in the driving yard, 0.52 m in a raised yard on Quay Street | drive keyframe 001, 002; P16, P18, P32; walk F02 | new, machine and judge |
| 12 | A crash line says a man or a woman was knocked down, with nobody in sight | drive P24, P29 | new, judge |
| 13 | The drill banner runs the drill's name into its cue ("Turns Turn left", "Pace Walk") | every walk picture | new, judge |
| 14 | Cab shows no wheels | drive P09 to P12, P19, P28, P30 | new, judge (the sinking cab; see 1) |
| 15 | A yard wall floats with daylight under it; a bicycle balanced on its top; a yellow box and cardboard on a roof | drive keyframe 002; P13, P14, P15, P17 | new, judge |
| 16 | The Tight rooms drill is an open alley, not a room; white coping slabs float in the air; a gate leaf stands in the path; a brown triangle at the frame's corner | walk P31 to P34, P38 | new, judge |
| 17 | Doors drill: the seated woman sinks into the counter, the two women clip into each other, the radios look like black dice | walk P45 to P55 | new, judge |
| 18 | The camera thrown far from the cab, which is a speck | drive P31 (machine: camera jump 8 m) | new, machine and judge |
| 19 | Camera pressed against Frank's head in Mickey's office | walk P55 | new, judge |
| 20 | Labs menu: three fonts, ragged buttons, half the panel empty, nothing says what a drill is | drive P25 to P27 | new, judge |
| 21 | A cardboard box beside the cab looks like a placeholder | drive P24, P29 | new, judge |
| 22 | Prompts cover the number plate or Frank; a five-line prompt wall | drive P01 to P07, P20, P21; walk P45 to P55 | not mine (prompt words, B3b) |
| 23 | Keyboard and pad names mixed ("press E" with an A prompt, R next to pad X) | many | not mine (B3b) |
| 24 | Words that do not match the scene: "car two" nobody can pick out, "Leave Rita's pawn: the shop by the street door" | drive P22, P23; walk P18, P42 | not mine (prompt words) |
| 25 | Tight rooms and Doors drills never finish by following the cues on the pad | walk F20, F21 | brief's "check first" |
| 26 | Pictures that go black in Tight rooms | walk F05, F06 | brief's "check first" |
| 27 | Frank cannot get back into the cab (four times) | drive F18 to F21 | new, machine |

The rest of the judge's notes repeat these (identical frames in a row are the camera fault or a stuck drill).

## 2. Each fault, what changed, before and after

Before: the baseline runs (build a8eaf200814a). After: the final runs (build 5244d69ba917), and replays of the old
fault recordings on the fixed build. Every number is the tester's own.

| Item | What changed | Before | After |
|---|---|---|---|
| 1 Cab sinks | The map town hands its drawn ground to an index (src/qr/world.js); the study's car reads it below its sills, so its suspension rides the drawn slopes; the drawn cab takes the study's body pose at its wheels' feet, so it pitches and rolls. A car worked clear is put down from where it stood. Parked yard cars sit on the ground under their wheels. | 1,194 trips, worst 1.43 m; old recording P35 replayed: 4,660 trips, worst 2.5 m | 247 trips, worst 0.81 m (see 4 below); P35 replayed: 28 trips, 0.15 to 0.21 m |
| 2 Slab under the bumpers | End caps in body colour, a body-coloured valance under each bumper with a grey rubbing strip, the cabin floor tub stopping behind the rear seat (it ran into the boot and stood as a slab behind the bumper) | slab check: 1.25 m2 rear, 0.63 m2 front | no slab trip |
| 3 Boxes in the cab | Fascia, seat cushions, backs, head restraints and rear bench lofted as shaped parts (moulded fascia with the instrument hood on the right, soft rounded seats) | 6 plain boxes | no box trip |
| 4 In-cab camera | The game now feeds the study's chase camera the player's look (right stick and mouse) as its free look, which eases back behind after a pause | stick 0 and 9 degrees (expected 298 and 596), mouse 0 and 1 degree, no full turn, no up and down | stick 282 and 548 degrees, full turn, up 0.59 m and down 3.52 m, mouse 37 to 49 degrees; eases back after 1.5 s |
| 5 Getting out by pad | The yard's Reset moves off Triangle to R1 (pad) and F4 (keys), clashing with nothing in the verb book; each lab reads its own Reset; the yard's driver reads it from data/labs.json | Triangle reset the cab | Triangle and E (and F) get out; R1 and F4 reset. Checked by hand on flat ground; the tester's own slope and wall get-outs pass (no cannot-get-out there) |
| 6 Camera inside a building | The camera's world now says what blocks it: the map's solids sampled every 0.12 m along the arm, so it pulls in along its line | camera-in-solid at the snooker hall and the landing shelter (old report P39, P40) | no camera-in-solid trip |
| 7 Brake lamps | A red lens just proud of each tail lamp, switched on from the car's braking flag | never lit | lit while braking (checked picture) |
| 8 Too dark | Every walking drill at noon, dry (they were at 04:00) | 13 too-dark and 2 black-frame faults, brightness 1 to 8 of 255 | 3 too-dark trips, all inside the entry halls of doors (brightness 20 to 35); none on the street (see 4 below) |
| 9 Lamp post at the Turns start | The Turns start moves 7 m east of the lamp column it stood in; any street start inside something solid moves to the nearest clear place | Frank inside a lamp post, 12 trips; old recording P18 replayed: 1 | none; P18 replayed: none |
| 10 Re-centre jumps | Re-centre turns the camera there at a rate (tune.json rows) instead of snapping | 3 jumps of 7.3 m; old recording P51 replayed: 1 jump and a too-dark picture | none; P51 replayed: none |
| 11 Frank sinks | Frank on the street stands on the drawn ground, as the cars do, climbing a step over a moment | 46 trips, worst 1.18 m (yard); 8 trips, 0.52 m (Quay Street yard) | none |
| 12 Crash lines about unseen people | In the Driving yard the cab no longer meets the town's people, who stand in the old town's frame out of sight | 2 pictures | none seen |
| 13 Banner | A colon between the drill's name and its cue | "Turns Turn left" | "Turns: Turn left" |
| 25 Drills not finishable by pad | Checked, not changed: the tester's cue follower holds the stick at a slant for "turn left" (Frank faces about 53 degrees left in a room where the camera stays put; the goal needs 86) and has no step for "open the pick with LB". The game's own drivers do both, and B1 plays them by pad. | 2 faults | 2 faults (the tester's) |
| 26 Black pictures in Tight rooms | Gone with the daylight | 2 faults | none |
| 27 Cannot get back in | Checked, not changed: getting in takes 2.0 s (walk to the door, sit), and the tester looks after 1.5 s; by key F, pad Triangle and key E it works every time | 4 faults | 4 faults (the tester's wait) |

Old night recording P03 (a black picture in the night Pace drill): too dark before, clean after. The Pace page
crash after Reset and walking backwards (old P34): the full walking run played Pace and Tight rooms done badly
with no page crash.

## 3. What is left, and why

- The two tries were spent on the sinking cab (fault 1). What is left there is the tester, not the cab: it checks
  the wheels against the drawn ground at the car's position of this logic step but at the height of the last
  drawn frame, and in a full run a frame is drawn about once a game second. On a slope at speed the height lags:
  the trips come in a saw-tooth (0.16, 0.18, 0.20 m, then back as a frame is drawn), and the drawn-frame check
  ("drawn:") tripped only twice in the replay (0.15 and 0.19 m). The pictures show the cab on the ground.
- Camera thrown when the cab hits the yard's east edge head-on at full throttle (18 times, 8.3 m; before: 13
  times, 8.0 m). Not fixed: it was there before, and the time ran out.
- A cab driven head-on into the yard's edge where the land ends in a 1.6 m step can tip up on its nose; seen
  when replaying old recording P35 (the cab is now drawn as it rides; before, its pose was never drawn). The
  final run did not meet it. The edge wants a kerb or the barrier set back from the step.
- Too dark inside the entry halls of three doors (Regent House, d_quay_3, d_qs_5), brightness 20 to 35 of 255:
  the halls' own light at noon. The street drills all pass.
- Not mine, by the brief: every word naming keys and buttons (prompt-wrong-buttons, the words-overlap on the
  Labs menu at "hold everything at once") is B3b's.
- The tester's own assumptions, which the brief's changes now contradict: its Reset is Triangle or R (the
  yard's Reset is now R1 or F4, so it reports "reset-wrong"); it waits 1.5 s to get in (cannot-get-in); and one
  "cannot get out" on flat ground came after its drive camera check left the cab still rolling (the prompt
  shows only once the cab stands still, and its four presses each found the cab a metre on).
- Art the judge found, not changed (it is the town's, not the two labs' faults the brief named): a yard wall
  standing on a gap over the land with a bicycle on its top, a yellow box and cardboard on a roof (items 15);
  the Tight rooms drill played in an open alley with floating coping slabs, a gate leaf in the path and a brown
  triangle at the frame's corner (16); in the Doors drill the seated woman sunk into the counter and the two
  women clipping (17); the camera pressed against Frank's head in Mickey's office (19); the Labs menu's look
  (20); the drill's cardboard box (21, a real part of a drill, kept). Also seen while checking: a stack of fish
  crates where Frank starts Tight rooms (props are dressing only: he walks through them).

## 4. The second judge (the final runs)

A second fresh helper, not the first, judged all 78 pictures of the final runs with the same task. Against the
brief's faults: no picture shows a sunk Frank, a slab, plain boxes, a lamp post through Frank or a night picture.
What it found, and what was done:

- The yard's banner read "Driving yard: —" (the colon added for item 13 stood before an empty cue). Fixed after
  the final run: a colon only before a cue; checked on a fresh build ("Driving yard — Reset [F4] / pad RB",
  "Turns: Turn left ...").
- "The cab looks sunk to its bumper, no tyres visible" (P05, P08, P18, P19): seen from straight behind at the
  camera's height the body and its new valance hide the tyres; the machine check and the pictures from the side
  show the wheels on the ground. Left: the valance could sit higher, a taste call for the next look pass.
- The camera stuck behind walls in the re-centre drill (P19, P49, P53) and pressed against Frank's shoulder in
  Mickey's office (P44); the in-cab look view (keyframe 001) is the tester's own fixed camera put inside the cab.
  Left: the on-foot camera's own collision, outside these two labs' listed faults.
- Frank clipping through the cab while walking to its door (P09 to P11), and wedged against the wall on the
  passenger side (P13, P14). Left: the get-in walk, not listed.
- The indoor halls (snooker hall, Regent House, Laverack's, Rita's) are the same empty dim box with a cobbled
  floor; the coat reads like a dress at its seam; fish crates clip through Frank; dice-like radios; the Doors
  woman sunk in the counter. Left: town art and people, not these labs' listed faults.
- Words: mixed pad and key names, prompts that wrap or cover Frank, "car two", stale bar text (wet flags on dry
  flags, dry flags indoors). Not mine (B3b), or the drills' cue words, left as they are.

## 5. Build oracles, both seeds (1990 and 20261207), on the final build

Run as the READMEs say (`node test/oracles/Bn/run.mjs DIST`), with playwright taken from the tester's folder.

- B1: O1 to O6 all pass, on both seeds, by keys and by pad (Tight rooms and Doors finish by pad here, by the
  game's own drivers: the tester's two "drill not done" are its cue follower).
- B2: O1, O2, O3, O4 and O7 pass (O7: camera.js, vehicle.js and params.js still the study's own). O5 and O6 have
  a judged half owed to the blind judge or the verifier (no verdict records on this Mac, which has no API key);
  their machine halves found nothing.
- B3: O1, O2, O3, O5, O6 and O7 pass (O7: Reset by F4 and by R1 puts the cab back at its start). O4 fails, the
  same way on the build before any fix (run apart with --only O4): in its own gear run the engine sound is never
  seen at the gear change ("engine": false). Not caused here; left for B3's builder.
- The numbers lint (harness/numbers.mjs): 0 numbers over the record in 0 of 118 files.

## 6. The final tester reports' verdict lines

- Driving yard: "The Driving yard: NOT YET", 10 machine-check faults (before: 22). Build 5244d69ba917, seed 1990.
- Walking lab: "The walking lab (Walking and camera): NOT YET", 6 machine-check faults (before: 21).

NOT YET is still the verdict on both: what holds it is listed in section 3 (the tester's lagging wheel height,
its Triangle Reset and 1.5 s get-in wait, its cue follower; the camera at the yard's east edge; three dim
entry halls; B3b's words). The reports, fault pictures and look views, before and after, are in
ledger-reading, playtest-runs/2026-12-17-pc2-fix.

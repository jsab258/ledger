# PC2 hand-off, round 2: the tester's feel table, B3's faults and the labs' leftovers

Branch pc2/fix-b3, from origin/pc2/fix-b1b2 with origin/stage-1-build merged in, 17 to 18 December 2026. The tester's
changes are on pc2/playtest-feel (from origin/lane-2026-11). Worked on the Mac, alone, the tester always with
--no-model.

## 1. The judged list (the full run before any fix)

The game as it stood (build 1ce4410b2a41, this branch's merge plus the test door's pad values) was played in full by
the tester on all three labs with the feel table and the reference bands (production/research/lane/
FEEL-REFS-2026-12-17.json on pc2/playtest-feel), keyframes every 3 s: runs q1-drive, q1-walk and q1-b3, 770
pictures (286 + 247 + 110 keyframes and 31 + 60 + 36 fault pictures). One fresh helper judged every picture, six to
a contact sheet, with the brief's task word for word ("You are a demanding player of a 2026 open-world game ...").
Its full list, one line per picture, is judged-1.md in the reports (ledger-reading playtest-runs/2026-12-18-pc2-b3).
503 pictures have at least one line. Its findings, grouped as it grouped them, with whose they are:

| # | What the judge saw | Pictures | Whose |
|---|---|---|---|
| J1 | "Get out" prompt on the cab's boot, over the number plate; A on a keyboard run, A and E flipping | 150 | B3b (words naming buttons); the place of the prompt is the words' layout, also B3b's |
| J2 | Other prompts with a pad A while the banner says E | 76 | B3b |
| J3 | LB or D-pad hints where the banner says Tab or a key | 10 | B3b |
| J4 | "Get in car two" a confusing label | 6 | B3b (prompt words) |
| J5 | Title menu: one button wider and out of line, the blurb's last word cut off | 33 | named, not these labs (the title page) |
| J6 | Banner names something not there (police car, quay edge, fare) | about 35 | the drills' cue words; named (B3b words) |
| J7 | Banner direction does not match what the cab does | 13 | the tester's drive versus the cue: named |
| J8 | "Wet/dry flags" banner does not fit the scene, or shows indoors | 11 | cue words: named |
| J9 | Crash subtitles that do not match the scene | 26 | named (the town's crash lines, not these labs' list) |
| J10 | Cab sunk into or buried in the ground, tilted, rear sunk | 19 | mine: leftover (tyres from behind, the east bank) |
| J11 | Cab stuck inside solid things (a wall, a planter, up on a low wall, bins) | 10 | mine: the yard's edges |
| J12 | Cars passing through each other (a green or red car merged into the cab) | 20 | mine to look at |
| J13 | The man walks through the cab | 11 | mine: leftover (Frank clipping the cab) |
| J14 | The man half inside walls and shopfronts | 30 | mine to look at (on-foot solidity) |
| J15 | The man walks through props (crates, bins, a bicycle, a phone box, bonnets) | 35 | partly mine (the fish crates at Tight rooms' start) |
| J16 | A brown case sticking through the man's shoulder | 8 | named (the carried case's attachment, town art) |
| J17 | Camera jammed or blocked (on the cab, inside or behind walls, at knee height, facing a wall, pressed on a sign) | about 80 | mine: "camera pressed against Frank or stuck behind walls" |
| J18 | The player cannot be seen, or only the top of his head | 31 | mine: same |
| J19 | Camera pointing straight down from overhead | 22 | mine: same |
| J20 | Too dark to read the scene | 15 | mine: the dim halls |
| J21 | The fists lab has no fight: a pier and ferry flyover, the camera through the ferry | 21 | the tester's fists setup (it builds the fight by hand); named |
| J22 | The yard ends in a grey void or endless cobbles | 10 | named (the yard's surroundings, art) |
| J23 | A bicycle floats on top of the wall | 4 | mine: leftover (floating yard wall) |
| J24 | Placeholder interiors: empty dark boxes, camera behind his head | 17 | mine: the halls, Tight rooms |
| J25 | Garbled prompt or menu text | 14 | B3b (prompt words); the Labs menu's look is mine |
| J26 | Developer text: "Five labs" with six rows, "(not built yet)", a notes key and "design value" on the pause page, the pad check's browser words | 4 | the Labs menu is mine; the pause page and the pad check's words B3b's |
| J27 | Several prompts in one box with slashes | 10 | B3b |
| J28 | Ghost text through the "Pick which" box | 9 | B3b |
| J29 | Banner wraps, a stray "Y" alone on a line | 5 | B3b |
| J30 | Door prompt at a blank wall with no door | 3 | named (the door's drawn place, town art) |

### The machine faults of the same runs

- q1-b3 (5): camera jump 8.8 m walking to the parked saloon's door; wrong buttons (B3b); three feel numbers outside
  measured bands (W8 walking field of view 86.8 against 75 to 82; M10 camera behind the car 5.51 m against 5.8
  to 7.1; M10 field of view at rest 62 against 75 to 83).
- q1-walk (9): camera jump 1.7 m in Doors and prompts; wrong buttons and words overlap (B3b); too dark at
  d_quay_2 (the snooker hall, brightness 20 of 255), d_quay_3 (Regent House, 30) and d_qs_5 (Rita's, 37); the same
  three feel faults.
- q1-drive (14): cab under the ground (47 steps, worst 0.18 m at x 86, y 57, east of the yard); cab floating at the
  Quay Street kerb; cab in the chandlery; drawn height jumps (11 places); camera jump 1.8 m getting out against the
  snooker hall's wall; wrong buttons and words overlap (B3b); too dark three times (two on the east bank, one at the
  Quay Street kerb); cannot get in on a slope (x 84, y 69); the same three feel faults.

### The feel table before (q1-b3)

Measured bands (outside is a fault): W8_hfov_walk_deg 86.776 (75 to 82) outside; M10_behind_m 5.507 (5.8 to 7.1)
outside; M10_hfov0_deg 62 (75 to 83) outside; M10_height_m 1.81 (1.65 to 2.0) inside.

Estimate bands (listed): W4_walk_mps 1.6 inside; W5_cam_straight_m 5.398 inside; W2_walk_stop_s 0.117 (0.6 to
1.2) outside; W6_cam_up_m 2.774 (1.8 to 2.4) outside; M10_hfov30_deg 68.5 (76 to 86) outside; M5_yaw63_s 0.267
(0.15 to 0.25) outside; SND_gear_change_drop_share 0.037 (0.15 to 0.25) outside; the fists' ten numbers inside;
R2 and L2: A_thr_share 0.99, 0.99, 1 and A_brk_share 1, 1, 1 at 25, 50 and 75% (the pedals were on or off);
walking by stick: A_walk 0, 0.9, 1.11, 1.6 m/s at 25, 50, 75, 100% (Frank stood still at 25%).

## 2. The fixes

Each fault was replayed on the build before the fix and seen to fail, fixed, and replayed again (the tester's own
--replay of the run's recording, which now also prints what tripped and at which step). In the brief's order:

| Fault | Before | Fix | After |
|---|---|---|---|
| B3: camera jump walking to the parked saloon's door (q1-b3 P36) | jumped 8.8 m in one step | getting in, the view glides behind the car in 0.6 s (car.camera_enter_blend_s) | replay: no jump |
| B3: cars passing through each other (J12) | the yard's longest drive (q1-drive P31): 73 steps the cab overlapped a parked car by more than 0.1 m, worst 0.23 m | each standing car is a turned box as long and wide as a car (it was three round bodies); the chase car keeps 5 m from the car he drives | the same drive: 0 steps |
| Getting out: camera jump 1.8 m against the snooker hall's wall (q1-drive P11) | jumped | the walking camera starts where the car's camera was | replay: no jump |
| East-edge camera thrown about 8 m | not seen in the three full runs before the fix (the east edge was driven head on) | none needed | not seen; named |
| Nose tip at the 1.6 m drop | the land was eased 2 to 3 m down under the back yards east of the yard, the paving left floating over it | the easing skips ground near plots and roads; a 0.9 m concrete wall with a cope on the yard's east side against the bank | the land meets the setts (the ground profile out of each edge); the cab cannot reach the drop or Quay Street from the yard |
| Dim entry halls: snooker hall (q0-walk P14), Regent House (P16), Rita's (P32) | too dark, mean brightness 20, 30 and 37 of 255 | the halls are built rooms lit by their own fittings from rooms.json (pendant with a cream shade, bare bulb, the tables' green shades, a tube), the room light where the lamps hang (look.room_lamp_gain 2.4); and the camera over his shoulder at the door, so his dark coat no longer fills the frame | replays: none too dark |
| Tyres hidden from straight behind | the body's skirt reached the ground | the tail and rear bumper lifted 0.12 and 0.06 m (street-dress.json car_fit) | the tyres show from behind |
| Frank clipping the cab on his way to its door | he walked through its corner | the cab and the yard cars are turned boxes to him on foot | to the final run |
| Fish crates at Tight rooms' start | crates where he stands | no street prop within 2.2 m of a door (162 of 1,596 props) | the crates stand clear of the door |
| Doors drill: woman sunk into the counter, two women clipping | the counter read in map x and y: they stood across it, one inside it | the counter read in the room's own frame: both behind it, 1.15 m apart; the drill's 1.7 m camera jump (q1-walk P47) gone with the shoulder camera | replay: no jump; both stand behind the counter |
| Floating yard wall with a bicycle; box on a roof | the eased land under the yard's edges | the easing fix above | wall and bicycle on the ground; the box stands in the yard |
| Tight rooms in an open alley, floating coping slabs, a gate leaf in the path | the drill was in the back alley | the drill's room is Laverack's shop, built (kit.interiors) | inside a lit shop, nothing in the path |
| On-foot camera pressed against Frank or stuck behind walls (J17 to J19) | on his head, behind walls, straight down | pulled in by a wall, the camera eases over his clearer shoulder at about eye height and looks past him, keeping the side it took; against a shop front it makes for the clear place over him and eases there (it was thrown out of the shop every few steps: 2.4 m jumps outside Laverack's) | replays: no jump; over the shoulder at the doors |
| Labs menu | three fonts, uneven buttons, "Five labs" with six rows | one font (Oswald), buttons 300 px, a line under each saying what the drill is for, unbuilt labs marked | to the second judge |
| R2 and L2 | on or off (throttle share 0.99 at 25, 50 and 75%) | the pedals follow the trigger's travel | the feel table, section 3 |
| Walking speed by stick tilt | 0, 0.9, 1.11, 1.6 m/s at 25, 50, 75, 100% | from the slow walk at a light touch to the full walk | the feel table, section 3 |
| Feel numbers outside measured bands | walking lens 86.8 degrees across (75 to 82); camera 5.51 m behind the car (5.8 to 7.1); car lens at rest 62 (75 to 83) | walking lens 50 degrees up and down (79 across); camera 6.3 m behind (inside both the driving sheet's 5 to 6.5 and the measured band) | the car lens at rest kept at 62: B2's oracle O4 holds the sheet's 60 to 65, so the measured band is left for his ruling (section 6) |

Found by the final runs and fixed the same way (replayed failing, fixed, replayed passing):

| Fault | Before | Fix | After |
|---|---|---|---|
| Tight rooms could not be completed (stuck at "Turn left inside the room") | indoors the camera stayed put, so holding left only turned him to the camera's left | in the map's rooms the camera comes round behind him as he walks, as in the street | replay: the drill reaches its last goal |
| Doors drill: camera jump 1.5 m going up Mickey's stair | a deliberate cut through the door read as a jump | the game counts its cuts (cam.cuts); the tester skips a step the game cut | replay: no jump |
| Pad Reset left the cab 1.0 m from the start | a comment in the tester's handbrake turn swallowed the release of the stick and R2, so the cab drove on through Reset | the tester lets go first (pc2/playtest-feel) | the game was not at fault |
| Lamps given outside their room (Mickey's stair hall's bulb at 6.5 m in a 1.6 m hall) | not hung, room unlit | hung over the room's middle; lit rooms also get their lamps' light back off the walls (look.room_bounce_gain 1.6) | drawn and lit |

The walking lens change replaces his earlier pick (86 degrees across) with the measured band's middle: flagged in
section 6.

## 3. Feel tables, before and after

Before: q1-b3 (build 1ce4410b2a41). After: the final runs (r1-b3 and r1-drive on build 5a9c1dbecbd8, r2-walk on
e55de8741e04; the feel drills are the same in all three and read the same).

Measured bands (our own reading of GTA V footage, FEEL-REFS-2026-12-17; outside is a fault):

| Number | Band | Before | After | Note |
|---|---|---|---|---|
| W8 walking lens, degrees across | 75 to 82 | 86.8 outside | 79.3 inside | feel.on_foot_view_up_down_degrees 56 to 50 |
| M10 camera behind the car, m | 5.8 to 7.1 | 5.51 outside | 6.01 inside | the camera arm 6.3 m (car.camera_back_m), inside the driving sheet's 5 to 6.5 too |
| M10 camera height, m | 1.65 to 2.0 | 1.81 inside | 1.81 inside | |
| M10 car lens at rest, degrees across | 75 to 83 | 62 outside | 62 outside | named: B2's oracle O4 holds the driving sheet's 60 to 65; the measured band would fail it (section 6) |

Estimate bands (the sheets' and the brief's; outside is listed, not failed):

| Number | Band | Before | After |
|---|---|---|---|
| W4 walking speed, m/s | 1.4 to 2.2 | 1.6 | 1.6 |
| W5 camera behind him, m | 4.2 to 5.6 | 5.40 | 5.40 |
| W2 walk to stop, s | 0.6 to 1.2 | 0.117 outside | 0.117 outside |
| W6 camera height on foot, m | 1.8 to 2.4 | 2.77 outside | 2.77 outside |
| M5 time to 63% of a steer, s | 0.15 to 0.25 | 0.267 outside | 0.267 outside |
| M10 lag, s | 0.1 to 0.25 | | 0.162 |
| M10 car lens at 30 mph, degrees | 76 to 86 | 68.5 outside | 68.7 outside (O4's band 64 to 70 holds it) |
| Gear change drop share | 0.15 to 0.25 | 0.037 outside | 0.021 outside |
| R2 at 25 / 50 / 75%: throttle share | 0.1-0.4 / 0.35-0.65 / 0.6-0.9 | 0.99 / 0.99 / 1.0 (on or off) | 0.01 / 0.29 / 0.65 |
| L2 at 25 / 50 / 75%: brake share | same bands | 1 / 1 / 1 (on or off) | 0.19 / 0.50 / 0.78, all inside |
| Walking by stick at 25 / 50 / 75 / 100%, m/s | none yet | 0 / 0.9 / 1.11 / 1.6 | 0.9 / 0.9 / 1.17 / 1.6 |

R2 and L2 now follow the trigger. The brake is inside its bands. The throttle is light at the bottom of its travel
(the car hardly moves at 25%): the throttle's curve is the vehicle model's own (src/qr/vehicle.js and params.js,
which B2's oracle O7 holds unchanged), so it is listed, not tuned.

## 4. The second judge

A fresh helper, not the first judge, given the brief's task word for word, looked at all 721 pictures of the final
runs (r1-drive, r2-walk, r1-b3: the fault pictures and the keyframes, on 121 contact sheets). Its list is
judged-2.md beside this file's reports. It marked 469 pictures; most carry one of the faults below many times over.

| Kind (pictures) | What it is | Done |
|---|---|---|
| The "Get out" / "Get in" prompt on the car's boot, over the plate (136) | where the prompt is drawn | named: B3b's (prompt words and their place) |
| Button letters that disagree (91) | E on the banner, A on the prompt, F to get out | named: B3b's |
| Camera trouble (67) | looking straight down with his back to a wall; close behind him in rooms; inside a wall at the yard's edges | the street and rooms cases from the first judge are fixed (section 2); straight down with his back to a building is named (section 6) |
| Models through each other (64) | the cab's nose in a yard car; Frank half inside shop fronts and crates | the driven cab no longer overlaps yard cars (0 steps of 73); shop fronts and props named (J14, J15) |
| Words over each other, cut off (57) | notices under the banner; the pick menu over the prompt | named: B3b's |
| Words that say what is not there (55) | the lab purpose and drill lines (a crash with nothing in view; a chase with no police car in frame; wet and dry flags alike) | named: the drills' wording and setup are the labs' design; listed for B3b and the labs' next pass |
| Confusing prompt wording (46) | "Get in car two, by the driver's door"; exits joined with slashes | named: B3b's |
| The title menu's layout (33) | "How the town watches" wider than its button; the blurb's last word off the panel | named: the title page (J5), not these labs' |
| Buildings open to the street (32) | the rooms opened this round (Regent House, the snooker hall, Rita's, Laverack's) had no front wall below the first floor | **fixed**: a brick front with only its door let in (pictures before and after in runs/fronts) |
| Ugly rendering (26) | the wet road a mirror; the cab tipped at the yard's edges; the yard's edge a void | named: the look (wet road) is his; the yard's edges as in section 6 |
| Bare or alike rooms (19) | Laverack's and Rita's the same empty room; no balls on the snooker tables; Regent House empty | named: dressing rooms is town work |
| Placeholder words (12) | "Not built yet" in Labs; "something on ." in a yard notice; the save key on the pause page; "complete" banners | **fixed**: the yard notice says "on the yard"; the Labs page no longer says "five" above six rows. "Not built yet" is what 6.11.1 asks for the four unbuilt labs; the pause page and the drill banners are B3b's words |
| Too dark (4) | up Mickey's stair; the dark door at Regent House | named (section 6) |
| The pad check page (1) | face buttons in two makers' names | named: B3b's |

## 5. Oracles

On the final build (24bbd48651a1, commit 1eee9ee2e), both seeds (1990 and 20261207) each:

| Oracle | Result | Note |
|---|---|---|
| B1 O1 to O5 | pass | |
| B1 O6 (footsteps and door sounds) | **fails**: footsteps all heard, no door sound heard | there before this round's fixes: the "before" build (round 2's start, after stage-1-build was merged in) fails the same way (no door sound), while round 1's build passed on 17 Dec. So it came in with the merge of stage-1-build, not with these fixes. Named for whoever owns that merge. |
| B2 O1 to O4, O7 | pass | O4 holds the car lens at 62 (section 3); O7 finds the vehicle model unchanged |
| B2 O5, O6 | fail: "judge owed" only | no verdict records exist for B2's look and AX-11 judges; as before this round |
| B3 O1 to O3, O5 to O7 | pass | |
| B3 O4 (gear changes) | fails | as before this round (its own run's one gear change is not heard as a dip); named |

## 6. What is left, and why

Machine faults still in the final runs, each named:

- **B3b's** (words naming keys or buttons, and their layout): wrong buttons on screen in every lab; prompts lying
  over each other ("Pick which" over the prompt; "Get out" over the yard's title in the mash test); the "Get out"
  prompt on the boot (J1 to J4, J25 to J29).
- **The car lens at rest, 62 degrees across** (measured band 75 to 83): the driving sheet's 60 to 65 is what B2's
  oracle O4 checks, and the measured band would fail it. His ruling: keep the sheet's band, or change the sheet
  and O4 together.
- **The walking lens**: 50 degrees up and down (79 across), inside the measured band; it replaces his earlier pick
  of 86 across. Flagged for him.
- **With his back to a building at its door, the camera looks down on the road** (Regent House's door: too dark,
  mean brightness 30 to 40 of 255; in the last walking run the snooker hall's door, where the camera stands in the
  door's recess and is read as inside the building). Three tries (the camera over his shoulder; looking out from over him; a lower
  rise when squeezed) moved it no further than the line; the research read (Unreal's auto exposure: bright to dark
  slower than dark to bright, local exposure for mixed scenes) points at the road's tone and the eye's exposure, the
  look, which is his. The tries were taken out again; the build is as the final runs played it.
- **Too dark up Mickey's stair**: the flat (floor 1) is not built (only ground-floor rooms are drawn), so going up the
  stair leaves him in the dark among the ground floor's walls. Town work.
- **Frank's feet 0.16 m under the flags at the caff's corner** (x 59, y 6, Turns drill): the drill reaches Rinaldi's
  wall for the first time (before the fixes it stopped 17 m short), so this is old and newly reached: the walk height
  there is the road's, the drawn flags the pavement's.
- **Driving yard edges** (the drive-edges script, head on into the yard's buildings): the cab's drawn height jumped
  0.74 m once at the north edge; the camera jumped 1.6 m and the picture read too dark (a frame of brick, mean 36)
  hard against the south edge's wall at x 32, y 28.
- **Cannot get back in on the slope near the east wall** (x 70, y 72): the replay shows Frank on foot 4.9 m from the
  cab with no prompt; the tester's keys walked him away believing he was at the wheel. Not resolved.
- **The throttle's bottom quarter** hardly moves the car (vehicle model, held by O7). Listed.
- Estimate bands still outside (listed, not failed): walk to stop 0.117 s (0.6 to 1.2), camera height on foot 2.77 m
  (1.8 to 2.4), steering 0.267 s (0.15 to 0.25), the car lens at 30 mph, the gear change's drop.
- From the first judge, not these labs' work: J5 (the title page), J9 (the town's crash lines), J16 (the carried
  case), J21 (the fists lab's setup in the tester), J22 (the yard's surroundings), J30 (a door drawn where none is),
  and props not solid to him on foot (J15, apart from the crates at Tight rooms) and Frank half inside shop fronts
  (J14, the walk's body radius against drawn fronts).
- The east-edge camera thrown about 8 m: not seen in any run before or after; named.
- The final runs (r3-walk, r3-drive, r3-b3) and the oracles all played the final build 24bbd48651a1 (commit
  1eee9ee2e). The second judge looked at the runs one build earlier (r1-drive, r2-walk, r1-b3); its two fixed faults
  were checked by fixed-eye pictures (runs/fronts) and in r3. Final faults: walking 6 (feet at the caff corner, the
  camera at the snooker hall's door, B3b words twice, the flat's stair, the car lens); driving 7 (the north edge's
  height jump, the south edge's camera jump and dark brick, B3b words twice, get-in on the slope, the car lens; the
  pad Reset fault is gone with the tester's fix); B3 2 (B3b words, the car lens). The Mac slept overnight once and
  killed two runs; they were run again.

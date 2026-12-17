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

(written as each lands)

## 3. Feel tables, before and after

(after the final runs)

## 4. The second judge

(after the final runs)

## 5. Oracles

(after the final runs)

## 6. What is left, and why

(after the final runs)

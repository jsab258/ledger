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

(filled in below as each lands)

# SB2 slice 1 report (The cab, B2)

Model: DeepSeek V4.1 Flash (deepseek-flash). Built on lane-base/look-b1, branch lane-SB2.
Build used: `node build.mjs --out /home/claude/dist-SB2` (build d4c3855dde60, then unchanged).

## Test results

| Oracle | Seed 1990 | Seed 20261207 | Notes |
|---|---|---|---|
| O1 | pass (keyboard and pad) | pass (keyboard and pad) | moved 14.901 m / 180 steps; turn 29.3 to 32.6 deg; 12.6 m/s before brake; 0.001 m/s after brake; yard seen |
| O2 plain | pass | pass | 30/60/144 fps same SHA c192d443e6e4eeda (1990), 6750b38dc593eb17 (20261207); moved 56.77 m; still differs |
| O2 route R | pass | pass | 1990: mark 409, save 91,540 bytes, restore ok, same SHA; 20261207: mark 415, save 92,707 bytes, restore ok, same SHA |
| O3 | pass | pass | (a) 60,120..600, one-frame steps 0/1, 60 in all; (b) both untilSteps-met calls refused, nothing banked; (c) frames+steps refused, nothing banked |
| O4 | pass | pass | rest 5.507 m back, 1.8 m up, hfov 62; no fov misses, no solid box hit, behind 0 deg |
| O5 | machine half pass, judge owed | machine half pass, judge owed | 4 keyframes + end per seed; misses only "judge owed: no verdicts record (B2_LOOK_VERDICTS)"; cab mesh 3.96 x 1.66 m, top 1.41 m at the cab's place |
| O6 | machine half pass, judge owed | machine half pass, judge owed | 6 frames, 18 simulations per seed, none flat or near black; misses only "judge owed: no fresh reviewer record (B2_AX11_VERDICTS)" |
| O7 | pass | (code read, no seed) | vehicle params camera match study; src/qr/cab.js steps Vehicle at 1/120; src/yard.js makes ChaseCam; no other chase camera class |

O5 and O6 judged halves are owed to the verifier's blind judge and fresh reviewer (oracle README "What is owed").
The tests were run once on each seed in this slice (O7 is a code read with no seed; route R was run on both seeds). They have not yet been run twice on both seeds, and the judged halves of O5 and O6 need the verifier's judge and fresh reviewer.

## Change by file

- src/door.js: frames+steps call refused; frames call with untilSteps already met refused, nothing banked (O3).
- data/labs.json: LAB-DRIVE built true; yard start row (x -800, z -800, ang 0, hour 10, dry, clearances).
- src/labs.js: Labs menu draws Driving yard as a built button (data-act labdrive).
- src/yard.js (new): study ChaseCam with defaultParams on level open world; proxy of study Vehicle in scene local frame; yardReset/yardStep.
- src/qr/cab.js: snapVeh/restoreVeh whole study Vehicle + cab keys snapshot for save/restore.
- src/saving.js: save carries G.car.vehSnap; restore puts it back and keeps Frank at the wheel in the yard.
- src/drive.js: setYard(skip map-edge deepIn), afterLoad (cab last pose after restore).
- src/render/carmodel.js (new): study carmodel.js ported (Geo, canvas helpers, buildPlayerCar), roof sign MICKEY'S, fictional plate F417 MRD; buildStudyCab export.
- src/render/sync.js: yard ground plane and study cab drawn at G.car's place in the Driving yard.
- src/main.js: startDrivingYard, yard logic branch, reset, loadWeek restore hooks, labs action.
- test/drivers/lab-driving/cab.mjs (new): start(door,{seed}) opens Labs then Driving yard by keys only; RESET export.
- build/DECISIONS.md: B-186 to B-190 appended.

# SB2 slice 1 report (The cab, B2)

Model: DeepSeek V4.1 Flash (deepseek-flash). Built on lane-base/look-b1, branch lane-SB2.
Build used: `node build.mjs --out /home/claude/dist-SB2` (build d4c3855dde60, then unchanged).

## Test results

| Oracle | Seed 1990 | Seed 20261207 | Notes |
|---|---|---|---|
| O1 | pass (keyboard and pad) | pass (keyboard and pad) | moved 14.901 m / 180 steps; turn 29.3 to 32.6 deg; 12.6 m/s before brake; 0.001 m/s after brake; yard seen |
| O2 plain | pass | pass | 30/60/144 fps same SHA c192d443e6e4eeda (1990), 6750b38dc593eb17 (20261207); moved 56.77 m; still differs |
| O2 route R | pass | pass | 1990: mark 409, save 91,540 bytes, restore ok, same SHA; 20261207: mark 415, save 92,707 bytes, restore ok, same SHA |
| O3 | pass | pass | (a) 60,120..600, one-frame steps 0/1, 60 in all; (b) both untilSteps-met calls refused, nothing banked; (c) frames+steps refused, nothing banked |
| O4 | pass | pass | rest 5.507 m back, 1.8 m up, hfov 62; no fov misses, no solid box hit, behind 0 deg |
| O5 | machine half pass, judge owed | machine half pass, judge owed | 4 keyframes + end per seed; misses only "judge owed: no verdicts record (B2_LOOK_VERDICTS)"; cab mesh 3.96 x 1.66 m, top 1.41 m at the cab's place |
| O6 | machine half pass, judge owed | machine half pass, judge owed | 6 frames, 18 simulations per seed, none flat or near black; misses only "judge owed: no fresh reviewer record (B2_AX11_VERDICTS)" |
| O7 | pass | (code read, no seed) | vehicle params camera match study; src/qr/cab.js steps Vehicle at 1/120; src/yard.js makes ChaseCam; no other chase camera class |

O5 and O6 judged halves are owed to the verifier's blind judge and fresh reviewer (oracle README "What is owed").
The tests were run once on each seed in this slice (O7 is a code read with no seed; route R was run on both seeds). They have not yet been run twice on both seeds, and the judged halves of O5 and O6 need the verifier's judge and fresh reviewer.

## Change by file

- src/door.js: frames+steps call refused; frames call with untilSteps already met refused, nothing banked (O3).
- data/labs.json: LAB-DRIVE built true; yard start row (x -800, z -800, ang 0, hour 10, dry, clearances).
- src/labs.js: Labs menu draws Driving yard as a built button (data-act labdrive).
- src/yard.js (new): study ChaseCam with defaultParams on level open world; proxy of study Vehicle in scene local frame; yardReset/yardStep.
- src/qr/cab.js: snapVeh/restoreVeh whole study Vehicle + cab keys snapshot for save/restore.
- src/saving.js: save carries G.car.vehSnap; restore puts it back and keeps Frank at the wheel in the yard.
- src/drive.js: setYard(skip map-edge deepIn), afterLoad (cab last pose after restore).
- src/render/carmodel.js (new): study carmodel.js ported (Geo, canvas helpers, buildPlayerCar), roof sign MICKEY'S, fictional plate F417 MRD; buildStudyCab export.
- src/render/sync.js: yard ground plane and study cab drawn at G.car's place in the Driving yard.
- src/main.js: startDrivingYard, yard logic branch, reset, loadWeek restore hooks, labs action.
- test/drivers/lab-driving/cab.mjs (new): start(door,{seed}) opens Labs then Driving yard by keys only; RESET export.
- build/DECISIONS.md: B-186 to B-190 appended.

## git diff --stat lane-base/look-b1...HEAD (three dots, base origin/lane-base/look-b1)

```
See below, filled at commit.

 build/DECISIONS.md               |   5 +
 build/HANDOFF.json               | 222 ++++++++---------
 data/labs.json                   |  14 +-
 lane/HANDOFF.md                  |   9 +
 lane/REPORT.md                   |  76 ++++++
 lane/STATE.json                  |  22 ++
 lane/TASKS.md                    |  12 +
 src/door.js                      |   2 +
 src/drive.js                     |   9 +-
 src/labs.js                      |   2 +
 src/main.js                      |  62 +++++
 src/qr/cab.js                    |  35 +++
 src/render/carmodel.js           | 515 +++++++++++++++++++++++++++++++++++++++
 src/render/sync.js               |  42 +++-
 src/saving.js                    |   7 +-
 src/yard.js                      |  34 +++
 test/drivers/lab-driving/cab.mjs |  25 ++
 17 files changed, 967 insertions(+), 126 deletions(-)
```

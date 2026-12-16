# SB2 slice 1 tasks

1. [x] Read brief, oracles, B2 block, code map, labs and cab code (check: done).
2. [x] Write TASKS.md and commit (check: lane file committed 89e8f5ed8).
3. [x] Fix door frames call (O3): refuse frames+steps, refuse untilSteps already met (check: O3 pass both seeds, 60/120..600, one-frame 0/1, refused calls bank nothing).
4. [x] Driving yard lab: Labs menu entry, start/reset, cab on open ground, keys and pad drive, control movesFrank (check: O1 pass both seeds, keys and pad).
5. [x] ChaseCam from src/qr/camera.js in driving yard with world blocked/ground (check: O4 pass both seeds, rest 5.507 m back, 1.8 m up, hfov 62, behind 0 deg).
6. [x] Draw cab with study car model at G.car place (check: O5/O6 machine halves pass both seeds; judged halves owed to verifier).
7. [x] Save/restore carries study vehicle whole for route R (check: O2 route R pass both seeds, same SHA as plain).
8. [x] Driver test/drivers/lab-driving/cab.mjs by keys only (check: O1/O2/O4/O5/O6 starts succeed on both seeds).
9. [x] Run B2 oracles on both seeds once; O2 plain and route R both seeds pass; O3/O4/O7 pass; O1 pass; O5/O6 machine pass judge owed (check: outputs in lane/REPORT.md).
10. [x] Write build/HANDOFF.json (handoff_check VALID) and lane/REPORT.md, lane/HANDOFF.md, commit (check: ede9ce0f8 and before).
11. [ ] Run full B2 suite twice on both seeds and get O5/O6 judged halves (next slice / verifier).
12. [ ] Carry study car to the street's cab and parked cars per his pick of 15 Dec 21:18 (next slice).

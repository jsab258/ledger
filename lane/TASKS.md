# SC6 slice 7 tasks

1. Read brief, slice 6 hand-off, check8 verdicts, F01 frames beside the five game views (landing grey, bright, rain; Mickey's front grey, bright); measure luma stats. DONE.
2. Read src/render/effects.js, grime.js and look.js light, sky, mirror and grade paths; list the levers for grey-day wet sheen (landing deck, quay setts, Mickey's flags) and bright-spell sun, shadows and contrast; probe the sunlit mask at landing and Mickey's front. CHECK: written list with the code lines.
3. Trial grey-day sheen levers on a rebuilt copy: frames landing-grey, landing-rain, mickeys_front-grey; compare mean/std against F01 and slice 6. CHECK: measured stats.
4. Trial bright-spell levers: cast shadows, glare on water, ground mirror, contrast, holding C6-O3 at Mickey's front (single-seed o3one first). CHECK: stats and O3.
5. Keep the changes that hold; rebuild; retake the five views at 1600x900 beside F01; commit source and data.
6. Run official C6 tests on final build both seeds: O1, O2, O3, O5, O7 (no render). CHECK: lane/REPORT.md.
7. Write build/DECISIONS.md B-line, build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit clean.

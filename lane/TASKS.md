# SC6 slice 7 tasks

1. Read brief, slice 6 hand-off, check8 verdicts, F01 frames beside the five game views; measure luma stats. DONE.
2. Read effects.js, grime.js, look.js light/sky/mirror/grade paths; probe sun, mask and eye state at the landing and Mickey's front. DONE: the hill ground above the mirror plane had lvl 0 (no reflection at all), the mirror picture was half size and the film read it at mip 1.2; the spell sun is the real afternoon sun just outside the landing frame.
3. Trial grey/bright levers: qSky dome term on ground and wet-ground specular boost (no visible gain, landing-grey std fell), spell exposure 1.46 / sky gain 1.40 (brighter, no more spread), film mirror level 1.2 to 0.35, full-size mirror, planar mirror projection uReflVP and lvl 1 for ground. DONE: trials reverted except the last three; road at Mickey's front now shows reflected sky and walls.
4. Official C6-O3 on build a9810f23626d both seeds: PASS landing 1.294/1.293, Quay Street 0.875, Mickey's front 0.821. CHECK: lane/o3-new.json.
5. Official C6-O1, O2, O5 both seeds: PASS; C6-O7 no-render both seeds: PASS; data validator 0 failures. CHECK: lane/o125-new.json.
6. Retake the five views on the final build at 1600 by 900 JPEG beside F01's; write build/DECISIONS.md B-191, build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit. CHECK: clean tree, committed.

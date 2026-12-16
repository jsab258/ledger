# SC6 slice 5 tasks

1. Read the brief, lane hand-off, slice 4 report, LOOK-1 hand-off, the five frames beside F01's, and measure their luma stats. DONE: bright frames far too bright and flat (landing mean 154 against F01 108; Mickey's front 131 against 87); grey/rain frames close in mean but lower in contrast (std 37-39 against 46).
2. Run official C6-O3 baseline on build 2e1c938bca3f. DONE: pass both seeds (1.391 / 0.888 / 0.810), 3 min 3 s.
3. Find the levers for the bright spell: probe exposure, sky gain, sky share, wet-ground mirror and saturation; inspect frames and stats. DONE: the spell sat in the tone map's shoulder, so exposure 2.15 to 1.15 with sky_gain 0.9 to 1.78 moved the street into mid tones while keeping sky and sea display level; uSkyMir spell back to 1; spell saturation 1.1 (F01's). O3 failed at 0.779 at Mickey's front; sky_share 1.72 and sky_gain 1.78 brought O3 to 0.801 pass.
4. Tune grey/rain film (lift, giveback, roughness, lod) and grey key; test frames. DONE, reverted: film lift 2.7 lowered frame contrast (std 33 against 39) and grey key 0.8/1.25/0.85 changed little; no gain held.
5. Build final a534fcc4d8b9, run official C6-O3 both seeds, retake the five frames as 1600x900 JPEGs under 500 KB beside F01's. DONE: O3 pass both seeds (1.291 / 0.861 / 0.801); frames retaken and measured.
6. Run official C6-O1 and C6-O2 on the final build; write build/HANDOFF.json, build/DECISIONS.md B-189, lane/REPORT.md, lane/HANDOFF.md; commit. DONE.

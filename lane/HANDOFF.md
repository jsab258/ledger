status: continue

What I did: rebuilt dist-SC6 from slice 2's source and re-ran the official C6-O1 and C6-O3 on both seeds (both pass; O3 1.458 / 1.011 / 0.898 on both). Wrote test/builder/SC6/probe.mjs (eye, exposure and O3 ratio on the three stands in 90 s). Probed seven bright-spell settings to cure the washed-out spell without losing O3; every trial was reverted, so src/ and data/ are as slice 2 left them.

What is next: the bright spell still reads washed out beside F01's bright frames. Measurements in lane/REPORT.md: exposure is the only strong lever on the shaded mean; sky light share barely moves it (eye measure rises and shade is mostly wet-ground sky reflection); darkening the visible sky lowers the O3 ratio because the sunlit view (grime.js VIEW_F) leaves sky/water pixels as drawn, so dark sky pixels join the shade set (Mickey's shaded mean 0.544 to 0.442 at visible gain 0.55). Decide how that view should treat sky/water, or find a highlight-shoulder lever, then retake the five frames and run C6-O4, O6 and C5b-O1/O4.

Files that matter: test/builder/SC6/probe.mjs, data/look.json (look.spell_exposure 2.7), src/render/grime.js VIEW_F and effects.js (bright spell), lane/REPORT.md.

Checks ran: C6-O1, O2, O3 and O5 official pass both seeds; data validator 0 failures; build built e17372b1ed45; probe seed 1990 matches O3; not run: O4, O6, earlier steps' tests.

# SC6 slice 2 tasks

1. Fix wet() material merge for shared indoor/outdoor materials and glass row; check by reading the oracle's O1 rules.
2. Build dist-SC6; run C6-O1, C6-O7 and C6-O3; record results.
3. Tune the bright spell shade (look.spell_exposure or spell_sky_light_share) so C6-O3 passes, re-check C5b-O6 glare.
4. Retake the five views (landing grey/bright/rain, Mickey's front grey/bright) beside F01's; tune wet ground/sky so each is at least as good as F01; save frames under test/builder/SC6/.
5. Run earlier steps' touched tests (C5b-O1, C5b-O6, C6-O2, C6-O5) on both seeds; write lane/REPORT.md and build/HANDOFF.json.

# SC6 slice 2 tasks

1. Fix wet() material merge for shared indoor/outdoor materials and glass row; check by reading the oracle's O1 rules. DONE (src/main.js).
2. Build dist-SC6; run C6-O1, C6-O7 and C6-O3; record results. DONE: O1 pass both seeds; O3 pass both seeds at spell_exposure 2.7; O7 pass both seeds on a no-render copy (logic only).
3. Tune the bright spell shade so C6-O3 passes, re-check C5b-O6 glare. DONE: spell_exposure 2.7; C5b-O6 pass both seeds.
4. Retake the five views beside F01's. PART DONE: frames taken and saved under test/builder/SC6/ with F01's four; bright spell at 2.7 reads washed out beside F01, tuning still to do.
5. Run earlier steps' touched tests (C6-O2, O4, O5); write lane/REPORT.md and build/HANDOFF.json. PART: C6-O2 timed out at 240 s with no result; O4 and O5 not run; report and hand-off written.

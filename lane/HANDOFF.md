status: done

What I did:
- Renamed the 27 code.law tuning rows in data/tune.json to names saying what they tune, each src naming its current src/game/law.js line(s).
- Removed code.law.stage and code.law.owed from data; restored DS Ellis's stage and owed-step values as named constants in src/game/law.js (same values: stage 1, 2, 3; owed 2, 3).
- Added test/builder/j25_law_rows.mjs guarding row names, src lines, unchanged values and in-code constants.

Next: none; brief's done line met.

Files that matter:
- data/tune.json
- src/game/law.js
- test/builder/j25_law_rows.mjs
- lane/REPORT.md

Checks run and results:
- test/builder/j25_law_rows.mjs: FAIL on origin/stage-1-build snapshot (149 faults), PASS on this branch.
- node test/oracles/A3/run.mjs: O1 PASS, O2 PASS, O3 PASS, O4 PASS (exit 0).
- data_validator: 0 failures in 290 files; numbers lint: 0 over in 0 of 118 files.

# J25 tasks

1. Read the brief, review finding 2, law.js, tune.json law rows and A3 oracle README. Check: done.
2. Rename the 27 tuning rows of code.law.* in data/tune.json to names saying what they tune, read them in src/game/law.js under the new keys and names. Check: numbers lint and data validator clean.
3. Remove code.law.stage and code.law.owed from data/tune.json; put DS Ellis's stage and owed-step identifiers back in src/game/law.js as named constants beside their siblings. Check: source read and test.
4. Set each renamed row's src to the current lines of src/game/law.js where it is used. Check: new builder test passes.
5. Write test/builder/j25_law_rows.mjs guarding the fix; run it against stage-1-build (must fail) and this branch (must pass). Check: both runs recorded.
6. Run test/oracles/A3/run.mjs on this branch; all four pass. Check: oracle output.
7. Write lane/REPORT.md with cause, change by file, test before and after, oracle results, git diff --stat; commit. Check: report committed.

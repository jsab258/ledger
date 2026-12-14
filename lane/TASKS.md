# J25 tasks

1. Read the brief, review finding 2, law.js, tune.json law rows and A3 oracle README. Check: done.
2. Rename the 27 tuning rows of code.law.* in data/tune.json to names saying what they tune, read them in src/game/law.js under the new keys and names. Check: numbers lint and data validator clean.
3. Remove code.law.stage and code.law.owed from data/tune.json; put DS Ellis's stage and owed-step identifiers back in src/game/law.js as named constants beside their siblings. Check: source read and test.
4. Set each renamed row's src to the current lines of src/game/law.js where it is used. Check: new builder test passes.
5. Write test/builder/j25_law_rows.mjs guarding the fix; run it against stage-1-build (must fail) and this branch (must pass). Check: both runs recorded.
6. Run test/oracles/A3/run.mjs on this branch; all four pass. Check: oracle output.
7. Write lane/REPORT.md with cause, change by file, test before and after, oracle results, git diff --stat; commit. Check: report committed.

Fix round 1 (Claude check):
8. MUST: rename code.law.ellis_sign_talk_min_regard to ellis_sign_talk_hostile_regard_limit, law.js constant to match, note saying regard must be above minus this value; update test. Check: test passes on branch.
9. NOTE: rename code.law.spot_notice_tell_seconds to scene_tell_seconds covering both spot and tape tells; update law.js and test. Check: test passes.
10. NOTE: test section 3 asserts all five ELLIS_STAGE/OWED constants by name and value, and each sits at the right field comparison. Check: mutation runs fail.
11. NOTE: set unit on all 27 renamed rows; notes in plain words; test fails on missing unit. Check: report and lints.
12. Rerun stage-1-build fail, A3 oracles, lints; rewrite REPORT; commit. Check: all recorded.

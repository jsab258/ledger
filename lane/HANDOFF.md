status: done

What I did:
- Fix round 1: renamed code.law.ellis_sign_talk_min_regard to code.law.ellis_sign_talk_hostile_regard_limit (note says regard must be above minus this value; constant N_ELLIS_SIGN_TALK_HOSTILE_REGARD_LIMIT, still negated in law.js).
- Renamed code.law.spot_notice_tell_seconds to code.law.scene_tell_seconds (constant N_SCENE_TELL_SECONDS), covering both the spot tell and the tape tell.
- Filled unit on all 27 renamed code.law rows and rewrote their notes in plain words; values unchanged.
- Test section 3 now asserts all five ELLIS_STAGE/OWED constants by name and value (1, 2, 3, 2, 3) and that each is compared with its right field (stage or owed); also checks units are present.
- Test: FAIL on origin/stage-1-build snapshot (186 faults), PASS on this branch. Mutation checks (OWED_BODY = 5, swapped stage constants, wrong field comparison) all fail the test.

Next: none; brief's done line met.

Files that matter:
- data/tune.json
- src/game/law.js
- test/builder/j25_law_rows.mjs
- lane/REPORT.md

Checks run and results:
- test/builder/j25_law_rows.mjs: FAIL on stage-1-build (186 faults), PASS on this branch.
- node test/oracles/A3/run.mjs: O1 PASS, O2 PASS, O3 PASS, O4 PASS (exit 0).
- data_validator: 0 failures in 290 files; numbers lint: 0 over in 0 of 118 files.

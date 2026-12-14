1. MUST: src/game/law.js, new constants hunk (`ELLIS_STAGE_MANHUNT = ELLIS_STAGE_INVESTIGATING + 1;` and `ELLIS_OWED_WITNESSED_KILLING = ELLIS_OWED_BODY + 1;`). Stages 1 and 2 and owed step 2 are written as bare literals, but the two 3s are built by arithmetic. That reads as a way round the A3 numbers lint, the very check this job serves. It also makes "witnessed killing" depend on "body" being one below it. Write both as the literal `3`. If the numbers lint then counts them, use the lint's own exemption for named identifier constants, or else say plainly in lane/REPORT.md that the lint counts them. Do not hide them.

2. MUST: test/builder/j25_law_rows.mjs, section 3 (the `consts` parser and the `hasVal` checks). The parser accepts `NAME + n` only so that the dodge in finding 1 passes. The checks also assert only that some ELLIS_STAGE_ constant is 3 and some ELLIS_OWED_ constant is 3. A wrong value such as `ELLIS_OWED_BODY = 3` or `ELLIS_STAGE_ASKING_ROUND = 2` would still pass, so the "same values 1, 2, 3, 2, 3" claim is not guarded. Assert each of the five named constants by name against its value, as plain literals, and drop the `+ n` branch once finding 1 is mended.

3. NOTE: data/tune.json, row `code.law.ellis_sign_talk_min_regard` (src/game/law.js:105). The code tests `regard > -N`, so the least regard is -0.5, not the 0.5 the name says. Rename it to say it is the size of the dislike allowed, for example `code.law.ellis_sign_talk_dislike_below`, and keep the value unchanged.

4. NOTE: data/tune.json, row `code.law.spot_notice_tell_seconds`. Its src names law.js:352, the police tape line in watchedStep, which is not the spot notice. Either give the row a name that covers both uses, or say in its note that the tape line shares it.

5. NOTE: data/tune.json, row `code.law.spot_look_about_turn_radians` (law.js:325). It is added once per step, not per second. Put `_per_step` in the name so a tuner does not read it as a rate.

VERDICT: PARTLY. The renames, the src lines, the unchanged values and the A3 oracles are in order, but the build should not take the work in until the stage and owed constants are honest literals and the test checks each of them.

(Reviewed by claude-opus-5-5 through the Claude API.)

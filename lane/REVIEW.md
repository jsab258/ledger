1. NOTE. `BLUEPRINT-04-place.md`, GD-01 "Map file (24 Nov)" line. It now reads "map.json gives the crossings as 548 m by road and 475 m on foot, recomputed from the drawn graph at C7b and recorded in map.json". That wording says the recomputation is done and that 548 and 475 are its result. Neither is true yet: the drawn lengths differ from G1's, and C7b is where they get recomputed. Fix: "map.json gives the crossings as 548 m by road and 475 m on foot (the G1 figures); at C7b they are recomputed from the drawn graph and recorded in map.json". FIT-G1's How it works and GD-01's How it works still give 548 m and 475 m, so the same pointer is worth adding there.

2. NOTE. `STAGE-1-PROMPT.md`, C8 Proves and Finish. The Proves line is a placeholder: "no story named yet; the lane proposes none". Finish says "the builder changes data/fares.json rules.pay" but gives no pay rule, so a C8 oracle has no story to drive and no price rule to test against. This follows the advisor's recommended answer and the worker disclosed it, but the advisor must name the story and the rule before C8's oracle is written. Fix: record this as an open item in the hand-off to the build, not only in the prompt.

3. NOTE. `COVERAGE-1.csv` and `STAGE-1-PROMPT.md`. Only the S02 row was changed, and C8 no longer proves "S02's fare". Grep COVERAGE-1.csv for other rows with `proved_by` S02 and `built_in_step` C8 or C9, and for S02 at C9 in the stage's story list. The worker's own checks (`cover_check`, `order_check`) passed but may not catch a stale `proved_by`. Fix: run that grep and correct any row left naming C9 or C8 for S02.

Earlier-round MUST points:
- MUST 1 (gap limits): fixed. C13 Finish and FIT-G5 now give 240/120 s for Mickey's door and 450/240 s for the yards' lane and the landing.
- MUST 2 (S02 at C9 against the COVERAGE row): fixed. S02 is out of C9 Builds and in C11 Builds, Proves and Finish, matching the COVERAGE row. The worker reports `cover_check` and `order_check` rerun at 0 failures; that output is not in the diff.
- MUST 3 (`door_in_sight_m 10` stated as an existing row): fixed. C13 Finish and FIT-G5 now word it as a builder instruction.
- NOTE 7 (C7b Reads duplicate entry): fixed. The two `data/map.json` entries are merged.

VERDICT: PASS. No MUST finding remains, so the build can take the work in, with the C8 fare story and pay rule left for the advisor to name.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

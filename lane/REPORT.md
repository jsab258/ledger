# J25 report: the law's numbers named for what they tune

## Cause
A3 lifted src/game/law.js's numbers into data/tune.json mechanically, naming 29 rows from the value or call
(t, ang, d_1p25, metres_99, max_arg_0, ...) and turning two identifiers into tunables (code.law.stage, code.law.owed)
whose change in data would quietly rewire DS Ellis's steps. Their siblings stayed in code.

## Change by file
- data/tune.json: 27 code.law tuning rows renamed to say what they tune, each with a unit, a plain-word note and a
  src naming its current lines in src/game/law.js; code.law.stage and code.law.owed rows removed. All values
  unchanged. Fix round 1: ellis_sign_talk_min_regard renamed ellis_sign_talk_hostile_regard_limit (note says regard
  must be above minus this value: the real floor is minus 0.5); spot_notice_tell_seconds renamed scene_tell_seconds
  (it times both the tell at the spot and the tape tell); units filled on all 27 rows.
- src/game/law.js: reads the 27 renamed rows under matching constant names (the regard constant is
  N_ELLIS_SIGN_TALK_HOSTILE_REGARD_LIMIT, negated as before; the tell constant is N_SCENE_TELL_SECONDS); stage and
  owed numbers are named constants in code (ELLIS_STAGE_ASKING_ROUND = 1, ELLIS_STAGE_INVESTIGATING = 2,
  ELLIS_STAGE_MANHUNT = 3, ELLIS_OWED_BODY = 2, ELLIS_OWED_WITNESSED_KILLING = 3).
- test/builder/j25_law_rows.mjs: new test guarding row names, units, src lines, unchanged values, and the five
  in-code constants by name, value and the field each is compared with.
- lane/TASKS.md: work plan.

## Test before and after
Before, on origin/stage-1-build (archive snapshot):
`node test/builder/j25_law_rows.mjs --root <stage-1-build>`
FAIL j25_law_rows (186): identifier tunable present: code.law.stage; code.law.owed; law.js still reads
code.law.stage or code.law.owed through num(); all 27 old mechanical row names still present; missing new code.law
rows; no units. Exit 1.

After, on this branch:
`node test/builder/j25_law_rows.mjs`
PASS j25_law_rows: 27 law tuning rows named, sourced and unchanged; stage and owed identifiers named in code. Exit 0.

Fault checks on scratch copies (all exit 1): ELLIS_OWED_BODY = 5 -> fails (2 faults); swapped stage constants 1/2 ->
fails (3 faults); f.stage === ELLIS_STAGE_ASKING_ROUND changed to f.owed -> fails (2 faults).

## A3 oracles
`node test/oracles/A3/run.mjs` exit 0:
- PASS O1 the data spine present, valid by schema with src, and loaded by the game: homes missing 0, validator
  failures 0 over 290 files (0 of 9687 records without src), homes the bundle does not read 0.
- PASS O2 the numbers lint clean: NUMBERS LINT: 0 numbers over the record in 0 of 118 files.
- PASS O3 the 14 fares and the written strings carried over into data: fares not carried 0 of 14; written
  strings absent 0 of 2255.
- PASS O4 each sweep figure in its data home: 0 of 155 sweep rows not homed.

Also: `python3 harness/data_validator.py --data data`: 0 failures in 290 files (0 of 9687 records without src).
`node harness/numbers.mjs --root . --modules /home/claude/ready-start/node_modules --show`: 0 numbers over.

## git diff --stat origin/stage-1-build...HEAD
```
 data/tune.json                | 238 ++++++++++++++++++-----------------------
 lane/CRITIQUE.md              |  16 +++
 lane/HANDOFF.md               |  21 ++++
 lane/REPORT.md                |  51 +++++++++
 lane/STATE.json               |  26 +++++
 lane/TASKS.md                 |  16 +++
 src/game/law.js               | 124 +++++++++++-----------
 test/builder/j25_law_rows.mjs | 137 ++++++++++++++++++++++++
 8 files changed, 440 insertions(+), 189 deletions(-)
```

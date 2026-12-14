# J25 report: the law's numbers named for what they tune

## Cause
A3 lifted src/game/law.js's numbers into data/tune.json mechanically, naming 29 rows from the value or call
(t, ang, d_1p25, metres_99, max_arg_0, ...) and turning two identifiers into tunables (code.law.stage, code.law.owed)
whose change in data would rewire DS Ellis's steps. Their siblings stayed in code.

## Change by file
- data/tune.json: 27 code.law tuning rows renamed to say what they tune; each src now names its current lines in
  src/game/law.js; code.law.stage and code.law.owed rows removed. All values unchanged.
- src/game/law.js: reads the 27 renamed rows under matching constant names; stage and owed numbers are now named
  constants in code (ELLIS_STAGE_ASKING_ROUND, ELLIS_STAGE_INVESTIGATING, ELLIS_STAGE_MANHUNT,
  ELLIS_OWED_BODY, ELLIS_OWED_WITNESSED_KILLING) with the same values 1, 2, 3, 2, 3.
- test/builder/j25_law_rows.mjs: new test guarding row names, src lines, unchanged values and in-code constants.
- lane/TASKS.md: work plan.

## Test before and after
Before, on origin/stage-1-build (archive snapshot):
`node test/builder/j25_law_rows.mjs --root <stage-1-build>`
FAIL j25_law_rows (149): identifier tunable present: code.law.stage; code.law.owed; law.js still reads
code.law.stage or code.law.owed through num(); mechanical row names still present: code.law.ang,
code.law.beat_heard_within_metres, ... (all 27 old tuning keys); missing new code.law rows. Exit 1.

After, on this branch:
`node test/builder/j25_law_rows.mjs`
PASS j25_law_rows: 27 law tuning rows named, sourced and unchanged; stage and owed identifiers named in code. Exit 0.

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
 data/tune.json                | 130 ++++++++++++++++++------------------------
 lane/HANDOFF.md               |  19 ++++++
 lane/REPORT.md                |  49 +++++++++++++++++
 lane/TASKS.md                 |   9 +++
 src/game/law.js               | 124 +++++++++++++++++++++-------------------
 test/builder/j25_law_rows.mjs | 121 +++++++++++++++++++++++++++++++++++++++
 6 files changed, 317 insertions(+), 135 deletions(-)
```

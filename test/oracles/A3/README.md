# A3 oracles: The data spine

Written by the verifier opening A3 (run hb-20261208-1943-verify, 8 December 2026, carrying on from the in-hand entry
of hb-20261208-1844-verify), from STAGE-1-PROMPT heading 5 A3 (Builds, Reads blueprint/data/DATA-BUILD-STATUS.md,
Finish), BUILD-METHOD's A3 line and 4.12, TP-09 and BLUEPRINT-09 9.13, TECH-PLAN 5 point 5, COVERAGE-1.csv's A3 rows,
the blueprint data (production/lane/blueprint/data/) and the data sweep (production/lane/blueprint/data-sweep/).
Read-only to the builder from "A3 tests red" on (BUILD-METHOD 4.4).

Run: `node test/oracles/A3/run.mjs [--out RESULT.json] [--only O1,O3]`

- A3 proves no story, plays nothing and has no second route: every oracle is a reading of the repository, so the
  two seeds do not apply (the record is the same from any seed; the two runs at check 2 compare records).
- LEDGER_NODE_MODULES names the ready-made start's node_modules (default /home/claude/ready-start/node_modules),
  used by O1 (esbuild) and O2 (acorn). A3_DATA and A3_SRC point the Python oracles at calibration copies; run.mjs
  clears both, so a check always reads the repository's data/ and src/.
- Mark checked: volume (trial), Opus, kept as heading 4 names A2 and A3 the trial on Claude Opus 5.5 (heartbeat.py's
  builder: line decides the model).

| Id | Checks | Source line |
|---|---|---|
| O1 | (a) every home in A3's Builds line present in data/ (a folder or own-lines glob: every file the blueprint's holds, by name); (b) harness/data_validator.py --data data: 0 failures (frozen schemas, src on every record, the 120 s clock); (c) the game's bundle (esbuild metafile of src/main.js, build.mjs's options) reads each home, a folder or glob at least one of its files (tools/, map-topdown.svg and schemas.json exempt from c) | A3 Finish "every loaded record valid by schema, with its src"; A3 Builds; TP-03.1 to TP-03.5; 9.13.2; BUILD-METHOD 4.12 |
| O2 | harness/numbers.mjs over the game: exit 0, no number over its record | A3 Finish "the numbers lint clean ... Both checks count from here"; heading 2 |
| O3 | (a) the 14 fares (fixtures/fares-at-opening.json, frozen from src/game/tune/fares.js FARES at the opening): each as the blueprint's fares.json ride whose src names "fares.js ID" (priest is brendan_walsh.1, and so on), carried into data/fares.json with the same id, src, from, to, wrinkle, when and lines, and no text the ride and the old table share left in src/ (moved, one home); (b) every written string (two words or more; metadata, open_* and *_src keys aside) of the blueprint's ui-text.json (1,064) and ledger-texts.json (1,191) verbatim among the string values of the game's file of the same name | A3 Finish "the 14 fares and the written strings carried over"; TP-09; BLUEPRINT-09 9.13; TECH-PLAN 5 point 5 |
| O4 | each of the 155 DATA-SWEEP.csv rows whose data_file names a home A3 builds (not none, economy, scenes/ or paper-map.svg) has that home in data/ and a record there whose src names its part_id (token match); a row naming two homes needs each; schemas.json (9.13.2) is homed by its presence | A3 Finish "each sweep figure in one data home"; A3 Builds data-sweep/ (9.6) |

Red on stage-1-build at the opening (9c3a1f19, the A2 green build), the same record twice:
- O1 fails: 34 of 35 homes missing (data/ holds only tune.json); validator 0 failures over that one file; 31 homes the
  bundle does not read (it reads data/tune.json through src/game/data.js).
- O2 fails: NUMBERS LINT 618 numbers over the record in 47 of 114 files.
- O3 fails: 14 of 14 fares not carried (no data/fares.json; their texts in src/game/tune/fares.js); written strings
  absent 2,255 of 2,255.
- O4 fails: 129 of 155 sweep rows not homed (the 26 homed are tune.json's, which the game's tune.json already carries).

Calibration (the measured value beside each threshold; every red comes from the missing capability itself):
- O1, the blueprint's data taken as the game's (A3_DATA): homes missing 0; validator 2,699 failures over 289 files
  (2,693 of 9,660 records without src), so the builder must mend records, not only copy; threshold 0. A planted
  people file removed: missing 1. A planted 60 s clock in the game's tune.json: validator 1 failure. Bundle reading:
  on the head data/tune.json is read and the other 31 homes not, so (c) separates loaded from unloaded.
- O2: 618 over on the head; threshold 0 (the lint's own record, frozen in harness/numbers-kept.json).
- O3, a calibration copy (blueprint data, src/ with the fare texts struck out of fares.js): passes, 0 of 14 and 0 of
  2,255. Planted faults each caught alone: one ride's line changed (lodger_ferry: terence_bould.1 differs in lines);
  one ui-text prompt changed ("Easy now." absent); one fare line left in code (priest: 1 text still in game code).
  The blueprint data alone with the code untouched: 13 of 14 fares fail only on texts still in code, strings 0.
- O4, the blueprint data taken as the game's: 22 of 155 rows not homed (src lacks the part id), so the builder must
  name them; a copy with those 21 src values extended passes (0 of 155); one part id struck out (1.3.5): fails 1;
  rooms.json removed: fails 11.

Notes for the verifier who checks A3: "one data home" is judged as each sweep row reaching the home the sweep names;
a figure kept twice is not detected by O4, and O3's fares part requires the move (no fare text left in code). O3's
expected rides are the blueprint's, which already carry the prototype's 14 fares redesigned (ids by person, hours
as windows): where the blueprint and the old table differ, the blueprint wins (heading 3).

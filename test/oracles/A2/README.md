# A2 oracles: Dead rules to zero

Written by the verifier opening A2 (run hb-20261208-1443-verify, 8 December 2026), from STAGE-1-PROMPT heading 5 A2
(Builds TP-02.2 and TP-02.4; Reads TECH-PLAN 2 and production/lane/DEAD-RULES-1345.md; Finish), COVERAGE-1.csv's
TP-02.2 and TP-02.4 rows, and the harness's dead-rules check (harness/dead_rules.mjs) and live test
(harness/monitors/monitors.mjs deadReaders()). Read-only to the builder from "A2 tests red" on (BUILD-METHOD 4.4).

Run: `node test/oracles/A2/run.mjs [--out RESULT.json] [--only O1,O3]`

- LEDGER_NODE_MODULES names the ready-made start's node_modules (default /home/claude/ready-start/node_modules);
  LEDGER_READY_START the ready-made start (default /home/claude/ready-start); A2_LOG_DIR the folder for door logs
  and O2's scratch build (outside the repository).
- A2 proves no story and has no second route: O2 runs from two seeds, 1990 and 20261207.
- O2 reuses A1's oracle plumbing (test/oracles/A1/lib.mjs).

| Id | Checks | Source line |
|---|---|---|
| O1 | harness/dead_rules.mjs over the game's src/ reads "DEAD RULES: 0", each of its six kinds 0 | A2 Finish "the dead-rules check reads zero"; TECH-PLAN 2 layer 4; TP-02.2; TP-02.4; DEAD-RULES-1345.md |
| O2 | every listener the simulation registers by on('event', fn), switched off alone on a scratch copy over the same seeded window from New game (two and a bit game hours, Frank walking), changes the digest of the monitors' world record and the whole save; the base run twice gives one digest; the oracle's planted calibration readers, on its own event '__a2probe.beat' sent through the game's bus at each 600-tick record point, judged live and dead; no untagged listener; readers not reached in the window listed, not failed | A2 Finish "a reader counting only if it changes simulation state"; TECH-PLAN 2 layer 4; deadReaders() |
| O3 | (regression guard, already passing) the town's files byte for byte as at the opening, and the town's own checks through the game's bridge and the ready-made start's compiled town (T2 to T12 against the C# Core's rows) all pass | A2 Finish "the town's goldens unchanged"; TECH-PLAN 2 layer 3 |

Red on stage-1-build at the opening (04950c39 plus the A1 hardening, the green A1 build 05c48fb6de88): O1 fails
(DEAD RULES: 231, kinds 30 + 109 + 25 + 56 + 2 + 9); O2 fails on both seeds (of 48 readers 9 fired in the window and
all 9 changed nothing: the act listeners in town.js, book.js, law.js, life.js, walks.js, traces.js, rivals.js and
dial.js, and law.js's town.hour; calibration live and dead as planted; base digest the same twice); O3 passes and is
kept as a regression guard (the town must stay as it is while dead rules are cleared).

Notes for the verifier who checks A2: the whole save is read by LEDGER.saveText() with its top-level "at" (the real
time the save was written) dropped; a reader is judged only if it fired in the window, so one that is live only in
later play is listed under notReached and judged by O1's static reading; an event's listeners are tagged by file,
line and event name on the copy, so a builder who moves a listener changes its tag, never its judgement.

Amended 8 December 2026 by hb-20261208-1643-verify on flag B-056 (stage-1-wip/A2, hb-20261208-1544-build): O2's
calibration readers were planted on 'town.hour', which A2's own finish leaves with no reader and so no longer sent;
they now listen on the oracle's own '__a2probe.beat', sent through the game's bus by the copy's core.js emit at each
record point. Proved before freezing again: on stage-1-build's head (the A1 build) O2 still fails as at the opening,
both seeds, with the same nine dead readers and the calibration live and dead; on stage-1-wip/A2 at 662fab829 it
passes, both seeds (48 readers, none fired in the window, 0 dead, 0 untagged, calibration live and dead, base digest
the same twice). The window is kept as written: on the branch no game reader fires in it, so O2 judges only that the
switch and digest are sound and that nothing fired is dead; O1's static count judges the rest, and dead rules stay an
invariant that later steps whose windows hold acts (A4 on) run again.

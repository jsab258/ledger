# harness/

Everything that judges the stage 1 game (BUILD-METHOD 4.12). Built by the harness author in phase 0,
frozen: the read-only guard rejects any builder change here; only a verifier amends it, with an audit line.

- ready-start.json: the ready-made start's files by size and SHA-256 (tools/lane/build/ready_start.py check).
- door-contract.schema.json: the only door calls and the shape of every answer; no world positions,
  holdings, card states, scores or Core records.
- door-record.mjs: drivers, oracles and bots call the door only through this; it logs every output.
- reads/reads.js: the harness's own screen() and mix(), injected before the game loads (installReads in
  door-record.mjs): words from the page as drawn (only visible elements marked data-door), people from the
  skinned meshes the renderer was really handed (head bone projected through the real camera; facesCamera
  from the head bone's own axis), the black-frame share from a 64 by 36 read-back, and sounds measured on
  the Web Audio graph at the last node carrying each sound alone (heard only above -60 dB, heardMs unbroken).
  The game's part: __ledgerReads.attach(renderer) once, and source.ledgerSound = 'name' on each sound.
  The recorder never asks the game's door for screen or mix. Test: node harness/tests/reads_test.mjs OUT.
- door_check.py: checks door logs and screen logs against the contract (--selftest plants eight faults).
- fixtures/, tests/: the clean logs and the checks' own tests.
- monitor-paths.json: the monitor channel's fixed paths into the records the simulation steps on (fitted to the
  base build; the verifier opening A1 amends them to the stage 1 core's records, never to a copy).
- monitors/collect.js: the collector, injected before the game loads and never handed to a driver: snapshots by
  those paths, the step timing cross-check (wrapStep, timing) and the second-copy probe (probe: a mark written
  into each monitored record is lost in one tick when the path holds a mirror; scratch runs only).
- monitors/monitors.mjs: FAULTS, the tick budget, the position guard over every person with whitelist.json
  (speed by mode, doors to their own building, no building-to-building hop, spawn points by who they serve, the
  crowd out of sight and 30 m off, pins), money flows by holder with a source deed, the Ledger-line trace (saw,
  heard, told, did; the cause from C4), the cheap scans (content, 1990 words, children, drink and gambling,
  markers, Frank never dies, no gun outside the range); deadReaders() is the dead-rules live test.
- dead_rules.mjs: the static dead-rules count, moved in from tools/lane/prototype (--src for another tree).
- whitelist.json, scans.json: frozen copies made by make_frozen.py from the blueprint data (check: they still
  match it); the monitors never read data/ at run time.
- base-list.json: what already fails on the base build over two runs of every monitor (monitors/run_base.mjs),
  each kind with the step until which it is logged and fails nothing (4.5).
- Tests: node harness/tests/monitors_test.mjs (31 cases); node harness/tests/dead_rules_test.mjs.
- clock.mjs: the seeded random source (mulberry32, as the prototype's stepped test clock; named streams that
  never shift each other) and the stepped clock; install() puts them on __ledgerClock for the launch seed;
  sameRecord() runs twice from one seed and names the first difference.
- determinism_lint.mjs: the banned reads of 4.12 in src/game/ and the town's bridge (direct, through window.,
  globalThis. or self., computed or destructured); presentation not read; exit 3 when nothing was read.
- numbers.mjs and numbers-kept.json: the numbers lint moved in (the prototype's counting; its record frozen
  here), over the simulation code; the tune and rule tables and presentation are not read.
- Test: LEDGER_NODE_MODULES=DIR node harness/tests/determinism_test.mjs (27 cases).
- data_validator.py and data-schemas.json: every record by schema, with its src. Files the frozen copy of the
  blueprint's schemas.json names are held to it whatever data/schemas.json says; others to the game's own
  schemas; a file no schema names fails; every record carries a src; every file is on the 120 s hour.
  python harness/data_validator.py --selftest (9 cases).
- readonly_guard.py: the read-only guard of 4.4 (the builder's own paths; the import closure of harness/ and
  test/oracles/; frozen drivers from build/frozen-drivers.json, a folder freezing all in it, a file path that file alone; DECISIONS.md and PROGRESS.md append-only);
  --base the red commit for the heartbeat and the verifier, --staged for the hook, --restore puts guarded files
  back. python harness/readonly_guard.py --selftest (15 cases).
  Base: the merge-base of the step's branch with stage-1-build (git merge-base origin/stage-1-wip/STEP
  origin/stage-1-build), so the build branch's own later commits (STATE.json, a verifier's amendment) never read as
  builder faults (dry run 1, finding 4).
- handoff.schema.json and handoff_check.py: build/HANDOFF.json in its three kinds (the builder's slice hand-off with
  the lens card's open items, the verifier's failure note, the verifier's oracle ruling), checked at every slice's
  end and in every verification (4.2, 4.5 point 7); --step STEP names the branch's step. Run it from the build
  branch's own files, never the builder's copy. A slice hand-off may carry the builder's short working_note (what
  is built, what is next, which files matter, which tests ran; EFFICIENCY-1 change 3); without one it is still valid
  and the check prints a NOTE line. python harness/handoff_check.py --selftest (20 cases: 17 hand-offs and 3 note warnings).
- hooks/pre-commit: the builder's hook, the read-only guard then tools/lane/build/commit_guard.sh (files over
  500 KB, images outside build/FINISH/ and build/diag/; bash tools/lane/build/commit_guard.sh --selftest).
- whitelist-base.json (make_base_whitelist.mjs): the base build's own rooms, homes and edges, in the prototype's
  frame, so the position guard means something on the start before A4a; run_base.mjs uses it by default.
- keyframes.mjs, keyframe-rubric.json, keyframe_rubric.py (verifier hb-20261208-1344-verify, the piece due before A2):
  keyframe capture and its rubric (4.5, 4.12). openKeyframes(page, door, {dir, set, seed}) takes 5 to 8 full-size
  pictures of a played story or lab (start, oracle checkpoints, end, any failure; a failure at the cap gives way to the
  latest checkpoint) into build/artifacts/, each beside the harness's reads at that moment and the four criteria
  screened by machine (scene readable, people grounded, interface legible and unclipped, action matching the
  capture's stated expectation); a failure frame carries the diagnostic bundle (seed, game-clock time, faults, console
  errors, the invariant, the error). The judge answers all four for every frame; keyframe_rubric.py check DIR
  VERDICTS.json refuses a short or endless set, an unjudged frame or criterion, a verdict with no reason, and a pass
  where the machine failed. On the stepped clock: capture after at least one step since the last input, and outside a
  fade; blank composited shots are retried (shots and shot_gap_ms in the rubric). Tests:
  node harness/tests/keyframes_test.mjs DIST OUT [--seed N] (16 checks: a clean set on the real game, one planted
  fault per criterion caught by its own screen alone, a frozen picture, the bundle, the count and the cap);
  python3 harness/keyframe_rubric.py --selftest (11 cases).
- perturb.mjs (verifier hb-20261209-0744-verify, the piece due before A4): the perturbations for second routes (4.5
  point 3, 4.12). pickRoute(routes, seed) picks one of the step block's Routes by seed (none gives null; all is H N P S
  R); pickMark(seed, lo, hi) a mark in logic steps inside the caller's window (the story's window, before its
  consequence), never outside it; perturb(door, {route, mark, replay}) gives back {door, applied}: a door with exactly
  the door's calls, handed to the driver in place of the recorder's, and applied(), kept apart from it, saying what
  the harness did (complete false: not a second route). P sends each key or mouse press as the pad press VERB-BOOK's
  "The pad, first values" binds to it (the map frozen in the file; W A S D the left stick, Z a light touch, Shift a
  stick click at press and release); a key with no single pad press stops the run with "P cannot carry" (route P not
  valid for that driver; never against the game). S saves at the mark and restores at once. R saves at the mark and
  restores it after replay steps, so a cue-driven driver meets the consequence again. H and N (built before C5 by
  hb-20261209-2343-verify): before the driver's first press or tick the harness holds the wait key (KeyZ standing
  still today; the binding home's B held sitting once C2 builds sitting, passed as waitKey) until the clock, given as
  clock() by the caller from the monitor channel, reads an hour on (H) or the caller's night() reads true (N), then
  lets go and hands over; refused with a RouteError if the story's window [lo, hi] would be left, or if the clock does
  not run at least twice its idle pace (a dead wait key or an idle stand). Test: node harness/tests/perturb_test.mjs
  [--dist CLEAN --fault-pad DIST --fault-restore DIST --fault-wait DIST] (40 offline cases; live, both seeds: P, S,
  R, H and N pass on the clean game, a door pad that reaches nothing fails P, a load that lands 30 steps off where it
  was saved fails S and R, a wait that does not run time fails H).
- playtest/ (verifier hb-20261222-1023-verify, the piece due before B4f, PLAYER-1): the AI playtester brought in from
  lane-2026-11 production/lane/playtest at 2019fb568, with the fresh player (play.py), the chair and the film at true
  speed (player.mjs, film.mjs, lib/probe.js, lib/session.mjs). Its README says how each is run. Tests: node
  harness/playtest/truespeed.test.mjs DIST SRC; python3 harness/playtest/play.py --selftest; node --test
  harness/playtest/lib/hisplay.test.mjs. footslip.mjs measures a planted foot. The proof of 22 Dec (proof/) was not passed. B3f's and B3b's oracles keep their own frozen copy (test/oracles/B3f/pt).

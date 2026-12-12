# Verify's mechanical checks in one command: what moves, what stays, how to measure it

Written 9 December 2026 by the second account (ACCT2-WEEK-1, job S1), on branch pc2/verify-mech, cut from origin/stage-1-build at 3de2c2eee. Source: production/lane/audit/AUDIT-1-EFFICIENCY-LESSONS.md (pc2/audit-1), ranked change 1: verify sessions take a third of session minutes, all on Claude Opus 5.5, mechanical work included. Nothing here is live until the advisor lands it under the lease. It is meant as next Monday's one change (RULINGS, 8 Dec: "one change a week, tried on two steps, kept only if the cost per green share falls").

## Shortfalls first

1. Nothing here has run on the build's Linux machine or on a real step's copy. The selftest ran on his work Mac with stand-in runners, a stand-in build and stand-in lints, and with the real read-only guard and the real commit guard on a scratch repository. The first real run is the first check after landing; see "Only on the build's machine" below.
2. The monitors part of check 5 uses harness/monitors/run_base.mjs, which idles the town for --ticks logic steps. It was written for the base build: it waits for LEDGER.G.story.phase to read "play", steps 0.05 s a tick where stage 1 steps 1/60 s, and loads Playwright relative to the harness folder rather than the ready-made start (the review's finding 8). Whether it runs on today's stage 1 build is unchecked, and it probably does not without a small amendment. If it does not, the script prints "monitors on the branch did not run" as flagged, never as a pass. The verifiers' own monitor runs walk the step's driver ("monitors over 6,000 walking ticks on both seeds", A4 and A5), so that run stays with the verifier in this version (below).
3. The regression set is every green step before the step being checked, once each. That is what the verifiers have run so far (A4, A5 and A6 all ran A1 to the step before). It is wider than 4.5 point 4 needs once stories start (S01, the story before, and stories sharing an edited part id). When C steps begin, the verifier should name the set with --regress, or a later change should read it from COVERAGE-1.csv.
4. A crash of the step's own runner is flagged, not failed. A crash may be the game's or the harness's, and only the second costs no attempt; the verifier decides. It is never read as a pass.
5. Check 2's "same record" compares every oracle's detail as text. A detail that carries a reading of the driver's polls (A4's O2 end distance, A5's ambient sound count) will be flagged every time. That is the right default (the verifier ruled each of these by hand), but it means most real runs will end "flagged", not "pass", until such readings leave the verdict detail or the runners mark them.
6. If pc2/tools-eff, pc2/tools-b4 or pc2/flash-builder land first, selftest_all.sh's last lines and verify.md's "Check a step" bullet may need a hand merge. This branch adds one line to selftest_all.sh (after token_split.py) and replaces one bullet of verify.md, so any conflict is small.

## What changed

- tools/lane/build/verify_mech.py (new). One command:
  `python3 /home/claude/trusted/tools/lane/build/verify_mech.py STEP --copy YOUR_COPY --state build/STATE.json --out /home/claude/verify-STEP.json`
  It writes one verdict file (JSON) and prints about 40 lines: one line a check with its status (pass, fail, flagged, n/a or not run) and detail, then "VERIFY-MECH: pass", "flagged" or "fail". Exit 0 pass, 1 fail, 2 flagged or incomplete, 3 usage.
- build/briefs/verify.md: the "Check a step" bullet.  The session still brings the step's branch up to date by hand (a conflict needs judgement), then starts the command in the background and does check 6's reading while it runs. It reads only the printed summary, rules on what is flagged and does the checks that stay its own. If the command breaks it checks by hand as before. Its session line gains "verify_mech": {verdict, minutes, flagged}. The in-hand entry at the 80-minute limit carries the verdict file, so the next session can go on with --resume. Every other line of verify.md is unchanged.
- tools/lane/build/selftest_all.sh: runs verify_mech.py --selftest.

## What moves to the script, check by check

| Check (BUILD-METHOD 4.5) | The script runs | Status rules |
|---|---|---|
| start | ready_start.py check; no merge in progress; stage-1-build and stage-1-wip/STEP both in the copy | fail stops everything |
| build | node build.mjs --out SCRATCH/dist from the copy, the build id kept (steps whose runner takes DIST) | fail stops the checks that run code |
| 1 guards | readonly_guard.py from the trusted copy over merge-base..branch (finding 4); commit_guard.sh over the same range; HANDOFF.json faults; the red commit and last checkpoint still ancestors of the branch (no force-push) | a breach fails and stops every check that runs the copy's code |
| 2 oracles twice | each seed twice with --seed where the runner takes it, else the whole runner twice; pass lists and details compared; a verdict that differs is run --reruns more times and reported "k of n" | red twice fails; a flip, a crash or a differing detail is flagged |
| 3 second route | the runner twice on each seed with --route pick where it takes --route (or with LEDGER_ROUTE=pick where its oracles apply the route themselves); a red re-run alone, "failed k of n"; the records must show it applied | n/a for runners with no route hook |
| 4 regression | every earlier green step's runner, once; a failure run again; still failing, run on stage-1-build's head built the same way | fails here and passes on the head: fail; fails on the head too: flagged (a finding or the box's noise); passes on the re-run: flagged |
| 5 invariants, scripted half | door_check.py over the door logs the runs wrote; determinism lint; numbers lint and data validator (from A3); dead rules --max 0 (from A2); run_base.mjs twice on the branch's build and the head's | a breach kind the head does not show is flagged |
| 6 audits, inputs | new build/DECISIONS.md lines with their ids; cover_check.py; added data lines naming triggers, overrides, goals, holders, deeds, doors or spawns | new decision lines are always flagged |
| 7 | handoff_check.py --step STEP; the step's COVERAGE-1.csv rows with no code home and no touched file naming them; added src lines that change a save version | rows and save lines flagged |

## What stays with the verifier's judgement

- Bringing the step's branch up to date, and any conflict in it.
- A ruling on every flagged line: a flaky verdict, records that differ, a regression failing on the head too (4.5 "Findings": a finding against the earlier step only when it also fails on the head), monitor kinds the head does not show (against harness/base-list.json and the step each kind counts from), a crash.
- Always, whatever the script prints:
  - check 5's monitors over the step's own driver on both seeds (today's walking runs);
  - check 6's staging read (does each person act from his own schedule and wants?), and each new decision line accepted or overturned with the change it requires;
  - check 7's code homes for the rows it lists, and a changed save version's converter and migration test on every pinned save;
  - any judged half of an oracle (A4a O3).
- Never passing a check the script marked fail or not run without running it.
- Everything after the checks: the merge "STEP green", fixtures, frozen drivers, the codebase map, COVERAGE-1.csv, STATE.json, the failure note, opening the next step.

## How it was tested

`python3 tools/lane/build/verify_mech.py --selftest`: 24 of 24 hold on his work Mac (9 Dec, about 20 s), after the review's fixes below. A scratch repository with a stage-1-build branch, a step branch, an earlier green step A8 and the step A9, stand-in runners in Python (the script takes --node) and stand-in tools in a scratch trusted folder. The real read-only guard and commit guard are copied in.
- Clean: every check passes, the only flag being the builder's new decision line B-101; check 2 ran per seed on both seeds; check 3 ran the second route; check 4 ran A8.
- Planted, each caught:
  - a failing oracle (check 2 fails, verdict fail);
  - a flaky oracle passing once in two (flagged "A9-O2 passed 2 of 4", never a pass);
  - a crash (runner exits 7 with no result: flagged as a crash, never a pass);
  - a guard breach (the builder edits its own oracle: check 1 fails, checks 2 to 5 not run, verdict fail);
  - a force-push (a recorded checkpoint not in the branch);
  - a fault listed in HANDOFF.json;
  - a file over 500 KB;
  - a copy not brought up to date (start fails, nothing else runs);
  - an earlier step failing only on this branch (check 4 fails);
  - an earlier step failing on the head too (check 4 flagged);
  - a monitor breach kind the head does not show (check 5 flagged);
  - a row with no code home (check 7 flagged);
  - the budget passed (every check not run, verdict never pass);
  - --resume keeping a finished check.
- Added after the review, each planted and caught:
  - a second route whose record says it was not applied (flagged);
  - the door logs read from where the runners write them (STEP_LOG_DIR);
  - `BRIDGE_SAVE_VERSION = 2` added (flagged for its converter);
  - a tracked file left modified in the copy (start fails);
  - the verdict file written check by check;
  - --resume after a guard breach still stopping the checks that run code.
- First version's own fault, found by the selftest: the stand-in runner's header was not valid Python, so every run crashed and the clean case read "flagged", not "pass". The crash was caught as a crash, which is the behaviour wanted.

## The fresh review and what changed after it

A fresh helper reviewed the first version against BUILD-METHOD 4.5, the old bullet, the A4 and A5 verified entries and the tools it calls (9 Dec). It found nothing dropped from the old bullet and twelve faults, all mended in the second commit except where said:
1. Door logs were looked for in COPY/build/artifacts, while the runners write them to the system temp folder (A1 common-logs.mjs, A4 a4lib.mjs, A6 a6lib.mjs): check 5's door check would never have run. Now every step's STEP_LOG_DIR points into SCRATCH/doorlogs, and the temp folder is read as well.
2. The save-version pattern missed BRIDGE_SAVE_VERSION and a data file's "version": now any "version...: N" or "= N" in src/ is flagged.
3. Check 3 passed on verdicts alone; the A4 and A5 verifiers checked "route applied". Now the record must show it, or the check is flagged.
4. The head worktree re-applied a cone-mode sparse list as --no-cone, dropping build.mjs and package.json, so the head never built. Now it keeps the copy's mode.
5. --resume after a guard breach ran the copy's code. Now a kept breach stops those checks.
6. The verdict file was written only at the end. Now after every check.
7. Check 6's data words needed exact quoted keys and missed "routine" and key_holder, door_id and the like. Now any key or value containing them is listed.
8. The monitors' page errors and "not measured" were ignored. Now each counts as a kind. Whether run_base.mjs runs on stage 1 at all is shortfall 2, not mended.
9. The oracles ran on the working tree while the guards checked the branch. Now the start fails if tracked files differ from HEAD or HEAD holds commits from neither branch, and --resume also keys on the tree.
10. A guard that crashed (exit 1 with no GUARDED line) read as a breach. Now it is flagged as broken.
11. A failed build stopped check 1. Now check 1 always runs.
12. A malformed HANDOFF.json read as "faults empty". Now it fails check 1.
Not mended: the script does not compare its build id with the one the builder recorded (not a 4.5 check; the A4 verifier did).

## J02's replay and what changed after it

J02 replayed the command on A4, A5, A6 attempt 1 and C5 (11 Dec 2026) and listed ten faults in
lane/SCRIPT-FAULTS.md. Six blocked a Monday landing: 2, 3, 4, 5, 7 and 10. All six are mended, and 1
and 6 as well; 8 and 9 are notes and stay as they were. The selftest is now 41 of 41 (about 21 s).

- 2, a judge-owed oracle read as fail. `twice` reads the detail's misses: when every miss is a judge-owed
  phrasing ("judge owed", "no verdicts record", "no record at") the oracle is `flagged` and listed as
  "judged: O6, O8" in check 2's line, never failed; a machine miss beside it still fails. Check 3 uses the
  same test. The oracles still judge themselves when C5_VERDICTS or C5_AX11_VERDICTS is exported before the
  run: the script passes the shell's environment through. Selftest: a runner reporting "judge owed" is
  flagged, the same runner with a pass record is a pass.
- 3, check 3 n/a where the oracle applies the route itself. A runner with no `--route` whose oracle folder
  names LEDGER_ROUTE or a "route: internal" line (C5's c5lib.mjs and README do) is run with LEDGER_ROUTE=pick
  in the environment, and the route must show applied as for the other steps. A route the harness refuses for one
  run (C5's H, at the title's clock) is flagged "not valid for this run", never failed, as the amendment says.
  Selftest: the route-folder case is the C5 shape; a runner whose oracles apply it is no longer n/a, and a
  refused route is flagged, not failed.
- 4, the route applied only in the top-level records. `route_evidence` reads each oracle's detail first,
  then a top-level `records` array (A4, A5 and A6 write one), never a name mentioned elsewhere. Selftest: a
  runner with bare per-seed passes but applied routes in `records` passes check 3.
- 5, the cover check looked for production/ in the trusted tools folder. cover_check.py takes `--repo` and
  reads that copy's plan, prompt, blueprint data, whitelist and base list; verify_mech passes the verifier's
  copy. Selftest: the real cover_check.py (not a stub) reads the scratch copy's plan through `--repo`.
- 7, one green route run read as a pass. Check 3 now runs the route twice on each seed, as check 2 runs the
  oracles; a red is re-run alone with `--only` and `--seed` where the runner takes them, `--reruns` times,
  and reported "failed k of n"; only all-red fails. Selftest: a route whose O2 fails one run of three is
  flagged "failed 1 of 4", never a pass.
- 10, `--resume` erased the checks it was resuming from. The kept checks are written into the result before
  the first partial file, and are kept ahead of `--only`, so a run cut off at the start, build or any later
  check leaves them in `--out`. Selftest: a resumed run cut off at check 2 still holds check 1 in its file.
- 1, the heartbeat's state commit read as a builder breach. A heartbeat-authored commit in the guard range is
  named, not a breach, when it changed only build/STATE.json and build/flash/*; one that changed anything
  else (src/, harness/) still fails. Selftest: both halves.
- 6, check 7's "no touched file naming it" filter. Every row whose `code_home` is empty is now flagged for
  reading, and the line separates "named in a touched file and still not homed" from the rest; an incidental
  name is never a home. Selftest: a row named in a data file with an empty code_home is still flagged.
- 8 and 9 are not mended: a reading-only detail is still compared (the note's shortfall 5), and the monitor
  half still runs run_base.mjs with its cost when it cannot speak to the build. Neither changes a verdict
  from pass to fail.

## R10's review and what changed after it

R10 (a fresh Claude check, 12 December 2026) found the V01 mends sound for faults 2, 5, 6 and 10, and
acceptable for the heartbeat, but fault 1's loosening of check 3's evidence rule had to be fixed first.
The mends in this second pass, each with a selftest:

- 1, check 3 accepted a route as applied when one seed showed it and another did not. `route_evidence`
  now reads every oracle's detail and the top-level records; any explicit not-applied (`routeApplied`
  false or null, `applied` null or false, `complete` false) is "unshown" and decides, and `complete`
  true counts only inside an applied object or beside the route's name. Check 3 requires every run on
  every seed to show it; one seed shown and one not is flagged. Selftest: "a route shown on one seed
  and explicitly not applied on the other is flagged, never a pass".
- 2, the `--only` rerun id was the text after the last hyphen. `only_id` takes the O-number ("C5-O6
  the grey-day view ..." gives O6). Selftest: the id extraction case, and the route reruns now isolate
  the oracle they mean.
- 3, check 3's judged and not-valid labels read one run's detail. Every failing run's detail is read
  now; a machine miss in any run goes to the "failed k of n" tally and fails. Selftest: "a machine miss
  in one run beside a judged miss in the other fails c3, never hides as judged".
- 4, check 1 matched "heartbeat" in the author name and looked only at the last commit on a state
  path. It now matches the heartbeat's whole commit identities and names each heartbeat commit by hash
  and file list; every commit that changed build/STATE.json or build/flash/* must be the heartbeat's
  own, so a builder's edit before a later heartbeat commit still fails; a heartbeat commit touching
  another path is reported, not a breach, when the guard is otherwise clean. Selftests: all three
  cases.
- 5, the review's missing selftest: a runner with no `--route` whose folder names LEDGER_ROUTE (C5's
  shape) is run with the route and passes, never n/a.

A small extra: the shell's exported LEDGER_ROUTE is removed from the base environment, so check 2's
plain runs are never coloured by a route meant for check 3; check 3 passes the route explicitly.

## How to measure the saving on two steps (his one-change rule)

- Land it alone on Monday, with no other change to verify.md, the verify tools or the oracles that week. Tag the session lines with "changes": ["verify_mech"] (AUDIT-1 lesson 7), so its effect can be told from anything else.
- Baseline: the three checking sessions logged with tokens before it.

  | Session | Step | Minutes | Tokens (all kinds) |
  |---|---|---|---|
  | hb-20261209-1148-verify | A4 | 52 | 20,680,170 |
  | hb-20261209-1743-verify | A5, then opening A6 | 49 | 17,909,282 |
  | hb-20261209-1946-verify | A6 | 51 | 9,993,239 |

  These figures are from STATE.json. Their tokens are mostly cache reads, which grow with every turn, so fewer turns is where the saving would show.
- Trial: the next two step checks that run the command from start to verdict.
  - For each: the session's minutes, session_tokens and verify_mech's own minutes.
  - Per green share: the step's verify minutes and the points they cost (the weekly meter's readings, as EFFICIENCY-1 counts them).
  - A check that breaks the command and goes by hand is not counted.
- Kept only if verify's cost per green share falls on both steps against the baseline's mean, and if no check the script passed is later found failed (a review or gate finding traced to a check it ran). A change that lets a fault through is not a saving (EFFICIENCY-1).
- AUDIT-1's estimate (about half of verify's points, about 1.3 points a green share) is an estimate. The real number is what these two steps give.
- The next step after it, if it holds, is AUDIT-1's other half: the run-only part in a cheaper session. That needs his "matching three-task replay" (RULINGS 8 Nov) first, not his tap.

## Only on the build's Linux machine

- Every real run:
  - the game's build (it needs the ready-made start: the compiled town, the art, node_modules);
  - every browser oracle and the monitors (Playwright's Chromium in the ready-made start's node_modules);
  - the lints with the ready-made start's acorn;
  - the hand-off and door checks, which need the jsonschema module that the build machine has.
- The head worktree the script makes in its scratch folder (git worktree add --no-checkout, then the copy's own sparse patterns in its own mode, cone or not, then reset --hard). Tested on the Mac on a cone-mode worktree of stage-1-build (below), not in the selftest.
- Run times: a verifier's checks took 40 to 52 minutes by hand. The script's own time on a real step is unknown. It stops starting checks at --budget (45 minutes by default), so the session keeps time for its judgement inside the 80-minute limit. Steps whose checks run longer go on in the next session with --resume.

## What the advisor checks before landing

1. Read verify_mech.py's check functions against BUILD-METHOD 4.5 and verify.md's old bullet: no check the verifiers made by hand is dropped.
2. Run selftest_all.sh on the build's machine. Then do one dry run on A6's next check, beside the verifier's own hand checks, before it counts as a trial step.
3. Decide whether run_base.mjs stands as check 5's scripted monitors on the stage 1 build, or whether that line waits for a driver-run form.
4. Land it as the week's only change, under the lease.

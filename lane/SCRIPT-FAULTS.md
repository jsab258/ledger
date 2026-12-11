# Faults in tools/lane/build/verify_mech.py, from the J02 replay

Replay on 11 December 2026, slices 1 and 2. The script was not changed. Each fault below was
seen in a run on a finished step, with the command that shows it. The script under test is
commit afc82cab3.

## 1. Check 1 treats the heartbeat's own state commit as a builder breach

What happened. On A6 attempt 1 the copy was taken at the step branch's head as the brief gives
it, c1005b86, with the stage-1-build head at that moment as base, 161c7569. Check 1 failed at
once (repeated in slice 2, verbatim):

    GUARDED build/STATE.json: outside the builder's own paths
    GUARDED build/flash/hb-20261209-1842-build.json: outside the builder's own paths

Both files were changed by 84a216db, a commit authored by `LEDGER build heartbeat
<noreply@anthropic.com>`, not by the builder. It is the session line and slice cost the
heartbeat writes on the step branch after the builder finishes. The real verifier did not
count it: the A6 session line says "check 1 clean". Because check 1 failed, checks 2, 3, 4
and 5 were not run, and the script therefore could not catch the real check 3 failure.

Why it matters. The normal verifier flow is not hit: the base is the build head the branch
merged, and that already contains the heartbeat commit, so the guard range starts after it
(A6's real copy, c63ef37e6 with base c1005b86, is clean). But a base taken even one commit
earlier, which is what the brief gave, turns the session's own bookkeeping into a breach
and stops every check that runs code. The script should not be that easy to mis-set: it
knows the commit author, and it could say "the base predates the heartbeat's commit; the
guard range includes it" instead of a builder-breach fail.

Proposed fix. In check 1, when the base is not the branch's merge commit, skip or name
commits authored by the heartbeat (allow build/STATE.json and build/flash/* by name, flag
everything else). At minimum, add a start-check line that refuses a base older than the
branch's last heartbeat commit, with the reason. Selftest case: a heartbeat-authored
commit that changes build/STATE.json alone does not fail check 1, and one that changes
src/ under the same author still does.

## 2. Check 2 fails an oracle that reports a judge is owed

What happened. C5-O6 and C5-O8 end their reports with "judge owed" and `pass: false`
until a person's record is given: O6 through C5_VERDICTS and harness/keyframe_rubric.py,
O8 through C5_AX11_VERDICTS. Run directly on the C5 copy's build 24b1aa03c480 with no
record, O6 wrote:

    {"oracle":"C5-O6 the grey-day view passes the rubric","pass":false,
     "detail":{"misses":["judge owed: no verdicts record (C5_VERDICTS)"], ...}}

(about 1 min 50 s, exit 1). Run as check 2 does it, O6's red is read as red twice, so
check 2 fails. The real verifier judged both halves: "O6 and O8 judged: 12
keyframes and 120 colour-blind pictures pass", and C5 went green.

Why it matters. verify.md and the note both say a judged half of an oracle stays with the
verifier, but the script has no way to say "this red is the judge's, not the game's". On
a look step it turns a green step into a fail, and the verifier cannot tell from the
verdict file which red was judged.

Proposed fix. Read the detail text for the known judge-owed phrasings ("judge owed", "no
verdicts record", "no record at") and report that oracle as `flagged` with its detail,
never as `fail`, listing it separately in check 2's line ("judged: O6, O8"). Better still,
accept `--judged C5:O6,O8` from the verifier, with the record's path, and keep the check
half a pass and half the verifier's. The script inherits the shell's environment, so
exporting C5_VERDICTS and C5_AX11_VERDICTS before the run also lets the oracles judge
themselves; the note should say so either way. Selftest case: a runner that reports
"judge owed" is flagged, not failed; the same runner with a pass record is a pass.

## 3. Check 3 is `n/a` where an oracle applies the route itself

What happened. C5's run.mjs takes no `--route` (its header names only `--only`), so the
script marked check 3 `n/a`. The route is still real: C5-O3 and C5-O4 call `routedDoor`
and harness/perturb.mjs themselves (the amendment 874a69e31), and the real verifier counted
"check 3 pass" (route H refused by the harness before New game, route P passing O3 and O4
on both seeds). The script did not see it.

Proposed fix. Let a step declare the hook without changing its runner: read a marker line
in the oracle folder's README or runner header (for example "route: internal") and, when
present, run the runner once with LEDGER_ROUTE=pick in the environment and require the
records to show the route applied, as check 3 already does for the other steps.

## 4. Check 3 cannot see the route applied in the runners' records

What happened. Run directly with `--route pick`, A5's four oracles pass on both seeds, and
the result file's top-level `records` show the route applied complete (seed 1990 route R,
mark 1936, replay 600, saved and restored; seed 20261207 route P, complete). Feeding that
same file to the script's own `read_results` and the check 3 test gives:

    fails: []   shown: False   unshown: False

so check 3 reports "route pick: 4 pass, but the records do not show the route applied
(no applied field): read them" and flags it. The script itself, run with `--only c1,c3`,
printed exactly that (exit 2, 1.5 min) while the four oracles passed. The real A5 verifier
passed check 3. The cause:
`read_results` reads each oracle's `detail` field only, and A5's and A6's details are just
`[{seed, pass}]`; the route lives in the separate top-level `records` key. A4 escapes it
because its O2 detail carries `routeApplied`.

Proposed fix. When the runner's file has a top-level `records` array (A4, A5 and A6 all
write one), search it too for `"complete": true` and the route's own event list, and use
the oracle's detail as the first source. Selftest case: a runner that reports only per-seed
passes but writes applied routes in `records` is a pass.

## 5. Check 6's cover check looks for production/ inside the trusted tools folder

What happened. On the A6 replay, check 6 failed (repeated in slice 2 on the literal commit):

    cover check: FileNotFoundError: [Errno 2] No such file or directory:
    '/home/claude/trusted/production/lane/build-plan/STAGE-1-PROMPT.md'

cover_check.py works out its repository root from its own path (cover_check.py:16-20), and
the script runs the copy at /home/claude/trusted/tools/lane/build/cover_check.py. That
folder has harness/ and tools/ but no production/. The selftest stubs cover_check.py, so
the real path was never exercised (the note's shortfall 1 says as much). If the build
machine's trusted copy is the whole repository this passes; if it is the tools and harness
only, as here, every run fails check 6. The real verifier's cover check passed with 0
failures on all four steps, so this red is the script's own path, never the step's.

Proposed fix. Give cover_check.py a `--repo` (or `--build-plan`) argument and pass the
copy's production/lane/build-plan to it, as the script already passes the copy's
COVERAGE-1.csv; the prompt and blueprint are read-only data, not code. Add a selftest case
that runs the real cover_check.py, not a stub.

## 6. Check 7's "no touched file naming them" filter is not a code-home test

What happened. On A6 attempt 1, check 7 flagged 5 of the step's 12 rows (7.8, AX-09, D35,
TP-04, TP-06.5). The real verifier's check 7 failed on six: AX-07, AX-09, AX-04, D35, 6.4
and 7.8. The script misses AX-07, AX-04 and 6.4 because each id appears somewhere in a
changed file (all three in data/tune.json, 6.4 also in a src/main.js line), and raises
TP-04 and TP-06.5 because their ids appear nowhere although the verifier homed both by
reading. The filter is `not code_home and not any(touched file naming the id)`. At
verification time every row of the step has an empty `code_home` (the column is filled
when the step goes green), so the name test is the only reducer, and incidental mentions
count as homes.

Proposed fix. Either flag every row whose `code_home` is empty (12 on A6, 7 on C5) for
reading, which is the honest reading of check 7's bullet ("the step's rows with no code
home"), or make the builder fill `code_home` for the rows it built and fail the empty ones.
Do not treat a name mentioned anywhere in a changed file as a home; at most, use it to
separate "named but unread" from "not named", and still list both. Selftest case: a row
whose id appears in a data file but whose code_home is empty is flagged.

## 7. Check 3 runs the second route once, so a flaky route fault can pass

What happened. A6's real check 3 failure is flaky by nature: O2 under route R on seed
20261207 differed after Continue in three of three oracle-runner runs, then passed in the
fourth and in eight single-seed or copied runs. Slice 1's replay of check 3 caught an O2
failure, but on seed 1990 under route P, not the real seed and route; a direct
`--route R --seed 20261207 --only O2` run failed at character 1,053. Check 3 as written
runs the whole runner once with `--route pick`; when every oracle passes it returns pass
or flagged on the record, never "run it again". A single green route run is therefore not
evidence the route is sound, and on a different run it can miss exactly the fault Opus
failed the step for.

Proposed fix. Run the route twice, as check 2 runs the oracles twice, and compare the
verdicts; if any oracle fails in either run, re-run that oracle alone with `--only` and
`--seed` (where the runner takes them) `--reruns` times and report "k of n", as check 2
does. Never read a single green route run as a pass when the same runner's earlier runs
have failed; flag "one route run only, no repeat" at minimum. Selftest case: a runner
whose O2 fails one run in three under the route ends flagged "failed 1 of 3", never pass.

## 8. A note, not a safety fault: check 2 flags readings no verdict reads

A4's check 2 flagged O4's "solids count" and O2's end distance between runs, and A5's
flagged the ambient sound count; the real verifiers saw the same differences and judged
them readings of the driver's polls, not of the verdicts. This is the note's shortfall 5
and the script is right to flag, but it means every green step comes out at best
"flagged", so the verifier still reads each one. For Monday's saving, consider letting a
runner mark reading-only detail (a `reading: true` key, or a per-step `--reads` pattern
list) and leaving those out of the difference test while still comparing pass values.

## 9. A note, not a fault of the logic: whether run_base.mjs speaks to the stage 1 build

harness/monitors/run_base.mjs was written for the base build (it waits for the story phase
to read "play", steps 0.05 s a tick where stage 1 steps 1/60 s, and loads Playwright
relative to the harness folder). On this box Playwright resolves through the container's
NODE_PATH, so loading is not the problem; whether the monitor speaks to stage 1 is the
note's shortfall 2, and the four replays' check 5 lines are the measurement. If it does not
run, the script flags "monitors on the branch did not run" on every step, while the real
verifiers ran the monitors from the step's own driver and passed. That flag is a cost, not
a wrong verdict; fix or drop it before the saving can be counted.

## 10. `--resume` can erase the checks it was asked to keep

What happened. A resumed run loaded a verdict file holding c1, c2 and c3 (kept), re-ran the
start and the build, and wrote its first partial file after the build. The kept checks are
copied into memory and `continue` past `save()`, so the partial file on disk then held only
start and build. The run was stopped before its next check finished (the harness's
background limit), and the earlier c1 to c3 existed nowhere but in the overwritten file.
Two more runs had to re-do checks 2 and 3 that `--resume` was meant to keep; the third
restart used the removed checks restored from this session's own printed output.

Why it matters. `--resume` exists for a run cut off at the lease's limit. If the file is
overwritten before the kept checks are written back, the very interruption the flag is for
destroys the evidence, and the next resume has nothing to keep. With `--out` the only
record, this is a data-loss path, not a convenience.

Proposed fix. In `verify()`, before the first `save()`, write the merged result: the kept
checks plus whatever has run so far. Equivalently, do not clear `prior["checks"]`; start
`res["checks"]` from the kept entries. Selftest case: resume with a prior file holding one
finished check, run a check that is then interrupted (or a stand-in that raises), and the
file still holds the kept check.

Measured in slice 3: on C5's copy the monitor half did run on this box. Check 5 read door
outputs (622 lines valid), the four lints (all clean) and the monitors over 6,000 ticks
twice, 11 breach kinds, all shown on the head, in 13.4 minutes, and passed. So run_base.mjs
does speak to the stage 1 build here; shortfall 2's worry is not a blocker on this machine.

# Faults in tools/lane/build/verify_mech.py, from the J02 replay

Replay on 11 December 2026. The script was not changed. Each fault below was seen in a
run on a finished step, with the command that shows it.

## 1. Check 1 treats the heartbeat's own state commit as a builder breach

What happened. On A6 attempt 1 the copy was taken at the step branch's head as the brief
gives it, c1005b86, with the stage-1-build head at that moment as base, 161c7569. Check 1
failed at once:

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
half a pass and half the verifier's. Selftest case: a runner that reports
"judge owed" is flagged, not failed; the same runner with a pass record is a pass.

## 3. Check 3 is `n/a` where an oracle applies the route itself

What happened. C5's run.mjs takes no `--route` (its header names only `--only`), so the
script marked check 3 `n/a`. The route is still real: C5-O3 and C5-O4 call `routedDoor`
and harness/perturb.mjs themselves (the amendment 874a69e31), and the real verifier counted
"check 3 pass". The script did not see it.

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

What happened. On the A6 replay, check 6 failed:

    cover check: FileNotFoundError: [Errno 2] No such file or directory:
    '/home/claude/trusted/production/lane/build-plan/STAGE-1-PROMPT.md'

cover_check.py works out its repository root from its own path (cover_check.py:16-20), and
the script runs the copy at /home/claude/trusted/tools/lane/build/cover_check.py. That
folder has harness/ and tools/ but no production/. The selftest stubs cover_check.py, so
the real path was never exercised (the note's shortfall 1 says as much). If the build
machine's trusted copy is the whole repository this passes; if it is the tools and harness
only, as here, every run fails check 6.

Proposed fix. Give cover_check.py a `--repo` (or `--build-plan`) argument and pass the
copy's production/lane/build-plan to it, as the script already passes the copy's
COVERAGE-1.csv; the prompt and blueprint are read-only data, not code. Add a selftest case
that runs the real cover_check.py, not a stub.

## 6. A note, not a fault: which "branch head" the guard wants

The brief gave the step branch's head "when the Opus verifier started" as c1005b86. That
commit is the *state-only* line the verifier merged; the copy it checked was c63ef37e6,
the merge of the builder's line with it. Run at c1005b86 with base 161c7569, the guard
range includes the heartbeat commit (fault 1). Run at the copy the verifier actually
checked, c63ef37e6 with base c1005b86, the range is the builder's own work and check 1 is
clean. The script's help could say plainly that COPY must be the verifier's own worktree
after the up-to-date merge, and that BASE is the stage-1-build head that merge brought in.

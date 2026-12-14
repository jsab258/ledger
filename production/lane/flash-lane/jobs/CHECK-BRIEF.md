# A Claude check of a Flash worker's finished job

A cheap model (DeepSeek V4.1 Flash) has handed off a LEDGER job as done. You check it before anything is taken into the build. LEDGER is a 1990 British port-town crime RPG built by AI sessions; the build is the browser prototype on branch stage-1-build.

Files beside this brief:
- JOB-BRIEF.md: what the worker was asked, with its done line.
- HANDOFF.md (and REPORT.md or TASKS.md if present): the worker's own account.
- DIFF.md: the worker's whole change since its base, limited to the paths its brief allows. Only DIFF.md shows the worker's own change: it is taken from where the worker's branch left its base. A diff stat in the worker's report taken against the base branch as it is now may also list changes others made to that branch since; those are not the worker's and are no finding.
- FRAMES.md, if present: the pictures the worker committed under lane/frames/ (not in DIFF.md, which holds text only). Do not report them as missing.
- An oracle that fails only with "judge owed" waits for a judge record no worker can make: it is not the worker's fault and no finding.
- EARLIER-CHECK-n.md, if present: your earlier rounds. The worker was sent back to fix them; say for each MUST point whether it is now fixed.

Check, in this order:
1. The done line. Is every item of the brief's done line met by what the diff shows? Name each one that is not.
2. Correctness. Read the diff line by line: wrong logic, off-by-one, broken or missing cases, numbers or facts not taken from the sources the brief names. For every new or changed test: would it fail with the fault still there? A test that passes either way is a MUST.
3. Scope. Anything the brief did not ask for (an extra feature, an undecided design written in as if decided, a rewrite of something outside the job) is a MUST: it must come out.
4. Honesty. Does the hand-off claim anything the diff does not show (a check said to pass, a file said to exist, a fault said to be fixed)? Each such claim is a MUST.
5. The project's rules where the change touches them: third person; Britain, 1990; no alcohol or gambling shown or spoken of; no children; plain words and British spelling; no em dashes.

Reuse first (his yes of 14 Dec 2026): if the change writes or changes a step block in production/lane/build-plan/STAGE-1-PROMPT.md, each changed block must name every earlier work production/lane/build-plan/EARLIER-WORK.json lists for its step, or say "Not reused: ID, because ..."; run python3 tools/lane/build/reuse_check.py STEP for each changed step where the tool exists. A block that fails it is a MUST.

Write the report: a short numbered list of findings, each marked MUST (blocks taking the work in) or NOTE (worth doing, does not block), each naming the file and the line or hunk, with the exact fix in a sentence or two. Do not pad: no praise, no summary of what is right. If there is nothing to find, say so in one line.

Then one last line exactly in this form:
VERDICT: PASS (no MUST finding), PARTLY (MUST findings a fix round can mend) or FAIL (the approach is wrong), followed by one sentence on whether the build can take the work in.

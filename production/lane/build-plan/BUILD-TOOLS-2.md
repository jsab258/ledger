# BUILD-TOOLS-2: the Fable plan, longer slices and the token log, in the build's own tools

Written 8 December 2026 by a helper for the advisor, from the job brief production/lane/advisor/jobs/BUILD-TOOLS-2.md, after his answers of 8 Dec 09:04 to 09:1x (the Fable plan adopted, 1A; the small second trial, 2A; his Fable line 95%; build slices up to 80 minutes with an early hand-off and every slice's tokens logged). Nothing live was changed: the work is one local commit in /home/claude/tools2, a worktree of stage-1-build's head c4a12782c, for the advisor to land on stage-1-build under the lease. The briefs, BUILD-METHOD.md and STAGE-1-PROMPT.md are mirrored here on lane-2026-11 so the two copies stay the same.

## The commit to land

432a68347, "Build tools: the Fable plan's builder line, 80-minute slices and the token log (BUILD-TOOLS-2)", a local commit in the worktree /home/claude/tools2 (detached, on c4a12782c; object store /home/claude/launchdry). Not pushed anywhere.

stage-1-build has since moved to 7c76ed6ce (A1 slice 5 recorded, STATE.json only). A trial cherry-pick of 432a68347 onto 7c76ed6ce, in a scratch worktree since removed, applied cleanly, and its STATE.json equalled 7c76ed6ce's once the new fields were taken out, so slice 5's record is kept. Land it by cherry-pick between firings, as the advisor's write under the lease (BUILD-METHOD 4.6). Should a later STATE.json conflict, never merge the file by hand: take stage-1-build's STATE.json and run `python3 tools/lane/build/heartbeat.py --apply-plan PLAN.json --state build/STATE.json` on it (PLAN.json: production/lane/build-plan/fable-plan/plan.json on lane-2026-11), which adds each step's "need" and "builder" and the "fable" block and changes nothing else. Change the scheduled task's prompt (below) in the same pause, since the 80-minute lease and the builder: line belong together.

## What changed

tools/lane/build/readings.py
- Parses "Fable: M%" with an optional "at HH:MM" (the usage page's weekly Fable meter), in the same rows as "Allowance:" or on its own; a time in the text wins over the row's own, as for the allowance. The allowance parsing is unchanged.
- No Fable build only mark was added: it is not needed. f counts all Fable use between two readings against the build's Fable hours, so his own Fable use in between makes f higher, which only moves slices to Opus sooner (the safe side). The overall "Build only since HH:MM" mark of 8 Dec is untouched.
- Its report also gives the Fable readings and PF.

tools/lane/build/heartbeat.py
- The lease reading: expired 85 minutes after the claim (was 55); dead after 12 minutes without a refresh, as before.
- The Fable meter (FABLE-PLAN-1 1.2): PF = the newest Fable reading since the Monday 13:00 reset (from the rows, or STATE.json's fable.last_reading, which outlives the 40 rows a firing reads) + the Fable builder hours since it x f. Fable builder hours are the spans of build sessions whose builder was Fable (the new session field "builder", else the model text the 7 and 8 Dec lines already carry), plus each unclean build stop from its claim to its last refresh, at most 80 minutes (a dead slice writes no session line; left out for A2 and A3 and for an attempt recorded as Opus), plus any stretch the advisor lists in fable.extra (a scout). A build session's set-up minutes count too: the safe side while f is the estimate; once f is measured on the same spans the two roughly cancel. f is measured over two Fable readings in one week with at least one Fable builder hour between them, newest first; with fewer than two intervals measured, the higher of the newest and the plan's estimate 7.0 (fable.f); raised by half when no Fable reading is under 24 hours old. A meter that did not rise over a Fable hour is taken as a misreading and not measured (my addition; the plan is silent). No Fable reading since the reset: PF from 0 at the reset.
- The builder: line, printed on a build word only, after the word is decided, so the Fable meter can never make it wait: "builder: fable, Claude Fable 5.2, attempt fable (why; PF ...)" or "builder: opus, Claude Opus 5.5, attempt opus (why; PF ...)". The attempt word is the model before the guard, which the build session writes into attempt_builder, so a slice the guard turns to Opus does not lock its attempt on Opus. An error in working the line out prints Opus with the error named, never stops the word. A side task with no builder field is Fable under the guard (4.8's default). The --json output carries it. The rules, in order: A2 and A3 Opus for every attempt, no rescue; an attempt keeps the model it began on (the step's new "attempt_builder"); on a new attempt, a volume step before the trial's row is Fable (4.8), a step planned on Fable is Fable, an Opus step whose last attempt failed on Opus is Fable as a rescue if PF plus the attempt stays under 95, a first-of-its-kind step planned on Opus (never B7 or C2c) takes spare Fable if PF plus its hours, the week's Fable steps left and the reserve stay under 95, else Opus; last, the guard: any Fable slice turns to Opus when PF plus one slice would reach 95.
- One slice is costed at the lease's 80 minutes. An attempt (rescue or spare) is costed at its step's planned hours, top of range, and at least one slice. The plan costed a rescue as its slices left at about half an hour each; with 80-minute slices that no longer describes an attempt, so it is costed as the plan costs steps, and the per-slice guard still holds the line.
- A new mode, `--apply-plan PLAN.json --state STATE.json`, writes each step's "need" and "builder" from plan.json's assignment at rate 7, with his 2A overrides, and the "fable" block. It is the only mode that writes, and only the file given; the Monday re-plan stays the advisor's.

STATE.json (applied at c4a12782c)
- Per step "need" (the plan's score) and "builder": "fable" (40 steps), "opus, fable rescue" (16 volume steps), "opus, trial" (A2, A3), "opus, second trial, fable rescue" (B7, C2c).
- A "fable" block: line 95, reserve 15, f 7.0 and its source, week W1 from the reset of 7 Dec 13:00, the week's Fable steps (A1, A4a), the second trial (B7, C2c), the plan's path, who made it and when, and an empty "extra" list for scouts.
- Written by the sessions from now: the build session line's "builder", "builder_why", "builder_tokens" and "builder_ms"; the step's "attempt_builder" on an attempt's first slice (the line's attempt word); fable.last_reading when the line names a newer Fable reading; the verifier's "trial" entry as {"verdict": "opus enough" or "fable leads"}; verify, review and gate session lines' "session_tokens" and "session_ms".

tools/lane/build/lease.py and lease.sh
- The hard limit 80 minutes after the claim (was 50); expired at 85 (was 55); the 12-minute refresh window unchanged. lease.sh's keeper stops at 80. A firing that finds the lease live exits at once, as before.

build/briefs/build.md
- Step 3: the slice brief gives the wrap-up at the claim plus 68 minutes and HANDOFF.json committed by plus 70 (were 38 and 40), and tells the builder to hand off early, with a full HANDOFF.json, when it has worked about 70 minutes or made about 150 tool calls, whichever first, or sooner if it judges its context is getting long. The 70 minutes are held by the clock times, counted from the claim, so the session's guard checks and push fit before the 80-minute limit, as the 40 did before the 50.
- Step 4: "Model: as heartbeat.py's builder: line says" in place of the model by mark; returns after the claim plus 78 minutes (was 48) count as late.
- Step 9: the session line records the builder (fable or opus), why, and the token log ("builder_tokens", "builder_ms" from the Agent tool's result, else "not reported"); an attempt's first slice writes the step's attempt_builder with the line's attempt word; a newer Fable reading named by the line goes into fable.last_reading.
- The builder's own section: the early hand-off.

build/briefs/verify.md, review.md, gate.md
- "Before the 80-minute limit" (was 50). Each session line records "session_tokens" and "session_ms" where its tools report them, else "not reported". verify.md names the trial entry's form, which the builder: line reads.

BUILD-METHOD.md and STAGE-1-PROMPT.md (consistency, as item 2 needs; beyond the brief's list, said here)
- BUILD-METHOD 4.6: the lease's 80 and 85 minutes, the wrap-up at 68, the build session's times (70 and 78) and the token log; a paragraph "The Fable plan" with the builder: line, the costing of a rescue or spare attempt, unclean stops as Fable time, and the Monday re-plan in a few lines (the advisor's, under the lease, after the first Fable reading since the reset; writes the builder fields with --apply-plan, keeps the newest Fable reading as last_reading, posts one row); the Monday re-plan added to the advisor's writes. 4.8: one sentence that the builder: line wins over the model by mark. 4.2, 4.6 and 4.7: one-line pointers where older lines said 30-minute slices, a Fable subagent, or no tokens assumed (review should-fix 5).
- STAGE-1-PROMPT heading 0: the build role starts its builder on the builder: line's model; the hard limit 80 minutes. Heading 4: slices up to about an hour, wrap-up at 68 or earlier on long context; "Mark and model" says the builder: line outranks any model named there or in a step block. The step blocks are unchanged, so --new-state still reads 60 steps.

## The tests

Run in /home/claude/tools2 on the final change (Python 3.13):
- heartbeat.py --selftest: 92 of 92 hold (48 before). New planted cases: an 80-minute lease live at 70 minutes and expired at 86 (refreshed 8 minutes before); PF over the line turns a Fable step to Opus (88 + one slice 9.3), and an attempt begun on Fable still meets the guard; the whole path with the Fable meter at 94: the first line is build and the builder: line names Opus (never wait); the trial A2 is Opus at PF 0 and gets no rescue after a failed Opus attempt; a rescue after an Opus failure (B7 attempt 2) is Fable, one the projection does not cover stays Opus, and one with no attempt_builder still rescues; spare to a first-of-its-kind Opus step at PF 20, none at PF 70, never to B7; volume before the trial's row Fable, after "opus enough" Opus; no Fable reading at all gives PF from 0 at the reset with f 7 raised by half (21, 10.5); f with one interval (7), two intervals (the newest, 2), and a half-hour gap not an interval; an unclean Fable build since the newest reading raises PF (49.3), the pending one to its last refresh (44.7), none for a trial step or an Opus attempt, and with that count planted off the case reads 40 (caught); fable.last_reading stands in when the rows hold none; an error in the builder line still prints build, with Opus; the plan applied to a small plan gives the right builders and W1's Fable steps.
- readings.py --selftest: 10 of 10 (8 before): "Fable: 34% at 08:31" beside "Allowance:" and "Fable: 41%" on the row's time parsed; "builder Claude Fable 5.2" and "Fable 45 percent" not readings; the allowance in the same rows still reads.
- lease.py selftest: 21 of 21 (19 before): the 80-minute lease live at 70 and expired at 86; the defaults 80 and 85 minutes. lease.sh selftest: holds, its loop stopping at the hard limit.
- heartbeat.py --new-state on STAGE-1-PROMPT.md: 60 steps, shares 100.0. order_check.py on the edited prompt: 641 lines over 60 steps, 0 failures, as before.
- commit_guard.sh --selftest: 8 of 8; over the staged commit: clean. ready_start.py selftest: exit 0, all five cases.
- selftest_all.sh (run with the worktree widened to tools/lane and the blueprint, then narrowed back): every tool holds but part.py, whose one failure (four part ids COVERAGE-1.csv names do not resolve: FF-06, MS-01, MS-02, MS-04) is the same on the unchanged c4a12782c in /home/claude/bringup; part.py is not touched here. In the brief's sparse worktree alone, part.py, codebase_map.py, cover_check.py and leak_scan.py cannot run (their inputs are outside it).
- On the real STATE.json with the 08:31 reading (Fable 34%) at 09:44: build, A1, "builder: fable, Claude Fable 5.2, attempt fable (planned; PF 34.0 + one slice 9.3 < 95 ...)".

## The review

One fresh reviewer, a separate headless session (claude -p, Claude Opus 5.5, read-only tools), checked the diff against FABLE-PLAN-1.md and the job brief. Its words: REVIEW-BUILD-TOOLS-2-2026-12-08.md. Verdict: PASS WITH FIXES, one must-fix, seven should-fixes.
- Must-fix 1, applied: a build slice that dies writes no session line, so its Fable time was missing from PF (the unsafe side; one lost slice uses the whole guard margin). heartbeat.py now counts each unclean build stop, the pending one included, from its claim to its last refresh, at most 80 minutes, unless its step is a trial step or its attempt is recorded as Opus; planted cases added.
- Should-fixes applied: the guard no longer locks an attempt on Opus (the attempt word, before the guard, goes into attempt_builder); the newest Fable reading kept in STATE.json as fable.last_reading, so it outlives the 40 rows a firing reads; BUILD-METHOD 4.2, 4.6 and 4.7's older lines given pointers; the docstring says plainly when whole spans are the safe side; side tasks' Fable default named, and an error in the builder line falls back to Opus instead of stopping the word.
- Should-fixes answered in words: the rescue's cost (kept at the step's planned hours, at least one slice, with the reason written in BUILD-METHOD 4.6 and above); landing STATE.json (the cherry-pick applies cleanly on today's head, and the --apply-plan route is written above for any later conflict).
- Checked and right by the reviewer: the builder order (A2 and A3 Opus with no rescue; B7 and C2c Opus with a rescue and never spare; volume per the trial; the guard at PF plus one slice of 95; no path to Fable without a PF check; never a wait), PF and f as 1.2, the Fable pattern, the lease's 80 and 85 everywhere, the build brief, STATE.json (nothing else changed), the planted cases, and that the old prompt texts are exact quotes.

## The scheduled task's prompt: the lines that change

The advisor changes these himself (production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1.md, pasted into the task).

1. Step 4b, the hard limit sentence.
Old: The hard limit is 50 minutes after the claim.
New: The hard limit is 80 minutes after the claim.

2. Step 4e, the model rule.
Old: Its model: Claude Fable 5.2 where the step's mark is first (scout included); Claude Opus 5.5 at A2 and A3, the trial; where the mark is volume, Claude Fable 5.2 until STATE.json's trial entry says Opus is enough, then Claude Opus 5.5.
New: Its model: as heartbeat.py's builder: line says, at maximum effort.

3. Step 4e, the claim plus 48 minutes.
Old: or it cannot return within the slice (by the claim plus 48 minutes),
New: or it cannot return within the slice (by the claim plus 78 minutes),

4. Recommended, not required: step 3c, the lines heartbeat.py prints.
Old: It prints the word (wait, gate, review, verify or build), then "why:", "step:", perhaps an "unclean:" line, and perhaps "row:" lines.
New: It prints the word (wait, gate, review, verify or build), then "why:", "step:", on build a "builder:" line, perhaps an "unclean:" line, and perhaps "row:" lines.

Nothing else in the prompt needs to change: the Fable readings come through the same rows (step 3b), and step 5's "before the hard limit" takes the new limit.

## Left open

- The Fable meter's reset time, assumed Monday 13:00 Zurich, as the plan assumes.
- f stays at the estimate 7.0 until two Fable readings a Fable builder hour apart arrive; the PC's hourly rows and the advisor's reading rows must carry "Fable: M% at HH:MM".
- The token log's first figures come with the first slice after landing; the slice length is tuned on them.

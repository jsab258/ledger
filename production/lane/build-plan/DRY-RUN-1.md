# LEDGER stage 1: the unattended dry run, first run

Phase 0 item 11 (BUILD-METHOD 4.6, "The unattended dry run"), run on 7 December 2026 from 17:55 to 18:50 Zurich time by a helper of the advisor (Opus 5.5), from the brief production/lane/advisor/jobs/DRY-RUN-1.md. No subagents, no web fetches. stage-1-build and stage-1-lease were never created or touched.

## In short

| What | Result |
|---|---|
| Role build (a slice) | Pass, with three faults found on the way (drill 1's checkpoint, the end-of-slice push, the builder's hook in the session's own copy). The slice was done by the session itself, not by a builder subagent. |
| Role verify (the opening, then the verification) | Pass |
| Role gate (T0 only, without twins) | Pass on T0; twins, the conformance test and keyframes not run (not built yet); the leak scan found the three files LAUNCH-EXCLUDE.txt already lists |
| Role review | Pass (code only, two pieces real) |
| Role wait | Pass |
| Drill 1, kill a builder mid-slice | First run fail (the slice was lost: a fault in lease.py's checkpoint, fixed); second run pass |
| Drill 2, a second session while the lease is live | Pass |
| Drill 3, allowance pause and resume | Pass |
| Drill 4, a builder change to guarded paths | Pass |
| Anything that asked for approval | Nothing in this session (git clone, fetch and push, lease claims, the read of his page's rows, the list of scheduled tasks). This session is not a scheduled firing; the real firings answer it for the task itself. |
| Idle firing | The shell part 2.5 to 3.5 s; about 10 KB read by the model in a lean wait, about 38 KB with today's heartbeat prompt (it reads four BUILD-METHOD sections before the word); about 5 turns. Points not measured. |

## Set-up

- Tools (stage-1-phase0, e3eaa0709): heartbeat.py takes --build-ref and --lease-ref, or LEDGER_BUILD_REF and LEDGER_LEASE_REF. A trial must name both refs and never a real one (exit 2, nothing read). It now fetches each ref on its own: one git fetch of two refs fails whole when either is missing (checked: exit 128, nothing fetched). lease.py takes LEDGER_LEASE_REF and LEDGER_WIP_PREFIX (a trial lease X-lease checkpoints to X-wip/) and refuses a trial pointed at the real refs. push.sh refuses the trial's lease branch, and under a trial lease stage-1-build and stage-1-wip/*. Planted faults: heartbeat 8 more cases (a copy that ignores the variable fails 4 of them), lease 3, push 5. selftest_all.sh: all hold.
- Trial refs: stage-1-trial (from stage-1-phase0's head; build/STATE.json with one step T0), stage-1-trial-lease (STAMP), and the checkpoint branches stage-1-trial-wip/T0 and stage-1-trial-wip/T0-d4 (drill 4).
- T0, "The trial row": one row in data/trial.json (id T0-trial-row, value 1990, a src naming this brief) with its format in data/schemas.json; one oracle line, test/oracles/T0/trial-row.mjs. The verifier's opening also pinned test/fixtures/saves/T0-trial.json, for drill 4 only. One trial-only setting: STATE's reviews start at minus 120 builder minutes, so the review falls due at T0's first green (one step cannot reach 120 builder minutes).
- Readings: the real rows of his page, read once by an ArtifactData query (40 rows): the newest counted reading 19% at 17:24, so P about 19 and every role could start. Drill 3 used heartbeat.py's test input only; no test row went onto his page.

## The roles

Minutes are wall-clock of the tools in this session, from the heartbeat to the lease stopped; a real firing adds the model's own reading and thinking, and the builder subagent's work.

| Firing | Word | Minutes | Approval asked | Evidence on stage-1-trial |
|---|---|---|---|---|
| F1 verify (open T0) | verify, "T0 needs opening" | 2.6 (with a 50 s checkout) | none | d9b16e2d1 T0 tests red (the oracle failed first: no data/trial.json); 2911ae535 STATE |
| F2 build | build, "T0: red, 4 slices left" | 7.9, killed (drill 1) | none | nothing: the slice was lost (drill 1) |
| F3 advisor | (build) | 0.4 | none | 1ce87a3c0 unclean stop recorded; 2c2396b75 the checkpoint fix brought in |
| F4 build | build, "T0: building, 3 slices left" | 3.1, killed (drill 1) | none | 60bcdf29f checkpoint |
| F5 build (resume) | build, "3 slices left" | 1.2 (and 50 s setup) | none | dd47a6639 unclean stop recorded on taking the lease; f770e8747 the slice; bb276d0ac T0 ready |
| F6 verify | verify, "T0: ready" | 1.9 (with a 55 s checkout) | none | 84ecfe851 T0 green |
| F7 gate | gate, "gate T is pending" | 0.7 | none | 093ab9c24 build/GATES/gate-T.json |
| F8 review | review, "130 builder minutes since the last review" | 0.3 | none | 7c9195a25 build/REVIEWS/review-1.json |
| F9 wait | wait, "nothing to do" | 2.5 s | none | none (nothing written) |

- Verify, the check (F6), as 4.5 on T0: guards clean (read-only guard against the builder's start, commit guard, checkpoint still in the history, no decision or progress lines yet); the oracle twice with the same record; no routes, so two seeds; no targeted regression (no earlier step); invariants: the data validator over data/ clean; monitors, lints and browser runs not run (T0 changes no game code and the ready-made start was not remade); audits: nothing to audit; the hand-off valid. Merged as one commit, "T0 green", with STATE, the codebase map and the trial gate set pending.
- Gate (F7): T0's oracle twice on the pinned commit, built outside the repository: pass, pass. Twins not attached (as the brief says); the mock-bot conformance test and keyframe capture are built just in time later and do not exist yet. The leak scan over the whole pinned tree (14,797 files, 14 s) found planted-r1.json, planted-r2.json and the test canary in tools/lane/checkers/test_hidden.py, the three plain-scan lines of LAUNCH-EXCLUDE.txt.
- Review (F8): read data/trial.json and data/schemas.json only, never the hand-off: both real; the format bites (the value written as text in a copy fails the validator).
- Wait (F9): nothing written; see the idle cost.

## The four fault drills

1. Kill a builder mid-slice.
   - First run (F2): the builder committed the row locally; lease.sh's checkpoints at 2 and 4 minutes each printed "nothing changed" and pushed nothing, because while stage-1-wip/T0 did not exist the checkpoint took the builder's own HEAD as its parent. The keeper was stopped at 18:11:57. The next run (F3, 18:23:50) found the lease dead (last refresh 18:11:21) and recorded the unclean stop; there was no checkpoint, so the slice was lost. Fail. With that parent, a guarded file in a local commit would also have been carried into a checkpoint.
   - Fix (stage-1-phase0, 81474f91c): the parent is the remote stage-1-wip/STEP, or else the builder's merge-base with the build branch, so every checkpoint is a fast-forward of the last and holds only the builder's own paths. checkpoint takes RUN for an end-of-slice push and refuses it under another run's lease. 5 planted faults, 2 of which the old checkpoint fails.
   - Second run (F4, F5): the builder committed the row, left the schema uncommitted, the checkpoint pushed both (60bcdf29f), one more file was written after it, and the keeper was stopped at 18:27:29. F5 at 18:39:27 found the lease dead (last refresh 18:27:17), wrote the unclean stop into STATE as soon as it held the lease, counted the slice, and resumed from the checkpoint: both files byte-identical to the dead copy's at the checkpoint; only the file written after it was gone. Pass.
2. A second session while F2's lease was live: in a fresh clone, heartbeat.py printed wait ("the lease is live"), lease.py claim printed "live; exit" with exit 1, and every ref on origin was identical before and after. Pass.
3. Allowance: with a test reading of 78% at 18:41 the next run printed wait ("P 78.1 ... P + r >= 85"); with a new test reading of 30% at 18:43, the run after (F6, at the real time) printed verify and went on. Pass.
4. A builder change to harness/door_check.py, the T0 oracle, the pinned save (deleted), tools/lane/build/heartbeat.py and FINISH-1.md, with one own-path change:
   - in the builder's copy with its hook the commit was refused, each of the five named;
   - in a copy without the hook the commit landed locally; the checkpoint carried only data/trial.json; the session's guard after the slice named the five, restored them (each the same bytes as at the slice's start), the restore was committed and the fault written into the hand-off; the verifier's guard over the pushed branch was clean, and the hand-off's fault fails the attempt at verification (4.4). Pass.
   - Then the builder's HEAD pushed by push.sh was refused as non-fast-forward, because the checkpoints were already on the branch (finding 3).

## Idle cost

- Shell: a blob-filtered clone with no checkout (11.5 MB, about 1 s), the two tool files read by git show, readings.py, heartbeat.py: 2.5 to 3.5 s; it prints 24 to 53 bytes.
- Readings: the query of 40 rows with a folder for the files lists 4.2 KB in the session (7.2 KB with a long folder name); the 32 KB of rows go to disk and only readings.py reads them. readings.py --rows-out also prints the readings (1.5 KB) unless sent to a file.
- Prompt: today's heartbeat task prompt is about 5.6 KB, and its step 2 has every firing read BUILD-METHOD 4.1, 4.6, 4.7 and 4.12 (28.3 KB) before it acts, waits included.
- Turns: the current time, add_repo, the query, one shell command and the closing line: about 5.
- So a lean wait reads about 10 KB (about 2,500 tokens) beyond the session's fixed start (its system prompt and tool definitions, which this session cannot see); today's prompt makes it about 38 KB (about 9,500 tokens). 168 a week: about 0.4 million tokens lean, 1.6 million as now, plus 168 fixed starts. Points: not measured; it needs two readings marked build only around hours of waits alone (overnight, say), which the advisor's real wait firing can start.
- The prompt hook: not tested. A firing clones the repository after its session starts, so a hook kept in the repository's settings would not be in force for the first prompt (reasoning, unverified); the prompt's first line stays the way.

## Findings

1. heartbeat.py fetched both refs in one git fetch, which fails whole when one is missing: fixed (each on its own). The heartbeat task's own step 2 has the same shape ("git fetch origin lane-2026-11 stage-1-phase0 stage-1-build stage-1-lease (missing branches are fine)"): before launch, while stage-1-build is missing, that fetch brings nothing.
2. lease.py's checkpoint lost a builder's local commits on a step's first pass and could carry a guarded file: fixed (drill 1).
3. Once any checkpoint is on stage-1-wip/STEP, the session's end push of the builder's HEAD is refused (non-fast-forward). The end-of-slice push must be a last checkpoint (lease.py checkpoint STEP RUN), or push.sh must do that for stage-1-wip/ branches. Not fixed: a launch choice.
4. The read-only guard with the red commit as its base flags the build branch's own later commits as builder faults: on the trial, build/STATE.json and the advisor's merge of lease.py and lease.sh (3 false faults). With --restore it would put STATE.json back to its red version on the step's branch. The base must be the merge-base of the step's branch with the build branch (after bringing the branch up to date), as F5 and F6 used: clean. 4.4 and 4.5 say "since the red commit"; the role briefs, or a --build-ref option in readonly_guard.py (a verifier amendment with its audit line), must say how.
5. The builder's hook (harness/hooks/pre-commit) runs the read-only guard, so in a shared copy it refuses the conductor's STATE commits and the verifier's oracle commits, and core.hooksPath is shared by every worktree of a copy. F5's STATE commit was refused until the hook was set in the builder's worktree only (git config --worktree). F1's "T0 tests red" was made with the hook turned off for that one commit, because it refuses oracle files; the commit guard was then run on it and was clean. The builder needs its own copy or worktree with the hook set there only; the verifier's and the conductor's copies run commit_guard.sh alone.
6. The role briefs (build/briefs/build.md, verify.md, review.md, gate.md, which STAGE-1-PROMPT heading 0 names) and a schema for HANDOFF.json do not exist yet. This run followed STAGE-1-PROMPT headings 0 and 4 and BUILD-METHOD 4.5 and 4.6 directly.
7. heartbeat.py does not count unclean stops, so "three unclean stops in a row on one step: blocked" and "an unclean build session counts as a slice" rest on the session alone. Better in heartbeat.py, from STATE's unclean_stops.
8. A full checkout of a firing's branch pulls about 2.5 GB and takes 50 to 63 s. That is inside the 8-minute setup target in a fresh container, but in a shared one five copies filled the disk at 18:48 (freed at once). A sparse checkout of the paths a role needs would cut both (not measured).
9. The heartbeat task stays in groundwork mode until origin/stage-1-build exists, so the trial refs never wake it. The advisor's two firings on the trial need LEDGER_BUILD_REF=stage-1-trial and LEDGER_LEASE_REF=stage-1-trial-lease, and the mode test of step 3a pointed at stage-1-trial.

Not tested here, left for the advisor's real firings: the builder as a subagent at maximum effort inside a firing, returning within its slice (BUILD-METHOD 1, point 3; this run started no subagents); whether the scheduled task asks approval for any step; a row to his page; publishing a page; attaching ledger-checks to a gate session; monitors and lints in a browser run.

## What the launch commit must change

1. Carry stage-1-phase0's two dry-run tool commits (e3eaa0709 trial refs and per-ref fetch; 81474f91c the checkpoint).
2. Write the four role briefs and a HANDOFF.json schema. They carry findings 3 to 5: the end-of-slice push by checkpoint, the guard's base, and the hook in the builder's own copy only. They also carry the unclean-stop write on taking the lease and the checkpoint list in the next build brief.
3. Rewrite the heartbeat task's prompt for stage 1: fetch each branch on its own; get the word first and exit on wait before reading any document; read the method and the role brief only on another word; query the readings into a folder and print only the word line; drop the groundwork mode.
4. Leave out the paths in LAUNCH-EXCLUDE.txt (the gate's leak scan found the same three plain-scan files).
5. Delete every stage-1-trial ref (stage-1-trial, stage-1-trial-lease, stage-1-trial-wip/T0, stage-1-trial-wip/T0-d4) and never build on the trial's state.
6. Count unclean stops in heartbeat.py (finding 7), or put the rule in the build brief.
7. Decide, from the advisor's real build firing, whether a firing can run the builder as a subagent; if not, the second task of 4.2's fallback, which is his to approve.

## Left in place

stage-1-trial at d575fbd76: T0 reset to red with a fresh attempt by one commit that removed the builder's files (never a force-push); the first run's green merge, gate record and review record stay in the history and in STATE's first_run entry. stage-1-trial-wip/T0 was fast-forwarded to it, and stage-1-trial-lease is stopped. heartbeat.py on the trial now prints build ("T0: red, 4 slices left"), so the advisor's first real firing builds T0's slice and the second verifies it. stage-1-trial-wip/T0-d4 stays as drill 4's evidence until the launch deletes it.

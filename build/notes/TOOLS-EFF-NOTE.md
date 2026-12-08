# EFFICIENCY-1 changes 2 and 3 and the token split: what changed, how it is tested, what the advisor checks

Written 8 December 2026 by the second account's fifth run (ACCT2-NIGHT-4, job I), on branch pc2/tools-eff, cut from origin/stage-1-build at 2b0984cb5. Source: production/lane/build-plan/EFFICIENCY-1.md (branch pc2/efficiency), section 3, changes 2 and 3, and section 4. Change 1 (calibrating each oracle before committing) is already landed by the advisor and is not touched.

Nothing here is live until it lands under the lease.

## Shortfalls first

1. Two of the changed files are harness files: harness/handoff.schema.json and harness/handoff_check.py (with harness/README.md). STATE.json's harness_frozen says only a verifier amends harness/, with an audit line (BUILD-METHOD 4.12). Landing them needs that audit line, and the read-only guard will read them as guarded changes on any step branch made before they land, so they go onto stage-1-build itself, never through a step branch.
2. The preflight runs the step's oracles on every slice. A2's and A1's sets are long browser runs; A3's runner allows up to an hour per oracle. The preflight stops them at 15 minutes (--minutes) and then fails the slice, so a step whose oracles take longer needs either a larger --minutes in build.md or a short list (--only) the verifier names when opening the step. Which is better is the advisor's call; EFFICIENCY-1 gives no figure for it.
3. Branch pc2/flash-builder (job M of the same run) also changes build.md (step 4's Flash paragraph, step 9 and "May touch"), selftest_all.sh and, there, harness/handoff.schema.json's model list. The edits here were placed apart from those (step 1, a new 1b, steps 3, 6 and 7 and the builder's section; the schema's top description and a new property; the end of selftest_all.sh), and a trial merge of the two branches (git merge-tree, 8 Dec 21:20) gives no conflict; the merged build.md must still be read whole and every selftest run after it. pc2/tools-b4 changes heartbeat.py only and does not meet this branch.
4. Nothing on this branch ran on the build's Linux machine or against a real step's copy (see below).

## The changes, each with its test

### 1. Change 2: a preflight for every slice

- tools/lane/build/preflight.py (new). Before the builder starts, four checks, each reported by name, all run (the oracles only when the start and the merge hold, since their run would prove nothing otherwise):
  - start: tools/lane/build/ready_start.py check against harness/ready-start.json exits 0;
  - merge: no merge in progress and no unmerged path in the builder's copy, and origin/stage-1-build an ancestor of its HEAD (an aborted merge, which build.md used to let a slice go on without, fails here);
  - oracles: node test/oracles/STEP/run.mjs --out FILE on the builder's copy, within 15 minutes, with LEDGER_READY_START and LEDGER_NODE_MODULES pointed at the ready-made start (as the A2 slice ran them); the result file must hold a result for each oracle, none "no result line" (the runners' mark for an oracle that crashed), and at least one red. If all pass, it says so;
  - harness: no harness_due piece in STATE.json still open whose "before" step is STEP or comes earlier in the steps' order. A side task passes.
  Exit 0 all hold, 1 a check failed, 2 usage. It writes only its --out file, outside every copy.
- build/briefs/build.md: step 1 no longer lets a slice go on without the merge; a new step 1b runs the preflight from the session's own clone, before the keeper and the builder. On a failure the session writes "preflight failed: <last line>" in the session line, pushes, stops the lease and exits as the start rule does, counting no slice and no attempt. If the only failure is that the oracles already pass, the step is set ready (ready to verify) instead.
- Test: python3 tools/lane/build/preflight.py --selftest, 23 of 23 hold. Planted, each failing as it should: the start check's exit 1 and exit 3; the real start check on an empty folder; the base not merged; a merge left in conflict; a conflict aborted; no copy; every oracle already passing (and, with the red check turned off once, that case going through, so the selftest catches its own check missing); an oracle that crashed; an empty result set; no result file; a run past its minutes; a step with no oracles; a harness piece open before the step and before an earlier step; and, with the start failing, the oracles not run. The clean cases hold: a red set with one regression guard passing, a clean merge, a piece due later, a done piece, a side task. The oracle cases use small stand-in runners written by the selftest, not a step's real oracles.

### 2. Change 3: resume rather than restart

- harness/handoff.schema.json: a slice hand-off may carry "working_note": {"built", "next", "files", "tests_ran"}, short on purpose (at most 12 lines built and next, each up to 400 characters; at most 40 files, each "path: why"; at most 20 tests with their results; nothing else). It is optional, so hand-offs written before it, such as A2's on stage-1-build now, stay valid.
- harness/handoff_check.py: a slice hand-off without a working note prints "NOTE: no working note ..." and stays valid (exit 0). README's line updated.
- build/briefs/build.md: step 3's slice brief opens with the last hand-off's working note whole (or, with none, its next_action and files_touched), then the step block and the clock times, and names everything else by path with a line on what each is and when to read it. Step 6: on the NOTE line the session writes a short note from the builder's own lists and checks again. The builder's section: its HANDOFF.json carries the note.
- Test: python3 harness/handoff_check.py --selftest, 18 of 18 hold (10 before): a slice with its note valid; planted, each invalid: a note with nothing next, a line over 400 characters, 13 next lines, a field the schema does not name; the warning shown for a slice with no note, not for one with a note or for a failure note. The live build/HANDOFF.json (A2, attempt 1) checks VALID with the NOTE line. Run here with jsonschema 4.26.0 in the second account's own venv.

### 3. Section 4: the builder's tokens split four ways

- tools/lane/build/token_split.py (new). The Agent tool's result gives a builder's total tokens and its agentId, not the split. The split is in data the run already writes: Claude Code keeps each subagent's transcript at ~/.claude/projects/<project>/<session>/subagents/agent-<agentId>.jsonl, and each assistant message there carries the API's usage (input, cache reads, cache writes, output). A message streamed in several blocks repeats its id, so each id counts once. It also reads claude -p's JSON output (modelUsage, else usage), for the Flash builder. It reads counts only, never a message's text.
- build/briefs/build.md step 7, after the checkpoint push: for a subagent builder, the session runs it with the agentId and keeps "builder_tokens_split" for the session line ("not reported" when it exits 3). Step 9 is not changed, to keep clear of pc2/flash-builder's change there; the field rides beside builder_tokens.
- Test: python3 tools/lane/build/token_split.py --selftest, 9 of 9 hold: found by agentId and split; planted: a streamed message counted once, no transcript, a transcript with no usage, claude -p output with no counts, the command exiting 3 with "not reported"; the total the sum; no message text printed. Also run by hand on a real subagent transcript on this Mac: four counts and 22 messages, no text.

### 4. selftest_all.sh

- Adds preflight.py and token_split.py at the end.

## Runs only on the build's Linux machine, or needs it to be shown

- No new GNU-only command. The preflight uses git, python3 and node, all on this Mac too; its real oracle runs need the ready-made start at /home/claude/ready-start, playwright and the browsers the cloud machine has, so it was tested here only with stand-in runners.
- The transcript path for token_split.py is the layout of the Claude Code on this Mac (8 Dec 2026). The cloud machine's Claude Code must keep the same layout; one builder slice there shows it.
- In selftest_all.sh on this Mac, as before this branch: cleanup.sh 5 of 6 (its test ages a folder with GNU touch -d, which macOS lacks); codebase_map.py 4 of 5 (the base build's map, in this sparse checkout without the game code). All the rest hold.

## What the advisor checks before landing it under the lease

1. The harness change with an audit line, onto stage-1-build directly (shortfall 1).
2. The preflight's minutes for the open step's oracles (shortfall 2): run it once by hand on the next slice's copy and see how long the oracles take.
3. After merging with pc2/flash-builder, if both land: build.md read whole, and tools/lane/build/selftest_all.sh on the build machine, all holding.
4. One subagent slice: token_split.py finds its transcript by agentId and prints four counts.
5. That a builder already mid-attempt when this lands is not hurt: its old hand-off stays valid, and the next slice's brief falls back to next_action and files_touched.

## Gates

The content gate finds nothing in this note. The canon gate finds one line in preflight.py: its selftest sets a git identity key in a scratch repository, a computing term the gate reads as the era's. harness/readonly_guard.py and tools/lane/build/lease.py carry the same line and give the same finding (three between them), so it was left as they have it. Nothing in the game reads it.

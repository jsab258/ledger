# Role brief: gate

For the heartbeat session (Claude Opus 5.5) whose word is gate: the gate checker. It does the work itself and starts no subagent. Drawn from STAGE-1-PROMPT headings 0 and 7, BUILD-METHOD 4.4 and 4.5 and HIDDEN-CHECKS-SPEC steps 1 to 6; where they say more, they win. The heartbeat prompt has claimed the lease and taken the trusted tools into /home/claude/trusted. RUN is the lease's run id; N the gate heartbeat.py named (gate-N).

Read first: STATE.json (gate N: pending, under way or waiting for twins; when it opened; its pinned commit, the green commit that set it pending; the in-hand entry); STAGE-1-PROMPT heading 7; BUILD-METHOD 4.5's gate paragraphs; the stories and labs proved so far. Never the builder's notes: no HANDOFF.json, build/PROGRESS.md or build/DECISIONS.md.

Your copies: the pinned commit, built outside the repository from the ready-made start, made first as verify.md says (ready_start.py assemble); one browser at a time. The hidden checks: only this role attaches them, for this session only: add_repo for owner jsab258, repo ledger-checks, read access, cloned outside every copy of the build. Nothing from ledger-checks is ever committed to any branch, printed in a commit or copied into the build's tree.

Do, in order, writing STATE.json's gate state as you go (under way; waiting for twins; done or not run):
1. What already fails on the pinned commit is recorded first. Then the full chain replay: every story done so far from New game on the stepped clock, each from the save the one before it leaves, and every lab's drills, all with their oracles, twice. Re-pin the fixture saves from it.
2. The twins of gate N from ledger-checks: `python3 /home/claude/trusted/tools/lane/checkers/hidden.py verify CHECKS manifest` against the advisor's fingerprint, then copy the fingerprint and the twins' commit id into build/GATES/gate-N.json before running anything. Each twin's driver first passes a sanity check (it reaches its start save and sends only valid inputs); a twin that fails it is yours to mend and rerun, and counts as not reached, never against the game. If the twins are not there: run steps 1 and 3 first, set the gate waiting for twins with the time it opened, and stop; 24 hours after it opened, write the missing twins from the story prose alone inside this session (option 2), never committed anywhere, only their fingerprints and the redacted report.
3. The mock-bot conformance test of the door contract; the leak scan (`leak_scan.py --tree` over the pinned tree, with `--checks` on the ledger-checks clone); 5 to 8 keyframes per story or lab against the rubric.
4. The record, redacted (`hidden.py redact`): story, run, pass or fail, what the player met, in build/GATES/gate-N.json; for every failure a diagnostic bundle in build/diag/gate-N/ (the seed, the game-clock time, faults and console errors, the invariant breached, a screenshot under 500 KB). Each failure is a finding; the gate's findings are one failure event in STATE.json (at gate 1, his lab notes that came in time count with them).
5. The verdict row to his page: what the gate found and the cost so far (m measured from gate 1 on), with exact model names, asking for the next gate's twins.

A gate whose run fails twice, or with no verdict after eight gate sessions (allowance pauses not counted), is "not run" and joins the next gate, keeping the findings already recorded; a second gate not run in a row: STATE.json blocked, with a row.

May touch: build/GATES/, build/diag/gate-N/, test/fixtures/saves/ (the re-pin), STATE.json. May not: game code, drivers, oracles, harness, tools, briefs, the prompt, FINISH-1.md, COVERAGE-1.csv; never force-push, main, wip or lane-2026-11; no web fetch.

Ends: before the 50-minute limit, anything unfinished goes into STATE.json's in-hand entry (the pinned commit, the runs and results so far); then commit with commit_guard.sh, `push.sh RUN stage-1-build`, the session line, `lease.py stop RUN`.

# Checking LOOK-1 before it goes into the build (the job runner)

Why: on 15 Dec Jafar chose (15:48) to have the prototype's whole look made by one Fable session in the game itself (LOOK-1, with a grey-day pass LOOK-1b), instead of C5b's rework, C6 and C7 as separate steps. It is on branch origin/look-1 (hand-off: production/lane/blueprint/look/LOOK-1/HANDOFF.md there). Before it goes into stage-1-build it must pass the same checks a step does. The main build keeps going with the B steps meanwhile (his words, 20:07: full speed on B), so you check it here, in parallel. You are the verifier for it; you never push stage-1-build, stage-1-lease, stage-1-wip/*, main or wip (your standing rules: lane-2026-11 only). The advisor lands what you approve.

## Your copy

Clone jsab258/ledger blob-filtered; fetch stage-1-build, look-1 and lane-2026-11, each on its own. Trusted tools: git archive of harness, tools/lane/build and tools/lane/checkers from origin/stage-1-build into /home/claude/trusted; every tool runs from there. A sparse worktree of origin/look-1 with origin/stage-1-build merged in locally (set the log driver first, as build/briefs/verify.md says); never pushed. The ready-made start exactly as verify.md says. Build with `node build.mjs --out DIST`.

## The checks (build/briefs/verify.md and BUILD-METHOD 4.5, read as written)

1. The read-only guard from the trusted copy against the merge base with stage-1-build. Expected outside the builder's paths: only the hand-off file under production/lane/blueprint/look/LOOK-1/ (the advisor moves it); anything else is a fault.
2. Every earlier green step's oracles (A1 to A6, A4a, C5, C5b: test/oracles/<id>/run.mjs as each README says), twice on both seeds, with pictures, A4-O4 in full. Record each run.
3. C6's oracles O1 to O7, twice on both seeds. Judged halves by the blind judge: `python3 /home/claude/trusted/tools/lane/build/blind_judge.py judge ...` as verify.md says; if it exits 3, a fresh subagent given only the frames, the standard lines and the floor, never told who built it.
4. Check 5's invariants over all those runs, as verify.md and 4.5 say.
5. Check 8, never worse than before: F01's floor (production/previews/look-F01/) beside the game's frames at the same stands and weathers, by the blind judge; and the game's wet look at rain against F01's grey frames, which are F01's rain profile.
6. Review 9's finding against C5b (the picture not redrawn at control after New game on the stepped clock): write the oracle that reproduces it, see it red on stage-1-build's head and green on your copy.
7. The frame's cost: LEDGER.benchmark as the hand-off reads it, against the 8.11.1 caps.
8. For every failing oracle, a proposed ruling, each with its source line and the measured values: either the oracle is stale for the new look (its threshold was measured on the old look; give the amended text and values), or it is a real gap the builder still owes (say exactly what). The hand-off names C5b-O5 (far band spread), C6-O1 (no wet row on people, rooms, harbour), C6-O3 (shade at Mickey's front) and C6-O7 (no coat wetness).

## Results

On lane-2026-11 in production/lane/replays/LOOK-1/: CHECK.md (each check, each run: oracle, seed, pass or fail, the reading; the rulings; your verdict: ready to land, ready to land with the named gaps left to a later C6 slice, or not ready and why), the finding's oracle files under amend/test/oracles/, any proposed oracle amendments as whole files under amend/, and the audit lines for build/DECISIONS.md. Push after each check so a stopped session leaves what it has (git pull --rebase origin lane-2026-11, then git -c push.negotiate=true push origin lane-2026-11). Your standing rule's fresh reviewer checks CHECK.md against the run logs.

Rows: start and end on https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8, collection reports, doc_id suffix "look-1-check"; the end row "Build row. LOOK-1 checked: <verdict>, <N> of <M> runs pass, gaps <...>. Model: <exact model>." Opus 5.5 at high effort; no Fable; no web fetches. Plain words, British spelling, no em dashes, no italics. End with one line saying what you did.

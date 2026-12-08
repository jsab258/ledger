# ACCT2-NIGHT-3: bigger jobs for the second account's last allowance on his work Mac, 8 to 9 Dec 2026

His words, 16:37: the account is at 83% and "can do bigger jobs". Same machine, same rules: keep every rule in ACCT2-NIGHT-1.md's "Rules" section (no sudo, nothing installed system-wide, pc2/ branches only, never ask him anything, commit and push at least every hour, no helpers, plain words, British spelling, third person, no em dashes, no italics, the game's facts). Reuse the clone in ~/ledger-acct2 and fetch afresh. Never push to stage-1-build, stage-1-lease, any stage-1-wip branch, lane-2026-11, pc-inbox or pc-results: the advisor lands what passes, under the build's lease.

Order: first ACCT2-NIGHT-2's jobs D and E if their branches do not already hold them; then F, G and H below, as far as the allowance goes. Add a paragraph a job to the return file on pc2/return, headed "Third run".

## Job F: where the stage 1 build's time and tokens go (branch pc2/efficiency)

The build's weekly allowance is the project's limit, and he wants efficiency to improve week by week. Measure, never guess. Read: stage-1-build's build/STATE.json (every session: role, start, end, minutes, what it did, builder tokens and time where logged, unclean stops, amendments), the git history of stage-1-build and of the stage-1-wip branches (commit times), build/briefs/*.md, production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1.md, production/lane/build-plan/BUILD-METHOD.md, FABLE-PLAN-1.md and BUILD-TOOLS-2.md, and the readings in production/lane/advisor/ADVISOR-COMMITMENTS.md.

Write production/lane/build-plan/EFFICIENCY-1.md:
1. Where the time went since launch (7 Dec 20:07): per role and per session, set-up (the ready-made start, reading), building, checking, waiting between hourly firings, unclean stops and lost work, every figure from a record or marked an estimate.
2. Where the tokens went, where logged, and what one green share of the plan has cost so far.
3. The five changes with the biggest expected saving per green share, ranked, each with its measured reason, what it costs to make, its risk to quality (a change that lets fakes through is not a saving), and how its effect would be measured the week after. Before calling any change possible or impossible, check how agent pipelines of this kind are run professionally (dated sources, read in full).
4. What cannot be measured yet, and the smallest logging that would fix it.
Change no build file; this is a study for the advisor's Monday re-plan.

## Job G: the tools batch owed before step B4 (branches pc2/tools-b4 and, for files that live only on lane-2026-11, pc2/tools-b4-lane)

From production/lane/advisor/RUNWAY.md's rows for B4 and "any week", and production/lane/build-plan/FEEL-ROWS-1.md with its review:
1. FEEL-ROWS-1's bring-up: its rows into the stage 1 data and texts, as that file and its review say.
2. The combat simulator (production/lane/blueprint/combat/SIM/combat_sim.py): the jab's wind-up moved into the new band, results.json remade, CS-03's test passing, and anything that reads results.json still passing.
3. data/tune.json added to step B8's Reads line in STAGE-1-PROMPT.md.
4. A per-week ceiling: a field in build/STATE.json, set only from his own words, that tools/lane/build/heartbeat.py honours in place of the 85% stop for that week and that lapses at the Monday reset, with selftests; tools/lane/build/selftest_all.sh passing.
Base pc2/tools-b4 on origin/stage-1-build as fetched now. Write build/notes/TOOLS-B4-NOTE.md: each change, its test, and what the advisor must check before landing it.

## Job H, with allowance left: D25's owed data (branch pc2/d25)

production/lane/build-plan/ADOPT-1.md, point 1: the shipping agent's watchman (a routine, through tools/wave2/build_people.py) and his small grey van (a vehicle row), which follow Captain Ozols's cab in D25, and Juris Kalnins's people file. Follow ADOPT-1, its review and canon; invent nothing they do not need; run the data checks and both gates. A draft for the advisor.

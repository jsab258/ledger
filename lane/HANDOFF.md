status: done

What I did: read the nine blocks C7b to C14 of production/lane/build-plan/STAGE-1-PROMPT.md, their COVERAGE-1.csv
rows, the blueprint parts they build and read, the story cards S02, S04 and F1 with scene 02, and the data files
they name (verbs, police, tune, fares, sounds, line-situations, light-weather, map, vehicles,
envelope_landing). Wrote lane/FIXES.md: a counts table, then per step a numbered list with the problem, the
evidence by file and line, the exact replacement text or named test/data change, and why. 9 steps covered, 19
problems, 9 mends and 10 questions for the advisor, no item from J08a (its pre-check covered C6, C7 and B1 to
B9 only). No test/oracles/C7b to C14 folders exist on this tree, so the read is against blocks, parts and data.

What is next: apply the 10 advisor questions; if a second slice runs, read C10's L7 law text, C11's G18 and
1.6.10 tool rows in full, and check S04's £2.80 against the C8 fare question.

Files that matter: lane/FIXES.md (the deliverable), lane/TASKS.md (work list with checks), this hand-off.

Checks ran: Builds ids against COVERAGE-1.csv by script (all resolve; SND-PHONE and SND-29 are added-after-STAGES
rows); grep/JSON reads for each cited data row: line-situations.json has no blocked_street key; data/tools holds
Python scripts only; no .cs files in the tree; data/fares.json rides have no price field; tune.json
clock.dark_real_min_per_day 29.3; police.json open_points FIT-G5 10 m / 122 s against 120; A2 O3 oracle reads
ue-probe/perception-golden and the ready-made start; git commit made on lane-J21.

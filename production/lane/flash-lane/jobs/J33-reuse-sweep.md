# J33: reuse sweep for C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C33 C34 D1 D2 D3

<JOB> below is J33. Your steps: C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C33 C34 D1 D2 D3. Work step by step in that order; write each step's section as soon as it is done, so a slice that ends early leaves finished sections. About 5 to 8 minutes a step.


Why (14 Dec 2026): step C5b made new parked cars in code although the driving study (Quay Run) already held a much
better car; the step's block never named it, so the builder never saw it. Jafar: "Major oversight." From now on a
step starts only when it has been swept for earlier work and its block names that work
(tools/lane/build/reuse_check.py, production/lane/build-plan/EARLIER-WORK.json). Your job is the sweep for the steps
your job brief lists. Read-only on everything except your two output files.

## The plan

production/lane/build-plan/STAGE-1-PROMPT.md: each step has a block under "### <id> <name>" with Builds, Reads,
Proves and Finish lines. The coverage rows behind each step are in production/lane/build-plan/COVERAGE-1.csv (its
built_in_step column); a part's standard is read with tools/lane/build/part.py <id>. A builder reads only what its
block names plus the game (src/, data/), so earlier work the block does not name is invisible to it.

## Where earlier work lives (search all of it; open files, judge by what they hold, never by names)

- the game: src/, data/, test/ (a weaker copy in the game while a better one sits elsewhere is a finding)
- tools/lane/ (the prototype in tools/lane/prototype/, gates, drills, scorers, simulators), tools/
- production/lane/ (blueprint/, story/, synthesis/, research, reviews, playtests, the lane studies' findings),
  production/research/, production/cloud-week/ (lines, paper, sound), production/assets/, research/, game-design/,
  content/, ledger-v2/ (older, lower priority), ue-probe/ and ledger/Assets/Scripts/ (the town code: C# rules and the
  C++ port with golden rows; CLAUDE.md says simulation must match its goldens)
- production/lane/blueprint/quay-run/ (the driving study's whole source) and production/lane/build-plan/EARLIER-WORK.json
  (what is already listed: do not report those again unless a further step needs them)
- never suggest copying anything from "Saltline" (third-party code, never used)

## What to write

1. production/lane/build-plan/reuse-sweeps/<JOB>-sweep.md: a five-line summary at the top (most costly miss first);
   then one section per step with findings, each finding: what the step must make; the earlier work (exact path);
   what it holds, in two lines; whether the block already names it (quote its Reads line); sure / likely / worth a
   look; one line on what the block should add. Then "Nothing found" with the steps that had none. Plain words, no
   em dashes.
2. production/lane/build-plan/reuse-sweeps/<JOB>-entries.json: {"swept": {"<step>": "<today> production/lane/build-plan/reuse-sweeps/<JOB>-sweep.md", ...} for every step your brief lists,
   "entries": [{"id": "SHORT-ID", "what": "one sentence", "where": ["exact repository paths"], "serves": ["<step>", ...], "floor": []}]}
   for every sure or likely finding (not "worth a look"). Ids in capitals with hyphens, unique, not already in
   EARLIER-WORK.json. Every path must exist (check with git cat-file -e HEAD:<path>).

Do not change the plan, the blocks or EARLIER-WORK.json: the advisor takes your findings in after the check.
Done means both files written, every path checked, and lane/REPORT.md saying how many steps had findings.

# RT1: five months of LEDGER, the timeline from the records

For Jafar (17 Dec 2026, 12:10): a look back over everything done on LEDGER since it began (24 July 2026), what was useful, what was waste, what we learned. The advisor writes the short review and rewrites the recipe from your material, so your job is the reading: thorough, dated, sourced, plain words, no em dashes.

## Read

In this copy (branch lane-2026-11) and, by `git show`, on origin/main and origin/stage-1-build:
- the records: DECISIONS.md (every branch's copy), RULINGS.md, FOR-JAFAR.md (the daily summaries), NOW.md, PLAN.md, ROADMAP.md if present, canon.md's history (git log -p --follow on it, first and last versions), NOTEBOOK.md, RECIPE.md, production/lane/advisor/ADVISOR-COMMITMENTS.md (the advisor's register from early December), build/DECISIONS.md on stage-1-build, ledger-v2/ (the August respec package), legacy/ (what was archived and when);
- the history: `git log --all --since=2026-07-01 --format='%ad %h %s' --date=short` (about 9,100 commits: read it by month, do not dump it), commits per month and per branch, the dates branches were created and archived.

## Write (only in lane/ on your job branch)

1. lane/TIMELINE.md: the phases in order, from the first design doc (24 Jul) to today. For each phase: its dates; what was attempted, in two or three plain lines; what came out of it and whether it is still used today or was thrown away (and when, and why); the turning point that ended it (his ruling or the finding, dated, with its source file and line or commit); its size (commits, days; money or allowance where the records give it). Expect roughly ten to fifteen phases (for example: the Unity build, the August respec, the move to Unreal, the cloud studio and its pause, the local PC session, the Unreal street and people work, the clothing and Kiln tools, the browser prototype on Fable, the design blueprint and the studies, the stage 1 browser build in the cloud, the Flash trials, the look steps, the labs and the AI playtester), but follow the records, not this list.
2. lane/WASTE.md: work that was later thrown away, redone or never used: what, how big (commits, days, money or allowance where known), and why it was wasted, in one line each, biggest first. Be candid; he asked for it.
3. lane/LESSONS-RAW.md: lessons the records show were learned (often stated in DECISIONS, RULINGS, NOTEBOOK or the register after a failure), each with its date, its evidence (file and line or commit) and a tag: any game, this genre (open-world social sim), or LEDGER only. Then the lessons learned since NOTEBOOK.md's last update (30 Nov) and RECIPE.md's (8 Dec) that neither holds yet.
4. lane/HIS-ROLE.md: what Jafar himself did, from the records: decisions and rulings he made (a count by month and the twenty that changed the most), things he caught that the AI missed, what he had to do by hand (clicks, sign-ins, pastes, playing). Facts only, each with its source.

End each file with the list of files you read and anything you could not read.

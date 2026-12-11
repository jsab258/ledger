# J04: Flash studies the code, a first look recipe

Why: in a blind test of step C5 (the grade and the light) three builders made the same step from the same start (commit 9cbb851490028e87ccdd237ad6fe2962b3aa5061). Two judges and Jafar ranked Claude Fable 5.2 first, Claude Opus 5.5 second, DeepSeek V4.1 Flash third, the differences small. Jafar wants Flash taught to do what Fable does, and better: even Fable's look is far from Saltline, a Fable one-shot that made a wet port look good.

Read:
- Fable's C5: the change on origin/stage-1-build from 9cbb851 to the commit where C5 went green (find it with git log on build/STATE.json and src/render/; the green merge says C5). Compare with git diff 9cbb851 THAT -- src data.
- Flash's C5: git diff 9cbb851 origin/c5cmp-flash-wip/C5 -- src data. Opus's C5: git diff 9cbb851 origin/c5cmp-opus-wip/C5 -- src data.
- The two blind judges' reports: origin/c5cmp-flash-wip/C5:test/builder/c5cmp/judging/sonnet-1.md and sonnet-2.md; the key in KEY.json beside them says which label is which builder.
- production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md: how the Saltline one-shot did it, technique by technique, with its numbers.
- The look parts of the design: production/lane/blueprint/BLUEPRINT-05-looks-sound.md, and the step blocks of the look steps still to build in production/lane/build-plan/STAGE-1-PROMPT.md heading 5: C7, B1 to B5, B8, B8b, B8c and C1b.

Write:
1. lane/LOOK-STUDY.md: what Fable's C5 does that Flash's does not, technique by technique, with files, functions and numbers; each fault the judges named in Flash's frames traced to its cause in Flash's code where you can; what Opus did between them; what Saltline does that none of the three did.
2. lane/LOOK-RECIPE-DRAFT.md: a recipe a builder can follow on any look step in this codebase. Techniques ordered by how much they show on screen for their cost. For each: what it is in plain words, how to do it here (where in src/render/, which data file and field, the numbers and where they come from), the Saltline or Fable source, the oracle or frame where it shows, and the look steps it serves. Then a short list of mistakes to avoid, from Flash's C5. Keep within canon and the blueprint: a grey October day in a 1990 British port, never brightened, nothing modern.

Not in this job: research on the web (a Claude session does that on Monday).

Done: both files written and committed.

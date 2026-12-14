# J19: the checked plan mends for B5 to B9 written into a copy of the plan

Why: job J18 pre-read the plans of B5, B6, B7, B8, B8b, B8c and B9 and proposed mends and questions (git show origin/flash-lane/J18:lane/FIXES.md, read it whole, the "Final merged Finish and Builds texts" section above all). Three Claude checks went over it (git show origin/flash-lane/J18-C1:lane/REVIEW.md, J18-C2 and J18-C3 the same way); the last left one point, answered below. The advisor has answered every question. Your copy starts from stage-1-build. Write it all in, exactly, so the advisor can take the branch into the build in one step.

The advisor's answers (14 Dec 2026): every question takes J18's recommended option, as written in FIXES.md, with these specifics:
1. B5's roster: the recommended six drills and the row mapping.
2. The lab bot allowance (B5 item 3, binding B5, B6 and B8): the recommended one stated allowance, and its first value is 10 percentage points. Write it once, in 6.11.1's Lab bots bullet, as "10 points (a first value, tuned in play)"; the three steps' Finish lines keep 5 points and point to it with the recommended wording. Do not add a data row for it: the builder puts it in data when it builds the lab.
3. B6 and B7: move 6.11.5 and CS-12 to B6 (the recommended option), with the step table's share and hours as FIXES.md gives them.
4. B7's car tail 1.2.6: moves to C7b (the recommended option).
5. B8: lab_stage (the recommended option), the band rows and the empty-click row added by the builder as its first values (recommended; the plan names no sound ids, recipes or levels), and the four cases.
6. B8b: prop_kinds in data/cover.json as the recommended option describes, its rows the builder's first values; the 13 cover sound rows are B8b's work, added by the builder.
7. B9: the labs page is B9's built part (recommended), and each lab's grime and wet-row check moves to the step that builds the lab, B9 keeping the read-only sweep (recommended).
8. J18-C3's last point: the black level in B9 item 4 is sourced: harness/keyframe-rubric.json, "thresholds", black_level 24. Quote that line in the mend's evidence and keep the figure.

Tasks:
1. Write every mend FIXES.md proposes for the seven steps, with the answers above in place of each question, into production/lane/build-plan/STAGE-1-PROMPT.md, COVERAGE-1.csv, BUILD-METHOD.md's step table where shares or hours move, the blueprint parts the mends name, and data/schemas.json and data/verbs.json for lab_stage only. Use FIXES.md's text word for word where it gives text; where a mend names a fix without full text, write the smallest text that does it and mark it in the report.
2. B2 also takes three notes from the door check (git show origin/flash-lane/J17-C3:lane/REVIEW.md, notes 1 to 3): add one line to B2's Finish so its door check covers a 144 fps frames call with a true step accumulator, a frames call when untilSteps is already met, and a frames call that also carries steps. Change nothing else in B2.
3. Check that data/schemas.json still validates data/verbs.json (the repository's data check, build/CODEBASE-MAP.md says which), and that every quoted old string you replaced was found exactly once.

Never touch a step outside B2 and B5 to B9 (C7b only for 1.2.6's row and check), never soften a test, never add a sound id, recipe or level, never push.

Write lane/REPORT.md: a table (step, FIXES.md item, the answer used, the file, one line on what changed), the data check's result, and git diff --stat origin/stage-1-build...HEAD (three dots: your own change).

Done: every mend and answer written, the data check passing, and lane/REPORT.md made.

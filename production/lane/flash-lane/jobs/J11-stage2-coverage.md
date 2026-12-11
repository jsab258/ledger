# J11: stage 2 coverage and owed data, drafted

Why: stage 2's fourteen mechanic designs were drafted and reviewed (production/lane/blueprint/stage2/D01 to D14, reviews in production/lane/blueprint/stage2/reviews/), with the must-happen lines in production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md and research in production/research/lane/stage2/. What is missing before a stage 2 build can be planned: the coverage list (every thing the build must make or prove, as stage 1 has in COVERAGE-1.csv) and the data rows the designs say they owe.

Read stage 1's coverage file for its form: git show origin/stage-1-build:production/lane/build-plan/COVERAGE-1.csv (its header, and enough rows to see how parts, tests and stages are written). Then read each design and its review whole.

Write:
1. lane/COVERAGE-2-DRAFT.csv: the same columns as COVERAGE-1.csv, one row for every thing each design says the game must do, show or prove, with the design and section it comes from. Mark rows you are unsure of in a notes column.
2. lane/DATA-OWED.md: for each design, every data row it says is owed: drafted as the data file's own form (data/schemas.json in your copy says the forms) with its src (the research file and line); where the numbers need research not yet done, say so instead of inventing them.
3. lane/OPEN-FOR-HIM.md: every story choice and every item marked for Jafar ("For him") that the designs leave open, quoted with its design and section. Do not decide any of them.

Also, in COVERAGE-2-DRAFT.csv, one row marked "design owed" for a rule no design has yet (Jafar's OK of 11 Dec): police attention by place, where a deed was reported more police walk that beat for some days and people there are warier, fading over time, the same for every deed and place; name the designs it touches (D01 arrest, D02 the station, and any other).

Done: all fourteen designs covered in the three files.

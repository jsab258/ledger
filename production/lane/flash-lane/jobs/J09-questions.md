# J09: the old design questions, judged against today's design

Why: before the build started, about 2,200 questions were written about how LEDGER handles things ("can Frank steal a parked car with the owner watching, and will the owner describe him?"). They were judged then against an older design, which was later changed. Jafar's view: the game's laws and general rules should answer such questions, not special cases. You judge your share of them against the design as it is now, so the gaps show.

Your questions: named in your job title. The files are in production/lane/blueprint/questions/ (QUESTIONS.csv, QUESTIONS-WHOLEGAME.csv, angles/NEW-KINDS-QUESTIONS.csv, angles/HUNT-QUESTIONS.csv), production/lane/advisor/returns-2026-12/ (GAP-QUESTIONS.csv, GUN-QUESTIONS-BLIND.csv, GUN-QUESTIONS-BLIND-2.csv) and production/lane/blueprint/combat/tests-work/OLD-COMBAT-QUESTIONS.csv. Rows are counted after the header.

The design today: production/lane/blueprint/BLUEPRINT.md (the index) and BLUEPRINT-01 to -12, with BLUEPRINT-12-general-rules.md and the laws first; the rules files in production/lane/blueprint/questions/ (RULES.md, RULES-WHOLEGAME.md, angles/RULES-R01-R23.md); canon.md at the top of your copy outranks all.

For each question, one row in lane/ANSWERS.csv with the columns: file, row, id, question (as written), verdict, rule, answer, gap.
- verdict: "general" (a law or general rule answers it, with no special case), "special" (only a rule written for that very case answers it), "partly" (the design answers part of it; say which part is missing), "none" (the design does not answer it), "out of scope" (canon or the scope rules it out; say which line), "unclear" (the question cannot be read as a game situation).
- rule: the part numbers or rule ids that answer it.
- answer: one or two sentences of what happens in the game, from those rules.
- gap: for partly and none, one sentence naming the missing general mechanism (not a fix for this one case).
Work through the rows in order and commit every 50 or so, so a slice that ends early loses nothing; the hand-off names the last row done.

At the end, lane/SUMMARY.md: the counts by verdict, and the missing general mechanisms grouped (each with how many questions it would answer and three example ids), largest first.

Done: every question in your share has a row, and lane/SUMMARY.md exists.

status: done

What I did: judged QUESTIONS.csv rows 1 to 500 against the design as it is now (BLUEPRINT-12's G01 to G32, the laws, canon.md and the scope rules). One row each in lane/ANSWERS.csv with file, row, id, question as written, verdict, rule, answer and gap. Created lane/SUMMARY.md with the counts by verdict and the missing general mechanisms grouped largest first.

Counts: 391 general, 69 partly, 28 out of scope, 12 special, no none and no unclear, 500 in all.

What is next: nothing in this slice. The other slices take the same job's remaining rows; the 17 grouped mechanisms in SUMMARY.md are the list for whoever designs the general rules next.

Files that matter: lane/ANSWERS.csv (the 500 rows), lane/SUMMARY.md (counts and groups). The sources read: production/lane/blueprint/BLUEPRINT.md, BLUEPRINT-12-general-rules.md, questions/RULES.md, questions/RULES-WHOLEGAME.md, angles/RULES-R01-R23.md, canon.md.

Checks run: the CSV parses as 500 rows with no duplicate ids, rows 1 to 500 in order, every row has a verdict, rule and answer, and every question field matches the source text exactly; the 69 partly rows all fall in exactly one summary group and the groups cover no other row. Committed after every 50 rows and again with the summary.

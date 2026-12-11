status: done

What I did: judged every question in this job's share, QUESTIONS.csv rows 501 to 996 (496 rows), against the design as it is today. Each row in lane/ANSWERS.csv has file, row, id, the question as written, verdict, rule, a one or two sentence answer and, for partly and none, the missing general mechanism. The rules used are the laws, BLUEPRINT-12's G01 to G32 with their follow-ups, and the parts those rules cite; the place list and data/places.json settled what is on the map.

Result: general 464, partly 10, out of scope 22, special 0, none 0, unclear 0. The ten missing mechanisms are grouped in lane/SUMMARY.md, each with its row and example id; the twenty-two out-of-scope rows are grouped there by the line that excludes them.

What is next: nothing for this job. A fresh reviewer can check the rows against lane/SUMMARY.md's standard, and the ten gaps are candidates for the next order's waiting list. Last row done: 996 (S-39). No row of the share is missing.

Files that matter: lane/ANSWERS.csv (the 496 rows); lane/SUMMARY.md (counts, the ten gaps and the scope lines); production/lane/blueprint/questions/QUESTIONS.csv (the questions); production/lane/blueprint/BLUEPRINT-12-general-rules.md (the general rules); production/lane/blueprint/data/places.json (the 77 places).

Checks run: every id in ANSWERS.csv asserted against QUESTIONS.csv as each chunk was written; rows run 501 to 996 with no gaps and no duplicates (496 unique); every row has a rule and an answer; no em dashes in the lane files; verdict counts recomputed from the file.

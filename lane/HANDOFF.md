status: done

What I did: judged every question in this job's share against the design as it is now, BLUEPRINT-12's G01 to G32 with their 1 December follow-ups, the laws, canon.md and the scope rules. The share is QUESTIONS-WHOLEGAME.csv rows 1 to 350 and NEW-KINDS-QUESTIONS.csv rows 1 to 78, 428 rows in all. One row each in lane/ANSWERS.csv with file, row, id, question as written, verdict, rule, answer and gap. Last rows done: WG 350, K0 to K6 78. lane/SUMMARY.md gives the counts, the seven missing mechanisms and the out-of-scope lines.

Result: general 413, partly 7, out of scope 8, special 0, none 0, unclear 0. The whole-game pass had written its shortfalls under these rules as things to design; that design has landed, so most old partly and missing rows are answered by it now. The seven gaps are: a crewman cannot restrain a head mid-violence (WG-BR23); no content is marked exclusive (WG-CO01); a replay keeps the player's knowledge (WG-SP11); optional content density against the spine is not ruled (WG-PC18); a person's own nerve or manner cannot change through experience (WG-LT12); no union body (K2-08); no tide or flood state (K3-02).

What is next: nothing in this slice; the job's share is complete. A fresh reviewer can check the rows against the standard in lane/SUMMARY.md, and the seven gaps are candidates for the next order's waiting list.

Files that matter: lane/ANSWERS.csv (the 428 rows), lane/SUMMARY.md (counts, groups, standard). Sources read: production/lane/blueprint/BLUEPRINT.md, BLUEPRINT-12-general-rules.md (G01 to G32 and their follow-ups), questions/RULES-WHOLEGAME.md, angles/RULES-R01-R23.md, canon.md, and the two question files.

Checks run: the CSV parses as 428 rows; both files' rows run 1 to 350 and 1 to 78 with no gaps or duplicates; every question field is identical to its source text; every row has a rule and an answer; every partly row has a gap and no other row does; verdict counts recomputed from the file; no em dashes and no non-ASCII text in the lane files. Committed on lane-J09c.

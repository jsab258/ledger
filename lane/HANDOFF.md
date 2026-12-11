status: continue

What I did: judged all 300 rows of GAP-QUESTIONS.csv against the design as it stands on 11 December 2026, and wrote them to lane/ANSWERS.csv in the brief's columns. The verdicts are 265 general, 26 partly and 9 out of scope, with no special, none or unclear rows. lane/SUMMARY.md holds the counts and the missing general mechanisms grouped, largest first.

What is next: the two gun sets, GUN-QUESTIONS-BLIND.csv (40 rows) then GUN-QUESTIONS-BLIND-2.csv (40 rows), then OLD-COMBAT-QUESTIONS.csv (126 rows), appended to the same lane/ANSWERS.csv in the same columns. Read the gun and combat design first: 1.3.10, CS-31 to CS-46, RT-10 and RT2-14 in BLUEPRINT-01, GUNFIGHT-RULES-2026-12.md, GUN-CLOSED-STAGE1.md and the gun judge's GUN-GAPS.md. Then rewrite lane/SUMMARY.md with counts for the whole share.

Files that matter: lane/ANSWERS.csv (300 rows, last row done is GAP-QUESTIONS.csv row 300, GS300); lane/SUMMARY.md; production/lane/advisor/returns-2026-12/GAP-QUESTIONS.csv; production/lane/blueprint/BLUEPRINT-12-general-rules.md; production/lane/blueprint/foundation/FOUNDATION.md; production/lane/blueprint/BLUEPRINT-01-hands.md; production/lane/blueprint/combat/COMBAT-SYSTEM.md and GUNFIGHT-RULES-2026-12.md.

Checks I ran and their results: 300 answer rows against 300 question rows; every id present and unique; every question text matches its source row; every row number matches its place after the header; every partly row has a gap and every row has an answer; no em dashes; counts by verdict in SUMMARY.md. No check failed.

Note for the next slice: GAP-JUDGED.csv was a useful pointer for parts and design facts, but its verdict words are the older set (well, partly, missing, contradictory, out); these rows are judged fresh in the brief's words. Two old partly verdicts became general because of closes since 7 December: GS010 (a wreck's repair cost and lost day, the gap sweep's 1.2.9 line) and GS145 (a friend hurt by a rival, G08's gap-sweep follow-up).

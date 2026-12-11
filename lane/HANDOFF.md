status: done

What I did: judged all 126 rows of OLD-COMBAT-QUESTIONS.csv against the design as it stands on 11 December 2026, and appended them to lane/ANSWERS.csv in the brief's columns (506 rows in all). The combat set came out 124 general, 1 partly (Q014) and 1 out of scope (Q199), with no special, none or unclear rows. I rewrote lane/SUMMARY.md with the counts for the whole share and the missing general mechanisms grouped, largest first.

What is next: nothing for this job; the brief's done line is met. The one combat gap is the missing rule choosing between manslaughter and murder for a death by a fall or a blow (Q014); the out-of-scope row is killing an animal (Q199, CS-28). A design keeper can take the gap. The other 124 old questions are answered by the laws and the combat parts, so no further work is needed on this set.

Files that matter: lane/ANSWERS.csv (506 rows; last row done is OLD-COMBAT-QUESTIONS.csv row 126, Q214); lane/SUMMARY.md; production/lane/blueprint/combat/tests-work/OLD-COMBAT-QUESTIONS.csv; the combat parts 1.3.1 to 1.3.12, CS-08, CS-13 to CS-46, RT-09 to RT2-14 and LH-01 to LH-15.

Checks I ran and their results: 506 answer rows against 506 source rows across the four files; every id present and unique; every question matches its source and every row number its place after its file's header; every partly row has a gap and every other row has none; no em or en dashes; no empty answer or rule; the file keeps its CRLF line endings; the counts by verdict in SUMMARY.md. No check failed.

Notes: the old verdict column in OLD-COMBAT-QUESTIONS.csv was not used; every row was judged fresh. Most old WEAK markers now have a general rule behind them from the combat pass (CS-08, CS-13 to CS-46, RT-09 to RT2-14) or from the police and people parts (LH-01 to LH-15, WI-P01 to WI-P15, G03, G12, G13, G14, G17, G19, G22). The one partly row is a real missing charge rule, not a content shortfall.

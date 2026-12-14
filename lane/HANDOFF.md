status: done

What I did: the fix round after Claude's check of 14 December answered all nine MUST points and all five NOTEs in
lane/FIXES.md. The two misquoted stealth rows are corrected from results.json: `unlit_street|walk|wet_cobbles` is
0% out, 63.6% heard, 36.3% seen, and `day|walk|wet_cobbles` is 0% out, 58.8% spotted, 41.2% heard (the 10.7% out
belongs to `day|walk|dry_flags`). The three bot-gap carve-outs are now one advisor question (B5 item 3), the B6
roster items are one question with two costed options, and the invented sound records, the `lab_stage` shape and
the cover-sound rows are questions with recommendations. CS-37's count is 2,000 a class, stated once in
COVER-PENETRATION section 6; B8's sawn-off line quotes `hit_torso` 1.0 and `dead` 0.495. The final section gives one
merged Finish line for B8, B8b and B9 and the B6/B7 Builds and Reads for both options. Counts now follow one rule:
25 problems, 12 mends, 13 questions, with mends plus questions equal to problems in every row. The Sources line
gained combat_sim.py, BUILD-METHOD, the his-page skill, the C5 oracles, src/render/grime.js and data/ui-text.json.

What is next: the advisor reads lane/FIXES.md and answers the 13 questions. The largest are B5's drill roster and
mapping, B6's roster move, the bot-gap allowance, B8's lab stage and case list, B8b's prop-to-class home, B9's built
part and who writes his notes row. No slice 3 is needed for the brief's done line.

Files that matter: lane/FIXES.md (all findings, quotes and mends, counts, merged texts), lane/TASKS.md (work list
with checks).

Checks run: a Python check normalised whitespace and found every mend's quoted old string exactly once in its named
file (the one exception is the COVERAGE-1.csv cell `combat/COMBAT-SYSTEM.md`, which the mend names by line 550
because the string occurs 39 times); the counts table adds to 25 problems, 12 mends and 13 questions in every row;
no em dash or en dash in lane/FIXES.md; the file is 78 KB; nothing outside lane/ changed.

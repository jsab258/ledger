# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST, lane/FIXES.md, B6 item 3, the CS-12 Test mend. It gives "walking straight in 0% (41.2% heard, 58.8% seen)" for the unlit street. B7 item 2's evidence gives exactly 0.412 and 0.588 as the `day|walk|wet_cobbles` row, which has 10.7% out, and no `unlit_street|walk` row is quoted anywhere. One of the two rows is misquoted. Pull the `unlit_street|walk|wet_cobbles` figures from results.json and quote them, then recheck the other one.

2. MUST, lane/FIXES.md, B7 item 2, the 1.1.5 mend. "By day walking, wet cobbles: 10.7% out, 58.8% spotted, 41.2% heard and turned" adds to 110.7%, so a build checked against it could never match. This is the same row confusion as finding 1. Re-read the `day|walk|wet_cobbles` row and fix the three shares.

3. MUST, lane/FIXES.md, B5 item 3, B6 item 4 and B8 item 7. The carve-out "except a gap 6.11.1 makes the bot's own gap" has no bound. An oracle cannot tell a bot gap from a rule fault, so the 5-point check passes whatever the gap, and that is the test-passes-either-way fault. Choosing the allowance (a wider window, or a logged gap measured against a stated figure) is a design decision. Replace the three text mends with one question for the advisor, and drop the carve-out wording from the B5, B6 and B8 Finish lines until it is answered.

4. MUST, lane/FIXES.md, B6 items 1 and 2. These move 6.11.5, both 6.11.5 coverage rows and CS-12 from B7 to B6 as a decided fix. That changes both steps' share and hours (B6 is 0.9 to 1.4 h) and the build order, and no other direction is offered. The brief bars design decisions. Rewrite as one advisor question with the options: move the two B6 drills to B7, or move 6.11.5 and CS-12 to B6, with the cost of each. Fix B6 items 1 and 2 so they do not conflict (item 1 keeps CS-12 in B7 Builds, item 2 removes it).

5. MUST, lane/FIXES.md, B8 item 1. The new `lab_stage` schema field and the data/verbs.json edits are a data-design choice written in as decided. Make it a question, with the alternatives (a lab stage filter, or lowering `stage`), and recommend `lab_stage`.

6. MUST, lane/FIXES.md, B8 item 2, B8 item 3 and B8b item 4. These write invented sound records as decided: six band rows with names, a `gun_empty_click` row with a synthesis recipe, 13 cover sounds with recipes and a -18 LUFS level, and a repointed `shot_echo` reach key. They also delete `shotgun_shot` without checking who reads it. Reduce each to the Finish-line wording plus a question: "named by a data/sounds.json row the builder adds as its first value". Leave the names, recipes and levels to the builder.

7. MUST, lane/FIXES.md, B8b item 1. The mend fixes B8b's bar at 200 shots a class, while B8 item 5 and 6.11.1 say 200 gives a 5-point chance gap about one time in six. Across eleven classes that false-fails often, which is a check that cannot be measured as written. State 2,000 a class, or ask the advisor which count, and say so in one place. Use the same count as B8 item 5.

8. MUST, lane/FIXES.md, B8 item 5, the recommended Finish text. "sawn-off: body at 3 m hits 100%" has no source; the evidence gives only `dead` 0.495 for that row. Quote the hit share from results.json's `sawn_off 3 m aimed torso` row, or drop the figure.

9. MUST, lane/FIXES.md, the counts table, and the HANDOFF "counts table adds to…" claim. The table and handoff give 28 problems, 24 mends and 6 questions, but 24 + 6 = 30. The B5 row (3 problems, 3 mends, 1 question) and the B8b row (4, 4, 1) count the question item as a mend, while B7, B8 and B9 do not. Pick one rule and recount: 22 mends plus 6 questions if the question items are excluded. Then correct the handoff.

10. NOTE, lane/FIXES.md, B5 item 2. The evidence says "13 fight rows" but lists 9 + 6 + 1 + 1 = 17. The mapping names "1v1 vs knife man patient", and the listed row is "1v1 ... knife patient". The "12 bot-and-temper combinations a drill" has no stated basis. Correct the count, and check the row names against results.json.

11. NOTE, lane/FIXES.md, B8 Finish. Items 1, 2, 3, 5, 6 and 7 all replace overlapping parts of the same Finish line, so applying them in order breaks the quoted old strings. B6 items 1 and 2 (Builds) and B8b items 3 and 4 (one Finish sentence) overlap the same way. Give one final merged Finish text per block.

12. NOTE, lane/FIXES.md, B7 item 3. "never fails on a hidden distance" is new rule wording, not from G12. Keep to what G12's item 10d states.

13. NOTE, lane/FIXES.md, B9 item 6. The mend has the check read production/approvals/needs-you/items.json, a file the builder and the door-only drivers cannot write or read. State who writes the row, which is a question for the advisor.

14. NOTE, lane/FIXES.md, Sources read. It omits files that are cited as evidence: combat_sim.py, BUILD-METHOD, the his-page skill, the C5 oracles and src/render/grime.js. Add them.

VERDICT: PARTLY: the findings are mendable in one round (wrong figures, unbounded carve-outs, decisions written in as decided), but the file cannot go to the advisor as it stands.

(Reviewed by claude-sonnet-5-5 through the Claude API.)


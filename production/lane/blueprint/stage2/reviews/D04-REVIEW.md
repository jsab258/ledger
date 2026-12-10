# D04 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of production/lane/blueprint/stage2/D04-buyback.md, checked against its sources in /Users/jafar.sabadia/ledger-review/.wt-s2. Most citations hold: BLUEPRINT-11 lines 1034 and 1049, RULINGS.md line 14, BLUEPRINT.md line 149, 1.6.3 at line 959, 2.7.6 lines 875 to 887, 2.7.13 row 4 at line 1045, G13 rules 4 and 8 at lines 175 and 179, EC-10 at line 162, the economy pass at lines 159 and 160, CAST lines 59, 302, 303, 451 and 463, D19, D24, spine S38, and the RDR2, KCD2 and GTA VI research lines. The draft is 122 lines. The problems are below.

1. MUST-FIX. Story choices 2 to 4 and rules 6 and 9 / scene 14 (production/lane/story/paper/frank-written/scenes/14-the-night-between.md, around lines 145 to 150). The written scene already settles these. If the player knocks at two, Rita comes to her shop door and does not ask why; she turns her own ticket over to reckon the interest; Frank redeems without Ron's ticket. Rule 6 (no ticket, no redemption) and choice 3's recommendation that she may refuse and shut the cheaper way both contradict the scene, as does spine S38 (SPINE-CARDS.md line 685), which has the watch redeemed at Rita's that night. Fix: rewrite rules 6 and 9 to fit the scene, or list the contradiction for the advisor.

2. MUST-FIX. Missed source, data/obligations.json row ob_ron_watch_pledge (lines 23 to 86). It already models the pledge as a secured debt (B.8 kind). It returns the watch to "whoever pays the sum and the charge", names the ticket as Ron's, and leaves the charge's sum and the pledge day open. It also notes that side-stories/looking_costs_nothing.json says the ticket runs a month against D19's six months. Fix: extend this row rather than inventing a ticket rule, and carry its open points.

3. MUST-FIX. Data / tune.json lines 6001 to 6020. The keys econ.buyback_game_days (7) and econ.buyback_markup (0.25) already exist. Fix: reuse them; do not propose buyback.days and buyback.markup.

4. MUST-FIX. Rule 11 and story choice 5 / STAGE2-MUST-HAPPEN-DRAFT.md lines 355 to 383. The S3 draft's choice 7 is the empty unit. What Rita tells Danny is choice 10, Wayne is choice 9 and Rita's price is choice 11. Fix the numbers, cite choice 9 under story choice 1, and fix "choices 7 and 8" in Sources read.

5. MUST-FIX. Rules 1 and 2 / ONE-SHOT-PROMPT.md S14 Must happen (and the S3 draft, line 131). The Must line has Rita's counter offer at about 0.4 of an honest price, lower when the goods are hot. Rule 2 says hot goods never reach the counter, and rule 1 uses 0.33. Both 1.6.3 and 2.7.6 also say Rita "refuses or lowballs" hot goods. Fix: reconcile rule 2 with the Must line, and list S3 choice 11 (0.4 or a third).

6. MUST-FIX. The part / BLUEPRINT-03-story.md line 409. That line says a bought-back thing is never at Rita's, which contradicts D19, places.json's ritas row and this draft. Fix: name it and list the amendment it needs.

7. MUST-FIX. For him / 1.6.3 (BLUEPRINT-01 line 959), EC-10 (line 162) and places.json's ritas row. All three put pawned goods under the 7-day, plus-a-quarter buyback. The pledge road (six months, loan plus interest) departs from that, and BLUEPRINT-11 line 1034 itself says his ruling does not place pawned goods. Fix: list it as a ruling for him, or state outright that 1.6.3's "or pawned" is changed.

8. MUST-FIX. Shortfall 5 and story choice 4. Economy pass line 40 already reads the £14 as the loan, and the scene has her reckon the interest. The pledge was made before 15 October (obligations.json "made_when"), so by S38 in week 5 about three fortnights have begun. "The fortnight" therefore cannot be the sum, and choice 4's "so the line and the rule agree" does not hold. Fix: recast choice 4.

9. MUST-FIX. Rule 2 cites "2.7.5's seller rule" for buyers refusing hot goods. That rule (BLUEPRINT-02 2.7.5, follow-up 10d) is about refusing a man for menace, regard or grudge, not hot goods. Fix the citation or mark the rule a first value.

10. MUST-FIX. Standard "Hours". "WI-P09's rule decides" is not a pass-or-fail result. Fix: state the expected outcome for each voice, in line with item 1.

11. MUST-FIX. Standard "Pledge". "One or more fortnights" is not exact. Fix: give the exact sums for week 2 and week 6 at the first value, from a stated pledge day.

12. SHOULD. Standards "Only the seller" and "Fence holds nothing". The first depends on Rita believing Ron (G03) without fixing what she holds. The second does not fix the stock day's phase, and a hot clock needs rung 2. Fix: set Rita's holdings, the run day and the rung in the script. Rules 8 and 10 (scrap yard, the pawn's book) have no standard.

13. SHOULD. Rule 9 / WI-P09 (BLUEPRINT-02 line 195) and data/people/rita_welburn.json. WI-P09 opens to a known voice with no further temper check, and choice 3's "names the watch through the door" is not in it. Rita's routine has her home from 17:45, while places.json has the back room open by knock to 22:00. Fix: note both.

14. SHOULD. Missed data: own-rita_welburn.json ("Who brought it in? That's what the ticket's for."; a padlock key pledged and never fetched) and own-hal_metcalfe.json bear on choice 2.

15. SHOULD. Rules by id, G01. G01 is "Frank as a source of talk", not a buyer's memory of who sold him what. Cite law 1 or B.1 instead.

16. SHOULD. Style. Rule 10's "rises her purse" should be "raises". "open_points item 2" is index [2], the third item; say so. Rule 1's fence "his next run" stands beside Rita. No em dashes, italics or bold labels were found.

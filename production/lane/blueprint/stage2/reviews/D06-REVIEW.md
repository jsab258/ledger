# D06 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of production/lane/blueprint/stage2/D06-remand.md, measured against S4-BRIEF.md.

The following checked out against the sources:
- BLUEPRINT-11 line 1103.
- STAGE2-READINESS-1 lines 73 and 122 (read from the branch).
- 2.6.9 lines 588, 590, 592, 597 and 599.
- C-336 at lines 498 to 499, and LH-07 at lines 702 to 708.
- RULINGS line 113, CAST-CHANGES line 58 and CAST lines 241 to 247.
- D17, S38, S39 and S50.
- The data line numbers.
- CUSTODY-DURATIONS answer 5 and the reference cites.
- The 1990 dates: Monday 19, Wednesday 28 November and Friday 7 December.
House style is clean: no em dashes, no italics and no bold labels.

1. MUST-FIX. Rules 8, 10 and 11, and Sources read (scene 18). The paper scene production/lane/story/paper/scenes/18-ron-in-the-last-week.md is retired; line 3 says nothing in it is read for play, the build or a measure. Cite the scene of record instead, paper/frank-written/scenes/18-ron-in-the-last-week.md: lines 11 (the gaol, fifteen minutes, closed boxes) and 13 (the van, "Aye", the public seats).

2. MUST-FIX. Rule 12, Standard 10 and story choice 3 (Walsh on Tuesday). The scene of record, line 25, puts Walsh at the counter with the paper "that morning", which is the Wednesday, not Tuesday at 17:00. Walsh's Tuesday rows in routines.json (from line 1070) already fill the slot: a call on Ada from 13:00, the church at 17:00 and the Tuesday tea at 19:00. So a 14:00 to 16:00 round displaces Ada's call, and "the counter at 17:00 on his way to the chapel" collides with his 17:00 chapel row. Fix: deliver on Wednesday morning, rewrite Standard 10 to match, and name the Ada displacement in story choice 3.

3. MUST-FIX. Rule 3 and Standard 2 against rule 5 (killing charges). A killing charge's committal falls on the eighth day (LH-07 line 704, LH-09 line 722, 2.6.9 line 597). Rule 3 still puts every next date on the ninth day, and Standard 2 tests every remand that way. Fix: give rule 3 an exception for the killing committal, and leave killing charges out of Standard 2. Also fix where the count starts: LONG-HEAT.md line 64 says the eighth game day "after the charge", the draft says after the first appearance. State which.

4. MUST-FIX. Rule 6(a) and Standard 5 (discontinuance). WI-P07's replay line (BLUEPRINT-02 line 486) reads the records the next weekday after the last founding piece falls. It discontinues by notice to the clerk, with a letter on the mat, and sends a killing charge to LH-09's count instead. Fix: limit (a) to charges other than killings, and say the hearing records a discontinuance that line 486 has already made.

5. MUST-FIX. Rule 13 (dues). 2.14.2 says obligations run in custody (line 1457). Its follow-up (2) at line 1467 says a due falls and is missed, and only the creditor's ladder waits, once the creditor holds where the man is. "His dues wait" misstates this; reword it to match.

6. MUST-FIX. Rule 9, first route (the solicitor). WI-P03's follow-up (line 513) says the solicitor tells Frank only what the man asks him to. Fix: the solicitor rings the office only where the man asks; otherwise this route is closed.

7. MUST-FIX. Data. police.json custody line 1901 holds "no_prison_no_court_scene": true, which contradicts this part's court scenes. Name it under Needs, either amended or read as lesser charges only (2.6.9 line 579).

8. MUST-FIX. Rule 2, rule 15 and story choice 1 (the X-4 reading). Rule 2 states as existing fact that X-4 (line 588) keeps a Customs-charged man for court. LH-07 line 707 reads X-4 as remand only where the magistrates refuse bail, and rule 15 only proposes the keeping reading. Fix: mark the clause in rule 2 as proposed, under story choice 1. Story choice 1 should also cite S38 (SPINE-CARDS line 685), where the magistrates refuse bail "because he will not name the men", and line 594, where the story lane outranks the blueprint on its scenes. That leaves the advisor only the mechanic to choose, not the outcome.

9. SHOULD. Story choice 2 (Saturday visits). It omits three sources. 2.14.2 line 1457 gives "one social visit a day". Sibling draft D11 line 51 says "a day but Sunday". C-336 at line 499 already says "a visit each weekday". Amending LH-07 alone leaves 2.14.2 and D11 out of step, so name all three.

10. SHOULD. Shortfall 1 and rule 2. production/research/police-response-1990/CUSTODY-2026-09-29.md line 29 already holds two facts from earlier research. The first is the first sitting after charge (PACE s.46). The second is that a custody remand lasts eight clear days at most. Cite it, so the eight clear days rest on more than 2.6.9's reading.

11. SHOULD. Rule 9, the court list (the 0.5 threshold). letters-and-print.json lines 348 to 349 already print a £40 careless-driving fine from the court list. Say the 0.5 threshold applies to remand results only, so it does not contradict what the paper already prints.

12. SHOULD. Rule 5, last sentence. Line 597 says only that the hearings run on after the close (CONTRADICTIONS 4c). "The ending reads the man as on remand with his next date" is the draft's own addition, attributed to that line; mark it as a proposal.

13. SHOULD. Standard 1 omits Sunday. Add "a man kept on a Sunday appears on the Monday" so the test covers every day rule 2 covers.

14. SHOULD. Data, the held_at field. The case table's held_at duplicates D11 line 47, which gives the custody condition a "where" field ("the county remand prison"). Point to D11's field instead of adding a second one, and align the place name (remand_wing or the county remand prison) with story choice 4.

Files checked: BLUEPRINT-02-town.md lines 486, 498 to 499, 513, 579 to 600, 702 to 730, 1450 to 1467; LONG-HEAT.md lines 64 to 66; SPINE-CARDS.md S36 to S39 and S50; SIDE-CARDS.md D17; both scene 18 files; routines.json; police.json; places.json; letters-and-print.json; D11-R12-conditions.md; canon.md (no remand line found).

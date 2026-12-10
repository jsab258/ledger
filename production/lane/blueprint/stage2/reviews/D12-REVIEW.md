# D12 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of production/lane/blueprint/stage2/D12-R13-bodies.md against its sources (checkout /Users/jafar.sabadia/ledger-review/.wt-s2). Most line citations check out: R13 and R15 text, G16 (line 229), G18 rule 4, rule 7 and the justice line (lines 276, 279, 285), G21 (line 317), 2.17.4 (line 1636 and the Law line at 1652), 2.18 and GS050 (lines 1679 and 1691), WI-P11, RANKING lines 89 and 111, STAGE-1-PROMPT C13, COVERAGE-1 line 448, NEW-STORIES N09 (line 209), the police names in routines.json line 18, CAST-CHANGES K1, the custody and beat-kit research, and every date. There are problems in substance, though.

1. MUST-FIX. The Part, the Customs row, and story choice 4. BLUEPRINT-04-place.md line 120 already designs Customs as an R13 body, and the draft contradicts it in three places:
   - Fenwick "never reports, by trade", so he cannot be the officer who calls the police.
   - A duty officer comes out at night when the police ring, so the customs house is not just a locked building after hours.
   - Its want and fear come from the story frame's powers table ("fears nothing").
   Fix: rebuild the row from line 120. Story choice 4 is then mostly answered by that line and by the forbidden-place rule (ONE-SHOT-PROMPT line 848).

2. MUST-FIX. The table's want and fear entries. production/lane/story/frame/STORY-FRAME-2026-11-26.md (lines 88 to 91, the powers table) already gives Ellis, the press and Customs one want and one fear each. For example, Alison's fear is her editor, who wants the fire story dropped. The draft's own wants and fears differ from these. Fix: use the frame's rows. The wants and fears for the Infirmary, insurer, brigade and court are story calls, so add a story choice for them.

3. MUST-FIX. Rule 6, Standard 5 and Data. BLUEPRINT-02 2.14.2 (line 1462) says seats.json is the one home for each post's holder, stand-in, heir and heir's heir. Line 1591 says "A post is a seat". The stand-in acts only after he learns the holder is absent, and until then the seat goes undone. The draft's "stand-in and a second" in bodies.json repeats that table, and Standard 5's "same turn" breaks the timing rule. Fix: posts should point at seats.json rows (sibling draft D11 already notes seats.json as owed), and Standard 5 should test the stand-in acting after he learns of the absence.

4. MUST-FIX. Rule 3 and Standard 3. police.json ellis.comes_for and cid.off_duty bring Ellis out of hours for a body or for a detective's crime once reported. Fix: limit the "next working morning" rule to deeds that are not detective crimes.

5. MUST-FIX. Insurer row and Standard 7. G18 rule 7 and the justice line send the brigade's own report straight to the police, and the police take over a deliberate or doubtful reading. 2.17.4 has the adjuster go to the police only when the brigade read the fire deliberate and he finds a motive. "Set" is not one of G18's readings (accidental, doubtful, deliberate). Fix: correct the route and the terms. Also name Iveson's policy row in Data, because without it there is no claim.

6. MUST-FIX. Rule 4. The 2.18 follow-up (1 Dec) says the Infirmary turns nobody away and keeps no queue that play can see. Fix: exempt the Infirmary from the capacity rule.

7. MUST-FIX. Standard 9. 2.4.5's Alison's desk line caps each issue at four stories. It also drops stories that have cooled, and holds back or prints without a name any story about a man she fears. The standard ignores all three, so as written it would fail by design. Fix: add those conditions, and mark the 18:00 copy deadline as a new value that 2.4.5 does not contain.

8. MUST-FIX. "From S2's research", the beat-kit line. Sending N08's impersonation charge to the magistrates by letter widens letter_magistrates beyond its trigger, which is road deeds only (letters-and-print.json). It also sits uneasily with DECISIONS.md line 536 ("a charge joins Ellis's case, no court scene"). Fix: list this as a story choice, or as a new data field.

9. MUST-FIX. Magistrates' court row and For him. G21's follow-up names only the county court and its bailiff, and makes adding any other authority as a system a scope question for him. Fix: base the row on letter_magistrates and add the magistrates' court to For him next to the union.

10. MUST-FIX. Shortfall 4 and story choice 6. STAGES.csv line 203 already puts 2.4.5 in stages 1 and 2 (S23). Fix: cite it. The conflict with RANKING then concerns only the courts.

11. MUST-FIX. The paper's name. canon.md line 225 says the brand bible still owes the local paper's name. "The Meridian Pilot" is a minted placeholder that letters-and-print.json marks "chosen for his tap". Fix: label it that way wherever it is used.

12. SHOULD. Built light. BUILD-PLAN line 190 lists only the bank, the council and Customs for stage 3. The union, the bailiffs and the coroner come from RANKING line 89 and G21. Fix the citation.

13. SHOULD. Rule 6 cites BLUEPRINT-01 line 502, which is about the inquiry reading a dead man's records. Fix: cite 2.14.2's heir line and 2.17.4's "the next man reads the file" instead.

14. SHOULD. Rule 2. Brigade crews are level 2 (G18 rule 4). Post holders reach level 1 by taking a seat (FOUNDATION line 375). Fix: say this instead of "a body's people are level 1".

15. SHOULD. Story choice 3. S11 has two starts: S10's Wednesday save and "S08 after" (Tuesday night). N11 puts the constable at ten on Wednesday, which does not fit S11's chain (statement, Ellis a morning later, constable the morning after). Fix: list this conflict instead of saying S11 is unchanged.

16. SHOULD. The ambulance time. 2.18 says about 10 game minutes; N07 says 10 to 15. Fix: pick one or list it as a choice.

17. SHOULD. Use 2.14.2's visiting hours (14:00 to 16:00 and 19:00 to 20:00). Mark the customs hours as "chosen" (places.json line 29). Correct STAGE2-MUST-HAPPEN-DRAFT line 314 to 315. The 15 November hearing is a default set by game state, not a fixed date.

18. SHOULD. Standard 4: the patrol car is a second post, so the test needs it busy. Standard 8: give an open road, since 4.5.1's block delay applies. CUSTODY answer 5 concerns court remands, not CID's weekend hours in rule 3. The KCD2 source says one stable hand saw the theft, not that he reported it.

19. SHOULD. House style is clean: no em dashes, no italics, British spelling.

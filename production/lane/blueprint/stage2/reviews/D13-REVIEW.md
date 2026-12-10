# D13 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

I reviewed production/lane/blueprint/stage2/D13-R16-town-wide-states.md in /Users/jafar.sabadia/ledger-review/.wt-s2 and edited nothing. Most cited facts check out against their sources: the STAGE2-READINESS-1 lines (86, 111, 122, 127), the BLUEPRINT-11 lines, BLUEPRINT-12 lines 161 and 511, RULES R16 at line 97, RANKING line 112, RULINGS line 116, DECISIONS line 543, BUILD-PLAN lines 101 and 133, STAGES.csv lines 186 and 719, UNREAL-NEEDS lines 30 and 108, light-weather.json lines 52 and 7776, the routines.json rota and firm_shifts, police CID off duty, the Sunday fare rule, custody answer 5, and the reference and game-clock lines. The problems are below.

1. MUST-FIX, opening paragraph ("537 ... closed by data"). canon.md line 225 still lists the football club and the local paper among the names the brand bible owes, and letters-and-print.json brands marks its minted names "chosen for his tap". Fix: call 537 "chosen, awaiting his tap" and move the two names into "For him", which is then not "none".

2. MUST-FIX, How it works, rule 9(b), rule 4's home row, and Standard 2. FIT-G9 (BLUEPRINT-02 line 113) and 2.1.6 (line 96) both say the match doubles the street "at 15:00 and 17:00", the same as crowd.json. Only 2.1.2's detail (owner's ok of 2 December, line 41) and timetables.json read it as 14:30. Fix: cite FIT-G9 and 2.1.2 in conflict (b). Keep the 14:30 window out of the home row and Standard 2 until story choice 4 is ruled, since both currently decide it. Also add a fifth conflict: crowd.json's ev_match_walk_north puts the walk back at 17:30 to 18:00, while timetables.json has supporters back 17:00 to 17:30.

3. MUST-FIX, opening paragraph (C-000e "carried") and rule 4's home row. crowd.json's open points say doubling gives only 4 to 14 a frame at 15:00 and 8 to 20 at 17:00, below GD-02's 15 to 25, and leave raising the match band for the design to decide. Fix: list this as an open choice and give Standard 2 a frame-count test, or stop calling C-000e carried.

4. MUST-FIX, rule 4's away Saturday and Thursday rows, and rule 10. timetables.json events holds a jumble sale on 20 October (chapel hall, 14:00 to 17:00, "a few dozen adults on Chapel Lane") and a poll tax meeting on 25 October (about ninety adults, 19:30 to 21:30). These fall on the draft's own away Saturday, where it says "Crowds: none", and on its second market Thursday. Also, G30 (BLUEPRINT-12 line 420) says nothing else is a calendar entry. Fix: class the paper's dated events with the gas main as events, not states, and put the jumble sale into the away Saturday's crowds and into Standard 3.

5. MUST-FIX, Shortfalls 3, rule 10 and story choice 6 (staging). Three sources disagree with the draft's staging:
   - G30's calendar line (BLUEPRINT-12 line 420) stages the display and Remembrance Sunday in stage 2.
   - 2.1.6's bells detail (line 107) says "the dated Sunday itself is 2.1.6's stage 2".
   - RANKING line 98 gives R16 as light in stage 2, with the full version ("the lights, the match") in stage 3.

   The draft puts the full match row in stage 2 and calls the display and Remembrance Sunday outside it. Fix: list this as an open staging question for the advisor, not only GS260 and GS270.

6. MUST-FIX, rule 2. The list leaves out the gate chained on 1 December, which G30 line 420 names as a calendar day. R16's own text (RULES line 97) allows "any kind he adds", so "No new state may be added" is too strong. Fix: add the gate, and say "none but canon's and his own".

7. MUST-FIX, rule 9(d) and story choice 4. places.json's chapel hours_note gives Sunday services at 09:30 and 18:00, and it is crowd.json's own source for the 09:30 time. Fix: name places.json in the conflict and in the fix.

8. MUST-FIX, The part ("N11 (an alibi at the match)"). N11's alibi is the caff with Darren until eleven (NEW-STORIES line 230 onward); N11 has no match in it. Fix: say N11's alibi check would apply to a match-goer, or drop the claim.

9. MUST-FIX, Standard 3 and story choice 1. Standard 3 tests the away Saturday as S23's Saturday, which is option (a) of choice 1, and Standard 2 does the same for choice 4. Fix: mark both as holding "if choice 1(a)" and "if choice 4", or word them so they hold under either answer.

10. SHOULD, rule 7. "R15's card-pool lint" is wrong: BLUEPRINT-12 line 129 calls it 3.1.7's card-pool lint, which R15's line only names. Fix: name it as 3.1.7's.

11. SHOULD, rule 4's Sunday row and Data. The field is timetables.json shop_hours.sunday_trading, not a top-level key, and the fare rule is fares.json rules.pay. The timetables.json list leaves out the chapel and the doctor by knock, which places.json line 3259 includes. The Sunday fare rise also sits under "Phones and radio", where it does not belong. Fix: correct the paths, note the list mismatch, and either add a price field to rule 1 or move the fare line.

12. SHOULD, Standard 7. "No routine row is skipped or done twice" needs a stated rule for rows that start between 01:00 and 02:00 in a repeated hour; light-weather line 7776 says such rows "simply hold". Fix: say each such row fires once, at its first pass.

13. SHOULD, Standards. No standard tests rule 7's main checks: that every state row has its seven fields, every date lies inside calendar_span, and every key named exists. Standard 9 covers only the four data conflicts. Fix: add one line with a seeded bad row.

14. SHOULD, Reference game method. M2.34 is marked "partly", not "partly covered". Otherwise the section is accurate.

House style passes: no em dashes, no italics, no bold, British spelling, third person, 148 lines. The one backtick (`rulings_to_revisit_open`) is copied from the source and is acceptable.

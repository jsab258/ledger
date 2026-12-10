# D11 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of D11-R12-conditions.md, read only. Cited facts that checked out: R12 (RULES-R01-R23 line 71), BLUEPRINT-11 line 590, 2.14.2's visiting hours and hiding places, the tune.json hospital rows (0, 14, 30), the police.json custody rows (6, 8, 12, 22, "assault 6" chosen), RULINGS line 116, RANKING lines 83 and 119, 2.6.9's eight clear days, WI-P03's quarter, the ARM-LEG-GUN figures, the GTA V and KCD figures, the 34 "edge_north" homes and the fact that ties.json has no kind field. House style is clean: no em dashes, italics or bold labels. The problems are below.

1. MUST-FIX. How it works, rule 1, the broken arm row. It gives 2 hospital days. BLUEPRINT-01 1.3.11 (line 446) and CS-18 (COMBAT-SYSTEM line 213) set a serious hurt at a stay of 3 to 14 days, and the draft's shortfall 2 says every count sits inside that band. Fix: make it 3 days, or name the change and list it as a choice.

2. MUST-FIX. Rule 1, the hurt row, and story choice 2. 1.3.11 and CS-18 say split knuckles only show and slow the grip for a day, and that townspeople are off their routines for an injury's days. The table sends split knuckles home for a day, and it already uses the one day for a black eye that choice 2 is asking about. Fix: move split knuckles to a free row with the grip mark. Leave the hurt row marked as pending choice 2, and say it changes a decided part.

3. MUST-FIX. Missed source: CS-31 "What each part of the body does" (BLUEPRINT-01 lines 535 to 537; COMBAT-SYSTEM line 366). It says a leg wound means he cannot run and crawls, and an arm wound means no heavy blow until treated. It also says 6 on one limb breaks it and fists alone never do. The draft's leg rows (broken leg, leg gunshot) give only "a limp". Standard 2's "S17 branch with Frank's arm broken" cannot happen, because S17 is a fist fight (ONE-SHOT-PROMPT line 333). Fix: cite CS-31, carry "cannot run" in the leg rows, and break the arm with a seeded bat blow in the test.

4. MUST-FIX. Rule 3, where a person hides. 2.1.3 move 6 (BLUEPRINT-02 line 58) allows hiding only at a home of kin or household, else gone. 2.14.2 (line 1458) adds a lock-up and the soft edge. The draft adds the lock-up without naming the conflict. It then says every leave is gone until ties.json carries kinds, which its own lock-up step contradicts. Fix: state the conflict and resolve it or list it. Then make that line and Standard 7 agree.

5. MUST-FIX. Rule 2, remand, and shortfall 1. D06-remand.md now exists in the folder. D06 rule 10 (line 53) puts the remand wing at the old gaol behind the Exchange (its story choice 4). Rule 11 (line 54) gives weekday-afternoon visits, and its story choice 2 (line 122) leaves Saturday visits open, citing this draft's line 51. The draft decides both "county remand prison" and "a day but Sunday", but its own Standard tests "each weekday". Fix: update shortfall 1, defer the place and Saturdays to D06's choices 4 and 2, and align the Standard.

6. MUST-FIX. Rule 2, custody limits. D02-police-station.md rule 8 (line 50) already places the review lines and the superintendent's extension line before hour 24. It also shows a hold past 36 as the station going to the magistrates, and no stage 2 hold reaches that. CUSTODY-DURATIONS-1990 line 64 says the warrant must be shown. The draft has the custody sergeant say the extension, makes the warrant off screen, and leaves the reviews "for D02 to place or leave". Fix: cite D02 rule 8 and match it.

7. MUST-FIX. Standard 5 cannot be tested as written. A killing hold is 22 hours (2.6.4, police.json), so N11's killing case never reaches 24, 36 or 96. Fix: copy D02's Standard 6 (line 74). Lint every police.json custody row, with WI-P03's quarter cut applied, and add a seeded serious hold of 30 hours.

8. MUST-FIX. The part and Rules by id say R17 was "absorbed in law 5". FOUNDATION lines 46 and 411 cite R17 under law 5 as a candidate rule, and STAGES.csv row 720 still lists it as one. Fix: drop the claim. Use G17's absorption of the held condition (BLUEPRINT-12 line 251) as the precedent instead.

9. MUST-FIX. From S2's research credits all four hour figures to HORS 104. CUSTODY-DURATIONS-1990 lines 49 and 61 say "about 22" comes from HORS 185 (1993 to 94), a later study. Fix: give each figure its own source. The same file (line 66) says BLUEPRINT-11 line 1138 can close, and the draft should name that.

10. SHOULD. Rule 2 says remand in stage 2 comes only from refused bail. 2.6.4 (line 492) and LH-07 (line 704) also remand every killing charge. That path is LH-07, which STAGES.csv row 233 puts in stage 3, and the draft should say so.

11. SHOULD. Shortfall 6. schemas.json line 20711 says the game runs weeks 1 to 7, with week 1 starting on Monday 15 October 1990. Fix: mark the seven weeks as confirmed and cite that line.

12. SHOULD. The part, stories served. Rule 3, choice 4 and Standard 7 rest on S10, the witness's walk (ONE-SHOT-PROMPT line 216), but S10 is not listed. Fix: add S10. Standard 7's test also leaves out move 6's third condition, that he holds that the actor means to come again; add it.

13. SHOULD. Story calls decided without listing: a broken leg limps "to the end of the game" and some wounds leave a scar "for good". Both are lasting marks that could fall on a principal, and 1.3.11 already says a bat leaves a limp. Fix: list these as a story choice, or tie them to 1.3.11.

14. SHOULD. Standard 4 has a check but no scripted run (no "S:"). Fix: add one, such as the same stab treated once at casualty and once on Chapel Lane.

15. SHOULD. Reference game method uses KCD2's 6.8% figure without its caveat. FAILURE-AND-FRUSTRATION line 54 marks it THIN, with no reading drawn. Fix: say so.

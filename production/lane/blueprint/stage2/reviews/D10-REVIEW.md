# D10 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

I reviewed production/lane/blueprint/stage2/D10-R08-cause-said.md against its sources. Most citations check out: R08's text, RANKING lines 25 and 54, FOUNDATION A.1 to A.3, BLUEPRINT-11 lines 545, 1156, 1176 and 1177, 2.4.4 at lines 315 to 328, 6.1.3's follow-up at line 39, SM-04, N14, the stories S10 to S24, RULINGS line 113, decision 16, rulings_to_revisit_open, readiness gap 6 at line 122, and D07 and D08. It needs 10 MUST-FIXes and 6 SHOULDs.

1. MUST-FIX. "How it works" rule 1 and "What it changes in 2.4.4". Source: BLUEPRINT-02 lines 317 and 326, BLUEPRINT-11 line 545. Clause 1 drops "within one game day" as well as "in week one", so it sets no speed. Line 545's gap is exactly the missing speed, and S23 (line 326) asks for a game day. Either set the speed (SM-04 says one game day) or stop claiming line 545 is closed.

2. MUST-FIX. Rule 4. Source: FOUNDATION B.5 table 1 (line 333) and B.0. caused_by's one writer is "the deed writer", not "the rule that writes the consequence". The draft cites B.0's one-writer-per-field principle and then breaks it.

3. MUST-FIX. Rule 4, the "world" cause. Source: B.5 line 333 and TESTS.md D5.6 (line 136). caused_by holds "an earlier deed", and D5.6 accepts only a deed id or an input id as a cause. Name the change to the field's type, or make a world cause a deed, for example a weather or calendar deed.

4. MUST-FIX. Rule 7. Source: BLUEPRINT-02 line 1467 and BLUEPRINT-03 line 136. 2.14.2's "(3) Coming back" is about a gone man returning; the relevant clause is "(2) Dues while away". Mend M9 already has a lapse said to Frank at his next visit within a game day while he is held, not on his return. Align rule 7 and the fifth Standard line with M9.

5. MUST-FIX. Rule 2. Source: BLUEPRINT-02 line 299 (2.4.2's follow-up) and tune.json. Deeds of words done as a public scene cool in 3 days, and unnamed kinds cool as the nearest kind by harm, so under the draft's test a public humiliation counts as a deed of weight. Labels run from -2 to +2, so "carry 2" should say "plus or minus 2".

6. MUST-FIX. Missed source that contradicts the draft. Source: MEMORY-SYSTEMS.md line 88 (MEM-04) and PLAYERS-STORIES.md line 93 (STORY-05). Both are already whole-game return rules: a man Frank beat speaks of it first at their next meeting. That clashes with the second Standard line ("no first-line rule fires" below weight) and overlaps clause 1. D07 rule 6 is another first-line rule. Cite all three, set one order between them, and reword the Standard to "clause 1 does not fire".

7. MUST-FIX. Missed canon. Source: canon.md lines 180 to 182. The pillar line says talk is where consequences surface and the Ledger keeps track. That is canon's own backing for R08, and it outranks everything the draft cites.

8. MUST-FIX. Missed source. Source: NEW-KINDS-QUESTIONS.csv line 51 (K4-08, Sheila leaving). This is R08's third question, the content one. With K6-03 it lists "a departure, a raid, a lost post" as consequences, and none of these is in rule 4's list. HUNT line 124 (B2-A5-03, tagged C06) is also unread.

9. MUST-FIX. Unlisted story decision. Rule 1. Source: BLUEPRINT-02 2.4.3 (line 303), law 3. Rule 1 makes every holder open with the deed to Frank's face, whatever his temper. That overrides the avoid and refuse rungs, for example a frightened witness or the woman who reported him. List it as a story choice: who says it to his face, and who only shows it by posture.

10. MUST-FIX. Contradiction left unlisted. Rule 5. Source: NEW-STORIES.md line 301. In N14, a teller who does not hold the cause "says a guess and says it is a guess". Rule 5 has him say he does not know, as 6.1.3's follow-up does. N14 is also the draft's own test. List this as a story choice.

11. MUST-FIX. Untestable Standard. Third Standard line ("zero consequence deeds without caused_by"). Source: B.5's kind list. "Consequence" is not a deed kind, so a checker cannot pick these deeds out. Name a data list of consequence kinds or writing rules in the Data section.

12. SHOULD. Story choice 3 and rule 6. Source: BLUEPRINT-06 line 75. The 7 Dec adopted follow-up already settles that only the player strikes a line, which supersedes 6.1.3's "struck and rewritten". Cite it as settled rather than as an open choice.

13. SHOULD. Missed existing designs. Source: BLUEPRINT-02 line 860 (the demand rule's point 5) and FOUNDATION C.3 (line 471). Line 860 already designs S20's lost fares with Pauline saying why. C.3 already ties each failure's opening to R08. Cite both, and point to them rather than designing them again.

14. SHOULD. "Reference game method", KCD2. Source: MEMORY-SYSTEMS.md line 87. MEM-03's basis says only "KCD2 refused trade (K11)"; "with the refusal shown" is not in it. Also, the Disco Elysium summary (coverage-audit-disco-elysium/SUMMARY.md lines 20 to 22) mentions a ruling of his on information, that the memory behind a belief must surface. Trace it in RULINGS.md, or cite it as unconfirmed.

15. SHOULD. "Data". Source: tune.json lines 478 to 600. The cooling rows exist (cool.break_in_game_days and the rest, plus cool.default_other_kinds_game_days at 1.2). Name them instead of "not checked".

16. SHOULD. "Standard" and size. The last line, "Test: D08's standard", should name which D08 test it means. At 118 lines the file is just under the brief's 120 to 220.

House style is clean: no em dashes, no italics, no bold, British spelling, third person.

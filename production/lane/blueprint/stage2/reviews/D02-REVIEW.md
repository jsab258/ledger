# D02 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of production/lane/blueprint/stage2/D02-police-station.md (read only; nothing edited, no git state changed). Most cited lines check out: places.json coordinates and line numbers, police.json shift turns, Bellwood's hours in cast.json and routines.json, the CUSTODY-DURATIONS review times, the scene 14 staging, BLUEPRINT-04 4.1.4 and 4.3.7, and BLUEPRINT-11 line 640. The draft follows house style: no em dashes, italics or American spellings were found. The draft has 9 MUST-FIX and 8 SHOULD findings.

1. MUST-FIX. How it works, rules 2 and 3; Standard 2. The draft makes the custody side of the station a set Frank walks (charge area, cell, passage) and tests it with a walker bot. The sources say otherwise: N11 (NEW-STORIES.md line 246) plays only the interview; police.json custody (line 1811) caps play at 120 real seconds; 2.6.4 (BLUEPRINT-02 line 492) says the same; D01 rules 3 and 9 (lines 36, 57) keep the counter and the hours unplayed. Fix: show the custody rooms in cuts only, limit the walker bot to the public rooms, and add a standard for the 120 second cap.

2. MUST-FIX. Rule 10, offering money. 2.6.8 (BLUEPRINT-02 line 552) says a colleague may see a payment and keeps it. LH-08 (line 714) reaches a case officer only through a go-between. The draft's "never across the counter in sight of another officer" contradicts 2.6.8, and a direct offer contradicts LH-08. Fix: follow 2.6.8 for a constable's note, seen or not, and state that LH-08's case bribe is never made at the counter.

3. MUST-FIX. Rules by id, LH-06. The draft calls LH-06 "the long hold", but LH-06 (line 694) is what is enough to charge him. Its line 696 also gives the long heat a taped interview, which clashes with 2.6.11 line 628 (no tape recorder); D01 already notes this (line 12). Fix: name LH-06 correctly and carry the same conflict note.

4. MUST-FIX. Rule 4, the hatch. The draft says the story round fixed the hatch as open only while a held man waits for his property and bail sheet. STORY-ROUND-2026-12.md line 55 and spine S37 say only that Frank waits in the cell with the hatch open and hears Ron. When the hatch is open is a story question. Fix: list it as a story choice with a recommendation.

5. MUST-FIX. Rules 5 and 6; Standard 5. No routine holds the desk_officer or station_officer posts (police.json lines 63, 87, 110 have no person_ref). In routines.json, police_station appears only for Bellwood, Ellis, Wardell, Garton and the three constables, and Bellwood is off at weekends. Standard 5 would fail on the current data. Fix: add routines rows for the counter officers to Needs, and list who they are (named or unnamed; 2.6.4 line 501's "seat two deep", 2.14.2) as a story choice.

6. MUST-FIX. Rules 1 and 10, and The part (S10). STAGE2-MUST-HAPPEN-DRAFT.md line 31 says the station "is not walked to". places.json police_station (line 2711) allows only custody, an ambulance or a fare. The draft lets Frank walk in as the public, which LH-11 (line 739) and 2.6.9 (line 592) do need. Line 52 of the same draft also moves S10's statement off the counter. Fix: list "Frank may walk in at will" as a story choice citing these lines, and correct the S10 entry.

7. MUST-FIX. Story choice 3; For him. Decision 14 says "one cell ... nothing more" (BLUEPRINT-02 line 500; BLUEPRINT-12 line 502). Other cells and CID behind a shut door widen his ruling. Fix: move this to For him, or drop the other cells (a second held man goes to another station, said in words).

8. MUST-FIX. Rule 2. The solicitor's private consultation has no place in the set. N11 says he sees Frank alone (NEW-STORIES.md line 230 onward), and D01 rule 6 (line 39) puts it in the interview room with the door shut. Fix: name it in rule 2 and cover it in rule 4's sound rule.

9. MUST-FIX. Sources read, RULINGS.md line 94. Line 94 is the 25 Nov interview ruling. The map ruling ("the Hook plus the docks") is line 9, under 28 Oct at line 7. Fix: correct the line number.

10. SHOULD. Rule 7. Spine S38 (SPINE-CARDS.md lines 672 to 684) puts people at the station outside their routines: Ellis on Saturday at nine (her routine is Monday to Friday, 08:30 to 18:30), Hebblewhite up the steps at 08:45, and Wardell on the back step at night. Fix: state that a spine card's carriers override routine, and add Hebblewhite.

11. SHOULD. Rule 8; Standard 6. Under s.42(4) (CUSTODY-DURATIONS-1990.md line 38), the extension must be given before 24 hours, not when the hold reaches 24. Rule 8 also does not say whether a 6 hour window hold (2.6.4) gets a review line. Fix: reword the extension, and test a 6 hour hold and the extension in Standard 6.

12. SHOULD. Rule 2. The draft cites rooms.json "frame rules, line 26", but those frames are tied to a plot (rooms.json lines 26 to 29). Fix: call the plotless frame a new rule and name it under Needs.

13. SHOULD. Reference game method. aaa-studies/FAILURE-AND-FRUSTRATION.md lines 23 and 56 give only KCD1's prison achievement figure. Only REFERENCE-MECHANICS-2026-11-20.md line 248 says "not for LEDGER". Fix: cite each file for what it actually says.

14. SHOULD. From S2's research. The 542 figure is unverified at source (CUSTODY-DURATIONS-1990.md line 8). Fix: mark it unconfirmed.

15. SHOULD. Standards 3 and 7; rule 10. Standard 7 has no C: check; add one (no sound holding between the two men; a cell occupancy log). Standard 3's "every hand verb" ignores the strike and grab against a person at the counter that 2.6.4 line 501 allows. Fix: amend Standard 3. Separately, WI-P03 (line 508) and failure-after-arrest/SUMMARY.md (around line 74) give the custody record on request; add that as a counter act in rule 10.

16. SHOULD. Rule 6; Story choice 5. CAST.md line 479 already makes Bellwood the S37 custody sergeant, so that part of the choice is settled; cite it instead of recommending it. The same line says his first name is owed a change (CAST-CHANGES K1), and LH-08 already has a placeholder "Roy Stannard". Fix: note this.

17. SHOULD. Opening. "the advisor or he" uses "he" before he is named. Fix: name him once.

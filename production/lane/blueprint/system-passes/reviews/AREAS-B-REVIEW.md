# System passes, areas 8 to 11: fresh review of courting, justice, things (with fire) and the Ledger

Reviewer: a fresh helper, 30 November 2026, lane-2026-11 (commit 958ca6f8). I had not seen how these parts were written. I read each helper file (adopt/08-courting.md, 09-justice.md, 10-things.md, 11-ledger.md) to see which parts it changed, then judged the text as it now stands in BLUEPRINT-01, -02, -03, -06, -12 and FOUNDATION B.1. Every edit in the four files is in the chapters word for word.

What I checked against: canon.md and RULINGS.md on wip (git show origin/wip; the content rule, brands and law, the 25 Nov romance rulings of advisors 383 and 389, the 24 Nov long heat, the 25 Nov world rules with fire and the tunic, 30 Nov's off-map businesses); JAFAR-DECISIONS-28-29-NOV.md D1 to D18; CONTRADICTIONS.md (2d, X-1, X-6, X-8, X-10, X-11, CR-12, 4c); FOUNDATION A.1 and B.1; the reaction chain as written (2.5.1, 2.5.2, 2.6.3, 2.6.10, 2.6.11, RT-13) and adopt/01; the people pass's blocked way (2.1.3's line in BLUEPRINT-02); 2.6.5, 2.6.8, LH-05, CS-22, 2.17.4, 3.2.5, 3.2.7; BLUEPRINT-12's decisions table; the story lane's CAST.md (Alison, Danby, Ellis) and frame; the wave 1 review. For law I relied on the statute clauses the helpers quote and my own knowledge of the enacted texts, and ran one search for the 1986 Code D (identification). It returned only later Codes (2008, 2011, 2017, 2023), the 2002 and 2006 SIs and secondary pages, none of them the 1986 text, so I fetched nothing and every point below on Code D is marked unverified. I fetched no page.

## Verdicts

- Area 8, courting: FAIL. 2 must-fixes.
- Area 9, justice: FAIL. 5 must-fixes.
- Area 10, things with fire: FAIL. 6 must-fixes.
- Area 11, the Ledger: FAIL. 3 must-fixes.

All four areas are sound in shape. Every new line names one law, has a Rules: line, a stage from STAGES.csv and dated sources. I found no number on screen, no em-dash, no italics and no American spelling. There is no alcohol, gambling or child anywhere. Courting stays a date and never anything sexual. The 1990 statements of PACE (s.1, s.8, s.18, s.22, s.47, s.54, s.56), the Bail Act 1976 (s.3(6), s.6, s.7), the Magistrates' Courts Act 1980 s.1, the Theft Act 1968 (s.15, s.21, s.26), the Police Act 1964 s.52 and the Criminal Damage Act 1971 are right, with two exceptions (MJ-1, MJ-2). The bought Ellis has one wording across 2.6.5, 2.6.8, RT-13, CS-27 and LH-05, with one law 1 slip (MJ-4). Fire's model is in data (tune.json, map.json construction and party walls, districts' risk category, wind). The brigade comes only on a fire call reached by an errand, and the inquiry starts from the brigade's report row on the chain.

The failures are of five kinds. Three facts are written by more than one area and disagree: the arson figure, what happens to the Ledger at an arrest or a loss, and a blocked way. There are two law 1 holes and two misstatements of 1990 search law. One real organisation is named against canon's brand rule. One scheme each in justice (refuse the parade) and things (insured fires at several premises) is a lasting easy win, and one Ledger standard contradicts G03.

## Area 8, courting: must-fixes

MC-1. Two numbering schemes, one of them cited wrongly (BLUEPRINT-03 3.2.5, system pass line; 3.2.8, point 2).
- Text (3.2.5): "Danby is a friend only (decision 9)." and the sources "JAFAR-DECISIONS-28-29-NOV.md D7, D8, D9"
- Text (3.2.8 point 2): "no courting line is ever offered with a man (his decision 9; Danby answers as a friend)"
- Problem: In the same line, "decisions 7 and 8" means the 28 to 29 Nov list, where D9 is "His rackets at the close". "Decision 9" for Danby means row 9 of BLUEPRINT-12's decisions table (25 Nov, advisor 383). As written, the sources line cites a decision that says nothing about Danby. Danby being a friend only is also in D8 itself ("Danby is a friend only (courting is with women only)").
- Source: JAFAR-DECISIONS D8, D9; BLUEPRINT-12 decisions table row 9; RULINGS on wip, 25 Nov (advisor 383).
- Replacement (3.2.5): "Danby is a friend only (decision 8 of 28 to 29 Nov; his decision 9 of 25 Nov, advisor 383)." and in the sources "JAFAR-DECISIONS-28-29-NOV.md D7, D8; BLUEPRINT-12 decisions table row 9"
- Replacement (3.2.8 point 2): "no courting line is ever offered with a man (decision 8 of 28 to 29 Nov; his decision 9 of 25 Nov, advisor 383; Danby answers as a friend)"

MC-2. An outing with one failure has no result, and a present overrides the other terms (BLUEPRINT-03 3.2.8, points 5 and 7).
- Text (5): "An outing goes well when he keeps the appointment, nothing there frightens or shames her by her temper, and the talk holds a true claim of his (a confidence counts); it goes badly when two of these fail; a place her data dislikes counts as one failure."
- Text (7): "It fits when her data names its kind among her likes, and then makes the next outing go well or helps an amends"
- Problem: With exactly one failure the outing is neither good nor bad, so the Core has no result for the step to walking out ("after a third outing that went well"). That is not a pure function of the save (law 3, law 5). Point 7 then makes a fitting present turn the next outing "well" whatever happens there, even a missed appointment, which point 8 counts as a broken word. That contradicts point 3's "Nothing is bought: no present ... lifts a step by itself".
- Source: FOUNDATION A.1 laws 3 and 5; 3.2.8 points 3 and 8; BLIND-REVIEW C-5 (counters cut, nothing bought).
- Replacement (5): "An outing goes well when he keeps the appointment, nothing there frightens or shames her by her temper, and the talk holds a true claim of his (a confidence counts); with one of these failed it is a plain outing, counted neither well nor badly, and she says in her words what she minded; it goes badly when two or more fail. A place her data dislikes counts as one failure."
- Replacement (7): "It fits when her data names its kind among her likes, and then, given at the next outing, stands in for the true claim if the talk holds none (never for a kept appointment or a fright), or helps an amends"

## Area 8: should-fixes

- SC-1. "Any other woman he courts" is read as a woman outside canon's four. Taken word for word, D8 reads "Alison counts whether or not Frank courts her. Any other woman he courts ...", that is, other than Alison. A courted Sheila would then not count, but she counts under the helper's reading. The helper's reading follows D8's first sentence and is the better one. It changes a friend's fate, so it is story: put it on the advisor list with that recommendation and record it in DECISIONS, rather than settling it silently.
- SC-2. The sign "at once if it begins in Act III" cannot be "before Act III" as D8 says. It is the only reading possible, so say in the line that it is the reading of D8 for a courtship begun in Act III.
- SC-3. 3.2.7 (2) makes a second call inside one game day a remembered cooler door, and on the last day that fails 3.2.5's fourth term with no way back. The cooler door is ruled text (3.2.7), so this is no new break. Still, add that the cooler door's words say it plainly ("You were here this morning"), so a player sees the cost before the last day.
- SC-4. 3.2.8 point 9 reads "learning of a killing by Frank as fact (3.2.5)". Point 10 says every call after an ending meets the cooler door "until the mark that ended it is forgiven". Say that a killing held as fact and a second ending are never forgiven for courting, while a friend's terms stay readable (3.2.5).

## Area 9, justice: must-fixes

MJ-1. The street search and the yard (BLUEPRINT-02, 2.6.2's justice line, placed before 2.6.3).
- Text: "Inside a home or its yard the street power does not reach (s.1(1), (4)); a home is searched only by 2.6.10's warrant rule."
- Problem: The law is stated wrongly. PACE 1984 s.1(4) and (5) bar a search in a garden or yard of a dwelling only of a person (or vehicle) who lives there or is there with the occupier's permission. A stranger crouched in someone else's yard can be searched on reasonable grounds. As written, Frank escapes any search by stepping over a back-yard wall: a lasting easy win, and a misstatement of 1990 law.
- Source: PACE 1984 s.1(1), (4), (5) as enacted.
- Replacement: "Inside a dwelling the street power does not reach (s.1(1)); in a garden or yard of a dwelling it reaches only a man the constable has reasonable grounds to believe does not live there and is not there with the occupier's leave (s.1(4), (5)), so Frank in his own yard is not searched, and in a stranger's yard he is, on grounds; a home is searched only by 2.6.10's warrant rule."

MJ-2. After an arrest: a seriousness line where the law has an offence line, and a clash with things (BLUEPRINT-02, 2.6.10's justice line on tips and warrants; 2.6.9's things line).
- Text (justice): "After an arrest for a deed of 0.5 or more an inspector may authorise in writing a search of premises the arrested man occupies or controls (PACE s.18)."
- Text (things, 2.6.9): "after his arrest for an arrestable offence, PACE 1984 s.18 with an inspector's written authority"
- Problem: s.18 turns on an arrestable offence (PACE s.24: five years or more, or listed), not on seriousness. Theft and obtaining by deception are arrestable (ten years) but sit at 0.15 to 0.35 on the justice line's own scale. Common assault (0.5 on 2.5.2's scale) is not arrestable. The two areas give two different tests for the same search of the flat.
- Source: PACE 1984 s.18(1), s.24 as enacted; 2.5.2's justice line (theft bands).
- Replacement (justice): "After an arrest for an arrestable offence (PACE s.24: one carrying five years or more, or named in s.24(2); G19's deed table marks which deeds are, theft, deception, blackmail, wounding and arson among them, common assault and talk-only impersonation not; rows not read at source marked so), an inspector may authorise in writing a search of premises the arrested man occupies or controls, for evidence of that or a connected or similar offence (PACE s.18)."

MJ-3. Refusing the parade ends identification for good (BLUEPRINT-02, 2.6.3's justice line, placed before WI-P07).
- Text: "once a suspect is in custody she may be asked to a parade in the station, his refusal recorded."
- Problem: Nothing follows a refusal. A player who always refuses can never be picked by a witness who holds his face but not his name. That is a lasting easy win and a dead end for the case, against law 6. From my own knowledge (unverified: the 1986 text was not reached by me or by the helper), Code D gave alternatives where a parade was refused or impracticable: a group identification, a video film in the 1991 revision, and as a last resort a confrontation.
- Source: FOUNDATION A.1 law 6; the line's own "shape is the design's, unverified"; Code D 1986 (unread; alternatives from memory, unverified).
- Replacement: "once a suspect is in custody she may be asked to a parade in the station; if he refuses or none can be got up, she is asked to pick him from people passing a public place (a group identification), and failing that he is shown to her alone (a confrontation, read at half her face confidence); his refusal is recorded and the same pick rule reads each (the 1986 Code D's alternatives unread: shape the design's, unverified)."

MJ-4. Sheila tells a due she may not hold (BLUEPRINT-02, 2.6.8's justice line, placed before WI-P08).
- Text: "it shows on Open with its day and Sheila or Ellis says it the day before the first two times, then only when what Frank holds in the tin will not cover it"
- Problem: Sheila holds the bribe only if she was told of it or keeps it in a book she holds. Otherwise she speaks a fact she could not have come by (law 1). The cover test also differs from the Ledger's fold rule (6.2.3: "pocket and tin as last counted").
- Source: FOUNDATION A.1 law 1; BLUEPRINT-06 6.2.3's system pass line.
- Replacement: "it shows on Open with its day, and Ellis, or Sheila if she holds the arrangement (told, or paying it from the tin herself), says it the day before the first two times, then only when what Frank holds will not cover it (pocket and tin as last counted, 6.2.3's fold rule)"

MJ-5. The Ledger at an arrest in a third wording (BLUEPRINT-02, the justice line placed before 2.6.5, "what comes back").
- Text: "The Ledger is booked like any book (BLUEPRINT-06's object rule): an officer reads it only as far as Frank's shorthand allows, and what he reads is a lead in his pocketbook, never a find or an admission unless it names a deed in plain words; it is handed back on release."
- Problem: BLUEPRINT-06 6.2 (the Ledger pass, the owner of this rule) says it is seized only on grounds that it may be evidence, that the pages that bear are copied and that the copy is the station's record. G13 rule 3 (things) says it is listed and handed back. These are three rules for one object. "Unless it names a deed in plain words" can never happen, because 6.2 says a stranger reads "never deeds".
- Source: BLUEPRINT-06 6.2's system pass line; G13 rule 3; FOUNDATION B.0 (one writer per field).
- Replacement: "The Ledger is booked as BLUEPRINT-06 6.2 says (listed; kept only on grounds that it may be evidence, the bearing pages copied, the book handed back on release): what an officer reads in it is a lead, never a find or an admission, since a stranger reads only names, places, dates and appointments."

## Area 9: should-fixes

- SJ-1. 2.6.9 (4) reads "going with him is a late surrender, no new charge (first value)". Under Bail Act s.6(1) the offence is complete once he fails to surrender without reasonable cause, and a late surrender does not undo it. Write "no new charge laid: the station's choice, kept as a game rule (first value)", so it is not read as the law.
- SJ-2. 2.6.2's line quotes PACE s.1 "as enacted". By 1990, CJA 1988 s.140 had added bladed or pointed articles (CJA 1988 s.139) to what s.1 lets a constable search for (s.1(8A)). This is from my memory and unverified: read it at source and add "or a blade" if it holds.
- SJ-3. RT-13's line: "a warrant out for him" lifts Ellis to a manhunt. A warrant for a missed police date (a Bail Act s.6 offence, three months at most) would then bring a car on the street and his description read aloud. Limit that rung to a warrant for a deed of 0.7 or more. A bail warrant is served by the next officer who sees him (law 6, in proportion).
- SJ-4. 2.6.10's tips line: a tip with "no fit" is only noted. A tip naming a place and a present thing (a body in the lock-up, goods behind the chandler's) should get a constable's look at the place that day if it is public, or an ask at the door. Otherwise a true report of a found body goes nowhere.
- SJ-5. The s.8 warrant also needs one of the s.8(3) conditions (no one to grant entry, entry refused, or the purpose defeated without it). Say a warrant issues only when consent was refused or asking would warn him, or note the omission as a simplification.
- SJ-6. "His decision 15" (2.6.9 (5)) means row 15 of BLUEPRINT-12's table; "his decision 16" (elsewhere) means the 28 to 29 Nov list. Name the list each time (see MC-1).

## Area 10, things with fire: must-fixes

MT-1. Two arson figures (BLUEPRINT-12 G18, things line, rule 6).
- Text: "Setting a fire is a deed (B.5, kind fire) read on 2.5.2's scale at 0.6 for an empty building and 1.0 if anyone was inside (CS-22's grave reading), first values"
- Problem: 2.5.2's justice line, which owns the scale, reads "a car, shed or bin 0.3; a building with nobody inside 0.7; anyone inside at the setting 1.0". Justice's JR-14 and its s.8 warrant line (0.7 or more) depend on 0.7. Two writers give one deed two weights, and at 0.6 an empty-building arson could never get a PACE s.8 warrant. "If anyone was inside" and "anyone inside at the setting" also differ for a neighbour's house the fire spreads into.
- Source: BLUEPRINT-02 2.5.2's justice line; 2.6.10's justice line; FOUNDATION B.0.
- Replacement: "Setting a fire is a deed (B.5, kind fire) read on 2.5.2's arson rows (its justice line: a car, shed or bin 0.3; a building with nobody inside 0.7; anyone inside at the setting, in that building or one the fire then reaches, 1.0; a killing if one dies; CS-22's grave reading)"

MT-2. Real organisations named against canon (BLUEPRINT-12 G13, things line, rule 2).
- Text: "British Telecom for kiosks (own knowledge for 1990, unverified); the Royal Mail for a post box."
- Problem: canon, Brands and law: every brand is fictional, and the telephone operator (the kiosk's mark) and the postal cypher are still owed by the brand bible. Naming the real firms in game rules breaks the content rule.
- Source: canon.md on wip, Brands and law.
- Replacement: "the telephone operator for kiosks and the post office for a post box (their fictional names and marks owed by the brand bible, canon)."

MT-3. The fire officer reads things' history (BLUEPRINT-12 G18, things line, rule 7).
- Text: "linked to the same night's other traces at that plot (a forced door; things moved out of the plot in the hour before, from their history; books burnt there, G13 rule 3)" and the sign "things taken out first"
- Problem: The officer reads "only from the traces left at the scene" (justice's G18 line, law 1). A thing's history is the code's own knowledge. Cash, papers or a radio carried out leave nothing a burnt room can show. Milward's sign is read from what should be in the debris and is not.
- Source: FOUNDATION A.1 law 1; justice's G18 line ("only from the traces left at the scene"); Milward 1987 as the helper quotes it.
- Replacement: "linked to the same night's other traces at that plot (a forced door; the absence from the debris of things the plot's kit lists and that leave remains when burnt, such as furniture, a till, a safe or stock in bulk, never small things, paper or cash; books burnt there, G13 rule 3)" and the sign "things the kit lists missing from the debris"

MT-4. The Ledger after a loss or an arrest, contradicting its owner (BLUEPRINT-12 G13, things line, rule 3).
- Text: "The Ledger is a thing under this rule: lost, taken, thrown or burnt, Frank starts a new book at once holding the Open page and the people he can recall, the old day book and pencil lines gone; a finder reads only what his shorthand lets a stranger read (names, places, dates, not deeds); the police list it with his property at an arrest and hand it back (the Ledger pass owns L1.4 and L6.3)."
- Problem: The Ledger pass, applied after this one, wrote in 6.2 that the new book is written from everything Frank holds (FOUNDATION D and B.5: destroying a book never removes a memory), and that at an arrest it is kept only on grounds and copied. G13 still says the pencil lines are gone and the book is simply handed back. Two rules for one object.
- Source: BLUEPRINT-06 6.2's system pass line; FOUNDATION B.5, D.
- Replacement: "The Ledger is a thing under this rule, as BLUEPRINT-06 6.2 sets out (the Ledger pass owns it): lost, taken, thrown or burnt, Frank starts a new book at once from what he holds, only the old Day book's days and his notes of papers he no longer has gone; a finder reads names, places, dates and appointments, never deeds; at an arrest it is booked by 6.2's rule."

MT-5. A second blocked-way rule (BLUEPRINT-12 G14, things line, rule 3).
- Text: "anyone whose way Frank blocks asks him to move, asks again more firmly, then by temper pushes past (a shove, an act with slots Frank may answer), waits up to 30 s, or goes round, uses another door or comes back later, and holds it as rudeness (a step of regard, G07)."
- Problem: The people pass already wrote the blocked way in BLUEPRINT-02 (2.1.3's people line, the same paper chaos F29). It has a different order (nerve 0.6 or more pushes, else goes round, else waits 2 game minutes and turns back), a different wait and a different holding (a public scene, label L14). The wave 1 review (M2-5) is still amending that line so a person on an errand takes the next way. Two writers for one behaviour.
- Source: BLUEPRINT-02 2.1.3 people line; WAVE1-REVIEW M2-5; FOUNDATION B.0.
- Replacement: "3. A way blocked is the people pass's one rule (BLUEPRINT-02 2.1.3's system pass line, F29, with the wave 1 review's errand fix): this rule adds only that Sheila, blocked at the tin, comes back in an hour, and that things v2 T9.2 (a count she cannot reach that day reads as put off) is not adopted: his decision 5 overturns it (CHECK2-DRAFTS EV5.4): if Frank never comes she washes what she judges safe by the one wash rule (2.7.3, the economy pass), and his absence is never a count put off."

MT-6. Insured "accidents" at several premises (BLUEPRINT-12 G18, things line, rule 7).
- Text: "a second fire at the same premises within the year; the same person seen at more than one fire (a fact the brigade or police hold). Any one sign reads deliberate; an improbable place or fierce early burning alone reads doubtful; otherwise accidental"
- Problem: A kind (d) fire with no sign reads accidental. Read with 2.17.4 (a second claim goes to the police "unless the brigade read the fire accidental"; a third ends the cover on that premises), Frank can stage a chip-pan fire at each premises he insures, once a year each, and be paid every time with no inquiry. That is a lasting easy win wherever 4b lets a payment exceed the loss. Milward's series sign is about the premises, but the brigade holds its own reports by address and owner.
- Source: Milward 1987 (a series at the same premises; the same person at more than one fire); BLUEPRINT-02 2.17.4.
- Replacement: "a second fire at the same premises within the year; the same person seen at more than one fire (a fact the brigade or police hold). Any one sign reads deliberate; an improbable place, fierce early burning, or a second fire within the year at premises with the same owner or policyholder (the brigade's own reports, by address and owner), alone, reads doubtful; otherwise accidental"

## Area 10: should-fixes

- ST-1. Rule 4 (a): "or known to the crew to live there". Write "or whom a crewman holds to live there" (law 1 wording).
- ST-2. 2.6.9's things line reads "a warrant (J4 at its adoption)". J4 is now adopted: point it to 2.6.10's justice line. After MJ-2, the s.18 wording should read the same in both lines.
- ST-3. A first appliance 10 real seconds after the call is right by ratio but will read on screen as instant. Keep the ratio, and name it in the loops' playtest list, not only in the helper file.
- ST-4. Rule 1 (d): "a cigarette pushed into a chair" smoulders for 60 game minutes. Say that the setter's presence in the plot in that hour is an ordinary act with slots (watchers can hold it), so the accidental road is paid for in exposure as well as in kit.

## Area 11, the Ledger: must-fixes

ML-1. A standard that contradicts G03 (BLUEPRINT-06 6.2.8, Standard).
- Text: "A true and an invented claim with the same visible source, to the same hearer, have the same outcome"
- Problem: The hearer weighs every claim by fit with what he holds (G03, and 6.2.8's own How it works). A claim about the hearer's own secret is true or false to him: he knows a false one is false, so the outcomes must differ. As written, the test forces the code to treat a lie about a man's own deed as if it might be true. That breaks law 1, and a bluff about his own past would land as well as the truth.
- Source: G03; FOUNDATION A.1 law 1; 6.2.8 How it works ("by fit with what he holds").
- Replacement: "A true and an invented claim with the same visible source and the same fit to what the hearer holds (a secret of a third party he holds no better than Frank, or one he cannot check) have the same outcome; a claim he knows false by his own holdings is a lie caught (G03)"

ML-2. The copy as a record that could lift Ellis (BLUEPRINT-06 6.2, the object line).
- Text: "The copy is the station's record with the same shorthand limit; Ellis, holding him, may read a page and learn its names and dates (law 1)."
- Problem: "The station's record" puts the copy in the case's records field. RT-13's justice line counts "a find tied to him" as a rise to investigating, and 2.6.11 lets only signed statements and finds catch a lie (ruling of 25 Nov, advisor 384). Justice's own line says what is read in the book is "a lead, never a find". A notebook of names and dates would then lift a stage and catch lies by itself.
- Source: RULINGS on wip, 25 Nov (advisor 384); RT-13 justice line; 2.6.5 to WI-P03 justice line.
- Replacement: "The copy is kept with the custody record (R05) as leads, never a find or a signed record, with the same shorthand limit; Ellis, holding him, may read a page and learn its names and dates as leads (law 1)."

ML-3. Money figures not marked (BLUEPRINT-06 6.2.4 and 6.2.6, 6.2.7 examples).
- Text: "The tea room wants eleven thousand", "Tin: about two hundred and forty, Tuesday", "Sheila: ninety-five clean today", "Lee: twenty, Fridays"
- Problem: Every money figure must be marked "set by 4b" (HELPER-COMMON; the wave 1 review's M3-2 for the same fault). These are illustrations, but a price and a protection rate read as design figures.
- Source: HELPER-COMMON method.
- Replacement: add after the first such example in each of 6.2.4, 6.2.6 and 6.2.7: "(sums in the quoted lines are illustrations; every sum set by 4b)"

## Area 11: should-fixes

- SL-1. 6.2.8: "a man of low nerve may still yield". Name the test: 2.5.2's word-yield (nerve under 0.5 x (0.8 + 0.4 x menace)), so the four-case bot test has one answer.
- SL-2. 6.2 point 5: "No search box (1990 had none)" is a design reason, not a period claim. Write "no search box: tabs, the margin mark and Open's dates do the finding".

## Hostile schemes

Courting:
1. Court Ellis to blunt her case. Frank courts DS Ellis to walking out and confides two deeds. Answered with no special case: her case moves only on records (RT-13). His confidences are first-hand to her, and under the chain's officer statement rule (2.6.11, M1-3) she may sign what she herself heard, by her law dial and regard (2.5.2). Being seen with the detective can make "he talks to the law" stick (2b.6 rule 5). Ellis never counts at the close (D8). Fair: courting her is a real choice with real costs, and it leaves no lasting win. Pass.
2. Buy Alison. Frank showers Alison with presents from the pawnbroker's and calls on her daily. As written, one fitting present could turn any outing "well" (MC-2), so presents lift a step, against point 3. Daily calls meet the set gap's cooler door. Answered once MC-2 is applied.
3. Lie, then own it at once. Frank lies to Alison about the fire, then owns it before she hears it elsewhere. Answered: owning counts as an amends (B.3 rule 5). She cools and does not end it, and after two quiet weeks she is forgiven, so the friendship term holds. Owning has to come before she hears the lie from anyone else, so it cannot be timed for free. Pass.
(Also tried: court a rival's former partner who still loves him, then hurt him. Answered: her warm feeling sets her against Frank through people and talk, never by her own hand. Pass.)

Justice:
1. Never stand in a line. Frank, arrested on a stranger's description, refuses every parade. As written, nothing follows and the witness can never pick him: a lasting win (MJ-3). Answered once MJ-3 is applied.
2. The back-yard wall. Frank, carrying a blade, hops into a stranger's yard as a constable comes round the corner. As written, the street search "does not reach" a yard, so he is safe. That is wrong in law and an easy win (MJ-1). Answered once MJ-1 is applied.
3. Frame a rival by tip. Frank plants stolen cartons in Agar's lock-up and tips the police from the dock-gate box. Answered with no special case: the tip fits a reported theft and names a locked place, so a Theft Act s.26 warrant issues the next day and the find is tied to the lock-up's holder. The plant itself is an act with slots that watchers can hold. If nothing is there, the source is marked down, and Agar suspects whom his own holdings point to. Fair, and the plant carries its own risk. Pass.
(Also tried: the bought Ellis loses the one statement, then Frank frightens the witness off signing again. Answered: the frightening is a second deed that joins the case (WI-P07). Pass.)

Things and fire:
1. Arson for profit. Frank insures three shops and stages a chip-pan fire in each kitchen in turn, a year apart per premises. As written, each reads accidental, the insurer pays, and the claim never reaches the police (MT-6). Answered once MT-6 is applied: the second fire reads doubtful, opening a case of doubtful cause with who gains, and the adjuster delays.
2. Burn out a rival's base with paraffin. Answered: the room is involved in 3 game minutes, the officer's nose reads accelerant, the fire is deliberate and goes to the police at the arson rows, the ironmonger holds the buyer, and NF04's base moves within a week. One weight once MT-1 is applied. Pass.
3. Burn the fare book before the inspector. Answered: Sheila, if loyal, rebuilds the book graded one step harsher; without her the book is missing and falls, and the inspector asks where it is. Pass.
(Also tried: stand in Sheila's way at the tin. Two rules answer it differently (MT-5); one rule once MT-5 is applied.)

The Ledger:
1. A bluff about his own past. Frank tells a high-nerve shopkeeper "Darren told me what you did in '86", which is invented. As written, the standard forces the same outcome as the truth, though the man knows it never happened (ML-1). Answered once ML-1 is applied: a lie he knows, caught by G03.
2. Throw the book away before arrest. Answered: a new book is written from his holdings, the old Day book's days are lost, and whoever fishes the book out reads names and dates. The police gain only leads either way. Small cost, small gain, no lasting win. Pass.
3. A stash watched by the book. Ron moves a stash unseen. Answered: Holdings still reads "put there Monday" until Frank looks or is told (law 1). Pass.

## Must-fix count

Courting: 2. Justice: 5. Things with fire: 6. The Ledger: 3. Total 16.

Search used for this review (results only; none fetched): the PACE Code D 1986 search returned [CPS](https://www.cps.gov.uk/node/5750), [Revised PACE Code D](https://assets.publishing.service.gov.uk/media/65295156697260000dccf7f2/Revised_PACE_Code_D.pdf), [SI 2002/615](https://www.legislation.gov.uk/uksi/2002/615/made/data.html) and later Codes. None was the 1986 text, so every point above on Code D is marked unverified.

## Re-check, 30 Nov

Re-checked against the chapters as they stand after commit 61816b37: BLUEPRINT-02, -03, -06, -12 and FOUNDATION B.1, with adopt/14-areas-b-fixes.md's closing table read as a map only. I judged the chapter text, not the helper's account of it. No web use this round.

### The 16 must-fixes

Courting
- MC-1 (numbering): settled. 3.2.5 and 3.2.8 point 2 now cite "his decision 8 of 28 or 29 Nov; BLUEPRINT-12's decisions table row 9, advisor 383". The sources line reads "D7, D8". Other numbered decisions in the four areas name their list.
- MC-2 (an outing's result; presents): settled differently but acceptably. Point 5 now gives every outing one of three results read from the save (none failed: well; one failed: plain; two or more: badly). Point 7 rejects my suggestion that a present stand in for the true claim, and that is the better choice: a present now never changes an outing's reading and counts toward a draw only where her own list names such a gift. This follows point 3's "nothing is bought" and C-5 more closely than my replacement did.

Justice
- MJ-1 (the yard): settled. 2.6.2's line states s.1(1), (4) and (5) correctly, and SJ-2's blade (s.1(8A), CJA 1988) is added.
- MJ-2 (s.18): settled. Both 2.6.10's justice line and 2.6.9's things line use one wording: an arrestable offence (PACE s.24). G19's table marks the deeds, and theft, deception, blackmail, wounding, arson and criminal damage and taking a car are in, while common assault, impersonation in talk, the Bail Act offence and carrying a weapon or blade are out. That matches s.24 as enacted, as far as my knowledge goes.
- MJ-3 (refused parade): settled differently but acceptably. The order is a group identification, then a confrontation, with the refusal recorded. My half-confidence weight for the confrontation was dropped as a special weight, and the same pick rule reads all three. Refusing now gains him nothing, which is what the fix needed. The order is marked unverified.
- MJ-4 (Sheila's due): settled. It reads "Ellis, or Sheila if she holds the arrangement", with the cover test as 6.2.3's.
- MJ-5 (the Ledger at an arrest): settled. One wording sits in BLUEPRINT-06 6.2: kept only on grounds, the bearing pages copied, and the copy held with the custody record as leads only. The justice line (what comes back) and G13 rule 3 repeat it.

Things with fire
- MT-1 (arson figure): settled. G18 rule 6 reads 2.5.2's arson rows and writes no weight of its own. 2.5.2's row now covers a building the fire reaches.
- MT-2 (real organisations): settled. G13 rule 2 reads "the telephone company's" and "the post office's", with the names owed by the brand bible. The one remaining "Royal Mail" is in the letter rule's source citation (a research file's bulletin), not game content, which is acceptable.
- MT-3 (the officer and history): settled. Rule 7 reads "only from the traces there and what people there tell him ... never from a thing's history". Things missing from the debris now means things that leave remains, or that the occupier or a neighbour says were there. The justice line is aligned.
- MT-4 (the Ledger after a loss): settled. It points to 6.2's one wording.
- MT-5 (blocked way): settled. G14 rule 3 is now a pointer to 2.1.3's people line, with the wave 1 errand fix. Sheila's hour is struck as a special case.
- MT-6 (insured fires): settled differently but acceptably, and more widely than I asked. Rule 7 makes another fire within the year at premises of the same occupier or owner a doubtful sign. On top of that, the loss adjuster is now a learner on his own holdings: two fires a year apart that share a person, or a second claim by one policyholder, become his report to the police by the chain, "whatever the brigade read". 2.17.4 and 2.17's learner row follow it. One stale clause was left behind (NJ-1 below).

The Ledger
- ML-1 (6.2.8 and G03): settled. How it works now separates a claim about the hearer's own secret (true or false to him; false is a lie caught) from a third party's secret he cannot check. The Standard is limited to the same source and the same fit. SL-1's word-yield line is named.
- ML-2 (the copy): settled. It is leads only, never a find, a signed record or an admission, so it neither lifts Ellis's stage nor catches a lie.
- ML-3 (money examples): settled. 6.2.4 and 6.2.7 carry "sums ... illustrations, every sum set by 4b", and 6.2.6 now holds no sum.

### A new fault: one remaining must-fix

NJ-1. A stale clause contradicts the line it sits in (BLUEPRINT-12, the justice line on the fire inquiry, placed at the end of G18).
- Text: "a second claim on the same premises or holder within a year goes to the police unless read accidental (2.17's insurer row), joining that case."
- Problem: The same line's next sentence, and 2.17.4 and 2.17's learner row (the main session's edit), now say a second claim goes to the police "whatever the brigade read". As it stands, the line both exempts and does not exempt a fire read accidental, and that exemption is the hole MT-6 closed.
- Source: the same line ("he delays and makes it a report to the police ... whatever the brigade read"); BLUEPRINT-02 2.17.4 and 2.17's learner row as now written.
- Replacement: "a second claim on the same premises or by the same policyholder within a year goes to the police whatever the brigade read (2.17's insurer row, by the loss adjuster's report below), joining that case."

### New should-fixes (not blocking)

- 3.2.8 point 8 lists the causes of cooling but not "an outing gone badly", which point 5 now calls a cooling mark. Add it to point 8's list, and say whether a single fright at a plain outing cools her by itself (point 8 says it does) or only counts as the one failed term.
- 6.2.8: a true claim about the hearer's own secret is now named only as "true or false to him". Add "a true one is then weighed by how the speaker could know it, as below", so the hook (RT-07) clearly runs through the source test.

### Verdicts after re-check

- Area 8, courting: PASS. 0 must-fixes remain.
- Area 9, justice: FAIL. 1 must-fix remains (NJ-1, a one-clause edit).
- Area 10, things with fire: PASS. 0 must-fixes remain (MT-6 is settled in the things text; NJ-1 sits in justice's line).
- Area 11, the Ledger: PASS. 0 must-fixes remain.

1 must-fix remains in total. No other new fault was found. The new text has no em-dash, italics, American spelling, real brand in game content, number on screen or content-rule breach.

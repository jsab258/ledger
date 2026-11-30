# System passes, wave 1: fresh review of parts 1 to 3

Reviewer: a fresh helper, 30 November 2026, lane-2026-11. I had not seen how these parts were written. I checked the text as it now stands in BLUEPRINT-02, -03, -07 and -12, not the helper files' wording. All 37 edits are in the chapters word for word. One exception: the reaction chain's G12 line and the people pass's G12 line share one anchor, so the people line sits above the chain line. The content is unchanged.

What I checked against: canon.md and RULINGS.md on wip (read in full); JAFAR-DECISIONS-28-29-NOV.md (D1 to D18); CONTRADICTIONS.md (1b, X-10, CR-12, 4c, 5, 7); FOUNDATION.md A.1, A.3, B.5, B.6, B.7 and C.1 to C.3; the parts the new lines amend (2.5.1 to 2.5.4, 2.6.3, WI-P07, 2.6.10, 2.6.11, RT-13, 2.14.1, G12, G22, G25 to G29); the story lane's SPINE-CARDS (F1, S05), SIDE-CARDS (D03, D09, D23) and CAST; STAGES.csv and BUILD-PLAN.md section 2; and data/people/ron_kirby.json (the keepsQuiet field). For law, I ran one search on the 1990 caution. Its results (the Statewatch bulletin and secondary pages) agree with the quoted wording, which the chapter already marks as partly verified. I fetched no page. The statute clauses the chapter quotes (PACE s.24, s.25, s.47, s.58; CJPOA 1994 s.29 and s.34; SI 1995/721; CJA 1967 s.9) match what those sections say. I found no unsupported claim of law.

## Verdicts

- Part 1, the reaction chain: FAIL. 7 must-fixes.
- Part 2, people: FAIL. 5 must-fixes.
- Part 3, story routes: FAIL. 4 must-fixes.

All three parts are sound in shape. Every new line names a law and has a Rules: line and a stage. I found no number on screen and no content-rule breach (no alcohol, gambling or children; every name fictional; no em-dashes or italics; British spelling). The failures are four kinds of problem: a few law 1 holes, two contradictions between the parts, one contradiction with his rulings in each of parts 2 and 3, and one camera-dependent rule.

## Part 1: the reaction chain. Must-fixes

M1-1. A walk that changes when Frank looks (BLUEPRINT-02 2.5.1, system pass line, part (2)).
- Text: "in Frank's sight it lasts at least 30 real seconds (this part)."
- Problem: The length of a person's walk depends on whether Frank can see him. That breaks law 3 ("acts on them by the same rules whether Frank is watching or not") and B.6 ("never by the camera"). It also makes the people pass's own test fail: TESTS R6.3 (2.1.3, watched or not) needs the same week to end the same with Frank near or far, and it cannot while a walk stretches only in his sight. The 30-second floor comes from the ruled 2.5.1 text (ER-EYES-04). It can be kept without the camera.
- Source: FOUNDATION A.1 law 3, B.6; BLUEPRINT-02 2.1.3 (watched or not).
- Replacement: "every walking errand takes at least 15 game minutes (30 real seconds) from set_off to its end, seen or not, so ER-EYES-04's floor holds in Frank's sight and the walk is the same when he is away (law 3)."

M1-2. CR-12 misses Mickey's own people (BLUEPRINT-02 2.5.2, system pass line).
- Text: "when his actor_as_held is one of that firm's own (a person with a crew or household tie under the firm's head, B.2; Frank once he holds the firm)"
- Problem: The people pass's G08 builds Ron, Sheila, Pauline and the drivers as workmate rows, "since Mickey's people are not yet Frank's crew". Under this definition, Sheila seeing Ron strike a man is not seeing "one of the firm's own", so nothing bars her report. That breaks his ruling of 1 October. "Once he holds the firm" also reads as Frank's state, not as what the holder knows (law 1).
- Source: RULINGS on wip, 1 Oct; CONTRADICTIONS CR-12; BLUEPRINT-12 G08 system pass line, item 1; data/people (keepsQuiet: owner).
- Replacement: "when his actor_as_held is one of that firm's own (anyone whose people data names Mickey's firm as keeps-quiet-for owner, anyone with a crew row under the firm's head, and Frank once the holder holds him to be Mickey's heir)"

M1-3. Hearsay laundered into a signed record (BLUEPRINT-02 2.6.11, system pass line).
- Text: "signed statements (2.6.3's system pass line; an officer's own, written from his pocketbook, included)"
- Problem: The pocketbook holds leads that people told the officer (2.5.1 (3) and 2.6.10). If he writes his own statement from the whole pocketbook, those leads become a signed record that can catch Frank's lie. That breaks his ruling of 25 Nov (only signed statements and finds catch a lie) and 2.6.3's own rule that a statement "holds only what she holds first-hand". A bought or keen constable could turn rumour into evidence.
- Source: RULINGS on wip, 25 Nov (advisor 384); BLUEPRINT-02 2.6.3 system pass line.
- Replacement: "signed statements (2.6.3's system pass line; an officer's own, of what he himself saw, heard or found, written from his pocketbook, included; the pocketbook's leads stay leads)"

M1-4. An unbacked claim caught by talk (BLUEPRINT-02 2.6.11, system pass line).
- Text: "one nobody backs is caught at that ask and put to Frank if he is still held, otherwise it joins the case."
- Problem: A man asked at his door who says "he was not there" has given unsigned talk. The same line says unsigned talk "never catch[es] a lie", and so does the ruled 2.6.11 ("only a signed statement or a find catches a lie"). The sentence contradicts both.
- Source: RULINGS on wip, 25 Nov (advisor 384); BLUEPRINT-02 2.6.11 How it works and Standard.
- Replacement: "one nobody backs stays standing as his word; it is caught only if the person named signs a statement that contradicts it (2.6.3's line), which is then put to Frank if he is still held, otherwise it joins the case."

M1-5. Two shouts silence any witness (BLUEPRINT-02 2.5.1, system pass line, part (2)).
- Text: "it is stopped when someone holds him in talk (Oi! for about 2 s; any act of 2.5.2) ... A stopped report errand is weighed again once, at his next waking hour"
- Problem: A two-second "Oi!" with nothing said pushes a report to the next waking hour, which is often after the night and after the deed has cooled. "Weighed again once" also leaves a second stop with no reweighing, so shouting twice ends the report for nothing. That is a cheap special exploit, and it goes against the ruled 2.5.1, where "Oi!" only "stops a walker for about 2 s".
- Source: BLUEPRINT-02 2.5.1 How it works (ruled); law 3 (acts by his own temper).
- Replacement: "an Oi! with nothing more pauses the walk for about 2 s and the errand walks on; it is stopped only when the talk carries an act of 2.5.2 (a threat, a payment, a kindness, talk round), when he is held (G17) or struck. A stopped report errand is weighed again in the next talk step after he is free (can_act, 2.3.1), with what he then holds, as often as it is stopped: it revives or ends."

M1-6. Frank can never report or frame anyone (BLUEPRINT-02 2.5.1, system pass line, part (5)).
- Text: "(5) Nothing else writes a report row: no beat, scene, director or count of how many saw"
- Problem: Report rows come only from errands weighed on townspeople's holdings. Frank ringing 999, walking up to a constable or going to the counter (to report, to frame Danny, to give a false alibi report) writes no row and opens no case. That shuts off a 1990 can-you that his rulings ask for (25 Nov, advisors 376, 377: "can you" reached by general rules; the real-world agency pillar) and that law 8 gives him (his talk acts).
- Source: canon, pillar of real-world agency; RULINGS on wip, 25 Nov (376, 377); FOUNDATION law 8, B.5 (claimed deeds).
- Replacement: "(5) A report row is written only when a report errand ends or when anyone, Frank included, makes a report by an act (a word to a constable, a 999 call, the counter); Frank's report is the same row, its whom named his claim, weighed by G03 like any other (a false one a claimed deed). No beat, scene, director or count of how many saw writes one"

M1-7. The teller walks to where his tie really is (BLUEPRINT-02 2.5.1, system pass line, part (1)).
- Text: "to his strongest tie (B.2 strength, then person id) whose routine place that hour he can reach on foot within a game hour"
- Problem: The tie's real routine place is the code's own knowledge, which law 1 forbids. The teller should go where he holds the tie to be.
- Source: FOUNDATION A.1 law 1; B.5 ("usually found is derived from presence holdings").
- Replacement: "to his strongest tie (B.2 strength, then person id) whom he holds to be usually found, at that hour, at a place he can reach on foot within a game hour (B.5's presence holdings), else at the tie's home if he holds it; finding him not there, he holds that and the errand takes the next tie or lapses"

## Part 1: should-fixes

- S1-1. A stopped tell errand has no stated outcome. Say it resumes when he is free (can_act) and is never ended by being stopped. That keeps his ruling of 3 Oct (a threat never stops the street's talk) whole when a hold or a blow comes with the threat.
- S1-2. 2.1.3's "report late" is a second weighing in the routines step. 2.5.1 says every holding is "weighed once, in the talk step". Add to 2.5.1 (1): "and again by 2.1.3's report late, the one other weighing".
- S1-3. These lines name no sources: the system pass lines in 2.5.3, 2.5.5, RT2-10, WI-P07, RT-13, LH-03, LH-04 and G16. The shared brief asks every adopted rule to have its sources with dates.
- S1-4. Regression case RC-01 has June, who was only told, sign a statement. That contradicts 2.6.3's line (a statement holds only first-hand; RC-11 itself gives a told reporter a lead). Re-cut RC-01 so the shared-origin case is an officer's statement plus a witness's, or drop it.
- S1-5. 2.6.3's s.9 paraphrase drops "if it were tendered in evidence" and "or did not believe to be true". Either quote the clause in full or say it is shortened.
- S1-6. The ruled 2.5.1 text "50% longer with the assist" makes an assist change a rule (G24). It is older than this pass. Note it for the main session.

## Part 2: people. Must-fixes

M2-1. Residents with no lines of their own (BLUEPRINT-02 2.1.1, residents' pass; and 2.14.1).
- Text (2.1.1): "brain tier rules (2.14.1), shared lines only."
- Text (2.14.1): "every level 2 person (residents and the kept) and anyone promoted from the crowd, with shared lines and the claim check voicing only what they hold."
- Problem: His ruling gives the 200 to 300 residents "shared lines plus ~5 own each, after the first loops". "Shared lines only" contradicts it.
- Source: RULINGS on wip, 24 Nov (Story: "200-300 residents, shared lines plus ~5 own each, after the first loops").
- Replacement (2.1.1): "brain tier rules (2.14.1), shared lines plus about five of his own each, written after the first loops (his ruling of 24 Nov)."
- Replacement (2.14.1): "every level 2 person (residents and the kept) and anyone promoted from the crowd, with shared lines (residents about five of their own each, after the first loops) and the claim check voicing only what they hold."

M2-2. The police read crowd_seen (BLUEPRINT-02 RT2-10 people line; BLUEPRINT-12 G12 people line).
- Text (RT2-10): "crowd_seen is read by the street's reaction (2.5.3), a street on edge (2.5.4), G27's many holders make silencing any one worth less, and the reaction chain's door to door (LH-03, C.1)"
- Text (G12): "the number folded kept as crowd_seen that the street's reaction, G27 and the door to door read."
- Problem: The reaction chain's line in the same part, RT2-10, says crowd_seen is "never by the police or the case table (law 1)". So does its 2.6.10 to-ask list. The two parts contradict each other, and the people text breaks law 1: the station would learn how many watched without anyone telling it.
- Source: FOUNDATION A.1 law 1; BLUEPRINT-02 RT2-10 and 2.6.10 reaction chain lines.
- Replacement (RT2-10): "crowd_seen is read by the street's reaction (2.5.3), a street on edge (2.5.4) and G27's many holders make silencing any one worth less; never by the police or the case table (law 1; 2.6.10's to-ask list is built from what the station can know)"
- Replacement (G12): "the number folded kept as crowd_seen that the street's reaction and G27 read, never the police (law 1)."

M2-3. Grief written before the news arrives (BLUEPRINT-02 2.14.2, dead).
- Text: "every kin and household row writes its heavy cause (B.2)."
- Problem: Every kin and household row writes its heavy cause at the moment of death, whether or not the person has learned of it. A sister across the water grieves before anyone tells her, which breaks law 1 (and law 7's "no fact written into a holding its holder could not have come by").
- Source: FOUNDATION A.1 laws 1 and 7.
- Replacement: "each kin and household member writes the heavy cause on his row when he comes to hold the death (seen, told, read or found, law 1), never before."

M2-4. A stand-in and an heir who act on what they cannot know (BLUEPRINT-02 2.14.2, seats).
- Text: "While the holder is in any condition but free, the stand-in acts from the next routine row in the seat's hours" and "When the holder is gone or dead the heir takes the seat at the next routine day"
- Problem: The stand-in or heir acts on the holder's condition at once. Pauline taken to hospital in the night has her radio covered at the next row by someone nobody told. That is the code's own knowledge (law 1). The part's own standard says a stand-in holds only what was handed over.
- Source: FOUNDATION A.1 law 1; 2.14.2's own Standard; R17.
- Replacement: "While the holder is in any condition but free, the stand-in acts from the first routine row in the seat's hours after he holds the holder's absence (told by anyone, or his own did-not-come deed, R17)" and "When the holder is gone or dead the heir takes the seat at the first routine day after he holds it (told, read or found)"

M2-5. Blocking a doorway cancels a report (BLUEPRINT-02 2.1.3, blocked way).
- Text: "else he waits up to 2 game minutes (first value) and then turns back. ... the person takes up his routine at the next row whose place he can reach"
- Problem: A witness walking to the phone box or the station counter, blocked by Frank in the doorway, turns back to his routine and drops the errand. No threat or talk is needed. That contradicts the reaction chain's 2.5.1 line (a target that cannot be reached means "the next way by distance, R06's rule, else lapsed") and gives a special-case way to silence anyone.
- Source: BLUEPRINT-02 2.5.1 reaction chain line, part (2); RULINGS on wip, 3 Oct.
- Replacement: "else he waits up to 2 game minutes (first value) and then turns back: a person on an errand (2.5.1's system pass line) takes the next way to its target, and anyone else takes up his routine at the next row whose place he can reach"

## Part 2: should-fixes

- S2-1. The brain tiers are called "Core: the 13 principals" and "Supporting: the 56". His ruling's cast sizes are "core 4-6; 20-30 named supporting" (24 Nov). Rename the tiers (for example principal, named, rules) or say plainly that a tier is a brain setting, not his cast count.
- S2-2. TESTS R6.3 compares a week with Frank in the office against one with Frank walking. Walking, he is seen and makes company and sighting holdings, so the runs will differ. Say "walking where no one sees him and doing no act".
- S2-3. Seek a protector: "he holds a tie of 0.3 or more to a man of another firm". Write "to a man he holds to be of another firm" (law 1).
- S2-4. These lines name no sources: the G12, G17 and G23 people lines. Several lines repeat a long sources list that ends by citing the helper file itself. Trim it to the sources each rule rests on.
- S2-5. Residents get "keeps-quiet-for friend", a value the chapters never define. Say what it means for 2.5.2 (keeps quiet for anyone he holds a friend row to).
- S2-6. The witness budget orders by "then person id". Say where a level 3 watcher's id comes from (his place-and-hour seed) so replays agree.

## Part 3: story routes. Must-fixes

M3-1. The pure ghost misses a bar he ruled kept (BLUEPRINT-03 3.5.8 last route line; BLUEPRINT-07 7.1 system pass line).
- Text (3.5.8): "N06's ghost deed said to his face by minute 30 is F1 (Pauline's count on the air)."
- Text (7.1): "A player who declines F1 meets his first such deed later, and the ghost bot records it as a finding."
- Problem: F1's ghost way in the same part is absence ("leave it unsaid; Julie walks"), which gives no F1 deed and no count. A pure ghost therefore has no deed said to his face by minute 30. His decision 15 keeps "every bar of 7.1 ... a deed said to his face by minute 30", and the text turns a failed bar into a finding. The 3.5.8 line also contradicts its own F1 entry.
- Source: JAFAR-DECISIONS D15; CONTRADICTIONS 7 (settled wording, first hour); SPINE-CARDS F1 ("Fails into: ... unsaid, Pauline tells the telephone 'Set off walking, love', Julie walks, and Brenda has 'New owner, same minutes'").
- Replacement (3.5.8): "For a player who drives car two, the deed said to his face by minute 30 is F1 (Pauline's count on the air). A ghost who leaves F1 unsaid has made a choice others hold (Ron, Pauline and Brenda hold that the new owner let Ron drive), and Brenda says hers to his face at the office door, 'New owner, same minutes', which meets 7.1's bar; the story pass (queue item 6) confirms the line's place, and until it does the bar is open for that path, never passed by another style."
- Replacement (7.1): "for a quiet player the deed said to his face by minute 30 is F1: Pauline's count on the air if he drove, or, if he left it unsaid, Brenda's 'New owner, same minutes' said to him at the office door from her own holding of his choice (the story pass confirms its place). Every bar of 7.1 is kept on every path (his decision 15); a path that misses one is a fault, not a finding."

M3-2. Money figures not marked (BLUEPRINT-03 3.5.8).
- Text: "Darren's 22 pounds", "Lee's 15 pounds", "Talker: terms at the rank (5 pounds tonight, 5 each Friday)"
- Problem: Money figures must be marked "set by 4b". The debt sums are the story lane's (SPINE-CARDS S05), but the terms are a balance figure.
- Source: HELPER-COMMON method ("mark every money figure 'set by 4b'").
- Replacement: "Darren's debt (the lane's 22 pounds; set by 4b)", "Lee's debt (the lane's 15 pounds; set by 4b)", "Talker: terms at the rank (a part tonight and the rest by Fridays; sums set by 4b)"

M3-3. A third party who always pays (BLUEPRINT-03 3.5.8, Lee).
- Text: "Schemer: Frank Stathers told the debt is being collected; he pays it to keep his man (the lane's D23 brought forward)"
- Problem: As written, Stathers's payment is a scripted outcome, a special case. Tell Stathers about Darren's debt (not his man) and the text gives no rule for what he does. G25 (2b.7 (4)) wants a scheme that can fail, decided by the third party's own motive.
- Source: FOUNDATION C.3; BLUEPRINT-12 G25 depth audit line (3) and (4); G10.
- Replacement: "Schemer: Frank Stathers told the debt is being collected; he decides by his own rules (G10: his tie to Lee as the Widow's eyes, the sum against his greed) and, holding Lee his man, pays it to keep him (the lane's D23 brought forward); told of a debtor who is not his, he holds it and does nothing, and the step stays open (law 6)"

M3-4. A witness who may not have seen (BLUEPRINT-03 3.5.8, the envelope at the landing, failures).
- Text: "caught running, Ron at the wall says who saw."
- Problem: Ron at the wall at the top of the street sees the chase only if the sight map gives him it. The quay road, the yards' lane and the landing leg are not all in his view. Making him always the one who says breaks law 1 and law 7 (a fact written into a holding its holder could not have come by).
- Source: FOUNDATION A.1 laws 1 and 7, C.3 ("said by a person whose holding gives the cause").
- Replacement: "caught running, whoever the map gave sight of the run says who saw (Ron at the wall where he caught it; else the constable, calling at the office, names what his pocketbook holds)."

## Part 3: should-fixes

- S3-1. The lane's S05 debt run is Tuesday to Thursday and carries five debtors. Julie, Iveson and Wayne fall inside stage 1's span (to Wednesday night) once the debt book is in Frank's hands. The 3.5.2 line defers them, and 3.5.8 claims "every job and beat in stage 1's span". Either write one general debt card (found, settled, Ron collects, terms, a third party or a story) that every debtor takes, which is better than per-person cards, or say the three are not met before Thursday.
- S3-2. The runner and Sheila's message have no fallbacks or openings in the chapter, though 3.5.8's own Standard asks for them. The working file has them; carry them in.
- S3-3. The count: the talker's "hold back" and the schemer's "notes kept out of the tin" read as the same act. Say the talker tells Sheila to wash less, and the schemer keeps notes back without telling her.
- S3-4. The lit quay is the talker's way only because a challenge is met in words. Unchallenged, it is just walking. Say so.
- S3-5. The minding job's schemer ("so the rent man comes alone or civil") states an outcome. Say the agents and the rent man decide by their own rules.
- S3-6. The 7.17 line says the stage 1 schemer "runs on telling and weighing alone". The cover fare and the planted book entry are setups and records (R05), not tellings. Write "on telling, weighing and records that hold (G01, G03, R05)".
- S3-7. Lee's talker hook ("his double loyalty put to him quietly") should say "once Frank holds it (G05)". A fact Frank does not hold builds nothing (law 1).
- S3-8. F1's schemer (walk to the landing and ask Gordon to hold the rope): at 2 real minutes a game hour, 9.16 to 9.20 is 8 real seconds. Check with the story lane that the way can be reached on foot, or say how the boat's time is read.

## Hostile schemes

Part 1:
1. Shout twice. Frank shouts "Oi!" at a witness walking to the box, waits for the revival, then shouts again. As written, this delays the report to the next waking hour, and the second stop may end it for good. Not answered (M1-5). Answered once M1-5 is applied.
2. Frame by 999. Frank rings 999 from the dock-gate box and names Danny for his own window. As written, no report row is written, no case opens, and the officer's ear holds nothing the case reads. Not answered (M1-6). Answered by the general rule once M1-6 is applied, with the claim weighed by G03 and the call itself a deed a watcher at the box may hold.
3. Bent constable's statement. Frank buys a constable (2.6.8), who writes his own statement from the pocketbook's leads against a rival, so a rumour catches the rival's alibi. As written, this works and breaks ruling 384. Not answered (M1-3). Answered once M1-3 is applied.
(Also tried: kill the walker unseen. Answered by RC-16 and the general rules: her holding stays, she tells no one, and the body opens its own case.)

Part 2:
1. Stand in the phone box door. Frank blocks the box a witness is heading for. As written, she turns back to her routine and the report is gone. Not answered (M2-5). Answered once M2-5 is applied: she takes the next box or the counter.
2. Frighten her out of town. After a wounding, Frank threatens a witness of nerve 0.2 whom he knows is due at the counter at nine. Answered with no special case: Leave fires only if she holds that he means to come again. Gone, she keeps her holdings and can be written to. The station holds the missed appointment (R17), the officer calls once, and Frank carries a second deed, the threat. Pass.
3. Empty a seat. Frank puts Pauline in hospital overnight to get an ignorant stand-in on the radio. As written, the stand-in steps in at the next row though nobody told him (law 1 hole, M2-4). What the stand-in holds is answered correctly (only what was handed over). Partly answered; whole once M2-4 is applied.

Part 3:
1. Stathers for everyone. Frank tells Stathers that Darren's debt is being collected too. As written, there is no rule for what Stathers does (M3-3). Answered once M3-3 is applied: he holds it and does nothing, and the step stays open.
2. The pure ghost's first half hour. Frank leaves F1 unsaid and stays upstairs for the ask. As written, no deed is said to his face by minute 30, against decision 15 (M3-1). Not answered.
3. Cover fare every night. Frank books a hurry fare to the last boat on every ask night and hands over at the boat. Answered: a real fare must exist in fares.json; Haigh's suspicion test reads place and conduct; the same car beside the old firm's man on three nights writes company deeds (B.5, "thick" at three in two weeks) that anyone who can name both may hold. No special case. Pass.
(Also tried: steal Lee's cash and tell Sheila it was his payment. Answered: Sheila weighs the claim, Lee holds a theft with no actor and asks round (R09), and his next word to Sheila meets the book under G03. Pass.)

## Must-fix count

Part 1: 7. Part 2: 5. Part 3: 4. Total 16.

## Re-check, 30 Nov

What I re-read: the chapters as they now stand (BLUEPRINT-02, -03, -07, -12), after adopt/12 (the wave 1 fixes) and the area fixes adopt/13 and adopt/14. Every NEW text of adopt/12 is in its chapter word for word, once. Of the adopt/13 and adopt/14 edits, only two touch these parts. One is G13's blocked way, which now defers to 2.1.3's rule and the errand's next way, so the two parts agree. The other is the justice tips line in 2.6.10, which agrees with the new 2.5.1 (5). No other edit there changed text in the three parts. I ran the content and style screen again on the changed lines: no em-dashes, no italics, nothing banned.

### Verdicts

- Part 1, the reaction chain: PASS. All 7 must-fixes settled.
- Part 2, people: PASS. All 5 must-fixes settled.
- Part 3, story routes: FAIL. 3 of 4 settled; M3-1 settled differently, and its fix brings in one new must-fix (N3-1).

### The 16 must-fixes

| Item | Result | Note |
|---|---|---|
| M1-1 walk changes when Frank looks | settled differently, acceptable | The floor now holds for every walking report or tell, seen or not. The walk plus the making at the target fill it, so things are not slowed (law 2). |
| M1-2 CR-12 misses Mickey's people | settled | Keeps-quiet-for owner whatever the tie kind, plus crew rows, plus Frank once held to be the new owner (law 1). |
| M1-3 hearsay into a signed record | settled | Fixed in 2.6.11 and in G16's line, which said the same. |
| M1-4 unbacked claim caught by talk | settled | The denial is a lead; only a signed record catches the claim. |
| M1-5 two shouts | settled | An Oi! only pauses; a report is reweighed after every stop; a tell walks on (S1-1 too). |
| M1-6 Frank cannot report | settled | Anyone may report by an act; a false report is a claimed deed weighed by G03; agrees with the justice tips line. |
| M1-7 teller walks to the real tie | settled | Goes where he holds the tie to be usually found, else the tie's home. |
| M2-1 residents' own lines | settled | 2.1.1 and 2.14.1 both carry about five of their own after the first loops. |
| M2-2 police read crowd_seen | settled | RT2-10 and G12 now agree with the chain and law 1. |
| M2-3 grief before the news | settled | The heavy cause is written only once the death is held; until then the kin misses him by R17. |
| M2-4 stand-in and heir unknowing | settled | Each acts only once he holds the absence; until then the seat goes undone; the Standard says it. |
| M2-5 blocking cancels a report | settled | A person on an errand takes the next way by R06. |
| M3-1 pure ghost misses 7.1's bar | settled differently, but brings in N3-1 | My Brenda staging was rejected on the lane's own reading (her line is her street telling). That is fair: the lane outranks me, and a general rule is better. The general rule as written makes every holder name every deed to Frank's face. See N3-1. |
| M3-2 money not marked | settled | Every debt sum is marked as the lane's and set by 4b; the terms carry no figure. |
| M3-3 Stathers always pays | settled | He decides by G10; does nothing for a debtor not his; the same in 3.5.2 and G25. |
| M3-4 witness who may not have seen | settled | Whoever the sight map gave the run says it, else the constable by R08. |

### New must-fix

N3-1. Every holder must name every deed to Frank's face (BLUEPRINT-07 7.1, system pass line, and 3.5.8 by reference).
- Text: "the first time such a holder, free to act (can_act), is in calling range of Frank and has not yet said it to him, his next line names it, in his own line where written, else a shared line by his reading of Frank (2.12.4)."
- Problem: As a general rule this forces every holder of any deed of Frank's to name it to his face at the first meeting. That covers a frightened witness of a wounding, a man who holds it in confidence (a keep term), and a crew man of Mickey's. It overrides R02 ("every telling the teller's choice"), 2.4.1's keep terms and 2.5.2. In 2.5.2, the witness may want Frank not to know she saw; this rule hands Frank a free list of who saw what. It breaks law 3 (people act by their own temper) and turns law 1's telling rule into a compulsion. The bar only needs the rule to fire on the opening's paths, where Pauline and Sheila expected the act and have nothing to fear from saying it.
- Source: FOUNDATION A.1 laws 1 and 3; questions/angles/RULES-R01-R23.md R02; BLUEPRINT-02 2.4.1 (keep term), 2.5.2.
- Replacement: "the first time such a holder, free to act (can_act), is in calling range of Frank and has not yet said it to him, he names it in his next line only where his own telling rule allows (R02: his mouth and keep terms, his fear by 2.5.2's menace, his regard), in his own line where written, else a shared line by his reading of Frank (2.12.4); for F1 left unsaid, Pauline and Sheila, who expected the act and hold nothing to fear in saying it, pass that test on every seed, which the ghost bot checks; if a seed ever fails it, the owed line is written into S01's walk-round."

### Should-fixes from the fixes (none blocking)

- R1. The 15-minute floor now covers a report to a constable within 2 m, so regression case RC-08 (the case opened in the same tick) no longer holds as written. Re-cut it when TESTS takes it: the report ends when the floor has run, then the next police step opens the case.
- R2. 2.6.3 copies a statement "from the witness's own holding of the deed". Frank's false report (M1-6 fix) has no such holding. Add: "a reporter's claimed deed is copied as his claim, happened false (B.5)".
- R3. The general debt card's schemer reads "a third party the debtor's own ties give (... he holds a tie of 0.3 or more to)". Write "whom Frank holds to be tied to him" (law 1: Frank can use only a tie he knows of).
- R4. The minding job's schemer cites G10 (rivals and crew) for Dawn and the agents. Cite G23 and 2.14 (their routines and tempers) instead.
- Aside, outside these parts: the courting pass's line in BLUEPRINT-03 (line 217) says "no drink or betting anywhere". It is a statement of the rule in design text, not content, but the content gate's word list may flag it. Reword to "nothing the content rule forbids".

### Remaining must-fix count

Part 1: 0. Part 2: 0. Part 3: 1 (N3-1).

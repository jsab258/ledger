# Contradictions settled for the build plan

30 November 2026, judging helper for the build-plan job. Every cited place was read in full on lane-2026-11 (the blueprint, the helper files, the story lane) and on wip-ref (canon.md, RULINGS.md, DECISIONS.md).

Authority order used: canon.md; his rulings (RULINGS.md, then JAFAR-DECISIONS-28-29-NOV.md, which is newer and outranks the older lines it names); the story lane's files; the blueprint (chapters 01 to 12, data/, combat/); helper files. Within one rank the newer source wins.

## Correction (the build-plan job, 30 Nov, after the fresh review)

This helper read canon.md and RULINGS.md from a stale local copy, not the wip branch as it stands (30 Nov 04:24). On wip, canon and RULINGS already carry the rename to Frank Nowak, his 24 Nov rulings and advisors 383 to 395. What is truly missing on wip: his picks of 25 Nov 20:19 (hospital days never money, the fog line, speech later), the 22:21 pad ruling, his 27 Nov decisions and his rulings of 28 and 29 Nov. Every settlement below stands; only the finding that follows is narrowed to that list.

## A finding that bears on every item (narrowed by the correction above)

RULINGS.md and canon.md as they stand on wip-ref (last touched 24 Nov 13:10) hold none of the rulings of 24 and 25 November that the blueprint cites as "RULINGS on wip, his decisions page": not the rename to Frank, not Q12, Q19 or R14, not the evening picks of 25 Nov 20:19. DECISIONS.md on wip-ref has nothing after 25 Nov 14:45 about them either. The blueprint, the story lane's binding brief (story/paper/PAPER-BRIEF.md), the keeper log and the build-plan brief all quote them consistently, with advisor numbers and times. So I treat them as his rulings (answers stored on his page), but they are not yet written where CLAUDE.md says rulings live. The PC builder's first job from this file is to copy every one of them into RULINGS.md on wip, each from its stored answer on his page (RULINGS 4 Nov: an answer counts with his_answer or the advisor quoting his pick and time; a canon change needs his_answer itself). Only a ruling with no stored answer goes back to him.

---

## 1a. The hero's name

- Blueprint: "the lead renamed in every chapter, Tom Nowak to Frank Nowak, ladder the new owner, Nowak, Frank, Frankie (canon and RULINGS of 24 Nov, advisor 348; C-347)" (BLUEPRINT-CHANGELOG, run 5; BLUEPRINT-11 C-347).
- Story lane: "The lead is FRANK NOWAK ... Nobody ever says Tom or Tommy, in any line, anywhere" (story/paper/PAPER-BRIEF.md item 1); "Tom retired by the owner" (KEEPER-LOG, 24 Nov, the story on paper).
- canon.md on wip-ref, Premise and cast: "Player: Tom Nowak, 32 ..."; the ladder "the new owner, then Nowak, then Tom, then Tommy"; the names list "Tom Novak Tom Nowak, and the last rung Toma Tommy". RULINGS.md on wip-ref: Tom throughout (3 Oct, 4 Oct, 30 Oct, 8 Oct "Tom L1").
- ONE-SHOT-PROMPT.md (20 Nov): Tom, 154 times, no Frank.
- His own later words use Frank: JAFAR-DECISIONS 28-29 Nov items 5, 8, 12 to 15.

Settled by: his ruling of 24 Nov (his page, advisor 348), confirmed by his own use of Frank on 28 and 29 Nov, which is newer than the canon text. canon.md was simply never updated. The rename text itself is not in any file on wip-ref; its fullest statement is the keeper log's: "the lead is Frank Nowak (Tom retired by the owner; nobody says Tom or Tommy), and the name ladder is the new owner, Nowak, Frank, Frankie, Frankie being the town's word for the man who runs the Hook (Danny's needle is 'nephew')".

Settled wording (for canon's Premise and cast): "Player: Frank Nowak, 32, son of a Polish post-war settler and Mickey's sister ... What the town calls him reads out his standing: the new owner, then Nowak, then Frank, then Frankie. Nobody says Tom or Tommy (Jafar, 24 Nov 2026)." The 24 Sep names line gains: "Tom Nowak became Frank Nowak, and the last rung Frankie (Jafar, 24 Nov 2026)." Name entry stays out (his ruling of 24 Nov, BLUEPRINT-06).

Files to change:
- wip (PC builder): canon.md, Premise and cast (three places) and the names list; RULINGS.md gains a 24 Nov line for the rename; old RULINGS lines that say Tom (3 Oct tester, 4 Oct office, 30 Sep faces "Tom L1", 30 Oct boots, 1 Oct lines, 28 Sep reading) read Frank, keeping asset ids such as "Tom L1" as internal names. DECISIONS.md: one entry.
- lane-2026-11: ONE-SHOT-PROMPT.md is a 20 Nov historical prompt; mark it so at its top ("the lead is now Frank; read Tom as Frank") rather than rewrite it, since the stage prompts are written fresh. data/ledger-texts.json line 25 ("{name} is what Tom calls the person") reads Frank. Nothing else in the blueprint chapters needs changing.

Touches canon and a ruling: yes. To the PC builder for wip, written from his stored answer of 24 Nov; to him only if no stored answer exists.

## 1b. Two Franks (Frank Nowak and Frank Stathers)

- Blueprint data: "Frank Stathers (frame, proposed) is renamed Vic Stathers here so that the lead is the only Frank; the story lane should confirm or choose another" (data/cast.json note; people/stathers.json "Vic Stathers").
- Story lane: "R4. Frank Stathers, not Vic. Undo the rename" and "K5. Frank Nowak and Frank Stathers. Kept on purpose: 'There's one Frank on this gate, and he was here first.' Everyone else says Stathers" (story/paper/CAST-CHANGES.md); the line is spoken in scene 08, the gate at dawn.

Settled by: the story lane outranks the blueprint and its data, and it answered the data's own question deliberately. Name entry is out (his ruling of 24 Nov), so the line can never break on a renamed lead.

Settled wording: Frank Stathers stays, called Stathers by everyone; the data's Vic is undone as CAST-CHANGES R4 says.

Fallback, only if the story lane ever drops scene 08's line: Dave Stathers. Dave is a common name for a man born about 1944, fits a northern dock gate, and no Dave or David is in cast.json or people/ (checked: 119 people; Vic, Victor, Ken, Leonard, Leslie and Wes are all taken).

Files to change: lane-2026-11, data/tools (cast_src.py, build_cast.py), cast.json, people/stathers.json, lines/own-stathers.json, routines.json, DATA-BUILD-STATUS.md, as R4 lists. Touches canon or a ruling: no.

---

## 2a. The water's edge: 4.2.4 against CS-16

- 4.2.4 (BLUEPRINT-04, status ruled; Q19 answered 24 Nov): "cars cannot leave the quay (bollards and the edge stop them, and a car backs out) ... Tested by 30 minutes along every quay edge on foot and by car with no fall in."
- CS-16 (BLUEPRINT-01, status decided by the combat pass): "A car pushed off the quay with a body is a big loud deed: divers come, the registration is traced and the boot searched."

Settled by: 4.2.4 is ruled and rests on the never-stuck rule; CS-16 is a pass decision for him to overturn. Ruled beats decided. The things draft v2 already reached the same answer ("no car leaves the quay (4.2.4 stands, CS-16's line struck)").

Settled wording: strike CS-16's car sentence. Bodies go into the dock by being rolled in (3 s), which 4.2.4 already allows ("things can be thrown in").

Files: lane-2026-11, BLUEPRINT-01 CS-16 and combat/COMBAT-SYSTEM.md CS-16; paper chaos R01 then passes Q1 on replay. Canon or ruling: no.

## 2b. Bodies in the dock: 1.6.7 against 2.5.5

- 1.6.7 (BLUEPRINT-01, decided by the design proof): "a body is never wiped, and one sunk is never found."
- 2.5.5 (BLUEPRINT-02, decided by the combat pass 25 Nov; C-354): "A body sunk in the dock is no longer never found: it comes up in days to weeks unless weighted, and then perhaps never."

Settled by: conflict C-354 already chose 2.5.5 (newer, a general rule) but only 2.5.5 was edited. Same rank, newer wins.

Settled wording for 1.6.7's last clause: "a body is never wiped; one sunk in the dock comes up in days to weeks, a weighted one when the rope gives or when divers search where an inquiry points (2.5.5)". The weighted case takes the things draft v2's rule (rope gives in two to four weeks; chain stays down until divers search its berth, BF23), so a weighted body is never a clean delete; a missing man stays the town's question (2.5.5).

Files: lane-2026-11, BLUEPRINT-01 1.6.7 (and 2.5.5's "then perhaps never" to point at the same rule). Canon or ruling: no.

## 2c. The tin in the dock: 2.7.2 against 4.2.4

- 2.7.2 (BLUEPRINT-02, decided): "The tin can be lost only by being stolen in an office break-in or found in the office search."
- 4.2.4 (ruled): "Things can be thrown in (a weapon, goods, a bag); what goes in is gone and whoever saw it keeps it."

Settled by: 4.2.4 is ruled; the tin is a thing. The things draft v2 (T7) and paper chaos fix F31 agree.

Settled wording for 2.7.2: "The tin can be lost by any act that takes it from Frank: stolen in a break-in, found in a search, thrown away, burnt or given; the money in it goes with it, said in words."

Files: lane-2026-11, BLUEPRINT-02 2.7.2 (both How it works and Standard). Canon or ruling: no.

## 2d. The friendship read: 3.2.5 against RT2-04

- 3.2.5 (ruled): a friendship "built from short calls and the honesty in them ... holds when the friend has been called on at least three times with no cooler door at the last and has not learned of a killing".
- RT2-04 (pending): counts only the calls: "called on at least three times with no cooler door at the last".

Settled by: the advisor's decision 7 (28-29 Nov, under his rulings, he may overturn) and decision 8 (four friends by one rule). Already decided; recorded here.

Settled wording (both parts): "A friendship holds at the close when the friend has been called on at least three times, holds one true confidence from Frank, holds no lie of his unforgiven, has no cooler door at the last, and has not learned of a killing by Frank as fact. The four friends of canon (Ron, Sheila, Alison, Danby) count by this one rule. Alison counts whether or not he courts her; any other woman he courts, Ellis included, is not the ending's friend, shown in character before Act III. Danby is a friend only."

Also fix while there (found by the story engine pass, D9): RT2-04's "Otherwise Burn Both" contradicts ruled 3.1.4; a surviving business with no friend is the Kingdom's plainer turn.

Files: lane-2026-11, BLUEPRINT-03 3.2.5 and RT2-04 (C-346 closed). wip: decisions 7 and 8 into RULINGS.md (PC builder). Touches a ruled part: yes, already settled by the advisor; he may overturn.

## 2e. Decision 21's wrong pointer

- BLUEPRINT-12, his decisions table, row 21: "The other cab firm reacts to being undercut | yes, its owner and drivers as people | 2.9.1 | G20". 2.9.1 is the outfit's asks.
- The part it belongs to: 2.15.3, Other firms on the ranks (ruled: one small firm, "a business, never a fourth rival").

Settled by: plain error; the question behind it (B-23) names 2.15.3.

Settled wording: row 21's parts read "2.15.3, EC-04". 2.15.3 gains: "It is a business with a usual week; when Mickey's undercuts it or takes its trade by any cause, its owner reacts by his temper (his own price, a man sent to ask, a word round the town); it is never a crime faction." This also carries his standing decision 17 (every business sets its own prices).

Files: lane-2026-11, BLUEPRINT-12 row 21, BLUEPRINT-02 2.15.3. Canon or ruling: no.

---

## 3. The blind check's seams (BLIND-REVIEW-2026-11-28.md)

The design drafts are helper files; the blueprint parts they touch outrank them. The drafts' version 2 accepted most fixes; where a ruling of 28 Nov came later, the ruling wins.

### X-1 Two tins
- 2.7.2: the tin is at the office. Things T1 and property P8.2 add "the flat's floorboard tin"; 4.3.2's catalogue line names "a tin under the floorboards" in the flat.
- Settled by 2.7.2 (blueprint) over the drafts. Wording: "One tin, at the office. The flat has hiding places (G14), found as stashes are." 4.3.2's catalogue line reads "a loose floorboard" instead of "a tin under the floorboards".
- Files: lane, BLUEPRINT-04 4.3.2; drafts already agree (v2). No canon or ruling.

### X-2 What a front washes
- 2.7.3 and C-332: £60 a week a front. Property P5.3: launderette £180, caff £300. EC-04's data: launderette £420, caff £750 takings.
- Settled by the blueprint's economy (C-332) and his decision 3 ("every front bought raises what can be washed"). Wording: "One wash figure per front, held in EC-04's shop data (its wash column), quoted by every part; the wash limit is £10 a day, 40% of drivers' fares, 80% of Frank's own, plus each front's figure." RT-01's old cap (£10 plus 80% of all fares) is replaced.
- Files: lane, BLUEPRINT-02 2.7.3, RT-01, economy data. No canon or ruling (his decision 3 already into RULINGS via the builder).

### X-3 Money after the ending can reach nothing
- EC-12: the richest style holds about £1,200 at week 13; property prices a unit at about £10,400.
- The v2 drafts answered "no outright purchase". His decisions 1 and 2 (28 Nov) overturn that: money grows with the empire, outright purchase is allowed, a focused builder's first outright buy falls inside Act II.
- Settled by his decisions 1 and 2. Wording: "Every late buy is priced against the re-run money curve, unit named (takings or profit), and a focused builder agrees his first outright buy inside Act II." The money check (check-3/CHECK3-MONEY) shows this needs one figure moved (the going-business loan deposit to 15%) and the share-credit gap closed; that is the economy pass's work, not a contradiction.
- Files: lane, economy and property parts when adopted. Ruling: his decisions 1 and 2 go into RULINGS (PC builder).

### X-4 Customs
- Docks D6: no court for a Customs charge. Story: Ron's Customs charge before the magistrates every eight days (BLUEPRINT-03 Act III line; C-335).
- Settled by the story lane over the drafts and over 2.6.9. Wording: "A Customs charge follows the court rule: magistrates, remand eight days at a time. The VAT inspector's first fallback is the Custom House's senior officer, one person (docks D5, economy E13)."
- Files: lane, BLUEPRINT-02 2.6.9 (C-335 closed). No canon or ruling.

### X-5 The boot
- 1.6.9 (ruled): "The cab's boot also holds the envelope, a spare coat or a box." Docks D1.2 and things T1 wanted four cases.
- Already settled: the advisor's decision 6 keeps 1.6.9's one box. Wording unchanged; strike the drafts' conditionals ("unless Jafar answers otherwise").
- Files: none in the blueprint. Ruling: decision 6 into RULINGS (builder); he may overturn.

### X-6 Places that do not exist
- Decision 19 (his answer): no new places. Courting used the pictures (the Tivoli, off the map), the park, a coast drive and a draper; things used a boatyard.
- Settled by decision 19. Wording: "Outings and purchases only at places on the map: the caff, the tea room, the quay and basin walk, the chapel hall, the allotments; presents from the newsagent's, the second-hand shop or the pawn; chain and rope from the chandler's on the quay road."
- Files: drafts already agree (v2). No canon or ruling.

### X-7 Pad players and lies
- His ruling of 25 Nov 22:21 (A): every act the reader knows is reachable from suggested lines. Letters, selling a fact, planting a story and false rumours let only a typist invent a claim.
- Settled by that ruling. Wording: "A claim builder on the pad: one person and one deed from the Ledger's people and deed list, marked true or invented; it feeds letters, sold facts, planted stories and rumours alike."
- Files: lane, BLUEPRINT-06 (the Ledger) and 3.6 talk parts at adoption. The 22:21 ruling goes into RULINGS (builder).

### X-8 Traced notes
- Economy E1.3: money "traced while it is still on him". Things T8: notes "are not traced in the Hook".
- Settled by his standing decision 16 (depth follows play): serial tracing changes no player choice in a cash town. Wording: "Banknotes are never traced; a robber is found as a person, by witnesses."
- Files: drafts already agree (v2). No canon or ruling.

### X-9 Insurer timing
- Things T3.2: two to six weeks. Property P6.3: pays in four weeks or delays eight.
- Settled: one figure, P6.3's (it has the adjuster as a person). Files: drafts already agree. No canon or ruling.

### X-10 No new town-wide events (settled; recorded)
- Justice J9.3 sent the county squad after three disappearances. His ruling: no new town-wide events.
- Wording: "Disappearances raise Ellis's stage and bring CID visits to the dead men's ties, never the squad." The same reasoning keeps a killed Customs officer off the squad trigger (BF05, J-13).

### X-11 The Ledger as an object
- The Ledger escaped T7 (books are objects), J2 (evidence kept at arrest) and E1.3.
- Settled by law 2 (one life for every object) and G13. Wording: "The Ledger is an object: lost, taken, thrown or burnt like any book. Frank starts a new one at once, keeping the Open page and the people he can recall; a finder reads it only as far as his shorthand allows."
- Files: lane, BLUEPRINT-06 Ledger part at adoption. No canon or ruling.

### Settled ones the review names, recorded
- CR-1 (religion never a mechanic): Father Walsh may speak for peace in talk, unpriced; never a paid settler. Canon's content rule.
- CR-12 (Mickey's people never go to the police): his ruling of 1 Oct; they act privately (leave, refuse, confront, tell a rival).
- E-3 (the firm is never lost whole): RT2-18's "revoked for good" becomes "a fortnight longer and a fine, never for good". Files: lane, BLUEPRINT-02 RT2-18.
- C-4 (the friendship read): as 2d above, the advisor's decision 7.

---

## 4a. The display date: 2.1.6 against the lane's Saturday 10 November

- 2.1.6 (BLUEPRINT-02): "Bonfire Night (a display on the quay, adults only), taken as Monday 5 November."
- Story lane: "the Landing is on the Saturday of the town's display in week 4, with Remembrance Sunday after it" (SPINE-CARDS, calendar); G30 lists "the display Saturday".
- Measured by the story check: week 4 runs Monday 5 to Sunday 11 November 1990; its Saturday is 10 November.

Settled by: the story lane outranks the blueprint. 2.1.6 is marked "ruled", but the date is not in canon or RULINGS; it came from the parts-tree session's DESIGN-ADDENDUM A20 (DECISIONS 20 Nov), where "taken as" marks a choice.

Settled wording for 2.1.6: "Two dated days in week 4: the town's display on the quay (adults only) on Saturday 10 November, the Saturday after Bonfire Night, and Remembrance Sunday at the chapel on 11 November. The Christmas lights are one dated happening inside the seven weeks (his decision 23)."

Files: lane, BLUEPRINT-02 2.1.6, data/light-weather.json and timetables.json calendar entries if they carry 5 November. Not canon.

## 4b. Decision 29's dead road to "the inside ending"

- BLUEPRINT-12 row 29: "Joining a rival | no ending of its own; leads to the walk-out or the inside ending".
- His ruling of 25 Nov (advisors 374, 375; C-430): a guilty verdict always leaves a way back; nothing ends a playthrough halfway. 3.1.4 lists no inside ending.

Settled by: his ruling of 25 Nov. Decision 29 was answered "as recommended", and the recommendation's text named an ending his own ruling had removed; his choice (no ending of its own) stands, only the pointer is dead.

Settled wording for row 29: "no ending of its own; leads to the walk-out, if he chooses it, or to the ordinary close read from the save". After the walk-out the game ends with its full close and credits, then the title screen with the save kept (decision 10).

Files: lane, BLUEPRINT-12 row 29; key scenes "W" fix (2) is then done. Ruling: if decision 29 is copied into RULINGS, the builder uses this wording; no new question for him.

## 4c. The freeze after the ending: RT2-21

- RT2-21 (BLUEPRINT-07, decided by design pass 3, 21 Nov): "rivals stay on their rungs and climb no more; Ellis's stage holds; no new main beats."
- G27 (BLUEPRINT-12, 25 Nov): "Each route, resource and weapon costs more the more it is used, because the town learns." Paper chaos G04 and P14: after the ending the greedy round pays for ever and the town goes static. The story engine pass (D4) adopts fix F01.

Settled by: same rank, G27 is newer and a general rule; RT2-21 is a pass decision for him to overturn. No town-wide event is added (X-10 holds).

Settled wording for RT2-21: "After the ending the clock runs on. Rivals stay on their rungs and no new main beats fire, but the town keeps learning (G27): each rival keeps its weekly pressure, owners re-test the fold rule each fortnight (EC-04, 2.17, E8.2), and Ellis's case still moves on deeds told to her." The 14-day pass test stays.

Files: lane, BLUEPRINT-07 RT2-21. No canon or ruling.

---

## 5. Hospital: days and a bill, or days and never money

- 1.3.9 (BLUEPRINT-01): "in hospital, where he wakes to days and the bill his 12 Oct design names (its size open, R14)".
- CS-15 (combat/COMBAT-SYSTEM.md): "hospital costs days and the bill his 12 Oct design names ... the blueprint's 'never money' is listed in RULINGS-TO-REVISIT".
- 4.3.8 (BLUEPRINT-04): "Hospital costs days, never money, and plants a witness"; data/places.json and vehicles.json say the same.
- His pick of 25 Nov 20:19 (build-plan brief): "a hospital stay costs days, never money (resolves R14 of the rulings to revisit)". NHS care was free at the point of use in 1990.

Settled by: his pick of 25 Nov 20:19, newer than his 12 Oct design. C-352 (where his 12 Oct design beat the blueprint's line) is reversed.

Settled wording for 1.3.9 and CS-15: "in hospital, where he wakes to days lost, never money, and a witness is planted". The retired doctor's stitches (£20) stay; that is a choice he pays for.

Files: lane, BLUEPRINT-01 1.3.9 (How it works and Source), combat/COMBAT-SYSTEM.md CS-15, BLUEPRINT-11 C-352 (won: his pick of 25 Nov), BLUEPRINT.md R14 (answered), a changelog line. wip: the 20:19 pick into RULINGS (builder). Touches a ruling: yes, settled by his pick.

## 6. Fog

- combat/COMBAT-SYSTEM.md CS-12: "Fog halves sight beyond 10 m; rain halves noise reach."
- 1.4.2 (BLUEPRINT-01): drizzle or rain "as his 5 Oct weathers ... (no fog: R21)"; RULINGS 5 Oct: "a grey range (dry overcast, drizzle, rain)".
- His pick of 25 Nov 20:19: "the fog line in CS-12 is struck".

Settled by: his 5 Oct ruling and his 20:19 pick.

Settled wording for CS-12 (combat file): "Rain halves noise reach." (the fog clause removed). The blueprint chapter's CS-12 already has no fog line.

Files: lane, combat/COMBAT-SYSTEM.md CS-12; BLUEPRINT.md R21 (answered: three weathers); BLUEPRINT-11 line on 4.1.1 ("no fog weather ... keep unless he wants fog") marked answered; combat/CENSUS.md M358 notes "fog struck". Left as they are: the fog_density values in data/light-weather.json (render haze for depth, inside the three weather profiles dry_overcast, drizzle and rain; no fog weather exists) and BLUEPRINT-02's KCD2 recognition lead ("fog minus 0.5", a note, unused). wip: the pick into RULINGS (builder).

---

## 7. His rulings of 29 Nov (items 12 to 15) against older blueprint lines

His rulings replace: canon of 24 Nov "Ron goes inside unless Frank pays" as an every-path rule (item 12); his ruling of 24 Nov that the old man is shot through the arm on every path (item 14); the minute stamps of his ruling of 24 Nov, Q12 (item 15). Item 13 adds Ron's amends.

Settled wording to use in every line below:
- Night between (12): "Ron walks in at the night between only if the bond holds (Frank kept faith with him: the lessons, no betrayal). Otherwise, or if Ron is dead, the line falls on Frank himself. No stand-in."
- After it (13): "Ron goes quiet on every path after the night between; if Frank took the pen for him, Ron can name the buildings again in the last week once Frank makes it up to him."
- The Landing (14): "The first gun fires at the Landing on every path; who is hit follows what happens that night. The old man dies of his chest before Grace's, so the funeral and the tea stand."
- First hour (15): "The first hour follows the story lane's timing (Ron's ask on the first night, about real minute 28 to 31; the landing after ten; the debt book on Tuesday morning) and keeps every bar of 7.1: control within 1.5 min, a verb with the hands within 3, a choice and a deed within 20, no 60 s without a choice or control, something new every 3 min, 13 activities by minute 30, a deed said to his face by minute 30."

Lines to amend (all on lane-2026-11 unless said):

Ron inside unless Frank pays (item 12)
1. BLUEPRINT.md line 69 (the story): "the big loss is Ron going inside unless Frank pays to stop it (harder in phase 2)".
2. BLUEPRINT-03, 3.1 Act II "Story (24 Nov)", week 5: "Ron walks in to take the blame, and Frank can let him go inside, sign for it himself, or buy a way out".
3. BLUEPRINT-02, the struck-crew part (Ron, struck): "the story's loss (Ron taken unless Frank pays) still fires from outside the firm".
4. BLUEPRINT-11 C-348: "his story rulings of 24 Nov (... Ron inside unless Frank pays, the Landing gun on every path ...)"; add that item 12 and item 14 replace those two.
5. data/jobs/night_between.json: src "decision of 24 Nov: Ron goes inside unless Frank pays to stop it; RT2-05 (if Ron is gone, the most loyal man stands in)", and the "let it stand: at nine Ron signs" key, which must require the bond; with no bond or no Ron the line falls on Frank. Its generator data/tools/wave2/jobs_src.py line 286 carries the same src.
6. data/wave2/REVIEW-jobs.md item 1 quotes the old rule (a review record; note it, no rewrite).

Ron going quiet (item 13)
7. BLUEPRINT-03, 3.1 Act III "Story (24 Nov)": "Ron lives on every path but stops naming the buildings as they drive." Add the amends clause.

The old man shot through the arm (item 14)
8. BLUEPRINT-03, RT2-04 area "Story needs (frame, 24 Nov)": "'fired on every path' and the old man shot through the arm are missing". Replace with "who is hit follows the night; the old man dies of his chest before Grace's".
9. BLUEPRINT.md line 71: "the gun fired at the Landing in week 4 on every path" stays true; add "who is hit follows the night".
10. Outside the blueprint, for the story lane (it outranks the blueprint but not his ruling): SPINE-CARDS S24 and S46, and the KEEPER-LOG's carried note ("the old man shot through the arm, dying later, buried in S46"), which stays as history. The story check's own proposed rule (CHECK-STORY-ENGINE, part on the Landing, "the old man takes hold of the shooter's sleeve on every path ... shot through the arm") is overtaken.

First-hour minute stamps (item 15)
11. BLUEPRINT-07, 7.1 How it works: the whole stamp list ("Ron's first ask at 7:00, the carry at 9:00 and the landing at 11:30. Tuesday at 13:00 ... the count at 14:00 ... minute 56"), "no stretch over 3.5 min without control" (now 60 s without a choice or control), "the town visibly knows him by minute 30 (planned at minute 13)" (now a deed said to his face by minute 30), and "His first hour is restaged as designed (his ruling of 24 Nov, Q12; DESIGN section 15), so the minutes above are the design's". Its Standard and Source lines cite Q12.
12. BLUEPRINT-07 line 10 (chapter top): "Minute by minute: control at 0:20, first fare 2:30, a choice and a deed at 5:30".
13. BLUEPRINT-03, 3.1.1 "Story (24 Nov)": "His first hour is restaged as designed (DESIGN section 15; answered 24 Nov, Q12)."
14. BLUEPRINT-04, 4.2.1: "Answered 24 Nov (Q12): his first hour is restaged as designed (DESIGN section 15), this arrival included."
15. BLUEPRINT.md line 131: "Q12 his first hour restaged as designed (as recommended)."
16. BLUEPRINT-02, 2.9.1 Source: "ONE-SHOT-PROMPT 4 (7:00 to 11:30)".
17. ONE-SHOT-PROMPT.md section 4 (lane file, historical): its stamps; mark as replaced.

The changelog and keeper log keep the old lines as history and are not edited.

Touches a ruling: yes. Items 12 to 15 go into RULINGS.md on wip (PC builder) the day a session adopts them, replacing the 24 Nov lines they name (which, as noted at the top, must themselves first be written in). canon.md on wip: if the builder finds "Ron goes inside unless Frank pays" in canon on the PC's wip (it is not on wip-ref), it is amended by item 12.

---

## Count

28 blocks settled: 1a, 1b; 2a to 2e; X-1 to X-11 and the four recorded (CR-1, CR-12, E-3, C-4); 4a to 4c; 5; 6; 7.

For the PC builder on wip: the rename into canon and RULINGS (1a); the 24 and 25 Nov rulings and picks the blueprint cites but RULINGS lacks (Q12, Q19, R14 and the 20:19 picks, the 22:21 pad ruling); the advisor's decisions 6 to 8 and his decisions 1 to 3 and 12 to 17.

For the owner: none needs him. Two caveats: the canon rename must be written from his stored answer of 24 Nov (if the builder finds none, it is his one question: "The hero is Frank Nowak, not Tom? A, yes, as the whole design now reads (recommended); B, back to Tom"); and the advisor-settled points (X-5 the boot, C-4 the friendship read) stand unless he overturns them.

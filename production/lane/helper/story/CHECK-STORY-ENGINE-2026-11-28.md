# LEDGER: the story engine pass checked against the story lane's own files

Helper job 13, part 1. Written 29 November 2026 (Swiss time), on the zip ledger-blueprint-2026-11-28-night.

Self-graded. A fresh session will check this file. Everything here is a proposal; the story is Jafar's. Where the lane and the pass disagree, the lane's scenes are the story's and nothing written by the pass replaces them.

## 0. What was read, and how

Read in full: helper/story/STORY-ENGINE-PASS-2026-11-28.md, KEY-SCENES-2026-11-28.md, STORY-PLAYTHROUGHS-2026-11-28.md; story-lane/frame/STORY-FRAME-2026-11-26.md, SYSTEMS-THE-STORY-NEEDS.md, EMERGENT-MEASURE.md; story-lane/paper/SPINE-CARDS.md (all 69 cards and the checks); DECISIONS-28-NOV-EVENING.md.
Read by excerpt and search: the 23 lane scenes in paper/scenes/ (each scene's header, its "What the player can do" and its "Variants by path"; scene bodies where a finding needed them) and the five in paper/frank-written/scenes/ (compared with their paper twins); CAST-CHANGES.md (rules for who can die); SIDE-CARDS.md (titles and ties); canon.md (cast, content rule); BLUEPRINT-03 (3.1.1 to 3.1.5); BLUEPRINT-12 (G30, G31, his decisions 1 to 38); BLUEPRINT-02 (2.1.6 calendar, the dropped line); BLUEPRINT-11 (C-348, C-430, C-438); the justice research and the courting draft v2 (C5.4).

Ids used below: lane cards are S01 to S61, S30b and the deed cards F1 to F7 (SPINE-CARDS.md); lane scenes are L01 to L23 (paper/scenes/); the pass's scenes are P01 to P23 and W (KEY-SCENES).

### 0.1 Research (Jafar's research rules)

Questions written before searching:
1. On what weekday did 5 November 1990 fall, and which Saturday and Sunday make up the lane's week 4?
2. When was Remembrance Sunday in 1990?
3. Does the Hansard answer the pass cites say VAT control visits were made by appointment?
4. Under the Bail Act 1976 as enacted, on what grounds could magistrates refuse bail, and does the schedule say a surety overcomes them?

Findings:
- Q1, Q2, measured (Python datetime, run 29 Nov 2026): game week 1 is Monday 15 October to Sunday 21 October 1990; week 4 is Monday 5 November to Sunday 11 November. 5 November 1990 was a Monday. The Saturday of week 4 is 10 November; the second Sunday of November, Remembrance Sunday, was 11 November 1990. The search, Friday 16 November; the room at Grace's, Monday 26 November; the gate chained, Saturday 1 December: all fall on the weekdays the cards give.
- Q3: the written answer says the visits are made by appointment and make selective checks of records and accounts; about 350,000 were made in 1983 to 1984 (HC Deb 13 Feb 1985, https://api.parliament.uk/historic-hansard/written-answers/1985/feb/13/value-added-tax , read 29 Nov 2026 through the fetch tool's summary with short quotes; the full page text was not shown to this session, so the wording beyond those quotes is unverified here). The pass's use of it stands.
- Q4: Schedule 1, Part I, paragraph 2 lets the court refuse bail where there are substantial grounds to believe the defendant would fail to surrender, offend on bail, or "interfere with witnesses or otherwise obstruct the course of justice, whether in relation to himself or any other person"; the schedule does not mention sureties (Bail Act 1976 Sch 1 as enacted, https://www.legislation.gov.uk/ukpga/1976/63/schedule/1/enacted , read 29 Nov 2026 through the fetch tool's summary; unverified in full). Section 3 allows a surety as a condition of bail granted (the justice research, helper/DEPTH-RESEARCH-JUSTICE, row on s3). Nothing found says a surety answers a refusal on the obstruction ground, which is the ground the lane uses for Ron.

Could not be reached or confirmed: whether a 1990 town would hold its Bonfire Night display on the Saturday after the 5th rather than on the night (not searched; treated below as a design fact); how magistrates in 1990 weighed a surety against an obstruction ground (no primary source found).

## 1. The headline findings

1. The pass misread the deed cards. It took F1 to be the half-written line and inferred F1 to F7 from chapter 03. The lane's F1 is "Real ones", the two-minute fare on the first morning; the line is S04. All seven deeds are drives (F1 the fare, F2 Danny's van to the Widow's taxman, F3 the shell, F4 the top road, F5 astern with no lights, F6 the cork, F7 the family car), each a card on world states that can be declined with a town line. SE8, A10, PF1's deed-slot clause and section 3.4 rest on the misreading.
2. The Landing is not on Bonfire Night. The lane puts it on "the Saturday of the town's display" in week 4 (10 November), the night before Remembrance Sunday; G30 already lists "the display Saturday". The pass moves it to Bonfire Night and onto "the last late boat", which in the lane is week 5's withdrawn boat (S28). Separately, blueprint 2.1.6 dates the display "Monday 5 November": the blueprint and the lane disagree with each other, and the pass followed neither.
3. Mickey's funeral cannot be a week-1 calendar fact: Frank arrives "in the suit he brought for a funeral he missed" (frame, section 3). The only funeral tea in the lane is the old man's, at Grace's, in week 7.
4. On Ron the pass is right and the lane is stale. The lane says "Ron lives, and is never gone before the night between: a rival's harm to him stops at the hospital" (SPINE-CARDS, pacing rules). His decision 8 of 25 November is later: "Rivals may hurt or kill Ron or Sheila: yes, the story's fallbacks two deep, canon's frame kept on every other path". So the pass's bond chair two deep is needed, and every lane card that says "Fallback: none. Ron is never gone" (S37, S38, scene 14's header) needs a header. But the pass also makes a living Ron's walk-in depend on his loyalty and nerve, which decision 8's "canon's frame kept on every other path" forbids.
5. All three of the pass's questions for Jafar are already settled (section 9). Its recommended answer to Q3 contradicts 3.1.4's "No redemption path".
6. The pass splits one man into two: the old firm's man at the landing and "the old man with the torch" are the same person in the lane (L03: past sixty, a pencil torch), shot at the Landing and buried in week 7.
7. Several of the pass's rules are already in the lane in stricter form (the director's pacing in game days, the Act III mornings as jobs, the pact holding the ally's ladder, the kick reworded).

## 2. The nine engine rules

| Id | Pass's rule | Mark | Finding |
|---|---|---|---|
| SE1 | a beat is a card: states, chair, sign, three routes, two fallbacks, lapse fact | redundant, with one addition | The lane's card already holds Conditions (world state only), Carriers with Fallback, The sign before it and Fails into (SPINE-CARDS, "What a card is"). It lacks a routes field and a second fallback on many cards. Keep only those two fields as additions. |
| SE2 | causes only from the world; add Bonfire Night, Mickey's funeral and the appointment letter to G30 | conflicts | See 2.1. |
| SE3 | four slow routines: Ellis's list, rivals' wants, Customs, the docks' end | adds (Ellis's list only) | Rivals' wants are the frame's powers table; Customs already has a cause in the lane (Derek Hebblewhite met in week 4 "as a fare who asks for a receipt", frame cast item 5, then his letter, S47); the docks' end is systems row 32. Ellis has stages and moves "only on paper" but no routine of her own: the list is a real gap. |
| SE4 | the director picks by: one heavy a week, a card testing the town's reading, a carrier near Frank, variety | conflicts | See 2.2. |
| SE5 | roles are chairs, two named deep, then the generic holder | agrees in method | The lane's rule is per card: "Where a card needs a person, the person is in its carriers, not its conditions, and its fallback covers him absent, hostile or dead" (SPINE-CARDS, Reachability). Chairs generalise it. Four chairs conflict with the lane (section 4). |
| SE6 | fallbacks two deep, fail forward | agrees, adds where cards say none | The lane has the same rule (pacing rules: "its fallback covers him absent or hostile, and a second way in covers him dead"), but S12, S19, S25, S32, S37 and S38 say "Fallback: none". With decision 8 these need one. |
| SE7 | when a chair changes hands, the town says so within a game day | adds | The lane gives every beat a sign but says nothing about a role passing to a new person. |
| SE8 | one loud deed a week is a slot the player fills | conflicts | See 2.3. |
| SE9 | the engine reads deeds, never the input | agrees | Frame, section 3: "At every decision the player can pick one of two or three written lines in that voice, or speak his own." |

### 2.1 SE2: the calendar

- Pass: "this pass proposes adding three it does not yet name: Bonfire Night ..., Mickey's funeral in week 1, and an outside power's appointment letter".
- Lane: "the Landing is on the Saturday of the town's display in week 4, with Remembrance Sunday after it" (SPINE-CARDS, calendar); "Frank, in the suit he brought for a funeral he missed" (frame, section 3); the letter is Hebblewhite's act after his fare in week 4 (S47's sign).
- Blueprint: "Bonfire Night (a display on the quay, adults only), taken as Monday 5 November" (2.1.6); "the display Saturday" (G30).
- Proposed rule (law 7, law 5): G30's dated days are the display on the quay on Saturday 10 November (2.1.6's date moved to the Saturday that G30 and every lane beat already use; one date moved, no new event), Remembrance Sunday 11 November, the Christmas lights (his decision 23, one dated happening, which the pass also left off), rent each Friday, and the gate chained on Saturday 1 December. No funeral in week 1. The VAT letter is not a calendar entry: it is Hebblewhite's routine (a visit by appointment, section 0.1), set off by what he saw as a fare.

### 2.2 SE4: how the director picks

- Pass: "Among cards already ready it picks one, by these preferences in order: one heavy beat a game week; a card that tests the town's reading of Frank (G26); a card whose carrier is near Frank in time and place; variety of shape."
- Lane: "It takes the highest Priority first (5 plays as soon as it is true and the pacing allows; 1 waits for a gap), then the card whose sign has stood longest, then checks Weight against the pacing."
- Proposed rule: the lane's order, which every card is already scored for. Add the pass's "carrier nearest Frank in time and place" as the last tie-break only. The "tests the town's reading" preference is dropped: no card carries a field for it.

### 2.3 SE8, A10 and section 3.4: the deed cards

- Pass: "the slot is filled by the first deed of weight Frank does that week, authored or not, seen and retold"; 3.4: "week 1 Sheila (the line), week 2 Ron and Danny ..., week 3 the cold-store manager".
- Lane: "Seven of them are deed cards, F1 to F7, one a game week: a deed of Frank's own ..., decided by him, done at his own risk, seen by the town and retold. Each can be declined, and the town says so." Each F card names its Conditions (world states) and its "Fails into" line for a decline.
- Proposed rule (law 7): deed cards stay cards, woken by their own Conditions. A deed of weight the player does unprompted is counted by the measure (EMERGENT-MEASURE's K5 and T8), never by closing or reshaping a card. A deed card whose Conditions can no longer come true lapses into its own "Fails into" line (see 6.2). There is no weekly slot, so PF1's "the killing fills the week's deed slot" and the playthroughs' FX1 are dropped. Section 3.4's list is wrong throughout and should be struck.

## 3. The fifteen rewrites (A1 to A15)

| Id | Mark | Finding |
|---|---|---|
| A1 the tip | conflicts | 3.1 |
| A2 Ron walks in | conflicts with the frame on a living Ron; agrees with decision 8 and the lane's own systems row 33 on a dead one | 3.2 |
| A3 each rival tries a man | conflicts | 3.3 |
| A4 the Landing's gun | conflicts on date and boat; adds the cause when Frank is absent | 3.4 |
| A5 the Act II fail-safe | conflicts (partly redundant) | 3.5 |
| A6 the collision | agrees, one clause conflicts | The lane's S31 already reads the world (an evening with the day life, a crewman hurt or Danny in a pact), and its office fallback is the pass's fallback 1. The pass's fallback 2, "no collision", conflicts with S31's "Fails into: guaranteed; it comes to the office". Proposed: the collision needs one of S31's causes; with a cause it is guaranteed and comes to the office if no evening was spent; with none (no hurt man, no pact, no ready job) it does not play. |
| A7 the yard | conflicts | 3.6 |
| A8 the letter | agrees on the cause, conflicts on the order, adds fallbacks | The visit by appointment is period-true (0.1) and fits S47. Pass: "the items with the most weeks over the wash limit are asked first"; lane: "Takings, car by car. I'll start with the cash that never saw the book" (S48) and "Hebblewhite has kept week one for last all week" (S55). Proposed: the lane's order is the inspector's habit (a person's routine, so law 7 holds); each grade reads the books (RT-01). Keep the pass's two fallbacks for the inspector, which the lane lacks. |
| A9 Danny takes the book | adds | The lane: "one of the two men is always alive" (L19 header). Decision 30 makes Danny's named second two deep, and decision 8 lets rivals die, so both can be gone. Keep the pass's reach rule (what is reachable; a hold if nothing) as L19's fallback. In the lane the book is reachable because the inspector asked for week one that morning and Sheila turned for the tin (S56), so the reach rule rarely bites. |
| A10 deed cards | conflicts | 2.3 |
| A11 a weekly quota as a measure | redundant, with a note | The lane's director holds no quota and only measures. But the frame lists one gain of Danny's for each week (frame, Danny's entry: "(1) his car on Mickey's rank ... (7) if he turned, the day book"), each shown as a deed card's sign. Read those as signs of Danny's own ladder and state (law 7), never as a week's due. |
| A12 who comes to Grace's | conflicts | Pass: "a head comes to the room only if Frank holds something he wants or Garbutt sells the meeting". Lane: "It is the day the old man from the landing is buried, and the tea is in Grace's back room" (L17): the heads come to a funeral tea, a custom, which is a cause in the world. Proposed: the lane's cause; a head dead or gone is sat for by his second (L17's fallback); the pass's one-head case applies only where two heads are dead with no second. |
| A13 Ron's hearings | redundant | S50 already plays the eight-day remand only when Ron is inside. |
| A14 Sunday's question and the asks | agrees, one carrier conflicts | Asks: the lane's S02 fallback (the old firm's man at the door) is the pass's. Sunday: lane S10's fallback is "Ron asks it on the rank in fewer words"; the pass puts Pauline first. Proposed: the lane's carrier first, Pauline second. |
| A15 no push found | agrees | |

### 3.1 A1: the tip that reaches Ellis

- Pass: "failing a tip, her list reaches Mickey's records by its own order, which the director places no later than week five". Also: "The line Frank finished on the first morning (F1)": the line is S04, not F1.
- Lane: "the turn comes by the end of game week 5, and its tip is always a leak the player watched (if he has watched none, one is played in front of him first)" (SPINE-CARDS, fail-safes); the sources are listed in S35 (Danny in the box, a crewman at the caff window with a constable, Iveson at her car, Wardell, the old hand lifted with the carbon).
- Both guarantee the turn. The lane guarantees the player sees the leak; the pass guarantees a cause. "One is played in front of him" has no holder and so pushes the world.
- Proposed rule (law 7 first, then law 1): the tip comes from the first person on S35's list who holds a deed of Frank's or the carbon and has a reason to tell (the pass's (i)). Failing all of them, Ellis's own inquiry reaches the booking records by her list (SE3), and that is the leak shown: her constable asks Pauline at the counter for the week-one sheets, or Ellis rides in Terry's cab (D07, "A ride for the sergeant"), while Frank is there or is told within the game hour. A leak is played only when it has a holder.

### 3.2 A2: Ron walks in

- Pass: "Its occupant does if his loyalty is high, his nerve holds and he knows enough to make the confession stick."
- Lane: "Ron walks in to take the blame ... Ron lives on every path" (frame, the story on one page); "the day the office is searched he puts on the coat he wore to Mickey's funeral, walks into the station, asks for DS Ellis by name and offers a statement" (frame, Ron's one deed).
- His decision 8: "the story's fallbacks two deep, canon's frame kept on every other path." The lane's own systems file already names the second occupant: "the bond's place (the most loyal man takes the fall if Ron is gone)" (systems row 33).
- Proposed rule: a living, free Ron walks in on every path. That is read from his code ("you do not grass, you do not leave a man on the quay, you turn up"), which is a standing want and not a check. Hurt, he walks in strapped (a light hurt does not absent him, PF2). Already remanded, he is already inside. What he covers is what Frank told him in lesson five, or the line as read through the wall, so "knows enough" is answered by L12 and L14 and needs no test. Ron dead: the next occupant, the most loyal man with two game weeks served, steps in only by the pass's test (loyalty high, nerve holds), because canon's frame is about Ron alone. With nobody, the line falls on Frank (the pass's fallback 2).

### 3.3 A3: each rival tries a man

- Pass: "a rival tries a man when his ladder reaches pressure ... and the man's loyalty is below the middle or his grudge is high (WI-P06's poach terms)".
- Lane: "three goes at three men, one a post each ... A post stands while its man is loyal and has the nerve" (S27); the goes are a snatch into a van (S28), a door man locked in a chill room (S29) and Ron called out at the pen (S30).
- The pass makes a go a poach. In the lane a go is pressure on a post, and loyalty decides whether the man holds, not whether the go comes.
- Proposed rule: a go comes from a rival at pressure or above (the pass's cause; Garbutt's read names only those rivals). It lands at the post nearest that rival's want (the Widow at the gate, Agar at the cold store, Danny at the landing), by that rival's style; the man's loyalty and nerve decide whether he holds (crew draft R9). Poaching (WI-P06) stays a separate thing. The lane's "a firm with fewer posts still gets three goes: at a driver, a front, the night desk" is the pass's fallback 1.

### 3.4 A4: the gun at the Landing

- Pass: "The Widow runs a load off the last late boat on Bonfire Night (a dated public fact ...)".
- Lane: "the Landing is on the Saturday of the town's display in week 4"; Garbutt's aim: "Her load comes in on Saturday's last boat" (S22); the last late boat is week 5's: "the last late boat due before it is withdrawn" (S28). "If nobody of Frank's is under the overhang at first light, Danny's lads are" (S24).
- The pass's added value is the cause on the path where Frank never comes, which the lane does not write.
- Proposed rule: the Widow's weekly load comes on the last boat of the display Saturday; Danny's lads want the landing (the lane's own line) and are there whether Frank is or not. Who fires reads the night: the Widow's van driver at whoever contests the load, Danny's lad where the Widow is Frank's ally (S24). The old man takes hold of the shooter's sleeve on every path. The pass's talker variant ("the shot is fired in the air") is dropped: it contradicts S24, where the old man "is shot through the arm".

### 3.5 A5: how Act II ends

- Pass: the highest rival's climb gains a cause (the docks ending) and Act II "still ends at a sit-down (RT-04)".
- Lane: "the room at Grace's is on the Monday Garbutt names, the Monday of game week 7" (fail-safes); S40's aim; the old man's funeral tea. Garbutt wants "everybody still at the table" and fears "a winner" (frame, powers table): his naming the day is itself a cause.
- Proposed rule: Act II ends at Garbutt's Monday tea, which is RT-04's sit-down. The rivals' climb, with the pass's cause, decides each head's state and terms at the tea, not its date. Garbutt gone: Hal Metcalfe passes the day (S22, S40 fallbacks; the pass's chairs table says the broker has no second, which conflicts). Both gone: the funeral itself gathers the heads, and they deal direct.

### 3.6 A7: the yard

- Pass: "It becomes ready when someone holds a grudge against Frank high enough to come for him ... and knows where Frank will be".
- Lane: "the Hook has decided Mickey's will not see Friday" (S44); "Men he made, cast from everybody he paid short, beat, shamed or let down, come in by a gate somebody had a key to, all on one night, to be settled with before the firm goes under: a run on the tin" (frame, Act IIb). The cause is the firm's state after the night between: drivers paid in cash daily (S39), Fewson paying a tenner a car (S44).
- Proposed rule: the lane's cause wakes it; the pass's grudge reading decides who is in the yard (the returning pool, systems row 24). Added fallback: a firm with no drivers (decision 34) meets Fewson's men coming for the cars themselves.

## 4. The chairs

| Chair | Mark | Finding |
|---|---|---|
| The opponent | agrees, lane adds | Fewson as Danny's second is the lane's. The lane has a rule the pass lacks: if Danny was given the top line and never turned, Fewson takes the key and is the man on the quay (S56, L19). |
| The bond | see A2 | Ron, then the most loyal man with two weeks served (systems row 33), then Frank. |
| The book | conflicts | Pass: Sheila, Pauline at half the wash, a hired clerk; and in 3.3, with Sheila gone, "the lock is forced, G14". Lane: "if Sheila has left, the key is in her desk, labelled" (S18); at the search and the counter "the book lies on the counter with the pen on it" (S36, L13, L20). Proposed: for the wash, Pauline (WI-P02, which the lane does not contradict); for the spine's book moments, the lane's object fallback; the key labelled in her desk. |
| The law | agrees, lane adds | Hebden carries the case (LH-13). The lane's S53 has Wardell carry Ellis's trade when she is absent or dead; keep both, each for its own job. |
| The broker | conflicts | Pass: "none (RT2-05: no reads or truce)". Lane: Hal Metcalfe passes Garbutt's aims (S22, S40). Proposed: Metcalfe carries the date and the aim; RT2-05's "no reads or truce" holds for Garbutt's own powers. |
| Each rival head | agrees | The lane names the seconds: Ombler, Stathers, Fewson (L17). |
| The inspector | adds | The lane has no fallback for Hebblewhite. |
| The successor | agrees | S49 (Julie Kettlewell if she has the night desk; else the most loyal man). |
| The family | adds | June, Father Walsh, the solicitor. The lane's other "family chair", the old man's next of kin read as Mickey's at Grace's (F4, S46), is a different seat and stands. |
| The press, the ear, the day witness | adds | Not carded in the lane. |
| The friend | agrees | Each friend in their own right. |
| The old firm | conflicts | Pass: "the landing men" then "the old man with the torch". Lane: the old firm's man by the ticket window is the old man with the pencil torch (L03), shot at the Landing (S24), buried on Garbutt's Monday, with his funeral tea in Grace's back room (S46). Proposed: one person. After his death the landing belongs to whoever carried his torch out of Grace's room (S46). |

## 5. The five fates and the per-person table

| Id | Mark | Finding |
|---|---|---|
| PF1 killed | agrees, one clause conflicts | Drop "the killing fills the week's deed slot" (2.3). |
| PF2 hurt | agrees | The lane's "he has walked in with his arm strapped" (S37) is a light hurt by PF2's own rule, not a special case. |
| PF3 jailed | agrees | Scene L18 plays the remand visits. |
| PF4 bought | agrees | The lane has a bought Ellis written through L13, L14 and L20. |
| PF5 turned or gone | agrees, with a definition | "Mickey's people never turn to the police" must mean those on Mickey's board when Frank lands (Ron, Sheila, Pauline, Kevin, Terry). Danny drove for Mickey for nine years and in the lane does go to the police (S35, booking car two to the station; S57, walking the book towards Ellis). |
| 3.3 table | mostly agrees; two errors | Sheila gone: the lock is not forced (S18: the key is labelled). The old firm: one man (section 4). Frank remanded through Act III (the opponent comes to the visiting room) is a real addition the lane lacks. |
| 3.4 deed gaps | conflicts | Struck (2.3). |

## 6. The conflicts the pass settled

| Id | Mark | Finding |
|---|---|---|
| C-335 Customs charge and remand | conflicts | 6.1 |
| C-336 LH-07 for every remand | agrees | It also mends a lane conflict the pass did not name: his decision 15 says "a lesser charge has no court scene; a killing charge plays the magistrates' morning and the remand visits", while L18 plays Ron's two minutes before the magistrates on a Customs charge. Read decision 15's "lesser charge" as one that is not remanded; any remand in custody plays LH-07's scenes. |
| C-337 posts | agrees | It is the frame's own ask (systems row 12), now with crew draft R9's cap of one go per holding per two weeks, which adds. |
| C-339 Act III mornings | redundant | S48 to S55 already make each morning a job read from where the item is, with fallbacks. |
| C-340 licence suspension by a charge | agrees, adds | It generalises the lane's sign-first fortnight (S38) to any charge on the operator or a firm driver; systems row 19(b)'s "back before the books open" fits (Friday 16 November plus a fortnight). |
| C-341 the kick | redundant | The frame's worked example already reads "hit him again while he is down" (frame, section 7). |
| C-342 taking a beaten firm in | conflicts, mildly | Frame: "A whole firm can come over once its head has lost: Danny back on the board, under Frank." Pass: men decide one at a time, "no mass transfer". Proposed: the head decides for himself; each man follows by his tie to the head (G08) or by his own dials. One rule, and Danny's firm can still come over largely whole. |
| C-343 the clock on authored rides | conflicts | Frame, section 6: "On an authored ride the game clock slows to the pace of the talk." Pass: "no new clock mode", moving talk under RT2-20. Proposed: the pass's rule (law 5, no special clock); strike the frame's sentence. One lane scene feels it: Danny's ride in L06 runs "six minutes by his own count"; if that is six real minutes, as Pauline's minutes are, three game hours of the evening pass in the car. Keep RT2-20 and let the evening move on, or trim the ride's talk. F1's two minutes is Pauline's count against the running clock and needs nothing. |
| C-344 Act II's hours | see section 7 | |
| C-345 refusing an order | agrees | It generalises S32's "Ron will not ride with it". |
| C-346 the friendship at the close | agrees on the four; conflicts on Ellis; one invention | 6.3 |

### 6.1 C-335: why Ron is remanded

- Pass: "Ron is remanded ... unless someone stands surety for him ... Frank paying the surety is canon's 'unless Frank pays to stop it'."
- Lane: "the magistrates refuse him bail as a man who would obstruct the course of justice towards the men at the landing he will not name" (frame, the night between); canon's "unless Frank pays" is the three cheaper ways before nine, each allowed by Ron only if Frank came for him at the pen or redeemed the watch (S38).
- The schedule's obstruction ground covers "any other person" and says nothing of sureties (0.1). A surety does not answer that ground on the evidence found, and a paid surety would hand Frank a fourth way out that Ron's own rule never allows.
- Proposed rule: one rule for every charging body (the pass's point, which stands): bail and no court scene unless remanded in custody, then LH-07. Ron is remanded on the obstruction ground, as the lane has it. A surety is a condition the court may set when it grants bail, never a way to buy a refusal back.

### 6.2 A general rule the checks need: "played or lapsed"

Re-running the playthroughs (part 3) shows that once decision 8 lets Ron die, the lane's turn can stall: S35 needs "S24 and S33 played", and S33 is Ron's alone. The same happens wherever a card's Conditions name a card whose carrier is gone, or a place the player has bought (F3 needs Danny's men in the unit three doors up). Proposed rule (law 6, law 7): a card that can no longer wake lapses into its own "Fails into" line, and a Condition that names a card reads "played or lapsed". This needs no new part; it is SE6's third step written into the card format.

### 6.3 C-346: who counts as the friend

- Canon of 24 November (frame, section 9, decision 4): "The ending counts Ron and Sheila as friends, beside Alison and Danby." Evening decision 7 adds "one true confidence she holds and no lie she holds unforgiven".
- Pass: "Ellis courted counts by the same rule"; and "for Ron and Sheila a call is time off work at their own place: Ron's allotment, Sheila's house".
- Courting draft v2, C5.4: a courtship with Ellis "shapes her case and her talk, but she is not among the people RT2-04 reads at the close". The lane names four friends on every close card (S59 to S61).
- Ron has no allotment in canon, the frame, the cards or the scenes; the pass made it up.
- Proposed rule: the four of canon. For Ron and Sheila, read evening decision 7 from what the lane already records, not from invented visits. Ron's confidence and lie are his question in lesson five (L12: "That first night. What did you have her put in the book?"): a true answer is the confidence; a lie is unforgiven if he heard the real line through the wall and says "It read different through a wall, boss" (L14, L18), unless Frank owned it to him afterwards. Ron's calls are his bond beats (the lessons, the drives). Sheila's confidence is the line itself told true (S04); her calls are the Sunday readings she makes him sit through (S19). Whether a courted Ellis counts goes to Jafar (section 9).

## 7. The D list and the length rule

| Id | Mark | Finding |
|---|---|---|
| D1 the stake on one book | adds | A9's reach rule. |
| D2 hollow calls | agrees | Evening decision 7. |
| D3 single points in Act III | adds | Inspector two deep (the lane has none). |
| D4 the town after the ending | adds | The lane is silent after the close. |
| D5 the second inspector | adds | |
| D6 courting Ellis at the close | conflicts | C5.4 and the lane's four (6.3). |
| D7 two cash gates | agrees | Both are optional in the lane (the £800 only on the night between, S38). |
| D8 Customs with no court | see C-335 | |
| D9 the ending rule against itself | redundant | The lane already splits every result as 3.1.4 does: the firm survives, S59; lost with a friend, S60; else S61. |
| D10 "no ending lands while his reading says quiet" | adds | The lane does not touch 3.1.5. |
| D11 late recruits as successor | agrees | S49 ("with nobody of three weeks the card does not play"). |
| D12 the schemer not built | adds, smaller than stated | The lane's own cunning moves rest on claims and the book, which exist: the cover fare (S04), the van given to the Widow's taxman (F2), the made-up booking for Mr Hall (S30b), Danny's name at five (S58). G01, G13 and G15 are needed for the pass's schemer routes, not for any spine beat to pass. |
| D13 a bought Ellis | agrees | L13's bought variant ("This has to happen, Mr Nowak"). |
| D14 the tip | conflicts | A1. |
| D15 the director | conflicts, partly | The lane's frame section 6 and the cards' pacing rules are the director's core; SE1 to SE9 add to them where section 2 says. |

The length rule (part 1 section 6 of the pass):
- The table's arithmetic holds: measured, (24 minus skipped) x 2 real minutes a day, x 49 / 60, gives 39.2, 27.77, 16.33, 9.8 and 2.45 hours.
- Conflicts, mildly: "a rung change at least every 8 game days" against the lane's "Act II runs in at least four stages of at most 5 game days each (4 real hours), each ending in a change he can see on the board" (SPINE-CARDS). The lane is already in game days, stricter, and counts any board change. Keep the lane's.
- Adds: rule 3 ("the week's heavy beat cannot be slept past"). The lane's yard wakes only when "Frank is out in car two after dark" (S44), so a player who sleeps every night of week 6 never meets it. Proposed: S44 also wakes when Frank is in the flat above the office; Julie's call (or Ada's) wakes him into it.
- Adds: rule 5's five bots, measuring the median against "about 20 hours", which the lane notes as a gap and does not solve (frame, section 9, answer 1).
- Agrees: rule 6 (decision 38).

## 8. The routes table

| Beat (pass's name) | Lane | Mark | Finding |
|---|---|---|---|
| The half-written line ("week 1, F1") | S04, L04 | agrees, mislabelled | It is S04, not F1. The lane's three kinds are the routes: ghost, say nothing (Sheila writes it behind her hand); talker, the truth; schemer, the cover fare. |
| The asks at the landing | S02, S03, L02, L03 | redundant | The lane has the ghost the pass "designs": carried in the coat, "whoever sees him on the quay holds a shape, not a man" (L02); or Ron walks it alone after a no. Schemer: open the envelope, follow the van (L03). The pass's "Frank's cut comes back short" invents a cut the lane does not have. |
| Sunday's answer | S10 | agrees | |
| Danny's offer | S14, L06 | agrees | Ghost: walk, do not get in; schemer: lie about Mickey's letter. |
| The ferry rank | S15, F2 | adds, optional | Lane: a car on it five days in a fortnight, a word, or fists; F2 sets Danny's van against the Widow's taxman. The pass's night ghost still plies for hire, an offence each time (S15). |
| The dawn run | S20, F3, S21, L08 | redundant; the pass's schemer misaimed | Lane: round by the cold-store road and the fish dock in the dark (ghost); pay or bluff (talker); send Ron to walk the leaf, turning Stathers's own offer at Ron's cost (schemer). The "rival firm's car" the pass would make late is not in the scene. |
| The first wash | S19, L09 | adds | Evening decision 5's three choices overlay the lane's scene (part 2, L09 header). |
| The old firm's hand-over | S11 | agrees | No lane scene; kept or ended; carried in his cab or past it. |
| The Landing | S23, S24, L10 | conflicts | The lane's three ways in are the routes: the water, a boat-hand (ghost); the gate on the contract cars' pass (schemer, lawful cover); the road, a van driven by a man he has met (talker). The pass's talker ("shot fired in the air") contradicts S24. |
| A rival tries his man | S27 to S30b, L11 | adds | Ghost for S28 and S29: move the man before the go, since Garbutt's read names the goes on Monday. L11 lacks a schemer route (proposal in part 2). S30b already has all three. |
| Ellis reads the line | S36, L13 | redundant; one conflict | Lane: refuse the pen (ghost), answer her (talker), write something else on purpose (schemer). The pass's ghost (Frank elsewhere while Sheila produces the book) cannot happen at a seven o'clock warrant search in his own office; keep it only as a variant (Frank not there: arrested where he is found, the line read at the station). |
| The night between | S38, F5, L14 | agrees | F5 (ghost), Ellis's £800 (talker), Wardell or Agar's brief (schemer). |
| The yard | S44, F6, L15 | adds | Lane: settle by name, or answer Kevin about the miles (talker); the cork (schemer); fists. A ghost route is missing (proposal in part 2). |
| Three jobs for Grace's | S41 to S43 | agrees | Each its own kind of play. |
| The sit-down | S46, F7, L17 | adds | A go-between (decision 33) is not in the lane. |
| Act III mornings | S48 to S55 | agrees | |
| The quay at four | S56, S57, L19 | conflicts and adds | Pass's ghost ("take the book back from car two unseen") contradicts the staging: at a quarter to four on 1 December, at dusk, Danny sits in car two holding the book over the water by one cover, with the wall full. A ghost the lane already has: stay away, and Danny brings the book to the counter at five with his price (S57's lose path). A schemer the lane supports: Fewson "wanted the seat Danny left" (frame, Danny's entry), so a Fewson Frank spared or turned (S41) can stand off. |
| Five o'clock | S58, L20 | agrees | |

## 9. The pass's three questions for Jafar

- Q1, Ron goes inside: settled. Canon of 24 November ("Ron goes inside unless Frank pays to stop it") with his decision 8 of 25 November ("canon's frame kept on every other path"). A living, free Ron walks in on every path; a dead Ron's chair passes two deep. Neither of the pass's options is right as worded: option A makes a living Ron's walk-in conditional, and the line "where the line exists" always exists, because S04 cannot fail (silence is the blank kind, and Sheila writes a line of her own).
- Q2, the friendship at the close: settled. Canon of 24 November counts Ron, Sheila, Alison and Danby, any one of them by one rule (the pass's option A), with evening decision 7's test. The new question it hides, Ellis, is below.
- Q3, rackets at the close: settled, and the pass's recommendation is wrong. 3.1.4 (ruled) reads "the street holding none of his rackets as fact" and says "No redemption path". A fact held is knowledge (law 1), and memory is permanent; G31 has the close told "by people who remember the early rackets" after a late clean-up. So it means any racket a named person holds as fact when the books open, running or not. The pass's option A, "rackets he still runs", would make a late clean-up a redemption path.

## 10. Questions for Jafar (at most three, one line each, recommended option first)

1. Does a woman Frank courts, DS Ellis included, count as the ending's friend? (A, recommended) No, only canon's four: Ron, Sheila, Alison, Danby. (B) Yes, any courted woman.
2. After the walk-out, does the game end? (A, recommended) Yes: the full close, the credits, then the title screen. (B) Play resumes in the town without Frank.

## 11. Self re-check: 15 findings at random

Method: the findings were listed by id (SE1 to SE9; A1 to A15; the 14 chair rows; PF1 to PF5 and the two tables; the 11 conflict rows and the rule in 6.2; D1 to D15; LEN; the 18 route rows; Q1 to Q3; headline 1 to 7: 101 ids). Python random, seed 1329, drew 15. Each was checked at its source as a strict reviewer would; faults were fixed once in the text above.

Drawn: SE1, SE3, A2, A11, CH-oldfirm, PF3, C-342, C-343, C-344, D6, D10, RT5, RT17, H1, H6.

### 11.1 The draw and the verdicts

| Id | Checked against | Verdict | Fix |
|---|---|---|---|
| SE1 | SPINE-CARDS, "What a card is" and the card fields | Stands | none |
| SE3 | frame cast item 5 (Hebblewhite as a fare, week 4); S47's sign; frame, Ellis's flaw | Stands | none |
| A2 | frame, the story on one page and Ron's entry (code, one deed); systems row 33; decision 8 | Stands | none |
| A11 | frame, Danny's entry (his seven weekly gains); SPINE-CARDS checks | Thin: "no quota" missed that the frame lists one gain of Danny's a week | Added the note: read them from Danny's state |
| CH-oldfirm | L03 staging (past sixty, pencil torch); S11; S24; L10 header; S46 | Fault in wording: "buried at Grace's"; the tea is at Grace's, the burial is the chapel's | Reworded |
| PF3 | L18 header and "If Ron is inside" | Stands | none |
| C-342 | frame section 2, pacts; the pass's C-342 reason ("no mass transfer") | Stands | none |
| C-343 | frame section 6; L06 header ("six minutes by his own count"); F1 | Thin: "no lane scene needs it" missed L06's six-minute ride | Added L06 and what RT2-20 costs it |
| C-344 | section 7 of this file | Stands | none |
| D6 | courting draft v2 C5.4 (line 59); S59 to S61 | Stands | none |
| D10 | grep of frame, cards and scenes for Frank's reading: only a home column in systems row 29 | Stands | none |
| RT5 | S15 (aim and law), F2 | Stands | none |
| RT17 | S57 (book held over the water by one cover, the wall filled); frame, Danny's entry (Fewson wanted the seat); S41 fallback | Fault: called the quay "daylight"; at a quarter to four on 1 December it is dusk | Reworded |
| H1 | the pass, section 0 ("F1 ... the half-written line"); SPINE-CARDS F1 to F7 and checks ("All seven deeds are driving") | Stands | none |
| H6 | L03; S24; S46 | Stands | none |

Result: 15 checked, 11 stood, 4 fixed (A11, CH-oldfirm, C-343, RT17).

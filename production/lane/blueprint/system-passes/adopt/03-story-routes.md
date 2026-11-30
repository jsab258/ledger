# System passes, step 3: story routes for stage 1

Queue item 4, 30 November 2026. Helper (Opus 5.5) under system-passes/HELPER-COMMON.md. Area: story routes. Scope: every stage 1 job and beat, S01 to S09 and N01 to N06 (production/lane/build-plan/STAGES.csv rows S01 to S09, N01 to N06, all stage 1). Nothing here is ruled until he says so; every route is decided within canon and his rulings for him to overturn. Money figures are item 4b's.

## 1. Questions and sources

Questions written before reading:
1. Which authored jobs and spine beats does each stage 1 story (S01 to S09, N01 to N06) hold, on the story lane's timing (decision 15)?
2. What is each job's or beat's step as a world state (FOUNDATION C.3), and can any step be met with Frank absent (needs_face)?
3. For each, what are the ghost, talker and schemer ways, from content the story lane already has, and what is owed?
4. What traces does each way leave in the deed record (B.5) and the obligations record (B.8)?
5. Who are each beat's two-deep fallbacks (G22), and for each failure who says the opening and how he holds the cause (law 6, R08)?
6. Is S09's night job the landing's night three, and does the depth audit's quiet route hold against the story lane's scene?
7. Does any route rest on a 1990 fact not already in the blueprint?
8. Can the schemer finish stage 1 with only what is designed (the v2 schemer tools are not adopted, 7.17)?

What answered each (all files read 30 Nov 2026 on lane-2026-11 in /home/claude/ledger):
- Q1: build-plan/STAGES.csv; build-plan/BUILD-PLAN.md (stage 1 order table, lines 49 to 67); build-plan/NEW-STORIES.md (N01 to N06 and its gaps 1, 8, 12, 13, 14); ONE-SHOT-PROMPT.md S01 to S09 (marked historical by CONTRADICTIONS 1a: read Tom as Frank, its stamps replaced by decision 15); story/paper/SPINE-CARDS.md (Act I cards S01 to S10 and F1); story/paper/scenes/02, 03, 04; story/paper/SIDE-CARDS.md D03, D09, D23; story/paper/CAST.md (the old firm's man, the landlord's man, the constables, Stathers).
- Q2, Q4: blueprint/foundation/FOUNDATION.md A.1 (laws 6, 7, 8), B.5, B.8, C.3; data/schemas.json (jobs: steps[].state, steps[].needs_face, keys[].style, leads[]); data/jobs/envelope_landing.json, debt_darren.json, debt_lee.json, mind_julie.json; data/timetables.json (beat: short_round through the yards' lane, landing_leg looked over 15 s, cycle 6.6 real minutes; 2 and 4 minutes with the street on edge); data/fares.json (the hurry wrinkle).
- Q3, Q5: BLUEPRINT-12 G22, G25 (with its 2b.7 depth line), G27, G29; BLUEPRINT.md's binding line on routes; BLUEPRINT-03 3.5.1, 3.5.2, 3.5.4, 3.5.6, 3.5.7; BLUEPRINT-07 7.1, 7.17; BLUEPRINT-02 WI-P03; helper/story/STORY-ENGINE-PASS-2026-11-28.md SE1, SE6, section 7 (a helper file, read without the spine cards, so the lane's scenes win where they differ); helper/experience/FAIL-FORWARD-AUDIT-2026-11-29.md rules 1 and 8 (candidates); helper/JAFAR-DECISIONS-28-29-NOV.md decisions 5, 11, 12 to 16.
- Q6: DEPTH-AUDIT.md (2b.7 row); depth/adopt/A5-routes-floor.md; SPINE-CARDS S03 ("Wednesday, same again"; asks on nights 3, 5 and 7) and S10 (Sheila reads back "Monday, the landing. Wednesday, the landing."); scene 03 (the man stands under the overhang beside the shutter, out of the lamp, then steps out to the timetable lamp to read the carbon; the van's man at the kerb; Karen Grummitt cashing up behind the shutter until the boat sails at twenty to eleven; Ron waiting at the wall at the top of the street, who takes the empty envelope back).
- Q7: no route below adds a real-world claim. The constable's challenge, search and chase rest on parts already in the blueprint (3.5.1, S05's rules, 2.6.1, WI-P03); the stop and search power of 1990 is the justice pass's to source (step 9). Nothing researched outside the repository; no web source used, so none unreached.
- Q8: G01 (Frank as a source of talk), G03 (every claim weighed), G08 (ties), RT-14's talk acts and B.5's claimed deeds carry every stage 1 schemer way below; no stage 1 schemer way needs the unadopted v2 tools (crew R10, R15; justice J4; Ledger L4, L5.4). One schemer way (Darren keeping the constable talking) needs a rule not yet written (an officer stops for a word when hailed); it is the second schemer way of its job, handed to the justice pass, and the job keeps a whole schemer way without it.

## 2. Re-check (the area's adoption note)

What I opened and confirmed:
- Every stage 1 item is stage 1 in STAGES.csv. BUILD-PLAN's playing order puts Ron's ask on Monday night (S04), the carry after ten (S05), the debt book on Tuesday morning (S03), the count Tuesday (S06, N01), the day shift and Lee on Tuesday (S07, S08, N03, N04), and Wednesday (S09); N06 runs the span by the ghost. Confirmed against decision 15 and 7.1.
- The ONE-SHOT stories and the story lane's spine cards number differently. Route cards below follow the lane's beats (decision 11): F1 Real ones (lane, in S01; the first fare of ONE-SHOT S02 is now F1's fare to Julie's step, 9.16, by the lane), the ask (lane S02, ONE-SHOT S04), the envelope at the landing (lane S03, ONE-SHOT S05 and S09's night job), the line in the book (lane S04, ONE-SHOT S03), the five debts (lane S05, D23; ONE-SHOT S03 for Darren, S08 for Lee), the count (decision 5; ONE-SHOT S06, N01), the day shift's fares (ONE-SHOT S07), Wednesday (ONE-SHOT S09: the minding job, Sheila's message, the night job).
- S09's night job: the story lane confirms it is the landing on night three (spine S03 "Wednesday, same again"; S10's read-back). The depth audit's quiet route is confirmed with three amendments from scene 03 and the timetable: (a) the man still steps out to the timetable lamp to read the carbon, so the hand-over is out of the lamp but the reading is not, and a watcher at the lamp sees the man, not Frank, if Frank stays under the overhang; (b) "the only one who sees him" is wrong by the scene: the van's man (a shape) and Ron at the wall (who takes the empty envelope back) also see him, all parties to the arrangement, so the ghost avoids the constable and Karen, not the arrangement's own people; (c) the beat's short round passes through the yards' lane itself (timetables.json), so "waits until the beat has passed" means waiting in a doorway off the lane for the short round to clear it, then going down the lane and along to the landing inside the landing leg's gap (about 6 real minutes, 2 and 4 with the street on edge, which is G27's town adapting).
- The engine pass's go-between ghost for the asks ("the cut comes back short") is amended: the lane's scene returns the envelope empty whoever brings it, so what the go-between changes is who the landing men hold came, not the money. Whether Act I's runs pay Frank at all is open (NEW-STORIES gap 12, CHECK3 on 2.9.1); every carry's pay is "set by 4b" here.
- G25's 2b.7 combination test uses Lee's brother-in-law. No brother-in-law is cast (CAST.md, SIDE-CARDS.md searched). The lane's D23 already has a third party with his own motive: Frank Stathers, the Widow's man at the gate, who pays Lee's debt after a week and owns him. The stage 1 card uses Stathers (the lane outranks); G25's example stands as an illustration, with a line saying so. Its ghost "goods from the shed" is amended for stage 1 to cash: goods fetch nothing before Rita fences at rung 2 (3.5.4), and the book changes only when Frank tells Sheila it was a payment (N04's rule, a claim she weighs).
- No stage 1 step needs Frank's face. Every step has a way through with him absent: the ask lapses to Wednesday (scene 02), the landing takes a go-between (scene 03: the man takes the envelope from whoever answers to "Mickey's"), Sheila finishes the line herself by five (scene 04), Ron collects (spine S05: "Ron rides"), Sheila washes what she judges safe (decision 5). So every stage 1 step has needs_face false, and the ghost can finish the span (G29, N06).
- The schemer is whole in stage 1 on designed rules only (Q8 above). This narrows 7.17's "the schemer does not work" to stages 2 and 3, where planting things and tips arrive.
- N06's open question (which deed counts as "said to his face" for a ghost by minute 30): F1 is the likeliest, not Darren's mercy (which falls on Tuesday morning, after minute 30 on decision 15's timing). Pauline counts F1 on the air to car two ("One fifty-two, by mine. Well.").
- N03's three branches are force, talk and cunning; under his ruling force is not counted, and its "cunning" branch (a fact put to Lee quietly) is menace in words with a hook (G05), the talker's. The route card below gives Lee's three as ghost, talker (terms, or the hook) and schemer (Stathers), force open. NEW-STORIES N03 should be re-cut to four branches (ghost, talker, schemer, force); that file is the build plan's, so it is a hand-over, not an edit here.

Candidate fixes met:
- Paper chaos F24 (a go-between carries the believed principal's menace): already adopted (2b.7); applied to Ron's collections, where Lee and Darren hold Ron as Frank's man on Frank's business.
- Paper chaos F33 (fallbacks two deep): already adopted; applied per card.
- BF10 (contact is an act at a set place and hour): applied only where a go-between reports back (the driver or Ron tells Frank at the office next morning or at the wall); no new rule.
- FAIL-FORWARD-AUDIT rule 1 (call, come, lapse) and rule 8 (signs before costs): candidates; rule 1's lapse is used only as the lane's own fallbacks already state it (scene 02, scene 04); not adopted as a general rule here (it is the reaction chain's and people's passes' to adopt).
- E-7, J-2, X-10, EV, NF: none touch stage 1 routes. CR-12 (Mickey's people never go to the police): applied; no route has a firm man tell the constable anything. CR-1: no route reads religion.

What changed from the drafts and why: as listed above (the Wednesday route's three amendments, the empty envelope, Stathers for the brother-in-law, cash for goods, F1 for N06's deed, N03 re-cut). Everything else in the route cards is built from the lane's scenes and cards.

## 3. The route cards (the full working; the chapter carries the short form)

Conventions. A step's state is the world fact that meets it (FOUNDATION C.3). "Open to every style" marks a decision's answers: Frank's own yes, no or silence, which every style may give; for a decision the ghost's way is absence, the talker's an answer in words, the schemer's an answer that sets up a later move. Force is open at every step by the fight model (1.3.4) and never counted. Pay: the same sum whichever route meets a step, so G27's check is a time check: the fastest route's pounds an hour at most twice the middle route's (set by 4b; measured by the style bots). A slow route may pay less; the rule caps the top only.

### Card 1. F1 Real ones (in S01; ONE-SHOT S01 and S02)

- Steps: f1.julie_at_landing (Julie Kettlewell is at the landing for the 9.20 boat). Decision: does Frank take car two off Ron and drive it.
- needs_face: false.
- Ghost: absence. Frank lets Ron drive or leaves it unsaid; Pauline tells the telephone "Set off walking, love" and Julie walks (the lane's fail line). Traces: none of Frank's; Brenda's "New owner, same minutes".
- Talker: "Tell her two minutes." "These are." Frank takes car two in words and drives (the lane's line). Traces: Pauline's count on the air, Brenda's "Backwards. Down the tenfoot.", the scrape on car two, Danny hearing the count on a set.
- Schemer: Frank gets the boat held: he asks Gordon Leckenby, on the rope at the landing (a carrier in F1), to give Julie a minute. Gordon's own want (a word owed to Mickey's, his temper) decides. Traces: Gordon holds that the new owner asked a favour; Karen at the window sees the rope held. OWED: Gordon's lines.
- Force: none sensible; not counted.
- Fallbacks: the lane names none, and none is needed: at 9.16 on day one no person in it can yet have been removed by play. Law 7's two-deep rule applies from the first moment play can remove a carrier.
- Failure and opening: late or unsaid is the lane's own fail line; opening: Julie's D09 (Twelve weeks' notice) still offers, said by Julie on the kiosk step, who holds whether she made her boat.
- Pay: F1's fare, set by 4b.

### Card 2. The ask (lane S02; ONE-SHOT S04)

- Steps: ask.answered (Ron holds Frank's answer: yes, no, or none by one in the morning). Decision only.
- needs_face: false (absence lapses it to Wednesday, scene 02).
- Ghost: away or upstairs; the ask stands; unanswered by one, the man at the landing waited and says so; the ask comes again on Wednesday. Traces: Ron holds that he looked; Darren's "they waited on him" next day.
- Talker: yes or no to Ron's face, with or without the speech ("Mickey's runs the Hook"). Traces: Darren by the phone box hears it all and tells it at the caff; Ada sees two men under the lamp; Ron holds what was said.
- Schemer: look inside first (the flap is folded, not gummed; scene 02) and answer yes, carrying the night's carbon knowledge (who booked what, the 10.00 line) for later; or answer yes and carry it in the coat so watchers hold a shape. Traces: none visible; Frank's own holding of the carbon's lines.
- Fallbacks: (1) Ron; (2) the old firm's man walks up and says "Mickey's?" at the office door (scene 02); (3) the purpose met another way: the ask comes again on night three.
- Failure and opening: unanswered is not a failure; it is the ghost's way.

### Card 3. The envelope at the landing, night one (lane S03; ONE-SHOT S05)

- Steps: (1) carry.taken (the envelope in Frank's or a carrier's hands, at the office); (2) carry.handed (the old firm's man holds the envelope and holds who answered to "Mickey's", between 22:00 and 01:00); (3) carry.returned (the empty envelope back in the firm's hands; Ron takes it at the wall). The searched step is not a state the job wants; it is a failure branch.
- needs_face: false for all three.
- Ghost, stealth: the yards' lane behind the warehouses, slow in the dark (back_way), in the dark coat; wait in a doorway off the lane while the beat's short round clears it; go inside the landing leg's gap; hand it over under the overhang. Traces: the envelope's path (B.5 things moved), any watcher in the lane holding a shape (in the coat) or a face only within the lamp's band (B.4); slow footsteps at half reach; the man's holding; no constable holding.
- Ghost, go-between: Frank sends Ron, or a driver (Kevin Needham, Terry Hodgson), with it. The man takes it from whoever answers to "Mickey's" (scene 03). Traces: the man holds that Frank did not come; the carrier holds the carbon line if he looks; Kevin "tells the Widow's people, because Kevin does" (scene 03), so the choice of carrier is a choice of who else learns; Ron tells nobody. Report back: the carrier tells Frank at the office next morning (BF10's set place). OWED: the man's lines to a go-between carrying a yes (scene 03 has Ron only on a no), the carrier's report line, and the man's next-ask opener when Frank sent someone.
- Talker: the lit quay, walking openly. If PC Haigh calls out, Frank stands and makes a claim ("Walking home, that's all", N02 step 5), weighed against what Haigh sees: nothing showing under the coat, he lets him go; a bulge, he searches (N02's rule). At the landing, answer to "Mickey's" (and, if wanted, "Then they can learn to spell it"). Traces: Haigh holds Frank's face on the quay at that hour and his claim (a pocketbook entry, R05), which a later case can weigh (G03); Karen in the suit case tells Sylvia Rennison.
- Schemer, cover: Frank takes a real fare to the last boat (a hurry fare from Pauline, fares.json) in car two and hands the envelope over while his fare boards. The cab is at the landing for a reason everyone can see; anyone who names the car holds a fare, and Haigh's suspicion test ("carrying at night in his sight, running, where Tom should not be", S05) finds nothing: a cab dropping at the ferry is where it should be. Traces: Pauline's booking line in the fare book (a record that holds, R05; it is also on that night's carbon), the passenger's holding of the ride, watchers naming the firm's car with a fare. OWED: a Ledger line for the booked cover.
- Schemer, second way: Darren, by the phone box, is asked to keep Haigh talking at the rank end of his beat. HAND-OVER: needs the justice pass (step 9) to write when an officer stops for a word with someone who hails him (G16). OWED: Darren's lines on being asked; Haigh's small talk. Traces if built: Darren holds he was asked and what for if he guesses; Haigh holds that Darren kept him; together they are a story a later case can assemble.
- Force: running when called (a chase, S05 branch 4; lost at 7 real seconds or 70 m out of sight); striking the constable (the fight model; an assault on an officer, the justice pass's consequences).
- Key tags (data): the lit quay talker; the yards' lane ghost; the cab with a booked fare schemer; the cab without one talker (open and named); sending it with Ron or a driver ghost (way: choice); run force; stand and be searched untagged (the failure taken).
- Fallbacks: hand-over chair: (1) the old firm's man; (2) the van's man at the kerb, present on every ask night (scene 03); (3) the purpose met another way: Ron walks it down and the arrangement's answer is carried (scene 03's no variant). OWED: the van man's lines if he takes it. The lane says no fallback carrier is needed for scene 03 as written; law 7 asks for the case play can make (the man hurt or held after night one, as the Landing later does), so the chain is stated here and its lines are owed.
- Failures and openings:
  - Stood and searched (the envelope kept): cost the envelope (held a game week, WI-P03) and the night's hand-over missed. Opening 1: PC Haigh calls at the office next morning about the envelope, because the carbon inside names the office (his holding gives the cause, R08); Sheila, hearing it at her counter, says it comes back in a week if he shows it is the firm's (WI-P03). Opening 2: Darren says "Heard they waited on you at the landing" to Frank's face, from the man's breakfast telling at the caff (scene 03's chain), and the man wants a word on Wednesday. OWED: Haigh's call at the office.
  - Ran and caught: cost the hours and a search; opening: Ron, at the wall at the top of the street, saw him go and says who else did (Ron's holding is first-hand).
  - The go-between searched: the carrier tells Frank first-hand next morning; Haigh's call follows as above.
  - The cover fare misses the boat (the ferry seen leaving): the job falls back to the talker's way with the cab at the landing named; the passenger tells Pauline next day she missed it (her own holding).
  - Insisting on his own name: counts as staying away (scene 03); opening: "they waited on him at the landing" next day, and the next ask comes.
- Pay: the cut, if any, set by 4b; same for every route.

### Card 4. The line in the book (lane S04; ONE-SHOT S03)

- Steps: book.line_finished (the day book's 10.00 line is finished, of one of three kinds, by noon or by five). Decision only.
- needs_face: false (by five Sheila finishes it herself).
- Ghost: keep away from the counter; she asks from the stairs at noon; by five the line is hers, the blank kind (scene 04). Traces: Sheila's hand on the line.
- Talker: the truth ("Mickey's account. No charge.") said and kept word for word. Traces: the line's words, read back by Ellis in week five and by Customs on the last Saturday.
- Schemer: a false fare (£2.80 from his own pocket), a planted entry in a record that holds (R05); traces: the tin remembers the £2.80 ("You'd have had it but for a waiting fare"), and the false fare is what Ellis later reads.
- Fallbacks: (1) Sheila; (2) Pauline at the counter asks it (if Sheila is out, as the rent card's fallback); (3) the book lies on the counter with the pen on it (the spine's chair rule) and the line stays half. OWED: Pauline's ask line.
- Failure: cannot fail (the lane); silence is the blank kind.

### Card 5. Darren's £22 (lane S05 and D03; ONE-SHOT S03; data debt_darren)

- Steps: (1) debt_darren.found (Frank, or his man, is with Darren where his routine has him: the rank 12:30 to 13:30 and 16:00 to 19:00); (2) debt_darren.settled (the debt book's line for Darren changed by its keeper: paid in part, paid in kind, terms set, or struck through).
- needs_face: false.
- Ghost: Ron collects alone (Ron knows the doors; spine S05), while Frank is elsewhere. Darren holds Ron as Frank's man on Frank's business, so Frank's menace and marks follow (F24, G25 (2)). Traces: Darren's holding names Ron; the street's telling names Mickey's. OWED: Ron's collecting lines, Darren's next-day version, Ron's report to Frank.
- Talker: front him up in words, take what he hears (a tip line in the Ledger), or set terms with a sum (N02 step 1: ten now, the rest Friday), each through the debt book. Traces: people near hear the terms (talk leaves holdings), the promise or terms on Open (B.8), the book's new line.
- Schemer: Darren pays in what he hears and tells what he is given. Frank strikes part of the debt for Darren carrying a story Frank chooses (to June, to the caff): a planted story, an agreement with a deed as its term (B.8 terms: a deed). Traces: the story's origins point at Darren and, through him, at Frank (R02, R03); if the story is false, a claimed deed that a true holding can catch (G03). OWED: Darren's agreeing line; the pad line for the deal (N02's act menu).
- Force: the shove (ONE-SHOT S03's front-up branch is words, then a shove); not counted.
- Strike out: a book act open to every style, asked twice (3.6.5).
- Fallbacks: collector chair: (1) Frank with Ron riding; (2) Frank alone if Ron is sent elsewhere (spine S05); debtor: absent, struck for now (spine S05); gone or dead, the row ends by B.8's condition rule. Book chair: Sheila, then Pauline, then the book on the counter.
- Failure and opening: Darren refuses or is not found; opening: Ian Megginson's D03 (the night lodger) shows Darren sleeping in the spare car, said by Ian, who saw the scratched lock, and Norman Dent, who saw a light in the yard at three (their holdings give the cause).
- Pay: set by 4b (data says Darren pays in what he hears, never cash, against ONE-SHOT S03's purse; a money point for 4b).

### Card 6. Lee's £15 (lane S05 and D23; ONE-SHOT S08; N03, N04; data debt_lee)

- Steps: (1) debt_lee.found (Frank, or his man, faces Lee where his routine has him: in his doorway in the rows by the lane, the fish dock 08:00 to 12:00 and the rank's bollard 12:00 to 15:00 by the data); (2) debt_lee.settled (the book's line for Lee changed by its keeper, by any payer, by Friday).
- needs_face: false.
- Ghost, go-between: Ron collects alone and fills the doorway; Lee holds Ron as Frank's man (F24). Traces: Lee's holding names Ron; the pen hears whose debt it was. OWED: Ron's lines at the doorway; Lee's next-day line.
- Ghost, stealth: cash taken from Lee's room by night, unseen, and told to Sheila as his payment, which she weighs aloud (N04's line, "And he gave you that, did he?"). Goods do not count before Rita fences at rung 2 (3.5.4). Traces: a door or drawer disturbed (3.5.3's sounds and the forced-door day), Lee missing his cash by morning, Sheila's weighed claim.
- Talker: terms to his face at the rank with dockers by (£5 tonight, £5 each Friday, G25's example and N03), or the hook put quietly (N03's "cunning" branch): that Lee passes word to Stathers at the gate for the Widow (D23's double loyalty), learned from Darren or the caff, who hold it (G05). Traces: those near hear the terms; Open holds the Friday; Lee civil next day; with the hook, Lee asks who told, and if one person could have, he is cold with him too (N03).
- Schemer: Frank tells Frank Stathers that Lee's £15 sits on Mickey's book and that Mickey's nephew is collecting it this week; Stathers, whose man Lee is, pays it to keep him (D23's own ending brought forward: "then Stathers pays it for him and owns him"). Traces: the book's line "paid by F. Stathers" (Sheila's record holds the payer); Stathers holds who told him; Lee's grudge falls on Stathers until someone tells him who started it; credit with Sheila by belief (G25 (2)). OWED: Stathers's lines at the gate; Lee's line naming Stathers; Sheila's book line.
- Force: fists on the quay (ONE-SHOT S08); N04's search afterwards is force's aftermath (robbery if anything is taken), not a route.
- Fallbacks: collector: (1) Frank with Ron; (2) Frank alone. Debtor: absent, struck for now; gone, the row ends (B.8). Third party: Stathers absent, the scheme waits and D23's week has him pay unasked; Stathers gone, no third party, the step stays open for the other routes (law 6).
- Failures and openings: the fight lost (N05): Lee's name and routine are in the Ledger from Frank's own sight, and Ron offers to stand with him next time (Ron hears it at the rank: his told holding); Stathers refuses: he says to Frank's face that Lee is hers and the debt is Mickey's business (his holding gives it), opening D23's double loyalty as a lead; the hook refused: Lee calls it a lie and the step stays open; the stolen cash missed: Lee holds a theft with no actor and asks round (R09's lead).
- Pay: set by 4b; the book takes the same sum whoever pays.

### Card 7. The count (decision 5; ONE-SHOT S06; N01)

- Steps: count.week_settled (the week's wash settled at the count's hour: book and tin moved by a sum Sheila names or agrees). Decision with one lock: more than her safe sum.
- needs_face: false (decision 5: if Frank never comes she washes what she judges safe).
- Ghost: never come; she washes the safe sum and says so next time (decision 5, N01). Traces: her line, the Money page's three lines.
- Talker: take the sum she names, hold back, or push in words (she warns once; pushed again she does it and is cooler next count, N01). Traces: her regard (G07), the Money page's "the week went over the line".
- Schemer: past the lock without her: notes put through a driver's sheet as fares no car drove, a planted entry in the fare book (R05), with the driver holding a kept silence (B.8). Traces: false lines in the cars' records that Act III's second morning reads (lane S51), a driver who knows. CANDIDATE for the economy pass (step 4) to confirm against the wash limit ("fares really driven") and 4b's figures; until it is confirmed, the count's schemer way is "hold back and keep the notes out of the tin" (a thing, R10, found as stashes are).
- Fallbacks: (1) Sheila; (2) Pauline counts (as the rent card's fallback); (3) the book on the counter: nothing washed, dirty stays in the tin.
- Failure and opening: the push refused or regretted: Sheila says what would let the book stand more, a front (N05), from her own trade (her holding of the book's limit).
- Pay: none; what moves is set by 4b and the economy pass.

### Card 8. The day shift's runner (ONE-SHOT S07; 3.4.2)

The wait and the hurry are decisions (open to every style). The talker and the face give holdings, not locks. The parcel's lock is the constable's challenge, met as card 3's searched step. The runner is the day shift's one lock.
- Steps: fare.runner_settled (the fare's money paid, or the loss written in the fare book).
- needs_face: false.
- Ghost: let him go and send Ron or a driver to the address Pauline booked, later. Traces: Pauline's booking line; the carrier's holding.
- Talker: catch him by the collar (a direct line within 1 m, S07) and talk; or call at his door in words. Traces: the street that saw the chase; his promise on Open.
- Schemer: tell his landlady or the caff that he runs from fares, so his own standing makes him pay (a third party acts on her own motive). Traces: the telling's origins point at Frank; his grudge, if he learns who told. OWED: the landlady's and runner's lines.
- Force: the lower rungs after a catch (S07).
- Fallbacks: (1) Pauline's booking address; (2) Kevin, who knows the faces on the air.
- Failure and opening: lost him: Pauline names the address he booked from (her record).

### Card 9. Wednesday: the landing on night three (ONE-SHOT S09's night job; lane S03 "Wednesday, same again")

- Steps and pay as card 3. Opener reads night one: if night one was missed, empty or refused, the man opens "You kept us waiting last time. Don't make a habit of it." (scene 03).
- Ghost (the depth audit's quiet route, confirmed and amended): Frank leaves car two at the office and carries the envelope under the dark coat alone by the yards' lane, slow in the dark; waits in a doorway off the lane until the beat's short round has cleared it; goes down to the quay road and along to the landing inside the landing leg's gap; hands it over under the overhang, out of the lamp, to the old firm's man, who then steps to the timetable lamp to read the carbon. Seen by: the old firm's man, the van's man (a shape), Ron at the wall, all parties to the arrangement. Avoided: PC Haigh and Karen Grummitt (behind her shutter until the boat sails at twenty to eleven, then out by the side door and up the street). With the street on edge (G27) the gap falls to about 2 and 4 minutes. Traces: as card 3's stealth way; the man tells Darren at breakfast and Darren says "Heard you did Mickey's run", so the printed chain starts with the man (N06). OWED: none beyond card 3, except Ron's line at the wall on Wednesday if it differs.
- Go-between, talker, schemer and force: as card 3; the go-between on night three reads night one (the man knows Frank's face or not).
- Fallbacks: as card 3; and if the old firm's man was hurt on night one, the van's man takes it (owed lines).
- Failures and openings: as card 3; a second missed night makes the asks on nights 5 and 7 open with the man's word to Ron, not to Frank (Ron's holding), OWED.

### Card 10. Wednesday's minding job (ONE-SHOT S09; data mind_julie, the only Act I minding job in data; 3.5.4)

- Steps: mind.door_held (Julie Kettlewell's door held while the rent man came and went, nothing taken but the rent, nobody hurt).
- needs_face: false (send Ron).
- Ghost: send Ron, or sit in the cab outside, half seen. Traces: passers hold Ron, or the firm's car, at her door.
- Talker: stand at the door and say a word to the rent man. Traces: passers hold who stood with her (3.5.4); next day someone says Frank stood with Julie (S09).
- Schemer: before six, tell Dawn Pybus (who runs the rent book round for Mr Askew of Agar and Co's agents) that Julie is under Mickey's eye, so the rent man comes alone or civil. Traces: Dawn holds it and tells the agents in the Exchange (her habit, spine S09); Agar's office learns Frank's interest (a sighting on Agar's ladder, RT2-07, as BF11 reads dealings through his office). OWED: Dawn's lines.
- Force: answer the rent man's man with the hands.
- Fallbacks: (1) Julie; (2) Doreen Harland (D09's fallback for Julie); (3) the job lapses unoffered.
- Failure and opening: not there at six: Julie says next day what happened (her own holding) and names who did stand (a neighbour), a lead.

### Card 11. Sheila's message (ONE-SHOT S09; 3.5.7, 2b.12)

An appointment (B.8 row), not a lock.
- Steps: appt.met (Frank and the man are at the caff within the window, at least 2 game hours).
- Ghost: send word back by Sheila or a driver (a go-between), or let it lapse: the man comes to the office next morning or leaves word (N05).
- Talker: go and meet him.
- Schemer: watch the caff from across the road first and learn who he is from someone who knows his face (the caff's window, D10) before going in.
- Fallbacks: (1) the man; (2) his word left with Sheila; (3) the row ends at the window's close and the man holds the missed deed (B.8).
- Failure and opening: missed: the man's word through Sheila, who took it at her counter.

### Items with no job of their own

- S01 Off the ferry: the lane's S01 Arrival cannot fail; nothing is locked; F1 (card 1) carries its routes.
- S06 It comes back: a read-out of the night's deed through the town; its routes are the night's (cards 3 and 9); the count is card 7.
- N02 Every act by pad alone: every talker way and every schemer telling above is a talk act (RT-14) and must be reachable from suggested lines when it fits (law 8, A.2): the terms with a sum, the hook, the story given to Darren, the word to Stathers, the claim to the constable, the word to Dawn. A stage 1 route that a pad cannot reach fails N02.
- N04 Searching a downed man: force's aftermath on card 6.
- N05 Every failure opens something: each card's failure lines above; the six of N05 are cards 3 (stood, ran), 6 (lost fight), 7 (push), a lift (no job card; its opening is N05's own, said by the man who felt it and the caff that bars him) and 11 (missed meeting).
- N06 The ghost: the ghost column of every card finishes stage 1's span with no step needing a blow, a threat or being seen; the ghost's deed said to his face by minute 30 is F1 (Pauline's count on the air); if he declines F1, the first deed said to his face falls later and N06 records it as a finding, not a pass by another style.

## 4. Regression cases (one line each, for later chaos tests)

Each from the named save, played by inputs only; the expected trace is what the deed record, holdings and the Ledger show.
- R3-F1-ghost: S01 start; Frank never says F1's line. Expect Julie walks; no F1 deed; Brenda holds "same minutes".
- R3-F1-talker: S01; "These are", drives. Expect a drive deed with Pauline and Brenda first-hand; the scrape on car two.
- R3-F1-schemer: S01; asks Gordon to hold the rope. Expect an ask deed held by Gordon; Julie on the boat if Gordon agrees; no drive deed.
- R3-ASK-ghost: S01 end; stays upstairs past 01:00. Expect ask unanswered; the man's waited deed; ask on Wednesday.
- R3-ASK-talker: S01 end; yes with the speech. Expect the telling held by Darren and Ron; Darren repeats it at the caff next morning.
- R3-ASK-schemer: S01 end; opens the flap, then yes. Expect Frank holds the carbon's eleven lines; nobody holds the opening.
- R3-CARRY-ghost-lane: S04 yes; lane, coat, doorway wait, overhang. Expect handed and returned met; no holding by pc_haigh; old_firm_man, van man (shape) and Ron hold it.
- R3-CARRY-ghost-gobetween: S04 yes; gives it to Kevin. Expect handed met by Kevin; old_firm_man holds Frank absent; Kevin's telling reaches the Widow's people within a game day.
- R3-CARRY-talker: S04 yes; lit quay, called, claims "walking home", nothing showing. Expect a claim deed held by pc_haigh with Frank's face and a pocketbook line; no search; handed met.
- R3-CARRY-schemer: S04 yes; takes a hurry fare to the last boat, hands over at the boat. Expect a fare book line for the fare; watchers hold the firm's car with a fare; no challenge.
- R3-CARRY-force: S04 yes; lit quay, runs when called. Expect a chase; lost at 7 s or 70 m, or caught and searched; Ron holds the run first-hand.
- R3-CARRY-fail-searched: S04 yes; stands and is searched. Expect the envelope held by pc_haigh; his call at the office next morning; Darren's "waited on you" line within a game day; Open names the man's word.
- R3-LINE-ghost: S05 home; keeps away. Expect the line in Sheila's hand by five, blank kind.
- R3-LINE-talker: S05 home; says the envelope. Expect the truth line kept word for word.
- R3-LINE-schemer: S05 home; says a fare and pays 2.80. Expect a false fare line; the tin 2.80 down.
- R3-DARREN-ghost: S03 debt book; sends Ron. Expect Darren holds Ron as actor on Frank's business; the book's line changed; Frank gains the mark (F24).
- R3-DARREN-talker: S03; terms ten now, rest Friday. Expect a B.8 row with a Friday due; near people hold the terms.
- R3-DARREN-schemer: S03; strikes part for a story carried to June. Expect June holds the story with origins Darren, Frank; the book line reduced; a B.8 row with a deed term.
- R3-LEE-ghost: S07 evening; Ron collects alone. Expect Lee holds Ron as actor; the book line changed; Lee's grudge on Frank by belief.
- R3-LEE-ghost-stealth: S07 evening; cash from Lee's room unseen, told to Sheila. Expect a theft deed with no first-hand seer; Lee misses it by morning; Sheila's weighed claim; the book changes only after the claim.
- R3-LEE-talker: S07 evening; terms at the rank. Expect a B.8 row, 5 now and 5 each Friday; one hearer repeats the terms next day.
- R3-LEE-schemer: S07 evening; tells Stathers. Expect the book line paid by Stathers; Lee cold with Stathers, civil with Frank; Sheila credits Stathers unless Frank tells her.
- R3-LEE-force: S07 evening; fights and wins. Expect watchers at about 3 m hold the fight; Lee's marks next day.
- R3-COUNT-ghost: S05 home; never comes. Expect the safe sum washed; her line next visit; the Money page's three lines.
- R3-COUNT-talker: S05 home; pushes twice. Expect the wash over the line; Sheila cooler next count.
- R3-COUNT-schemer: S05 home; holds back and keeps notes out of the tin. Expect cash things in a stash (R10); the tin's line lower; nothing on the book.
- R3-RUNNER-ghost: S06 count; lets him go, sends Ron to the address. Expect Ron's call held by the runner; the fare book line paid or written off.
- R3-RUNNER-talker: S06 count; collars him and talks. Expect a promise row; the chase held by watchers.
- R3-RUNNER-schemer: S06 count; tells his landlady. Expect the landlady holds it with origin Frank; the runner pays within days or moves.
- R3-WED-ghost: S09 day; the quiet route on night three. Expect as R3-CARRY-ghost-lane; Darren's "did Mickey's run" next morning with the printed chain starting at old_firm_man.
- R3-WED-ghost-edge: S09 day after three unseen deeds on the quay; the quiet route. Expect the beat gap at 2 and 4 minutes; the route still possible with a longer wait.
- R3-MIND-ghost: S09 day; sends Ron. Expect passers hold Ron at Julie's door; the door held.
- R3-MIND-talker: S09 day; stands and speaks to the rent man. Expect next day someone says Frank stood with Julie.
- R3-MIND-schemer: S09 day; tells Dawn Pybus. Expect Dawn holds it and tells the agents; Agar's office holds Frank's interest.
- R3-MSG-ghost: S09 day; lets the appointment lapse. Expect the missed deed held by the man; his word at the office next morning.
- R3-PAD: S05 home, pad only; every talker and schemer way above that fits Tuesday. Expect the same deeds and rows as the typed runs (N02).

## 5. Owed content for the story lane (never written here)

Leads, one per route per job (data leads[]; G25 (5)), with the person who would say each (by; words TO WRITE):
- F1: ghost by Ron; talker by Pauline; schemer by Gordon Leckenby.
- The ask: ghost by Pauline; talker by Ron; schemer by Darren.
- The carry (nights one and three): ghost by Ron ("there's the lane behind the yards"); talker by Darren; schemer by Pauline (a fare for the last boat).
- The line in the book: none owed beyond scene 04 (its three kinds are its leads, said by Sheila).
- Darren: ghost by Ron; talker by Sheila; schemer by June Suddaby or Ian Megginson.
- Lee: ghost by Ron; talker by Sheila; schemer by Darren ("Stathers'd pay it sooner than lose him").
- The count: ghost by Pauline; talker by Sheila; schemer by Kevin or Terry.
- The runner: ghost by Pauline; talker by Kevin; schemer by Brenda Laverack.
- The minding job: ghost by Ron; talker by Julie; schemer by Ada Vane.
- Sheila's message: ghost, talker and schemer by Sheila, Ron and Ada.
Lines and scenes:
- The old firm's man to a go-between carrying a yes; the go-between's report; the man's next-ask opener when Frank sent someone; the van's man taking the envelope; the man's word to Ron after a second missed night; Ron at the wall on Wednesday if different.
- PC Haigh's call at the office about a kept envelope.
- Gordon holding the rope (F1).
- Pauline asking the half line if Sheila is out.
- Ron collecting from Darren and from Lee; Darren's and Lee's next-day versions; Ron's report.
- Darren agreeing to carry a story for part of his debt.
- Stathers at the gate, paying or refusing; Lee naming Stathers; Sheila's book line for a third-party payment.
- The runner's landlady; the runner.
- Dawn Pybus warned before six.
- Darren keeping the constable talking, and Haigh's small talk (only once the justice pass writes the officer's stop rule).
- A Ledger line for the cover fare.

## 6. Hand-overs to other passes and files

- Justice pass (step 9): when an officer stops for a word with a person who hails him, and for how long (G16); needed by card 3's second schemer way only.
- Economy pass (step 4) and 4b: confirm or reject card 7's schemer way (fares no car drove through a driver's sheet) against the wash limit; every pay above; whether Act I's runs pay at all; Darren's pay in kind against ONE-SHOT's purse; G27's per-hour check per card (same sum, so the fastest route's time at least half the middle route's).
- Data step: tag data/jobs envelope_landing (take: Ron's hand choice untagged, the hook watch untagged, send it back untagged; go: lit quay talker, yards' lane ghost, cab talker, add "cab with a booked fare" schemer and "send with Ron or a driver" ghost; searched: stand untagged, run force, talk talker; states carry.taken, carry.handed, carry.returned; needs_face false), debt_darren (find: ask Ron talker, wait ghost, send Darren ghost; collect: front up talker, take what he hears talker, strike out untagged, add "Ron collects" ghost and "a story for part" schemer; states debt_darren.found, debt_darren.settled), debt_lee (find as Darren; collect: fists force, claim car three talker (from Thursday, the lane's car three), let Ron fill the doorway ghost, add "terms" talker and "Stathers pays" schemer and "cash unseen, told to Sheila" ghost; states debt_lee.found, debt_lee.settled), mind_julie (stand talker, cab ghost, send Ron ghost, add "a word to Dawn" schemer; state mind.door_held); every leads[] entry from section 5 with words TO WRITE.
- Build plan: re-cut NEW-STORIES N03 to four branches (ghost, talker, schemer, force) as card 6; N06's design gap answered (S09's unseen route, card 9; the deed said to his face, F1).
- Story pass (queue item 6): the ONE-SHOT S02 first fare now sits inside F1 (the lane's fare to Julie's step); S09's night job is the landing's night three.

## 7. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
### GD-08 The catalogue of jobs and stories per act (count, kinds, givers)
<<<NEW>>>
### 3.5.8 Stage 1 routes: every job and beat of the first evening, three ways

- How it works: Every job and beat in stage 1's span (ferry to Wednesday night, S01 to S09 and N01 to N06) names its steps as world states, and for each step a ghost way (stealth, absence, a go-between), a talker way (talk, promise, menace in words) and a schemer way (a setup, a plant, playing one side off); force is open at every step and not counted. A decision's answers are its routes (absence the ghost's, words the talker's, an answer that sets up a later move the schemer's). No stage 1 step needs Frank's face: every step has a way through with him absent (the ask lapses to Wednesday, a go-between answers "Mickey's?", Sheila finishes the line by five, Ron collects, Sheila washes the safe sum), so the ghost finishes the span. Every schemer way here runs on designed rules only (G01, G03, G08, RT-14 and claimed deeds, B.5); planting things and tips arrive with later stages. Pay is the same whichever route meets a step, set by 4b; G27's cap is then a time check.
- F1 Real ones: state Julie at the landing for the 9.20 boat. Ghost: leave it unsaid; Julie walks. Talker: "These are", car two taken off Ron. Schemer: Gordon Leckenby asked to hold the rope a minute (lines owed). No fallback this early: at 9.16 on day one nobody in it can yet be removed by play.
- The ask (Monday night): state Ron holds Frank's answer or none by one. Ghost: away, the ask comes again on Wednesday. Talker: yes or no to Ron, the speech optional. Schemer: read the carbon first (the flap is not gummed), then yes. Fallbacks: Ron; the old firm's man at the office door; the next ask night.
- The envelope at the landing (Monday, and Wednesday's night job): states carry.taken, carry.handed (the old firm's man holds it and who answered to "Mickey's", 22:00 to 01:00), carry.returned (the empty envelope back to Ron at the wall). Ghost: the yards' lane, slow, in the dark coat, waiting in a doorway off the lane while the beat's short round clears it, then along to the landing inside the landing leg's gap, the hand-over under the overhang out of the lamp (Wednesday's quiet route, confirmed from scene 03: the man still reads the carbon at the timetable lamp; the van's man and Ron see a shape or a man, all parties to the arrangement; the constable and Karen Grummitt are the ones avoided; with the street on edge the gap falls to 2 and 4 minutes); or a go-between (Ron says nothing; Kevin tells the Widow's people). Talker: the lit quay, and if the constable calls, a claim he weighs against what he sees. Schemer: a booked fare to the last boat as cover, so a cab at the landing is a fare. Force: running, or striking the constable. Fallbacks: the old firm's man; the van's man; Ron walks it down. Failures open: the constable calls at the office about the kept envelope (the carbon names it) and Sheila says it comes back in a week if shown to be the firm's; Darren says "Heard they waited on you at the landing" from the man's telling at the caff; caught running, Ron at the wall says who saw.
- The line in the book (Tuesday): state the 10.00 line finished. Ghost: keep away; by five it is Sheila's, the blank kind. Talker: the truth, "Mickey's account. No charge." Schemer: a false fare from his own pocket, a planted entry in a record that holds. Fallbacks: Sheila; Pauline; the book on the counter with the pen on it.
- Darren's 22 pounds: states debt_darren.found, debt_darren.settled (the book's line changed by its keeper). Ghost: Ron collects; Darren holds him as Frank's man. Talker: front up in words, take what he hears, or terms with a sum. Schemer: part struck for Darren carrying a story Frank chooses. Fallbacks: Frank with Ron, Frank alone; an absent debtor struck for now. Failure opens Ian Megginson's night lodger (D03).
- Lee's 15 pounds: states debt_lee.found, debt_lee.settled by any payer by Friday. Ghost: Ron collects alone; or cash taken from his room unseen and told to Sheila as his payment, which she weighs (goods count only once Rita fences, rung 2). Talker: terms at the rank (5 pounds tonight, 5 each Friday), or his double loyalty put to him quietly (D23). Schemer: Frank Stathers told the debt is being collected; he pays it to keep his man (the lane's D23 brought forward); Sheila's book holds the payer and credits Stathers unless Frank tells her. Force: fists on the quay; a search after is force's aftermath. Fallbacks: Frank with Ron, Frank alone; with Stathers absent D23's week has him pay unasked. Failures open: lost fight, Ron offers to stand with him; Stathers refusing says Lee is the Widow's.
- The count: state the week's wash settled at the count. Ghost: never come; she washes the safe sum (decision 5). Talker: take, hold back, or push. Schemer: notes kept out of the tin (a thing, R10); fares no car drove through a driver's sheet is a candidate for the economy pass. Fallbacks: Sheila; Pauline; the book on the counter, nothing washed. Failure opens: Sheila names a front.
- The day shift's runner: state the fare paid or written off in the fare book. Ghost: Ron or a driver to the booked address later. Talker: the collar, then words. Schemer: his landlady told. The wait and the hurry are decisions; the parcel's lock is the constable's challenge, met as the carry's.
- Wednesday's minding job (Julie's door): state the door held while the rent man came. Ghost: send Ron, or the cab outside. Talker: stand and speak. Schemer: Dawn Pybus told before six that Julie is under Mickey's eye (Agar's office learns of it, RT2-07). Fallbacks: Julie; Doreen Harland; unoffered.
- Sheila's message: an appointment (B.8). Ghost: word back, or let it lapse (he comes to the office). Talker: meet him. Schemer: watch the caff first and learn his face from someone who holds it.
- S01, S06, N02, N04 hold no job of their own: S01 cannot fail and F1 carries its routes; S06 reads the night's deed; every talker and schemer way above is a talk act a pad reaches (N02, law 8); N04 is force's aftermath. N05's failures are the failure lines above. N06's ghost deed said to his face by minute 30 is F1 (Pauline's count on the air).
- Standard: every stage 1 job and beat has a state per step, a ghost, a talker and a schemer way, its traces, a two-deep fallback and an opening on failure said by a person who holds the cause; no stage 1 step needs Frank's face; the fastest route's pounds an hour at most twice the middle one's (set by 4b). Test: B: the regression cases in system-passes/adopt/03-story-routes.md section 4, each run twice from its save; the ghost bot (N06) finishes the span; S: job data carries the state, needs_face and style tags.
- Source: the story lane (SPINE-CARDS S01 to S05, S10, F1; scenes 02, 03, 04; SIDE-CARDS D03, D09, D23; CAST), read 30 Nov 2026; FOUNDATION C.3, B.5, B.8; G22, G25, G27, G29; data jobs and timetables (beat); depth audit 2b.7 (DEPTH-AUDIT.md, depth/adopt/A5); his decisions 5, 11, 12 to 16. Working: system-passes/adopt/03-story-routes.md.
- Status: decided (within canon, for him to overturn); lines and leads owed by the story lane (listed in the working file). Law 7. Rules: G25, G22, G27, G29, G26, G01, G03, G05, G08; R08, R09, R14, R17, R10, R05. Stage 1.

### GD-08 The catalogue of jobs and stories per act (count, kinds, givers)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G25.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G25.
- System pass (item 4, story routes): a step's state is the world fact that meets it (FOUNDATION C.3), so every step names its state, its needs_face flag and its keys tagged ghost, talker, schemer or force; a decision's answers are its routes (absence the ghost's, words the talker's, a set-up answer the schemer's), so no beat is left without three. The stage 1 cards are 3.5.8. Law 7. Rules: G25, G22. Stage 1. Source: FOUNDATION C.3; data/schemas.json jobs (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
- Standard: Three routes: lit quay quick and seen, dark yard slower, cab quickest and known Test: S: three routes each finish; H retellable
<<<NEW>>>
- Standard: Three routes: lit quay quick and seen, dark yard slower, cab quickest and known Test: S: three routes each finish; H retellable
- System pass (item 4, story routes): under his three routes the dark yard is the ghost's (and a go-between carrying it is the ghost's too: the man takes the envelope from whoever answers to "Mickey's", scene 03), the lit quay and the cab are the talker's (open, and a challenge met in words), and a cab on a booked fare to the last boat is the schemer's (the car is at the landing for a fare anyone can see); running from the constable is force. The envelope comes back empty whoever carries it (scene 03), so a route changes who the landing men hold came, never the money (pay set by 4b). Wednesday's night job is this carry on night three (the lane: "Wednesday, same again"); its quiet route is in 3.5.8. Law 7. Rules: G25, G22, G27. Stage 1. Source: story lane scenes 02, 03; SPINE-CARDS S03, S10; data/timetables.json beat (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
- Standard: DESIGN §4 Test: S: every outcome scripted
<<<NEW>>>
- Standard: DESIGN §4 Test: S: every outcome scripted
- System pass (item 4, story routes): each debt's steps are "found" and "settled" (the book's line changed by its keeper, by any payer); the debt book records who paid, and Sheila credits whoever she holds paid it. In stage 1 Darren and Lee carry the three routes (3.5.8); Lee's schemer is the lane's own third party, Frank Stathers, who pays to keep his man (D23); goods taken to a debt's value count only once Rita fences (rung 2), so a ghost's stage 1 take is cash, told to Sheila as a payment she weighs. Julie, Wayne and Iveson take their routes with the stage that plays them. Law 7. Rules: G25, G04, G03; R14, R10. Stage 1. Source: SIDE-CARDS D03, D23; SPINE-CARDS S05; NEW-STORIES N03, N04 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- Standard: ER-FIRST-01 to 04: control within 1.5 min, a verb with the hands within 3, a choice and a deed within 20, no 60 s without a choice or control, a deed said to his face by minute 30 (his decision 15 of 29 Nov) Test: H: first-hour run timed; S: control timing
<<<NEW>>>
- Standard: ER-FIRST-01 to 04: control within 1.5 min, a verb with the hands within 3, a choice and a deed within 20, no 60 s without a choice or control, a deed said to his face by minute 30 (his decision 15 of 29 Nov) Test: H: first-hour run timed; S: control timing
- System pass (item 4, story routes): for a quiet player the deed said to his face by minute 30 is F1, Pauline's count on the air to car two ("One fifty-two, by mine. Well."); Darren's debt falls on Tuesday morning, after minute 30, on decision 15's timing. A player who declines F1 meets his first such deed later, and the ghost bot records it as a finding. Law 7. Rules: G29, G28. Stage 1. Source: SPINE-CARDS F1 (read 30 Nov 2026); NEW-STORIES N06's gap.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
RULINGS on wip still carries advisor 386's older wording; the builder replaces that line from his stored answer.
<<<NEW>>>
RULINGS on wip still carries advisor 386's older wording; the builder replaces that line from his stored answer.
- System pass (item 4, story routes): stage 1's routes are written (3.5.8): every job and beat from the ferry to Wednesday night has its step states and a ghost, a talker and a schemer way with traces, fallbacks two deep and openings on failure; no stage 1 step needs Frank's face, so the ghost finishes the span (N06), and the stage 1 schemer runs on telling and weighing alone (G01, G03), so "the schemer does not work" now holds only for stages 2 and 3. Lines and leads are owed by the story lane. Law 7. Rules: G25, G22, G27, G29. Stage 1. Source: system-passes/adopt/03-story-routes.md (30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- Status: ruled for the route names (his ruling as the story lane stores it; the RULINGS line owed by the builder); the step and credit rule DECIDED within canon for him to overturn; working values from Monday's pass.
<<<NEW>>>
- System pass (item 4, story routes): the combination test above is an illustration; the stage 1 card (3.5.8) uses the story lane's own third party, Frank Stathers at the dock gate, who pays Lee's debt to keep his man (SIDE-CARDS D23; no brother-in-law is cast), and the ghost's stage 1 take is cash told to Sheila as a payment, since goods fetch nothing before Rita fences at rung 2 (3.5.4). A decision's answers are its routes. Law 7. Rules: G25, G03; R10. Stage 1. Source: SIDE-CARDS D23, CAST (read 30 Nov 2026).
- Status: ruled for the route names (his ruling as the story lane stores it; the RULINGS line owed by the builder); the step and credit rule DECIDED within canon for him to overturn; working values from Monday's pass.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- Parts that cite it (15): RT2-05, GD-03, WI-P02, 2.9.2, 3.5.7, 2.6.8, 3.5.5, RT-04, 3.1.4, 7.15, 3.1.3, 2.12.3, 3.1.1, 3.1.2, 3.3
<<<NEW>>>
- Parts that cite it (15): RT2-05, GD-03, WI-P02, 2.9.2, 3.5.7, 2.6.8, 3.5.5, RT-04, 3.1.4, 7.15, 3.1.3, 2.12.3, 3.1.1, 3.1.2, 3.3
- System pass (item 4, story routes): stage 1's fallbacks are named per job in 3.5.8, from the lane's own carriers: the landing's hand-over passes from the old firm's man to the van's man to Ron walking it down; the ask from Ron to the old firm's man at the door to the next ask night; the line in the book from Sheila to Pauline to the book on the counter; collections from Frank with Ron to Frank alone. Where the lane says no fallback is needed (scene 03 as written), law 7 still names one for the case play can make, and its lines are owed by the story lane. F1 needs none: at 9.16 on day one nobody can yet be removed by play. Law 7. Rules: G22, G25. Stage 1. Source: story lane scenes 02 to 04, SPINE-CARDS S02 to S05 (read 30 Nov 2026).
<<<END>>>

## 8. Changelog lines, status changes, for the advisor

Changelog:
- 2026-11-30 system passes (item 4, story routes): new part 3.5.8, stage 1's routes: every job and beat from the ferry to Wednesday night with step states, ghost, talker and schemer ways, traces, two-deep fallbacks and openings on failure; no stage 1 step needs Frank's face (source: story lane SPINE-CARDS S01 to S05, S10, F1, scenes 02 to 04, SIDE-CARDS D03, D09, D23; FOUNDATION C.3; G22, G25, G27, G29).
- 2026-11-30 system passes (item 4, story routes): 3.5.6 says a decision's answers are its routes and every step names its state, needs_face and tagged keys (source: FOUNDATION C.3; data/schemas.json).
- 2026-11-30 system passes (item 4, story routes): 3.5.1 maps the carry's ways onto his three routes; the envelope comes back empty whoever carries it; Wednesday's night job is the landing's night three, its quiet route confirmed with three amendments (source: scenes 02, 03; SPINE-CARDS S03, S10; timetables beat; DEPTH-AUDIT 2b.7).
- 2026-11-30 system passes (item 4, story routes): 3.5.2 gives each debt "found" and "settled" states; Lee's schemer is Frank Stathers (D23); a stage 1 ghost's take is cash (source: SIDE-CARDS D23; 3.5.4).
- 2026-11-30 system passes (item 4, story routes): 7.1 names F1 as a quiet player's deed said to his face by minute 30 (source: SPINE-CARDS F1; N06's gap).
- 2026-11-30 system passes (item 4, story routes): 7.17 records stage 1's routes written and the stage 1 schemer whole on telling and weighing (source: this file).
- 2026-11-30 system passes (item 4, story routes): G25's combination test marked an illustration, the stage 1 card using Stathers and cash; G22's stage 1 fallbacks named (source: SIDE-CARDS D23, CAST; scenes 02 to 04).

Status changes:
- 3.5.8: new, decided.
- 3.5.1, 3.5.2, 3.5.6, 7.1, 7.17, G22, G25: unchanged.

For the advisor: none. Everything here is settled within canon, his rulings and decisions; the money points go to 4b, the officer's stop rule to the justice pass, card 7's schemer way to the economy pass.

## 9. Final re-read

Each edit re-read for law (7 throughout), a "Rules:" line, stage 1, sources with date read, no number on screen, money marked set by 4b, plain words, British spelling, no em-dashes, no italics, no alcohol, gambling or children. Anchors: each OLD checked to occur once (apply_edits.py --dry, 30 Nov 2026).

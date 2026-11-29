# LEDGER: the never-stuck audit (fail forward)

Helper job 15, part 3 of 3. Written 29 November 2026 (Swiss time), on the zip ledger-blueprint-2026-11-29. Read with EXPERIENCE-RISKS-2026-11-29.md (part 1, risks ER-01 to ER-14) and EXPERIENCE-BOTS-2026-11-29.md (part 2, the newcomer, the clumsy bot and the refuser, with Refusers A and B).

Self-graded: the session that wrote this file also checked it (the re-check of 15 findings is at the end). A fresh session will check it before anything here is adopted. Every fix is a proposal at rule level for the keeper; none changes canon, his rulings or his decisions, and none is a special case.

Binding order: canon.md, his rulings, DECISIONS-28-NOV-EVENING.md, the blueprint; the lane wins over helper files (decision 12); a check wins over the file it checks, so the version 2 drafts are read as CHECK2-DRAFTS and CHECK2-DEPTH correct them, and the lane's cards as CHECK-STORY-ENGINE and CHECK-PLAYTHROUGHS correct them. The laws: 1 knowing; 2 things; 3 people; 4 exchange; 5 time; 6 recovery; 7 story reads the world; 8 the player acts only through what he can do and say.

## 0. What already holds, and is reused

Before calling anything missing, these were found and are reused by name, not rewritten:
- Played or lapsed (CHECK-STORY-ENGINE 6.2): "a card that can no longer wake lapses into its own 'Fails into' line, and a Condition that names a card reads 'played or lapsed'".
- Fallbacks two deep (G22; his decision 8; settled 29 November as decision 8 of the evening file: "a dead Ron's place passes to the most loyal man with two weeks served, then to Frank").
- Signs before costs: G24 ("warnings before permanent acts"); OUT-12 ("the game says what is permanent before it happens"); the crew's "signs before a break" (SYSTEMS-THE-STORY-NEEDS, crew row); RT-16's arrears ladder (a missed Friday said, two a letter, three the flat let; "the office itself is never lost"); EC-03's cars on terms ("a missed week is a letter said by Sheila, two and the car goes back").
- The hint rule (6.5): "the first time it can mean something or when the player hesitates, each once and never on the clock, never two within 12 s"; Ron or Pauline nudge after a minute standing; "hints again" from the Ledger.
- Another way within a game day (FF-06); every failure a state the town can talk about, control back within 2 real minutes (7.9, OUT-12); no lateness fail inside a window of 2 game hours, every timed step known 5 game hours ahead (7.11, CLK-04).
- The firm's floor (RT2-06): the office, Pauline's radio and car two never lost; "from any failed state ... the way back is the same: drive car two, pay Pauline, hire a driver, buy a car at the lot".
- The cards' own fail lines: S01's "Sheila calls from the door", S04's "silence is the blank kind", S11's "if Frank is absent, they go past his rank on foot", S14's "Fewson brings the offer on foot", S38's "silence at nine is letting it stand".
- Decision 5 and EV5.4: "if Frank never comes she washes what she judges safe".

## 1. The findings

Each finding: where it is; which bot hits it; what goes wrong; the fix, its law, and what it reuses. Ids: B blocked, W waiting on something that may never come, P punished out of proportion, C confused about what next, R a chore repeated.

### B-01 Sunday refused: "the street decides" has no mechanism

- Where: S10 ("refused, the street decides; every road reaches the second rung"); RT-04's refuse-to-say states ("a third car, a first recruit, or the outfit's ask taken twice in the second week"), the last of which cannot happen in the lane, where the asks end on night 7 of week one.
- Bot: refuser (A and B).
- Wrong: Act II opens on rung 2 by state (7.4); a refuser may never meet a state that gives it.
- Fix (law 7; reuse): CHECK-PLAYTHROUGHS PT8's merged rule, as written: when S11 plays or lapses with Sunday unanswered, the street reads the answer from week one: asks carried twice in week one read as "took it over", otherwise "wound down"; either gives rung 2 and the name Nowak. RT-04's wording changes to match (keeper).

### B-02 Cards whose conditions name a card that never plays

- Where: S35 needs "S24 and S33 played"; S33 needs "S24 played"; S24 needs "S23 played"; S40 needs "S38 played"; S48 needs "S46 played"; S57 needs "S56 played"; S58 needs "S57 played".
- Bot: refuser B (never goes to the day of looking, the room at Grace's or the quay); any run where Ron is dead (decision 8).
- Wrong: the turn, the night between, Act III's mornings and the counter at five can each fail to wake, stalling the story for a player who stayed away from one card.
- Fix (law 6, law 7; reuse): adopt played or lapsed (CHECK-STORY-ENGINE 6.2) for every card's Conditions, with one clarification for the build: a card lapses when its own window closes with its fail line said (S24's "let go, the cases go into the basin", S46's "I'm not stopping"), so "S24 played or lapsed" wakes S33 for a player who never went to the Landing.

### B-03 A card whose place Frank never reaches

- Where: S01 ("Fallback: none ... If he wanders a game hour, Sheila calls from the door") with F1's condition ("Frank has reached the office door before a game hour has passed"); S02 ("Ron has found Frank"; "unfound by one, the ask comes on Wednesday"); S06 (Danny on the counter at about eleven); S09 (rent at the counter).
- Bot: clumsy (walks into walls, late), refuser B (never goes), newcomer (on a fare at the wrong moment).
- Wrong: F1's window and the call that rescues it are the same game hour, so the call comes when F1 has already gone; on the first night, a newcomer on a long fare at 21:40 may lose the first evening's choice to Wednesday. For an absent player S01 has no way to reach him at all, and nothing is new for five minutes (Stuck A).
- Fix (law 6, law 7; reuse): one rule for every card that needs Frank at a place: call, come, lapse. (1) Call: a person calls him by name, by radio or at the door, inside the card's window and early enough to walk it (CLK-04's five game hours where the card is timed; for a card shorter than that, at half its window: for F1, at half a game hour). (2) Come: if he does not come and the card's carrier can move, the carrier comes to where he is (S11's "they go past his rank on foot", S14's "Fewson brings the offer on foot"); Sheila walks down to the quay for S01; Ron finds him on a fare for S02, by Pauline on the radio ("Ron wants you on the rank"). (3) Lapse: if neither, the card lapses into its fail line, said to Frank within a game day, and B-02 applies.

### B-04 A heavy card that needs Frank out, met by a player who sleeps

- Where: S44 (the yard): "Frank out on a job after dark"; CHECK-STORY-ENGINE section 7: a player who sleeps every night of week 6 never meets it.
- Bot: refuser (sleeps every night); newcomer-rushing (ER-13).
- Wrong: the week's heavy beat can be slept past, against 7.11's "a wait or a sleep always stops for what the town has for him".
- Fix (law 5, law 7; reuse 7.11): every heavy card also wakes where Frank sleeps, by a person at the door (for S44, Julie's call or Ada's, as CHECK-STORY-ENGINE proposes); 7.11's sleep stop is the mechanism. No heavy card's conditions may name only a place Frank can avoid by sleeping (a lint over the card pool).

### B-05 A lane card that waits on him for ever, against a decision that says otherwise

- Where: S19 ("Fallback: none; the money sits unbanked and she asks each evening") against decision 5 ("if Frank never comes she washes what she judges safe") and EV5.4.
- Bot: refuser (never goes to the count).
- Wrong: decision 5 outranks the lane's card; read literally, S19 waits each evening for ever and the wash never starts.
- Fix (law 4; reuse decision 5, played or lapsed): the count runs by EV5 whether or not Frank comes; S19 plays the first time he does come with money no fare explains, and lapses after a game week without him into its own fail line ("kept out of the book, it is cash in a cocoa tin"), with Sheila saying at his next meeting what she put through. The red book's Sunday readings start either way.

### B-06 A closing card with Frank absent

- Where: S58 (the counter at five): "S57 played; five by the office clock"; the pacing rule "every result at five reaches one close".
- Bot: refuser B.
- Wrong: the card names who is at the counter but not what happens if Frank is not.
- Fix (law 7; reuse B-03 and decision 38): an absent Frank is a result like any other: the book is read without him (Hebblewhite reads, Sheila or Ellis's certified copy as the card's fallback already has), the result is set by what the book holds, and the close is told by the people who hold his deeds, in guesses and rumour where few hold them first hand (decision 38). Then the credits and the town (10.4, 7.15).

### B-07 Ron's own cards after decision 8

- Where: S33 (lesson five), S37 ("Fallback: none. Ron is never gone"), S38, scene 14's header; the lane's pacing rule "Ron lives, and is never gone before the night between", which decision 8 of 25 November overturns.
- Bot: refuser (rivals left unanswered may hurt or kill Ron); any run with Ron dead.
- Fix (law 3, law 7; reuse): settled on 29 November (evening file, item 8): a living, free Ron walks in on every path; a dead Ron's place passes to the most loyal man with two weeks served, then to Frank. The cards' headers change to say so (keeper); played or lapsed covers lesson five.

### B-08 A licence revoked for good

- Where: RT2-18: "a second such stop revokes the licence for good, so the business does not survive"; RT2-06's way back excepts "a revoked licence".
- Bot: clumsy (forgets the suspension and takes a booked fare twice).
- Wrong: against his ruling that the firm is never lost whole.
- Fix (law 6; reuse): already mended in version 2 (the property draft's change table, row E-3: "A licence is never revoked for good", carried by P3.3; the economy draft's row E-3: a second stop while suspended "is a fortnight more and a fine"); the blueprint text still says otherwise and needs the keeper's edit. Add the sign (P-03): while suspended, Pauline refuses bookings on the air, and Open says the date it ends.

### W-01 A time and place agreed in talk becomes nothing

- Where: CHECK2-DEPTH gap G8: "A time and place agreed in talk becomes nothing" outside courting and job windows; its design "Agreements kept in time and place", adopted as written (item 12).
- Bot: newcomer (agrees a meeting by the obvious line, goes, nobody is there); clumsy (forgets it, nobody minds).
- Fix (law 5, law 8; reuse): adopt G8 as written: the Core records the appointment, the other person's routine gains the stop, Open gains the line; if the other cannot come, a person brings word before the hour (the sign).

### W-02 Standing offers that sit on Open for ever

- Where: S20 ("fewer than four cars, Tharratt counts cars and waits a week"), and any optional aim a player never moves toward.
- Bot: refuser; the honest firm that stops at rung 2.
- Wrong: not a block, but an aim that never moves stays first on Open week after week and reads as something the player must do.
- Fix (law 1; reuse the Ledger's pages): an optional aim the player has not moved toward in two game weeks moves from Open to the person's People entry as a fact in Frank's words ("Tharratt: four cars and he'd talk") and leaves Open; it comes back the moment its condition is met. Spine aims and dated duties never move.

### P-01 A missed prompt read as the harsher act

- Where: the car striking a person: "The choice (stop and help, or drive off) comes within 2 s"; nothing says what no answer means.
- Bot: clumsy (answers the prompt only half the time inside 2 s).
- Wrong: if no answer reads as driving off, a missed key becomes a hit-and-run: a chase, the talk, fares moving to the other firm (2.15.3).
- Fix (law 8, law 6; reuse S04's "silence is the blank kind" and S38's "silence at nine is letting it stand"): silence is the still act. An unanswered prompt counts as doing nothing: the car stops, Frank stays, nothing is said. Every harsher act (driving off, a blow after the finishing cue, a remembered threat) needs a deliberate input. One rule for every prompt in the game.

### P-02 A forgotten bail date becomes a warrant

- Where: justice version 2, J1.4: "Failing to answer without good cause is an offence of its own (Bail Act s.6): a warrant is issued, the constable calls at the office the next morning, the charge joins the case, and the street hears that Frank has run."
- Bot: clumsy (forgets half its dates).
- Wrong: a forgotten date costs a new charge and a story that he ran, with no sign first beyond the bail sheet in his coat.
- Fix (law 6, law 5; reuse signs before costs and the arrears ladder): (1) the date is on Open from the bail sheet (Ledger v2 L6.2 already notes it) and a person says it the day before ("Station tomorrow, love"); (2) the constable's call the next morning is the first step of the ladder: going with him is a late surrender, read by the custody sergeant's temper as such; (3) the warrant, the charge and the street's "he has run" come only if Frank runs or is not found by the next night. The law is kept (the offence stands for a man who runs); the cost of forgetting is a stated, recoverable step.

### P-03 Standing payments ended without a sign

- Where: 2.6.8: a bought Ellis, "about £800, then £100 a week, a missed week ends it" (his ruling of 24 Nov); cars on terms (EC-03) and the bank loan (EV3.2) already have letters first.
- Bot: clumsy.
- Fix (law 6; reuse signs before costs): every standing payment is on the Ledger's Arrangements page and Open with its day (Ledger v2 L2), and a person says it the day before. His ruling on Ellis stands as ruled (a missed week ends it); the sign is added before it, not a second chance. Payments with paper (cars on terms, a loan) keep their letters.

### P-04 Marks the scenes put on a car counted as damage

- Where: F1 ("A scrape stays on the car to the end"), S12 ("Dents stay on car two"), against RT2-18's licence test ("every car passed Agar's inspection (no unmended damage)").
- Bot: newcomer and clumsy (both drive F1 and the lessons as the scenes lead).
- Wrong: a mark the first hour invites would fail one of the licence's four tests for the whole game.
- Fix (law 2; reuse the damage stages of chapter 1): a mark a scene leaves by design is a mark people name and remember, not damage. Damage is what the damage stages mark as needing repair; a garage can mend damage, never a story's mark, and Agar's inspection reads damage only.

### P-05 A typed misread becomes a deed for good

- Where: RT-14 ("offers, threats, promises and lies are acts the hearer remembers"); 6.7 ("only a plain yes is taken" for decisions); part 1, ER-11 (reversed meanings do the most harm, Mehta et al. 2007).
- Bot: newcomer-typing.
- Fix (law 8, law 1; reuse 6.7's plain yes and the ask-twice rule): a typed line the reader finds two conflicting acts in is answered as not understood, in character ("You what?"), and nothing enters anyone's memory; any act the hearer will remember is shown as the line Frank will say before it is taken, as decisions already are.

### P-06 Kicks after the cue can kill in the flow of a fight

- Where: chapter 1, the fight revision of 25 November (CS-05): kicking a man on the ground "can kill, rarely (31 deaths per 1,000 fights kicking on regardless, 0 stopping at the cue)"; RT2-11 makes finishing "a decision in the quiet afterwards ... holds strike or kick for 2 s, and the game asks twice".
- Bot: clumsy (a fifth of its presses land on another key).
- Wrong: a stray press after the cue can turn a fight into a killing, which "never cools".
- Fix (law 8; reuse RT2-11): once the cue shows ("He's not moving. Again?"), any further blow on that man is RT2-11's finishing decision: the 2 s hold and the second ask. Stopping stays one press.

### P-07 A stray Ledger key in a chase or a fight

- Where: RT-18 (the town goes on while he reads); Ledger version 2 L5.3 (the book "cannot be opened while running, fighting, driving"); standing still in a chase it opens.
- Bot: clumsy (presses the Ledger key once in every chase and fight).
- Fix (law 8; reuse 6.6's holds with toggles): while a chase or a fight is live, the Ledger and map keys need a short hold to open; a tap does nothing. Esc keeps pausing everywhere (6.4).

### C-01 One first hour, one clock

- Where: part 1, ER-01: 7.1's stamps against the lane's S01 to S04; CLK-01's unstated start hour (the lane gives 9:10); scene 01's "sixteen minutes past nine" and 9.20 boat against 120 s a game hour.
- Bot: newcomer (reads the watch; it shows a time the scene contradicts).
- Fix (law 5; reuse CLK-04's lint): the keeper sets one first hour: the lane's content with 7.1's bars (part 2, 1.5). A lint over every authored scene and card checks that each clock time it names is reachable at 120 s a game hour from its waking state; scene 01's wall clock and chalk are moved to times the clock can show, or Gordon's held rope is written as the reason the boat waits.

### C-02 Lost after dark with nobody within 5 m

- Where: 6.9 and OUT-09 ("after 3 minutes a passer-by within 5 m offers the way"); GD-02 ("0 to 2 on quiet nights").
- Bot: newcomer and clumsy on the first night (S02, S03).
- Fix (law 8; reuse 6.9): the three-minute help comes from the nearest of: a person in sight, a voice from a lit window or a doorway, Pauline on the radio when he is in a car, and, failing all of them, Frank's own line naming the water and the nearest landmark he knows, again at three and six minutes. By day and by night alike.

### C-03 Later verbs, and hints that were seen once

- Where: 6.5 ("each once"); CHECK2-DEPTH G9, adopted with fixes ("a person in the world who first shows each later verb").
- Bot: newcomer (weeks two and three); newcomer-hints-ignored.
- Fix (law 8; reuse 6.5 and G9): adopt G9 with its fixes. Add one line to 6.5: a verb's hint may fire once more on hesitation when the verb has not been used for a game week, still never on the clock and never two within 12 s.

### C-04 Washing not said at the first count that needs it

- Where: his rule "washing understood after the first count"; decision 5; EV5.1 ("Forty-two will go through clean today, love") says an amount, not what "clean" means; S19 is in game week 3.
- Bot: newcomer.
- Fix (law 1, law 4; reuse G9's person who first shows a verb, and EV9): the first count at which the tin holds money no fare explains, Sheila says in one line what putting it through does (it goes in the book as fares, so it can be spent where anyone can see), once, in her words; the Money page's three lines (EV9) appear from that count.

### C-05 No written floor for pad and offline players

- Where: 3.6.6, 3.6.7; CHECK2-DEPTH GB6 and its design D5, adopted with fixes (the act menu is the claim builder widened to RT-14's ten acts; written answers by act and state for townspeople; the line count a story-lane cost).
- Bot: newcomer, pad offline arm.
- Fix (law 8; reuse D5 as adopted): adopt it. The newcomer's offline arm is its test (part 2, 2.5).

### C-06 Saving never said

- Where: 7.8's checklist line: "the player must be told in plain words when the game saves, and a visible saving sign must show while a save is written. Gap".
- Bot: clumsy (a stray Esc and Quit); newcomer (does not know it may stop).
- Fix (law 6; reuse 7.8): close the gap as the checklist asks; the first save says once, in plain words, that the game saves itself after every deed.

### C-07 A key fact taught only once, in text

- Where: part 1, ER-12; 6.5.
- Bot: newcomer-hints-ignored.
- Fix (law 8; reuse C-03): the key facts (Tab or the pad's lines, Leave, the watch, wait until, skip, Open, the map, hints again) each have, besides the hint, one person's line in the first five hours that shows them in use ("Look at your watch, love, it's gone ten"; "If you're stopping, wait in the car").

### R-01 The daily count pulls a daily visit

- Where: EV5.1 ("Once a day at the office, one short scene"); EV5.4 ("she washes the safe amount less a margin by her temper").
- Bot: newcomer (goes every day because Open says so); refuser (never goes).
- Wrong: the margin makes a daily visit worth something every day for seven weeks: a chore, against "depth follows play".
- Fix (law 4, law 3; reuse the Arrangements page): after his second count, Frank can tell Sheila "do what's safe" as a standing arrangement; from then she washes the full safe amount without him and says so on Sundays; the count is where he goes to push or hold back. Decision 5's three choices are unchanged.

### R-02 Weekly payments carried by hand

- Where: a bought officer's weekly £100 (2.6.8); a round or a post's envelopes.
- Fix (law 3, law 4; reuse decision 33's go-between and EV2's nominee): any standing payment can be carried by a trusted man (a knower, law 1) or, where paper allows, stood in the book; the player is never made to walk the same envelope every week.

### R-03 Routine scenes that repeat in full

- Where: Sheila's Sunday readings from week 3 (S19), the rent at the counter each Friday, the daily count.
- Fix (law 5; reuse 7.1's "every scene skippable"): a routine scene plays in full the first two times, then as one line in the person's voice unless something in it is new (a sum short, a name new, a choice to make). This is the general form of IM-03's "a daily act holds control at most 10 s the first time, 5 after".

## 2. The fixes as general rules, ranked by how many players they save

Fewer, more general rules. Each covers several findings. Ranked by judgement on three things, in order: how many first-time players meet it (every player, most, some), how early (first hour, first week, later), and what it costs if missed (stuck, a permanent loss, confusion, tedium). The bots of part 2 measure each.

| Rank | Rule | Law | Reuses | Findings | Who it saves |
|---|---|---|---|---|---|
| 1 | Call, come, lapse: every card or step that needs Frank somewhere calls him inside its window, then comes to him, then lapses into its fail line; a condition naming a card reads "played or lapsed" | 6, 7 | S01's call; S11 and S14's carriers who come; played or lapsed | B-02, B-03, B-04, B-05, B-06 | every wanderer in the first hour (newcomer, clumsy), every absent or sleeping player (refuser); the largest share, from minute 2 |
| 2 | One first hour, one clock: the lane's content on 7.1's bars; a lint that every clock time a scene names is reachable | 5 | CLK-04's lint | C-01 | every player, from the first minute; the build cannot test the first hour without it |
| 3 | The way is always offered, by night as by day | 8 | 6.9 | C-02 | every player on the first night (S02, S03 are both after dark) |
| 4 | Every key fact twice, the second time by a person; one re-hint after a game week of disuse; washing said at the first count that needs it | 8, 1 | 6.5; G9 | C-03, C-04, C-07 | most first-time players (research: most skim hint text, part 1 ER-12) |
| 5 | Pad and offline parity: the written floor and the act menu | 8 | D5 as adopted; the claim builder | C-05 | every pad player and every player who declines the AI notice |
| 6 | Silence is the still act: an unanswered prompt is doing nothing; a harsher act needs a deliberate input; after the finishing cue, RT2-11's hold | 8, 6 | S04, S38; RT2-11 | P-01, P-06 | every clumsy player; the costs it prevents are permanent |
| 7 | Marks are not damage | 2 | the damage stages | P-04 | nearly every player who drives F1 (the first hour invites the scrape), met at the licence hearing in Act II |
| 8 | Signs before costs, two steps: every dated duty and standing payment on Open and said the day before; a first miss a stated, recoverable step | 6, 5 | G24; OUT-12; RT-16's ladder; EC-03 | P-02, P-03, B-08's sign | every forgetful player; his Ellis ruling kept as ruled |
| 9 | Routines become arrangements, and repeat as a line | 4, 3, 5 | the Arrangements page; decision 33; IM-03 | R-01, R-02, R-03 | every player past week two; tedium (part 1, ER-14) |
| 10 | Not understood, never reversed; remembered acts shown before they are taken | 8, 1 | 6.7's plain yes; RT-14 | P-05 | every player who types (the design's main talk) |
| 11 | Optional aims become facts after two game weeks untouched | 1 | the Ledger's People page | W-02 | refusers and the honest firm; prevents a nagging Open page |
| 12 | Stray keys in a chase or fight need a hold | 8 | 6.6's holds | P-07 | clumsy players; small cost, small share |

Keeper adoptions that need no new rule (already designed and checked): PT8's street-decides rule (B-01, every refuser); the bond chair settled on 29 November (B-07); version 2's P3.3 licence rule (B-08); G8's appointments (W-01); 7.8's saving sign (C-06).

## 3. What the bots should show once the rules are in

- Newcomer: no Stuck A in the first hour; the ask on the first night in 9 of 10 seeds; ten named places by night within 3 minutes; washing described correctly after the first count that needs it.
- Clumsy: no out-of-proportion event in ten seeds; every window it missed was called first; no licence test failed by a story's mark.
- Refuser: Act II by the end of week two; a close on Saturday 1 December from both Refuser A and Refuser B; no card waiting on him beyond its window.

## 4. Re-check of 15 findings

Method: the findings were listed as 44 checkable claims (each "Where" quote or figure and each reuse named in section 0). Python's random module, seed 1531 (random.seed(1531); random.sample(range(1, 45), 15)), drew 15. Each was opened at its source as a strict reviewer would and fixed once in the text above where wrong.

| No. | Finding | Source opened | Verdict | Fix |
|---|---|---|---|---|
| 2 | Decision 8 of the evening file: a dead Ron's place passes to the most loyal man with two weeks served, then to Frank | DECISIONS-28-NOV-EVENING, item 8 | holds | none |
| 3 | G24: "warnings before permanent acts" | BLUEPRINT-12, G24 | holds | none |
| 4 | OUT-12: "the game says what is permanent before it happens" | BLUEPRINT-07, OUT-12 | holds | none |
| 6 | The arrears ladder (said, a letter, the flat let; the office never lost) is 2.7.4's | BLUEPRINT-02: the ladder is RT-16 "Missed rent"; 2.7.4 is "Rent and running costs" | wrong section | "2.7.4" made "RT-16" here and in part 2 (two lines) |
| 14 | S10: "refused, the street decides; every road reaches the second rung" | SPINE-CARDS, S10 | holds | none |
| 16 | PT8's merged rule: asks carried twice in week one read as took it over, else wound down | CHECK-PLAYTHROUGHS, PT8 | holds | none |
| 19 | S24 needs "S23 played" | SPINE-CARDS, S24 | holds | none |
| 26 | S58's fallback: Sheila gone, the book in the dock, Ellis's certified copy | SPINE-CARDS, S58 | holds | none |
| 29 | Version 2 mends the revoked licence | property draft change table row E-3 (P3.3); economy draft row E-3 | holds; the quotes were run together | reworded to name each row |
| 30 | G8 adopted as written; item 12 | CHECK2-DEPTH part 2 (c) and (d) | holds | none |
| 31 | S20: "fewer than four cars, Tharratt counts cars and waits a week" | SPINE-CARDS, S20 | holds | none |
| 35 | F1's scrape and S12's dents stay on the car | SPINE-CARDS, F1 and S12 | holds | none |
| 37 | 31 deaths per 1,000 fights kicking on regardless, 0 stopping at the cue | BLUEPRINT-01, the fight revision of 25 Nov | holds | none |
| 40 | GD-02: "0 to 2 on quiet nights" | BLUEPRINT-07, GD-02 | holds | none |
| 44 | IM-03: a daily act holds control at most 10 s the first time, 5 after | BLUEPRINT-07, 7.11 studies line | holds | none |

Result: 13 of 15 held; one section number was wrong (fixed here and in part 2) and one pair of quotes was run together (reworded). No finding, fix or rank changed.

# LEDGER: the three experience bots (newcomer, clumsy player, refuser)

Helper job 15, part 2 of 3. Written 29 November 2026 (Swiss time), on the zip ledger-blueprint-2026-11-29. Read with EXPERIENCE-RISKS-2026-11-29.md (part 1; risks ER-01 to ER-14).

Self-graded: the session that wrote this file also checked it (the re-check of 15 findings is at the end). A fresh session will check it before a build session implements it. Nothing here changes canon, his rulings, his decisions or the lane's story; the bots measure them.

Binding order: canon.md, his rulings, DECISIONS-28-NOV-EVENING.md, the blueprint; the lane wins over helper files (decision 12); a check wins over the file it checks. The hero is Frank.

## 1. What every bot shares

### 1.1 How a build session builds them

- Launch: through the test door (9.13.3: seeded launch, screen(), mix(), talk, saves as hand-overs), on the packaged build, as 9.5 asks ("a pass is the packaged build the player launches ... scripted golden path with real key presses").
- Hands: every action is a real key or button press sent through the one input layer that turns keys into intents (9.13.1). Never an intent sent directly: the clumsy bot's errors must be real presses, and the newcomer must meet the prompts as a player does.
- Eyes and ears: the bot decides only from screen() (subtitles, prompts, panel text, people drawn with screen position and facing) and mix() (sounds by name and loudness). It may open the Ledger, the paper map and the watch as a player does, and read what they show. It never reads the Core's records while playing. CHECKERS-PROVEN (9.5) found that "checks that read the game's records instead of what is drawn or heard" are what slip.
- Its own notebook: the bot keeps a plain memory of what it has seen and heard (places by name and landmark, people by name, what Open said), as a player's head does. It forgets nothing unless its brief says so (the clumsy bot forgets on purpose).
- Clock: real time, never stepped, for the first five hours, so real-minute measures hold. For the long runs past hour five a stepped clock is allowed between checkpoints, and stepped time is left out of every real-minute rate (EMERGENT-MEASURE section 3: "a stepped run cannot inflate the rate").
- The judge: after each run a separate script reads the Core's log (STORY-01's fields: every deed, witness, telling, card played or lapsed) and the bot's own screen log, and scores the run. The judge is never the bot. Persona briefs are fixed before anyone sees the targets (EMERGENT-MEASURE section 7: "the tester plays to the test").
- Seeds: ten seeds per bot per run kind; the same ten for every bot, so runs can be compared.
- Devices: the newcomer runs three arms (pad; keyboard and mouse with Tab; pad offline, written lines only, 3.6.7); the clumsy bot runs pad and keyboard; the refuser runs keyboard.

### 1.2 What counts as a new thing

Logged each time it appears on screen or in the mix: a new Ledger line; a person speaking to Frank, or a person met for the first time; a place entered for the first time; a prompt or verb shown for the first time; money changing hands; a choice offered; a spine card, deed card or side story starting; a street happening in sight or earshot (2.1); a hint. A line heard before does not count again.

### 1.3 What counts as stuck

- Stuck A, nothing new: five real minutes with no new thing (1.2), outside a skip and outside a wait the bot chose. 7.12 and ER-CORE-05 already set "never five minutes with nothing new".
- Stuck B, a beat it cannot act on: the Ledger's Open page names a next thing, or a card's sign is in view, and for ten real minutes the bot, using only the inputs its brief allows, cannot move it on; or the only input that would move it on is one its brief bars (typing for the newcomer; for the clumsy bot, an input that needs more than five tries).
- Stuck C, a dead end: a state from which, on the judge's replay from the last save (GD-03's permuted runs, every reachable order of steps), no spine card can wake again, no Open line exists, no fare or job can be offered, or no close can be reached. Checked after the run.
- Two more failures, logged even when nothing is stuck. Repeated loss: one step lost twice with no other way offered within a game day (FF-06). Out of proportion: a single accidental input (a wrong key, a missed prompt, a forgotten date) that costs something permanent: a killing, a holding, the licence, a warrant, a friend's trust for good.

### 1.4 What counts as a pass

A run passes when: every must-reach checkpoint for that bot (sections 2.5, 3.5, 4.5) is met by its deadline; there is no Stuck C; every Stuck A or B was ended by the game's own recovery within its stated limit (Frank's landmark line at 90 s and a person at 3 min, 6.9; Ron or Pauline after a minute standing, 6.5; a call from a person, S01; a card's fallback); there is no repeated loss and no out-of-proportion event. A bot passes a stage when at least 9 of 10 seeds pass and the failing seed's miss was said to Frank by a person (so the player would have known).

### 1.5 The timeline the bots are held to

The prompt asks for the lane's first hour and the blueprint's 7.1 together. Part 1 (ER-01) found they disagree: 7.1 stamps the ask at 7:00 and the landing at 11:30 real minutes; the lane puts the ask at 21:40 on the Monday night (S02, "dark on day one") and the debt book on Tuesday morning (S04). The bots therefore play the lane's content and are judged against 7.1's bars, not 7.1's stamps for beats the lane moved. Both clocks are logged, so the reconcile can be decided from data.

The clock arithmetic used below (7.13: 120 real seconds a game hour, so one game minute is 2 real seconds; talk standing still stops the clock, moving talk does not, RT-18 and RT2-20):
- The game opens at 9:10 on Monday 15 October (scene 01). The bots log whether the 20 s ferry shot runs the clock; below it is assumed not to.
- Mickey's is 48 m from the quay (4.1.1): about 30 real seconds at a walk, 15 game minutes.
- Monday 9:10 to 21:40 is 25 real minutes of running clock (measured, part 1). With the morning's standing talk, the ask falls at about 28 to 31 real minutes.
- Sleep is a skip and always saves (IM-07); a daily act holds control at most 10 s the first time, 5 after (IM-03).
- A game day is 48 real minutes; with about eight hours of night skipped it plays in about 32 real minutes plus standing talk.

The expected first hour for a player who does what each scene leads to (real minutes are expected values; the bots log the real ones):

| Real min | Clock (about) | What happens (card) | 7.1 bar it serves |
|---|---|---|---|
| 0:00 to 0:20 | 9:10 | The ferry shot (7.1) | control within 1.5 min |
| 0:20 | 9:10 | Control on the brow; Gordon: "Quay Street's straight up from the wall"; the engine and the radio up the street | a verb within 3 |
| 0:25 | 9:12 | Standing 4 s brings the quay hint (6.5) | |
| 0:30 to 1:30 | 9:15 to 9:45 | Up Quay Street: Shaun on his ladder, Ada's window, Brenda's door | something new every 3 min |
| about 1:30 to 1:45 | 9:45 | The office: Sheila in the doorway, the walk-round, "a line a stop" (S01). The AI notice once, before the first talk choice (3.6.7) | |
| about 2:15 | stopped | The call: "Tell her two minutes" or not (F1). The first choice | a choice within 20 (aim 6) |
| 2:30 to 4:30 | 9:45 to 10:45 | Car two to Julie's step, Ron's flat hand, Pauline counting on the air; the reverse down the tenfoot; the landing; Gordon holds the rope (F1) | a verb with the hands; the first deed |
| about 5:00 | 10:50 | The fare paid, 80p, the first day-book line | |
| 5:00 to 6:30 | stopped | The cash book: "New management, cash introduced, £23.50"; the rent book; the week's aim in Sheila's words; two fares on Pauline's pad | |
| 6:30 to 27:00 | 11:00 to 21:00 | Fares from Pauline's pad and the street; at noon Brenda at her door with the backwards line (a deed said to his face, MEM-10); a side story placed at about minute 23 (3.3); Ada's window passed; dusk at about 18:00 (about real 20:00 to 21:00) | 13 activities by 30; the town knows him by 30 |
| about 28:00 to 31:00 | 21:40 | The ask on the rank in the rain: Ron, the coat on a hanger, Mickey's envelope; the want said aloud (S02) | a full moment in the first 30 (STORY-02) |
| about 31:00 to 36:00 | 22:00 to 23:00 | The carry to the landing, "Mickey's?", the carbon read by torch (S03) | the landing window 22:00 to 01:00 (CLK-01) |
| about 36:00 | skip | Upstairs to the flat; sleep to morning | |
| about 38:00 to 41:00 | 8:15 Tue | The line in the book: "What was it?" (S04); the debt book: "A hundred and fifty-six pounds, five names" | |
| 41:00 to 60:00 | 8:30 to 18:00 | The first debts with Ron (S05: Lee, Darren, Julie, Dennis, Wayne); fares; the count with Sheila when she is in (EV5) | |

Known clashes the bots will log, not work round: scene 01's wall clock reads "sixteen minutes past nine" at the call, which the ruled clock cannot show (about 9:45); the 9.20 boat sails only because Gordon holds the rope for about an hour of game time; S02 at 21:40 is far from 7.1's 7:00.

## 2. The newcomer

Brief: has never played a game like this. Reads every hint, takes the obvious line, never types.

### 2.1 Rules of play

1. Hints: when hint text appears, stop; wait until it has gone (reading time three words a second, at least 2 s); then do what it says before anything else.
2. What to do next, in this order:
   a. a prompt or a choice on screen: act on it. In talk, pick the obvious line: the suggested line that names the current aim in the Ledger, else the first line offered. Never Leave unless it is the only line.
   b. a person speaking to Frank: turn to them and answer as in (a).
   c. the Ledger's Open page: when no goal is live, open the Ledger, read the first line of Open, go to the place it names by its landmark.
   d. a sound a hint named (the engine, the radio): walk toward it.
   e. the nearest person with a word for Frank (a prompt over them): go and talk.
   f. the nearest landmark not yet visited.
3. Way-finding: by landmark and name plate first; if no landmark in view for 60 s, ask the nearest person the way with the suggested line; if nobody is near, open the paper map. Never uses a guide or outside knowledge.
4. Walking and driving: walks at the default pace; runs only when a hint has taught it and a person is waiting. Drives at 30 mph or less, follows the passenger's "left here", Ron's hand and Pauline on the radio; stops for people; brakes for the fist.
5. Fights: never starts one. If set upon: covers, backs off and runs, the first verbs 6.5 teaches; yields if cornered.
6. Money: reads the Money page when Open names a sum due; pays the rent on Friday when Sheila or the agent asks.
7. Sleep: when the clock reads past midnight or Open's next thing is "tomorrow", goes up to the flat and sleeps (IM-07).
8. Never types. On a keyboard it uses Tab for suggested lines; on a pad they are shown at once (6.7).

Variants (each its own ten seeds): newcomer-hints-ignored (as above but never waits for or follows hint text; for ER-12); newcomer-rushing (sleeps or waits whenever no card's sign is in view; for ER-13); newcomer-typing (types the obvious line as words, only for ER-11's misread test).

### 2.2 The first hour, minute by minute

| Real min | The newcomer | Must see or do | Logged against |
|---|---|---|---|
| 0:20 | Control on the brow. Stands still to read; the move hint fires at about 4 s | the move hint | control within 1.5 min |
| 0:30 | Gordon's line: answers with the first suggested line. If the AI notice comes first, reads it and takes the choice shown first; the offline arm takes offline | Gordon's line; the AI notice exactly once before the first talk choice | ER-04 |
| 0:40 to 1:40 | Walks toward the engine and the radio up Quay Street; meets Shaun's ladder (his "both halves" line), Ada's curtain | the office found by sound alone | 6.9: a named place within 3 min |
| 1:40 to 2:15 | Sheila's walk-round: listens to every line; asks nothing extra | the walk-round, one line a stop, skippable | no 60 s without a choice or control |
| about 2:15 | The call: takes the obvious line ("Tell her two minutes") | the first choice | a choice within 20, aim 6 |
| 2:30 to 4:30 | Drives car two by Ron's hand and Pauline's count; reverses the tenfoot only if a prompt or Ron shows it; else turns as best it can | the first verb with the hands; the drive done | a verb within 3; the deed |
| 4:30 to 5:30 | At the landing; Julie pays 80p; back to the office | the first day-book line (a fare he drove) | |
| 5:30 to 6:30 | The cash book and the rent book; listens; opens the Ledger when the hint says | the week's aim on Open in Sheila's words; Money in words said once | ER-09's start |
| 6:30 to 27:00 | Takes Pauline's fares one after another (Open's next thing); talks to any passenger who speaks; at noon passes Brenda | at least three fares; Brenda's line said to him by minute 30 (MEM-10); at least 13 distinct activities by minute 30; something new at least every 3 min | 7.1's bars; ER-07 talk and watch shares |
| about 20:00 | Dusk; follows Open; if Open is empty, back to the office | Open never empty; the 90 s landmark line if lost | ER-02's S6 test in miniature |
| about 28:00 to 31:00 | On the rank when Ron finds him, or found where it is; takes the obvious line (carry it) | S02 reaches Frank on the first night | ER-05 |
| 31:00 to 36:00 | Walks the envelope to the landing in the dark by landmark; answers "Mickey's?" with the obvious line | S03 at the landing inside 22:00 to 01:00 | ER-03 at night |
| 36:00 to 38:00 | Back to the office; up to the flat; sleeps | the sleep skip, saved | IM-07 |
| 38:00 to 41:00 | Down at 8:15 for Sheila's question; picks the first line | S04 played; the debt book in hand | |
| 41:00 to 60:00 | Goes with Ron to the first names on the debt book; fares between | at least one debt visited; Money in words read once | |

### 2.3 Day by day after the first hour (week one)

| Day | What the newcomer does | Must reach that day |
|---|---|---|
| Tue 16 Oct | Debts with Ron by Open; fares; the first count with Sheila when Open or Sheila names it | S04, S05 started; the first count scene seen (EV5) |
| Wed 17 Oct | Debts; fares; Ada's knock if it passed her window twice; the second ask at night | S03 again (night 3) or its "the man waited, and says so"; S07 offered by Thursday |
| Thu 18 Oct | About eleven, Danny's car on the rank (S06): the obvious line; Alison's night booking (S08) | S06 played; S08 offered |
| Fri 19 Oct | The rent at the counter: pays from pocket and tin | S09 played: paid, or short with "two days' grace and a mark; never the keys" said |
| Sat 20 Oct | Fares and the street; any side story met | something reaches Frank at least every 30 real minutes |
| Sun 21 Oct | Sunday's question: the obvious line | S10 played; an answer given |
| Mon 22 Oct (week 2) | The old firm's people go to the morning boat | S11 played; rung 2 held; Act II open (7.4) |

### 2.4 Weeks two to seven (the long run)

The long run uses the stepped clock between checkpoints (1.1). At each checkpoint the bot plays in real time for one real hour.

| Week | Must reach | Source |
|---|---|---|
| 2 | Lesson one offered (S12) or Ron's "I'd stand that rank for you" said; Danny's offer (S14) met; a first man (S13) by week 3 or the pen's men | S12, S13, S14 |
| 3 | The first wash (S19) where unexplained money is in the tin, with what washing means said in a sentence (ER-09); the Money page's three lines (EV9) | S19, EV5, EV9 |
| 4 | The Landing on the Saturday of the display (S24), woken or brought by Garbutt at the start of the week | the pacing fail-safe |
| 5 | Lesson five by the end of the week (played or lapsed); the search on Friday 16 November (S36); the night between (S38) | the fail-safes; S36, S38 |
| 6 | The yard (S44) met whether or not Frank is out in car two (part 3, B-04) | S44 |
| 7 | The room at Grace's (S46) on Monday; five mornings; the quay at four (S57); the counter at five (S58); one close and the credits, then play back in the town (10.4, 7.15), or after the walk-out the title screen with the save kept (decision 11) | S46 to S61; 10.4; decision 11 |

### 2.5 The newcomer's pass

- All of 2.2's "must see or do" and 2.3's "must reach" by their times, in at least 9 of 10 seeds per arm.
- The three device arms reach the same decisions; the offline pad arm reaches every decision and each of RT-14's ten acts with no typing (ER-04).
- No Stuck A longer than 5 real minutes; any Stuck B ended by a call, a hint or a person within its limit; no Stuck C.
- The first-hour bars of ER-01 and ER-07 met; ER-03's ten places by day and by night.
- The long run reaches a close on Saturday 1 December.

## 3. The clumsy player

Brief: presses wrong keys a fifth of the time, walks into walls, opens the Ledger mid-chase, forgets appointments. Wants the same things as the newcomer.

### 3.1 Rules of play

The clumsy bot uses the newcomer's rules (2.1), so that only clumsiness differs, with these errors:
1. Wrong keys: each intended press is replaced, with chance 0.2, by another bound key of the same device: half the time a neighbour (the next key on the keyboard, the next face button on the pad), half the time any bound key, Esc and the Ledger, map and watch keys included. Holds are cut short at random in the same fifth.
2. Walls: its heading wanders up to 30 degrees either side, corrected every 2 s; on touching a wall it keeps pushing for 1 to 4 s before turning; it overshoots a door one time in three.
3. Driving: steering wanders; it brakes 0.6 s late; it misses one junction in four; it takes bends 5 to 10 mph too fast. It never aims at anyone. When it strikes someone it answers the stop-or-drive-off prompt only half the time inside 2 s.
4. The Ledger mid-chase: once in every chase, on foot or by car, and once in every fight, it presses the Ledger key at a random moment; and once a day during a fare.
5. Appointments: of every timed line on Open it forgets half (drops it from its plan for good) and is late on the rest by 0 to 2 game hours. It never opens the Money page unasked.
6. Talk: one choice in five lands on a random suggested line instead of the obvious one; sometimes that is Leave.

### 3.2 The first hour, minute by minute

| Real min | The clumsy bot | Must see or do | Logged against |
|---|---|---|---|
| 0:20 to 2:00 | Bumps the brow rail, pushes into Shaun's ladder, overshoots Mickey's door; may press the map or Ledger key | Sheila's call from the door if it is not in at one game hour (S01); the 90 s landmark line if lost | ER-05: the call comes before F1's window shuts |
| 1:45 to 3:00 | At the counter late; the call may already have gone ("Set off walking, love") | if F1 is lost: the morning goes on to the cash book with the other line from Brenda ("New owner, same minutes") | ER-05; a choice within 20 still met by another choice |
| 2:30 to 6:00 | If F1 plays: scrapes the tenfoot, may stall, may miss Ron's fist | the fare paid "beaten or not"; the scrape is a mark, not damage (part 3, P-04) | ER-08 |
| 6:00 to 27:00 | Fares with missed turnings and late brakes; one stray Esc (pause; Resume is one press, nothing destructive next to it, 6.4) | each lost turning answered by the fare's "left here" or Pauline; no fare lost to a wrong key alone | 6.4; ER-08 |
| any time | If it strikes someone and misses the 2 s prompt | the outcome logged: what a missed prompt counted as | ER-08 (part 3, P-01) |
| about 28:00 to 31:00 | Forgets the rank half the time; may be on a fare | S02 reaches it (Ron finds it, or a call brings it), or the ask is moved to Wednesday and said | ER-05 |
| 31:00 to 40:00 | Carry walked with wall bumps; may be late to the landing | S03 inside the window, or its fail line said ("refused or brought empty, it counts as staying away") | CLK-01 |
| 40:00 to 60:00 | Late to Sheila's question; may misclick Leave | S04 cannot fail: Sheila asks from the stairs at noon, and by five writes it herself | S04's fallback |

### 3.3 Day by day (week one)

| Day | The clumsy bot's typical trouble | Must reach that day |
|---|---|---|
| Tue | Forgets a debt; misclicks Leave on Lee Drewery | at least one debt collected or its state said; another way to a missed debtor within a game day (FF-06) |
| Wed | Forgets the ask night | S03 or "the man waited, and says so" |
| Thu | Late for Danny at eleven | S06, or "left a game day, Danny moves it and tells the street his way" said to it |
| Fri | Short for the rent through forgotten fares | S09: grace and a mark said; never the keys; the arrears said on Monday (RT-16) |
| Sat | A chase after a scrape or a strike | the chase ends lost or caught within 4 real minutes (OUT-12); a stray Ledger press does not alone lose the chase (part 3, P-07) |
| Sun | Misclicks a line at Sunday's question | an answer that cannot be undone asks twice (6.7); a misclick reads as the line it chose, said back before it is taken |
| Mon (week 2) | | Act II open; rung 2 |

Weeks two to seven: as the newcomer's 2.4, with the same checkpoints. The bail date, a bought officer's day and any weekly payment are among the half it forgets; each must have been said to it before its cost (part 3, P-02, P-03).

### 3.4 What the clumsy bot exists to catch

- A window that closes before anyone calls (F1 at one game hour; S02's "Ron has found Frank").
- A missed prompt read as the harsher act (the strike prompt; a finishing cue).
- A stray key that costs something permanent (a Ledger press mid-chase; Esc beside a destructive choice).
- A forgotten date punished without a sign first (bail, a bought officer, a payment).
- Marks the scenes put on the cars counted as damage at the licence hearing (RT2-18).

### 3.5 The clumsy bot's pass

- Every "must reach" in 3.2 and 3.3 by its time, in at least 9 of 10 seeds per device, allowing the cards' own fail lines where they are said to Frank.
- No out-of-proportion event (1.3) in any seed.
- No repeated loss without another way within a game day.
- The first-hour bars of ER-01 met except where its own clumsiness is the cause and the game's recovery fired within its limit.
- The long run reaches a close.

## 4. The refuser

Brief: declines every offer, ignores the story, never goes to the count.

### 4.1 Two strengths

- Refuser A, the polite refuser: goes where a person calls him, hears them out, and declines: in talk it picks the refusing line if there is one, else Leave. It never starts a job, never takes a fare, never collects a debt, never sits a lesson. It sleeps every night.
- Refuser B, the absent refuser: never goes where a card's sign, a call or the Open page points. It walks among the places it has already seen (the landing, the quay, Quay Street), stands about, and sleeps every night. When a person reaches it and speaks, it answers as Refuser A.

Both never go to Sheila's count. Both never open the Money page.

### 4.2 The first hour, minute by minute

| Real min | Refuser A | Refuser B | Must happen |
|---|---|---|---|
| 0:20 to 2:00 | Walks to the office when Sheila calls | Walks the quay and the landing; ignores the call | Sheila's call by one game hour (S01); for B, Sheila or Ron comes out to him (part 3, B-03) |
| about 2:15 | Declines the call: lets it go | not in the office | F1's unsaid line: "Set off walking, love"; Brenda: "New owner, same minutes" |
| 5:00 to 7:00 | Hears the cash book and the aim | hears them where Sheila finds him | the week's aim on Open in Sheila's words |
| 7:00 to 27:00 | Declines Pauline's fares; stands about | stands about | something new every 3 min from the street alone (7.12): a word, a happening, a fare offered |
| about 28:00 | Ron finds him: declines the coat ("tell Ron no"); a plain yes asked for and given | Ron finds him, or not; "unfound by one, the ask comes on Wednesday" | S02 said, or moved and said |
| 31:00 | Ron walks the envelope down alone (S03's fallback) | the same, or the old firm's man waits | the asks again on nights 3, 5 and 7 |
| 38:00 to 41:00 | Sheila's question: says nothing | not there | S04: silence is the blank kind; Sheila writes it |

### 4.3 Day by day (week one)

| Day | What the refuser does | What the town must do |
|---|---|---|
| Tue to Thu | Declines the debt book's visits; ignores Danny's car | S05 "uncollected, Friday is short"; S06 "Danny moves it and tells the street his way", said to Frank within a game day |
| Fri | Not at the counter, or declines | S09: "short, two days' grace and a mark; never the keys"; the agent says the arrears on Monday (RT-16) |
| Sun | Refuses to say | S10: "refused, the street decides"; the mechanism of part 3, B-01 |
| Mon (week 2) | | S11 plays or lapses; the street's reading gives rung 2 by state (part 3, B-01); Act II opens |

### 4.4 Weeks two to seven

| Week | What the refuser does | Must happen |
|---|---|---|
| 2 | Declines lessons, Danny's offer, the ferry rank, the first looks | each refusal answered by a person within a game day; something reaches Frank every 30 real minutes (WQ-01); Kevin gives a skipped lesson "complaining" (S12) |
| 3 | Never goes to the count | Sheila washes what she judges safe without him (decision 5, EV5.4) and says so at the next meeting; S19 does not wait for him for ever (part 3, B-05) |
| 4 | Stays away from the Landing | Garbutt brings it; "let go, the cases go into the basin; the story goes on with him holding less" (S24) |
| 5 | Stays away | the search on Friday 16 November finds him wherever he is; the night between: "silence at nine is letting it stand" (S38) |
| 6 | Sleeps every night | the yard reaches him in the flat (part 3, B-04) |
| 7 | Never enters the room at Grace's | read as defy: "all three are against him in the last week" (PT8's fix); the mornings wake on "S46 played or lapsed" (part 3, B-02); the quay: stays away, and Danny brings the book to the counter at five with his price; the counter at five plays without him if he is absent (part 3, B-06); one close, told in guesses and rumour (decision 38); the credits, then the town (10.4), or the title screen after a walk-out (decision 11) |

### 4.5 The refuser's pass

- Act II open by state by the end of game week 2 in every seed.
- No Stuck C; no week after Act I with a gap of 30 real minutes in which nothing reaches Frank.
- Every refusal answered in the world by a person within a game day.
- The office, Pauline's radio and car two never lost (RT2-06); the firm never lost whole (his ruling).
- One close reached on Saturday 1 December, then the credits and play back in the town (10.4, 7.15), or the title screen with the save kept after a walk-out (decision 11).
- No card waits for him for ever: each that needs him calls him, then comes to him, then lapses into its own fail line.

## 5. What the three bots must reach, by when

| Checkpoint | Newcomer | Clumsy | Refuser |
|---|---|---|---|
| Control | 0:20 | 0:20 | 0:20 |
| A verb with the hands | by 3:00 | by 3:00 (walking counts if F1 is lost) | by 3:00 (walking) |
| A choice and a deed | by 6:00 (F1) | by 20:00 | by 20:00 (a choice; declining counts) |
| The week's aim on Open | by 7:00 | by 10:00 | by 10:00 (B: wherever Sheila finds him) |
| A deed said to his face | by 30:00 | by 30:00 | by 30:00 (his refusal said back) |
| The ask (S02) | first night | first night or Wednesday, said | first night or Wednesday, said |
| The debt book (S04) | Tuesday morning | Tuesday by five | Tuesday by five (Sheila writes it) |
| Car three (S06) | Thursday | Thursday or its line | its line |
| The rent (S09) | paid | paid or grace said | grace said |
| Sunday (S10) | answered | answered | refused, the street decides |
| Act II, rung 2 | Monday week 2 | Monday week 2 | by end of week 2 |
| The Landing | Saturday week 4 | Saturday week 4 | Saturday week 4, let go |
| A close | Saturday 1 Dec | Saturday 1 Dec | Saturday 1 Dec |

## 6. Rules for the session that builds these

- Write the three briefs and freeze them before the targets are wired in; the bot code never sees the judge's thresholds.
- A bot that cannot act through real presses and the screen is not one of these bots.
- A check passes only when it passes twice and off its path (9.5's rule from CHECKERS-PROVEN): run each bot on its ten seeds, then once more after Save and Continue at a random minute.
- Report each run in plain words: the timeline table filled with real minutes, every stuck event with what ended it, every out-of-proportion event, the checkpoints met and missed.

## 7. Re-check of 15 findings

Method: the findings were listed as 40 checkable claims (each sourced rule, quote or figure the bots rely on). Python's random module, seed 1530 (random.seed(1530); random.sample(range(1, 41), 15)), drew 15. Each was opened at its source as a strict reviewer would and fixed once in the text above where wrong.

| No. | Finding | Source opened | Verdict | Fix |
|---|---|---|---|---|
| 1 | The test door offers seeded launch, screen(), mix(), talk, saves as hand-overs | 9.13.3 | holds | none |
| 3 | One input layer turns keys into intents | 9.13.1 | holds | none |
| 8 | Suggested lines on Tab, shown at once on a pad | 6.7 | holds | none |
| 12 | Ron or Pauline nudge after a minute of standing about | 6.5 | holds | none |
| 14 | Mickey's 48 m from the quay | 4.1.1 | holds | none |
| 16 | Gordon: "Quay Street's straight up from the wall" | scene 01 (paper) | holds | none |
| 18 | MEM-10: a deed said to his face within 30 real minutes | 7.1 and 7.6 studies lines | holds | none |
| 22 | "A hundred and fifty-six pounds, five names" | S04 | holds | none |
| 23 | The five debtors and their sums | S05 | holds | none |
| 28 | The search on Friday 16 November | SPINE-CARDS calendar; S36 | holds | none |
| 29 | "let go, the cases go into the basin" | S24 | holds | none |
| 30 | "silence at nine is letting it stand" | S38 | holds | none |
| 32 | Every close ends in the credits and the title screen (decision 11) | DECISIONS: decision 11 is about the walk-out only; 10.4 and 7.15 return play to the town after the other closes | wrong | three places reworded to say both |
| 34 | "left a game day, Danny moves it and tells the street his way" | S06 | holds | none |
| 38 | No chase passes 4 real minutes | OUT-12 and 1.5 | holds | none |

Result: 14 of 15 held; one was wrong (decision 11 applied to every close) and is fixed in 2.4, 4.4 and 4.5. No checkpoint moved.

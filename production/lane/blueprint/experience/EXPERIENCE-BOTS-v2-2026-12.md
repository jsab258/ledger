# LEDGER: the experience bots, version 2 (buildable)

Queue item 5, step 5. 30 November 2026, Swiss time. Replaces helper/experience/EXPERIENCE-BOTS-2026-11-29.md (version 1) for every build session, under CHECK3-EXPERIENCE's verdicts (X-15 to X-24). The measures these bots take are blueprint 7.18 (EX-01 to EX-10); the rules they test are 7.18's rules 1 to 12. Building and running them is PC work (section 7 has the handover). Hours are estimates, never measurements.

Binding order: canon.md and RULINGS.md on wip; his decisions (JAFAR-DECISIONS-28-29-NOV, D1 to D18); the story lane's files (paper cards and scenes win over helper files, D11); the blueprint; this file. Where version 1 and this file differ, this file wins.

## 1. What changed from version 1, and why

| Version 1 | Version 2 | Source |
|---|---|---|
| Bots walk "by landmark and name plate" and drive by "left here", which screen() does not give | The test door draws places, name plates and the road ahead (section 2); no vision model | X-15 |
| "Through the test door, on the packaged build" | The stage's published browser build (9.13), whose door is window.LEDGER; the Unreal build gets its own door only when the port is planned | X-16 |
| Real time for the first five hours, ten seeds, every arm: about 860 real hours a stage | Real time only for the first hour's real-minute bars; the stepped clock elsewhere; three seeds an arm a stage, ten a release, every seed passing; unattended runs in parallel (section 4) | X-17 |
| Stepped stretches between checkpoints, bot idle: cards lapse unplayed | A stepped stretch counts only where no card's window opened inside it; else the window is played in real time | X-18 |
| Stuck C: "every reachable order of steps" from the last save | Job level: GD-03's permuted runs (five step states at most); spine level: the card pool's conditions checked against the saved state, no replay | X-19 |
| Refuser A's asks again on nights 3, 5, 7 after a plain no | A plain no ends Mickey's arrangement (S02), so no more asks; S11 "plays or lapses" (condition to read "answered, ignored or ended", for the story lane) | X-20 |
| "S03 again (night 3)" | The night-three ask is 2.9.1's, not S03 (no card plays twice) | X-21 |
| First wash at week 3 by S19's label | By state: the first count with money no fare explains; Act I runs unpaid (economy pass 4b), so week 2 or 3; the first count itself is in stage 1 (build-plan stories S06 and N01) | X-22; 6.2.4 |
| Week 6: S44 met whether or not Frank is out | S44 met, or its absence said to Frank within a game day (scene 15 wakes it only with Frank out in car two after dark; B-04 is the lane's to adopt) | X-23 |
| Measures read only the screen, yet a judge reads the log | The bot decides only from the screen; the judge may read the Core's log; each pass line in 7.18 says which | X-24 |
| A dead Ron's place passes to the most loyal man with two weeks served | No stand-in: Ron walks in at the night between only if the bond holds; otherwise, or if he is dead, the line falls on Frank | D12 |
| The old man shot through the arm | The Landing's first gun fires on every path, who is hit follows the night; the old man dies of his chest before Grace's | D14 |
| 7.1's stamps against the lane's timing, both logged for a decision | Settled: the lane's timing with every 7.1 bar (decision 15); both clocks still logged | D15 |

## 2. The door: what the bots see and press

The bots run on the stage's published browser build (9.13) through its test door, window.LEDGER: seeded launch, screen(), mix(), talk, the stepped clock, saves as hand-overs (9.13.3). The door gains five things, all "what is drawn" (a door change, cheap):

1. places(): every place sign, name plate, door number and landmark drawn this frame, each with its name as written on screen, its screen position, its distance band (near, middle, far) and whether it is lit. Only what a player could read on screen at that moment; nothing off screen, nothing behind a wall.
2. road(): in a car, the drawn road ahead to the next junction: its edges as screen lines, the junction's branches as screen directions, and obstacles drawn on it (a person, a car, a parked van) with screen position. On foot, the pavement edge and doorways in view.
3. control(): whether input currently moves Frank or picks a line (true or false), and whether the screen is a cut scene (X-07: "watched" is time with control false outside the pause menu).
4. Open, the map and the watch are read as a player reads them: by opening them with key presses and reading screen() panel text, never through a door call.
5. A screen log: every frame's screen(), places(), road(), control() and mix() summary written to the run's log at four frames a second, so the judge can score from what the bot saw.

What the door must never give: the Core's records, any person's holdings, card states, windows, scores, positions in world coordinates, or anything the player cannot see or hear. A bot that needs one of these is mended by drawing something on screen, never by widening the door.

Pressing: every action is a real key or button event sent into the page's one input layer (9.13.1): browser keyboard events for the keyboard arms, a stubbed Gamepad API device for the pad arms. Never an intent sent directly.

Why not a vision model: reading frames with a vision model is dear and slower than real time, and an agent's guess at feelings is unreliable (arXiv 2104.06220: its affect values "are not yet an accurate representation of the affective response of a real user", read 30 Nov 2026 through a helper's summary; experience/HEURISTICS-RESEARCH-2026-12.md), so every measure is a countable event; drawn places, plates and road give that without a vision model.

## 3. The bots

All bots share: they decide only from the door's screen calls (section 2) and their own notebook (what they have seen and heard: places by name, people by name, what Open said); they forget nothing unless their brief says so; they never read the judge's thresholds (the briefs are frozen before the judge is wired in; EMERGENT-MEASURE section 7, "the tester plays to the test").

### 3.1 The newcomer

Has never played a game like this; reads every hint, takes the obvious line, never types (version 1's rules 2.1 stand, with way-finding now from places() and road()).
- Hints: when hint text appears, stop until it has gone (three words a second, at least 2 s), then do what it says.
- What next, in order: a prompt or choice on screen (the obvious line: the suggested line naming the current aim on Open, else the first line; never Leave unless it is the only line); a person speaking to Frank; Open's first line when no goal is live, walking to the place it names by the name read in places(); a sound a hint named, by mix() loudness and side; the nearest person with a prompt; the nearest place in places() not yet visited.
- Way-finding: by places() first; with no named place of Open's in view for 60 s, ask the nearest person with the suggested line; with nobody, open the paper map. In EX-02's ten places (walked in the hints-ignored variant's runs) the newcomer neither asks nor opens the map, so the game's own 90-second line and three-minute offer are what it meets (X-03).
- Driving: 30 mph or less, following the passenger's "left here" and Pauline on the air (subtitles) against road()'s branches; brakes for anything on road() within the stopping distance; stops for people.
- Fights: never starts one; covers, backs off and runs; yields if cornered.
- Money: reads Money when Open names a sum due; pays the rent when asked.
- Sleep: past midnight, or when Open's next thing is "tomorrow", goes up to the flat and sleeps.
- Arms: keyboard and mouse with Tab; pad; pad offline (written lines only, 3.6.7), which also switches to live talk once from the pause menu at a random point in the first evening (EX-10, X-36).
- Variants (each run on one arm, keyboard, unless said): hints-ignored (never waits for or follows hint text; EX-02's key facts); rushing (sleeps or waits whenever no card's sign is on screen; EX-03, stage 2 on); typing (types the obvious line as words, first evening only, with the 50 reversal-risk lines fed in turn at talks with named people; EX-10).

### 3.2 The clumsy player

The newcomer's rules, so only clumsiness differs (version 1's 3.1 stands):
- Wrong keys: each intended press replaced with chance 0.2 by another bound key of the same device (half a neighbour, half any bound key, Esc, Ledger, map and watch included); holds cut short in the same fifth.
- Walls: heading wanders up to 30 degrees, corrected every 2 s; pushes 1 to 4 s into a wall before turning; overshoots a door one time in three.
- Driving: steering wanders; brakes 0.6 s late; misses one junction in four; bends 5 to 10 mph too fast; never aims at anyone; after a strike its hands do what they were doing for the 2 s half the time (so throttle held is driving off by rule 6, and its log records which).
- Ledger and map: one press at a random moment in every chase and fight, once a day during a fare.
- Appointments: forgets half of every timed line on Open (dropped for good) and is late on the rest by 0 to 2 game hours; never opens Money unasked.
- Talk: one choice in five lands on a random suggested line, sometimes Leave.
- Arms: pad; keyboard.

### 3.3 The refusers

- Refuser A, the polite refuser: goes where a person calls him, hears them out, declines (the refusing line if there is one, else Leave); never starts a job, takes a fare, collects a debt or sits a lesson; sleeps every night.
- Refuser B, the absent refuser: never goes where a card's sign, a call or Open points; walks among places already seen and stands about; sleeps every night; when a person reaches him and speaks, answers as Refuser A.
- Both never go to Sheila's count and never open Money: when Sheila calls them to the count, Refuser A goes, hears her and declines in person; Refuser B does not go. Arm: keyboard.

## 4. The run budget

### 4.1 Clock and seeds

- Real time only for the first hour of each New game run (7.1's real-minute bars, EX-02, EX-06).
- After it, the stepped clock, with the bot idle, wherever no card's or job step's window opens; inside a window the run drops to real time and the bot plays it until that card or step is played or lapsed, then the clock steps again (X-18); a window lasting days (car three's Thursday, the rent week) is played only while the bot is acting on it. If the first run measures a run longer than section 4.2's band, the builder reports the measured figure and the band is restated from it before the stage's check runs. The judge leaves stepped time out of every real-minute rate (EMERGENT-MEASURE section 3).
- Three seeds per arm and variant for a stage check and ten for a release, every seed passing (X-17). The same seeds for every bot, so runs compare.
- Every run starts at New game and plays to the end of its stage's span, so a stage's runs measure the earlier stages again (BUILD-PLAN: stages re-run earlier stories).
- Every run also continues once from a Save and Continue at a random minute (9.5's off-path rule) to the next checkpoint, which must give the same result.

### 4.2 Runs a stage (estimates)

Per-run real time: the first hour, plus about 5 real minutes for each window played (about 10 windows to Wednesday night, 40 to the end of week two, 100 to the close: first values from the card and job counts, never measured), plus the stepped stretches (run as fast as the build steps; taken here as a tenth of real time, a first value the first run measures).

| Stage | Span | Run kinds (arms and variants) | Runs (x3 seeds) | Real time a run | Bot play in all | Wall clock at 4 browsers at once |
|---|---|---|---|---|---|---|
| 1 | New game to Wednesday night of week one | newcomer 3 arms, hints-ignored, typing (first evening only); clumsy 2; refusers 2 = 9 | 27 | about 1.5 to 2 h (typing about 0.7 h) | about 40 to 50 h | about 10 to 13 continuous hours |
| 2 | to the end of week two | newcomer 3 arms, hints-ignored, rushing, typing (first evening only); clumsy 2; refusers 2 = 10 | 30 | about 4 to 6 h (typing about 0.7 h) | about 110 to 160 h | about 28 to 40 continuous hours |
| 3 | to the close (seven weeks) | as stage 2 = 10 | 30 | about 10 to 14 h (typing about 0.7 h) | about 270 to 380 h | about 68 to 95 continuous hours |
| Release | the whole game | as stage 3, ten seeds | 100 | about 10 to 14 h (typing about 0.7 h) | about 900 to 1,260 h | about 9 to 13 days at 4 at once; fewer at more browsers |

The bot play column excludes Save and Continue: each run's continuation to its next checkpoint adds about a tenth to its bot play (a first value). EX-02's ten places (no asking, no map) are walked inside the hints-ignored variant's runs, after its first hour, so they need no run kind of their own. Wall clock is continuous running, not overnight only: runs pause for any Unreal build on the PC and resume from their last save, so an Unreal build never overlaps them. Against version 1's 860 real hours a stage: stage 1 is about a twentieth of it and stage 2 about a sixth. Builder hours, the budget that matters (9.14: about 45 builder hours a week): runs are unattended; the builder starts them, reads the judge's report and mends. Estimates: building the door change 3 to 5 h; the bots and their notebook 8 to 12 h; the judge 3 to 5 h (stage 1 only, then extended a few hours a stage); about 1 h a stage to launch and collect, plus mending what fails. The number of browsers at once is the PC's to set from the first run's memory and CPU (4 is a first value, never measured), and the runs never overlap an Unreal build (CLAUDE.md: two builds never overlap).

## 5. Checkpoints (on the lane's timing, decision 15)

### 5.1 The first hour (expected; the bots log the real minutes and both clocks)

The game opens at ten past nine on Monday (scene 01); at 120 real seconds a game hour Monday 9:10 to 21:40 is 25 real minutes of running clock, so with the morning's standing talk Ron's ask falls at about real minute 28 to 31 (decision 15).

| Real min | What happens (lane card) | Bar it serves (7.1) |
|---|---|---|
| 0:00 to 0:20 | the ferry shot | control within 1.5 min |
| 0:20 to 1:45 | the brow, Gordon, up Quay Street; the office; the AI notice once before the first talk choice | something new every 3 min |
| about 2:15 | the call (F1): "Tell her two minutes" or not; the first choice | a choice and a deed within 20 |
| 2:30 to 5:00 | car two to Julie's step, the tenfoot backwards, the landing, 80p in the day book (F1) | a verb with the hands within 3 |
| 5:00 to 6:30 | the cash book, the rent book, the week's aim in Sheila's words on Open | Open never empty (EX-04) |
| 6:30 to 27:00 | fares from Pauline's pad and the street; Brenda's line; a side story; dusk | 13 activities by 30; a deed said to his face by 30 |
| about 28 to 31 | Ron's ask on the rank (S02) | the ask on the first night |
| 31 to 36 | the carry to the landing after ten (S03) | the landing window |
| 36 to 41 | sleep; Tuesday morning, Sheila's question (S04), the debt book | |

7.1's own text still names the first fare as "a fare to the priest's house", an older draft's; the lane's F1 (Julie Kettlewell's step) wins (D11), and the experience pass has corrected 7.1's wording.

### 5.2 Week one and after (by state, never by a card's week label)

S numbers in this table are the story lane's cards (card S06 is car three); the build plan's stories are called stories (story S06 is the count).

| Checkpoint | Newcomer | Clumsy | Refuser A | Refuser B |
|---|---|---|---|---|
| Control | 0:20 | 0:20 | 0:20 | 0:20 |
| A verb with the hands | by 3:00 | by 3:00 (walking counts if F1 is lost) | by 3:00 (walking) | by 3:00 (walking) |
| A choice and a deed | by 20:00 | by 20:00 | by 20:00 (declining counts) | by 20:00, where Sheila or Ron finds him (rule 1) |
| The week's aim on Open | by 7:00 | by 10:00 | by 10:00 | wherever Sheila finds him |
| A deed said to his face | by 30:00 | by 30:00 | by 30:00 (his refusal said back) | by 30:00 |
| The ask (S02) | first night | first night, or moved to Wednesday and said | first night: a plain no ends Mickey's arrangement (X-20) | found or not; unfound, moved and said |
| The carry (S03) | inside the landing window | inside it, or its fail line said | Ron walks it alone, or none after a plain no | its fail line said |
| The debt book (S04) | Tuesday morning | Tuesday by five | Tuesday by five (Sheila writes it) | the same |
| The first count (EX-03) | after it, 6.2.4's three points said | seen or said | none (never goes); Sheila washes the safe amount and says so at their next meeting | the same |
| Car three (S06) | Thursday | Thursday or its fail line said | its fail line said | its fail line said |
| The rent (S09) | paid | paid, or grace and a mark said | grace and a mark said; never the keys | the same |
| Sunday (S10) | answered | answered (a misclick asks twice, 6.7) | refused: the street decides (RT-04, PT8) | the same |
| Act II, rung 2 | Monday of week 2 | Monday of week 2 | by the end of week 2 (RT-04's second-Friday count) | the same |
| The first wash with unexplained money | read correctly by a fresh reader (judge) | the same | not met; the street's version of his money said | the same |
| The Landing (card S24) | the Saturday of the display; the first gun fires (D14) | the same | the first gun fires (D14); who is hit follows who was there; said to Frank within a game day; the cases go into the basin | the same |
| The night between (S38) | plays; Ron walks in only if the bond holds, else the line falls on Frank (D12) | the same | plays or lapses: "silence at nine is letting it stand"; the line falls on Frank | the same |
| The yard (S44) | met, or its absence said within a game day (X-23) | the same | the same | the same |
| Grace's, the mornings, the quay, the counter at five | S46 to S58 played or lapsed (rule 1) | the same | absent: read as defy; the counter plays without him | the same |
| A close | one close; the credits; play back in the town (10.4, 7.15) or, after a walk-out, the title screen with the save kept (D10) | the same | the same | the same |

## 6. What counts as stuck, and the judge

- Stuck A, nothing new: five real minutes with no new thing on screen or in the mix (a new Ledger line, a person speaking or met, a place entered, a prompt or verb first shown, money changing hands, a choice, a card starting, a street happening, a hint), outside a skip or a wait the bot chose. Guard S41.
- Stuck B: Open names a next thing or a card's sign is on screen, and for ten real minutes the bot, with only the inputs its brief allows, cannot move it on.
- Stuck C, a dead end: at job level, GD-03's permuted runs from the last save (five step states at most); at spine level, the card pool's conditions read against the saved state find no card that can wake, no Open line, no fare or job, or no close (X-19). The judge's, after the run.
- Repeated loss: one step lost twice with no other way offered within a game day (EX-01).
- Out of proportion: a single accidental input costing a killing, a holding, the licence, a warrant or a friend's trust for good (EX-07).

The judge: a separate script, never the bot, run after each run. It reads the bot's screen log and, only where 7.18 marks a pass line "judge", the Core's log (STORY-01's fields: deeds, witnesses, tellings, cards played or lapsed, memory entries, outgoing talk requests). The fresh reader for EX-03 is a fresh model session given only the run's transcript of subtitles and panel text (any Money page the bot opened included), asked after the first count for 6.2.4's three points (the stage 1 condition: the scripted bot cannot speak, so this reader stands in for it), at the first count with unexplained money "What did Sheila just do with the money, and why?", and by the first purchase how anything with paper is paid. It reports in plain words: the timeline filled with real minutes, every stuck event and what ended it, every out-of-proportion event, each 7.18 measure passed or failed with the frames that show it.

A stage passes its experience measures when every seed of every arm and variant passes every 7.18 measure marked for that stage or earlier. A failed measure is mended in the game (a rule, a line, a sign on screen), never in the bot or the judge, unless the judge's frames show the bot broke its own frozen brief. The stuck events above (Stuck C, and Stuck B left unended) are scored through 7.18 EX-04's 'dead ends zero' line; repeated loss through EX-01; out of proportion through EX-07.

## 7. Handover to the PC builder (one line, also in DESIGN-QUEUE.md's notes)

PC builder: accept the door change (places(), road(), control(), the screen log; nothing from the Core) and the run budget (real time only for the first hour, the stepped clock with windows played, three seeds an arm a stage, ten a release, unattended runs at a number of browsers the PC sets from its first run, never beside an Unreal build), then build the newcomer, clumsy and refuser bots and their judge from this file before stage 1's finish check runs.

## 8. Sources

- helper/experience/EXPERIENCE-BOTS-2026-11-29.md (version 1), EXPERIENCE-RISKS-2026-11-29.md, FAIL-FORWARD-AUDIT-2026-11-29.md; helper/check-3/CHECK3-EXPERIENCE-2026-11-29.md (X-15 to X-24); JAFAR-DECISIONS-28-29-NOV (D10 to D15); blueprint 7.1, 7.18, 6.2.4, 9.5, 9.13, 9.14, RT-04; story/paper/SPINE-CARDS.md (F1, S01 to S04); BUILD-PLAN sections 2 to 6; economy/ECONOMY-PASS-2026-12.md (Act I unpaid); experience/HEURISTICS-RESEARCH-2026-12.md (all read 30 Nov 2026).

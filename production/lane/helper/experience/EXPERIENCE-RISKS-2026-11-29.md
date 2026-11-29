# LEDGER: experience risks for a first-time player's first five hours

Helper job 15, part 1 of 3. Written 29 November 2026 (Swiss time), on the zip ledger-blueprint-2026-11-29.

Self-graded: the session that wrote this file also checked it (the re-check of 15 findings is at the end). A fresh session will check it before anything here is adopted. Everything here is a proposal for the design queue's experience pass; nothing changes canon, his rulings or his decisions.

Binding order used: canon.md, then his rulings (RULINGS.md and those of 25 to 27 November listed in the job), then DECISIONS-28-NOV-EVENING.md, then the blueprint. Where the story lane (story-lane/) and a helper file disagree, the lane wins (decision 12); where a check and the file it checks disagree, the check wins. The hero is Frank.

## 0. What was read, and how

Read by excerpt and search: BLUEPRINT-07 (7.1 to 7.13, 7.16, 7.17, GD-02, GD-03, RT-04, RT-18, RT2-20, CLK-01 to CLK-07, FIT-F13, FIT-F15, FIT-F32, OUT-09, OUT-12); BLUEPRINT-10 (10.3, 10.5, 10.12); BLUEPRINT-06 (6.1.5, 6.2.1 to 6.2.5, 6.3 to 6.9, RT-14); BLUEPRINT-12 (G22 to G32); BLUEPRINT-09 (9.5, 9.13, 9.14); BLUEPRINT-02 (2.7.1, 2.7.4, 2.12.2, 2.15.3, RT2-06, RT2-18); BLUEPRINT-01 (the car striking a person, chases, RT2-11); BLUEPRINT-03 (3.3, 3.6.6, 3.6.7); BLUEPRINT-11 (C-124, C-125, the 7.1 and CLK-01 lines). Read in full: story-lane/frame/EMERGENT-MEASURE.md; DECISIONS-28-NOV-EVENING.md. Read by excerpt: SPINE-CARDS.md (the card format, the pacing rules, S01 to S20, F1), scene 01 in both its paper and Frank-written forms, STORY-FRAME (Act I and Act IIa), CHECK2-DRAFTS (EV1 to EV9), CHECK2-DEPTH (the gap lists and the 16 items), CHECK-STORY-ENGINE (headline findings, 6.2, sections 7 to 9), CHECK-PLAYTHROUGHS (part 1), the Ledger version 2 draft.

The blueprint's own study of where players quit (aaa-studies/WHERE-PLAYERS-QUIT.md) is not in the zip. Its rules WQ-01 to WQ-07 are read here as the blueprint quotes them; nothing beyond those quotes is claimed for it.

### 0.1 Research (Jafar's research rules)

Questions written before searching:
1. Do newcomers read hint and tutorial text, and do they remember it?
2. How do players cope when a game reads free-typed talk, and which misreadings make them disengage?
3. Beyond the RDR2 chapter curve the blueprint already holds, what do studies say causes quitting in a game's first hour or first sessions?
4. What happens in open-world games when players rush the main line past the open content?
5. Does a single hard skill gate on the main path drive quits? (Dropped after reading the blueprint: GD-03, FF-06 and F1's "beaten or not, the fare is paid" already name and answer it.)

Sources read (each through the fetch tool, which returns a summary of the page with short exact quotes; where only the summary was seen, that is said):
- Mehta, Dow, Mateas and MacIntyre, "Evaluating a Conversation-Centered Interactive Drama", AAMAS 2007, https://www.ifaamas.org/Proceedings/aamas07/html/pdf/AAMAS07_0464_d2a87474872bb6c315649be862b44b8c.pdf , read 29 November 2026 (summary with exact quotes; the full PDF text was not shown to this session).
- Knickmeyer and Mateas, "Preliminary Evaluation of the Interactive Drama Façade", CHI 2005, https://expressiveintelligence.github.io/papers/KnickmeyerMateasCHI2005.pdf , read 29 November 2026 (summary with exact quotes).
- Cheung, Zimmermann and Nagappan, "The First Hour Experience: How the Initial Play can Engage (or Lose) New Players", CHI PLAY 2014, https://microsoft.com/en-us/research/wp-content/uploads/2016/02/First20Hour20-20CHIPlay20201420-20preprint2.pdf , read 29 November 2026 (summary with exact quotes).
- Celia Hodent interviewed by Matt Suckley, Creative Bloq, 5 September 2017, https://www.creativebloq.com/features/how-neuroscience-and-ux-impacts-video-game-design , read 29 November 2026 (summary with exact quotes). Her GDC 2016 talk "The Gamer's Brain, Part 2: UX of Onboarding and Player Engagement" exists (GDC Vault session 1022951) but was not watched.
- Ariadna Martinez (Sucker Punch), GDC 2026 session abstract "Meaningful Reasons to Wander: Creating Open World Engagement in Ghost of Yōtei", Wednesday 11 March 2026, https://schedule.gdconf.com/session/meaningful-reasons-to-wander-creating-open-world-engagement-in-ghost-of-ytei/914335 , read 29 November 2026 (the abstract only; the talk itself was not reached).

Measured here: the day-one clock (Python, run 29 November 2026): Monday 9:10 to 21:40 is 12 h 30 min of game time, which at 120 real seconds a game hour is 25.0 real minutes of running clock.

Could not be reached or confirmed: the talk behind the Ghost of Yōtei abstract (GDC Vault, members only); Hodent's own GDC 2016 slides (not opened); the full text of the three papers beyond the fetch summaries (so their numbers below are marked as read through a summary); any study that counts how often players quit after a misread in a game that remembers every act (none found); the blueprint's own WHERE-PLAYERS-QUIT study (not in the zip).

## 1. How the risks were chosen

The prompt asks for the ten risks the blueprint already names that most threaten a first-time player's first five hours. Five hours is about Act I (3.8 to 5.6 hours played in full, 7.3) and the first part of week two. Each risk below is named somewhere in the blueprint or the lane; the evidence column quotes where. They are ranked by how early they bite and how many first-time players they touch. Each carries a stage-check measure: what is measured, the pass line, and the first build stage that can measure it. The stages are 9.14's: stage 1, the foundation, the first hour and the first evening; stage 2, a week that holds; stage 3, the rise and the end. The stage list itself (S01 to S41) is still owed (9.14's gap), so stages are named by their content, not by number of story.

Every measure reads only what is drawn and heard through the test door (9.13.3: screen() and mix()), never the game's own records, because checks that read records instead of the screen are what slipped in CHECKERS-PROVEN (9.5). The bots that run them are in EXPERIENCE-BOTS-2026-11-29.md.

## 2. The ten named risks

### ER-01 The first hour has two timelines, and day one's clock does not fit either

Evidence.
- 7.1 stamps the hour by real minutes: control at 0:20, the first fare at 2:30 ("a fare to the priest's house"), the debt book at 4:30, Darren's £22 at 5:30, "Ron's first ask at 7:00, the carry at 9:00 and the landing at 11:30", the count at 14:00.
- The lane's cards put the same hour elsewhere: F1 is a fare to Julie Kettlewell's step at 9.16 on the Monday morning; S02, Ron's ask, is "Monday night, twenty to ten, on the rank", with the condition "dark on day one"; S04, where the debt book is handed over, is "Tuesday, a quarter past eight".
- At the ruled clock (7.13: 120 real seconds a game hour) Monday 9:10 to 21:40 is 25 real minutes of running clock (measured, 0.1). So under the lane the ask comes at about 28 to 31 real minutes once the morning's talk stops are added, and the landing window (22:00 to 01:00, CLK-01) at about 29 to 40. 7.1's ask at 7:00 would fall at about noon to 12:40 on the clock (12:40 with no talk stops), in daylight, which S02's condition forbids.
- CLK-01 says its clock readings "are not recomputed here because the start hour is not stated (gap)". The lane states it: scene 01 opens "ten past nine".
- Scene 01 cannot keep its own times at the ruled rate: the wall clock "says sixteen minutes past nine" when the call comes, Mickey's is 48 m from the quay (4.1.1), which is about 30 real seconds at a walk (15 game minutes), and Pauline's count of the drive ("One fifty-two") is real time, about 56 game minutes. The written scene has Gordon hold the 9.20 boat's rope; the watch (N, 6.1.5) will read past ten while the scene says "twenty minutes ago".
- What fills Monday's day: the written scene ends with two fares on Pauline's pad; 3.3's side stories place one "at minute 23 of the first hour"; 7.12 and ER-CORE-05 want something within 30 real seconds by day and never five minutes with nothing new. None of this is timed against the lane's Monday.

Why it threatens the first five hours: the first hour is the one the panel and the demo meet first (10.12: "a demo, if any, is the first evening only"), and its numeric bars (ER-FIRST-01 to 04) cannot be tested until one timeline is the build's.

Stage-check measure.
- Measured: a first-hour run of the newcomer bot, ten seeds, logging every 7.1 bar against the clock and the lane's cards as they fire.
- Pass line: control within 1.5 min; a verb with the hands within 3; a choice and a deed within 20 (aim 6); no stretch over 3.5 min without control; under 5% of the hour watched; every scene skippable and 60 s at most; something new at least every 3 min; at least 13 distinct activities by minute 30; a named person says a deed of his back to him by minute 30 (MEM-10); S02 reaches Frank on the first night in at least 9 of 10 seeds; and a lint finds no clock time named in an authored scene that cannot be reached at 120 s a game hour from the scene's waking state (CLK-04's lint, widened).
- First stage: stage 1.

### ER-02 The cliff where the guided week hands over to the open rise

Evidence.
- 7.4 (prior research): RDR2 "loses 31.2 points of owners in chapter 2 (72.7% to 41.5%), more than the guided opening (12.7)"; leads, not measured.
- 7.1 (prior research): "the first hour is not where RDR2 loses most ... the open stretch after it gets WQ-01 to WQ-03".
- EMERGENT-MEASURE T9 names "the hand-over from Act I to Act IIa" as "the danger point the players' quit study names".
- WQ-01: "after Act I something reaches Frank at least every 30 real minutes; Open page names the next step"; WQ-02: Act II "in at least four stages of 4 real hours at most, each ending in a rung change". The lane's pacing rules say the same in game time and add that the Ledger always holds the week's aim and "one named next thing".
- Act I is 3.8 to 5.6 hours played in full (7.3), so the hand-over falls at hour 4 to 6, at the edge of the five hours.

Stage-check measure.
- Measured: three seeded evenings starting at Sunday's question (EMERGENT T9) and the do-nothing Act II bot of RT-04, logging the longest gap with nothing reaching Frank (EMERGENT S1), whether the Ledger's Open page names a next thing at each sampled minute (S6), and the time to the first change on the board.
- Pass line: no gap of 30 real minutes or more; a named next thing at every sampled minute; a board change within 4 real hours of Monday dawn of week two; at least two full moments an hour (T9).
- First stage: stage 2.

### ER-03 Lost with no markers, and worst after dark

Evidence.
- OUT-09 and 6.9: no minimap, waypoints or markers; "lost for 90 s, Frank's own line names the landmark once, and after 3 minutes a passer-by within 5 m offers the way".
- GD-02: a frame holds "0 to 2 on quiet nights"; CLK-05: dark is "about 28 of the 48 real minutes of a day".
- The lane's first evening is at night: S02 on the rank in the rain at 21:40, S03 at the landing after ten.
- 6.9's standard: "A newcomer reaches a named place unaided within 3 minutes"; DENSE-07: "every Act I step reachable by landmark with the map shut".

Stage-check measure.
- Measured: the newcomer bot sent to ten named places from the Open page alone, five by day and five after dark, with the map shut and then with it open.
- Pass line: every place within 3 real minutes, by day and by night; when lost, the 90 s line fires, and a person or voice offers the way by 3 min in every case, including streets with nobody within 5 m.
- First stage: stage 1.

### ER-04 What can I say? Typed talk for a player who will not type, or plays offline

Evidence.
- 6.7: the player "types or picks suggested lines"; 3.6.6: suggested lines are "written ahead for hellos, goodbyes and decisions, the small model's otherwise".
- 3.6.7: offline play is "written lines only", offered as an equal choice before the first talk.
- CHECK2-DEPTH GB6: "with no small model on the player's machine, an offline pad player loses most of his lines, against his ruling that pad players get every power typists have"; its item 8, "the written floor and the act menu", is ready with fixes.
- RT-14 reads typed lines into ten acts (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave); the Ledger version 2 draft's claim builder (L5.4) gives pad players claims.
- 7.17: on paper "the schemer does not" work end to end (rumours, framing, planting and tips not built: G01, G13, G15).

Stage-check measure.
- Measured: the first evening played three ways by the newcomer bot (typing never): keyboard with Tab, pad, and pad offline. For each, which of RT-14's ten acts and which written decisions were reachable at each talk.
- Pass line: every decision in the first evening reachable on all three; each of the ten acts reachable without typing at every talk with a named person; no talk where the only way to an outcome is a typed line.
- First stage: stage 1.

### ER-05 The clock never stops outside talk: windows that close before anyone calls

Evidence.
- RT-18: "The clock stops in talk and in the pause menu and nowhere else. Opening the Ledger ... stops Frank but not the town"; the pause assist is off by default.
- F1's condition: "Frank has reached the office door before a game hour has passed" (2 real minutes); S01: "If he has not come in after a game hour, Sheila calls from the door ... By then the boat has gone and Julie with it". The call comes after the window has shut.
- S02's carrier: "Ron has found Frank"; "unfound by one, the ask comes on Wednesday".
- 7.11 and CLK-04: windows of at least 2 game hours (4 real minutes), every timed step "known at least 5 game hours (10 real min)" before it opens, and "wait until" each known appointment.
- CHECK2-DEPTH's gap G8: "A time and place agreed in talk becomes nothing" outside courting and job windows; its item 12, "Appointments made in talk", is ready.

Stage-check measure.
- Measured: every timed card and job step in the first week, run by the newcomer bot (which follows Open) and the clumsy bot (which forgets half its appointments).
- Pass line: the newcomer misses no timed step; for the clumsy bot, every window that closes was preceded by a call from a person within the window, and every miss leaves a state said to Frank and another way within a game day (FF-06).
- First stage: stage 1.

### ER-06 Taught once: later verbs taught by nobody, hints gone when needed

Evidence.
- 6.5: "A hint fires only the first time it can mean something or when the player hesitates, each once and never on the clock, never two within 12 s"; "'hints again' brings them back from the Ledger".
- CHECK2-DEPTH G9: "Nothing teaches the Act II verbs after the first hour", real in part: "What is missing is a person in the world who first shows each later verb"; item 14, ready with fixes.
- 7.10: with every assist on "an impatient player still finishes the first hour", tested only for the first hour.

Stage-check measure.
- Measured: for every verb in the input table (6.6), the newcomer bot's first need of it in the first five hours: whether a hint or a person showed it, and the hesitation before success.
- Pass line: every verb shown by a hint or a person at its first need; no verb's first use takes over 60 s of hesitation; no hint repeated within 12 s.
- First stage: stage 1 for first-hour verbs; stage 2 for week-two verbs.

### ER-07 Too much talk and watching in the first hour

Evidence.
- 7.5 and TALK-10: talk "under 30%, aim 19%"; 7.1: "under 5% watched, every scene skippable and 60 s at most"; 6.7: "no talk scene runs 60 s without a choice or control".
- Scene 01 is long in talk: Gordon, the walk-round ("a line a stop"), the call, Pauline's count, the cash book, the rent book and the aim; then S02, S03 and S04 are talk scenes inside the same real hour.

Stage-check measure.
- Measured: the first-hour run's time in talk, in watching (no control), and the longest stretch in talk without a choice.
- Pass line: talk under 30% of the first hour (aim 19%); watched under 5%; no 60 s without a choice or control; every scene skippable.
- First stage: stage 1.

### ER-08 A clumsy start snowballs: accidents remembered for good

Evidence.
- 7.9 (prior research): "permanent memory builds a death spiral by construction, so four brakes".
- The car striking a person (chapter 1): "The choice (stop and help, or drive off) comes within 2 s"; drive off "and it is a hit-and-run chase"; nothing says what happens when no choice is made.
- 2.15.3: fares move to the other firm after a hit-and-run "and come back as the talk fades".
- F1 and S12: "A scrape stays on the car to the end"; "Dents stay on car two". RT2-18: the licence holds only if two of four hold, one being "every car passed Agar's inspection (no unmended damage)".
- FF-07 and FF-08: the greedy bot is beaten or arrested, the lazy one not in Act I; a forced-failure bot still finds jobs, rent and two brakes it can act on.

Stage-check measure.
- Measured: week one played by the clumsy bot, ten seeds: each accident, the state it left, and what the bot could still act on.
- Pass line: after any accident, a fare or a person with a word within 30 real seconds by day (7.12); at least two brakes reachable the next game day (FF-08); no missed prompt read as the harsher act; no mark the scenes put on a car by design ever counts as damage.
- First stage: stage 1.

### ER-09 Money in three places, and washing not understood after the first count

Evidence.
- His rule (job brief): "washing understood after the first count". Decision 5: "one short scene at Sheila's count ... the Ledger's Money page says it in three lines".
- 6.2.4 gives pocket, tin and what is owed; EV5 and EV9 (CHECK2-DRAFTS) give the count scene and the three lines; EV5.1's line says the safe amount but not what "clean" means.
- The lane's first wash is S19 in game week 3, "for the first time money in the tin that no fare explains", well past the fifth hour for most players; until then the count is the tin against the fare book.

Stage-check measure.
- Measured: after the first count at which unexplained money is in the tin, a reader who has seen only the screen (a fresh model session given the transcript, or a panel player) answers "What did Sheila just do with the money, and why?".
- Pass line: 7 of 8 answers name the money going into the book as fares and why (so it can be spent openly); the Money page shows its three lines from that count on.
- First stage: stage 2.

### ER-10 The refuser's story waits for an answer he never gives

Evidence.
- RT-04: "'refuse to say' leaves Sheila to read his deeds until a third car, a first recruit, or the outfit's ask taken twice in the second week".
- S10: "refused, the street decides; every road reaches the second rung", with no mechanism; CHECK-PLAYTHROUGHS PT8: "'refuse to say' still needs a mechanism" (a break, smaller than the pass found). The asks end on night 7 of week one in the lane, so "the outfit's ask taken twice in the second week" cannot happen.
- Act II "opens on a state: Sheila has her answer and the firm is his (rung 2)" (7.4).

Stage-check measure.
- Measured: the refuser bot through weeks one and two, ten seeds.
- Pass line: rung 2 and Act II open by state by the end of game week two in every seed; every refusal is answered in the world by a person within a game day; no week without something reaching Frank every 30 real minutes after Act I.
- First stage: stage 2.

## 3. Risks the blueprint does not name, from research

### ER-11 A misread that reverses the player's meaning becomes a permanent deed

Evidence from research. In a study of Façade with 12 players over about three hours each, the language reader was right 73% of the time, gave the wrong act 9%, no reading 7%, conflicting acts 3%, with typing problems 5% (Mehta, Dow, Mateas and MacIntyre, AAMAS 2007, read 29 Nov 2026 through a summary). Reversed meanings did the most harm: "Players generally have strong negative reactions to such reversals of meaning", and the authors recommend "a better technical strategy is to ignore player input" when acts conflict. A shallow reading echoed back "destroyed the illusion". In the earlier study of eight players, all eight showed a feeling response to a misread and six of eight changed strategy, but most stayed engaged (Knickmeyer and Mateas, CHI 2005, read through a summary).

Why it is a LEDGER risk the blueprint does not name: RT-14 holds the reader to 95% on its labelled set and 6.7 takes "only a plain yes" for decisions, but "offers, threats, promises and lies are acts the hearer remembers" (RT-14), and memory is permanent (law 1). Façade forgot; LEDGER does not. A misread threat or promise is a deed for good. Nothing in the blueprint says what happens to a typed line read as two conflicting acts, or whether Frank's line is shown before a remembered act is taken.

Stage-check measure.
- Measured: RT-14's labelled set extended with 50 lines that carry a reversal risk (negations, sarcasm, "I'd never ..."), run through the reader inside live talk; and the newcomer bot with typing switched on for this test only.
- Pass line: no line read as the opposite act; every line with conflicting readings answered as not understood, in character, and nothing entered in the hearer's memory; every remembered act (threat, promise, offer, lie) shown as the line Frank will say before it is taken.
- First stage: stage 1.

### ER-12 Hints are skimmed and forgotten; one missed key fact loses the player

Evidence from research. Hodent: with a lot of tutorial text "it's likely that the player is not going to read it", and designers should "not rely on the memory of the players" (Creative Bloq, 5 Sep 2017, read through a summary). Cheung, Zimmermann and Nagappan found "information pitfalls" among the causes of abandonment: a player of Blitz: The League quit over cut-scenes he did not know could be skipped ("Reselling this ASAP!"); and "lack of direction" ("I don't like it when games make me feel stupid") (CHI PLAY 2014, read through a summary; no frequencies reported).

Why it is a risk the blueprint does not name: 6.5's hints fire "each once", and the newcomer bot of part 2 "reads every hint", which is the best case. The blueprint never names a single fact whose loss strands a player (that Tab shows lines, that Leave is always there, that N shows the time, that waiting exists, that scenes skip), nor a re-hint after long disuse.

Stage-check measure.
- Measured: a list of key facts (at least: Tab or the pad's lines, Leave, the watch, wait until, skip, the Ledger's Open page, the map key, hints again) and, for each, whether a player who skipped its first hint still meets it again in a person's mouth or on hesitation within the first five hours. Run with the newcomer bot set to ignore every hint text.
- Pass line: every key fact met again within the first five hours without its hint text; no key fact taught only once in text.
- First stage: stage 1.

### ER-13 Players who rush the main line skip the content that teaches, and sleep makes rushing easy

Evidence from research. Sucker Punch's GDC 2026 abstract: early playtesters "chose to skip most of our open world content while rushing into the main story", "causing onboarding, comprehension and progression issues" (Martinez, 11 March 2026, abstract read 29 Nov 2026; the talk itself not reached).

Why it is a LEDGER risk: LEDGER teaches its verbs in the street (fares, debts, people with a word), while 7.11 lets a player sleep or wait past empty hours. A newcomer who sleeps from the last spine card to the next skips the fares and debts that teach driving, talk and the rent. CHECK-STORY-ENGINE also found that S44 (the yard) wakes only when Frank is out in car two after dark, "so a player who sleeps every night of week 6 never meets it". The blueprint names skipping as a length tool (CLK-06), not as an onboarding risk.

Stage-check measure.
- Measured: a rushing variant of the newcomer bot that sleeps or waits whenever no spine card's sign is in view, through week one.
- Pass line: the rent is still met or its arrears said; every first-hour verb used at least once before Sunday; no heavy card skipped by sleeping.
- First stage: stage 2.

### ER-14 Small annoyances pile up into quitting

Evidence from research. Cheung, Zimmermann and Nagappan: annoyances such as music, sound or camera faults "can be dismissed alone but cause disengagement when they accumulate"; tedium (repetitive content) is a separate cause (CHI PLAY 2014, read through a summary).

Why it is a LEDGER risk: several routines repeat by design: the count once a day at the office (EV5.1), Sheila's Sunday readings from week three (S19), the rent each Friday, payments due weekly (cars on terms, a bought Ellis). GD-02 guards street lines ("no shared street line heard twice in one real hour"), but no measure counts repeated routine scenes. His rule is "depth follows play, no chores".

Stage-check measure.
- Measured: over the first five hours, every scene or errand the player meets more than twice with the same shape (same place, same people, same choices).
- Pass line: no routine the player must attend more than once a game week to avoid a loss; every daily routine can be handed to a standing arrangement after its second time.
- First stage: stage 2.

## 4. The fourteen at a glance

| Id | Risk | Named in | First stage | Bot that meets it first |
|---|---|---|---|---|
| ER-01 | Two first-hour timelines; day one's clock | 7.1, CLK-01, S01 to S04 | 1 | newcomer |
| ER-02 | The hand-over cliff | 7.4, WQ-01, WQ-02, EMERGENT T9 | 2 | refuser, newcomer |
| ER-03 | Lost after dark | 6.9, OUT-09, GD-02 | 1 | newcomer, clumsy |
| ER-04 | What can I say | 6.7, 3.6.6, 3.6.7, GB6 | 1 | newcomer |
| ER-05 | Windows close before the call | RT-18, F1, S01, S02, 7.11 | 1 | clumsy |
| ER-06 | Taught once | 6.5, G9 | 1 and 2 | newcomer |
| ER-07 | Talk and watching share | 7.1, 7.5, TALK-10 | 1 | newcomer |
| ER-08 | Accidents remembered for good | 7.9, the car rule, RT2-18 | 1 | clumsy |
| ER-09 | Washing not understood | decision 5, EV5, EV9, S19 | 2 | newcomer |
| ER-10 | The refuser's stalled week | RT-04, S10, PT8 | 2 | refuser |
| ER-11 | A misread made permanent | research; RT-14 | 1 | newcomer (typing test) |
| ER-12 | One missed fact | research; 6.5 | 1 | newcomer (hints ignored) |
| ER-13 | Rushers skip the teaching | research; 7.11, S44 | 2 | newcomer (rushing) |
| ER-14 | Small annoyances pile up | research; EV5, S19 | 2 | refuser, newcomer |

## 5. Re-check of 15 findings

Method: the findings were listed as 42 checkable claims (each evidence line and each pass line above that cites a source). Python's random module, seed 1529 (random.seed(1529); random.sample(range(1, 43), 15)), drew 15. Each was opened at its source as a strict reviewer would; what was wrong was fixed once in the text above.

| No. | Finding | Source opened | Verdict | Fix |
|---|---|---|---|---|
| 8 | Mickey's is 48 m from the quay | BLUEPRINT-04, 4.1.1 Quay Street | holds; section id was too broad | "4.1" made "4.1.1" |
| 9 | The written scene has Gordon hold the boat's rope; "twenty minutes ago" | frank-written scene 01, lines on Gordon and the brow; the paper scene also has Gordon hold the rope | holds | none |
| 10 | A side story is placed at minute 23 of the first hour | BLUEPRINT-03, 3.3 Side stories | wrong section number | "3.5" made "3.3" |
| 13 | RDR2 loses 31.2 points in chapter 2 (72.7% to 41.5%), opening 12.7 | BLUEPRINT-07, 7.4 prior research line | holds, quoted as written | none |
| 17 | Lost 90 s, a line; 3 min, a passer-by within 5 m | OUT-09 and 6.9 | holds | none |
| 19 | DENSE-07, every Act I step by landmark with the map shut | BLUEPRINT-07, 7.2 studies line | holds | none |
| 22 | GB6: an offline pad player loses most of his lines | CHECK2-DEPTH, run B's gap table | holds | none |
| 23 | RT-14's ten acts | BLUEPRINT-06, RT-14 | holds | none |
| 24 | 7.17: the schemer does not work end to end; G01, G13, G15 | BLUEPRINT-07, 7.17 | holds | none |
| 28 | Windows of 2 game hours; steps known 5 game hours ahead | CLK-04 and 7.11 | holds | none |
| 29 | "A time and place agreed in talk becomes nothing" | CHECK2-DEPTH: the words are gap G8's, not item 12's | misattributed | reworded to name G8 and item 12 separately |
| 33 | Talk under 30%, watched under 5%, 60 s without a choice | 7.5 (TALK-10), 7.1, 6.7 | holds | none |
| 36 | The licence holds on two of four, one "no unmended damage" | BLUEPRINT-02, RT2-18 | holds | none |
| 37 | FF-07 and FF-08 as quoted | BLUEPRINT-07, 7.9 studies lines | holds | none |
| 39 | RT-04's refuse-to-say states; PT8 "still needs a mechanism"; asks end on night 7 | RT-04; CHECK-PLAYTHROUGHS PT8 | holds | none |

Result: 12 of 15 held as written; three were fixed (two section numbers, one attribution). None changed a risk, a ranking or a measure.

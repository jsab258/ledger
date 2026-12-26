# FACTS about LEDGER, 25 December 2026, noon

Only facts and their places, no conclusions. "Read" = opened today. A point = one hundredth of the owner's weekly Claude allowance while use counts half (until 4 January 01:00); from then the same work costs two. One point is about 75 dollars at list price. Paths are in the repository jsab258/ledger, branch lane-2026-11, unless said.

## 1. The game and the bar

- LEDGER: third-person open-world crime game, Britain, October to December 1990, the port town Meridian. Frank Nowak, 32, inherits a minicab office. Three acts over seven game weeks, about 20 hours of main story, two or three endings. The player acts mostly with his hands; a town of people watches, remembers, talks and acts on what it holds.
- What makes it its own (canon): people know only what they saw, heard or were told; the town remembers; anything a person could plausibly do there is answered by general rules; talk is where consequences surface.
- The owner (Jafar) is one man, does not program, plays on his PC with a PS5 pad. No people are hired, no voices bought; everything is made by AI sessions under one Claude subscription.
- His bar, today 12:24: "we are aiming for a AAA game at the end. some parts are only possible in UE, everything else has to be AAA level in the prototype". 23 December: the prototype must prove that the premise is fun, "with AAA depth and quality in every aspect except visuals, faces, animation, clothes". 22 December: PS5 level looks at least, in the end.
- Reference games named by him: KCD2 (immersion, finish), GTA V and VI, RDR2. Measured figures against them stand part by part in the blueprint; a panel of eight kinds of player shall recommend an evening (4 of 8) and the week (5 of 8), 7 of 8 in the end.
- The release is made in Unreal; today's prototype runs in a browser window on his PC (JavaScript, three.js). He says when Unreal starts. "Nothing is built twice": rules, data and words cross; pictures are made again.
- What the blueprint marks as Unreal only: faces, bodies, hair, clothes, animation and mouths, building kits and props at final quality, lighting engine, shadows, rain and air effects as code. What it says carries over: all rules, numbers, data, map, words, voices, sound rules, weather rules, interface text.
- MetaHuman bodies, recorded motion (Mixamo), and scanned surfaces already run in the browser build.

## 2. The blueprint (read whole today, all twelve chapters; one row a part in scratch rows-*.csv)

- 572 parts by heading: hands 123, town 135, story 48, place 33, looks and sound, shape, technical, machinery and shipping 173, interface 28, general rules 32. The building list of 24 December holds 1,096 rows (parts, data files, combat parts, 41 plus 20 play stories, his decisions, 223 kinds of work no part names).
- How a part can be judged, by its own text: 466 of 572 have at least a share a program can decide ("exact"); 274 need somebody's eye, ear or hand for a share; 28 need only that.
- What parts read and change (counted from the rows): what people hold in mind is read by 200 parts and changed by 174; money 111 and 99; the police case 67 and 119; the clock read by 149; objects 98 and 67; where a person is 108 and 48; temper read by 109 and changed by none; debts 63 and 74; regard 65 and 58; bodies 61 and 52; story state 71 and 50.
- 312 of 572 parts lean on the 32 general rules (chapter 12). Most leaned on: G13 objects with owners and facts (66 parts), G12 one sight and sound map (54), G04 one ledger of favours and debts (54), G10 rivals and crew by Frank's own rules (53), G03 every claim weighed against what the hearer holds (52), G15 the police case (45), G26 what each person thinks of Frank (42), G07 regard moves by deeds (39), G19 one body and deed table for every harm (36).
- **The foundation** (blueprint/foundation/FOUNDATION.md, 30 November, 107,000 letters): eight laws (knowing, things, people, exchange, time, recovery, story, the player) and eight shared records every rule writes on: things with owners; ties; each person's reading of Frank; one sight and sound map; one record of deeds with who holds what and how; three levels of people (named, kept, crowd); same seed same world; one ledger of obligations. For each field one writer. RANKING.md ranks 56 rules by value against cost: the first evening needs 17 in full and 31 lightly, the week 36 and 18, the whole 52 and 3. TESTS.md holds 122 checks (40 on data, 74 on rules with cases, 8 to be played). Fresh review: passed after six mends.
- **Most of it was never built.** Searched today in all code bases. What exists of the eight records: deeds with who holds them (evening/rules/minds.js: every deed one record; each person's holding of it with how he came by it, from whom, how sure, and a chain back to the eyes it began with), in small, for eleven people and one night; same seed same world. What does not exist anywhere in that shape: things with owners and a history, one ledger of obligations, each person's reading of Frank, ties that change in play, three levels of people, one writer a field. The hourly build carried the foundation as "in plumbing".
- 996 and 350 questions a player might try were put to the design; at the last blind measure 6 of 40 were not answered strictly, 3 of 40 leniently (target under 5 in 100).
- Authored things asked for: 73 acts; 119 named people with five dials each (44 with a full part: 14 principals, 30 regulars), 200 to 300 residents with about five lines; 118 routines, 147 ties; 15 roads, 187 plots, 201 doors, 64 rooms of which at least 24 open; 69 spine cards, 35 scenes, 23 key scenes, 25 side stories, 54 jobs, 40 fare people, 63 happenings; about 5,300 lines still to write plus 2,600 for when live talk is away; 126 kinds of sound, 23 voices, one radio station.
- What stands as data files already (production/lane/blueprint/data, checked by a program, 356 checks): people, routines, ties, map in metres, places, rooms, jobs, side stories, happenings, fares, timetables, weather for 49 days, police shifts, vehicles, sounds, texts, 1,027 tuned numbers.
- Its order of things in one moment: routines, sight and sound, talk, police, exchange, story; one writer a field; no chance in play; story beats read the world and never move it.
- Contradictions and open gaps are listed in chapter 11; working values for most general rules are first guesses.
- What the whole must feel like is written as ten measures (7.18): control within 1.5 minutes, something new every three, a deed said to his face within a game day, talk under 30 of 100 of the time, never five minutes with nothing new, no way that is always best, and so on. None has been measured.

## 3. What exists as code (files opened today; longer in scratch code.md)

**A. The game he plays** (his PC, ledger-work\evening, started from the driving run of 21 December). One street block at night, driving, crashes, walking, eleven people with rules, live talk, voices.
- The evening's rules are one function: old state and one input in, new state and a list of orders out (evening/rules/evening.js:64). The picture calls it, plays the orders, and also reads the state directly; animations are picked by the first words of English phrases.
- About 35 of 100 letters of the rules stand on lines that name a person or thing of this night (a lower bound). General and free of names: seeing, hearing, memory, witness, constable, telling, money. Written person by person: timetables, who has a window, witnesses' ways, about 60 timed events, all scenes.
- The rules hold exactly one deed and one window (`ritas` is fixed in deeds.js and evening.js). A second window in the same street touches about 5 rule files and 9 picture files; a different theft with three other people in another street touches nearly every file, and the street's own coordinates; one more person about 12 files; one more thing for the hands about 8.
- Speed 71 to 90 pictures a second at 3440 x 1440; a rule step 0.3 thousandths of a second.

**B. The other browser build** (branch stage-1-build, 20 November to 22 December). A whole town: 51,000 lines, 29 systems (police with custody and stages, crew, rivals, money, jobs, fares, crime with break-ins and hold-ups, three acts, endings and more), a compiled town core for gossip.
- Systems plug in the same way, keep their own state, and speak by 35 named events. Kinds of deed are rows in a table. A second shop window is one row.
- 28 people in play, written in code. Its large data folder (119 people, routines, 54 jobs, 61 line files) mostly drives nothing in play.
- News passes between nine people by their timetables and between the rest by nearness. One damage deed at a time in the compiled part.
- Saved game 24,000 to 32,000 characters at first; its own budget of 200,000 is passed after about four busy weeks.
- He last played its depth on 18 November; its looks and hands he disliked (21 December: "I dont like it at all").

**C. The trial of 24 December** (branch town-evening-1): the evening's scenes and words run on the town's rules. By its own report 2,076 of 2,076 cases pass (1,885 of them typed sentences read by the evening's own reader), people must be together to tell, eight weeks run without a fault but the size of the save. Not shown: the town's people living that evening in a street; the picture.

**D. The join of 22 to 23 December**: the driving game and build B ran as one with a small piece of 70 lines between them. A crash was seen, told and remembered after a restart; with the picture, one street, two people, five rules bent. Clashes found: 24. Guess for the rest: 95 to 245 hours of session work.

**E. Beside them**: a town core in C# (about 48,000 lines: sight, memory, claims, talk, economy, police, story), older than the blueprint, with a twin in Unreal's language (102,949 rows equal), of which build B uses a compiled part; so there are three sets of rules, written at different times; police chases and car theft without a picture (947 runs: a good driver caught 62 times in 100 in today's street, an ordinary one 58; in the whole quarter 22 and 25; the police know only what they saw and hand their facts over; thursday-2026-12-24/chase/REPORT.md); the whole Hook drivable with plain houses for all, a lap at 128 pictures a second by day and 118 at dusk without a standstill, without the town's people (his PC, hook/REPORT.md); one dressed road of the Hook he said yes to (Back Parade) and houses for all; eleven voices; 97 sounds; a clothes tool; ten garments; 43 rules made general but not in any game; a story read blind at 7.6 of 10.

By yesterday's list, of 1,096 rows 317 stand in build B, 58 in the evening's rules, 99 in the game he plays, 26 in Unreal, 596 nowhere.

## 4. What AI players and he say of the newest night (three fresh players, 25 December)

- Alive: Ron speaking first; his own words passed on by another; the constable coming to him with the hole behind his ear; Rita nailing planks over his hole ("I have not had this in GTA and not in Red Dead"); the book writing itself; the count of who is at which window.
- Dead: passers-by without a name who walk through the glass; the woman who does not see her own broken window (mended since, untried); the book that stops writing; a man announced who never comes; the same Wednesday again: "What I did does not stay". Would he play another night: no; a Thursday: at once.
- The owner on 24 December: "a lot livelier and interesting than what we had before"; he never came to the window and did not know the story was there.

## 5. Every way of working so far (longer, with sources: scratch ways.md)

| Way | When | Cost | Made | His words |
|---|---|---|---|---|
| Unity sessions, then a studio of roles and rules | July to 22 Sep | not recorded | town rules, no street; three quarters of commits were its own tooling | none found |
| One, then three Unreal sessions with lists, gates, weekly orders | 22 Sep to 19 Nov | not summed | "one 48-metre street" after 6,240 commits | "we don't want a gossip simulator" |
| One shot of the whole game | 20 Nov | 7.5 h | 6 of 41 stories, most thin; 2 of 12 sampled rules real in play, 217 dead rules, though 491 tests passed | none found |
| Design first | 23 Nov to 7 Dec | not summed | the blueprint, the foundation, the story | "goal is eoy 2027" |
| Hourly steps, tests first, separate checker | 7 to 22 Dec | 218 sessions, 81 h building and 79 h checking, about 97 points | 17 of 65 steps; planned time passed 3.4 times; looks and feel 5.3 times, rules 1.4 | "I dont like it at all" |
| A cheap builder (DeepSeek) first | 8 to 16 Dec | about a dollar a try | 2 of 10 steps passed | "hoping for a lot more progress" |
| One long run, one page, fresh players inside (driving) | 21 to 22 Dec | 21.4 h, 28 points | block, car, crashes, people | "easily the best piece of work we've ever produced" |
| Long runs by craft | 22 to 23 Dec | movement 18 points, clothes, man, place about 4 each | better walk, body, night street | "a lot better", then "still weak in general" |
| Sixteen jobs side by side by craft | 24 Dec | about 50 points | the night; 5 to 7 points of it in the game he could start | "Wtf 48%? What do we have to show for it?" |
| One owner, one piece, fresh players inside | 25 Dec, running | 5.8 of 10 points at 11:49 | third build of the night | not played yet |

- In the driving run eight of the twelve things he praised stood after six hours; all 57 targets were "met" while players or he contradicted 30; four of his eight faults were named by none of 14 AI players; about 16 breaks of the game's own rules, because its page named none.
- First of a kind against the next: a room 23.8 h, then 0.75; a street 21.5, then 0.95; a person 14.2, then 2.75; a garment 6.8, then 0.8 (first ones made in steps, later ones as timed jobs in long runs; most judged by nobody since). The next ones stand in test places, not in the game.
- Things that worked and broke when something was added or joined: steering, arms, the walk against the old one, speed with other windows, passers-by changing clothes, injuries, news between people who never met.
- Finished work that no player met: 97 sounds for ten weeks, the garments, the chases, the Hook, 43 general rules, the town's 29 systems since 18 November.
- 54 of 100 of the cost on 24 December was sessions reading their own memory again. Helpers were 74 of 100 of the driving run's cost.
- "Four times in three days something known was forgotten" (24 Dec); his words: "Cant have that anymore."

## 6. Limits

- Allowance: 64 of 100 used at 12:13 today; new week Monday 13:10, still at half price; from 4 January every point is worth two. Work stops at 88. He wants no more accounts, no paid services.
- A long run used 0.3 to 1.3 points an hour at half price. The driving run would be 56 of 100 of a week from January.
- His PC: AMD RX 6700, 3440 x 1440; one game window at a time (10 to 15 GB of memory). Rules without a picture run anywhere, also in the cloud. Speed must be measured alone.
- He plays 10 to 40 minutes at a time, evenings and weekends; plays nothing untested; will not read long texts; wants one short thing to hear or see.
- Friends play on 3 January the whole evening. Release wanted by the end of 2027; the prototype was wanted by the end of 2026.
- AI models lose the thread: one model solved 69 of 100 tasks on clean ground and 49 on top of its own earlier work (survey of December 2026).

## 7. Added on 26 December, 02:10

- He walked the look test at 22:52: "nice lighting, mood"; good: street texture, puddles, paint; bad: "curbs, fog/light in front of car, lighting on hair". Its shops stood 3.4 to 5.6 m wide, our map says 6.0. Judges before him had named neither kerbs nor hair (look/REPORT.md on his PC).
- 22:59: "the game runs full 24h days so it should have the light of a full 24h cycle". The blueprint's numbers had it (light-weather.json), a line of 7 October had not; replaced.
- 22:52: "A rules only one shot but it means nothing if playtesting is bad and passes slop."
- The mended night took 9.7 and 1.5 points. Its last outside player (outside3): never stuck, never five minutes without something new, would play one more night; SERIOUS: a Yes to their own question forgotten four times, five answers beside the point, two wrong lines in the book; "Would I hand this to a friend tonight? No." He played on written lines only.
- Kiln (24 to 25 December, 18.2 hours, 4.15 points): Frank's jacket lost its first blind round 45 to 50 and 44 to 49, cloth judged better, shape from behind worse; the tunic took about 5 hours where the jacket had taken 16.7 with the building of the tool in it; nothing of Kiln is in the game (kiln/STATE.md on his PC).

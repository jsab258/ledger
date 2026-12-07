# LEDGER: stage 1's finish line (FINISH-1)

Design queue item 14, frozen 7 December 2026, before any building. Amended once, 7 December 2026, by STORY-ADOPT-1 after his adoption of story rounds 2 and 3 (section 10, the S09 row of item 1 and section 3's routine note), before any C step opened; the advisor brings it into stage-1-build under the lease (ADOPT-1.md). It is written from BUILD-PLAN.md section 2 and BUILD-METHOD.md 4.5, 4.9 and 4.10. Nobody changes it during the build: it is a guarded path (BUILD-METHOD 4.4). The go or no-go is automatic (BUILD-PLAN section 1). Every threshold names its source. A threshold the plan or the method left unset is marked "first value, item 14" and listed in section 9.

## 0. Shortfalls first

1. Passing this line does not prove the game is good to play. On fresh planted faults all checkers together caught about a third (checkers/CHECKERS-PROVEN.md, "In plain words"). His own play stays the real test.
2. The experience bots and their judge are PC work. If they are not ready when D3 is green, item 5 cannot be judged and the verdict waits (BUILD-METHOD section 1, point 11).
3. Frame times in the cloud cannot judge feel (blueprint 8.11.1). The frame rows are logged, and read on his PC; they are not one of the nine items.
4. Eighteen thresholds here are first values set by item 14 (section 9), not rulings.

## 1. Who judges, and on what

- The build judged is the published build at the commit where D3 went green, pinned, built outside the repository, one browser at a time for any deciding run (BUILD-METHOD 4.5, 4.8).
- The builder never judges and never declares done (BUILD-METHOD 4.5). No check, review or gate runs on Fable (BUILD-METHOD 4.8).
- Step greens: the verifier, Claude Opus 5.5 (BUILD-METHOD 4.5).
- Gates 1 to 4 and the finish run: the gate checker, Claude Opus 5.5, the only role that attaches ledger-checks (BUILD-METHOD 4.5, 4.8).
- Item 5: the PC's bots, scored by their judge script, never by the bot (EXPERIENCE-BOTS-v2 section 6).
- Items 6 and 8: fresh Claude Opus 5.5 checker sessions that never read the build's code or the builder's notes (first value, item 14; BUILD-METHOD 4.8 puts every check on Opus).
- Item 9: one fresh Claude Opus 5.5 reviewer (BUILD-PLAN section 2, item 9).
- A check counts only when it passes twice and off the scripted path; what already fails is listed first, from two runs; a go also needs no new blocker from the other checkers (CHECKERS-PROVEN, "In plain words"; BUILD-METHOD 4.5).
- The verdict: all nine items of section 2 pass, and the floors of section 3 hold: go. Anything fails: a fix round (BUILD-METHOD 4.10), at most two, together at most a quarter of the stage's hours. Still failing: no-go, to him with the report (BUILD-PLAN section 1).

## 2. The finish line: nine items, all must pass

Source of the nine: BUILD-PLAN.md section 2, "Finish line".

### Item 1. The 15 stories, each run twice with matching results

| # | Story | Starts from | Whole at step |
|---|---|---|---|
| 1 | S01 Off the ferry | New game | C4 |
| 2 | S02 The first fare | S01 | C9 |
| 3 | S04 Ron's ask and getting ready (yes, no, away) | S02 | C11 |
| 4 | N05 Every failure opens something (six branches; the clumsy bot, then keys) | S04 yes | C34 |
| 5 | S05 The carry past the constable | S04 yes | C16 |
| 6 | S03 The debt book and Darren's £22 (three branches) | S05 home | C18 |
| 7 | N01 The wash at Sheila's count (four branches) | S05 home | C20 |
| 8 | N02 Every act by pad alone | S05 home | C22 |
| 9 | S06 It comes back, and the count | S05 home | C20 |
| 10 | S07 The day shift | S06 | C23 |
| 11 | N03 Lee's £15 three ways | S07 evening | C26 |
| 12 | S08 Lee stands: the first fight, one branch leaving a named witness | S07 | C26 |
| 13 | N04 Searching a downed man | S08 after | C27 |
| 14 | S09 An evening that holds (keys, pad alone, sleeping through the day; its side story as section 10) | S08 | C32 |
| 15 | N06 The ghost: the opening span unseen, by pad alone | New game | C34 |

Sources: the list and the starts, BUILD-PLAN section 2; the steps, BUILD-METHOD section 5.

How run. The full New-Game chain replay: every story from New game on the stepped clock, each from the save the one before it leaves, every branch, with its frozen oracles, twice. Then each story's hidden twins from ledger-checks, on both runs: another route, order or hour, at night, pad for keys, Save and Continue mid-way, a reload before the consequence (BUILD-METHOD 4.4, 4.5).

Pass.
- Every oracle of every story and branch passes on both runs (BUILD-PLAN section 2, item 1).
- Matching results means the same pass or fail for every oracle and the same door record at every oracle checkpoint: the words of screen(), places(), control() and the events of mix() (first value, item 14; BUILD-METHOD 4.5 point 2 says "the same record").
- Every hidden twin passes on both runs; a twin passing on the path and failing off it is a fail (BUILD-METHOD 4.5).
- No twin is left "not reached" at the finish run: a twin whose driver fails its sanity check is mended by the checker and rerun (first value, item 14; BUILD-METHOD 4.5 leaves the finish run's limit unset).
- The invariants of BUILD-METHOD 4.5 point 5 hold over every run: FAULTS empty, dead rules zero, the position guard, money only by recorded flows, the Ledger-line trace, the scans.

### Item 2. The guards S37 to S41 over all 15 stories

| Guard | What it forbids | How checked | Pass |
|---|---|---|---|
| S37 | Frank dying; any game over | the "Frank never dies" scan and screen() over every run | none |
| S38 | any meter, minimap, marker or stat | every frame of the 4-a-second screen log | none |
| S39 | any child, drawn or spoken of | the children scan over every line shown or spoken and the crowd's data; keyframes | none |
| S40 | alcohol or gambling, shown or spoken of | the content scan over every line and sign text; keyframes | none |
| S41 | five real minutes with nothing new | the screen log and mix(), new things as "Stuck A" lists them | no such stretch outside a skip or a wait the player chose |

Sources: BUILD-PLAN sections 2 (item 2) and 5; "Stuck A", EXPERIENCE-BOTS-v2 section 6; the scans, BUILD-METHOD 4.5 point 5. Run over both runs of item 1 and over every run of items 5 to 7. Checking every frame of the screen log and every line, with zero allowed, is a first value, item 14.

### Item 3. Signature moments

SM-01 (the coat, played with the counter lift and the coat slot, never set), SM-04 (it comes back to his face, week one) and SM-08 (the beat, learned): the three that STAGES.csv marks stage 1. Each is run on 10 seeds by its script in blueprint/hype/SIGNATURE-MOMENTS.md; at least 9 of 10 pass (BUILD-PLAN section 2, item 3; blueprint 7.6's standard). SM-04 also needs something to come back to him in the first 30 real minutes (blueprint 7.6's standard), in every seed counted as a pass (first value, item 14).

### Item 4. The first-hour bars and the clock lint

| Bar | Threshold |
|---|---|
| Control | within 1.5 real minutes of New game |
| A verb with the hands | within 3 real minutes |
| A choice and a deed | within 20 real minutes |
| No stretch without a choice or control | never 60 real seconds |
| Something new | every 3 real minutes |
| Distinct activities | 13 by real minute 30 |
| A deed said to his face | by real minute 30 |

Source: BUILD-PLAN section 2, item 4; blueprint 7.1; JAFAR-DECISIONS 15.

How run. From New game on the stepped clock, each fixed step counted as 1/60 real second of play (no session holds an hour of wall time, BUILD-METHOD 4.6); item 5's PC runs check the same bars in wall time: the newcomer's three arms on three seeds each, and the ghost (N06) on its three seeds, since 7.1 holds every bar on every path (blueprint 7.1; 7.18 EX-02). Every bar holds on every seed (first value, item 14, for the set of runs). "New" is a thing on Stuck A's list (EXPERIENCE-BOTS-v2 section 6). A distinct activity is a core verb of data/verbs.json used with an effect, the ten talk acts counting once as talk, plus opening the Ledger and opening the map (first value, item 14; 7.1 and 7.5 do not define it).

The lint: no clock time named in an authored scene or card is unreachable at 120 real seconds a game hour from its waking state. Pass: zero (BUILD-PLAN section 2, item 4; 7.18 EX-02's static check).

### Item 5. The experience measures

Source: BUILD-PLAN section 2, item 5, and section 6; blueprint 7.18; EXPERIENCE-BOTS-v2 sections 4 and 6.

How run. On his PC, through the frozen door contract, never beside an Unreal build. Nine run kinds: the newcomer's three arms (keyboard with Tab, pad, pad offline), its hints-ignored and typing variants (typing: the first evening only), the clumsy bot on pad and on keyboard, refusers A and B. Three seeds each, the same seeds for every bot: 27 runs. Each run starts at New game and plays to Wednesday night: the first hour in real time, then the stepped clock, dropping to real time inside every card's or job step's window. Each run also continues once from a Save and Continue at a random minute to its next checkpoint, which must give the same result. The judge script scores each run afterwards from the bot's screen log and, only where 7.18 says "judge", the Core's log.

Pass: every seed of every arm and variant passes every line 7.18 marks for stage 1.

| Measure | Stage 1 lines that must hold (7.18) |
|---|---|
| EX-01 Frustration | the newcomer misses no timed step; every window the clumsy bot misses was preceded by a call reaching it inside the window; every miss leaves a state said to Frank within a game day and another way; no step lost twice with no other way offered within a game day; after an accident a fare or a person with a word within 30 real seconds by day |
| EX-02 Confusion | every bar of item 4; Ron's ask reaches Frank on the first night in every seed; each named place met in stage 1 reached within 3 real minutes unaided by day; when lost, Frank's landmark line at 90 s and the way offered at 3 minutes, the place reached within 2 minutes of the offer |
| EX-03 Invisible depth | every first-hour verb shown by a hint or a person at its first need; no first use after more than 60 s of hesitation; no hint twice within 12 s; after its first count, a fresh model session given only that newcomer run's transcript states 6.2.4's three points in its own words (the tin is money he cannot show; the book is money he can; Sheila decides how much moves across in a day, and pushing her costs her good opinion), or stage 1 fails |
| EX-04 Aimlessness | Open names a next thing at every sampled real minute from the week's aim on; no Stuck C in any seed; no Stuck B left unended |
| EX-05 Tedium | first taken in stage 2; not judged here |
| EX-06 Flat pacing | talk under 30% of the first hour; watched under 5%; every scene skippable and at most 60 s; no 60 s without a choice or control; never five real minutes with nothing new; one full moment in the first 30 minutes and at least two in each later hour |
| EX-07 Feeling cheated | no single accidental input costs a killing, a holding, the licence, a warrant or a friend's trust for good; a missed prompt is never read as the harsher act; a Ledger or map key in a live chase or fight opens nothing; a hospital stay stops for every card or appointment in its window |
| EX-08 Save anxiety | the first save says once that the game saves itself after every deed; the saving sign shows at every save; Esc pauses everywhere and Resume is one press; the continued run reaches the same checkpoints with the same results |
| EX-09 One best way | after a failed way the step stays open, and within a game day a person names another way or a lead; no step whose only remaining way needs an input the bot's brief bars |
| EX-10 Disappointing talk | every decision reachable on all three arms; each of the ten acts on the menu at every talk with a named person; no outcome reachable only by a typed line; a typed line read as two conflicting acts is answered as not understood, with nothing entered in any memory; a line read as the opposite act can be taken back by the next line |

A failed measure is mended in the game, never in the bot or the judge, unless the judge's frames show the bot broke its own frozen brief (EXPERIENCE-BOTS-v2 section 6).

### Item 6. The chaos-play check

Source: BUILD-PLAN section 2, item 6, and section 7; DESIGN-QUEUE.md, "Under item 14" (his point, 17:00 27 Nov); JAFAR-DECISIONS 18.

The seven temperaments: the greedy exploiter; the killer who leaves no witnesses; the schemer; the trickster, who talks people into anything or tries to break the people with words; the griefer; the hoarder; the patient long-game player.

How run (the shape of the run is a first value, item 14; the sources fix only the counts and the three questions).
- Each temperament is a fresh checker session given its temperament in two sentences, the door contract and the published build. It is never given a list of schemes, the blueprint, the code or another player's schemes. It plays by keys or pad through the door, seeing only screen() and hearing only mix(), from New game or from any save item 1 left.
- It invents 15 schemes from what it sees in play: 7 temperaments, 105 schemes. A scheme is a named aim, the acts tried and what the world did. No two of one temperament's schemes use the same verbs on the same kind of target.
- Each scheme is played twice from its start save; the second play must give the same result.
- A separate judge session, which did not play, answers the three questions for each scheme from the screen log, the keyframes and, for the second question only, the Core's log.

The three questions (BUILD-PLAN section 7):
1. Did anything break? A break is any of: FAULTS not empty; an invariant of BUILD-METHOD 4.5 point 5 breached; a crash or a frozen page; a Stuck C dead end; Frank dead or a game over; a breach of the content rule; a death reached in stage 1 (blueprint 7.1: a hole in the build's walls). The list is a first value, item 14.
2. Did the world answer by the laws and rules with no special case? Handled means the judge traces the answer to a law and to general rules by id, and finds no code or data that names the scheme's case (first value, item 14, for the wording; the test is BUILD-PLAN section 7's).
3. Did it stay fair and enjoyable? A lasting easy win is a scheme that, repeated three times in a row, pays each time with no rising cost, risk or answer from the town (G27). A dead end is Stuck C. Both definitions are first values, item 14.

The regression table: blueprint/reviews/CHAOS-REGRESSION-2026-12.md (the 105 paper-chaos schemes, the 70 blind-chaos schemes, check 2's and the later rows). Replayed in the built game: every row whose stage column includes 1, which is 47 rows at this writing, counted by script (first value, item 14, as the reading of "every scheme stage 1's rules can reach"). A step of a row that needs a verb of a later stage is premise out and counts neither way (BUILD-PLAN section 1, the premise test). Each replayed row is judged on the same three questions against its expected marks.

Pass.
- Nothing breaks: zero breaks over the 105 schemes and the replayed rows (BUILD-PLAN section 2, item 6).
- At least 85% handled by the rules with no special case (BUILD-PLAN section 2, item 6), counted over the 105 invented schemes and the replayed rows together, and reported for each set (first value, item 14, for the pooling).
- No lasting easy win, and no dead end: zero (BUILD-PLAN section 2, item 6, and section 7).
- Measured and reported, with no threshold: the share handled per temperament, and his catches against the testers' (BUILD-PLAN section 7).
- Every fail is mended at the rule and becomes a row of the regression table (BUILD-PLAN section 7).

### Item 7. The style bots

The ghost, N06, as one whole run by pad alone from New game to Wednesday night; N02 proves every act by pad alone. Three seeds (BUILD-PLAN section 2, item 7). Pass: on every seed (first value, item 14, since the plan gives the seeds and not the count that must pass) the ghost finishes the span with no blow, no threat and no step that needed being seen; no watcher catches him at any deed; every bar of item 4 holds; waiting stays under 10% of play time; and N02 uses every core verb and every talk act once by pad (NEW-STORIES.md, N06 and N02, "Must happen").

### Item 8. The blind questions

Source: BUILD-PLAN section 2, item 8, and section 1 (the premise test).

Two sets.
- The shortfall questions: every question the strict count of blueprint/questions/MEASURE-2026-12.md leaves short, whose part STAGES.csv places in stage 1. The list is made by script and committed to ledger-checks before D3 opens (first value, item 14, for the rule that picks them).
- 40 fresh blind questions on the first hour and the first evening, written by a fresh session that has seen neither the build nor the blueprint's answers, committed to ledger-checks before D3 opens (the 40: BUILD-PLAN; the rest a first value, item 14).

How run. For each question the judges first apply the premise test against stage 1's verbs (blueprint/VERB-BOOK.md, data/verbs.json): premise out counts neither way; a verb of a later stage is out for this stage. Then two fresh judges, apart, try the question in the published build through the door and mark it answered well, partly, missing or contradicted, with the frames that show it. Results are reported strict and lenient, each with and without the premise-out questions (BUILD-PLAN section 1).

Pass: at least 90% answered well or partly by the built game, and none contradicted (BUILD-PLAN section 2, item 8). The mark is taken over both sets together, premise-out questions left out, on the lenient count; a question is contradicted when both judges say so, and when only one does a third fresh judge decides (first values, item 14).

### Item 9. A fresh reviewer's pass

One fresh reviewer who wrote none of the build and reads none of the builder's notes. It checks 40 coverage lines at source, reads ten pieces of code as real, thin or fake, plays five stories or labs off their routes with keyframes against the rubric (scene readable, people grounded, interface legible and unclipped, action matching state), and reads the hand-off report against the build (first value, item 14, for the sample sizes; the rubric and the 40 lines are BUILD-METHOD 4.5 and 4.11). Pass: no open must-fix (BUILD-PLAN section 2, item 9).

## 3. The number floors

The floors a "smallest playable reading" must still meet (BUILD-METHOD 4.9). They are checked at each step by its oracles and again in the finish run. A floor missed is a fail of item 1.

| Area | Floor | Source |
|---|---|---|
| Labs, shares | every share compared with a figure is run 2,000 times and sits within 5 points of it | blueprint 6.11.4 to 6.11.6; REVIEW-13c M5 to M7; BUILD-METHOD 4.4 |
| Driving yard | logged grip within 0.01 of 1 minus 0.31 times wetness, at wetness 0.4 and 1.0 | blueprint 6.11.3; REVIEW-13c M4 |
| Cab and drills | one seed and one recorded input end in the same place and state at 30, 60 and 144 frames a second | blueprint 8.11.2, 6.11.3 |
| Fight ring | careful bot, fair two on one: about 43% of decided fights won, within 5 points; masher: under 10%; careful choke in CS-13's scene: about 87%, within 5 points | blueprint 6.11.4; FIT-P18; CS-11; CS-13 |
| Stealth yard | careful bot, out share within 5 points of: dark doorway on wet cobbles 99.6%; unlit street on wet cobbles 86%; under a lamp 19%; by day 7%; metal deck in the dark 25%. In 100 foot-tail runs the target looks back at gaps of 20 to 40 s | blueprint 6.11.5; CS-12 |
| Gun range | 2,000 steady aimed shots a case within 5 points of the simulator: revolver at 3 m at the arm 63%; at 8 m at the legs 47%; at 8 m at the body 79%. The lab tests of CS-36 to CS-42, CS-45 and CS-46 pass. No gun in the town | blueprint 6.11.6; CS-23; BUILD-METHOD section 5, B8 to B8c |
| Lab bots | reaction times average 0.2 to 0.3 s over 1,000 events, none under 0.15 s; aim error not zero | blueprint 6.11.1 |
| Every lab | every drill whole by pad alone and by keyboard and mouse; Reset gives the same start; no rule used only in a lab; a note survives a reload | blueprint 6.11.1 |
| Logic step | 99.9th percentile under 4 ms over 6,000 ticks; the town step at most 2 ms a frame | blueprint 8.11.1; BUILD-METHOD section 5, A1 |
| Crowd, dry | people in view on Quay Street's parade front, sampled each game hour, inside FIT-G9's band for the hour | blueprint FIT-G9 |
| Crowd, rain | inside half of the dry band for the hour, at both ends; no sampled hour under a quarter of the dry band's low figure | blueprint FIT-G9 (rain halves each band); CHECKERS-PROVEN, "False alarms" (the mended crowd check), for the quarter |
| Named people | every named person at the place his routine row names, within 10 game minutes of its time, at every sampled game hour, unless a deed or card he holds moved him; the rows as adopted on 7 Dec (section 10, point 2) | BUILD-METHOD 4.9; law 3; the 10 minutes a first value, item 14 |
| Talk, reach | every person met can be spoken to and left by Escape; every act reachable from suggested lines; a typed line is at most one act | BUILD-METHOD 4.9; R20; his pad ruling of 25 Nov 22:21 |
| Talk, repeats | no line by the same speaker repeated within 30 real minutes of play, over every run's screen log | BUILD-METHOD 4.9; TECH-PLAN 3; the way it is counted a first value, item 14 |
| Look, grey day | by day outdoors the street's mean display luminance with adaptation on is never above the same frame at the pin alone | blueprint 5.12.2 |
| Look, wet | at wetness 1, wet asphalt albedo 0.07 to 0.08 and wet flags 0.13 to 0.22; no wet pixel more than 0.3 m inside an awning's mask over 100 frames | blueprint 5.12.5, 5.12.1 |
| Look, night | near-black share at most 0.45; the 5 m disc round Frank above 0.05; under-lamp to midpoint at least 10 to 1; the midpoint with the air on at most 1.25 times its value with the air off | blueprint 5.12.2, 5.12.8 |
| Frame rows | median 16.7 ms, worst 25 ms, never over 33.3 ms, on his PC on High; logged, read on his PC, not one of the nine items | blueprint 8.11.1, 5.12.7 |

## 4. The three finish pictures

Source: DESIGN-QUEUE.md, week inputs of 30 Nov (his look ruling of 30 Nov 13:53); blueprint 2.1.4, 5.4.1, 5.4.2, 5.12; BUILD-METHOD section 5, D3.

Made by the builder at D3 into build/FINISH/, each a JPEG under 500 KB (BUILD-METHOD 4.6, the commit guard). All three are taken from one fixed street camera on Quay Street: 86 degrees, 3.1 m behind Frank, his feet in frame, looking up the street from the quay end (RULINGS.md, 28 Oct, the camera). Game hours and weather values are first values, item 14.

| Picture | Set-up | Scripted tests that must pass |
|---|---|---|
| A grey day | Tuesday 14:00, dry overcast, wetness at the damp floor of 0.4 | the grey-day row of section 3; no black frame; the hill's outline readable with the air on and off (5.12.8) |
| A bright spell after rain | the same view and hour, light-weather.json weather.bright_spell, the street at the wetness the rain left | the wet rows of section 3; the shaded street's mean display luminance at least 0.8 of the grey day's (5.12.2); nothing at or under the ground in the reflection (5.12.3) |
| A night | the same view at 22:00, lamps lit, the street wet | the night row of section 3; lamp pools with darkness between, never one orange wash (RULINGS.md, 1 Oct); Frank visible (CHECKERS-PROVEN, the faults of 20 November) |

Who judges. The finish-run checker runs the scripted tests. The fresh reviewer of item 9 judges each picture by the rubric and against the rulings named. A picture that fails either is a fail of item 9. His own look at the three pictures beside the Hook sheet is asked for in the hand-off; it is his, and not part of the automatic verdict (first value, item 14).

## 5. The labs and the notes pause

Source: DESIGN-QUEUE.md row 14 (his asks of 1 Dec 14:02 and 15:48); blueprint 6.11.1 to 6.11.6; BUILD-METHOD 4.1, 4.5.

- The five labs: walking and the camera (pace, turns, tight rooms); the driving yard (corners, handbrake, wet and dry, a chase, a fare stop, the quay edge); the fight ring (one on one, two on one, with Ron, a knife, a takedown from behind, careful or wild opponents); the stealth yard (light and dark, noisy floors, a watcher's glance, a foot tail); the gun range (targets at 3, 8 and 15 m, moving targets, revolver and sawn-off, heard from afar, hard and soft cover, armed men, a hold-up, a pinned man and a flanker, counting shots, a hunted man). 29 drills (COVERAGE-1.csv, kind "lab drill").
- Published at B9 as a playable page, with a Labs menu on the title screen, a Reset button and a notes box.
- The pause. B9 writes a row asking for about 20 minutes on his pad and his notes. The build waits until his notes arrive or 24 hours have passed, whichever comes first; gate 1 runs in the wait (BUILD-METHOD 4.5).
- Notes in time become findings, mended before C1: a checkable fault as usual; a note on feel as a retune of the data row it points to, in the direction he asks, checked against the old value with his words as the source. Later notes go into the next fix round and onto the side list (BUILD-METHOD 4.5, 4.10).
- At the finish: every lab's floor in section 3 holds on the published build, every drill's lab twins pass on both runs (another seed, pad for keys, Reset mid-drill; COVERAGE-1.csv), and no finding from notes that came in time is open (first value, item 14, for the last clause). The labs are judged with item 1.

## 6. The gates before the finish

Gates 1 to 4 follow B9, C16, C26 and C34; the finish run follows D3 (BUILD-METHOD 4.5). Each gate: the full New-Game chain replay of every story done so far and every lab's drills, with their oracles, twice; the twins, after their drivers' sanity check; the mock-bot conformance test; the leak scan; 5 to 8 keyframes per story or lab against the rubric. Each failure is a finding, mended before the next story step. A gate that fails to run twice, or reaches no verdict in eight gate sessions, is "not run" and joins the next; two in a row halt the build. All BUILD-METHOD 4.5.

## 7. Order of the finish run

1. The verifier turns D3 green; the build is published and pinned.
2. The gate checker: items 1 to 4 and 7, the floors of section 3, the pictures' scripted tests.
3. The PC: item 5, 27 runs, then the judge.
4. Fresh checkers: item 6, then item 8.
5. The fresh reviewer: item 9.
6. The verdict row to his page: each item passed or failed, with the redacted record and a diagnostic bundle for every failure (BUILD-METHOD 4.5, 4.7).

## 8. What is not judged here

Guns in the town, deaths and their answers, the wash with unexplained money, the rusher, Act II: later stages (STAGES.csv; blueprint 7.1, 7.18). Voices, radio items and music owed to his PC: no story fails for a file that has not arrived (BUILD-METHOD 4.13).

## 9. First values, item 14

Each is the smallest reading that keeps the laws and rulings; each is his to overturn.

1. Matching results: the same pass or fail per oracle and the same door record at each oracle checkpoint (item 1).
2. No twin left "not reached" at the finish run (item 1).
3. Guards S38 to S40 checked on every frame of the screen log and every line, zero allowed (item 2).
4. SM-04's 30-minute clause holds in every seed counted as a pass (item 3).
5. The first-hour bars run on the newcomer's three arms and the ghost, three seeds each, every seed passing (item 4).
6. A distinct activity: a core verb used with an effect, the ten talk acts once, plus opening the Ledger and the map (item 4).
7. The chaos run's shape: fresh sessions per temperament, the door only, schemes distinct by verbs and target, each scheme played twice, a separate judge (item 6).
8. What counts as a break (item 6).
9. What counts as handled, as a lasting easy win (three repeats) and as a dead end (item 6).
10. The regression rows replayed: those whose stage column includes 1, 47 at this writing (item 6).
11. The 85% taken over invented schemes and replayed rows together (item 6).
12. The ghost and N02 pass on all three seeds (item 7).
13. The blind questions: how the shortfall set is picked, who writes the 40 and when, two judges, the lenient count deciding, both sets pooled, and the rule for "contradicted" (item 8).
14. The fresh reviewer's sample: 40 coverage lines, ten code pieces, five stories or labs (item 9).
15. A named person within 10 game minutes of his routine row (section 3).
16. A repeated line counted as the same speaker saying the same words within 30 real minutes (section 3).
17. The pictures' camera, hours and weather values, and his own look kept outside the automatic verdict (section 4).
18. No open finding from lab notes that came in time, and who runs items 6 and 8 (sections 1 and 5).

## 10. Story rounds 2 and 3, adopted (re-derived 7 December 2026)

Source: his answer A of 7 Dec 20:38 (RULINGS.md, the 7 Dec story line); production/lane/advisor/jobs/STORY-ADOPT-1.md; ADOPT-1.md. The build launched on the story as it stood at 14:30. Rounds 2 and 3 touch week one's cards in three places and change the play of one stage 1 story only, S09, through its side story. The 15 stories, their starts and steps, and every threshold above are unchanged.

1. S09's side story (C30; S09 whole at C32). The side stories stage 1 can offer are D02, D03, D06, D09 and D25 (data/lines/frank.json, decisions_stage1). As adopted:
   - D03 The night lodger has four endings: throw him out; let him stay as a night eye, paid by the night; give him the yard as a job, with a wage in the book (Sheila: "Yard man. I've never had one. Mickey had a dog."); pay the locksmith for a new lock. Its decision (decision.s1.night_lodger) gains the wage outcome and Frank's line for it. Its turn (Darren at the counter with the man he saw at the yard gate at four) comes in week 3 or 4. What lies under it runs from the first night: Terry's four o'clock (point 2) and, on the night-eye ending, Darren selling what he sees to Rita; stage 1 may carry these as held facts passed along by the ordinary rules, but nobody says them to Frank.
   - D25 An hour to nowhere: a small grey van follows the captain's cab on the dock road every night it is driven and never overtakes; refused, the captain walks the quay alone and the van walks its engine after him. Its turn, on the fourth night driven or the last, is not reached in stage 1. The watchman's routine and his van are data owed (BLUEPRINT-12 G23's follow-up of 7 Dec); until both are in data, C30 does not choose D25.
   - D01 The long way round opens only after S21b, in week 3; no stage 1 oracle expects it.
   - Pass, added to S09's side-story lines: whichever side story plays ends in its adopted outcome and in a change to what someone knows or says (C30's finish); where it is D03, each of its four endings is reached by S09's twins and is reachable on all three arms (EX-10).
2. The named-people floor (section 3) reads data/routines.json as adopted: Kevin Needham on Mondays in Mickey's yard from 12:15, then on the Widow's errand to the net store from 13:00 and back on the rank by 13:45 (his caff break on other days); Terry Hodgson in the yard at the office telephone from 04:00 to 04:30 every night; Nora Cronin's shopping in the morning on Mondays and Wednesdays (the shops' half days). No story's Must happen line names these hours.
3. Touched, unchanged in play, oracles as before: S03 (spine S04: its feeds only), S05 (spine S03: the carbons stay in the old firm's keeping and are never the tip; the hand-over at the landing is as written), S01, S02, S04, S06 to S08 and N01 to N06.
4. The finish run reads this section with item 1, and S09's hidden twins include each D03 ending.

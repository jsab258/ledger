# BLUEPRINT 06: The interface and the Ledger

Part of the LEDGER blueprint; the index, the rules of reading and the conflicts are in BLUEPRINT.md. What is on screen: almost nothing, plus Frank's notebook and a paper map.

Each entry: how it works; its standard and test; the source of the standard; its status; its coverage row. Conflicts are numbered C-nnn and listed in BLUEPRINT-11-conflicts-and-gaps.md.


## 6.1 On screen in play

The minimal screen.


### 6.1.1 The prompt

- How it works: The prompt names the person ahead and in view, or what he can use, held 0.2 s before it changes. When two things share a key one prompt asks which, and a person with something to say is offered before a door. Every door, stair and person he walks up to has a prompt, and with two usable things in reach the wrong action never fires; a tester presses the key 500 times in crowded spots and counts misfires (pass: zero).
- Standard: ER-INPUT-02: held 0.2 s; everything usable has one. Raised by Y1.8 (GTA VI fails it): with two usable things in reach the wrong action never fires; a tester walk presses the key 500 times in crowded spots and counts misfires (pass: zero). Test: H: walk-up sweep
- Source: DESIGN §17 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §17 ER-INPUT-02; DESCRIPTION-2 §3; GTAVI-MAP-2026-11-21 Bars raised (Y1.8); PARTS-TREE 6.1.1
- Status: decided. Coverage row: 6.1.1.
- Checklist (23 Nov, top twenty no. 9; A11.10, A11.11, A03.10): missing: a hold or timed search (pocket lift, gun draw, searches of 2, 4 and 5 s) must show progress, and stepping away must cancel it predictably, with a check. Gap for the design proof; status unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.1.2 Subtitles

- How it works: A subtitle appears only with its audio (ruling 23 Sep), large and never under 24 units, with no overlap at four window sizes. It stays for its line plus 0.3 s, size has three steps, background box off, half or full, speaker's name on by default, and street chatter subtitles can be switched off. Subtitles are on by default and offered before the first sound.
- Standard: A subtitle shows only with its audio (ruling 23 Sep); nothing under 24 units; no overlap at four window sizes (ER-SCREEN-02) Test: S: layout test at four sizes
- Source: RULINGS; DESIGN §17 (his ruling or canon). Designed in: RULINGS 23 Sep; DESIGN §17 ER-SCREEN-02; DEFINITIONS-2026-11-21 §AX-01, §AX-02; PARTS-TREE 6.1.2
- Status: ruled (his ruling or canon). Coverage row: 6.1.2.
- Prior research: research/aaa-reference study 10 (file-read, a lead): subtitle default 39 units, range 34 to 54; research/ui-design: 36 at 1080 and 48 on his 3440 by 1440, at most about 40 letters a line, 7 to 1 contrast. Keep 24 as the floor, name 39 as the default, define the unit, check at 48.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G24.

### 6.1.3 The belief line

- How it works: A line low on screen says when Frank comes to believe something new, for example 'Ada saw you at the yard gate, he thinks'. Every perceivable change is shown by the world within 3 s and written in the Ledger within a game minute. It is in words with no icon and no meter.
- Standard: Within 3 s of a perceivable change (ER-CORE-02) Test: S: trigger each perceivable change
- Source: DESIGN §10, §1 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10, §1 ER-CORE-02; DESCRIPTION-2 §3; PARTS-TREE 6.1.3
- Status: decided. Coverage row: 6.1.3.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.1.4 Light and sound cues

- How it works: The picture's corners darken and lift with the same light value the watchers use (daylight 1, lamp 0.7, unlit street 0.25, doorway 0.12); the cue is darkness at the frame's corners, no meter. It must be readable under simulated protanopia, deuteranopia and tritanopia.
- Standard: Cue matches the rule's light value (DESIGN §2) Test: H: ER-EYES-01 with the cue off and on
- Source: DESIGN §2 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §2; DESCRIPTION-2 §3; DEFINITIONS-2026-11-21 §AX-11; PARTS-TREE 6.1.4 Reality check (CHECK D6): the four light values are a design scale, not lux; tie it to the period's lit-street levels (BS 5489-3:1989 classes, 3.5 to 6 lux on a side street, 5.4.2) when the watcher numbers are measured.
- Status: decided. Coverage row: 6.1.4.

### 6.1.5 Knowing the time

- How it works: There is no screen clock. N raises Frank's watch and the hour shows for 2 s; the clock over the Harbour Board and the office clock tell it, and the chapel bell strikes the hours by day. The hour can be known within 3 s anywhere. A game hour is 120 real seconds, so a game day is 48 real minutes and a game week 5.6 real hours (recomputed for the 48-minute day, his ruling of 24 Nov).
- Standard: The hour known within 3 s anywhere (ER-TIME-01); no timers on screen (ruling 23 Sep) Test: S: the watch glance; H: 'what time is it?'; addendum rules ER-TIME-01
- Source: rulings; addendum (his ruling or canon). Designed in: ADDENDUM §A31; ONE-SHOT-PROMPT §8; RULINGS 21 Nov; his ruling of 24 Nov (RULINGS on wip, his decisions page) (R2, the clock); DEFINITIONS-2026-11-21 The clock (version B); PARTS-TREE 6.1.5
- Status: ruled (his ruling or canon). Coverage row: 6.1.5. Conflicts settled: C-120, C-307.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.2 The Ledger notebook

Frank's notebook of people and events: the one place he sees where he stands.

- Week inputs (30 Nov, item 3), the claim builder for pad players (CONTRADICTIONS X-7; blind chaos BF13; his pad ruling of 25 Nov 22:21, RULINGS on wip advisor 399): a claim builder on the pad: one person and one deed from the Ledger's people and deed list, marked true or invented; it feeds letters, sold facts, planted stories and rumours alike, so a pad player can make every claim a typist can.
- Week inputs (30 Nov, item 3), the Ledger as an object (CONTRADICTIONS X-11; law 2, one life for every object; G13; blind chaos BF17): the Ledger is an object: lost, taken, thrown or burnt like any book. Frank starts a new one at once, keeping the Open page and the people he can recall; a finder reads it only as far as his shorthand allows. Law 2. Rules: G13. Stage 2 (searches and arrests take it, J2, R11).
 It is the same builder as 3.6.6's act menu (Ledger v2 L5.4), one builder, not two; true is offered only for what Frank holds in ink or pencil. Law 8. Rules: G24, G29. Stage 1 (the builder in talk); letters and planted stories at the stages STAGES.csv gives them.


### 6.2.1 People

- How it works: People holds what Frank knows of each person and what he believes they know of him, with how sure: said to his face is sure, saw them looking is 'thinks so', two heads together is 'guesses'. Frank's guess of what each holds of him is shown slot by slot in words, never icons. Any person is found in three inputs.
- Standard: Sure, thinks so, guesses by how learned (DESIGN §10). Raised by Y2.2: Frank's guess of what each person holds of him, slot by slot, in words (GV-02). Test: S: no entry without a source event
- Source: DESIGN §10 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10 ER-LEDG-02; GTAVI-MAP-2026-11-21 GV-02; DESCRIPTION-2 §20; PARTS-TREE 6.2.1
- Status: decided. Coverage row: 6.2.1.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.2.2 Day book

- How it works: The Day book lists events in order, each job step done or failed a line of about 22 words. Nothing is erased; a wrong belief is struck through with the day and the reason. Every entry traces to something Frank saw, heard or was told.
- Standard: ER-LEDG-01 Test: S: struck through, never removed
- Source: DESIGN §10 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10 ER-LEDG-01, §4; DESCRIPTION-2 §20; PARTS-TREE 6.2.2
- Status: decided. Coverage row: 6.2.2.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.2.3 Open

- How it works: Open lists jobs, debts, promises and appointments, each naming a person and a landmark, and what Frank carries, in words. A newcomer can answer 'what next, and where' from it alone, and every go-to step names its place by landmark.
- Standard: ER-LEDG-03; ER-JOB-01 Test: H: 'what next, and where' from the Ledger alone
- Source: DESIGN §10, §4 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10 ER-LEDG-03, §4 ER-JOB-01; DESCRIPTION-2 §20; PARTS-TREE 6.2.3
- Status: decided. Coverage row: 6.2.3.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-01 after Act I something reaches Frank at least every 30 real minutes; Open page names the next step; decided. None measured.
- Depth audit (30 Nov, 2b.18; law 4; Rules: G04, R14, R17; stage 1): debts, promises and appointments on Open are the rows of the obligations record (FOUNDATION B.8) that Frank is a party to or holds as fact, each in his words at the strength he holds it ("they say" for a told one); a missed one stays until met or ended. Test: TESTS P9.1.
- His ruling of 23 Nov: every direction given by a person is kept in the Ledger or Frank's notes to reread; the Open page is where an open job's directions are reread (gap, run 4: the entry's exact wording and test to be written by the design proof).
- Depth audit (30 Nov, 2b.12), appointments made in talk. Law 5 (it absorbs candidate R17: every expected act has a due time and is noticed when it does not come). Rules: G04, G03, G07, G21, G23; candidate rules R17 (absorbed), R06, R12. Stage 1 for the talk output and the routine stop; stage 2 for misses and their weight.
  1. When a talk ends with both saying yes to a time and a place both know, for a meeting, a delivery, a payment or a job, the Core records an appointment; the language model only reads that the two agreed (RT-14's agree act, the hour and the place read exactly, as amounts are) and never decides that one exists. It writes an obligation of kind "appointment" onto the ledger of obligations (G04; FOUNDATION B.8): parties, the two; terms, each "be at this landmark" in the window; due, the window's end, the window at least 2 game hours (7.11); security none; record none; made_by, the agree act; state open until kept (met) or missed at the window's end. Who holds it as fact is read, never stored (B.8).
  2. The other person adds one stop with that window to his routine and keeps it unless something he holds gives him reason not to (fear, a better offer, a rival's word, low regard), his temper deciding (2.14).
  3. He repeats it back in his own words ("Noon at Rinaldi's, then"), which is how the player knows it took. Open lists it with the person, the landmark and the hour; "wait until" offers it (7.11). On the pad the suggested line "Meet me..." opens the claim builder's picker: a place both know and an hour (law 8).
  4. Arriving inside the window keeps it; how a person reads lateness inside it is his own temper (courting v2 C4.3), never a fail.
  5. Either side may call it off by word before the hour, in person or by a carried message (R06; a note or a message through Pauline). A reason that reaches the other in time releases it; a reason later found a lie is a lie found out.
  6. A miss without word is noticed at the window's end by whoever expected it (law 5): a broken word, held and told like a deed (G04), moving regard (G07) and the trusted word (B.3). The one who waited can ask why, and his answer is weighed (G03).
  7. The existing cases are this rule, not exceptions: a courting outing (courting v2 C3.3: her cooling by one state is her reading of the broken word); a job's window and a message a man left ("said he'd be at the caff at six", 3.5.6, 3.5.7); a meeting Garbutt brokers; a plant's or informer's contact at a set place and hour (blind-chaos BF10), a missed contact a missed week.
  - Edges: a vague promise ("some time") is a promise with no appointment. A place off the map is answered by a letter or a call (G21). A held man, a man in a cell or in hospital keeps no appointment (R12) and the miss tells.
  - Data: one talk output (appointment: parties, kind, place, window) and one routine stop type; RT-14's labelled set gains lines that agree a time and a place.
  - Numbers: the 2-hour window is 7.11's; the chance to keep it by temper is a balance figure to run.
  - Combination test: Frank and Darren agree noon at Rinaldi's. At eleven the Widow's man leans on Darren (G10); his fear outweighs his regard, so he stays away. Frank waits until two, holds the broken word, and goes to Darren's door, where Darren's excuse is weighed (G03) and lets slip that the Widow's man was round: a fact Frank learned because a meeting was missed. No special case.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G24.

### 6.2.4 Money in words

- How it works: Money is said in words, for example 'Thirty-one pounds in your pocket. The tin has about forty. Rent, eighteen, Friday. Darren still owes twelve.' He always knows what he has and what is owed by Friday; Frank starts with 23.50 and the rent is 18 each Friday. A week of Frank's own fares pays it; doing nothing misses it.
- Standard: ER-MONEY-02 Test: H: asked what he has
- Source: DESIGN §9 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §9, §10 ER-MONEY-02; DESCRIPTION-2 §20; DEFINITIONS-2026-11-21 §G8; CLOUD-FIGURES-2026-11-21 B1
- Status: decided. Coverage row: 6.2.4. Conflicts settled: C-121.
- Economy (24 Nov, section 3): Money said in words only: the tin "about £40", never to the penny; the street's mood in words ("comfortable", "getting by", "tight", "hurting"; prices "ordinary", "up", "steep"); boards and tickets written where a 1990 shop wrote them, a price chalked over when it changes.

### 6.2.5 Frank's reading

- How it works: On Full stop, and at each act's end, the Ledger gives Frank's reading: how things stand as he sees them, built only from the signs he was given, never the true state. A player who reads it can say how the game will end and why. No ending lands while his own reading says things are quiet.
- Standard: ER-END-02, 03 Test: H predicts the ending from it
- Source: DESIGN §10, §16 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10, §16 ER-END-02, ER-END-03; DESCRIPTION-2 §33; RULINGS 28 Sep; PARTS-TREE 6.2.5
- Status: decided. Coverage row: 6.2.5.
- Prior research: research/ending-reading: do not show a number for the ending; give signs.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.3 The paper map

A map of the Hook that marks only places he has been or been told of.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-07 every Act I step reachable by landmark with the map shut; 6 of 8 open it less in evening two; decided. None measured.

### 6.3 The paper map

- How it works: The paper map is a drawn map of the Hook, not a list, marking only the places Frank has been or been told of; opened with Comma it stops Frank but pauses nothing. There is no minimap, and street-name plates sit at street ends. In the prototype it draws the whole town with no gating.
- Standard: No minimap (D37); only known places; Frank shown only at a sign or landmark, never as a moving marker (24 Nov, Q20) Test: S: no unknown place marked; H: finds a told place
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page) (Q20); D12, D20, D37; DESIGN §10 (his ruling or canon). Designed in: RULINGS D27, D30 (no minimap; a paper map and street signs); DESIGN §10; ADDENDUM §A9; PARTS-TREE 6.3
- Status: ruled (his ruling or canon). Coverage row: 6.3.
- His ruling of 24 Nov (answered, Q20): Frank appears on the paper map only at a sign or landmark, not as a moving marker. The paper map is the first printed thing to get a final 2026 look as 2D before Unreal; his sample comes after Monday and the rest only if it passes. The Hook is one map file in metres from the ferry landing (x east, y north), with a drawing (production/lane/blueprint/data/map.json and map-topdown.svg).
- Depth audit (30 Nov, 2b.11): a street Frank has passed along three times is known (7.7's record); the map then writes its name along it and marks the places along it he has passed or seen from it, never a place or lane he has not been, and never a reveal. Law 1. Rules: G24, G32. Stage 3 (the known flag), the map itself stage 2.
- Data (run 5): exact values in production/lane/blueprint/data/paper-map.svg (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.4 Menus

Title, pause, settings, save and load, credits.


### 6.4 Menus

- How it works: Menus are title, pause, settings, save and load, credits. It starts from its shortcut, shows progress while it prepares, opens at a sensible size, offers quality presets and New game, Continue and Quit. Esc pauses everywhere and no destructive choice sits one press from Resume. Saves: at least eight manual slots with picture, day, hour, place and rung, three rotating autosaves, written to a new file and swapped in once complete.
- Standard: ER-START-01; ER-SAVE-02 (Esc pauses everywhere, no destructive choice one press from Resume) Test: S and B: pause, continue, quit on every device
- Source: DESIGN §17; basics 1 to 5, 19 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §17 ER-START-01, ER-SAVE-02; DEFINITIONS-2026-11-21 §AX-06, §AX-07, §AX-10; PARTS-TREE 6.4
- Status: decided. Coverage row: 6.4.
- His ruling of 24 Nov: name entry is out (no name is typed for Frank); an install message, a start error message and skippable logos are in (placed with 8.5, Install and launch).
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.5 Teaching the player

Hints on first need or hesitation, each once; the interface appears piece by piece.
- Prior research: aaa-reference study 02 (file-read, a lead): KCD2 shows prompts only on hesitation at 10, 20 and 30 s for 10 s; research/teaching-in-thirty-minutes: the old test ran at 2 game minutes a second and four toasts fired within 90 s. Confirm the timings from play (section 8).

### 6.5 Teaching the player

- How it works: A hint fires only the first time it can mean something or when the player hesitates, each once and never on the clock, never two within 12 s. At the quay a hint comes after standing still for 4 s, and Ron or Pauline nudge after a minute of standing about. The interface appears piece by piece as each part is first used, and 'hints again' brings them back from the Ledger.
- Standard: ER-FIRST-03: never two hints within 12 s; never on the clock Test: S: idle test
- Depth audit (30 Nov, 2b.14), a person who first shows each later verb. Law 8. Rules: G23, G07, G24. Stage: every stage builds the rows for the verbs it builds (6.5 itself stage 1). The hint rule above already fires the first time a hint can mean something, anywhere in the game; this adds only the person.
  1. Every verb whose first meaningful use comes after the first hour (it waits on a man, a front, a rung or a door not yet open) has one first-use row: the state it waits on, a named person who would plausibly know, and one line or short scene (under 60 real seconds). Within a game day of that state, at a place and hour his routine allows, that person offers, asks or shows it, once. Where an existing job already uses the verb the row names it; no job is written for a row.
  2. Ignored, the hint above fires once at hesitation and Open keeps one line in Frank's words. Never a pop-up, never twice.
  3. A verb Frank uses first on his own marks its row done; nothing follows.
  4. Dark verbs (killing, holding a person) have no teacher: they are found, not taught.
  5. Showing a verb is not teaching a skill: anyone plausible may show a verb; a skill that makes a verb better is taught only by those who trust him (7.7's depth audit line).
  6. Each row names its person two deep (law 7). The person offers only where his own temper and reading of Frank allow (G26); dead, held, in a cell or hospital, estranged from Frank or unwilling, he passes the row to the second; with neither, the hint above alone.
  - Data: a first-use table, one row per verb: verb, waits on, person, line, existing job if any. Rows the drafts imply, each to be checked by the story lane before it is written: ordering a man (Ron at rung 2: "Want me to see to Darren?"); a front's week (Rita); pushing the count (Sheila); a tip (Darren); a gun (Rita's introduction at rung 3, RT2-14); a nominee (the solicitor at rung 3); the Harbour Board's counter (rung 3, 2.12.2); an arrangement (a sit-down Garbutt brokers). The claim builder has no person: it is the hint at the first lie line on the pad.
  - Numbers: at most one first-use scene a game day; each under 60 real seconds (first values).
  - Test (ER-06): the newcomer bot, stage 1 for first-hour verbs and stage 2 for week-two verbs: for every verb in 6.6's input table, its first need in the first five hours shown by a hint or a person; no first use after more than 60 s of hesitation; no hint repeated within 12 s. Measured in playtests: the share of players who use each verb within two game days of its state.
  - Combination test: at rung 2 Ron says at the rank, "Want me to see to Darren?" Frank says no and drives off. Next evening Frank stands at the debt book without acting; the hint fires once ("Ron would go round to Darren if I asked"), and Open keeps the line. Two days later Frank sends another of his men to Darren instead; the row is done, and Ron, who offered first, notes he was passed over (regard, G07). Nothing blocks a player who refuses every offer.
- Source: DESIGN §15 (no reference figure yet). Designed in: DESIGN §15 Teaching, ER-FIRST-03; ONE-SHOT-PROMPT §4; DESCRIPTION-2 §3; PARTS-TREE 6.5
- Status: unmeasured. Coverage row: 6.5.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.6 Controls

Keyboard with mouse and a pad each drive everything; rebinding.


### 6.6 Controls

- How it works: Keyboard with mouse and a pad each reach every verb and prompts follow the device last used. Every action answers within 100 ms, a press 100 ms early still counts, keys can be rebound per device with reset, and every hold has a toggle. Fixed keys include Z slow, M manners, B sit, N watch, O stone, I torch, Comma map, Full stop reading, Tab suggested lines; the first hour must complete on pad alone.
- Standard: ER-INPUT-03; ER-INPUT-01 Test: S: the same scripted evening by each device
- Source: DESIGN §17 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §17 ER-INPUT-01, ER-INPUT-03; DESCRIPTION-2 §3; DEFINITIONS-2026-11-21 §AX-05; PARTS-TREE 6.6
- Status: decided. Coverage row: 6.6.
- His ruling of 24 Nov: camera re-centre and crouch are in; gyro aiming and scopes are out (gap: no wording or test yet for the re-centre or crouch keys).
- Checklist (23 Nov, top twenty no. 17; A03.15, A03.16, A40.04): missing: the click or press that closes a menu, input held through loading or the ferry shot, and input queued during a pause must all do nothing on return to play, with a test. Gap for the design proof; status unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 6.7 Talk screen

Typing, suggested lines, the game's own decision lines, Leave always there.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-07 live replies median about 12 words, cap 35 (70 for an account), street lines about 7; the 12 is background only. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-08 a typed line matching a decision only brings up the written decision line; 90% of 20 phrasings; decided; TALK-10 talk under 30%, aim 19%; half of Act I decision talks staged at the matter; decided. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-11 choices per minute and exchange length set from footage; pending. None measured.

### 6.7 Talk screen

- How it works: The player types or picks suggested lines (Tab on a keyboard, shown at once on a pad; about 4 words each); every decision is the game's own yes or no, only a plain yes is taken, and what cannot be undone asks twice. Typing never moves Frank, the clock stops in talk (an open typing box, on a pad or a keyboard, freezes every timer: 3.6.8), Leave is always offered, and no talk scene runs 60 s without a choice or control. Each typed line is read into at most one of RT-14's ten acts (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave) with its nouns, the same shape the act menu builds, so typists and pad players make the same acts (3.6.6's act menu, the pad ruling of 25 Nov 22:21); whatever its form (repeated, very long, in another language, nonsense) it is answered in character, in English, by the speaker's temper, each person's patience runs out by temper and ends the talk, and the oddity is remembered like any act (R20, absorbed).
- Standard: ER-TALK-03, 05, 06 Test: S: typing never moves Frank; Leave always offered
- Source: DESIGN §11 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §11 ER-TALK-03, ER-TALK-05, ER-TALK-06; DEFINITIONS-2026-11-21 §RT-14; RULINGS 1 Oct; PARTS-TREE 6.7
- Status: decided. Coverage row: 6.7.
- Depth audit (30 Nov, 2b.8): the talk screen carries the act menu (3.6.6): the acts that fit the moment among the suggested lines, each opening the Ledger's claim builder (Ledger v2 L5.4, widened to RT-14's ten acts) for any noun Frank holds; on a pad the menu is shown at once, on a keyboard with Tab. Offline or spent (3.6.7, 8.6.1), the typing box is not shown, the menu stays and the written floor answers (3.6.6); a reply merely late gives way to the written line for that reply only (3.6.6) and the typing box stays; the small sign is the same as today (3.6.1). No number, meter or odds on the menu: a claim marked true is offered only where Frank holds it in ink or pencil, which is the only hint (law 1: Frank does not see minds). Free wording adds colour, never power: a typed line and a built line with the same act and nouns have the same outcome. Law 8. Rules: G24, R20, R01 (fallback clause); RT-14. Stage 1.
- Data (run 5): exact values in production/lane/blueprint/data/lines/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### RT-14 Typed-talk interpretation

- How it works: Each typed line is read into one act: question, agree, refuse, offer, threat, promise, claim, insult, small talk or leave. An offer's amount is read exactly ('a tenner' is 10 pounds), an offer above what Frank carries fails in character, and offers, threats, promises and lies are acts the hearer remembers. The bar is a 300-line labelled set (period, modern, terse and misspelt; 65 hard): the reader's act matches the label or an allowed alternative on at least 95% of all lines and 90% of hard lines. Two blind human labellers agreed 295 of 300 (98.3%).
- Standard: On the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, period, modern, terse and misspelt, 66 hard), the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines; every amount read exactly; every offer, threat, promise and lie enters the hearer's memory. Test: A labelled set of 300 lines (period and modern phrasing) run through the reader; memory checked after each.
- Source: typed-talk/README.md and agreement-2026-11-21.json: two blind labellers agreed 98.3% (kappa 0.98), hard lines 63 of 65, amounts 28 of 28 (real-world figure or published standard). Designed in: DEFINITIONS-2026-11-21 §RT-14; typed-talk/README.md and agreement-2026-11-21.json; DESCRIPTION-2 §28
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: RT-14. Conflicts settled: C-122.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-08 a typed line matching a decision only brings up the written decision line; 90% of 20 phrasings; decided. None measured.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G03, G01, G06.

## 6.8 Photo mode

Optional presentation: a free camera to take pictures, off the play path.


### 6.8 Photo mode

- How it works: From the pause menu only, Photograph freezes the town and frees the camera within 10 m of Frank and never through a wall, body or car. All interface is hidden; the player can tilt, roll, set the lens from 24 to 85 mm, focus and exposure, and save a picture at the window's size; no posing, filters, stickers or text. Leaving returns the frozen moment exactly (save hash equal).
- Standard: (1) Reachable only from pause; (2) camera never more than 10 m from Frank and never inside geometry; (3) no interface element in a saved picture; (4) the town state after leaving equals the state before (save hash). Test: B (bot): 200 random photo-mode sessions with clip detector and before and after save hashes; S: a saved picture has no interface pixel.
- Source: Ruling 23 Sep (optional presentation allowed); the camera rule; GTA V and RDR2 photo modes as the common PC expectation [I: widely known, not measured here]. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS-2026-11-21 §6.8; DESCRIPTION-2 §35; RULINGS 23 Sep (genre)
- Status: decided. Coverage row: 6.8. Conflicts settled: C-123.

## 6.9 Finding the way

Addresses, house numbers, street-name plates, passengers' 'left here', asking a stranger, a nudge when lost.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-07 every Act I step reachable by landmark with the map shut; 6 of 8 open it less in evening two; decided. None measured.

### 6.9 Finding the way

- How it works: Every door that matters has a number and every street a name plate at its ends; jobs, fares and letters give an address and a landmark. Asked the way, people give it by landmark or say 'no idea, try the caff'; in the car a fare says 'left here' a junction before, and Pauline repeats the way on R. Lost for 90 s, Frank's own line repeats the landmark once; after three minutes the next person within 5 m offers the way. A newcomer reaches ten named places unaided within 3 minutes each.
- Standard: A newcomer reaches a named place unaided within 3 minutes (ER-JOB-01); no markers (ruling 23 Sep) Test: H: ten named places reached unaided; S: every place has an address and a landmark; addendum rules ER-WAY-01 to 03
- Source: DESIGN §4; rulings (his ruling or canon). Designed in: ADDENDUM §A9; DESIGN §4 Guidance, ER-JOB-01, ER-DRIVE-09; PARTS-TREE 6.9
- Status: ruled (his ruling or canon). Coverage row: 6.9.
- His ruling of 23 Nov: directions from people, each kept to reread in the Ledger or Frank's notes; no waypoint or marker (OUT-09).
- His ruling of 24 Nov: free fast travel is out; his own driver may skip a trip.
- Depth audit (30 Nov, 2b.11): in a chase or a fare on a street he knows (7.7's record), Frank's own landmark line may name, once, a lane or yard on it he has himself been through; never one he has not, never a marker. Law 1. Rules: G24, G32. Stage 3.
- Data (run 5): exact values in production/lane/blueprint/data/places.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G24.

## 6.10 Letters and papers in hand

Things to read: the paper, Agar's solicitor's letters, the VAT letter, notes, posters.


### 6.10 Letters and papers in hand

- How it works: The local paper comes out twice a week and carries what Alison Sedman knows and chose to write; a story about Frank is only as sure as what she was told. Letters (the solicitor's from Agar's side, the VAT letter in Act III, notes left at the office) open on screen as a page and go into the Ledger; no real people, events or brands are in print, and every printed line traces to what Alison saw or was told.
- Standard: Nothing Frank could not know on screen (ER-SCREEN-01) Test: S: each letter opens and goes in the Ledger
- Source: DESIGN §17 (DECIDED by the design proof, for him to overturn). Designed in: ADDENDUM §A19 ER-PAPER-01; DESCRIPTION-2 §5; DESIGN §17 ER-SCREEN-01
- Status: decided. Coverage row: 6.10.
- His ruling of 24 Nov: printed things read close (the fare book, letters, paper, signs, boards) get a final 2026 look as 2D before Unreal, the paper map first (6.3); every printed line still traces to what Alison saw or was told.
- Data (run 5): exact values in production/lane/blueprint/data/letters-and-print.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13, G05.


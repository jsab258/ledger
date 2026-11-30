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

- Week inputs (30 Nov, item 3), the claim builder for pad players (CONTRADICTIONS X-7; blind chaos BF13; his pad ruling of 25 Nov 22:21, RULINGS on wip advisor 399): a claim builder on the pad: one person and one deed from the Ledger's people and deed list, marked true or invented; it feeds letters, sold facts, planted stories and rumours alike, so a pad player can make every claim a typist can. It is the same builder as 3.6.6's act menu (Ledger v2 L5.4), one builder, not two; true is offered only for what Frank holds in ink or pencil. Law 8. Rules: G24, G29. Stage 1 (the builder in talk); letters and planted stories at the stages STAGES.csv gives them.
- Week inputs (30 Nov, item 3), the Ledger as an object (CONTRADICTIONS X-11; law 2, one life for every object; G13; blind chaos BF17), as amended by the system pass (item 4, the Ledger): the Ledger is a thing (FOUNDATION B.1) and a record that holds (B.5, R05): lost, taken, thrown or burnt like any book. Frank starts a new one at once, written from what he holds (FOUNDATION D: every line is one of his holdings; destroying a book removes its holdings from that place only, never from memory, B.5); what is gone is the old Day book's past days (the new one opens with a line such as "Started a new book, Tuesday") and his notes of papers he no longer has. A finder reads it as a record by his shorthand: names, places, dates and appointments, never deeds; his holdings point to the book (how: read). A robber who takes the coat takes the book with it. At an arrest the custody officer lists it with Frank's property (PACE 1984 s.54(1) as in force in 1990); as a personal effect it is seized only if he has reasonable grounds to believe it may be evidence (s.54(4)), read here as the case holding a fact the book bears on (a name in it among the case's accused or to-ask list, B.5 table 3); it is kept no longer than necessary and not where a copy would do (s.22(1), (4)), so the station copies the pages that bear and hands the book back with his property on release. The copy is kept with the custody record (R05) as leads only, never a find, a signed record or an admission, so it neither lifts Ellis's stage nor catches a lie (his ruling of 25 Nov, advisor 384; RT-13's and 2.6.11's lines); Ellis, holding him, may read a page and learn its names and dates as leads (law 1). This is the Ledger's one wording at a loss and an arrest; BLUEPRINT-02's justice line (what comes back) and G13 rule 3 repeat it. Law 2 (with 1). Rules: G13, R05, R11. Stage 2 (searches and arrests take it, J2, R11). Sources: PACE 1984 s.54 and s.22 as at 1 Feb 1991, https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01 and https://legislation.gov.uk/ukpga/1984/60/section/22/1991-02-01, read 30 Nov 2026 (that s.22 governs a thing seized under s.54 the same way is the game's reading, unverified); Ledger v2 L6.3; BLIND-REVIEW L-2.
- System pass (item 4, the Ledger), the pages and their use (Ledger v2 L1, L2, L5; FOUNDATION D). Law 1 (with 8). Rules: G13, G24, G29, R05; RT-14, RT-18.
  1. Every line is one of Frank's holdings (B.5 table 2) or an obligation row he is party to or holds as fact (B.8), rendered in his words by the templates of ledger-texts.json; never the thing record or the true state of the world. A line about a thing's state says when he last looked ("Tin: about forty when I counted, Tuesday"). Sums in the quoted lines of 6.2 and its pages are illustrations; every sum is set by 4b.
  2. Certainty is shown by hand, never a number: ink for sure (said to his face, or he was there); ink with "thinks so" (seen at a distance, or read from a manner); pencil for what he was told ("they say") or guessed himself ("a guess"), the data's three sure levels. A pencilled line inked over when a stronger holding of the same deed arrives keeps both; a line found wrong is struck through, left legible, with the day and the reason (6.2.2).
  3. He writes in his own shorthand: a reader who is not Frank makes out names, places, dates and appointments, never deeds (the finder rule above). Handwriting by default; a plain-print switch in settings for legibility at AX-01's size (G24, an assist).
  4. Six pages, each a view over records and never a store of its own (one home per fact): Open (6.2.3), People (6.2.1), Holdings (6.2.6), Arrangements (6.2.7), Day book (6.2.2), Money in words (6.2.4); Frank's reading (6.2.5) at the back. A line appears on every page it bears on and is written once.
  5. One input opens the book at Open, one turns to a page by its tab, one finds a line by tab, surname or date: no answer more than three inputs from play (6.2.1's standard made general). No search box: tabs, the margin mark and Open's dates do the finding.
  6. Opening it is an act: Frank stops and takes it out; not while running, fighting, driving or carrying a two-hand thing. The town goes on while he reads (RT-18), so reading in the street is seen like any act; the assist "the Ledger pauses the town" is offered, off by default.
  7. The book is read, never used to act (law 8). Its lines become suggested lines in talk where they bear on it (3.6.6), and the claim builder's lists are its pages: persons from People, Frank himself and anyone present, or a man by description from slots Frank can name (G11); roles and relations from the people data (police, the council's officer, a firm's man, a man's brother: RT-14's system pass line); any deed kind from the deed list (about any person or thing he can name), things from Holdings, places from the paper map's known places (6.3), amounts up to what he carries (RT-14). "True" is offered only where he holds the fact in ink or pencil and his holding is not a version of a claim he made himself (a lie, a boast or a planted story of his, 6.2.2), which stays invented however it comes back (6.2.8's system pass line). (System pass, item 4, chaos rerun, talk and regard: C4 S1, S2, S5, S14.)
  - Stage: 1 for Open, People, the Day book, Money in words, the taps and the builder (S03, S06); 2 for Holdings, Arrangements and the two hands; 3 for planted stories and the monthly fold. Sources: Ledger v2 L1, L2, L5 (read 30 Nov 2026); BLIND-REVIEW L-3, L-5; FOUNDATION B.5, D; data/ledger-texts.json (people_how_learned).


### 6.2.1 People

- How it works: People holds what Frank knows of each person and what he believes they know of him, with how sure: said to his face is sure, saw them looking is 'thinks so', two heads together is 'guesses'. Frank's guess of what each holds of him is shown slot by slot in words, never icons. Any person is found in three inputs.
- Standard: Sure, thinks so, guesses by how learned (DESIGN §10). Raised by Y2.2: Frank's guess of what each person holds of him, slot by slot, in words (GV-02). Test: S: no entry without a source event
- Source: DESIGN §10 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10 ER-LEDG-02; GTAVI-MAP-2026-11-21 GV-02; DESCRIPTION-2 §20; PARTS-TREE 6.2.1
- Status: decided. Coverage row: 6.2.1.
- System pass (item 4, the Ledger): tabs by surname and one tab for his men. Each entry holds what Frank holds of the person and what he believes the person holds of him (6.2.1 above); for his men, their terms in his words, read from their obligation rows (a wage, a cut, a retainer: B.8); for a woman he courts, what she said and did. A person he has heard of but not met is headed by the description he was given until he learns the name (ledger-texts.json people_cards). Law 1. Rules: G26, G08, G04. Stage 1. Source: Ledger v2 L2 (People row).
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.2.2 Day book

- How it works: The Day book lists events in order, each job step done or failed a line of about 22 words. Nothing is erased; a wrong belief is struck through with the day and the reason. Every entry traces to something Frank saw, heard or was told.
- Standard: ER-LEDG-01 Test: S: struck through, never removed
- Source: DESIGN §10 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10 ER-LEDG-01, §4; DESCRIPTION-2 §20; PARTS-TREE 6.2.2
- Status: decided. Coverage row: 6.2.2.
- System pass (item 4, the Ledger): a line tied to an open matter carries a margin mark, which the player may also set on any line (his only mark besides inking over). A letter Frank sends is a line naming to whom and how it went. Planted stories (Ledger v2 L4): a claim Frank tells on purpose (3.6.6) is a line with whom he told and when, and a pencil line on each hearer's People entry; when a version reaches him again it is written beside the first, in that teller's words, with the day. Frank compares them himself; the book never says where the story went between (law 1). Law 1. Rules: G01, G02, R03. Stage 3 for planted stories, 1 for the rest.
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
- System pass (item 4, the Ledger), repeated dues fold into one line (CHECK3-MONEY M-35; the experience audit's R-03 shape, with CHECK3-EXPERIENCE X-30). Law 5 (with 4). Rules: R17, G04, G24. A standing due (a loan's Friday, a car on terms, a post's envelope, a bought officer's week, the rent) is written as its own line the first two times it falls. After that, the dues of one kind that fall on one day fold into one line in Frank's words ("The bank and the cars, Fridays, as usual"), and any of them steps out into its own line again, said the day before, when it is new, changed, late or missed, or when what Frank holds will not cover it (pocket and tin as last counted for a cash due; the book's sums Sheila last told him for a book due). Never a total. A matter brought by a holding (2.7.12), including one that comes by letter from a business off the walked map (his ruling of 30 Nov 16:25, advisor 413), is an Open line until dealt with or let go. Stage 3 (S26 the firm grows). Sources: CHECK3-MONEY M-35; CHECK3-EXPERIENCE X-30; FAIL-FORWARD-AUDIT R-03 (to be adopted whole by item 5); his decision 4 of 28 or 29 Nov (2.7.12).

### 6.2.4 Money in words

- How it works: Money is said in words, for example 'Thirty-one pounds in your pocket. The tin has about forty. Rent, eighteen, Friday. Darren still owes twelve.' He always knows what he has and what is owed by Friday; Frank starts with 23.50 and the rent is 18 each Friday. A week of Frank's own fares pays it; doing nothing misses it.
- Standard: ER-MONEY-02 Test: H: asked what he has
- Source: DESIGN §9 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §9, §10 ER-MONEY-02; DESCRIPTION-2 §20; DEFINITIONS-2026-11-21 §G8; CLOUD-FIGURES-2026-11-21 B1
- Status: decided. Coverage row: 6.2.4. Conflicts settled: C-121.
- Economy pass (item 4b, 30 Nov), the Money page, the hands and the newcomer measure (his decision 5 with the 28 Nov 18:17 wording; MONEY-HANDS H-01 to H-09 with CHECK3-MONEY M-30 to M-35). Law 1 (with 4). Rules: G04, G20, G24. (1) The three lines are his decision's: the book ('Book: about four hundred clean'), the tin ('Tin: about two hundred and forty, Tuesday') and what Sheila can put through this week ('Sheila: about ninety more this week'); how the books stand for the inspector is said by her under the third line when a week is over ('Two weeks over since October, love'), no longer a line of its own; this replaces item 1's third line above. (2) The count (H-01): her figure is the one wash rule's own sum (2.7.3), so it grows as fronts come in and she says so ('With the launderette in, a hundred and sixty more a week'; a tenth share adds about seventeen, M-32); absent, she washes the safe amount, never less (X-31). (3) Buying by talk (H-03) and the bank (H-04, corrected): the owner names his price in words; the manager answers 'Eighty-five in the hundred, Mr Nowak, seven years, three over base and the Department's guarantee. Fifty-one pounds every Friday' for the caff (M-30), and he talks of Frank only as any person may (M-31, no duty in 1990 for money that was not drug money); a whole bought on the bank is a Friday line for seven years (H-08). (4) The deposit line (M-33) reads the bank's usual share: 15% for a going business, a third for premises, a quarter for a house. (5) The newcomer measure, for item 5 and stage 1's finish check: after its first count the newcomer bot says in its own words that the tin is money it cannot show, the book money it can, and that Sheila decides how much moves across in a day and pushing her costs her good opinion (H-06); by its first purchase, that anything with paper is paid from the book, through someone's name or on the bank. A bot that cannot say the first three after its first count fails the pass's measure. Stage 1 (S06, N01), 3 for buying (S26). Source: economy/ECONOMY-PASS-2026-12.md and economy/pass-2026-12/money-figures.json (30 Nov 2026), its run economy_pass.py.
- System pass (item 4, the Ledger), the Money page in three lines (his decision 5 of 28 or 29 Nov: "the Ledger's Money page says it in three lines"; sums in the quoted lines are illustrations, every sum set by 4b; CHECK2-DRAFTS EV9; 2.7.3 as written by 2b.3; MONEY-HANDS H-02). Law 1 (with 4). Rules: G04, G20, G24.
  1. The page opens with three lines in Frank's hand: the tin as last counted, with the day ("Tin: about two hundred and forty, Tuesday"); what Sheila said will go through clean, with the day ("Sheila: ninety-five clean today"); how the books stand for the inspector, from her record of weeks over (2.7.3) as she has told him ("Books: two weeks over since October", or "Books: none over"). The second and third lines are first written at the first count that needs them (when the tin holds money no fare explains: FAIL-FORWARD C-04).
  2. Then the pocket (exactly: he can feel it), what is owed to him and by him by Friday, and the book's own sums as Sheila last told him. Nothing else: no total across tin and book, no graph, no figure he has not counted or been told.
  3. The deposit line (CHECK3-MONEY M-33, with H-03). Sheila holds a price only if she is told it (law 1). When Frank holds a price for a purchase (an owner told him, 2.7.9), the count offers once the suggested line that tells her ("The tea room wants eleven thousand"); told, she says at that count what the book will stand (H-03), and at the first later count at which the book would stand the deposit at the bank's usual share (figure set by 4b) she says so once, in her words ("The book'd stand the tea room's deposit now, love"). The Money page keeps it as one line until the price changes, the place is sold or Frank buys. She may also come to hold a price by talk like anyone. Never a line for a price she does not hold.
  - Stage 1 for lines 1 and 2 (S06 the count); 3 for the deposit line (S26). Sources: his decision 5 (JAFAR-DECISIONS-28-29-NOV.md); CHECK2-DRAFTS EV9; CHECK3-MONEY M-33; MONEY-HANDS H-02, H-03; FAIL-FORWARD-AUDIT C-04.
- Economy (24 Nov, section 3): Money said in words only: the tin "about £40", never to the penny; the street's mood in words ("comfortable", "getting by", "tight", "hurting"; prices "ordinary", "up", "steep"); boards and tickets written where a 1990 shop wrote them, a price chalked over when it changes.

### 6.2.5 Frank's reading

- How it works: On Full stop, and at each act's end, the Ledger gives Frank's reading: how things stand as he sees them, built only from the signs he was given, never the true state. A player who reads it can say how the game will end and why. No ending lands while his own reading says things are quiet.
- Standard: ER-END-02, 03 Test: H predicts the ending from it
- Source: DESIGN §10, §16 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §10, §16 ER-END-02, ER-END-03; DESCRIPTION-2 §33; RULINGS 28 Sep; PARTS-TREE 6.2.5
- Status: decided. Coverage row: 6.2.5.
- Prior research: research/ending-reading: do not show a number for the ending; give signs.
- Data (run 5): exact values in production/lane/blueprint/data/ledger-texts.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

### 6.2.6 Holdings

- How it works: The Holdings page lists what Frank owns, keeps or holds a share in, by place and then by kind, each line one of his holdings (FOUNDATION D) rendered in his words, never the thing or ownership record itself. (a) Things and cash in places: each container he owns or uses (the one tin, at the office; the drawer; the shed; a stash at a hiding place, G14; the boot of each car) with what he last put or saw there and when ("Shed: the radio and two cartons, put there Monday"), and who he knows knows of it ("Ron knows"); the tin's amount is on the Money page. Because it reads his holdings, a stash moved or taken unseen still reads as he left it until he looks or is told (law 1, law 2). (b) Cars: each car the firm runs, its driver and terms (from their obligation rows), and its state as last seen ("Car one: Kevin days, half the takings; dent in the wing, Saturday"). (c) Premises and businesses: each lease, share, purchase, nominee holding and let (2.7.9 to 2.7.12, 2.17): the place by name and landmark; how he holds it (a lease from whom and until when, a quarter share on a handshake, owned, in Julie's name); its man; its paper and where that paper is ("Deeds: at the solicitor's"); any security on it ("The bank holds it against the loan"); and its week as Sheila or its man last said it, one line a week, the last four weeks in full and older weeks folded into one line a month (Ledger v2 L3). (d) Off the walked map (his ruling of 30 Nov 16:25, advisor 413; BLUEPRINT-12's decisions table row 19 holds): a business Frank holds elsewhere in Meridian is a line like any other, with its district and address in place of a landmark, its man by name, how he holds it, and its weekly money as it arrived (a cheque by letter on its day, 2.7.12, 2.17.6); each letter it sends is a paper in hand (6.10) noted on the line ("Letter from his manager, the 3rd: the boiler"), and a matter it brings is on Open. No place to visit, no rival eyes, no crowd: a simple fact (his decision 16 of 28 or 29 Nov). (e) What he has lost: a holding lost, taken or sold stays as one struck line with the day, how, and its way back as he was told it (R19; law 6: "Car three: taken by the bank, Friday; theirs to sell unless the arrears are paid"). Numbers: none but money (the week's money in pounds as said, the tin "about") and dates as Frank writes them; goods by kind in his words ("two cartons", "a box of watches"); never a worth he was not told, a percentage, a risk, a heat or a person's regard.
- Standard: No line without a source holding or obligation row; a stash moved unseen reads as Frank last held it until he looks or is told; every holding with a weekly due also shows on Open (6.2.3); the page reached in two inputs from play. Test: S: a stash moved by Ron unseen still reads "put there Monday" until Frank opens the shed; a front's six weeks shown as four lines and one month line; an off-map business's envelope and letter written on its line; a car taken by the bank struck with its way back. H: a newcomer answers "what does he own, and where is it" from the page alone.
- Source: DEPTH-AUDIT gap rank 20 (DR-20), after 2b.18; FOUNDATION B.1, B.5, B.8, D; Ledger v2 L2 (Holdings row), L3 (read 30 Nov 2026); his ruling of 30 Nov 16:25 (advisor 413; RULINGS on wip, 25-30 Nov world rules: "businesses elsewhere held off-map as Ledger facts (letter, weekly money); no new places"); his decisions 1, 3, 4 and 16 of 28 Nov; 2.7.9 to 2.7.12; BLIND-REVIEW X-1 (one tin); MONEY-HANDS C-01. Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 1 (with 2 and 4). Rules: G13, G04, G20, G21, R05, R19. Stage: 2 for (a), (b) and (e); 3 for (c) and (d) (S26 the firm grows).

### 6.2.7 Arrangements

- How it works: One line per standing agreement Frank is party to or holds as fact: the obligation rows (FOUNDATION B.8) of kinds protection, bribe, kept silence, alliance term, nominee holding, loan, wage or retainer, and any promise with no single due. Each line gives with whom, the terms in his words, the next due, and what breaks it as it was said when it was made ("Lee: twenty, Fridays; I see off trouble at the shop"; the sum an illustration, every sum set by 4b). Sorted by next due. A missed due shows once Frank holds the miss (there himself, or told by whoever expected the act; law 1, FOUNDATION B.8), within 6.1.3's one game minute of his holding it, in his words ("Lee didn't pay, Friday"); an ended row is struck with the day and how. Appointments and other one-off dues live on Open only (6.2.3); a met one-off leaves for the Day book. The page shows any standing arrangement once it is made in talk (BLUEPRINT-12's decisions table row 33's go-between and the experience pass's standing arrangements, item 5, write rows here; this page adds no way to make one). No number but money; nothing shows a party's willingness, temper or a count of late dues (B.8).
- Standard: Every open row Frank is party to or holds appears once, in words; a state change is written within a game minute of Frank holding it. Test: S: a protection row made by the fold rule, paid, missed and ended, each shown; a bought officer's row; a rumoured debt shown in pencil as "they say".
- Source: Ledger v2 L2 (Arrangements row, read 30 Nov 2026); FOUNDATION B.8 (2b.18); CHECK3-EXPERIENCE X-30; FAIL-FORWARD-AUDIT rule 9 (for item 5). Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 4 (with 1). Rules: G04, R14, R17, G24. Stage: 2.

### 6.2.8 Claims about secrets (Ledger L7)

- How it works: One rule for every claim about a secret, true or invented alike, typed or built (6.7, 3.6.6). A secret is a fact the hearer believes few people hold (his holding's origins are few, R03, or it was told in confidence). The hearer weighs the claim by fit with what he holds (G03): a claim about his own secret (his own deed, or one he saw) is true or false to him, and one he knows false is a lie caught, held against whoever he holds started it: Frank, or the source Frank names if he believes the naming (G03). Where he cannot check it (a third party's secret he holds no better than the claim), he weighs it by how the speaker could know it, read from his own holdings: whether he holds Frank as present at the deed, a record Frank could have read (Mickey's real book, a letter), or a teller tied to Frank (his crew, kin, a known talker such as Darren). With a source in sight, a true claim works as a hook (RT-07, G05). With none in sight, the hearer's nerve decides by 2.5.2's word-yield line (nerve under 0.5 x (0.8 + 0.4 x menace) yields): a man at or over it asks "Who told you that?", his alarm and grudge rise (G07), he does not yield, and he tells his ties the strange thing Frank knew (a telling about Frank, B.5); a man under it yields, alarmed, and holds a grudge. On Frank's side, the builder offers "true" only where Frank holds the fact in ink or pencil, so a claim he holds names a source he can cite ("Darren told me"), itself a claim the hearer weighs; a claim he does not hold is a bluff however true. Offline, the written floor's claim answers apply (3.6.6). This makes RT-07's "a bluff works only if believed" exact.
- Standard: A true and an invented claim with the same visible source and the same fit to what the hearer holds (a third party's secret he holds no better than the claim, or cannot check) have the same outcome; a claim he knows false by his own holdings is a lie caught (G03); a hearer at or over the word-yield line never yields to a claim with no visible source; every refusal becomes a telling. Test: B: the four cases (true or invented, source or none) at a high-nerve and a low-nerve hearer, outcomes compared; chaos schemes BT10 and P13 replayed.
- Source: Ledger v2 L7 (read 30 Nov 2026); BLIND-REVIEW L-1, L-4; blind chaos BF15 (BT10); paper chaos F40 (P13); RT-07; G03; FOUNDATION B.5 (R03). Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 1. Rules: G03, G05, G07, R03, R04. Stage: 1 (talk and the builder); hooks proper from S10.
- System pass (item 4, chaos rerun, talk and regard), a story Frank started (C4 S2): a version that points at a claimed deed of Frank's own making (a lie, a boast or a planted story of his: FOUNDATION B.5's second case) stays his invention however many mouths bring it back: the builder never offers it as true, a claim built on it is marked invented and written as a claimed deed, and any weigher counting origins (R03) counts it once, as Frank's word. Frank may still say truly who told it him ("Shiner said"); the hearer weighs that source by this part's rule, and once he comes to hold that the story began with Frank (asking back along its tellers by the disclosure rule, 2.4.1, or holding Frank's first telling), it is a lie found out (L10), never an honest mistake. A version stops being only his when someone gains a holding of a real deed that fits it from his own sight or another origin; that holding, not Frank's, is then the one "true" can rest on. Law 1. Rules: G01, G03, G05; R03, R04. Stage 3 (planted stories), 1 for the builder's true. Test: S: C4 S2 replayed: Darren told an invented skim; Shiner tells it back a week later; the builder offers it only as invented; Danny asks Shiner, then Darren, and holds the lie found out against Frank.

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

- How it works: Each typed line is read into one act: question, agree, refuse, offer, threat, promise, claim, insult, small talk or leave. An offer's amount is read exactly ('a tenner' is 10 pounds), an offer above what Frank carries fails in character, and offers, threats, promises and lies are acts the hearer remembers. The bar is a 300-line labelled set (period, modern, terse and misspelt; 67 hard, counted in the set on 30 Nov 2026): the reader's act matches the label or an allowed alternative on at least 95% of all lines and 90% of hard lines. Two blind human labellers agreed 295 of 300 (98.3%).
- Standard: On the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, period, modern, terse and misspelt, 67 hard), the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines; every amount read exactly; every offer, threat, promise and lie enters the hearer's memory. Test: A labelled set of 300 lines (period and modern phrasing) run through the reader; memory checked after each.
- Source: typed-talk/README.md and agreement-2026-11-21.json: two blind labellers agreed 98.3% (kappa 0.98), hard lines 63 of 65, amounts 28 of 28 (real-world figure or published standard). Designed in: DEFINITIONS-2026-11-21 §RT-14; typed-talk/README.md and agreement-2026-11-21.json; DESCRIPTION-2 §28
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: RT-14. Conflicts settled: C-122.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-08 a typed line matching a decision only brings up the written decision line; 90% of 20 phrasings; decided. None measured.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G03, G01, G06.
- System pass (item 4, chaos rerun, talk and regard), the claim act's nouns (C4 S1, S5, S14): a claim has one of two shapes: a person did a deed, or a person is a role or relation (from the people data's roles and ties: police, the council's officer, the insurer's man, a firm's man, a man's brother). The person may be Frank himself, anyone in People, anyone present, or a man by description (slots Frank can name, G11); a typed name that matches no one is read as a description ("a big ginger lad called Terry"), never as a new person, and the builder offers the same. A role claim is weighed by G03 against what the hearer holds of that person (a man he knows as the cab man is no detective: a lie caught), by G11's dress and place, and by papers if he asks for them (a warrant card is a thing; without one a hearer of law 0.5 or more doubts, first value); believed, he holds the person as that role, and every rule that reads who asks reads the role he holds (2.4.1's disclosure rule, 1.7.2's goodwill to the asker, 2.5.2's report test); found false, it is a lie found out (L10), and posing as police is 2.5.2's justice row. A description claim is held as a description at the telling's strength; nothing meets it as a lie unless the hearer holds the man described, or the place he is said to come from, well enough to see it does not fit (G03); what the police do with one is 2.6.11's. Law 8, with law 1. Rules: G03, G11, G24; R01, R20. Stage 1 (the builder), 2 (police roles; descriptions in interviews). Test: S: the same role claim typed ("CID, love") and built on the pad gives the same holding at Doreen's door; "Terry" typed and "a man by description: ginger, big" built give the same description on the hearer's holding.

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


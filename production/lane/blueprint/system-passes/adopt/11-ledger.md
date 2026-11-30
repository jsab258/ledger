# System pass, area 8 of 8: the Ledger (queue item 4, step 11)

Written 30 Nov 2026 by a helper on lane-2026-11, under system-passes/HELPER-COMMON.md. Area: the Ledger, the book Frank keeps (an object, no pause, the claim builder). Writes into BLUEPRINT-06 (6.2 and three new parts, 6.2.6 to 6.2.8) and one pointer line under RT-07 in BLUEPRINT-02. No other chapter is touched; 2.7.3 and 2.7.12 (economy's) are cited, not edited.

## 1. Questions and sources

Questions, written before reading:
- Q1. What did a custody officer in 1990 do with a pocket book or diary found on an arrested man: list it, keep it, copy it, hand it back? (Needed for the Ledger at an arrest; the draft said "hand it back", the blind review said evidence is kept.)
- Q2. Does a constable's pocket book really keep wrong lines struck through and legible (the draft's "research" for L1.2)?
- Q3. What may the Ledger show on screen: which numbers do canon, his rulings and chapter 6 already allow?
- Q4. Which of the draft's rules has the blueprint already adopted (item 3, the depth audit 2b.3, 2b.8, 2b.12, 2b.18), so this pass does not write them twice?
- Q5. Where does each page's content live as data (one home per fact), so the pages are views and never a second store?
- Q6. How does his ruling of 30 Nov 16:25 (advisor 413) show in the book?

What answered each:
- Q1. Police and Criminal Evidence Act 1984 s.54, point-in-time version as at 1 February 1991 (in force through 1990; (1)(b) and (6A) to (6C) as inserted by the Criminal Justice Act 1988 s.147), https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01, read 30 Nov 2026 (found by WebSearch this session; the tool returns a summary with quotes capped, so read through that): (1) the custody officer must record everything a detained person has with him; (2) for an arrested person it forms part of the custody record; (3) he may seize and retain such things, subject to (4); (4) clothes and personal effects may be seized only if he believes they may be used to cause harm, damage, interfere with evidence or escape, or has reasonable grounds for believing they may be evidence relating to an offence. PACE 1984 s.22 as at 1 February 1991, https://legislation.gov.uk/ukpga/1984/60/section/22/1991-02-01, read 30 Nov 2026: (1) a thing seized under s.19 or s.20 may be retained "so long as is necessary in all the circumstances"; (2)(a) for use as evidence at a trial or for investigation; (4) nothing may be retained for (2)(a) "if a photograph or copy would be sufficient". Note: s.22 names things seized under ss.19 and 20; that it governs a thing seized under s.54(4)(b) in the same way is the game's reading, unverified. Answer: the book is listed with his property; it is kept only on grounds that it may be evidence, and not where a copy would do; otherwise it goes back with his property.
- Q2. Not read at source this session (no primary source on 1990 pocket book practice was searched). Marked unverified. Nothing here rests on it: 6.2.2's struck-through rule is already decided on DESIGN section 10.
- Q3. canon.md on wip (read 30 Nov, "Ledger keeps track"; no meters); RULINGS.md on wip (read 30 Nov): D27, D30 "no reputation numbers; no stats"; 30 Oct "rises in position, never in numbers"; 23 Nov, directions kept in the Ledger; 25 to 30 Nov world rules, "30 Nov: businesses elsewhere held off-map as Ledger facts (letter, weekly money); no new places". BLUEPRINT-06 6.2.4 (money said in words with amounts: "Thirty-one pounds in your pocket. The tin has about forty. Rent, eighteen, Friday"), 6.2.3 and 6.10 (dates and hours: "answer Tuesday 14th"), 6.1.5 (the watch). Answer: the book may show money in words (the pocket exactly, the tin "about", sums owed and the book's own sums he was told), dates and hours, and goods by kind in Frank's words; never a meter, a percentage, a score, a reading of a person, odds or a worth he was not told.
- Q4. BLUEPRINT-06 6.2 (item 3's two lines: the claim builder, X-7, BF13; the Ledger as an object, X-11, BF17), 6.2.3 (2b.12 appointments, 2b.18 obligations), 6.7 (2b.8); BLUEPRINT-03 3.6.6 (2b.8 the act menu and the written floor); BLUEPRINT-02 2.7.3 (2b.3: the count scene and EV9's three lines, "laid out by the Ledger pass"), 2.7.9 to 2.7.12; FOUNDATION B.5 (the Ledger is a record that holds), B.8, section D ("Every Ledger line is one of Frank's holdings rendered in his words; the Ledger is a thing and a record"). All read 30 Nov 2026 in /home/claude/ledger.
- Q5. FOUNDATION B.1 (things, containers, cash), B.5 table 2 (holdings: how, confidence, version), B.8 (obligation rows and who holds them, read never stored); data/ledger-texts.json (version 2026-11-24: voice rule, people_how_learned with sure levels sure, thinks so, a guess; ui tabs People, Day book, Open, Money), read 30 Nov 2026.
- Q6. The ruling as quoted in HELPER-COMMON and RULINGS on wip (above); BLUEPRINT-02 2.7.12's off-map shape (district key, address, its man, weekly money by envelope or letter, matters by letter, G21; a simple fact under decision 16).

Not reached: any primary source on 1990 constables' pocket book keeping (Q2); Return of the Obra Dinn, which the draft cites for L4, was not re-read and nothing here rests on it. Already read at source this week and not re-read: none needed from STEP2-SOURCES.

## 2. Re-check (the area's adoption note)

Opened and checked: the v2 draft (DESIGN-DRAFT-LEDGER-v2, L1 to L7 and its change table); BLIND-REVIEW section 8 (L-1 to L-6) and X-7, X-11; BLIND-CHAOS BT01, BT10, BR06 and the fix register (BF13, BF15, BF17, X-1); CHECK2-DRAFTS row 14 and EV9; CHECK2-DEPTH part 2(c) B D5 and its re-check (one builder over RT-14's ten acts; a new line set for the floor); CHECK3-MONEY M-33, M-35 and MONEY-HANDS H-02, H-03; CHECK3-EXPERIENCE X-30, X-31, X-33 and FAIL-FORWARD-AUDIT C-04, R-01 to R-03 and rule 9; paper chaos F06, F23, F32, F37, F40 and scheme P13; HELPER-STATE section 4's registers; DEPTH-AUDIT gap rank 20 (DR-20) and 2b.18; FOUNDATION A.1, A.2, B.1, B.5, B.8, C, D; BLUEPRINT-06 whole; 3.6.6, 3.6.8, 6.7, RT-07, RT-14, RT-18, RT2-20, G03, G04, G05, 2.7.3, 2.7.9 to 2.7.12; his decisions 1 to 5, 16 and 19; canon and RULINGS on wip; STAGES.csv rows for 6.2.x, RT-18, G04, G21.

Confirmed already in the blueprint (applied, not rewritten):
- CHECK2-DEPTH D5, the act menu over RT-14's ten acts: written in 3.6.6 and 6.7 by 2b.8, with the written floor; item 3's 6.2 line makes the claim builder the same builder. Item 3's pad ruling ("every act reachable from suggested lines") is in 3.6.6, 6.7 and 6.2. Holds. This pass adds only that the builder's lists are the Ledger's pages (6.2, L5).
- EV9 and decision 5: written into 2.7.3 by 2b.3, with "laid out by the Ledger pass": the layout is written here into 6.2.4.
- L5.3 (opening is an act; the town goes on; the assist off by default): RT-18 as decided. Holds; L-3 mended.
- X-1 (one tin, at the office): the Holdings page lists one tin.

Candidates met, with adopt or reject:
- L-1 (one rule for claims about secrets, true or false) and L-4 (a bluff must be able to work): adopt as 6.2.8 (Ledger L7). Law 1. 3.6.6 already cites "Ledger L7" but no part held its text; now it does.
- L-2, X-11, T-10, BF17 (the Ledger is an object): adopted by item 3; refined here (see changes).
- L-3: adopt (RT-18). L-5: noted, no change (the plain-print switch is an assist, G24). L-6, X-7, BF13, BT01: adopted by item 3; confirmed.
- BF15, BT10, F40, P13: adopt into 6.2.8. Law 1.
- EV9: adopt into 6.2.4 (layout). M-33: adopt with a law 1 change (below). M-35: adopt into 6.2.3 with R-03's shape and X-30's "only when what Frank holds will not cover it". Law 4 and law 5.
- DR-20 (no holdings page): adopt as 6.2.6. Law 1.
- His ruling of 30 Nov 16:25 (advisor 413): written into 6.2.6 (d) and 6.2.3.
- Draft L2's Arrangements page: adopt as 6.2.7, built on B.8 (it did not exist when the draft was written). Law 4.
- Draft L3 (a front's week, four weeks kept, then a month a line): adopt inside 6.2.6 (c). L3.2 (one front matter a week) is overturned by his decision 4 (2.7.12, EV6.3): reject that clause; matters come by 2.7.12 and show on Open.
- Draft L4 (planted stories and what came back): adopt under 6.2.2, stage 3. Law 1.
- F23 (letters): the builder already makes their claim (item 3); this pass adds only that a letter Frank sends is a Day book line. Sending itself (post next day, by hand and seen) is not the Ledger's.
- F06 (information as goods): the builder makes the claim; the price is economy's. No Ledger rule. F32 (books as objects and records): adopted by 2b and item 3; holds. F37 (what change stops whom knowing): things', not the Ledger's.
- FAIL-FORWARD C-04 (washing said at the first count that needs it; the three lines appear from that count): adopt the Ledger half in 6.2.4 (the lines appear from that count); Sheila's line is the experience pass's (item 5) and 2.7.3's.
- R-01, R-02 (standing arrangements, a carried payment): item 5's rules; 6.2.7 shows any standing arrangement once made, so nothing here blocks them. Not adopted here.
- CHECK3-EXPERIENCE X-33 / audit rule 12 (the Ledger pressed while standing still in a chase needs a hold): item 5's. Not adopted here.
- BF04, BF10, E-7, J-2, NF01 to NF09, A1 to A5, X-2, X-3: none touches the Ledger beyond what 2b already wrote (BF10's contact is 6.2.3's appointment rule). No action.

What changed from the draft, and why:
1. The book after a loss. The draft (and BF17, and item 3's line) has the new book keep "the Open page and the people he can recall", with "the pencil lines gone". FOUNDATION D makes every Ledger line one of Frank's holdings, and B.5 says destroying a book "removes its holdings from that place only, never from memories or copies"; canon keeps memory permanent. So the new book is written at once from everything Frank holds; what is gone is the old Day book's past days and his notes of papers he no longer has. Losing the book is a risk (a finder reads names, places and dates), not a wipe of what he knows. Item 3's line is replaced in its own part (6.2, the Ledger's).
2. At an arrest. The draft: listed and handed back. The blind review: evidence is kept. PACE s.54 and s.22 as in force in 1990 (Q1) settle it: listed with his property; seized only if the officer has grounds to believe it may be evidence, read here as the case holding a fact the book bears on; then the pages that bear are copied (s.22(4)) and the book goes back on release. The copy is the station's record with the same shorthand limit.
3. M-33. The helper's line has Sheila know a price Frank asked. Under law 1 she holds a price only if she was told it. So the count offers, once per price Frank holds, a suggested line that tells her; from then she holds it and says once when the book would stand the deposit. One tap, no new screen, same effect.
4. Certainty words. The draft's ink, "thinks so" and pencil "they say" are kept, mapped to the data's three sure levels (ledger-texts.json people_how_learned: sure, thinks so, a guess) and 6.2.3's "they say" for a told line, so 6.2.1's words and the draft's hand are one scheme.
5. Six pages become six views. Each page reads records (B.1, B.5, B.8); none stores a fact of its own (one home per fact). The draft's L3.2 cap is dropped (decision 4).
6. The claim builder's lists are named as the Ledger's pages, with the paper map's known places (6.3) and the pocket for amounts, so the builder never offers a noun Frank does not hold (law 1, law 8).

Chaos schemes re-traced on the text below: BT01 H (item 3's builder, 3.6.6); BT10 H (6.2.8: a low-nerve manager may yield, a high-nerve one asks who told him); BR06 H (the book is thrown and gone; a new book from his holdings; the old Day book's days are gone; whoever fishes it out reads names and dates); P13 H (Agar, told his hidden debts in hour two with no source he can see, weighs by nerve: asks "Who told you that?", grudge, and tells of the strange thing Frank knew; the leverage is not spent for free). These are this helper's traces, for step 12's replay to confirm.

Hand-overs (not edits): economy owns 2.7.12's off-map wording, now decided by advisor 413 (6.2.6 cites it); data pass: ledger-texts.json gains tabs holdings and arrangements, the three money lines, the fold lines ("as usual") and the new-book line; item 5 (experience): R-01, R-02, rule 12, and Sheila's first-count line (C-04); story lane: Sheila's deposit line and the fold lines are content to word.

## 3. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Week inputs (30 Nov, item 3), the Ledger as an object (CONTRADICTIONS X-11; law 2, one life for every object; G13; blind chaos BF17): the Ledger is an object: lost, taken, thrown or burnt like any book. Frank starts a new one at once, keeping the Open page and the people he can recall; a finder reads it only as far as his shorthand allows. Law 2. Rules: G13. Stage 2 (searches and arrests take it, J2, R11).
<<<NEW>>>
- Week inputs (30 Nov, item 3), the Ledger as an object (CONTRADICTIONS X-11; law 2, one life for every object; G13; blind chaos BF17), as amended by the system pass (item 4, the Ledger): the Ledger is a thing (FOUNDATION B.1) and a record that holds (B.5, R05): lost, taken, thrown or burnt like any book. Frank starts a new one at once, written from what he holds (FOUNDATION D: every line is one of his holdings; destroying a book removes its holdings from that place only, never from memory, B.5); what is gone is the old Day book's past days (the new one opens with a line such as "Started a new book, Tuesday") and his notes of papers he no longer has. A finder reads it as a record by his shorthand: names, places, dates and appointments, never deeds; his holdings point to the book (how: read). A robber who takes the coat takes the book with it. At an arrest the custody officer lists it with Frank's property (PACE 1984 s.54(1) as in force in 1990); as a personal effect it is seized only if he has reasonable grounds to believe it may be evidence (s.54(4)), read here as the case holding a fact the book bears on (a name in it among the case's accused or to-ask list, B.5 table 3); it is kept no longer than necessary and not where a copy would do (s.22(1), (4)), so the station copies the pages that bear and hands the book back with his property on release. The copy is the station's record with the same shorthand limit; Ellis, holding him, may read a page and learn its names and dates (law 1). Law 2 (with 1). Rules: G13, R05, R11. Stage 2 (searches and arrests take it, J2, R11). Sources: PACE 1984 s.54 and s.22 as at 1 Feb 1991, https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01 and https://legislation.gov.uk/ukpga/1984/60/section/22/1991-02-01, read 30 Nov 2026 (that s.22 governs a thing seized under s.54 the same way is the game's reading, unverified); Ledger v2 L6.3; BLIND-REVIEW L-2.
- System pass (item 4, the Ledger), the pages and their use (Ledger v2 L1, L2, L5; FOUNDATION D). Law 1 (with 8). Rules: G13, G24, G29, R05; RT-14, RT-18.
  1. Every line is one of Frank's holdings (B.5 table 2) or an obligation row he is party to or holds as fact (B.8), rendered in his words by the templates of ledger-texts.json; never the thing record or the true state of the world. A line about a thing's state says when he last looked ("Tin: about forty when I counted, Tuesday").
  2. Certainty is shown by hand, never a number: ink for sure (said to his face, or he was there); ink with "thinks so" (seen at a distance, or read from a manner); pencil for what he was told ("they say") or guessed himself ("a guess"), the data's three sure levels. A pencilled line inked over when a stronger holding of the same deed arrives keeps both; a line found wrong is struck through, left legible, with the day and the reason (6.2.2).
  3. He writes in his own shorthand: a reader who is not Frank makes out names, places, dates and appointments, never deeds (the finder rule above). Handwriting by default; a plain-print switch in settings for legibility at AX-01's size (G24, an assist).
  4. Six pages, each a view over records and never a store of its own (one home per fact): Open (6.2.3), People (6.2.1), Holdings (6.2.6), Arrangements (6.2.7), Day book (6.2.2), Money in words (6.2.4); Frank's reading (6.2.5) at the back. A line appears on every page it bears on and is written once.
  5. One input opens the book at Open, one turns to a page by its tab, one finds a line by tab, surname or date: no answer more than three inputs from play (6.2.1's standard made general). No search box (1990 had none); tabs, the margin mark and Open's dates do the finding.
  6. Opening it is an act: Frank stops and takes it out; not while running, fighting, driving or carrying a two-hand thing. The town goes on while he reads (RT-18), so reading in the street is seen like any act; the assist "the Ledger pauses the town" is offered, off by default.
  7. The book is read, never used to act (law 8). Its lines become suggested lines in talk where they bear on it (3.6.6), and the claim builder's lists are its pages: persons from People and anyone present, deeds from the deed list, things from Holdings, places from the paper map's known places (6.3), amounts up to what he carries (RT-14). "True" is offered only where he holds the fact in ink or pencil.
  - Stage: 1 for Open, People, the Day book, Money in words, the taps and the builder (S03, S06); 2 for Holdings, Arrangements and the two hands; 3 for planted stories and the monthly fold. Sources: Ledger v2 L1, L2, L5 (read 30 Nov 2026); BLIND-REVIEW L-3, L-5; FOUNDATION B.5, D; data/ledger-texts.json (people_how_learned).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Status: decided. Coverage row: 6.2.1.
<<<NEW>>>
- Status: decided. Coverage row: 6.2.1.
- System pass (item 4, the Ledger): tabs by surname and one tab for his men. Each entry holds what Frank holds of the person and what he believes the person holds of him (6.2.1 above); for his men, their terms in his words, read from their obligation rows (a wage, a cut, a retainer: B.8); for a woman he courts, what she said and did. A person he has heard of but not met is headed by the description he was given until he learns the name (ledger-texts.json people_cards). Law 1. Rules: G26, G08, G04. Stage 1. Source: Ledger v2 L2 (People row).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Status: decided. Coverage row: 6.2.2.
<<<NEW>>>
- Status: decided. Coverage row: 6.2.2.
- System pass (item 4, the Ledger): a line tied to an open matter carries a margin mark, which the player may also set on any line (his only mark besides inking over). A letter Frank sends is a line naming to whom and how it went. Planted stories (Ledger v2 L4): a claim Frank tells on purpose (3.6.6) is a line with whom he told and when, and a pencil line on each hearer's People entry; when a version reaches him again it is written beside the first, in that teller's words, with the day. Frank compares them himself; the book never says where the story went between (law 1). Law 1. Rules: G01, G02, R03. Stage 3 for planted stories, 1 for the rest.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G24.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G24.
- System pass (item 4, the Ledger), repeated dues fold into one line (CHECK3-MONEY M-35; the experience audit's R-03 shape, with CHECK3-EXPERIENCE X-30). Law 5 (with 4). Rules: R17, G04, G24. A standing due (a loan's Friday, a car on terms, a post's envelope, a bought officer's week, the rent) is written as its own line the first two times it falls. After that, the dues of one kind that fall on one day fold into one line in Frank's words ("The bank and the cars, Fridays, as usual"), and any of them steps out into its own line again, said the day before, when it is new, changed, late or missed, or when what Frank holds will not cover it (pocket and tin as last counted for a cash due; the book's sums Sheila last told him for a book due). Never a total. A matter brought by a holding (2.7.12), including one that comes by letter from a business off the walked map (his ruling of 30 Nov 16:25, advisor 413), is an Open line until dealt with or let go. Stage 3 (S26 the firm grows). Sources: CHECK3-MONEY M-35; CHECK3-EXPERIENCE X-30; FAIL-FORWARD-AUDIT R-03 (to be adopted whole by item 5); his decision 4 (2.7.12).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Status: decided. Coverage row: 6.2.4. Conflicts settled: C-121.
<<<NEW>>>
- Status: decided. Coverage row: 6.2.4. Conflicts settled: C-121.
- System pass (item 4, the Ledger), the Money page in three lines (his decision 5: "the Ledger's Money page says it in three lines"; CHECK2-DRAFTS EV9; 2.7.3 as written by 2b.3; MONEY-HANDS H-02). Law 1 (with 4). Rules: G04, G20, G24.
  1. The page opens with three lines in Frank's hand: the tin as last counted, with the day ("Tin: about two hundred and forty, Tuesday"); what Sheila said will go through clean, with the day ("Sheila: ninety-five clean today"); how the books stand for the inspector, from her record of weeks over (2.7.3) as she has told him ("Books: two weeks over since October", or "Books: none over"). The second and third lines are first written at the first count that needs them (when the tin holds money no fare explains: FAIL-FORWARD C-04).
  2. Then the pocket (exactly: he can feel it), what is owed to him and by him by Friday, and the book's own sums as Sheila last told him. Nothing else: no total across tin and book, no graph, no figure he has not counted or been told.
  3. The deposit line (CHECK3-MONEY M-33, with H-03). Sheila holds a price only if she is told it (law 1). When Frank holds a price for a purchase (an owner told him, 2.7.9), the count offers once the suggested line that tells her ("The tea room wants eleven thousand"); told, she says at that count what the book will stand (H-03), and at the first later count at which the book would stand the deposit at the bank's usual share (figure set by 4b) she says so once, in her words ("The book'd stand the tea room's deposit now, love"). The Money page keeps it as one line until the price changes, the place is sold or Frank buys. She may also come to hold a price by talk like anyone. Never a line for a price she does not hold.
  - Stage 1 for lines 1 and 2 (S06 the count); 3 for the deposit line (S26). Sources: his decision 5 (JAFAR-DECISIONS-28-29-NOV.md); CHECK2-DRAFTS EV9; CHECK3-MONEY M-33; MONEY-HANDS H-02, H-03; FAIL-FORWARD-AUDIT C-04.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
## 6.3 The paper map

A map of the Hook that marks only places he has been or been told of.
<<<NEW>>>
### 6.2.6 Holdings

- How it works: The Holdings page lists what Frank owns, keeps or holds a share in, by place and then by kind, each line one of his holdings (FOUNDATION D) rendered in his words, never the thing or ownership record itself. (a) Things and cash in places: each container he owns or uses (the one tin, at the office; the drawer; the shed; a stash at a hiding place, G14; the boot of each car) with what he last put or saw there and when ("Shed: the radio and two cartons, put there Monday"), and who he knows knows of it ("Ron knows"); the tin's amount is on the Money page. Because it reads his holdings, a stash moved or taken unseen still reads as he left it until he looks or is told (law 1, law 2). (b) Cars: each car the firm runs, its driver and terms (from their obligation rows), and its state as last seen ("Car two: Ron drives, half the takings; dent in the wing, Saturday"). (c) Premises and businesses: each lease, share, purchase, nominee holding and let (2.7.9 to 2.7.12, 2.17): the place by name and landmark; how he holds it (a lease from whom and until when, a quarter share on a handshake, owned, in Julie's name); its man; its paper and where that paper is ("Deeds: at the solicitor's"); any security on it ("The bank holds it against the loan"); and its week as Sheila or its man last said it, one line a week, the last four weeks in full and older weeks folded into one line a month (Ledger v2 L3). (d) Off the walked map (his ruling of 30 Nov 16:25, advisor 413; decision 19 holds): a business Frank holds elsewhere in Meridian is a line like any other, with its district and address in place of a landmark, its man by name, how he holds it, and its weekly money as it arrived (by its man's envelope or by letter on its day, 2.7.12); each letter it sends is a paper in hand (6.10) noted on the line ("Letter from his manager, the 3rd: the boiler"), and a matter it brings is on Open. No place to visit, no rival eyes, no crowd: a simple fact (his decision 16). (e) What he has lost: a holding lost, taken or sold stays as one struck line with the day, how, and its way back as he was told it (R19; law 6: "Car three: taken by the bank, Friday; theirs to sell unless the arrears are paid"). Numbers: none but money (the week's money in pounds as said, the tin "about") and dates as Frank writes them; goods by kind in his words ("two cartons", "a box of watches"); never a worth he was not told, a percentage, a risk, a heat or a person's regard.
- Standard: No line without a source holding or obligation row; a stash moved unseen reads as Frank last held it until he looks or is told; every holding with a weekly due also shows on Open (6.2.3); the page reached in two inputs from play. Test: S: a stash moved by Ron unseen still reads "put there Monday" until Frank opens the shed; a front's six weeks shown as four lines and one month line; an off-map business's envelope and letter written on its line; a car taken by the bank struck with its way back. H: a newcomer answers "what does he own, and where is it" from the page alone.
- Source: DEPTH-AUDIT gap rank 20 (DR-20), after 2b.18; FOUNDATION B.1, B.5, B.8, D; Ledger v2 L2 (Holdings row), L3 (read 30 Nov 2026); his ruling of 30 Nov 16:25 (advisor 413; RULINGS on wip, 25-30 Nov world rules: "businesses elsewhere held off-map as Ledger facts (letter, weekly money); no new places"); his decisions 1, 3, 4 and 16 of 28 Nov; 2.7.9 to 2.7.12; BLIND-REVIEW X-1 (one tin); MONEY-HANDS C-01. Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 1 (with 2 and 4). Rules: G13, G04, G20, G21, R05, R19. Stage: 2 for (a), (b) and (e); 3 for (c) and (d) (S26 the firm grows).

### 6.2.7 Arrangements

- How it works: One line per standing agreement Frank is party to or holds as fact: the obligation rows (FOUNDATION B.8) of kinds protection, bribe, kept silence, alliance term, nominee holding, loan, wage or retainer, and any promise with no single due. Each line gives with whom, the terms in his words, the next due, and what breaks it as it was said when it was made ("Lee: twenty, Fridays; I see off trouble at the shop"). Sorted by next due. A missed due shows at once (6.1.3's one game minute) in his words ("Lee didn't pay, Friday"); an ended row is struck with the day and how. Appointments and other one-off dues live on Open only (6.2.3); a met one-off leaves for the Day book. The page shows any standing arrangement once it is made in talk (decision 33's go-between and the experience pass's standing arrangements, item 5, write rows here; this page adds no way to make one). No number but money; nothing shows a party's willingness, temper or a count of late dues (B.8).
- Standard: Every open row Frank is party to or holds appears once, in words; a state change is written within a game minute. Test: S: a protection row made by the fold rule, paid, missed and ended, each shown; a bought officer's row; a rumoured debt shown in pencil as "they say".
- Source: Ledger v2 L2 (Arrangements row, read 30 Nov 2026); FOUNDATION B.8 (2b.18); CHECK3-EXPERIENCE X-30; FAIL-FORWARD-AUDIT rule 9 (for item 5). Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 4 (with 1). Rules: G04, R14, R17, G24. Stage: 2.

### 6.2.8 Claims about secrets (Ledger L7)

- How it works: One rule for every claim about a secret, true or invented alike, typed or built (6.7, 3.6.6). A secret is a fact the hearer believes few people hold (his holding's origins are few, R03, or it was told in confidence). The hearer weighs the claim by fit with what he holds (G03) and by how the speaker could know it, read from his own holdings: whether he holds Frank as present at the deed, a record Frank could have read (Mickey's real book, a letter), or a teller tied to Frank (his crew, kin, a known talker such as Darren). With a source in sight, a true claim works as a hook (RT-07, G05). With none in sight, the hearer's nerve decides: a man of high nerve asks "Who told you that?", his alarm and grudge rise (G07), he does not yield, and he tells his ties the strange thing Frank knew (a telling about Frank, B.5); a man of low nerve may still yield, alarmed, and holds a grudge. On Frank's side, the builder offers "true" only where Frank holds the fact in ink or pencil, so a claim he holds names a source he can cite ("Darren told me"), itself a claim the hearer weighs; a claim he does not hold is a bluff however true. Offline, the written floor's claim answers apply (3.6.6). This makes RT-07's "a bluff works only if believed" exact.
- Standard: A true and an invented claim with the same visible source, to the same hearer, have the same outcome; a high-nerve hearer never yields to a claim with no visible source; every refusal becomes a telling. Test: B: the four cases (true or invented, source or none) at a high-nerve and a low-nerve hearer, outcomes compared; chaos schemes BT10 and P13 replayed.
- Source: Ledger v2 L7 (read 30 Nov 2026); BLIND-REVIEW L-1, L-4; blind chaos BF15 (BT10); paper chaos F40 (P13); RT-07; G03; FOUNDATION B.5 (R03). Designed in: system pass item 4, the Ledger.
- Status: decided (system pass 30 Nov, for him to overturn). Coverage row: none yet.
- Law: 1. Rules: G03, G05, G07, R03, R04. Stage: 1 (talk and the builder); hooks proper from S10.

## 6.3 The paper map

A map of the Hook that marks only places he has been or been told of.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Status: decided. Coverage row: RT-07.
<<<NEW>>>
- Status: decided. Coverage row: RT-07.
- System pass (item 4, the Ledger): a claim about a secret, true or invented, is weighed by fit and by how the speaker could know it, the hearer's nerve deciding where no source is in sight (6.2.8, Ledger L7); a hook is a true claim with a source the hearer can see. Law 1. Rules: G03, G05, R04. Stage 1.
<<<END>>>

## 4. Changelog, status and the advisor

Changelog lines:
- 2026-11-30 system passes (item 4, the Ledger): 6.2's object line amended: the new book is written from everything Frank holds (only the old Day book's days are gone); at an arrest it is listed, copied where it bears on a case and handed back, per PACE 1984 s.54 and s.22 as in force in 1990 (source: FOUNDATION B.5, D; legislation.gov.uk s.54 and s.22 as at 1 Feb 1991, read 30 Nov 2026; Ledger v2 L6.3; BLIND-REVIEW L-2).
- 2026-11-30 system passes (item 4, the Ledger): 6.2 gains the pages and their use: lines as Frank's holdings in his words, ink and pencil by the data's sure levels, shorthand, six pages as views, three inputs, opening as an act under RT-18, the builder's lists as the Ledger's pages (source: Ledger v2 L1, L2, L5; FOUNDATION D; BLIND-REVIEW L-3, L-5).
- 2026-11-30 system passes (item 4, the Ledger): 6.2.1 People tabs and terms; 6.2.2 the margin mark, letters sent, planted stories (source: Ledger v2 L2, L4).
- 2026-11-30 system passes (item 4, the Ledger): 6.2.3 repeated dues fold into one line, stepping out when new, late or not covered; matters by letter from off-map holdings on Open (source: CHECK3-MONEY M-35; CHECK3-EXPERIENCE X-30; FAIL-FORWARD-AUDIT R-03; advisor 413).
- 2026-11-30 system passes (item 4, the Ledger): 6.2.4 the Money page's three lines laid out, and Sheila's deposit line once she is told a price (source: his decision 5; CHECK2-DRAFTS EV9; CHECK3-MONEY M-33; MONEY-HANDS H-02, H-03).
- 2026-11-30 system passes (item 4, the Ledger): new part 6.2.6 Holdings, closing DR-20, with businesses off the walked map as a letter and weekly money (source: DEPTH-AUDIT rank 20; FOUNDATION B.1, B.5, B.8, D; his ruling of 30 Nov 16:25, advisor 413; Ledger v2 L2, L3).
- 2026-11-30 system passes (item 4, the Ledger): new part 6.2.7 Arrangements over the obligations record (source: FOUNDATION B.8; Ledger v2 L2).
- 2026-11-30 system passes (item 4, the Ledger): new part 6.2.8 claims about secrets (Ledger L7), with a pointer under RT-07 (source: Ledger v2 L7; BLIND-REVIEW L-1, L-4; BF15; paper chaos F40).

Status changes (group "The interface and the Ledger"):
- 6.2.6: new, decided.
- 6.2.7: new, decided.
- 6.2.8: new, decided.
- 6.2.1 to 6.2.4, RT-07: decided, unchanged.
(Group counts: parts +3, decided +3.)

For the advisor: none.

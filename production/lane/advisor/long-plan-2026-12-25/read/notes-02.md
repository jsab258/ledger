# Notes on BLUEPRINT-02: the town under the hood

135 rows (one per part) are in rows-02.csv. Read whole, lines 1 to 1,717.

## What it is about
The simulated town: routines and crowd (2.1), sight and sound (2.2), memory (2.3), talk (2.4), witnesses (2.5), police and the long heat after a constable's killing (2.6, LH), money, property and insurance (2.7, 2.17), debts (2.8), the outfit and rivals (2.9, 2.10), crew (2.11), position (2.12), the gun dial (2.13), temper and condition (2.14), the firm (2.15), death (2.16), hospital (2.18), lasting marks (2.19).

Parts are layered: a short "How it works", then dated additions (system passes, follow-ups, economy passes, his rulings) that amend or replace it. The later lines often carry most of the rule.

## The biggest rules everything hangs on
The text tags rules with laws:
- Law 1, knowing: each person acts only on what he holds (saw, heard, told, read, found). No all-knowing town or police.
- Law 2, things: objects, damage and cash are real things with owners and states.
- Law 3, same rules for everyone: rivals and townspeople use Frank's verbs by Frank's rules (G10). Only Frank is read on five words.
- Law 4, exchange: every pound, debt, favour and promise is a flow or a row in one ledger of obligations (FOUNDATION B.8).
- Law 5, time and order: no chance in play; the same seed gives the same week. Variation is laid from the seed at a new game.
- Law 6: everything Frank can lose has a stated floor and a named way back.
- Law 7: data-driven; story beats read the world.

Other standing rules:
- The Core decides; the talk model only classifies and voices (LH-03, WI-P06, 2.14.1).
- Seeing: shape 35 m, mark 18 m, face 8 m, recognition 25 m only if known; light 1, 0.7, 0.25, 0.12; glance 0.35 s, identity 1.2 s. Never measured in a game (2.2.3).
- Memory is permanent. Cooling stops passing on, never holding.
- Talk: within 6 m, about 0.8 per hop, floor 0.2; pass if confidence x tie x (0.5 + 0.9 x mouth) reaches 0.2.
- Report if law + 0.05 + 0.6 x (seriousness - 0.5) - fear - 1.0 x (regard - 0.5, when above 0) reaches 0.5.
- Arrest needs a signed statement, an officer's sighting or a linked find (2.6.3).
- "A threat can stop a report to the police, never the street's talk" (his ruling, 3 Oct).
- Mickey's people never go to the police about one of their own (CR-12).
- Nothing on screen: no heat bar, meter, map circle or price table.

## Order and who may change what
Clock: 120 real seconds a game hour, 48 minutes a game day, 5.6 hours a game week, about 7 game weeks. Town tick: 6 game minutes. Fixed order each tick (2.5.1, R18): routines; sight and sound; talk (errands weighed, errand ends, passing); police; exchange (dues, missed appointments); story. Within each step by person id then deed id.

Single writers:
- Seen and heard holdings and first_hand: the sight and sound map only (2.2.1).
- The errand field: the errand rule only.
- The case table: the police rules only; it is "the only police state" (RT-13).
- A person's condition: the condition rule only (2.14.2).
- Regard: moved only by G07. Temper dials never move (G30).
- Signed statements and records are never rewritten; a later one is added (R05).
- A thing's owner moves only by exchange rules.
- One wash rule (2.7.3), one search rule (RT-17), one demand rule (2.7.5), one debtor rule (2.8.2), one menace rule (G26 (3)): other parts quote them.

People have levels: level 1 and 2 hold memories; level 3 (crowd) holds nothing until promoted by catching a slot or by contact.

## Counts of authored things
- People: 119 named (tempers.json, five dials each, mapped to kit roles); routines held for 41 and 24 areas; 28 kit roles.
- Residents: 200 to 300 generated level 2 people, about 5 own lines each (1,000 to 1,500), plus shared lines.
- Cast tiers: core 4 to 6 ruled (5 besides Frank in 2.14.1), 20 to 30 supporting (29 cast).
- Street lines: 60 own for each of the 12 people seen most, 30 for "the rest" (FIT-L01); at least 6 lines per situation per speaker kind.
- Also 6 lines per speaker kind for each date key; 6 per kind for 5 dedication kinds; 5 sea forecast lines.
- 1,626 ambient lines already exist, at least 8 per kind and situation, not merged.
- About 150 seat rows with stand-in and two heirs (2.14.2).
- Rivals: 3 heads with 3 bases; 12 named rival people including 3 lieutenants (RT2-08's depth line).
- Town: 10 patches, 3 posts, 6 soft-edge districts, 4 rungs.
- Money: 5 debtors (GBP 156) with 5 debt-book pages; 9 shop margins and 9 business prices; 3 building prices; about 15 to 18 priced goods; 30 regulars for recruiting.
- Police: 6 detective pairs for the squad; 2 bought constables plus Ellis; 1 licensing officer, 1 agent, 1 bank manager, each two deep.
- Memory budget: about 570 rows per level 1 person, 24 per level 2 by week 7; 16 bytes per person condition.
- Owed data named in the text: shift roster, shelter nodes, renewal dates, outsider heads per firm, scenes file, tie rows for Garbutt, book-skill field.

## Parts most others lean on
From the needs column (at most 12 per row, so a lower bound):
- Outside the chapter (BLUEPRINT-12 and FOUNDATION): G04 obligations (32 rows), G15 police (25), G10 same verbs (24), G13 things (24), G03 claim weighing (22), B.8 obligation rows (20), R17 dues (19), G20 business (18), G27 learners (17).
- Inside the chapter: 2.4.1 transmission (16), 2.5.2 stopping a witness (12), 2.6.10 police after a deed (12), RT2-06 firm floor (11), 2.14.2 condition and seats (9), 2.17, 2.7.12, 2.7.9, 2.7.3 (8 to 9 each).

## Order of one deed
Frank breaks into a shop. In the text's own terms:

At the moment:
1. The act has seven slots: precursor, draw, act, victim, actor, flight, aftermath (2.2.1). A shop out of hours is private; an owner or neighbour warns twice then calls or acts within half a minute (2.2.6, FIT-G10). A forced door or glass is the loudest thing in a quiet street, twice as far in the small hours, cut by rain (2.2.4, 2.1.4).
2. A sleeping household wakes to loud acts, not careful steps; by "will to fight" confronts, shouts and rings, flees, or locks in (WI-P09, 2.6.2).
3. Watchers catch by distance and light (2.2.3): someone, shape, mark, face, or Frank only if they know him (2.2.2, RT2-03). Running, last night's coat, blood, a holdall or the car give more (2.2.5). Poor light gives wrong colours and plates (2.2.3 follow-up). A bank camera holds only its own view (2.2.7).
4. The map writes holdings in that tick (2.3.1, 2.3.2). Crowd watchers are promoted, at most nine per deed (RT2-10). Hearers look, stay at the window or stay in by nerve (2.2.4). Bystanders gather, talk quieter for a game hour, or flee a weapon; stepping in covers hold-ups and beatings (2.5.3).

First minutes:
5. Each holding is weighed once for an errand (2.5.1): report (2.5.2 formula) and/or tell (mouth over 0.4). Law over 0.55 sets off at once; otherwise 20 + 70 x (1 - mouth) game minutes. The walk takes at least 15 game minutes (30 real seconds).
6. Frank can reach the witness: talk round, pay, threaten, help (2.5.2). Each is itself a deed. A threat stops a report, never a telling. Mickey's people do not report him.
7. Goods are things with owners (2.7.6). A constable who stops him needs grounds; a search finds what is carried (2.6.2, RT-17). Changing coat or car sheds that slot for ties not yet made (GV-02).

That night:
8. A 999 call brings a constable; unless anonymous, a statement appointment at 09:00 (2.5.1, 2.6.3). The spot is watched; patrol searches last-seen streets (2.6.10).
9. If nobody saw, the finder is whoever's routine passes next: owner, cleaner at six, first docker. He holds only the aftermath; a case opens with no accused (2.5.5). Nothing is rolled.
10. Fence sells at about 0.33 of retail, less for each further piece that week; Rita opens at rung 2; buyers are listeners and learners (2.7.6, 2.7.13). Takings go to tin or pocket (2.7.2).

Next morning and day:
11. Constable knocks along the street from a to-ask list built only from what the station knows (2.6.10). Witness signs at the counter or where she is (2.6.3). Arrest needs that statement naming him, an officer's sighting or a linked find. Ellis comes for a detective's crime once reported; stages rise only on records, each with a sign (2.6.5, RT-13).
12. Talk passes each tick between tied people who meet, weaker per hop (2.4.1). A plainly seen deed is said to Frank's face within a game day (2.4.4); people show it by posture (2.4.3), greetings (2.12.4), refusals at shops (2.7.5). Rivals notice only through their own people (2.10.2, RT2-07). The shop owner holds an open matter and may answer back, report late, seek a protector, guard, keep away or leave, at most one move a day (2.1.3). The forced door shows for a day, glass until mended (2.19).

If arrested:
13. Custody hours (6 for a window; no figure listed for a break-in), under 2 real minutes (2.6.4); property booked (WI-P03); played interview, silence always open (2.6.11); caution, or charge and police bail or bail to court in about two weeks (2.6.9). Office or flat searched only by warrant, after-arrest power or consent.

Days 2 to 7:
14. Talk of a break-in cools in about 3 game days; told versions drift and thin (2.4.2, 2.4.1). Memories stay (2.3.1). Three seen or found deeds on one street in two game days set it on edge (2.5.4). The paper (twice a week) prints only what Alison holds (2.4.5). A later arrest's fingerprints are compared with marks from the scene (2.6.10). A second claim on the shop's insurance in a year goes to police (2.17.4). Friday: rent due, debtors' purses fullest (RT-16, 2.8.2). Ellis's stage falls only after two quiet weeks.

## AAA bar and against which game
The chapter names bars part by part; most studies say "None measured".
- KCD2 and RDR2: being seen (KCD2 alarm to challenge about 1 s; RDR2 riding off about 70.5 s; "solid on two games"), crowd counts, wanted status fading (KCD2 days, RDR2 bounty until paid), footsteps and voices by ear (KCD2, not yet played), step-aside (KCD2, GTA V).
- Crowd reaction: a one-game lead (RDR2); the second game is "a failed capability".
- GTA V and GTA VI: traffic by hour, regulars' manners, eavesdropping noticed, shout investigation.
- Money: GTA V and RDR2 late-game "nothing to buy". Yakuza 0 and Hitman appear once each as comparisons.
- Real world: 1990 law, prices, police statistics, filmed-fight study (90.9% of 219).

## Judging
About status: many figures are "first values" to run in temper_sim or the economy bots; some 40 mentions of "unverified", mostly 1990 law, procedure and prices. Most Standards give a seeded test (S), a bot run (B) or a human check (H).

## Contradictions noticed
- 2.7.3 "How it works" and FIT-F24 give the wash as 40% of drivers' fares and 80% of own; 2.7.3's economy pass line sets 10% and 25%.
- LH-06 arrests for questioning at 2 points (two lower statements would reach it); 2.6.3 requires a statement naming him, a sighting or a find.
- 2.11.2 "How it works" has crew talking to police; its own later line and CR-12 bar Mickey's people.
- 2.7.1 and FIT-F24: at least 7 fares in week one, but 7 at GBP 2.50 is GBP 17.50 against GBP 18 short (noted as a gap). The rent re-run says MP-04 now breaks (lazy player misses rent).
- Diesel 36p against 38p, left to be reconciled.
- 2.1.4: RULINGS still says bright spells are rare; decision 46 makes them common (C-556).
- 2.9.1's economy line still gives GBP 20 a run, struck by the later line.
- 2.4.1 says talk passes only between people who know each other, then lets mouth 0.7 tell untied people.
- Referenced but with no entry here: LH-12, LH-14.

## Browser and Unreal
"browser" appears once: bright spells are "tried in stage 1's browser build". "Unreal" notes are cost notes only: traffic data carries unchanged; forecast cheap; shop hours cheap, door card "costs twice, once"; shout investigation (GV1) medium. No part is said to need Unreal or to be impossible in the browser.

## Stages
The text's stages are 1, 2 and 3 (guns, rivals, crew, fronts mostly 3). 2.14.1 (rules or AI proposes) is pending his decision.

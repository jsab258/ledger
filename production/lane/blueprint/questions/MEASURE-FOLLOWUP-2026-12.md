# The measure's follow-up, December 2026 (design queue item 10b)

1 December 2026 (Swiss time), cloud job q10b, Opus 5.5 at high effort, on lane-2026-11. Brief: the job text and DESIGN-QUEUE.md row 10b, with the advisor's three additions (a consistency read, a regression sample, blinding done properly). Working files: questions/measure-followup-2026-12/ (MEND-BRIEF.md, CONSISTENCY-BRIEF.md, TRIAGE.csv, work/A to work/M1, regression/, remeasure-1/, remeasure-2/, research/).

## Shortfalls first

- The design still does not close on the measure. Two fresh blind sets were run, as the brief allows and no more. First set: strict 15% (6 of 40), lenient 12.5% (5 of 40). Its six misses were closed at the class, once. Second set: strict 15% (6 of 40), lenient 7.5% (3 of 40). The target is under 5%. As the brief says, the job stops here and reports the rate and the gaps (section 6). Against the measure of item 10 (27.5% strict, 15% lenient) both rates fell, the lenient one by half; the strict one did not move between the two re-measures.
- The six named gaps of the second set are not mended (the brief: stop, no endless loop). They are listed in section 6 for the advisor, with the class each belongs to.
- The two blind judges of the second set differ in verdict on six of the nine questions either flagged (BQ08, BQ19, BQ32, BQ35, BQ37, BQ40); one strict miss (BQ35, frost and a power cut) rests partly on a premise his ruling puts out (no frost state).
- The regression sample found 14 of 100 earlier "well" answers short today. Each traced to text already there before today's edits (the earlier verdicts were generous), not to a mend. Eleven were mended, two re-owned to the story lane, one is out by canon.
- Research read through the fetch tool's page summaries, not raw text, in every helper; claims rest on those readings and are marked so. Unread and marked: whether any town-gas pocket survived to 1990; the suffocation concentration of natural gas; whether a landlord gas duty applied in 1990; the 1990 law of self-defence (H-E25 is written as a game rule); whether this county's police could name a 999 caller's box in 1990 (H-E16 rests on the operator passing on the place); the ESRB rating; how a 1990 car boot opened from inside; the 1990 name of the offence of corrupting an officer (2.6.8); that presence without knowledge is not aiding (F-M02); the brigade's note of an unsafe building to the council (F-M10); the keeper record's release terms (B3-A3-06). The sources that carry rules (Hansard of 8 July 1994 and 21 January 1985; PACE 1984 ss.85 to 89; Bail Act 1976 Schedule 1 Part I) were read only as summaries: recommended that the PC session re-reads them as raw text and records the date.
- Since read, 2 December 2026 (job G, SOURCES-READ-2026-12.md, web reader, condensed): no town-gas supply survived in Britain to 1990 (the last coal-gas works, Millport, closed in 1981); the 1990 law of self-defence was the common law of Palmer v R (1971) and R v Williams (1984), force reasonable in the circumstances as the person honestly believed them to be, with section 3 of the Criminal Law Act 1967 for preventing crime and arrest, against which H-E25 is still to be checked. The other points above stay unread.
- One blinding slip, caught and undone: this session saved the first blind set's text into the working tree itself, from the writer's reply, at about 06:21, before any mend, and so read it; it was discarded unused. Both blind sets used for the rates were written by fresh writers straight into their own folders and copied to the judges unread; this session read them only after both judges finished.
- His open picks are carried as recommended, pending his word: M7 (the close names the businesses he still holds), M10 (poison by the body table), item 8's P1 to P7, item 9 Rules only. New for him or the advisor: section 7.

## 1. What 10b did, in order

1. Gas research (research/GAS-1990.md, read 1 Dec): natural gas throughout Britain by 1990 (conversion finished 1974 to 1977; Hansard 16 June 1977); mains gas not poisonous (Hansard 8 July 1994); poisoning only from carbon monoxide made by faulty appliances; a smell added so leaks are noticed (Hansard 21 January 1985); British Gas plc answered escapes. About 30 to 41 carbon monoxide deaths and 6 to 15 gas fire or explosion deaths a year in homes, late 1980s (HSE figures in Hansard 1994).
2. Seven menders (A police and justice, B rivals and crew, C things and harm, D sight and the crowd, E talk and reading Frank, F the firm and places, G interface and technical), each a fresh Opus session with its own rows and named items, wrote 84 mends (132 edits). A settler wrote 39 more edits for their hand-overs. All applied by script, every anchor matching once. Commit 93d9d976.
3. A whole-blueprint consistency read by four fresh readers (K1 town; K2 hands, place, looks and every data file; K3 story and shape against the story lane; K4 the rules, foundation, interface, technical and BLUEPRINT-11), starting from every line changed since 30 Nov 20:00: 81 contradictions found, 188 edits applied. Commit 2d55fa44.
4. The regression sample (one fresh judge for each half of 50): 100 questions judged "answered well" in the earlier passes (QUESTIONS.csv, QUESTIONS-WHOLEGAME.csv, angles/NEW-KINDS-QUESTIONS.csv, angles/HUNT-QUESTIONS.csv), none on the shortfall list, drawn from the sorted pool of 544 by Python's random.Random(20261201).sample. Two fresh judges; 14 mends (27 edits). Commit 0597406e.
5. Re-measure 1, then its misses closed at the class (9 mends, 15 edits; commit e2355972), then re-measure 2.

Every helper and judge read canon.md and RULINGS.md on wip first, except the three blind writers, who read nothing by design. Every judge was given its own scratch folder and barred from questions/, git history and the other folders. The fresh review found that J1, J2, J3 and R2 also wrote helper scripts into the shared scratchpad root and that J1 and J2 listed the judges' directory; no transcript shows a judge opening another judge's work, questions/ or git history, so the measure stands, but the folders were not as sealed as intended. Next time: each judge in a clean folder outside the session's scratchpad. The judges' notes overstate their time (70 minutes to two hours claimed; 8 to 15 minutes taken, with 60 to 100 lookups each), so their "well" verdicts may be generous and the rates more likely too low than too high; next time a reviewer spot-checks five of each judge's "well" verdicts.

## 2. The seven contradictions of the measure's 2.3

1. Taking vans, lorries and police cars (N-GTA12, 24, 37, 41). 1.2.10 wins over the data (rules sit above data): any vehicle can be taken parked or by pulling the driver out; a moving vehicle is stopped first by the rules already written (stepping into its path, since AI drivers always brake for people; blocking it). Pulling a driver out is robbery of the vehicle, loud and reported, as his ruling of 25 Nov says; a police car is police kit. data/vehicles.json corrected. (C-M01, C-M13.)
2. A threat to a constable (W-Q034, W-Q064). What a threat does is read from what it threatens: harm is a deed (an honest officer arrests; a bought one's arrangement ends); exposure is a hook that bites only by G05, and if it fails it is blackmail he witnessed (Theft Act 1968 s.21). Home WI-P08, pointer under G05. (A-M01.)
3. When DS Ellis can be bought (W-Q070). RULINGS on wip (24 Nov) outrank the lane and set no time gate: from the first day, about £800 in cash in the hand where nobody sees, then £100 every Friday, a missed week ends it. The night between keeps the lane's own case (not bought before: only £800 cash in hand that night). carol_ellis.json, CAST.md and CAST-CHANGES C2 corrected to match. (A-M02, H-E01, H-E02.)
4. A bought Ellis's case (WG-SY11). No clash while she is paid: the case cools at half pace (2.6.5) and every envelope goes in her notebook (the lane's line wins on its card); when the arrangement ends, the case jumps a stage and the notebook joins it as a signed record naming the payer. (A-M02.)
5. Respray and plates (W-Q058). One account under G13 rule 4: a respray or new plates beats only later matches by the slot it changes, never a tie already made, and never a plate the police have noted. 1.2.9, vehicles.json, tune.json and police.json now agree. (C-M02, K2.)
6. Fare demand (WG-LT16). 2.7.5's demand rule gains a third clause, the name, read from held deeds about a business's service; G20 and 2.15.3 become its cases. (F-M01.)
7. Danby. Canon's line is the PC's (item 13b). The PC's row of 07:18 says canon now calls him a friend; the copy of canon on wip read here at 08:30 still says "teacher love interest". Not touched here.

## 3. The blind misses of the measure, the missing rows and gas

The eleven blind misses of item 10, each closed at the rule:
- BQ05, a door barred from outside: G14 rule 6, fastening any opening shut from either side as one act with its state, finding, forcing, the people inside and fire (C-M03).
- BQ14, a bought officer's superior's inspection: one inquiry rule for any officer, read at source in PACE 1984 Part IX as enacted (A-M03).
- BQ38, two orders for one thing: R15's text given one home under G10, widened to a car, a man, a key or a room: who gets it, who is told, what the other does (B-M01).
- BQ04, a car strike: 1.2.5, a strike meant or accidental read from the driver's hands, harm stopping at serious (canon: a car never kills), a seriousness row on 2.5.2's scale, and failing to stop (C-M05).
- BQ24, an idle crewman: G10's own acts (freelancing, skimming, drifting, asking to join others) and "left idle" in 2.11.2, with the signs Frank sees first (B-M02).
- BQ01, a waiting driver and a stranger's 2 a.m. fare: fares come only from routines or from someone's own plan needing a car; a driver's share in a passenger's deed is what he saw, what he knew (Accessories and Abettors Act 1861 s.8) and being named by the car or the fare book (F-M02).
- BQ09, drift in a retelling: 2.4.1, a told version drifts by fixed steps (details drop as it weakens, versions merge, nothing grows); every deed kind cools, a humiliation included (E-M01).
- BQ11, two readings in one talk: 3.5.5, each hearer weighed, one voice at a time, each reads Frank for himself (E-M02).
- BQ13, bail and a guilty verdict on a lesser charge: 2.6.9 by the Bail Act 1976 Schedule 1 grounds; a guilty verdict after committal fined or a term, Frank's always ending before the books open with the appeal open; a fine only ever a court's outcome, so 2.6.7 and 2.6.9 agree (A-M04).
- BQ26, rivals while Frank is idle: each head's own week and openings in RT2-08; how a firm can fall without Frank in 2.10.6 (B-M03).
- BQ37, events breaking into a standing talk: RT2-20, each exchange moves the world 15 game seconds (first value), and by the sight and sound map an event breaks in, enters the talk or waits; 3.6.8 agrees, 3.6.1's stale line closed (E-M03), and RT-18, 7.11 and 6.7 carry the step (H).

The five rule-now missing rows: the other firm's radio traffic and a private second radio (N-BUS04, N-BUS14): every set is a thing and a sound source, the other firm has its own sets and bookings, a second set is a CB set, legal from 1981 (F-M03). Riding hidden in another's vehicle (N-STE45, N-STE52): one home in 1.1.5 (D-M01, H-E08), with G14 rule 7 keeping containers and seats. Colds and wet clothes (N-ROL02): out by OUT-06 (no survival meters); people look wet in rain and dry indoors as a simple fact (F-M04).

Gas in a home (X-K03, seam 12b): G18 rule 8. An open tap is a smell neighbours notice and report to the gas board, and a fire risk by G18 when it meets a flame; never a quiet poisoning; no blast, since explosions are out by his ruling of 24 Nov; a faulty appliance's fumes stay off the model. Regression row FOLLOWUP-X-K03 added and traced all H. (C-M06.)

## 4. The 345 rows triaged (TRIAGE.csv)

| Rows | Mended | Answered already | Re-owned | Routed to loops | Out |
|---|---|---|---|---|---|
| 137 rule now, both judges | 132 | 2 | 3 | 0 | 0 |
| 110 rule now, one judge | 83 | 22 | 3 | 0 | 2 |
| 106 owner-disputed (20 of them also rule now) | 54 | 3 | 42 | 4 | 3 |
| 16 missing, owned by the loops (4 also disputed) | 2 | 0 | 0 | 13 | 1 |
| All 345 distinct rows | 255 | 26 | 45 | 13 | 6 |

The owner-disputed rows settled to: rule now 58, loops 16, data 15, story lane 10, measure 3, him 1, out 3. The loops' rows (25: 13 routed and 12 re-owned to the loops) are in LOOPS-ROUTED.csv, pointed to from BLUEPRINT-12's loops list; data rows owed are in OWED-DATA.md; story-lane and brand-bible lines in OWED-STORY-AND-BRAND.md. Under the law of the mend the closes went to the general rules first: 84 mends were written, 74 of them closing the 255 mended rows and 10 the named items, and most mends widen an existing rule (G10, G11, G13, G14, G15, G16, G18, G19, G24, B.8, R15, R23) rather than add one.

## 5. The consistency read and the regression sample

The consistency read (81 contradictions, 188 edits) settled, among others: Ellis paid every Friday with her notebook replacing an "unsigned lead"; Act II ends at Garbutt's Monday tea in week 7; the old man's fate per canon of 29 Nov (CAST-CHANGES A7 and C21); the collision (S31) made conditional in the lane's checks paragraph and the frame to match 3.1.7 rule 10, while card S31's own "Fails into: guaranteed" still says every path (owed to the story lane, which owns the card; OWED-STORY-AND-BRAND.md); the lead's line dropped by RULINGS 24 Nov now also out of cast.json, 53 people files and the data build tools (the data checks pass, 338 of 338); the tariff in the fare card and fares data; the Money page lines after the economy pass; three assists struck because G24 now holds every assist to the same outcome (section 7); a sentenced man held in custody, never "gone"; stale BLUEPRINT-11 items closed (C-338, C-341, C-344, C-345 and others).

The regression sample: 86 of 100 stayed well. The 14 that fell: N-ACC42, W-Q030 (1.3.10 still said a shot before War never kills, against D3), WG-PC04 (the companion rule), N-STE46, B3-A6-03, WG-SR22, WG-CH12, N-BRE42, WG-CO09, W-Q201, N-STR27, W-Q185 (FIT-P34's locked doors against 1.6.1), N-STE34 and B2-A6-06 (out by canon). Eleven mended (R-M01 to R-M14), WG-SR22 and WG-CO09 owed to the story lane, B2-A6-06 out. The judges' part-against-part points were settled too: D3 one wording in 1.3.10, 2.13 and LH-01; D2 answered in RT2-11; CLK-06 ends Saturday 1 December; 7.8's save wording.

## 6. The re-measure

Method as item 10's step 2: a fresh Sonnet writer who saw no file wrote 40 questions across the same sixteen kinds; two fresh Opus judges answered each against the blueprint as it stood (re-measure 1 at 0597406e, re-measure 2 at e2355972), under a judge brief that adds: canon and RULINGS on wip first; own folder only; nothing under questions/, no git history. Strict miss: a build-level shortfall ("rule now") in either judge's view. Lenient miss: both judges find it short and at least one calls it build-level.

| | Strict | Lenient | Judges (well / partly / out) |
|---|---|---|---|
| Item 10 (1 Dec, before 10b) | 27.5% (11) | 15% (6) | 32/8/0 and 29/11/0 |
| Re-measure 1 (remeasure-1/) | 15% (6) | 12.5% (5) | 31/6/3 and 31/6/3 |
| Re-measure 2 (remeasure-2/) | 15% (6) | 7.5% (3) | 33/7/0 and 34/5/1 |
| Target | under 5% | | |

Re-measure 1's misses, closed at the class (M1-M01 to M1-M09): one person bound two ways on one matter (B.8; BQ09, two payers on one case); an admission or any claim set against the case's records (2.6.11; BQ10); patience in talk as a stated term (6.7; BQ13); a loan from anyone and any due renegotiated (B.8; BQ15); outside bodies the design does not model answered by the one it does, and a copy kept as a hold (G21, G05; BQ17, the Inland Revenue: not added as a system, the VAT inspector stays the one tax reader); every slot of every act settable from suggested lines (6.2 point 7; BQ39). BQ19 now says one thing: the ferry only carries Frank out as the walk-out ending; a day away is by road at the soft edge (4.1.4).

Re-measure 2's six strict misses, not mended (the brief's stop), with the class each points at:
- BQ01: an occupant woken by a burglar: after the two warnings, which of scream, hide, fight or watch she picks by temper (G14; both judges). Class: what any person does when a threat is in the room, beyond the first look.
- BQ02: Frank emptying his own firm's cash tin: whether it is a deed and what Sheila, Ron and the drivers do (G04 or G20; both judges, one owner data). Class: the owner acting against his own business and its people's shares.
- BQ09: a paid witness or a police informant: how the case and the court weigh testimony known to be bought (G15; both judges). Class: the weight of a record whose maker was paid or pressed, as the case and the court read it.
- BQ32: rival men sent for the debt book finding a police search in progress (R15; one judge). Class: a send meeting a stronger third party at its goal.
- BQ35: a power cut's cause and effects, and frost (G12; one judge; the other judged it out, since frost is not one of his three weathers). Class: a named state of the sight map with no stated cause.
- BQ40: a chosen but unsent line when a fight ends the talk, and whether the talk resumes (R20; one judge). Class: what a talk interrupted by force leaves behind.

The lenient misses are BQ01, BQ02 and BQ09. Three further questions had one judge short with another owner (BQ08 data, BQ19 data, BQ37 measure), none build-level.

What it shows: the class closes work (the same kinds did not recur), but each fresh set finds new edges of the same families: what a person does in a moment the rules name but do not finish (a woken occupant, an interrupted talk), and how records made under pressure are weighed. Both lenient rates fell, and the strict rate fell from 27.5% to 15% but held there across the two sets.

## 7. For the advisor, and his to decide

1. The design does not close on the measure (strict 15%, lenient 7.5% against under 5%). Which next? This brief closed the loop after the second set, so any further set reopens it, and only he or the advisor can do that. (a) Recommended: one narrow item that closes re-measure 2's six classes at the rule (about 2 hours), then one more fresh blind 40 with sealed judge folders and a spot-check of the judges' "well" verdicts; if strict is still over 5%, his call on the measure. (b) Accept the present rate and open stage 1's prompt. (c) His call on the measure itself now: for example, whether lenient under 5% or a falling trend may close design. Options (a) and (c) weigh about equally; (a) is recommended only because it is cheap.
2. Three assists struck by the consistency read (slower fights, longer walks, stronger brakes) because the new G24 test holds every assist to the same outcome; the Ledger's pause kept as pace at nought. A session decision he may overturn.
3. A fare that waves down Frank's cab (his decision 26's sound guide) against 3.4.1's two fare sources: recommended a wave counts as a fare's ask, taking it a licensing risk (unread at source whether a 1990 minicab could take a wave).
4. F1's teaching fare at 80p against his £2.50 to £3.50 band: recommended keep as the one teaching fare inside the Hook, at the tariff.
5. Tax letters about drivers' cash pay and the Inland Revenue (B3-A3-08, BQ17): recommended no system; drivers are self-employed under his half split; the Act III VAT inspector stays the one tax reader.
6. Canon's "he never tells" against a typed or built lie about Frank's past: settled in 6.2 point 7 as making nothing true (M1); his to overturn.
7. Carried, pending his word: M7 yes, M10 yes, item 8's P1 to P7 as recommended, item 9 Rules only.

## 8. Owed elsewhere

- Data step: OWED-DATA.md (police roster and beats, kinds-table rows for fasteners, working parts and containers, load spaces, gas taps and pilot lights, alarm rows and their 20-minute cut-out, the other firm's sets, people files' limits and blood groups, the cast_src.py string for C2).
- Story lane: OWED-STORY-AND-BRAND.md (WG-SR22 the close carriers' lines for a killing they hold; WG-CO09 hour-bound dock stories; F1's clock; CAST lines). Brand bible: the gas board's fictional name and mark.
- Loops: LOOPS-ROUTED.csv (25 rows, among them spoken room descriptions, audio description and speech rate).

## 9. Review

A fresh Opus 5.5 reviewer who had seen none of this work checked the evidence (measure-followup-2026-12/REVIEW.md). Verdict: PASS, no must-fix, ten should-fixes, none changing the result. It recomputed every headline count (the triage table, both re-measures' strict and lenient rates, the regression counts) and reproduced the seed-20261201 draw exactly, order included; read 32 mends in the chapters (all seven contradictions, eight of the eleven blind misses, gas, answered and re-owned rows) and found none breaking canon or a ruling; and found the stop after re-measure 2 per the brief.

Should-fixes, all settled the same day:
1. Four rows re-owned to the loops were on no list: added to LOOPS-ROUTED.csv (now 25), with BLUEPRINT-12's pointer and sections 4 and 8 corrected.
2. BLUEPRINT-11's two stale can_die lines closed (the data has can_die false for Frank alone; 338 of 338 checks pass).
3. Card S31 against the edited checks paragraph and frame: sent to the story lane (OWED-STORY-AND-BRAND.md) and named in section 5.
4. The blinding claim now says what happened (section 1).
5. The judges' overstated times and what that means for the rates: section 1.
6. Wording slips corrected: six of nine, not four; 74 of 84 mends close triage rows; who saved the discarded blind set; one judge per regression half.
7. Four more unread points added to the shortfalls.
8. The sources that carry rules were read as summaries: re-reading them raw is recommended for the PC (shortfalls).
9. tune.json's respray note brought into line with G13 rule 4.
10. Section 7 point 1 now says a further set reopens a loop the brief closed, and weighs option (c) equally.

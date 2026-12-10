# D12 R13 Every body is a few named people: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the R13 item of STAGE2-READINESS-1 gap 6 (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122, and its systems row "Outside bodies acting on their own (R13) | candidate rule | a candidate (NEW-STORIES N09)", line 85). It touches these BLUEPRINT-11 gap lines: 546 (2.4.5, which two days the paper comes out: closed by data), 1201 (fire has no brigade: superseded by G18), 1222 (the interview's solicitor: this file names the post only), 590 (no hospital-days table: not closed here) and 790 (a different "R13", see shortfall 2).

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: the blueprint chapters whole (read only at the lines cited); G18 beyond rules 4 and 7 and its justice line; police.json beyond shift_roster, custody, after_a_deed and bought_officers; the people files beyond their role lines; the scenes and HEADERS.md; property v2. The side cards were read for D06 and D07 only.
2. Two things carry the id R13. This file is about the candidate rule (production/lane/blueprint/questions/angles/RULES-R01-R23.md line 79). His decisions page of 24 Nov also has an "R13", the 200 to 300 residents (BLUEPRINT-STATUS.json line 350; BLUEPRINT.md line 95; BLUEPRINT-11 line 790). The two are unrelated. A builder searching "R13" finds both.
3. The insurer's stage is in conflict. BUILD-PLAN.md line 190 and foundation/RANKING.md line 89 put the insurer in stage 2 (N09). BLUEPRINT-02 2.17.4's Law line (line 1652) puts "insurers and rebuilding" in stage 3. Story choice 1.
4. The paper's and the courts' stage is in conflict. RANKING line 89 puts the paper and the courts in stage 3. Story S23 (ONE-SHOT-PROMPT.md line 420; STAGE2-MUST-HAPPEN-DRAFT.md line 314) needs the Pilot's local page in stage 2, and letters-and-print.json has a magistrates' summons "when a road deed is charged" (letter_magistrates), which S19 and S20 can reach. Story choice 6.
5. Six posts act in stage 2 with no named holder: the loss adjuster, the brigade's officer in charge, the Infirmary's ward sister (CAST.md line 488, "The infirmary sister", no name), the duty solicitor (CAST.md line 480), the station's desk officer and station officer (police.json shift_roster), and the Pilot's editor. Naming is the story lane's; none is minted here. Story choice 2.
6. First values, each marked below: the insurer's office hours, the adjuster's week, the paper's copy deadline, the court's sitting hours, every capacity figure and every stand-in order not already in data.
7. Not yet reviewed by a fresh helper against its sources (the job asks for one).

## The part

- What it is: one shape for every outside body (the police, the Infirmary, the insurer, the brigade, the paper, the courts, Customs, the council, the bank, the union, the bailiffs), so each is a few named people with hours, a want, a fear, a procedure and a clock, acting off-screen on what those people hold and reaching Frank only by a letter, a visit, a charge or talk.
- Proposed id: no new rule and no new part. R13 is written as G16 widened from officers to every body's staff, which is what foundation/RANKING.md line 111 judges it to be ("Best written as G16 widened to every body's staff"). The id R13 is kept because stage 1 already builds it by that id: STAGE-1-PROMPT.md line 438 (step C13 "The constable", builds R13) and COVERAGE-1.csv line 448. The stage 2 rows go in one new data file (Data, below).
- It extends: G16 Officers are townspeople (BLUEPRINT-12 line 229); G21's outside-bodies follow-up (BLUEPRINT-12 line 317, the list of bodies that act); 2.18 Ambulance and the hospital and its GS050 casualty line (BLUEPRINT-02 lines 1679 and 1691); WI-P11 The hospital as a scene (line 1693); 2.17.4 the loss adjuster (line 1636); G18 rule 4, the brigade (BLUEPRINT-12 line 276), and its fire-inquiry line (line 285); 2.4.5 The paper (BLUEPRINT-02 line 329); 2.6.x and 4.3.7 for the police; police.json.
- Built light: stage 1 builds the shape with the police only (RANKING line 89; STAGE-1-PROMPT C13). Stage 2 adds the Infirmary, the insurer and, by this draft, the brigade, the paper and the court's letters. Stage 3 adds the bank, the council, Customs as Act III's reader, the union, the bailiffs and the coroner (BUILD-PLAN line 190).
- Stage 2 stories it serves: S10 and S11 (the report, the statement at nine, the arrest), S12 step 7 (the customs house, ONE-SHOT-PROMPT line 259), S13 (a found deed reported), S17 (the hospital), S19 and S20 (the patrol car, the ambulance, a summons), S23 (the Pilot's page, a letter at the office), S24 (Ellis's stages, the search); N07 (the ambulance in 10 to 15 game minutes), N08 (the station misses its constable), N09 (the brigade, the insurer: NEW-STORIES.md line 209 rests on R13), N10 (the constable who never gives way), N11 (the custody sergeant, the solicitor, Ellis).

## How it works

1. A body is a row of data: its id and name; its place (a places.json id, mostly off the map through the soft edge); its hours; its posts, each held by a named person or a role filled from the people files, with a stand-in and a second (R12; BLUEPRINT-02 2.14.2); its want and its fear, one line each; its procedure, an ordered list of steps, each done by one post and each writing one record (R05); its clock, the game time each step takes; its capacity, how many matters one post works at once; its channels to Frank.
2. A body acts only through its people. Every step is a named person's act at a place and an hour inside his post's hours, and holds only what that person holds (law 1). Nothing the body does is done by the code without a holder. Unseen, the step still runs on the town tick at its clock, because a body's people are level 1 people who tick "every town tick, seen or not" (FOUNDATION.md B.6, line 375). Seen or asleep, the same save gives the same step at the same minute (law 5).
3. Hours bind. A step that needs an office post waits for the post's next hour. A report made outside CID's hours (police.json shift_roster: CID 08:30 to 18:30, Monday to Friday) is taken by the desk or station officer and read by CID on its next working morning. A letter is dated a working day and comes by the post's times (timetables.json services.post: no Sunday delivery). A body with a night post (the station, the Infirmary's casualty, the brigade) acts at any hour through that post.
4. Capacity and order. One post works one matter at a time (first value). When more falls on a body than its posts can meet, R15's fifth clause decides: "by seriousness, then who asked first" (BLUEPRINT-12 line 129). What waits keeps its due (R17), and lapses with its reason said to whoever asked.
5. Channels. A body changes what Frank holds only by a letter (a letters-and-print.json row, opened as a page and kept in the Ledger), a visit (a named person at a door, in his routine), a charge (police or Customs, said aloud and written in the Ledger), or talk (a person who holds it says it). Every such event names its person. No meter, no screen message, no body "knowing" without a holder.
6. Two deep. Each post names a stand-in and a second. Holding, hurting or killing a body's person stops nothing: his successor holds the same records and carries the matter on (BLUEPRINT-01 line 502, the dead man's work). The station as a whole never changes (police.json bought_officers.rule).
7. A body's records are holders (R05). The statement, the pocketbook, the casualty card, the fire report, the claim file and the copy for the paper each hold what was written, and are found, read or lost by the same rules as any paper (G13).
8. Stage 2's rows. The table holds only what stage 2's stories touch. Hours are data unless marked.

| Body | Named people (source) | Hours | Want; fear | Procedure (steps, clock) | Reaches Frank by | Stories |
|---|---|---|---|---|---|---|
| Police | DS Carol Ellis, DC Graham Wardell (CID); PC Trevor Garton (patrol car, late turn, Monday to Friday); PC Martin Ibbotson (day beat, early), PC Stuart Ackrill (day beat, late), PC Brian Haigh (night beat, Sunday to Thursday); Sgt Roy Bellwood (custody, weekday days; his first name is owed a change, CAST-CHANGES K1); posts with no name: desk officer, station officer, night sergeant in town, the second constable from town, the reviewing inspector (police.json shift_roster; routines.json line 18; CAST.md lines 134, 391, 400, 479) | station always; CID 08:30 to 18:30 Monday to Friday; beats in three turns | Ellis: one case, signed; the station: no officer hurt, nothing lost from a file | report; an officer to the spot and the night watch on it (after_a_deed); the statement at 09:00 the next morning; Ellis's stage moves (2.6.5); arrest at 10:00; custody hours (custody rows); caution, bail or charge | visit (a constable at the door), charge, talk (asking round), her card at the counter (note_ellis_card) | S10, S11, S13, S19, S24, N08, N10, N11 |
| Infirmary and ambulance | Sandra Newbould, night nurse (people/sandra_newbould.json); ward sister and casualty doctor (posts, names owed); ambulance crew (unnamed witnesses) | always; visiting afternoons and evenings (WI-P11) | beds cleared by the days the hurt sets; violence on the ward | call; ambulance in about 10 game minutes (2.18; N07 says 10 to 15); casualty takes a name and asks one question; a stab or gunshot is a report row to the police, a fist injury is not (GS050); the stay is 1.3.11's days | talk at the bedside or casualty (WI-P11); the next-of-kin line (2.18, story needs) | S17, S20, N07, N09 |
| Insurer | the loss adjuster (post, name owed); the claim clerk (role) | office Monday to Friday 09:00 to 17:00, off the map (first value) | pay only a true claim; a second claim on the same premises within a year (2.17.4 learner row) | claim; for a loss over £500 the adjuster visits within seven game days (2.17.4, first values); he reads the brigade's report first; a "set" reading goes to the police by his report | talk only in stage 2 (Iveson: "the insurance man is coming", N09); a letter only if Frank holds a policy | N09 |
| Fire brigade | the officer in charge (post, name owed); crews (unnamed) | always, from the fire station off the map by the north edge (G18 rule 4) | the fire out with nobody dead; a man missed inside | fire call; appliances by the Hook's risk category B, one in 5 and a second in 8 game minutes (G18 rule 4, first value); put out and searched; the seat read the next morning by fixed signs; the fire report names no person (G18 rule 7, justice line) | talk at the scene (his account weighed by G03) | N09 |
| The paper (the Meridian Pilot) | Alison Sedman, reporter (CAST.md line 250; routines.json: back to the paper Tuesday and Thursday from 13:00); the editor (post, name owed) | issues Tuesday and Friday, on sale 06:30 (timetables.json services.paper; letters-and-print.json paper.days) | a true local page; printing what it cannot stand behind | a fact held by Alison at "thinks so" or above; her choice (2.4.5 follow-up); copy closes 18:00 the day before issue (first value; 2.4.5 says only "press day"); printed with the strength wording (letters-and-print.json paper.strength_wording) | print, read in the caff; her card at the counter (note_alison_card); talk | S21, S23, N13 |
| Magistrates' court | the clerk to the justices (post, name owed for stage 3) | sits Monday to Friday 10:00 to 16:00 (first value); never on a weekend (CUSTODY-DURATIONS-1990.md answer 5) | a summons answered; a bailed man appearing | a summons for a charged road deed (letter_magistrates); the bail date and place said at the station (N11) | letter only in stage 2; no court scene (police.json custody.no_prison_no_court_scene) | S19, S20, N11 |
| Customs house (counter only) | Douglas Fenwick (bonded store), Kieran Rourke (assistant), Susan Coverdale (officer) (people files) | Monday to Friday 09:00 to 16:30 (places.json line 29) | duty paid; a breach of the store | in hours: the counter's officer warns once, then calls the police (S12's line, ONE-SHOT-PROMPT line 267); out of hours: a locked building, found forced by the first in the next morning (2.5.5) | talk at the counter; a report to the police | S12 |

9. Bodies named by R13 that stage 2 does not touch keep their stage 3 design and are not built here: the bank (2.7.11), the council's licensing office (Alan Sowerby, people/alan_sowerby.json; the hearing on Thursday 15 November, letters-and-print.json licence_schedule), Customs and Excise as the books' reader (Derek Hebblewhite, CAST.md line 345), the union, the bailiffs (Barry Coult, people/barry_coult.json), the coroner (CS-27) and the Harbour Board. The one exception is side card D06 (SIDE-CARDS.md line 84): if it is offered in stage 2's span, Sowerby acts by one weekday letter and nothing more (story choice 7).
10. Rivals' businesses are not bodies. Agar & Co's letters (letter_agar_first, Monday 22 October) and the rent collector act by the rival and firm rules (G10, G20), not this rule.

## Standard

1. Pass: every event in which a body changes what Frank holds carries one of four channels (letter, visit, charge, talk) and a person id. Test: S: ten seeded runs played to the end of week two / C: a check over the event log finds no body event without both.
2. Pass: a body's step happens at the same game minute whether Frank watches or sleeps. Test: S: one save played twice, once watching the station's soft edge, once asleep at the office / C: the two runs' records are equal.
3. Pass: a report made outside CID's hours is read by CID on its next working morning, never sooner. Test: S: a window broken on Saturday 20 October at 21:00 with a witness who reports / C: the statement is dated Sunday 09:00 by the desk post, Ellis's first act on it is Monday 22 October from 08:30, and no arrest lands before Tuesday 10:00.
4. Pass: two reports at once on one post are met by seriousness, then by who asked first, and the one kept waiting holds that it waited. Test: S: a wounding and a broken window reported in the same game minute on the night beat / C: the constable goes to the wounding; the window's reporter says the next day that nobody came till morning.
5. Pass: a post emptied by a condition is filled by its stand-in in the same turn. Test: S: Sandra Newbould held overnight (N10's route) / C: the night nurse's post has a holder that night and her casualty card is written by the stand-in.
6. Pass: a stab or gunshot brought to casualty opens a police report row; a split lip does not; the account given is a claim. Test: S: GS050's seeded arrivals (BLUEPRINT-02 line 1691) / C: two report rows and none.
7. Pass: after N09's empty-hut fire with a loss over £500, Iveson says within a game day that the insurance man is coming; the adjuster visits the yard within seven game days and reads the brigade's report first; a "set" reading reaches the police by his report. Test: S: N09 "empty" played eight game days / C: the claim file's steps and dates.
8. Pass: the brigade's first appliance reaches the Hook within 5 game minutes of the fire call and a second within 8, and its officer's report the next morning names no person. Test: S: N09 "rang" / C: the call and arrival minutes; the report's text holds no person id.
9. Pass: a fact Alison holds at "thinks so" or above before the copy deadline is in the next issue in its strength wording; one she comes to hold after it waits for the issue after. Test: S: Alison told one fact on Thursday 25 October at 17:00 and another at 19:00 / C: the first in Friday 26 October's issue, the second in Tuesday 30 October's.
10. Pass: no body step needing an office post is dated outside that post's hours, and no letter comes on a Sunday. Test: C: a lint over the body rows and every dated letter in a two-week seeded run.
11. Pass: every post in every stage 2 body row has a holder, a stand-in and a second. Test: C: a lint over the new data file.

## Data

- Reads: police.json (shift_roster, after_a_deed, custody, ellis, bought_officers); routines.json (rules.rota; the people above); places.json (police_station, infirmary, customs, licensing, solicitor_office; the hours note, line 29); people/*.json (role lines); letters-and-print.json (letters, paper); timetables.json (services.post, services.paper, weekly); map.json off_map (the fire station, per G18 rule 4).
- Needs, one new file, named not written: data/bodies.json, one row per body with id, name, place, hours, posts (post, person_ref or role, hours, stand_in, second), want, fear, procedure (step, post, clock_game_minutes, record_kind), capacity, channels, stage. Police rows point at police.json rather than copy it (one owner per fact, B.0).
- New fields, named: letters-and-print.json paper.copy_deadline (first value 18:00 the day before issue); insurer office hours; court sitting hours.
- New people rows when the story lane names them: the loss adjuster, the brigade's officer in charge, the Infirmary's ward sister, the Pilot's editor; later the clerk to the justices.

## Rules by id

- Law 3 (People): R13 sits under it (FOUNDATION.md line 44); every named person acts by the same rules seen or not.
- Law 1 (Knowing): a body holds only what its people hold; its records are holders (R05).
- Law 5 (Time): steps at their clocks from one seed; due times by R17.
- G16: the rule R13 widens, from officers and wound-treaters to every body's staff.
- G21: places beyond the map reach Frank by letters; its 1 Dec follow-up lists the bodies that act and makes any other a simple fact.
- G15: the police case moves only on what its officers hold.
- G18: the brigade and the seat; insurers and police follow its reading.
- R05: a record is a holder (statements, casualty cards, claim files, copy).
- R12: one stated condition per person, and a stand-in for every role.
- R15: one order when claims collide; its fifth clause is the body's order.
- R17: every expected act has a due time.
- 2.4.5, 2.6.4, 2.6.5, 2.6.11, 2.17.4, 2.18, WI-P11, 4.3.7: the parts whose people this rule names.

## Reference game method

- Shadows of Doubt: every person in the town has "a name, an address, a job, a routine" (production/research/coverage-audit-shadows-of-doubt/SUMMARY.md lines 5 and 6), and its day is "a schedule resolution, not a simulation" (production/research/precomputed-day/SUMMARY.md line 9), placing an unseen person from schedule and clock (line 50). Used here for rule 2: an off-screen body's person is placed and acts by his post's hours.
- Kingdom Come: Deliverance II: a stable hand's report leads to an arrest three days after a horse theft (production/research/lane/aaa-studies/PLAYERS-STORIES.md line 58). Used for the report, statement and arrest chain with its own clock.
- Red Dead Redemption 2: crimes move from witnessed to reported, investigated and searched (production/research/lane/REFERENCE-MECHANICS-2026-11-20.md M2.97, line 282), already covered by 2.6.5.
- Readable letters and papers: Mafia Definitive Edition (REFERENCE-MECHANICS M4.12, line 371), marked "not covered" there; this rule's letter channel is LEDGER's own.
- Insurers, brigades and newspapers working on their own clocks in a shipped game: not researched.

## From S2's research

- CUSTODY-DURATIONS-1990.md, answer 1 and "What this settles" (4.3.7 line): PACE s.40 reviews, the first within six hours and then every nine, by an inspector not on the case. This gives the police row a post: the reviewing inspector, who looks in on a long hold (a role, off the map).
- CUSTODY-DURATIONS-1990.md, answer 5: weekend arrests waited for Monday's court. This sets the court's hours (no weekend sitting) and rule 3's weekend wait.
- CUSTODY-DURATIONS-1990.md, answer 1: past 36 hours the police must go to the magistrates for a warrant (s.43). A body step for stage 3's long holds; nothing in stage 2 reaches it.
- BEAT-KIT-AND-IMPERSONATION-1990.md, answer 5: impersonating a constable is a summary offence under the Police Act 1964 s.52, so N08's charge goes to the magistrates, by letter in stage 2.
- ARM-LEG-GUN-FIGURES.md, WITNESS-CONTAMINATION.md, DUTY-AND-TRUST-IN-POLICE.md: none.

## Story choices for the advisor

1. The insurer in stage 2 or stage 3 (shortfall 3). Recommendation: stage 2, light: Iveson's line, one adjuster visit and his report to the police; claim money, cover and rebuilding stay in stage 3 as 2.17.4 says.
2. Names for the posts that act in stage 2 without one (shortfall 5). Recommendation: the story lane names the loss adjuster, the brigade's officer in charge and the ward sister, since each reads a deed or speaks to Frank in stage 2; the desk officer, the station officer, the Pilot's editor and the duty solicitor stay roles filled from the residents (CAST.md line 441's layer 3 rule).
3. Weekend police. CID's hours make a Saturday report wait for Monday, so story S11's "Ellis a morning later" reads as her next working morning. Recommendation: yes; S11 starts on a Wednesday and is unchanged.
4. Story S12 step 7, the customs house: in hours or after. Recommendation: in hours for "warns once and then calls"; after hours the customs house is a locked building and a break-in found by its first officer in the morning.
5. Who collects Friday's rent: Leonard Askew (timetables.json weekly rent) or Dawn Pybus (STAGE2-MUST-HAPPEN-DRAFT.md story S23; SPINE-CARDS.md line 160). Not this rule's (rule 10), but the data must name one. Recommendation: follow the advisor's call on the S3 draft and change timetables.json to match.
6. The paper and the court's letters in stage 2 against RANKING's stage 3 (shortfall 4). Recommendation: the Pilot's issues and copy deadline in stage 2 (S23 needs them); the court in stage 2 by letter only, with no named clerk until stage 3, the one recorded exception to "every body is a few named people".
7. Side card D06 in stage 2's span (Shaun's note comes "in the first fortnight", letters-and-print.json note_hewson). Recommendation: if offered, Sowerby sends one weekday letter only; no inspection or hearing before stage 3.
8. Adopt, merge or leave R13. Recommendation: adopt, written as G16 widened (RANKING line 111), keeping the id R13 because stage 1's step C13 and COVERAGE-1.csv already carry it; stage 2's rows as above.

## For him

- The union. R13 names it as a body; G21's follow-up of 1 Dec (BLUEPRINT-12 line 317) leaves it out of the bodies that act and makes adding any authority as a system a scope question for him. Nothing in stage 2 needs it. Whether the union acts at all (stage 3) is his.

## Sources read

- production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"; the brief S4-BRIEF.md.
- production/lane/build-plan/STAGE2-READINESS-1.md (branch pc2/stage2-readiness), lines 85, 111, 122.
- production/lane/blueprint/questions/angles/RULES-R01-R23.md lines 77 to 93 (R13, R15).
- production/lane/blueprint/BLUEPRINT-12-general-rules.md lines 129 (R15), 229 to 245 (G16), 266 to 285 (G18 rules 4 and 7, justice line), 311 to 320 (G21 and its follow-ups), 502 and 506 (decisions 14 and 18).
- production/lane/blueprint/BLUEPRINT-02-town.md 2.4.5 (line 329), 2.17.4 (line 1636), 2.18 (lines 1679 to 1691), WI-P11 (line 1693); BLUEPRINT-01-hands.md line 502.
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 209, 546, 553, 590, 640, 790, 1041, 1103, 1201, 1222.
- production/lane/blueprint/foundation/FOUNDATION.md A.1, A.3 (line 44), B.6 (line 375); foundation/RANKING.md lines 27, 89, 111.
- production/lane/blueprint/BLUEPRINT-STATUS.json lines 350, 420 to 430; BLUEPRINT.md line 95.
- production/lane/build-plan/BUILD-PLAN.md lines 101, 133, 190; STAGES.csv line 716; STAGE-1-PROMPT.md lines 436 to 443; COVERAGE-1.csv line 448; NEW-STORIES.md N07 to N11 (lines 148 to 253).
- production/lane/ONE-SHOT-PROMPT.md S10 to S24 (lines 214 to 445).
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md sections 1, story S11, S23, S24, section 3.
- production/lane/story/paper/CAST.md lines 134 to 153, 250 to 254, 345 to 350, 391 to 406, 441, 450, 479 to 490; SIDE-CARDS.md D06, D07; SPINE-CARDS.md S09 (line 152).
- production/lane/blueprint/data: police.json, routines.json (rules), places.json (hours note, place rows), letters-and-print.json (letters, paper), timetables.json (services, weekly), people/*.json (role lines).
- production/research/lane/stage2/*.md (all five; the two police files in full).
- production/research: coverage-audit-shadows-of-doubt/SUMMARY.md, precomputed-day/SUMMARY.md, lane/aaa-studies/PLAYERS-STORIES.md line 58, lane/REFERENCE-MECHANICS-2026-11-20.md lines 282 and 371.
- RULINGS.md line 116 (world rules, 25 to 30 Nov); DECISIONS.md lines 535 and 536; canon.md (searched).

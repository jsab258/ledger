# D03 Working vehicles: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gap it closes: BLUEPRINT-11-conflicts-and-gaps.md line 647 (4.6.2: no design, count or look for vans, lorries, dock trucks, police cars or the ambulance), one of the items of STAGE2-READINESS-1 gap 6 as the job names it.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. STAGE2-READINESS-1 and AUDIT-1-DEEP-stage2-schedule.md are not in this checkout; the gap is taken from ACCT2-WEEK-1's job S4 line and BLUEPRINT-11 line 647 only.
2. S2's research this week (production/research/lane/stage2/, five files) has no vehicle file. Nothing here rests on new research. The only period source on working vehicles in the repository is production/research/asset-plan/2-VEHICLES.md (3 Oct 2026), whose police livery is read at source there and whose ambulance and lorry looks are its own inference.
3. Every count, time and speed below not quoted from a part or a data file is a first value, marked so.
4. The dock truck is not in any source. What a 1990 port of this size used to move goods on the quay (a fork-lift truck is assumed here) is own knowledge, unconfirmed.
5. The names and marks of the police force, the bus operator, the ambulance service and the dairy are owed by canon (asset-plan 2-VEHICLES.md line 354, "Decisions this raises" item 2). That list names no fish merchant and no fire brigade; their marks are owed too, by this design's reading. None is invented here.
6. No vehicle has been driven in a build; handling figures are for the driving study.

## The part

Extends 4.6.2 Working vehicles (BLUEPRINT-04-place.md line 292). It proposes no new part id: 4.6.2 becomes a designed part with a roster, a look line, rounds, and the rules it already borrows from 1.2.10 (taking any vehicle), GV7 (load spaces), 1.1.5 (riding hidden), 2.6.7 (the patrol car), 2.18 (the ambulance) and 4.5.1 (traffic manners and the emergency-vehicle line, C5-06).

Stories it serves:
- S19 A taken car, a police car and a chase (ONE-SHOT-PROMPT.md line 364): the patrol car's stop and chase, and any vehicle taken.
- S20 A car hurts, never kills (line 378): the ambulance after a call.
- S14 Lifts and the fence (line 283): STAGES.csv row 4.6.2 (line 373) ties 4.6.2's stage 2 to "goods off a van".
- S15 Tails on foot and by car (line 298): step 3 lets "a van between".
- S17 Beaten, marked and mended (line 333): the hospital road (2.18).
- S18 Moving, hiding and being seen (line 345): step 2, "behind a parked van".
- N07 Where the blow lands (NEW-STORIES.md line 148): the ambulance after a call.
- N08 The constable's kit and the tunic (line 170): the patrol car comes to the struck constable's last point, and stops for an unknown constable.
- N09 Fire (line 192): the fire engine, by 4.5.1's C5-06 line (STAGES.csv G18).

## How it works

1. The roster. For stories S10 to S24 and N07 to N15, the Hook's working vehicles in stage 2 are these, and no others (vehicles.json special_vehicles and working_vehicles, with two rows proposed). Vehicles that only the spine and side cards bring (Danny's van, CAST.md line 26, scene 6; the watchman's small grey van, line 385, D25; the hearse, line 489, scene 17) are not on this roster; story choice 6 asks where they go.

| Vehicle | Count | Model (vehicles.json) | On the map | Source |
|---|---|---|---|---|
| Patrol car | 1 (2 at War) | harwick_thorne saloon (patrol_panda; patrol_panda_two only at War) | all day and night on its route | 2.6.7; police.json patrol_car |
| Armed response car | 0 (1 at War) | harwick_wensum estate (patrol_armed_car) | only at War | 2.6.6; police.json patrol_car.count |
| Ambulance | 1 | stanbridge_medic | only on a call | 2.18; wv_ambulance |
| Fire engine | 1 | none yet (row proposed) | only on a call | 4.5.1 C5-06 line; STAGES.csv G18 |
| Delivery van | 1 | stanbridge_carrier | 07:40 to 09:15, three stops | wv_delivery_van |
| Fish lorry | 1 | stanbridge_hauler | 05:00 to 05:40, quay road | wv_fish_lorry |
| Dock gate lorry | 1 | stanbridge_hauler | 07:30 and 13:30, 45 minutes each | wv_dock_gate_lorry |
| Cold-store lorries | 3 plates, 1 in view | stanbridge_hauler | five arrivals a day, 25 minutes each | wv_cold_store_lorries |
| Milk float | 1 | penhallow_float | 05:00 to 08:30, four roads | wv_milk_float |
| Dock trucks | 2 (proposed) | none yet (row proposed) | cold-store yard and fish dock, working hours | this design; first value |
| The Widow's van, Cammack's car | 1 each | as data | by their owners' routines | RT2-08 (rival vehicles, not working vehicles; same rules) |

The bus and the ferry stay scenery (RULINGS 23 Sep; vehicles.json scenery_only). Traffic in stage 2 stays the stage 1 hatches; vans and lorries reach the road only as the rows above (vehicles.json traffic.one_shot_uses), until his look at the parked car passes (4.5.2).

2. The look. Every working vehicle is a fictional make with no badge (canon line 216; vehicles.json fictional_note) and is built from its body class in asset-plan 2-VEHICLES.md section 2.2 (dimensions only). First values for the browser build: a box per class at the data's length and width, its colour, and the one mark that names its role.
   - Patrol car: as vehicles.json has it until he rules (white with a broad blue band, POLICE on the doors and bonnet, a blue roof lamp, no crest, no force name, no Battenburg). Three sources disagree on the 1990 look and are put before him (For him 1).
   - Ambulance: a white high-roof van conversion, blue lamps, AMBULANCE across the front, no service mark (section 2.4, inferred there). The data's orange band is unverified and is dropped until a photograph supports it.
   - Fire engine: red, a ladder on the roof, blue lamps and a bell (4.5.1 C5-06 names the bell); no brigade name.
   - Vans and lorries: plain, the fish lorry with an insulated white box (section 2.2's fish lorry), the dock gate lorry a flatbed with a sheeted load (the lorry_load sheet rule).
   - Milk float: white, open-sided, crates of glass pint bottles (vehicles.json note: no drink but milk).
   - Dock truck: a yellow fork-lift with an open cab and a counterweight (own knowledge, unconfirmed).
3. Rounds. Each road vehicle runs its data timetable on the road graph and obeys 4.5.1's road manners (keeps left, gives way at marked junctions and crossings, never overtakes, indicates 20 m before a turn, never touches a car or a person). Speeds (first values): vans and lorries 20 to 25 mph, the milk float 10 mph (vehicles.json 4.5 m/s; asset-plan section 2.4 gives 10 to 16 mph), the patrol car as traffic on its route. At each stop the engine is off and the driver walks between the back doors and the shop door for the stop's minutes; the vehicle is then at rest of its own accord (1.2.10's follow-up line, line 222).
4. The car rule. Every working vehicle driven by anyone but Frank always brakes for people and stops about 2 m short, as traffic does (canon lines 139 to 142; vehicles.json traffic.never_strikes_people). A working vehicle Frank drives is the player's car: it can knock a person down and hurt him, never kill, by 1.2.5's fall-by-speed bands (BLUEPRINT-01 line 161), whatever its size (first value: a van or lorry uses the car's bands unchanged). A strike by any vehicle is a weapon row on the one body and deed table (G19) whose harm stops at serious (1.2.5's item 10b follow-up, BLUEPRINT-01 line 167).
5. Emergency vehicles. The patrol car on a call, the ambulance and the fire engine run with lamps and siren or bell; traffic ahead pulls to the kerb until 5 s after it passes, and at a blocked lane the crew go on foot or move the thing (4.5.1's C5-06 line, BLUEPRINT-04 line 261). The patrol car is no faster than Frank's car on a straight (1.5.4, BLUEPRINT-01 line 861; 2.6.7, BLUEPRINT-02 line 539). Stage clash: C5-06's line stages the brigade and the ambulance in stage 2 and a police car on a call in stage 3 (2.6.6), but N08 (NEW-STORIES.md line 181) needs a patrol car to come to the struck constable's last point in stage 2 (story choice 7).
6. The ambulance. Called by a phone (2.18; RT2-19), it enters at j_north_edge about ten game minutes after the call (vehicles.json wv_ambulance: 10 game minutes, 20 real seconds), drives to the nearest road node to the hurt person, its crew of two walk in with a stretcher, load in 8 real seconds and leave by j_north_edge for the Infirmary at the soft edge. The crew are kept people (FOUNDATION B.6 level 2, first value) and hold what they saw and heard, as 2.18's wounds line says.
7. The patrol car's crew. Two officers by the shift roster (police.json shift_roster), each a townsperson under G16. Getting out at a stop, a call or a struck constable's last point (N08), both may leave it; it is then a parked vehicle with its lamp on.
8. Taking a working vehicle. Every road vehicle on the roster is taken by 1.2.10's one rule (BLUEPRINT-01 line 222): forced while at rest (about 6 s), or its driver pulled out once it is stopped; robbery of the vehicle, loud, always reported. Its load goes with it, hot by FOUNDATION B.1. A police car taken is police kit (CS-33, read grave, 0.7) and its crew call it in at once on the personal radio. An ambulance with a patient aboard: the attendant rides in the back and gets out by the seat rule when it stops; the patient is a person in a bed and cannot get out. Whether driving off with him is holding a person (G17) on top of the robbery is a tone call, not settled here (story choice 8). The fire engine is not in the 1.2.10 follow-up's list of what can be taken (BLUEPRINT-01 line 222: a private car, a van, a lorry, the milk float, the ambulance, a police car); whether it can be is story choice 8 too.
9. Handling when Frank drives. First values for the driving study: van top speed 0.85 of the cab's and turning circle 1.3 times; lorry 0.65 and 1.8 times, and it fits no ginnel or yard mouth under 3 m; milk float 16 mph (asset-plan section 2.4's top); ambulance as the van; the patrol car as the cab (1.5.4 and 2.6.7: the patrol is no faster than Frank's car). Every figure in this rule is for the driving study to set; the standard checks only that each is a data field and that the lorry fits no mouth under 3 m.
10. The dock truck is a machine, not a road vehicle. It stays inside the cold-store yard or on the fish dock, off the road graph, at walking pace, driven by a named or kept hand in working hours and parked by its shed at night. Frank can use it as a thing (move a pallet, block a yard mouth) by the use key, never drive it on the road (first value; depth follows play, his decision 16). It is a sight blocker and a noise source while working.
11. Cover and load. Every working vehicle blocks sight at its body size on the sight map (S18: behind a parked van nothing is caught), carries its load space by GV7 (vehicles.json load_spaces) and can carry a hidden rider by 1.1.5's follow-up line (BLUEPRINT-01 line 60).
12. Drivers as people. The lorry driver and the milk-float driver are roles in CAST.md (line 499, scenes 7 and 10) and CAST-CHANGES A4 (line 33: roles that do not speak), so each is one person filling a role with a routine, kept (FOUNDATION B.6 level 2) from the start. The delivery-van driver and the other lorry drivers have no cast row: each is a crowd person (level 3) until he catches a slot, then kept, as happenings.json's "a van driver" reads (first value; story choice 9 asks which lorry the cast's driver drives). A driver whose vehicle or load is taken reports it as the owner who finds his car gone does (1.2.10). An owner whose van or lorry is taken hires one by the next working day to keep his round (first value), so the round's floor is his, not the firm's.
13. Fallbacks two deep (law 7; R12). Patrol car taken, wrecked or in the pound: the beat goes on foot from that hour and the car's crew walk its route (first value); a replacement car comes the next game day only if vehicles.json patrol_panda_two loses its only_from_dial_state war (a data change, named below; police.json patrol_car.count agrees with the data today). Ambulance taken or blocked: a second ambulance from off the map, 20 game minutes after the first was due (first value). Fire engine blocked: C5-06's foot rule. A delivery not made is a due noticed (law 5; 1.2.10's follow-up line).

## Standard

- Roster. Pass: in any game day of stage 2 the map holds only the roster's vehicles, each at its data times. Test: S: a scripted day logs every vehicle spawn with id, time and place / C: the log against vehicles.json working_vehicles and special_vehicles, no extra id.
- Car rule. Pass: no working vehicle driven by the town strikes a person or a car. Test: S: 1,000 seeded crossings and sudden stops in front of every road vehicle on the roster / C: zero contacts (canon; 4.5.1's standard).
- Frank's hit. Pass: a person struck by any working vehicle Frank drives is hurt by 1.2.5's bands and never dies. Test: S: hits with the van, the lorry and the milk float at 5, 15, 30 and 50 mph where reachable / C: no death row written.
- Ambulance. Pass: after a call it arrives within ten game minutes give or take one, loads within 8 real seconds and leaves by the north edge. Test: S: S20's stop-and-help branch from the phone box / C: call, arrival and departure minutes logged.
- Emergency yield. Pass: every traffic car ahead of a vehicle on a call pulls in and waits until 5 s after it passes. Test: S: an ambulance sent through Quay Street with two traffic cars in the lane / C: their stops logged.
- Taking. Pass: each road vehicle on the roster can be taken both ways, and each taking is reported and named by 1.2.10's rule. Test: S: one taking of each, parked and with its driver / C: a report row for each, the police car's as police kit.
- Police livery. Pass: the patrol car shows no Battenburg, no crest and no force name, in the livery he rules (For him 1). Test: C: the art gate.
- Dock truck. Pass: the dock truck never leaves its yard or the fish dock and never appears on the road graph. Test: S: a week of game days / C: its positions all inside its yard polygon.
- Cover. Pass: a man fully behind a parked working vehicle is not caught. Test: S: S18 step 2 / C: no slot written for the watcher.
- Fallbacks. Pass: with the patrol car out of play the beat and the car's crew walk from that hour, and with the ambulance taken a second arrives 20 game minutes after the first was due. Test: S: the patrol car taken in S19; the ambulance taken after a call in S20 / C: the crew's positions on foot logged; the second ambulance's arrival minute.
- Handling. Pass: each working vehicle's top speed share and turning circle share are data fields, and the lorry never enters a mouth under 3 m. Test: S: the lorry driven at the yards' lane mouth / C: vehicles.json read for the fields; the lorry refused by the map. The figures themselves are marked for the driving study.
- Dock truck as a thing. Pass: the use key on a dock truck offers its acts (move a pallet, block a yard mouth) and never a drive. Test: S: Frank at the cold-store yard's fork-lift / C: the pick lists those acts only.
- Patrol crew out. Pass: when both crew leave the patrol car it is a parked vehicle with its lamp on, takeable by 1.2.10. Test: S: N08's struck constable, the car arriving at his last point / C: the car parked, lamp on; a forced taking logged as police kit.

## Data

Reads: data/vehicles.json (makes, models, special_vehicles, working_vehicles, load_spaces, taking_a_car, traffic), police.json (patrol_car, shift_roster), happenings.json (breakdown.01 to 08, crate.01 to 08), map.json (roads, the yard polygons), tune.json (traffic gaps).

Needs (named, not written):
- vehicles.json special_vehicles.patrol_panda.livery: unchanged until he rules (For him 1).
- vehicles.json special_vehicles.patrol_panda_two.only_from_dial_state: removed, if the advisor takes rule 13's replacement car; otherwise no change.
- vehicles.json special_vehicles.ambulance.livery: drop the orange band; "AMBULANCE across the front".
- vehicles.json special_vehicles: a fire_engine row (model, colour, crew of four first value, enters at j_north_edge, arrival time from G18).
- vehicles.json working_vehicles: a dock_trucks row (count 2, kind machine, yards, hours, not_on_road_graph true).
- vehicles.json models: a fire-engine model and a fork-lift model under invented makes.
- vehicles.json: per-model handling fields (top speed share, turning circle share) for rule 9.
- vehicles.json wv_ambulance: crew 2 and a second-ambulance fallback time.
- people or crowd data: the ambulance crew and the fire crew as kept roles.

## Rules by id

- Law 2 Things: a vehicle and its load move only by an act someone could see; the dock truck stays where it is used.
- Law 3 People: drivers and crews keep routines and act as townspeople.
- Law 5 Time: every round is a timetable; a delivery not made is a due.
- Law 7 Story: fallbacks two deep for the patrol car and the ambulance.
- G13: a taken vehicle's load keeps its owner and is hot by B.1.
- G12: a working vehicle is a sight blocker on the one sight and sound map (FOUNDATION B.4).
- G14: a working vehicle's load space is a hiding place of size class body.
- G18: the brigade's arrival and work at a fire (BLUEPRINT-12 line 266).
- G16: the patrol crew and the ambulance crew are townspeople under one rule set.
- G17: driving off with a patient aboard holds a person.
- G19: one body table for a hit by any vehicle Frank drives.
- G20: the fish merchant's and the dairy's rounds are businesses whose week a taking touches.
- G23: the street keeps real routines with real ends (each round ends off the map).
- R05: the station's noted plates and the receiving yard's count are records.
- R12: one stated condition for a crewman taken off by a deed.
- R13: the police and the ambulance service are a few named people, not bodies.
- R19: the firm's floor when a cab is pounded stays RT2-06's lot car; a working vehicle's owner's floor is rule 12's hired van.

## Reference game method

From the repository's own research only:
- Pulling a driver out: Mafia: Definitive Edition takes a car by force with the driver pulled out and treats carjacking a moving car as risky and police-drawing (production/research/lane/refmech-2026-11-20/MAFIA-DE.md lines 40 and 52); GTA V and Mafia throw out the driver of a stopped or moving car (REFERENCE-MECHANICS-2026-11-20.md M1.81). LEDGER keeps the pull but never on a moving vehicle (CS-28).
- Police response by car: Mafia dispatches nearby police cars to the reported spot and adds cars as its stars rise (MAFIA-DE.md lines 68 and 73). LEDGER's one car and three at War follow 2.6.7 and 2.6.6, not stars.
- A stolen police car as a getaway: Mafia's killed officer's car (MAFIA-DE.md line 77; REFERENCE-MECHANICS M2.18), marked "not for LEDGER" there because it treats killing as routine; this design keeps the police car takeable but grave and called in at once.
- Fictional vehicles: GTA and Watch Dogs: Legion blend several real cars of one class into one fictional model (production/research/period-vehicles-and-props/NOTE.md, "Fictional cars").
- Traffic method: Mafia spawns its traffic and parks nothing in its measured street (production/research/traffic/TRAFFIC-COST-2026-11-17.md line 21).
- Ambulances, fire engines and dock machinery in shipped games: not researched.

## From S2's research

None. S2's five files (ARM-LEG-GUN-FIGURES, BEAT-KIT-AND-IMPERSONATION-1990, CUSTODY-DURATIONS-1990, DUTY-AND-TRUST-IN-POLICE, WITNESS-CONTAMINATION) hold no vehicle material. BEAT-KIT-AND-IMPERSONATION-1990.md bears only on what the patrol crew carry (the short truncheon, chain-linked cuffs inferred), not on the car.

## Story choices for the advisor

1. S19's Must-happen line "A car with somebody in it cannot be taken (no prompt)" (ONE-SHOT-PROMPT.md line 372; kept unchanged in STAGE2-MUST-HAPPEN-DRAFT.md line 232) contradicts his ruling of 25 Nov (advisor 378; RULINGS.md line 11) and 1.2.10's follow-up line, which let a driver be pulled out. Recommendation: S19 reads "the man in the second car is pulled out once the car is stopped; loud, reported, robbery of the vehicle", and step 1's second car is a stopped car.
2. The ambulance's time is his: DECISIONS.md line 545 (20 Nov, DESIGN-ADDENDUM A22) sets about ten game minutes, as 2.18, 1.2.5 and vehicles.json have it. N07 (NEW-STORIES.md line 163) and CS-29's one-line list (BLUEPRINT-01 line 521) say 10 to 15. Recommendation: correct both to "about ten game minutes" under his decision.
3. S15 step 3 "lets a van between" (ONE-SHOT-PROMPT.md line 303): in stage 2 the only scheduled van is the delivery van, 07:40 to 09:15 (the Widow's van moves only by her routine, and traffic stays hatches). Recommendation: S15's tail fare is set inside the van's round on its north road leg; otherwise the line reads "a car".
4. STAGES.csv row 4.6.2 says S14 proves "goods off a van", but S14 (ONE-SHOT line 283; the S3 draft line 123) has no van step. Recommendation: add a step to S14, a box lifted from the delivery van's open back at its Quay Street stop (07:40), carried to Rita's; or move 4.6.2's proof to S19.
5. Whether the van broken down across the lane is the delivery van of the roster or a stranger's van. breakdown.01 (happenings.json line 352) is at mickeys_yard, 08:00 to 10:00, with "a van driver", and overlaps the delivery round (07:40 to 09:15). Recommendation: a stranger's van, so the delivery round is never broken by a happening.
6. The story's own vehicles (Danny's van, the watchman's small grey van, the hearse): add them to vehicles.json or leave them to their cards. Recommendation: rows beside the Widow's van as story vehicles, taken and seen by the same rules, on the map only when their cards or owners' routines put them there.
7. The patrol car on a call in stage 2 (rule 5): C5-06 stages it in stage 3, N08 needs it in stage 2. Recommendation: bring the call (drive to a point with lamp and siren) into stage 2 for N08; leave the rest of 2.6.6 at stage 3.
8. Two tone calls in rule 8: whether driving off in an ambulance with a patient aboard is holding a person (G17), and whether the fire engine can be taken. Recommendation: the patient is held (G17), so it reads as grave as it is; the fire engine is taken by the same rule, since the follow-up reads every vehicle the map holds.
9. Which lorry the cast's lorry driver drives (CAST.md line 499). Recommendation: the dock gate lorry, whose stops meet the pen at the gate; the fish and cold-store drivers stay crowd.

## For him

1. The patrol car's look, a look call by the art gate (RULINGS 21 Sep and 1 Oct). Three sources: vehicles.json's white with a broad blue band; BLUEPRINT-04 4.5.2's prior-research line and PRIOR-RESEARCH-INDEX.md line 365, "a white stripe"; the asset plan (2-VEHICLES.md line 105), white with a fluorescent amber or red side stripe sometimes edged in blue, read at source there, which puts the POLICE roof box on small hatchback pandas and light bars on saloons. The Hook's patrol car is a saloon (harwick_thorne). Recommendation: the asset plan's stripe with a light bar, as the sourced 1990 livery for a saloon.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026: ten must-fix and five should-fix points, all applied. The patrol car's fallback is the beat on foot unless patrol_panda_two loses its War-only flag; the stage clash over a patrol car on a call is flagged; the ambulance time is his decision, with N07 and CS-29 to correct; the patrol car keeps its data livery until he rules on three disagreeing sources; the owed marks follow the asset plan's list; the cast's lorry and milk-float drivers are roles; the roster covers the build stories only, with the story vehicles a choice; the speed line is sourced to 1.5.4 and 2.6.7; the fire engine and the patient are tone choices; standards were added for the fallbacks, handling, the dock truck and the crew; the strike row, the armed car, G12, G18, source lines and the breakdown overlap were added.

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md line 647.
- BLUEPRINT-04-place.md 4.5.1 (lines 257 to 269, the C5-06 line 261, road manners 269), 4.5.2 (271), 4.6.1 (284), 4.6.2 (292 to 298), 4.2.3 (109 onward: the pen, the hands of smuggling).
- BLUEPRINT-01-hands.md 1.1.5 follow-up (line 60), 1.2.5 (159), 1.2.10 (213 to 222), GV-01 and GV7 (232 to 242), 1.5.1 to 1.5.4 (831 to 870; 1.5.4's line 861), CS-29's list (521), 1.2.5's follow-up (167), CS-12 (771).
- BLUEPRINT-02-town.md 2.6.7 (537 to 548; line 539), 2.6.6 (528), 2.18 (1679 onward), WI-P11.
- BLUEPRINT-12-general-rules.md G18 (line 266).
- DECISIONS.md line 545 (20 Nov, the ambulance).
- story/paper/CAST.md lines 26, 385, 489 and 499; CAST-CHANGES.md line 33 (A4).
- PRIOR-RESEARCH-INDEX.md line 365.
- BLUEPRINT-12-general-rules.md G13 (164 onward); FOUNDATION.md A.1, A.3, B.6.
- questions/MEASURE-FOLLOWUP-2026-12.md line 28 (item 10b's settlement of vehicles.json against 1.2.10).
- canon.md lines 139 to 142 (cars) and 216 (fictional vehicles); RULINGS.md line 11 (25 Nov).
- data/vehicles.json (open_points, makes, models, special_vehicles, load_spaces, taking_a_car, working_vehicles, traffic); data/police.json (patrol_car, shift_roster); data/happenings.json (breakdown rows from line 352, crate rows).
- ONE-SHOT-PROMPT.md S14, S15, S17, S18, S19, S20 (lines 283 to 392); story/STAGE2-MUST-HAPPEN-DRAFT.md S19 and S20 (lines 225 to 262) and section 3; build-plan/NEW-STORIES.md N07, N08 (148 to 191); build-plan/STAGES.csv rows 2.18 and 4.6.2.
- production/research/asset-plan/2-VEHICLES.md sections 2.2 and 2.4 (line 105), "Decisions this raises" (line 354); period-vehicles-and-props/NOTE.md; research/lane/refmech-2026-11-20/MAFIA-DE.md; research/lane/REFERENCE-MECHANICS-2026-11-20.md; research/traffic/TRAFFIC-COST-2026-11-17.md.
- production/research/lane/stage2/ (all five files, for vehicle material: none).

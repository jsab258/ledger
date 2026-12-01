# Consistency read K2 (design queue item 10b, step 2, 1 Dec 2026)

Owned: BLUEPRINT-01, BLUEPRINT-04, BLUEPRINT-05 and every JSON file under data/. Read against canon and RULINGS on wip (read in full first), JAFAR-DECISIONS D6, D17, BLUEPRINT-02, BLUEPRINT-07 (RT-18, RT2-20), BLUEPRINT-12 (G13, G14, G17, G18, G19, G22, the decisions table), FOUNDATION B.1 and B.4, and the story lane's CAST and CAST-CHANGES.

## 1. Summary

- Places checked: every line the day's diff (5dc34a7a to HEAD) added or changed in my files: BLUEPRINT-01 1.1.5, 1.2.5 (two lines), 1.2.6, 1.2.9, 1.2.10, GV-01, 1.3.7 (two lines), the fall line, CS-16, the defence line, CS-27 (M5, M12), the finishing line, 1.4.6, 1.6.8, 1.6.1's fastening pointer; BLUEPRINT-04 4.2.3 (the honest shift); data fares.json, people/carol_ellis.json, vehicles.json. Then a read of BLUEPRINT-01's vehicle, body, evidence and robbery parts, all of BLUEPRINT-04's how-it-works lines, BLUEPRINT-05 sections 5.1 to 5.10, and the data files those rules read (cast.json, people/, vehicles.json, tune.json shed rows, police.json, fares.json, letters-and-print.json, sounds.json, places.json hold-ups, map.json lamps, light-weather.json, rooms.json, routines.json, jobs/debt_iveson.json, schemas.json). Pointers checked live: 7.10's keep-to-the-road line, AX-11's high-contrast line, G12's car line, B.4's headlamp line, G18 rule 8, G13 rule 4 and its follow-up, G14 rules 1, 6 and 7, G17 rule 2, RT2-16, 2.6.8's Ellis lines.
- Contradictions found: 18 (K2-01 to K2-17 and the decisions-table pointer). Settled by my own edits: 16 (89 edit blocks, 53 of them the one-line can_die change in people/). Handed over: 2 whose fix lies wholly in another owner's file (K2-07 in G14 rule 7; the pointer in the decisions table), plus 3 knock-on hand-overs for K2-01 (the story lane's C21, the data build tools that would undo the can_die fix, BLUEPRINT-11's stale data list). For the advisor: none.
- Checked and agreeing (no edit): Ellis's price and terms in carol_ellis.json, police.json, 2.6.8, 4.3.7, CAST and CAST-CHANGES C2; the car strike rows against RT2-16 (hit-and-run 8 hours, hot 3 game days), 2.5.2's wounding 0.7 and 1.2.4's ram; the dying figures (55 and 20 in 100) in 1.3.7; PACE s.62 and "no DNA" in CS-16, 2.6 and FOUNDATION B.1; the honest shift's picker against 4.2.3's fallbacks (Mark Billany) and 2.10.6; vehicles.json's new taking_a_car and respray lines against 1.2.10 and G13 rule 4; Quay Street's lamps in map.json (34 m); light-weather.json's fog_density, which is the render's distance haze and no weather state, so "no fog" (25 Nov) is not touched.
- Validation: every OLD occurs once in the file as it stands (checked by script). All edits applied to a scratch copy: every edited JSON file loads; tools/validate_data.py on the copy fails one check only, check_wave2.py's "Frank's line means can_die false", which enforces the dropped line (hand-over H-4 changes it). Apply K2-E13 together with H-4, or the data check goes red; the three other failures on the copy come from files the copy left out (temper/, the C# gate), not from these edits.

## 2. Contradictions

| id | places (short quotes) | wins, and why | settled by |
|---|---|---|---|
| K2-01 | cast.json cover_rule "Frank's line ... covers every woman, anyone of sixty or over and the priest: can_die false"; 53 people files can_die false (Ellis, Sheila, Ada, the Widow, Agar, Father Walsh and more); maureen_jensen.json, stathers.json, routines.json, rooms.json (boxing club, offertory box), jobs/debt_iveson.json "Frank's line covers a man of 62" / RULINGS 24 Nov "The lead's line on women, over-sixties, the priest dropped"; canon frame "the old man still dies of his chest ... if play has not killed him first"; BLUEPRINT-12 G22 (M3-3) "No card fixes the fate of a person play can reach"; BLUEPRINT-11 already lists it for the builder | RULINGS and canon (rank 1); rules above data | K2-E11 to K2-E14; tools H-4; story lane H-3 |
| K2-02 | BLUEPRINT-01 1.2.9 How it works "after which earlier sightings no longer name that car" / G13 rule 4 and its follow-up "changes beat later matches, never the station's record and never a tie"; 1.2.9's own Standard (item 10b) | G13 rule 4's follow-up (newer, adopted, the rule's one home) | K2-E01 |
| K2-03 | tune.json shed.only_before_witness_tells true and shed.change_coat note "a witness who has not yet told" / GV-02 "for a witness and anyone he told alike, never against a tie to Frank already made" | GV-02 (rules above data) | K2-E18 |
| K2-04 | police.json "new_plates_or_respray_clear_a_noted_plate": "only for witnesses who have not told" / G13 rule 4's follow-up "never clear a plate the police have noted"; vehicles.json (corrected today) | G13 rule 4's follow-up | K2-E19 |
| K2-05 | BLUEPRINT-01 1.2.10 Standard "the time it takes and whether a moving car can be stopped for it are not set (none yet)" / 1.2.10's follow-up (item 10b) sets both | the newer adopted line; a stale "not set" | K2-E02 |
| K2-06 | BLUEPRINT-01 1.1.5 follow-up "about 5 s" to get into a load space / BLUEPRINT-12 G14 rule 7 "Getting in is an act with the seven slots (3 s, first value)", which lists "the back of a van or lorry" | the general rule's figure (one value for one act); 1.1.5 keeps the 20 s to settle under a sheet | K2-E03 |
| K2-07 | BLUEPRINT-01 1.1.5 (4) "A car's boot has no inside catch ... gets out only when it is opened or by G17 rule 2's set time" / G14 rule 7 "Getting out is the opening's act again" with "a car's boot" in its container list | 1.1.5 (G14 rule 7 names 1.1.5 the vehicle case's one home; G17 rule 2 agrees: a man in a boot works himself out in a set time) | hand-over H-1 |
| K2-08 | BLUEPRINT-01 GV-01 "the envelope, a spare coat, a box"; vehicles.json boot item_slots 3 / 1.6.9 "the envelope, a spare coat or a box (ruled ... his decision 6 ... keeps it at one box)"; JAFAR-DECISIONS D6 "The cab boot stays as ruled in 1.6.9 (one box)"; GV7 (today) "its one box and one body place" | his decision 6 (rank 2) | K2-E05, K2-E15 |
| K2-09 | GV7 adopted (today) "every vehicle carries a load space as data (vehicles.json)" and 1.1.5 "listed in vehicles.json with the load spaces GV7 gives" / vehicles.json has only the cab boot | the rule; the data gains the rows (first values as GV7 and 1.1.5 give them) | K2-E17 |
| K2-10 | BLUEPRINT-04 4.6.2 "The sources mention vans and lorries only as things in events" / 1.2.10's follow-up (vans, lorries, the milk float, the ambulance, police cars taken and driven), 1.1.5 (hidden rider), GV7 (load spaces) | the newer adopted lines | K2-E06 |
| K2-11 | vehicles.json open point "The milk float and the bus are chosen scenery"; sounds.json milk float "05:30 to 07:30" and "not covered by the blueprint" / 1.2.10's follow-up (the milk float is taken like any vehicle); vehicles.json working_vehicles round 05:00 to 08:30 | the rule; the vehicle's own data row for its hours | K2-E16, K2-E23 |
| K2-12 | fares.json sources "80p plus 1.10 pounds a mile"; letters-and-print.json Mickey's fare card "80p to start, then £1.10 a mile", its note and the prices note / RULINGS 24 Nov (advisor 372) "about 60p plus 80p a mile"; fares.json's own pay line (corrected today); 2.15.2; 3.4.1 | RULINGS | K2-E21, K2-E22 |
| K2-13 | places.json holdups_why "1.6.15 names 'the six shops'", "left_out ... caff and chip shop ... not targets", "never: Ada, the priest, anyone sixty or over"; till_hour_shape "the chip shop is no hold-up target" / 1.6.15 "anyone, anywhere ... no list of places or people limits it, except ... no children"; RULINGS 25 Nov (advisor 378) and 24 Nov (line dropped) | RULINGS | K2-E24 |
| K2-14 | BLUEPRINT-01 WI-P12 "it cannot be robbed in the release (out of scope, D7)", status decided / 1.6.15 "whether it can be robbed waits on Q21 (C-432)"; BLUEPRINT-12 "Still open from the passes: Q21"; BLUEPRINT.md Q21 (recommended no) | Q21 is open: the line stays as recommended and says it waits on his answer | K2-E04 |
| K2-15 | police.json constable "carries": "truncheon only (2.6.6)" and armed_response "truncheon only" / CS-33 and RULINGS 25 Nov (truncheon, cuffs, whistle, radio, pocketbook) | RULINGS (the truncheon stays his only weapon, as 2.6.6 means) | K2-E20 |
| K2-16 | BLUEPRINT-05 5.8.3 "talk can run while walking or driving ... and the clock stops in talk" / BLUEPRINT-07 RT-18 and RT2-20 "stops only in standing talk ... talk staged while walking or driving runs the clock"; BLUEPRINT-01 1.2.7; tune.json; C-150, C-151 | RT2-20 (settled, newer) | K2-E07 |
| K2-17 | BLUEPRINT-05 5.3.2 "blood on a pavement stays until rain or a bucket washes it, a forced door shows for a day"; 5.5.2 "A forced door shows on the door for a day"; 5.9 "Blood shows on a coat or pavement until washed by water or rain" / FOUNDATION B.1 "blood outdoors a day dry, an hour of rain ... a forced door a day, then until mended"; CS-16's follow-up (today) cites B.1's lives | FOUNDATION B.1 (the shared data, one home) | K2-E08 to K2-E10 |
| (pointer) | BLUEPRINT-12 decisions table row 17 "one skippable shift at the dock gate" points to 7.12, which holds no shift; the shift lives in BLUEPRINT-04 4.2.3's follow-up (F-M07), as G20's pointer line says | the newer line's home | hand-over H-2 |

## 3. Edits

Each block is preceded by its edit id. K2-E13 repeats once for each of the 53 people files (Frank's own file keeps can_die false). K2-E13 and hand-over H-4 go together.

K2-E01
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
after which earlier sightings no longer name that car; new plates
<<<NEW>>>
after which later sightings by colour or sign no longer match that car (never a tie already made); new plates
<<<END>>>

K2-E02
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
the time it takes and whether a moving car can be stopped for it are not set (none yet)
<<<NEW>>>
the time it takes (about 3 s from an open door, a locked door's window about 2 s more) and how a moving vehicle is stopped first are set by this part's follow-up line (item 10b, any vehicle)
<<<END>>>

K2-E03
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
about 5 s, 20 s to settle under a sheet
<<<NEW>>>
3 s as G14 rule 7 says, 20 s to settle under a sheet
<<<END>>>

K2-E04
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
it cannot be robbed in the release (out of scope, D7: a bank job would need the map to grow).
<<<NEW>>>
it cannot be robbed in the release (out of scope, D7: a bank job would need the map to grow), as Q21 recommends, pending his answer (C-432; 1.6.15 says the same).
<<<END>>>

K2-E05
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
The cab's boot holds what is not on him: the envelope, a spare coat, a box.
<<<NEW>>>
The cab's boot holds what is not on him: the envelope, a spare coat or a box (1.6.9; his decision 6: one box).
<<<END>>>

K2-E06
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
The sources mention vans and lorries only as things in events (goods off a van or lorry are a lift; a van broken down across the lane; a crate off a lorry at the dock gate; lorry-delivered fish), a police car
<<<NEW>>>
Vans and lorries appear in events (goods off a van or lorry are a lift; a van broken down across the lane; a crate off a lorry at the dock gate; lorry-delivered fish), and every working vehicle (a van, a lorry, the milk float, the ambulance, a police car) can be taken and driven by BLUEPRINT-01 1.2.10's follow-up line, carries a load space by GV7 (GV-01) and can carry a hidden rider by 1.1.5's follow-up line, on its round in vehicles.json (working_vehicles); a police car
<<<END>>>

K2-E07
<<<EDIT production/lane/blueprint/BLUEPRINT-05-looks-sound.md>>>
<<<OLD>>>
No talk scene runs 60 s without a choice or control, and the clock stops in talk.
<<<NEW>>>
No talk scene runs 60 s without a choice or control; the clock stops only in standing talk with the talk screen up, and talk staged while walking or driving runs it (BLUEPRINT-07 RT-18, RT2-20).
<<<END>>>

K2-E08
<<<EDIT production/lane/blueprint/BLUEPRINT-05-looks-sound.md>>>
<<<OLD>>>
blood on a pavement stays until rain or a bucket washes it, a forced door shows for a day,
<<<NEW>>>
blood on a pavement lasts a day dry or an hour of rain unless a bucket washes it first, a forced door shows fresh for a day and then until mended (FOUNDATION B.1's trace lives),
<<<END>>>

K2-E09
<<<EDIT production/lane/blueprint/BLUEPRINT-05-looks-sound.md>>>
<<<OLD>>>
A forced door shows on the door for a day.
<<<NEW>>>
A forced door shows fresh for a day, then until mended (FOUNDATION B.1).
<<<END>>>

K2-E10
<<<EDIT production/lane/blueprint/BLUEPRINT-05-looks-sound.md>>>
<<<OLD>>>
Blood shows on a coat or pavement until washed by water or rain;
<<<NEW>>>
Blood shows on a coat until washed with water, and on a pavement for FOUNDATION B.1's life (a day dry, an hour of rain) or until washed;
<<<END>>>

K2-E11
<<<EDIT production/lane/blueprint/data/cast.json>>>
<<<OLD>>>
"cover_rule": "Frank's line (RT-09, RT2-05) covers every woman, anyone of sixty or over and the priest: can_die false for them; everyone else can be killed or hospitalised and names a fallback_role.",
<<<NEW>>>
"cover_rule": "none: Frank's line on women, anyone of sixty or over and the priest is dropped (RULINGS 24 Nov), so everyone but Frank can be killed or hospitalised (can_die true); who does a dead person's job is seats.json's (BLUEPRINT-02 2.14.2), and no card fixes the fate of a person play can reach (BLUEPRINT-12 G22, M3-3).",
<<<END>>>

K2-E12
<<<EDIT production/lane/blueprint/data/cast.json>>>
<<<OLD>>>
"After the fresh review: can_die follows Frank's line (RT-09, RT2-05): false for every woman, anyone of sixty or over and the priest, true for everyone else, each with a fallback_role. Agar and Iveson (62, approved sheets) are therefore covered: RT2-05's 'rival head' and Iveson fallbacks cannot fire by Frank's hand; the keeper should note it in the blueprint."
<<<NEW>>>
"After the fresh review can_die followed Frank's line; that line is dropped by his ruling of 24 Nov, so can_die is true for everyone but Frank (consistency read K2, 1 Dec 2026), and RT2-05's rival-head and Iveson fallbacks can fire by Frank's hand like any other."
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/ada_vane.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/aidan_keogh.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/albert_suggitt.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/alison_sedman.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/beryl_wood.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/brenda_laverack.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/brendan_walsh.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/carol_ellis.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/christine_pickering.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/cyril_pashby.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/dawn_pybus.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/dennis_iveson.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/doreen_harland.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/dorothy_kirkup.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/edith_stockill.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/edna_coulson.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/eileen_crabtree.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/ernest_shillito.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/geoffrey_agar.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/george_cammidge.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/gerald_thwaite.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/grace_rinaldi.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/hal_metcalfe.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/harold_stead.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/irene_lowther.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/janet_lumb.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/joe_cairns.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/joyce_ellerby.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/julie_kettlewell.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/june_suddaby.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/karen_grummitt.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/kathleen_moran.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/lily_tang.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/maggie_firth.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/mandy_calvert.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/margaret_lofthouse.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/maureen_jensen.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/nora_cronin.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/pat_stainton.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/pauline_kitching.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/peart.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/rita_welburn.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/sandra_newbould.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/sheila_dunn.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/sid_bulmer.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/stanley_hirst.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/susan_coverdale.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/sylvia_rennison.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/tadeusz_wrona.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/tracey_scarth.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/victor_tasker.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/wilf_hardcastle.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E13
<<<EDIT production/lane/blueprint/data/people/winifred_duggleby.json>>>
<<<OLD>>>
"can_die": false,
<<<NEW>>>
"can_die": true,
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/people/maureen_jensen.json>>>
<<<OLD>>>
RT2-05 (Frank's line keeps her from his hands)
<<<NEW>>>
RT2-05 (Frank's line dropped by his ruling of 24 Nov: she can be hurt or killed like anyone)
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/people/stathers.json>>>
<<<OLD>>>
takes her ladder at the same rung if she is gone (by Frank's line she is never his to hurt) (RT2-05).
<<<NEW>>>
takes her ladder at the same rung if she is gone (RT2-05; she can be hurt or killed like anyone, Frank's line being dropped by his ruling of 24 Nov).
<<<END>>>

K2-E15
<<<EDIT production/lane/blueprint/data/vehicles.json>>>
<<<OLD>>>
"item_slots": 3,
  "item_slots_chosen": true,
<<<NEW>>>
"item_slots": 1,
  "item_slots_chosen": false,
  "item_slots_src": "1.6.9: the envelope, a spare coat or a box; his decision 6 keeps the cab boot at one box (one two-hand thing)",
<<<END>>>

K2-E15
<<<EDIT production/lane/blueprint/data/vehicles.json>>>
<<<OLD>>>
"Boot slots: GV-01 names three things (envelope, spare coat, box) but no count; three item slots and one body slot are chosen.",
<<<NEW>>>
"Boot slots: 1.6.9 rules the envelope, a spare coat or a box and his decision 6 keeps it at one box, so one item slot and one body slot (consistency read K2, 1 Dec 2026).",
<<<END>>>

K2-E16
<<<EDIT production/lane/blueprint/data/vehicles.json>>>
<<<OLD>>>
"The milk float and the bus are chosen scenery; 4.6.2 names neither (RULINGS 23 Sep makes buses scenery; a milk float is a 1990 sight).",
<<<NEW>>>
"The milk float is a chosen working vehicle (a 1990 sight) and is taken like any vehicle (1.2.10, item 10b); the bus is chosen scenery (RULINGS 23 Sep makes buses scenery).",
<<<END>>>

K2-E17
<<<EDIT production/lane/blueprint/data/vehicles.json>>>
<<<OLD>>>
 "taking_a_car": {
<<<NEW>>>
 "load_spaces": {
  "src": "GV-01 GV7 adopted (item 10b, 1 Dec 2026); 1.1.5 riding hidden; first values",
  "cab_boot": "the boot object above: one box or the envelope or a spare coat, and one body place",
  "car_back_seat": {"two_hand_things": 2, "seen_through_window": true},
  "van_back": {"two_hand_things": 20, "hiding_place_size": "body", "finders": "its driver and whoever loads or unloads it by routine"},
  "lorry_load": {"holds": "what its run carries, in cases", "hiding_place_size": "body", "under_sheet_settle_real_s": 20, "finders": "its driver and whoever loads or unloads it by routine"},
  "car_boot_inside_catch": false,
  "loaded_vehicle_sits_lower_is_a_mark": false
 },
 "taking_a_car": {
<<<END>>>

K2-E18
<<<EDIT production/lane/blueprint/data/tune.json>>>
<<<OLD>>>
"key": "shed.only_before_witness_tells",
   "value": true,
   "unit": "flag",
   "group": "shed",
   "src": "1.4.4",
<<<NEW>>>
"key": "shed.only_before_witness_tells",
   "value": false,
   "unit": "flag",
   "group": "shed",
   "src": "1.4.4; GV-02 and G13 rule 4: a shed beats later matches by its slot, for a witness and anyone he told alike, never a tie already made",
<<<END>>>

K2-E18
<<<EDIT production/lane/blueprint/data/tune.json>>>
<<<OLD>>>
"note": "Shed action; a witness who has not yet told: clears the coat link, never the car and never what gossip carried. Gossip already carried is never undone."
<<<NEW>>>
"note": "Shed action; beats later matches by the coat, for a witness and anyone he told alike (GV-02); never the car, and never a tie to Frank already made, told or not."
<<<END>>>

K2-E19
<<<EDIT production/lane/blueprint/data/police.json>>>
<<<OLD>>>
"new_plates_or_respray_clear_a_noted_plate": "only for witnesses who have not told (GV-02; vehicles.json)"
<<<NEW>>>
"new_plates_or_respray_clear_a_noted_plate": "never: the station keeps every noted plate for good; a change beats only later matches by its slot (G13 rule 4 and its follow-up, item 10b; GV-02; vehicles.json)"
<<<END>>>

K2-E20
<<<EDIT production/lane/blueprint/data/police.json>>>
<<<OLD>>>
"carries": "truncheon only (2.6.6)",
<<<NEW>>>
"carries": "a wooden truncheon, his only weapon (2.6.6); handcuffs, a whistle, his personal radio, his pocketbook and his warrant card (CS-33; RULINGS 25 Nov, advisor 376)",
<<<END>>>

K2-E20
<<<EDIT production/lane/blueprint/data/police.json>>>
<<<OLD>>>
"beat_constables_carry": "truncheon only",
<<<NEW>>>
"beat_constables_carry": "a truncheon as the only weapon (the rest of the kit: CS-33)",
<<<END>>>

K2-E21
<<<EDIT production/lane/blueprint/data/fares.json>>>
<<<OLD>>>
"economy: a fare is 80p plus 1.10 pounds a mile, a quarter more at night and on Sunday"
<<<NEW>>>
"economy: a fare is 60p plus 80p a mile, a quarter more at night and on Sunday (his ruling of 24 Nov, advisor 372; economy pass 4b)"
<<<END>>>

K2-E22
<<<EDIT production/lane/blueprint/data/letters-and-print.json>>>
<<<OLD>>>
"80p to start, then \u00a31.10 a mile",
<<<NEW>>>
"60p to start, then 80p a mile",
<<<END>>>

K2-E22
<<<EDIT production/lane/blueprint/data/letters-and-print.json>>>
<<<OLD>>>
"note": "the firm's fare: 80p then \u00a31.10 a mile, a quarter more nights and Sundays (PRICES-WAGES-1990 section 2); the waiting charge is chosen",
<<<NEW>>>
"note": "the firm's fare at the start: 60p then 80p a mile (his ruling of 24 Nov, advisor 372; Frank may change the board, BLUEPRINT-02 2.15.2), a quarter more nights and Sundays; the waiting charge is chosen",
<<<END>>>

K2-E22
<<<EDIT production/lane/blueprint/data/letters-and-print.json>>>
<<<OLD>>>
fares 80p plus \u00a31.10 a mile
<<<NEW>>>
fares 60p plus 80p a mile
<<<END>>>

K2-E23
<<<EDIT production/lane/blueprint/data/sounds.json>>>
<<<OLD>>>
"owner": "the milk float (05:30 to 07:30)",
   "note": "not covered by the blueprint yet (catalogue 23 Nov, rank 10): listed so the one-shot may build it; none if not",
<<<NEW>>>
"owner": "the milk float on its round (05:00 to 08:30, vehicles.json working_vehicles)",
   "note": "the milk float is a working vehicle with a round (vehicles.json) and can be taken (BLUEPRINT-01 1.2.10, item 10b); the sound follows the float wherever it is",
<<<END>>>

K2-E23
<<<EDIT production/lane/blueprint/data/sounds.json>>>
<<<OLD>>>
"Milk float, paper round and the curtain answer (catalogue 23 Nov, rank 10) are not in the blueprint; two are listed so the one-shot may build them; they may be cut.",
<<<NEW>>>
"Paper round and the curtain answer (catalogue 23 Nov, rank 10) are not in the blueprint and may be cut; the milk float is a working vehicle (vehicles.json; BLUEPRINT-01 1.2.10).",
<<<END>>>

K2-E24
<<<EDIT production/lane/blueprint/data/places.json>>>
<<<OLD>>>
"six_shops": "1.6.15 names 'the six shops of Quay Street': Laverack's, Hook Stores, Peart's, the ironmonger's, the Copper Kettle and the Washeteria (Rita's pawn is listed separately as 'the pawn')",
<<<NEW>>>
"six_shops": "the tills listed here are data for any hold-up; robbery is a general action, anyone, anywhere, from the start (1.6.15; his ruling of 25 Nov, advisor 378), so this list limits nothing",
<<<END>>>

K2-E24
<<<EDIT production/lane/blueprint/data/places.json>>>
<<<OLD>>>
"left_out": "Rinaldi's caff and Dobson's chip shop are not in 1.6.15's list (the caff and the chip shop are on the Quay and the parade, not among the six Quay Street shops), so they are not targets; they stay protection-round shops and fronts (2.17)",
  "never": "Ada, the priest, anyone sixty or over, children (none anywhere)"
<<<NEW>>>
"left_out": "none: Rinaldi's caff, Dobson's chip shop and every other till can be held up like any (1.6.15); their till rows are owed to the data step",
  "never": "children (none anywhere, canon); Frank's line on Ada, the priest and anyone sixty or over is dropped (RULINGS 24 Nov)"
<<<END>>>

K2-E24
<<<EDIT production/lane/blueprint/data/places.json>>>
<<<OLD>>>
is given for the economy even though the chip shop is no hold-up target.",
<<<NEW>>>
is given for the economy and for a hold-up there (1.6.15).",
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/routines.json>>>
<<<OLD>>>
RT2-05 (Frank's line keeps her from his hands)
<<<NEW>>>
RT2-05 (Frank's line dropped by his ruling of 24 Nov: she can be hurt or killed like anyone)
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/jobs/debt_iveson.json>>>
<<<OLD>>>
front up the yard hand, Neil Screeton (words with Dennis himself: Frank's line covers a man of 62)
<<<NEW>>>
front up the yard hand, Neil Screeton, or Dennis himself (62; Frank's line is dropped by his ruling of 24 Nov, so a threat reaches him like anyone)
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/rooms.json>>>
<<<OLD>>>
"rules": "no stakes of any kind; Tom's line against hitting women, the over sixties and the priest holds",
<<<NEW>>>
"rules": "no stakes of any kind; the lead's line on women, the over sixties and the priest is dropped (RULINGS 24 Nov), so the club's own rules and the fight rules (1.3) hold",
<<<END>>>

K2-E14
<<<EDIT production/lane/blueprint/data/rooms.json>>>
<<<OLD>>>
stealing from it is a crime Tom never needs (Tom's line)
<<<NEW>>>
stealing from it is a theft like any (2.5.2), read by the chapel's people as the town reads any deed; religion is never a mechanic (canon)
<<<END>>>

## 4. Hand-overs (files I do not own)

H-1 (K2-07; BLUEPRINT-12 G14 rule 7, the vehicle case's one home is 1.1.5):
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Getting out is the opening's act again, and an opening is a sound at its kind's reach
<<<NEW>>>
Getting out is the opening's act again (a car's boot has no inside catch: BLUEPRINT-01 1.1.5's follow-up (4), G17 rule 2's set time), and an opening is a sound at its kind's reach
<<<END>>>

H-2 (the decisions table's pointer for his decision 17; the shift's home is 4.2.3's follow-up, as G20's pointer says):
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
| 17 | An honest day's casual work | one skippable shift at the dock gate | 7.12 | G20 |
<<<NEW>>>
| 17 | An honest day's casual work | one skippable shift at the dock gate | 4.2.3 (F-M07), 7.12 | G20 |
<<<END>>>

H-3 (K2-01; the story lane's own change list leans on the dropped cover rule; canon's frame has the old man die of his chest only "if play has not killed him first", and RULINGS 24 Nov dropped the line, so the lane's C21 contradicts canon and RULINGS; the story lane owns the file):
<<<EDIT production/lane/story/paper/CAST-CHANGES.md>>>
<<<OLD>>>
- C21. At 61 the data's own cover rule (age 60 or over) sets his can_die to false. His fb stays (build_people.py already keeps it for him). His burial (A7) is scripted, not a kill.
<<<NEW>>>
- C21. Withdrawn 1 Dec 2026 (consistency read K2): the data's cover rule went with the lead's line (RULINGS 24 Nov), and canon has him die of his chest only if play has not killed him first, so his can_die stays true. His fb stays (build_people.py already keeps it for him). His burial (A7) is scripted, not a kill.
<<<END>>>

H-4 (K2-01; the data build tools under data/tools/ are code, not JSON: without these the people files are regenerated with can_die false and check_wave2 fails the corrected files):
<<<EDIT production/lane/blueprint/data/tools/wave2/build_people.py>>>
<<<OLD>>>
    _covered = _p['s'] == 'f' or _p['a'] >= 60 or _p['id'] == 'brendan_walsh'
<<<NEW>>>
    _covered = False  # Frank's line dropped by his ruling of 24 Nov (RULINGS); everyone but Frank can die (consistency read K2, 1 Dec 2026)
<<<END>>>
<<<EDIT production/lane/blueprint/data/tools/wave2/check_wave2.py>>>
<<<OLD>>>
    cover = [pid for pid, p in people.items() if (p['sex'] == 'f' or p['age'] >= 60 or pid == 'brendan_walsh') and p['can_die']]
    out.append((not cover, "people/: Frank's line (women, sixty and over, the priest) means can_die false" + (': ' + ', '.join(cover[:8]) if cover else '')))
<<<NEW>>>
    cover = [pid for pid, p in people.items() if pid != 'frank_nowak' and not p['can_die']]
    out.append((not cover, "people/: everyone but Frank can die (Frank's line dropped, RULINGS 24 Nov)" + (': ' + ', '.join(cover[:8]) if cover else '')))
<<<END>>>
Also, by the same rule: build_cast.py's cover_rule string (line 21) and open-points string (line 49) to the NEW text of K2-E11 and K2-E12; cast_src.py line 106's Widow src and jobs_src.py line 198's Iveson key to the NEW text of K2-E14; build_people.py's comment above the changed line. With _covered false, covered people keep their fight kind and fallback (the generator's pop of 'fight' and 'fb' no longer runs); seats.json (BLUEPRINT-02 2.14.2) replaces fallback_role in any case.

H-5 (BLUEPRINT-11's open data list, now settled; its owner may mark them):
<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- Data (builder to fix, not edited here): can_die false in 54 files in data/people/,
<<<NEW>>>
- Data (settled 1 Dec 2026 by consistency read K2, edits K2-E11 to K2-E14): can_die false in 54 files in data/people/,
<<<END>>>
<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- Data (builder to fix): data/people/carol_ellis.json has role 'cannot be bought' and can_die false,
<<<NEW>>>
- Data (settled 1 Dec 2026: role and temper note by item 10b A-M02, can_die by consistency read K2): data/people/carol_ellis.json had role 'cannot be bought' and can_die false,
<<<END>>>

## 5. For the advisor

None. Q21 (a bank robbery at release) stays his open question as before; K2-E04 only makes WI-P12 say it waits on him, as 1.6.15 already did.

## 6. Changelog lines

- 2026-12-01 measure follow-up (item 10b, consistency read K2): can_die made true for everyone but Frank across cast.json and 53 people files, and the dropped lead's line struck from the Widow's, Stathers', the boxing club's, the offertory box's and the Iveson job's data, to his ruling of 24 Nov and canon's frame (K2-01; tools and the lane's C21 handed over).
- 2026-12-01 measure follow-up (item 10b, consistency read K2): plates and paint in one account: 1.2.9's how-it-works, tune.json's shed rows and police.json's noted plate made to agree with G13 rule 4's follow-up (later matches only, never a tie, never the station's record) (K2-02 to K2-04).
- 2026-12-01 measure follow-up (item 10b, consistency read K2): vehicles: 1.2.10's standard no longer says the pull and the moving vehicle are unset; 1.1.5's getting-in time is G14 rule 7's 3 s; the cab boot is one box or the envelope or a coat (GV-01, vehicles.json, his decision 6); vehicles.json gains the load spaces GV7 and 1.1.5 name; 4.6.2 points to the vehicle rules; the milk float is a working vehicle in vehicles.json and sounds.json (K2-05, K2-06, K2-08 to K2-11).
- 2026-12-01 measure follow-up (item 10b, consistency read K2): the fare card, the prices note and fares.json's sources carry his tariff of 24 Nov (60p plus 80p a mile) (K2-12).
- 2026-12-01 measure follow-up (item 10b, consistency read K2): places.json's hold-up notes no longer limit targets (1.6.15, his ruling of 25 Nov); WI-P12's bank line waits on Q21 like 1.6.15; police.json's constable carries CS-33's kit, the truncheon his only weapon (K2-13 to K2-15).
- 2026-12-01 measure follow-up (item 10b, consistency read K2): BLUEPRINT-05: the clock in staged talk follows RT2-20; blood and forced doors last as FOUNDATION B.1's trace lives (K2-16, K2-17).

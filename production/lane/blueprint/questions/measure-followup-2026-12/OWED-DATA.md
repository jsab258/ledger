# Owed to the data step: measure follow-up, design queue item 10b (1 Dec 2026)

Every row the seven menders (A to G) and the hand-over settler (H) send to the data step, by file, one line each, naming the mend that needs it. Values are first values unless the line says otherwise. The rules are written; these rows are what the builder reads.

## police.json
- The Hook's shift roster: by night the beat constable, the patrol car and the station officer; by day the day beat, the car and the desk; Ellis and her DC weekdays 08:30 to 18:30 (A-M05 (1)).
- The doors each beat tries, Mickey's among them (A-M06 (5)).
- The producer's days for a driving licence not on the driver at a stop (first value five game days) (H-E15).
- The third-call count for one box within four game weeks (H-E16).

## people files (data/people/)
- trevor_garton.json and DC Wardell's file: the written limit per deed kind that G16 promises a bought constable (N-GTA33; A H-3).
- Portside Cars' owner and drivers as named people (N-SCH07; B triage).
- The rival's mother as a kin row (N-ROM51; B-M07).
- Who lives behind the drawn curtains: the resident rows for the house in N-EXP09 (C triage).
- A blood group per person (C-M09; C hand-over 6).
- Whoever has a routine into Frank's flat, if anyone (N-ROL40; with the story lane, see OWED-STORY-AND-BRAND).

## data/tools/wave2/cast_src.py
- carol_ellis r= string made the same as carol_ellis.json's corrected role: "Detective Sergeant, CID; can be bought once, about £800 in cash in hand where nobody sees, then £100 a week; a missed week ends it" (A-M02; H-E39, CAST-CHANGES C2).

## ties.json and build_ties.py
- Courting rows between two others written at build where a card or the people pass names a pair keeping company (B-M08 (1); H-E02).

## the firm's data (police.json or the firm's rows, as the data step places them)
- Licence renewal dates; a plate per firm car; a council licence per driver; the operator's licence (A-M09; A H-3).
- The council's adoption of the 1976 Act's private hire part as a district fact (first value yes for Meridian) (C-M11).

## vehicles.json
- Each vehicle's load space (GV7): the cab's boot one box and one body place; a van's back; a lorry's load under its sheet; with each as a hiding place of size body and its listed finders (C-M13; D-M01; D H1).
- Working-vehicle stopping places per round (D-M01 (3)).
- Working parts per kind: tyres, brakes, lamps, ignition (C-M15).
- A cash or wages van as a vehicle with its route (with timetables.json) (N-GTA36; B-M06).
- A mobility scooter as a vehicle row (N-STR45; E triage).

## timetables.json
- The cash or wages van's route and days (B-M06).
- The Thursday market stalls' stock, a second-hand set among it (N-LOC37; F).

## kinds table (FOUNDATION B.1 kind rows)
- Fasteners and how fast each fastens (a bolt or chain 2 s, a chair or wedge 5 s, planks and nails, a padlocked chain, a rope) (C-M03, G14 rule 6).
- Tool acts on targets: what each kind enables on each class of target (C-M07, 1.6.8).
- Body-size containers (wardrobe, cupboard, chest, boot, van back, rear footwell) (C-M04, G14 rule 7).
- Creaking openings and their reach (old wardrobes, cupboards, van doors 3 m; a car door 6 m) (C-M04; H-E03).
- Who climbs a set climbing place (young and middle-aged men, constables) (C-M12, G14 rule 8).
- A still camera and its film; prints as records (C-M07; E H3).
- Wearables' dress rows: the role each claims, standing band, a bright shirt among the wardrobe rows (D-M02; N-ROL06).
- Swallowed poisons' course by dose (C-M09's body table line; M10).
- Garden flowers as an owned kind (N-ROM02; C triage).
- Each light kind's flashing flag (G-M01, reduce flashing).
- Each scene's violence tag for warnings (N-ACC52; G-M01).
- A priced repair row for the named mechanic (N-BUS12; E triage).

## map.json
- Set climbing places (foot point, top point, kind, height) and roof ways, slate never walked (C-M12; his ruling of 24 Nov).
- Shelter nodes with a cap each, rows beyond the two listed (D-M08).
- Floodlights as fixed lamp rows with hours and an owner (D-M05; N-STE43).
- Car cut-throughs, lanes and yards that break a tail's sight (D-M06).

## rooms.json
- Gas taps (cooker rings, gas fires) and pilot lights per room (C-M06, G18 rule 8).
- The office toilet with its bolt (N-BRE23; C triage).
- The Old Basin Cold Stores' chambers as lockable rooms with their door, key holder and the cold flag (C mends).

## tune.json
- fire.ignition gains gas lit (C-M06).
- Cooling days by deed kind (words alone 2 game days, 3 as a public scene) (E-M01).

## places.json
- Each place's standing band for dress and queues (D-M02 (6)).
- The second-hand dealer's sets (F-M03 (3)).
- Peart's sells stamps (N-LOC05; F).

## letters-and-print.json
- The local page's at-most-four stories (E-M11).
- The county court summons, hearing notice and judgment as papers in hand (B3-A3-01; E triage).
- Each poster's dated states (torn, rained on, pasted over) (B-41; D triage).

## places of record (G21's answer rows)
- The vehicle keeper record's answer row: whether it answers a member of the public, on what stated cause, in how many days (B3-A3-06; F); 1990 release terms unverified.

## fares.json and the firm's accounts
- Account candidates: businesses with regular trips (F-M09).
- Portside Cars' base set at edge_north and its two car sets, on its own channel (F-M03).

## obligations (starting rows, FOUNDATION B.8)
- Ron's pledge of Mickey's watch as a starting row, from CAST (B1-C-07; E triage).

## routines.json
- RT-16's agent's Monday call: at the counter or the flat's door, a man (N-ROL08; F).

## crowd.json
- K3-05's crowded dated day: crowd counts for that day (C triage).

## label-table.json
- L06's widened row: a collection Frank's side must make and does not, for that debtor alone, once a row until the next call (H-E07).

# Owed data rows: what was done (job I, 2 Dec 2026)

One line per row of OWED-DATA.md (measure follow-up, item 10b), in its order. Stage 1 runs from the ferry on Monday 15 October to Wednesday night, 17 October (timetables.json calendar). Each row's stage is read from STAGES.csv through the rule or blueprint part that uses it. Where a stage 1 row's file was not in the zip, it says so: those rows still need writing before stage 1.

## police.json
- The Hook's shift roster (A-M05 (1)): written (police.json, `shift_roster`, with an open point). Wardell's routine still says 09:00 to 18:00 against CID's 08:30 to 18:30 and must be moved in routines.json; the constables on the other turns come from the cast (story lane).
- The doors each beat tries, Mickey's among them (A-M06 (5)): written (police.json, `beat_constable.doors_tried`). The builder has to pick out the shop and office doors from places.json and map.json.
- The producer's days for a driving licence (H-E15): left for stage 2 (traffic stops are 2.6.7, S19).
- The third-call count for one box in four game weeks (H-E16): left for stage 2 (police after a deed and the anonymous call are 2.6.10, S11).

## people files
- The written limit per deed kind for a bought constable, Garton and Wardell (N-GTA33; G16): left for stage 3 (buying an officer is 2.6.8, S27; G16 only touches the beat constable in stage 1).
- Portside Cars' owner and drivers as named people (N-SCH07): for the story lane (new named people; the use is stage 2, 2.15.3, S20).
- The rival's mother as a kin row (N-ROM51; B-M07): for the story lane (a new named person; the use is courting, G06, stage 2).
- The residents behind the drawn curtains of N-EXP09's house (C triage): for the story lane (new residents, and the house is not identified in the zip; the use is break-ins, S12, stage 2).
- A blood group per person (C-M09): left for stage 2 (blood as evidence and mending, S13 and S17; nothing in the first week reads it).
- Whoever has a routine into Frank's flat (N-ROL40): for the story lane (a named person and a story fact, as the row says).

## data/tools/wave2/cast_src.py
- carol_ellis r= string made the same as her corrected role (A-M02): stage 1, not written (cast_src.py is not in the zip). carol_ellis.json already has the corrected role. The script must match it before people are regenerated, or the old role comes back.

## ties.json and build_ties.py
- Courting rows between two others where a card names a pair (B-M08 (1)): left for stage 2 (courting is G06, S22; the pairs come from cards at build).

## the firm's data
- Licence renewal dates, a plate per firm car, a council licence per driver, the operator's licence (A-M09): left for stage 3 (the fleet's licences are read by RT2-18, Agar's licence hearing, S27; the committee sits 15 Nov). The story lane should know that whether Frank holds a private hire licence is not settled anywhere in the zip.
- The council's adoption of the 1976 Act's private hire part, yes for Meridian (C-M11): left for stage 3 (with A-M09, for RT2-18).

## vehicles.json
- Each vehicle's load space as a hiding place of size body with its finders (GV7; C-M13; D-M01): left for stage 2 (STAGES.csv puts GV7 in stage 2; vehicles.json `load_spaces` already holds the van and lorry part).
- Working-vehicle stopping places per round (D-M01 (3)): left for stage 2 (they serve riding hidden and goods off a van, 1.1.5 and 4.6.2, S18 and S14).
- Working parts per kind: tyres, brakes, lamps, ignition (C-M15): left for stage 2 (taking and tampering with cars, 1.2.10, S19).
- A cash or wages van with its route (N-GTA36; B-M06): left for stage 3 (hold-ups in full, 1.6.15, S30; the wages run is on Fridays, after stage 1).
- A mobility scooter as a vehicle row (N-STR45): left for stage 2 (taking vehicles, 1.2.10, S19; who rides one is a story-lane fact).

## timetables.json
- The cash or wages van's route and days (B-M06): left for stage 3 (with the van).
- The Thursday market stalls' stock, a second-hand set among it (N-LOC37): left for stage 2 (the first market is Thursday 18 Oct, after stage 1; the calendar is 2.1.6, stage 2).

## kinds table (FOUNDATION B.1)
- Fasteners and how fast each fastens (C-M03; G14 rule 6): written (FOUNDATION.md B.1, kinds rows).
- Tool acts on targets (C-M07; 1.6.8): written (FOUNDATION.md B.1, kinds rows).
- Body-size containers (C-M04; G14 rule 7): left for stage 2 (hiding a man or a body, 1.1.5, S18; the boot and van back are GV7).
- Creaking openings and their reach (C-M04; H-E03): left for stage 2 (with C-M04; until then openings have no creak, as B.4 allows).
- Who climbs a set climbing place (C-M12; G14 rule 8): written (FOUNDATION.md B.1, kinds rows).
- A still camera and its film; prints as records (C-M07; E H3): left for stage 2 (photographs as hooks, G05, from S10).
- Wearables' dress rows: the role each claims, standing band, a bright shirt (D-M02; N-ROL06): written (FOUNDATION.md B.1, kinds rows).
- Swallowed poisons' course by dose (C-M09; M10): left for stage 2 (harm beyond the first fight, S17; nothing in the first week uses it).
- Garden flowers as an owned kind (N-ROM02): left for stage 2 (courting, G06, S22).
- Each light kind's flashing flag (G-M01): written (FOUNDATION.md B.1, kinds rows).
- Each scene's violence tag for warnings (N-ACC52; G-M01): written as the tag scale (FOUNDATION.md B.1, kinds rows). Each scene's own tag is for the story lane, because scenes/<id>.json is theirs and not in the zip.
- A priced repair row for the named mechanic (N-BUS12): left for stage 2 (repairs, plates and paint, 1.2.9, S20).

## map.json
- Set climbing places and roof ways, slate never walked (C-M12): stage 1, not written (map.json is not in the zip; G14, S05).
- Shelter nodes with a cap each (D-M08): stage 1, not written (map.json is not in the zip; rain changes who is out from S01, crowd at S09).
- Floodlights as fixed lamp rows with hours and an owner (D-M05; N-STE43): stage 1, not written (map.json is not in the zip; FOUNDATION B.4 names S01 and S09).
- Car cut-throughs, lanes and yards that break a tail's sight (D-M06): left for stage 2 (tails, S15).

## rooms.json
- Gas taps and pilot lights per room (C-M06; G18 rule 8): left for stage 2 (fire, G18).
- The office toilet with its bolt (N-BRE23): stage 1, not written (rooms.json is not in the zip; doors and locks are G14, from S01).
- The Old Basin Cold Stores' chambers as lockable cold rooms (C mends): left for stage 2 (holding a man overnight, G17, N10; cold as a killing, D07).

## tune.json
- fire.ignition gains gas lit (C-M06): left for stage 2 (fire, G18).
- Cooling days by deed kind (E-M01): left for stage 2 (cooling by kind, 2.4.2, S23).

## places.json
- Each place's standing band for dress and queues (D-M02 (6)): stage 1, not written (places.json is not in the zip; G11, S04 and S05). The wearables' bands in B.1 are read against these.
- The second-hand dealer's sets (F-M03 (3)): left for stage 2 (the other firm's radio and the fence, 2.15.3 and 2.7.6, S20 and S14).
- Peart's sells stamps (N-LOC05): left for stage 2 (letters off the map, G21).

## letters-and-print.json
- The local page's at-most-four stories (E-M11): left for stage 2 (STAGES.csv puts letters-and-print.json in stage 2).
- The county court summons, hearing notice and judgment as papers (B3-A3-01): left for stage 2 (court, decision 15, S11).
- Each poster's dated states (B-41): left for stage 2 (the file is stage 2).

## places of record
- The vehicle keeper record's answer row (B3-A3-06): left for stage 2 (G21). The 1990 release terms are still unverified.

## fares.json and the firm's accounts
- Account candidates: businesses with regular trips (F-M09): left for stage 3 (ranks and accounts, 2.15.2, S26).
- Portside Cars' base set at edge_north and its two car sets on their own channel (F-M03): left for stage 2 (other firms on the ranks, 2.15.3, S20).

## obligations (FOUNDATION B.8)
- Ron's pledge of Mickey's watch as a starting row (B1-C-07): stage 1, not written (starting rows are B.8's stage 1). The facts (the pawnbroker, the sum, the date, the ticket) are in CAST, which is not in the zip. It needs CAST or the story lane.

## routines.json
- RT-16's agent's Monday call (N-ROL08): left for stage 2 (missed rent, RT-16, S23; the first Friday rent is 19 Oct, so the first Monday call is 22 Oct).

## crowd.json
- K3-05's crowded dated day (C triage): not decided. The zip has neither K3-05 nor its date. If the day falls 15 to 17 Oct it is stage 1, otherwise stage 2 or 3. crowd.json is not in the zip either.

## label-table.json
- L06's widened row, a collection Frank's side must make and does not (H-E07): stage 1, not written (label-table.json is not in the zip; uncalled collections are B.8's stage 1 rule, the debt book at S03).

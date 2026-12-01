# Mends, area D (sight, marks, descriptions and the crowd), design queue item 10b, 1 Dec 2026

## 1. Summary

- Rows: 38 in ROWS-D.csv, plus the two named items (N-STE45, N-STE52; rows filed in ROWS-C.csv, closed here as the brief named).
- Outcomes: mended 30 (plus the 2 named items: 32); answered 4; re-owned 2 (data 1, loops 1); routed 2 (loops); out 0.
- Mends: 9 (D-M01 to D-M08, and D-M09 the pointers under G12, G23 and GV-02). Eight rule lines, each naming its law, Rules: line and stage; no number on screen.
- Named items settled: N-STE45 and N-STE52, riding hidden in another's vehicle, closed at the rule by D-M01 (BLUEPRINT-01 1.1.5, pointer under G12; area C asked for one pointer under G14).
- Hand-overs: 4 (C twice, A, F/E). For the advisor: none.

## 2. Named items

### N-STE45 and N-STE52: riding hidden in another's vehicle

What the parts say: G14 rule 1 lists hiding places in the map data with a size class and finders by routine, never every surface; GV7 gives every vehicle a load space as data (a van many cases, the cab's boot one box); GV-01 makes opening a boot a seen act and lets a stop with cause search it; G17 rule 2 lets a held man in a boot work himself out in a set time (first value 10 game minutes); FOUNDATION B.4 makes a car interior a node of the sight and sound map; 1.2.8 lets only his own driver carry Frank, the one allowed skip (free fast travel out, his ruling of 24 Nov); decision 19 and his ruling of 30 Nov allow no new places, so a closed factory off the map is never reached. No part let a man get into another's vehicle, ride where its driver goes, be found or get out.

Settlement: one rule, D-M01, in the stealth part (1.1.5), because the vehicle's space is a hiding place (G14's kind, size class body) and what the rider sees, hears and is heard by is the one map (G12). It states: the load space as a listed hiding place; getting in only while it is open; the rider as a node on the map with the space's sight and sound factors and the engine as a noise source; the ride follows the driver's routine stop by stop, plays at drive time and is never skipped, and never leaves the map (the last stop before the soft edge ends it); getting out only when stopped and only where the space opens from inside (a boot by G17 rule 2's time); who finds him (the driver's routine, a hearer, a search with cause) and what the driver knows (only what the map gave him); a guarded way passed unsearched; the deed it is (trespass by 2.2.6, a game rule chosen for play). Depth follows play: no new state or minigame. No contradiction between sources; area C owns G14 and is asked only for a one-line pointer (Hand-over H1).

Mend: D-M01.

## 3. Mends

### D-M01 Riding hidden in another's vehicle

- Rows: N-STE45, N-STE52 (named).
- Law 2, with law 1. Rules: G14, G12, G17, G21; R11. Stage 2 (S18; vehicles.json load spaces with GV7).
- Sources: GV-01, GV7, G14 rule 1, G17 rule 2, FOUNDATION B.4, 1.2.8, decision 19 (read 1 Dec 2026). How a 1990 car boot opened from inside, and whether riding hidden in a lawfully driven vehicle was an offence in 1990, are not read: the rule rests on neither (marked unverified and "a game rule chosen for play").

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
- Status: pending. Coverage row: 1.1.5. Conflicts settled: C-270, C-355.
<<<NEW>>>
- Status: pending. Coverage row: 1.1.5. Conflicts settled: C-270, C-355.
- Follow-up (item 10b, 1 Dec 2026), riding hidden in another's vehicle (N-STE45, N-STE52): a vehicle's load space is a hiding place of size class body under G14 rule 1, listed in vehicles.json with the load spaces GV7 gives (a van's back, a lorry's load under its sheet, a car's boot), its listed finders the vehicle's driver and whoever loads or unloads it by routine. (1) Getting in is an act with the seven slots, possible only while the space is open or unlocked (a van's back doors at a stop, a lorry being loaded, a boot left open): about 5 s, 20 s to settle under a sheet or among crates (first values); anyone in sight catches it by the map, the driver included. (2) Inside, Frank is in a node of the sight and sound map (FOUNDATION B.4's car interior, at the space's own factors: shut doors or a sheet as a wall, a gap as a gap): he sees out only through a gap or a window, hears by the map, and his own acts are heard through the space at those factors; a running engine is a noise source raising the floor round the vehicle (B.4's noise from things; first value 65 dB), so a still rider is not heard while it runs and is heard at a stop like any sound. (3) The vehicle goes where its driver's routine or errand takes it, stop by stop (routines.json; vehicles.json's working-vehicle stopping places); the ride plays at its drive time and is never skipped (free fast travel is out; 1.2.8's skip is for his own driver). Nothing hidden leaves the map: the vehicle's last stop before the soft edge (G21) ends any hidden ride, and there its driver checks his load (first value) and finds a rider still in it. (4) Getting out is possible only while the vehicle stands still and the space opens from inside (a van's back, a lorry's sheet): an act with its slots at that place, seen by whoever is there (the driver unloading, a yard's people, the special at a barrier). A car's boot has no inside catch (a simple fact; the 1990 practice unverified), so a man in a boot gets out only when it is opened or by G17 rule 2's set time (first value 10 game minutes, heard). Never while moving (CS-28): the key does nothing and nothing on screen refuses. (5) Who finds him: the driver when his routine opens the space (each stop of a delivery round, the destination for a lorry), anyone who hears him (2.2.4), a search of the vehicle with cause (GV-01's stop; Customs on suspicion on the dock road, 4.2.3; the barrier's special only where a lead or the Board's rule gives cause). The driver knows only what the map gave him (law 1): a rider unseen getting in and unheard is unknown to him. A rider found is a stranger in a private place, the vehicle being its owner's (2.2.6): the driver warns, then shouts or rings by temper as an owner who finds a stranger (1.6.1), and holds his face by the ladder. (6) An unsearched vehicle carries its rider past a gate or barrier unseen; inside, he stands in a private or forbidden place by its label (2.2.6) and every rule there applies as if he had walked in. Only places on the map are reached (decision 19; his ruling of 30 Nov). (7) Riding hidden is trespass in the owner's vehicle by 2.2.6 (seriousness 0.1 on 2.5.2's scale, first value), a game rule chosen for play, the 1990 law not read; anyone (a crewman, a rival's man, G10) may ride hidden by the same rule. Law 2, with law 1. Rules: G14, G12, G17, G21; R11. Stage 2 (S18; vehicles.json load spaces with GV7).
<<<END>>>

### D-M02 Dress as a claim, step by step

- Rows: N-ROL04, N-STE03, N-STE04, N-STE05, W-Q196, B-46, T-CC14, N-BRE15, N-STR08, N-STR40, N-STR43, N-STE26, N-ROL06, N-ROL45.
- Law 1. Rules: G11, G03, G12, G13, G07; R03. Stage 1 (the dress row and face value, S05's coat), stage 2 (role dress at a guarded way and the counter, S12, S18), stage 3 (occasions, with the story's funeral).
- Sources: G11, 1.1.7, 1.6.10, 2.2.5, 2.2.6, 2.4.1 (held facts and the asker as held), CS-33, LH-06, 4.2.3 (the barrier's special and the Board's byelaws as already read at source there), decision 19 (read 1 Dec 2026). That Mickey's drivers wore no firm jacket is a design fact, not a 1990 claim.

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Test: S: Frank rings Rita as Ron: if she has talked with Ron on three days she catches the lie and holds it against Frank's voice only if she knows his; if not, she holds that Ron rang, and Ron's denial is weighed by G03.
<<<NEW>>>
Test: S: Frank rings Rita as Ron: if she has talked with Ron on three days she catches the lie and holds it against Frank's voice only if she knows his; if not, she holds that Ron rang, and Ron's denial is weighed by G03.
- Follow-up (item 10b, 1 Dec 2026), dress as a claim, step by step (the whole dress class: a uniform or working dress at a guarded way, dress against place, weather and occasion, being served, a role's post, a copied coat). (1) Every wearable is a thing (B.1) whose kind row in data carries its reading: the role it claims, if any (docker, workman, postman, milkman, dustman, constable, Board special; none for ordinary clothes), the places and hours where that role belongs (from places.json and routines), its standing (the band 1.6.10's outfits stand for) and any occasion mark (a black armband or tie). A role's dress is got only as a thing: bought where a seller on the map stocks it (a donkey jacket, overalls, a workman's coat: data), or taken from where the kinds table puts one (a wearer down, CS-33; a laundry bag, a line, a locker or a peg in a place on the map), each a deed seen like any act, the seller remembering as he does a mask (1.4.4); it keeps its owner and traces to him (G13). Mickey's drivers wear their own clothes and the firm has no jacket (a simple fact): a claim to be the firm's driver rests on the car and the booking (G11 (3)), never on dress. (2) A watcher reads dress when the map gives him the coat slot (2.2.2's mark rung). A stranger to the wearer who does not know the role's people at that place takes the role at face value where the place and hour fit it: the wearer is a man who belongs (1.1.7: no second look), and a private place the role belongs in gives him no warning (2.2.6); out of the role's places or hours the dress is wrong for the place (rule 4). (3) Those who should know check the face: anyone who holds the role's people at that place by face (knowing them, RT2-03, or as usually found there, 2.4.1's held facts (4)): a yard's own workmen or watchman, a household that knows its own postman or milkman, officers for a constable (CS-33's distances), the special at the dock barrier for the men who pass daily. Within face distance (2.2.3, B.4) such a man holds a face he does not know in that dress as a stranger in it: an odd fact told (2.4.1), 2.2.6's warnings start (a forbidden place skips the first), and he asks for the paper the place needs where it needs one (the Board's pass at the barrier, 4.2.3). A watcher who knows Frank names him whatever he wears (CS-12). At the pen's hours, when men pass the barrier in a group of three or more, the special reads dress only and checks no face in the role's dress (first value; 2.2.3's crowd glance), so a donkey jacket passes the dock gate among dockers and not alone. (4) Dress wrong for its place, hour, weather or door is a give-away (2.2.5's clothes wrong for the door, made general): a role's dress away from its places or hours, a good suit at the pen, gloves kept on indoors (a room node) where none of that room's people wear them, a scarf up and a hat down by day; each makes a watcher catch one rung more and is an odd fact told. Gloves out of doors in the seven weeks of October to December are no give-away by day, and at night stay LH-06's mark. (5) An occasion with a dress norm (a funeral, Remembrance Sunday at the chapel: the happening's row says dark dress) reads dress against it: a mourner who catches bright or working dress there holds a slight by the wearer (seriousness 0.1 on 2.5.2's scale, first value; G07's slight, against the dead man's kin and household only) and tells it by 2.4.1. A mourning mark (a black armband or tie) is read only by a watcher who holds the death it stands for: he holds "wore black for X", told like any fact, which G07 reads once as a kindness to X's kin and household; to anyone else it is nothing. Frank's wardrobe holds what 1.6.10 lists; any further dress is a data row. (6) At a counter or a queue the server takes the next in order of arrival, except that anyone he holds a friend, kin or household row with (B.2) goes before strangers, and a stranger whose standing dress is above the place's band (places.json) goes before strangers in lower dress (first value); nothing else orders a queue. (7) A role's post (a stall, a counter, a kiosk, the tea stall at the gate) is read as dress is: a man at it is taken by strangers as its keeper while the keeper is away; its regulars and its keeper hold a stranger there as an odd fact, and using the keeper's things is a deed against him (G13). (8) Dress gives none of the powers a role's papers or office give: drivers stop for anyone in the lane and go round when he steps back (AI drivers always brake, canon), so a waved hand directs no traffic beyond that (depth follows play); a tunic got any way is read by CS-33's distances and its grave reading. (9) A coat a man is known for (held as his mark by those who have seen him in it on three days, the shape of 2.4.1's held facts (4)) points at him at mark rung as a lost cap does, until a second mark fails to match (the marks line below, rule 3; G03); a copy is made only through a maker who remembers making it and for whom (G13's forgery line; a maker in the Hook is data owed, else one off the map by letter, G21). (10) Dress and a spoken role claim are one claim: dress gives it face value with strangers as above; a spoken claim against the dress ("from the council" in overalls) is weighed by G03 with the dress as one more thing the hearer holds (RT-14's role claim; 2.4.1's asker as held). Places not on the map are never reached (decision 19). Law 1. Rules: G11, G03, G12, G13, G07; R03. Stage 1 (the dress row and face value, S05's coat), stage 2 (role dress at a guarded way and the counter, S12, S18), stage 3 (occasions, with the story's funeral). Sources: G11, 1.1.7, 2.2.5, 2.2.6, 2.4.1, CS-33, 4.2.3 (read 1 Dec 2026).
<<<END>>>

### D-M03 Marks of the body, the face's look, and a mark that fails

- Rows: B-03, N-GTA17, B-13, N-DET06, N-ROL34.
- Law 1. Rules: G11, G12, G15; R03. Stage 1 (facing and the body marks at S05), stage 2 (matching and the look at a stop, the album and the parade, S11).
- Sources: G11 (1)'s voice line, GV-02, 2.6.3's identification line, RT2-16, 1.1.5, RT-11 (read 1 Dec 2026). The 1986 Code D text stays unread, as 2.6.3 says; this line adds nothing that rests on it.

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Sources: G11, 1.1.7, 2.2.5, 2.2.6, 2.4.1, CS-33, 4.2.3 (read 1 Dec 2026).
<<<NEW>>>
Sources: G11, 1.1.7, 2.2.5, 2.2.6, 2.4.1, CS-33, 4.2.3 (read 1 Dec 2026).
- Follow-up (item 10b, 1 Dec 2026), marks of the body, the face's look and a mark that fails (seen from behind, walk and height, a mask against those who know him, hair and facial hair changed, a stop cleared). (1) Facing: the face slot is caught only while the target's front is within 60 degrees of the line to the watcher (first value); from behind or the side beyond it the watcher catches coat, height, build, hair from behind and, while the target moves, his walk, never the face (1.1.5's back-turned line made exact). (2) Height, build and walk are marks held in words on fixed bands (short, middling, tall; slight, middling, heavy; a walk ordinary or a limp or injury gait from RT-11), caught at mark distance in the light like the coat, the walk only while he moves. A watcher names a man by build and walk alone only if he knows him well (kin, household, crew, workmate: G11 (1)'s list for a voice) and has seen him walk on three game days, at "thinks so" (2.3.2), sure only with a second mark agreeing; so a mask or scarf (CS-12) fools strangers and is seen through by those who know him by voice (G11 (1)) or by build and walk at that rung. (3) Matching: a description is matched two marks at a time (RT2-16), and a match also needs that no mark the holder holds at "thinks so" or surer clearly fails: a held mark that does not fit (a face he holds or one described in words, height, build, facial hair or none) clears the man for that deed with that holder, who lets him go (an officer, once 2.6.2's search finds nothing, takes his name and gives a word, a deed both hold); a mark held only at "guesses" neither matches nor clears. (4) The face's look: hair cut, facial hair and glasses are part of the face slot. A barber's cut changes it for a week (GV-02); facial hair shaved changes it until it grows back (first value two game weeks); facial hair grown shows once grown (first value two game weeks without shaving) and lasts while kept. While a changed look stands, a later face match (in the street, at a stop, in the album or at a parade, 2.6.3) by a holder who holds only the old look fails unless his confidence in the face is 0.8 or more (a face caught close in good light; first value), and a description in words naming the old facial hair fails by rule 3; a tie to Frank already made, told or not, is never undone (GV-02). A changed look is remarked on only by those who know him, as a held fact told like any. Law 1. Rules: G11, G12, G15; R03. Stage 1 (facing and the body marks at S05), stage 2 (matching and the look at a stop, the album and the parade, S11).
<<<END>>>

### D-M04 What is caught wrong, and borrowed details

- Rows: B-05, B4-A6-02.
- Law 1, with law 5. Rules: G12, G03, G11; R03. Stage 1 (colour under lamps), stage 2 (versions told and signed, S10, S11).
- Sources: FOUNDATION B.4 (errors deterministic from light and distance) and B.5 (the version field, wrong or borrowed details included); 2.5.2's justice rows (M2-02); Lamptech, "Low Pressure Sodium Lamps: spectral characteristics", https://www.lamptech.co.uk/Documents/SO%20Spectral.htm (read in full 1 Dec 2026): low-pressure sodium light is "almost totally made up from deep yellow wavelengths at 589.0 and 589.6nm" and "no colour rendering is possible". The wrong-colour table is a design choice, first values.

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G14.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G14.
- Follow-up (item 10b, 1 Dec 2026), what is caught wrong (G12's errors in poor conditions, deterministic from light and distance, never a roll, FOUNDATION B.4): (1) Colour. Low-pressure sodium light renders no colour (Lamptech's spectral page, read 1 Dec 2026), so a colour (a coat's, a car's) is held true only when caught by daylight, in a bright spell, in headlamps or in the white light of a lit shop front or room; under the street's lamps, or at light 0.45 or less, it is held as dark or light only; in drizzle or rain beyond half the mark distance it is held as the wrong colour a fixed table in data gives for the true colour and the light (first values: grey held as blue, green as grey, red as brown), at "thinks so". (2) A plate or lettering is held whole only within half the mark distance in that light and weather; beyond it the first two characters (first value); in rain none beyond a third of it. (3) Height and build are held one band off (taller, heavier) when caught at night beyond half the mark distance (first value). (4) A wrong detail sits in the version (B.5) as the watcher's own, at his confidence, and is told and signed as he holds it; R03 counts it once. Law 1, with law 5. Rules: G12, G11; R03. Stage 1 (colour under lamps), stage 2 (statements, S10, S11).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G12.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G12.
- Follow-up (item 10b, 1 Dec 2026), borrowed details (G12's borrowed details after talk; FOUNDATION B.5's version field): when a holder is told a detail of a deed he holds, for a slot he caught at "thinks so" or surer the told detail never replaces his own: a different one is a claim weighed by G03, and where he is sure, a lie caught against the teller; for a slot he missed or holds only at "guesses", a detail told by someone he has no cause to doubt (regard or a tie row of 0.3 or more, and the teller not the man he holds the deed's actor) joins his version as borrowed, its origins the teller (R03 counts it once), at the told strength and never above it, and he repeats and signs it as part of his account. Nothing changes what he holds but this; anything he says to the police beyond what he holds is a false statement, a deed by 2.5.2's justice rows (M2-02), made only by the ask rule. So Frank telling a witness the car was blue is a lie caught if she saw it green by day, and borrowed only if she saw it under the lamps and does not hold Frank as the actor. Law 1. Rules: G12, G03; R03. Stage 2 (S10, S11).
<<<END>>>

### D-M05 Lights that move and lights that go out

- Rows: N-LOC53, N-STE43 (and D-M06's unlit tail reads it).
- Law 2, with law 1. Rules: G12, G13; R16. Stage 1 (building supply and floodlights in the light field, S01, S09), stage 2 (headlamps, S19).
- Sources: FOUNDATION B.4 layer 2; G13 rule 2; light-weather.json days and lamp_rule; his rulings of 25 to 30 Nov (no town-wide events but canon's) (read 1 Dec 2026). That no 1990 British dock used a sweeping searchlight is not claimed: the rule simply builds none (depth follows play).

<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
with the dome light on he is lit for anyone outside and sees out poorly (2.2.3's symmetry).
<<<NEW>>>
with the dome light on he is lit for anyone outside and sees out poorly (2.2.3's symmetry).

Follow-up (item 10b, 1 Dec 2026), lights that move and lights that go out. (1) Headlamps are a car's state, on or off, set by its driver's act; every AI driver has them on from lamps-on to lamps-off (light-weather.json days). On, they light the road ahead as a moving source; off, the car is lit only by the field it passes through, a shape at most in the gaps between pools. A moving car without lamps after dark is a give-away and an odd fact to anyone who catches it at mark rung. (2) Light goes out only by an act or a dated happening (law 2; no chance): a lamp broken or failing by G13 rule 2; a building's supply switched off at its own meter or fuse, an act inside it (about 5 s, first value) that darkens that building's rooms and windows only; a room's switch. A cut over a terrace or a district is only a dated happening with its effects stated (R16), content for the loops, and none is designed (no town-wide events but canon's), so Frank darkens a terrace only house by house from inside or lamp by lamp. (3) Fixed floodlights over a yard or a quay are lamp rows in map.json with hours and an owner, like any lamp. No light sweeps (a simple fact): the only moving lights are headlamps and a carried torch (1.6.12), so a dash across a lit yard is timed against a watcher's routine glance and facing (CS-12), never a beam. Law 2, with law 1. Rules: G12, G13; R16. Stage 1 (building supply and floodlights, S01, S09), stage 2 (headlamps, S19).
<<<END>>>

### D-M06 Watchers in moving cars, and tails by car

- Rows: N-DET45, N-GTA47, N-GTA06.
- Law 1. Rules: G12, G10, G15; 1.1.6, 1.2.6. Stage 2 (S15 tails by car, S19).
- Sources: 1.1.6, 1.2.6, 1.5.4 (a chase ends when sight breaks), FOUNDATION B.4 (the look and the car interior), LH-02 (read 1 Dec 2026).

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Stage 1 light, stage 2 full (STAGES.csv G12, GV1). Sources: FOUNDATION B.4 (read 30 Nov 2026).
<<<NEW>>>
Stage 1 light, stage 2 full (STAGES.csv G12, GV1). Sources: FOUNDATION B.4 (read 30 Nov 2026).
- Follow-up (item 10b, 1 Dec 2026), watchers in moving cars and tails by car (spotting and losing a car that follows, an unlit tail, what a passing patrol sees). (1) A watcher in a moving car is a watcher like any: his look runs on B.4's timer and bands through the car's glass both ways (B.4's car interior), and what he catches he holds; whether he acts is his own rule (an officer reads 2.6.2's grounds; 2.6.7 owns the stop). Blood, a weapon or a held man in a passing car at night is caught only where that car is in a lamp pool or lit inside, within mark distance. (2) A tail by car is 1.1.6's ladder with the car as the follower's mark: the target looks behind at each junction and stop; a car held behind him at two junctions of one leg, at mark rung (its colour by 2.2.3's follow-up, a roof sign, a dent), is a doubt, shown first (he changes route or speed); at three, or a car he knows (held as someone's, or as police by one who has seen officers in it, so an unmarked car is police only to those), he is made and acts by temper (stops, speaks, drives to people, tries to lose it). At night beyond the pools a follower with lamps on is held as headlamps only, no mark; one without lamps is a shape at most, and a give-away the moment it crosses a pool (FOUNDATION B.4's follow-up). (3) Losing a tail: a follower keeps the target only while he can see it; when sight breaks for more than 10 real seconds (first value) he takes the way his holdings make likeliest (the target's usual places, 2.4.1's held facts (4)), else the main road, and has lost him if that is wrong; a turn into a lane, a yard or a car cut-through (map.json) breaks sight in the Hook's back streets. Who follows whom by car is each follower's own rule (the police watch, G15; a rival's man, G10; Frank, 1.2.6); this line is only how a tail is seen and lost. Law 1. Rules: G12, G10, G15; 1.1.6, 1.2.6. Stage 2 (S15, S19).
<<<END>>>

### D-M07 A knock at the door

- Rows: N-BRE37.
- Law 1, with law 3. Rules: G12, G11, G03; R17. Stage 2 (S12 break-ins three ways, S22 calling on people).
- Sources: WI-P09, 1.4.3 (a shout's reach), 1.1.7, 2.4.1 held facts (4), 2.5.3's law threshold (read 1 Dec 2026).

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G02, G14.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G02, G14.
- Follow-up (item 10b, 1 Dec 2026), a knock at the door (who answers a caller at any hour): a knock is a sound event at the door (first value: a shout's loudness less 10 dB, a soft knock less 25 dB) heard in the house through its openings (FOUNDATION B.4); sleepers wake to a firm knock by this part's loudness rule and not to a soft one. Whoever answers speaks through the shut door first and holds the caller by voice only (G11 (1)); by day he opens to a voice he knows, to a role claim or dress he believes (G03; G11's dress line), or at nerve 0.4 or more (first value); from 23:00 to 06:00 he opens only to a voice he knows, otherwise calls through the door and puts a light on, then by temper tells him to go, rings someone, or rings the police at law over 0.55 (2.5.3's threshold), and holds a knock at that hour as an odd fact. A man seen watching the house all day is one standing about without a reason (1.1.7), an odd fact to the household who see him, and usually found only after three days (2.4.1's held facts (4)). Law 1, with law 3. Rules: G12, G11, G03; R17. Stage 2 (S12, S22).
<<<END>>>

### D-M08 Every crowd walker goes somewhere; shelter and the season

- Rows: B-19, B-20, WG-LT11.
- Law 3, with law 5. Rules: G23, G12; R07, R17. Stage 1 (S09 an evening; the weather log).
- Sources: 2.1.2, 2.1.4, 2.1.5, RT2-10, FOUNDATION B.6; light-weather.json days (lamps on 18:09 dry overcast on 15 Oct, 15:49 on 2 Dec) and clock_change (28 Oct); map.json shelter nodes (two listed: shelter, landing_shelter) (read 1 Dec 2026).

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G23.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G23.
- Follow-up (item 10b, 1 Dec 2026), every crowd walker goes somewhere (G23): a level 3 walker is made out of sight (2.1.5's spawn rule) with a trip from his place-and-hour seed (FOUNDATION B.6): from where he enters (a door, the bus stop, the ferry landing, the map's edge) to an end open at that hour and fitting his trade by crowd.json's trades map (a shop, a home door, the caff, the dock gate, the bus stop); he walks the path graph to it, goes in or waits there, and is removed only out of sight. Followed, he keeps to his trip; if Frank's following makes a doubt by 1.1.6's ladder he has caught a slot and is promoted by RT2-10, then acts as any target (speeds up, goes in, says so). Law 3, with law 5. Rules: G23; R07. Stage 1 (S09 an evening).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G19, G23.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G19, G23.
- Follow-up (item 10b, 1 Dec 2026), shelter and the season (G23). (1) When rain or drizzle starts, each person in the open whose next routine row or trip end is more than 30 m off (first value) goes to the nearest shelter within 30 m that he may use (a shop open to him, the caff, the launderette, the bus shelter, a canopied doorway: map.json shelter nodes, each with a cap; rows beyond the two listed are data owed) and stays until the weather steps down to drizzle or dry, then takes up his walk; people whose rows keep them outdoors at work (the rank, the tea stall, the pen, the beat) stay at them; the halved bands are the people who stayed in. A bright spell brings them out as its line says; umbrellas and coats held up are look only. (2) The season is the calendar and the light: lamps come on from about 18:09 on 15 October to about 15:49 on 2 December, and the clocks go back on 28 October (light-weather.json days, clock_change), so dark cover comes earlier each week while routines keep clock time (shop and work hours by law and trade, FIT-G10); nothing else changes with the season but 2.1.6's dated days and the weather's weights by period. Law 3, with law 5. Rules: G23, G12; R17. Stage 1 (S09; the weather log).
<<<END>>>

### D-M09 Pointers (one home per fact)

- Rows: none of their own; pointers for D-M01, D-M03, D-M04, D-M05, D-M07, D-M08.
- Law 1 (G12, GV-02), law 3 (G23). Rules: G12, G23, G11. Stage: none (no build work).

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Stage 1 light, stage 2 full (STAGES.csv G12, GV1). Sources: FOUNDATION B.4 (read 30 Nov 2026).
<<<NEW>>>
Stage 1 light, stage 2 full (STAGES.csv G12, GV1). Sources: FOUNDATION B.4 (read 30 Nov 2026).
- Follow-up (item 10b, 1 Dec 2026): see BLUEPRINT-01 1.1.5 (riding hidden in another's vehicle), BLUEPRINT-02 2.2.3 and 2.3.2 (what is caught wrong; borrowed details), WI-P09 (a knock at the door) and FOUNDATION B.4 (lights that move and lights that go out).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Stage 1 (bands, the blocked way), stage 2 (the own move). Sources: BLUEPRINT-02 2.1.1 and 2.1.3 system pass lines and what they cite; questions/angles/RULES-R01-R23.md R17 (read 30 Nov 2026).
<<<NEW>>>
Stage 1 (bands, the blocked way), stage 2 (the own move). Sources: BLUEPRINT-02 2.1.1 and 2.1.3 system pass lines and what they cite; questions/angles/RULES-R01-R23.md R17 (read 30 Nov 2026).
- Follow-up (item 10b, 1 Dec 2026): see BLUEPRINT-02 2.1.2 (every crowd walker goes somewhere) and 2.1.4 (shelter and the season).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Frank's guess shows on the People page in words ("seen with: Ron, often; DS Ellis, once, the caff, Tuesday"). Law 1. Rules: G11. Stage 2 (the companion slot, as the review of 30 Nov placed it).
<<<NEW>>>
Frank's guess shows on the People page in words ("seen with: Ron, often; DS Ellis, once, the caff, Tuesday"). Law 1. Rules: G11. Stage 2 (the companion slot, as the review of 30 Nov placed it).
- Follow-up (item 10b, 1 Dec 2026): the face's look (a cut, facial hair shaved or grown) and a mark that fails to match are G11's marks line (BLUEPRINT-12), which this part's face line reads.
<<<END>>>

## 4. Triage table

```csv
id,set,outcome,owner_settled,mend_id,cite,line
N-STE45,named (rulenow+both; ROWS-C),mended,rule now,D-M01,1.1.5;G14 rule 1;GV7;G21,"Frank climbs into the lorry's load while it is loaded (an act seen by whoever is there), rides at drive time to the driver's stops, passes an unsearched gate unseen and gets out when it stands still; a factory off the map is never reached, the last stop before the soft edge ends the ride."
N-STE52,named (rulenow+both; ROWS-C),mended,rule now,D-M01,1.1.5;G14 rule 1;B.4;2.2.6,"Hidden in the parked van's back he goes where the driver's round goes, unheard while the engine runs; he gets out unseen at a stop only if nobody is in sight, and is found if the driver opens the back there first."
N-ROL04,rulenow+both,mended,rule now,D-M02,G11 dress (2) (3);4.2.3,"The special at the barrier knows the daily men's faces: alone in a donkey jacket Frank is a stranger in it and is asked for his pass; among three or more at the pen's hours the special reads dress only and he passes."
N-DET06,rulenow+both,mended,rule now,D-M03,G11 marks (4);2.6.3;GV-02,"A cut changes the look for a week and a shaved moustache for two game weeks: at the parade a witness holding only the old look picks him only at face confidence 0.8 or more; a tie already made still names him."
N-DET45,rulenow+both,mended,rule now,D-M06,G12 tails by car (2) (3);1.2.6,"The car behind at two junctions is a doubt, at three he is made; an unmarked car reads as police only to one who has seen officers in it; breaking sight over 10 real seconds in a lane or yard loses it. When police follow is A's (hand-over H3)."
N-STR08,rulenow+both,mended,rule now,D-M02,G11 dress (1) (2) (3);G21,"The uniform is a thing got from a place on the map and traced to its owner; a household that knows its own postman holds a stranger in his coat as odd; one that does not takes him as the post, and the letter is held from an unknown source unless signed."
N-STE03,rulenow+both,mended,rule now,D-M02,G11 dress (1) (2) (3);decision 19,"The coat is got as a thing and read at dawn as a milkman's by strangers; anyone who knows the milkman's face holds a stranger in it; no closed estate exists, so only a place on the map is reached."
N-STE04,rulenow+both,mended,rule now,D-M02,G11 dress (1) (3);decision 19,"No depot exists (decision 19); at any yard on the map the yard's own men know each other's faces and hold a stranger in overalls as odd and warn him."
N-STE05,rulenow+both,mended,rule now,D-M02,G11 dress (3);2.2.6,"A warehouse watchman who knows the yard's workmen sees a face he does not know in working dress, holds him odd, warns him and asks his business; a watchman new to the post takes him at face value."
N-BRE15,rulenow+both,mended,rule now,D-M02,G11 dress (1) (8);CS-33,"A tunic from a laundry bag is a thing traced to its owner and read by CS-33's distances like any tunic; drivers stop for a man in the lane and go round, so directing traffic does nothing more."
W-Q196,rulenow+both,mended,rule now,D-M02,G11 dress (2) (3) (4),"Dress gets past strangers where place and hour fit the role; those who know the role's people check the face and ask for the paper; in a forbidden place the warnings skip the first."
B-03,rulenow+both,mended,rule now,D-M03,G11 marks (1) (2),"Beyond 60 degrees off his front the witness catches coat, height, build and walk, never the face."
B-05,rulenow+both,mended,rule now,D-M04,2.2.3 follow-up (1),"In rain beyond half the mark distance a grey car is held as the table's wrong colour (blue) at thinks so; under sodium lamps colour is only dark or light."
B-19,rulenow+both,mended,rule now,D-M08,2.1.2 follow-up,"A crowd walker has a seeded trip to an open place fitting his trade, goes in and is removed out of sight; followed, he keeps to it, and is promoted if he notices."
B-20,rulenow+both,mended,rule now,D-M08,2.1.4 follow-up (1),"When rain starts people more than 30 m from their next stop go to the nearest shelter they may use and come out when it steps down."
B-46,rulenow+both,mended,rule now,D-M02,G11 dress (2) (6),"At a counter a stranger in standing dress above the place's band is served before strangers in lower dress; on the estate strangers take a donkey jacket as belonging, no second look."
T-CC14,rulenow+both,mended,rule now,D-M02,G11 dress (1);G11 (3);2.2.6,"The firm has no jacket (a simple fact); a claim to be a driver collecting rests on the car and the booking; in a back room without them he is a stranger warned by 2.2.6."
N-GTA06,rulenow+both,mended,rule now,D-M06,G12 tails by car (1),"The patrol beside him sees the bleeding passenger only in a lamp pool or a lit car within mark distance, and then holds it; acting on it is 2.6.7's stop (hand-over H3)."
N-GTA47,rulenow+both,mended,rule now,D-M06;D-M05,G12 tails by car (2);B.4 follow-up (1),"Lamps off, his car is a shape in the gaps and a give-away in each pool; two junctions behind is a doubt, three he is made, and the rival's driver changes route first."
N-LOC53,rulenow+dispute,mended,rule now (A stands),D-M05,B.4 follow-up (2);R16,"A terrace-wide cut is only a dated happening (content, none designed); Frank can darken a house from inside at its meter or break lamps one by one, and the dark then covers him by B.4."
N-STR40,rulenow+dispute,mended,rule now (A stands),D-M02,G11 dress (9);G13 forgery line,"A coat the rival is known for points at him at mark rung until a second mark fails; a copy comes only through a maker who remembers it and for whom."
N-STR43,rulenow+dispute,mended,rule now (A stands),D-M02,G11 dress (7);1.1.7,"While the keeper is away strangers take Frank at the stall as its keeper; its regulars and keeper hold a stranger there as odd, and using his things is a deed against him."
N-GTA17,rulenow,mended,rule now,D-M03,G11 marks (2);G11 (1);CS-12,"The mask hides the face; a stranger cannot name him, but one who knows him well names him by build and walk at thinks so, or by voice if he knows it."
N-BRE37,rulenow,mended,rule now,D-M07,WI-P09 follow-up;1.1.7;2.4.1 (4),"A day in the doorway is a man standing about, an odd fact, not yet usually found; the midnight knock wakes the house, who speak through the door and open only to a voice they know."
B4-A6-02,rulenow,mended,rule now,D-M04,2.3.2 follow-up,"If she saw green by day, blue is a lie caught; if she saw it under the lamps (dark only) and does not hold Frank as the actor, blue is borrowed and she signs it."
N-SPE18,rulenow,answered,rule now,,2.2.4 heard step;1.6.13,"The shout gives every hearer a look errand, so heads turn to it and the onlookers gather rather than flee; the one man left has fewer than three near and feels the lift by 1.6.13's fixed limits."
T-CC16,rulenow,answered,rule now,,CS-35 (combat/COMBAT-SYSTEM.md line on searching a crowd);1.1.7;1.1.5,"At the stop he belongs and draws no second look; a searcher looks at faces about one a second within 10 m, crowd glances take 0.7 s, and he is found only by one who knows his face and looks at him."
T-CC20,rulenow,answered,rule now,,CS-35 (a remembered noise);1.4.8,"A noise draws the guard and he remembers it; a second within a minute makes him alert, not uneasy, and he searches the likely places."
B5-A6-07,rulenow,answered,rule now,,FOUNDATION B.4;G12,"One map for every watcher: the debtor sees the constable by his own facing, light and distance. How a constable in sight changes paying is 2.8.2's (hand-over H4)."
B-13,+dispute,mended,rule now (B stands),D-M03,G11 marks (3);RT2-16,"Two marks stop him; the face the officer holds as described fails to fit, which clears him for that deed: name taken, a word given, a deed both hold."
N-ROL06,+dispute,mended,rule now (B stands; the shirt is data),D-M02,G11 dress (5);1.6.10,"A mourner who catches bright dress at the funeral holds a slight by him against the dead man's kin and household and tells it; a bright shirt is a wardrobe data row, none now."
N-STE26,+dispute,mended,rule now (B stands),D-M02,G11 dress (4);LH-06,"Gloves out of doors by day in October to December are nothing; kept on in the warm caff where nobody else wears them they are a give-away and an odd fact."
N-ROL34,+dispute,mended,rule now (B stands),D-M03,G11 marks (4),"After two game weeks unshaven the moustache shows; a description naming no moustache fails by rule 3 and a face match on the old look fails below 0.8 confidence; those who know him remark on it; ties already made stand."
WG-LT11,+dispute,mended,rule now (a simple fact; the light is already data),D-M08,2.1.4 follow-up (2),"Lamps come on from 18:09 to 15:49 across the seven weeks and the clocks go back on 28 Oct, so dark routes open earlier each week; rain moves people to shelter; nothing else seasonal but the dated days."
N-STE43,+dispute,mended,rule now (a simple fact; floodlights are lamp rows in data),D-M05,B.4 follow-up (3);CS-12,"No light sweeps: the crane's floodlights are fixed lamp rows with hours, so Frank waits in the shadow and times the dash to the watcher's routine glance and facing, never a beam."
B-41,+dispute,re-owned,data (A stands),,G23;4.9;letters-and-print.json,"G23's props by date already rules it; each poster's dated states (torn, rained on, pasted over) are fields of the poster rows in letters-and-print.json, built with the art."
N-LOC21,+dispute,re-owned,loops (A stands),,B.4 noise from things;2.4.1 message line,"Machines masking talk is B.4's noise from things (a running machine raises the floor, words carry only within speech range) and a message left is 2.4.1's; her habit is a resident's content, owed with the residents after the first loops."
N-BRE46,+loopsmissing,routed,loops (confirmed),,G23;2.4.1 (4),"Owed: townspeople who hold a man sleeping rough in a parked car as an odd fact for several days leave him tea or food by their own kindness and temper, with lines; no new rule, the usually-found fact already writes it."
B-45,+dispute+loopsmissing,routed,loops (A stands),,G26;2.12.4,"Owed: staging of who stands where in a room and how people defer to Frank by their reading of him (G26, 2.12.4's greetings by regard); where Frank stands changes no outcome, so no rule reads it."
N-ROL45,+loopsmissing,mended,rule now (changed: D-M02's occasion clause covers mourning dress),D-M02,G11 dress (5);G07,"Those who hold the crewman's death read the armband as wore black for him, told like any fact; G07 reads it once as a kindness to his kin and household; strangers to the death read nothing."
```

## 5. Changelog, regression, hand-overs, advisor

Changelog lines:
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): riding hidden in another's vehicle, a load space as a body-size hiding place, the ride by the driver's routine, found and getting out (BLUEPRINT-01 1.1.5, pointer under G12) (rows: N-STE45, N-STE52).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): dress as a claim step by step under G11: the dress row, face value with strangers, the face check by those who should know, the barrier at the pen's hours, dress wrong for place, weather or occasion, the queue, a role's post, a known man's coat (rows: N-ROL04, N-STE03, N-STE04, N-STE05, W-Q196, B-46, T-CC14, N-BRE15, N-STR08, N-STR40, N-STR43, N-STE26, N-ROL06, N-ROL45).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): marks of the body, facing, the face's look and a mark that fails under G11, pointer in GV-02 (rows: B-03, N-GTA17, B-13, N-DET06, N-ROL34).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): what is caught wrong (colour under sodium lamps, plates, bands) in 2.2.3 and borrowed details in 2.3.2 (rows: B-05, B4-A6-02).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): headlamps, a building's supply and floodlights in FOUNDATION B.4; no light sweeps (rows: N-LOC53, N-STE43).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): watchers in moving cars and tails by car under G12 (rows: N-DET45, N-GTA47, N-GTA06).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): a knock at the door in WI-P09 (rows: N-BRE37).
- 2026-12-01 measure follow-up (item 10b, sight, marks and the crowd): every crowd walker's trip in 2.1.2, shelter and the season in 2.1.4, pointer under G23 (rows: B-19, B-20, WG-LT11).

Regression rows re-traced (CHAOS-REGRESSION-2026-12.md), all still H: T06 (impostor detective: D-M02 (10) keeps RT-14's role claim and CS-33's tunic reading); BT03 (the council's officer: (10), dress and claim one claim, G03 unchanged); C4-S5 (CID at Doreen's door: 2.4.1's asker as held unchanged); C4-S7 (Ron's voice: G11 (1) unchanged, D-M03 reuses its list only for build and walk); C4-S9 (another firm's livery: D-M02 (1) sends firm claims to G11 (3)); BK03 and C3-06 (a Widow's man's cap: still points at its owner until a second mark fails, D-M03 (3)); MEASURE-C5 (robberies linked by the coat: linking cases by shared marks is CS-27's; D-M03 (3) clears a man per holder only where a held mark fails, which the series' coat does not); BG03 (money in the coat past searches: untouched); C3-07 and C3-08 (paid or warned witnesses: D-M04's borrowed-details line sends anything said beyond what is held to 2.5.2's justice rows, M2-02, unchanged); K12, T05, T10, R08, R14 (statements and arrests: untouched); K04 and C2-K03 (crowd witnesses: promotion stays RT2-10's; D-M08 uses it unchanged); C1-01, C1-02, C1-04, P11, C7-05 (crowd and routines: D-M08's trips and shelter change no named routine and no promotion); C5-C5-05 and MEASURE-C1 (G12: D-M05 and D-M06 add sources and car watchers, change no step).

Hand-overs:
- H1 to C (G14, BLUEPRINT-12): add one pointer line under G14: "Follow-up (item 10b, 1 Dec 2026): a vehicle's load space as a body-size hiding place and riding hidden in it: see BLUEPRINT-01 1.1.5 (D-M01)." vehicles.json gains each vehicle's load space as a hiding place (fields with GV7).
- H2 to C (1.2.6, BLUEPRINT-01): add one pointer line: "Follow-up (item 10b, 1 Dec 2026): how a car tail is seen and lost, lamps off included: see G12 (D-M06) and FOUNDATION B.4 (D-M05)." If C also owns a car-lights control, the act that switches headlamps belongs there.
- H3 to A (2.6.7 and G15): 2.6.7 should name 2.6.2's grounds seen from a patrol (blood, a weapon, a held man; a moving car without lamps after dark) as cause for a stop, reading D-M06 (1) for what the patrol can see; when the police follow a man by car (the squad's two unmarked cars, a watch) is G15's to state. 2.6.3's pick reads G11's look line (D-M03 (4)) with no change to 2.6.3's text.
- H4 to F or E (2.8.2, the debtor's pay rule): whether a constable the debtor holds in sight lowers the menace he reads when asked to pay (one line, reading G12's map; first value).

For the advisor: none.

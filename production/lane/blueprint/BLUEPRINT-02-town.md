# BLUEPRINT 02: The town under the hood

Part of the LEDGER blueprint; the index, the rules of reading and the conflicts are in BLUEPRINT.md. The engine: routines, perception, memory, gossip, witnesses, police, money, debts, the outfit, rivals, crew, position.

Each entry: how it works; its standard and test; the source of the standard; its status; its coverage row. Conflicts are numbered C-nnn and listed in BLUEPRINT-11-conflicts-and-gaps.md.


## 2.1 Routines and the living town

Everyone keeps a day, with Frank or without him.


### 2.1.1 Schedules of named people

- How it works: Everyone named keeps a routine, hour by hour: where they are, what they do, which door they use. Each place in a routine has a cap and an owner, so no doorway jams. People sleep at night and their windows go dark; a lit window means somebody is home. Under the 120 s clock a person's places lie within about 200 m of walking (about 125 real seconds, about 1 game hour, as CLK-03 says; a walk does not lengthen with the clock); longer moves are a few blocks of several game hours. The clock is 120 real seconds a game hour, 48 real minutes a game day and 5.6 real hours a game week, for about 7 game weeks, with empty hours (sleeping, waiting) skipped and their real hours measured first (his ruling of 24 Nov). The town code uses no chance, so the same week plays the same way twice.
- Standard: Places with a cap and an owner (Studies 1, 17); every walk arrives (prototype walk checks) Test: S: walk checks wherever Frank stands; no jammed doorway in a seeded week
- Source: DESIGN §2; aaa-s01-04 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §2; DESCRIPTION-COPY-2 §5 (The town lives without him); DEFINITIONS CLK-03 (F09)
- Status: decided. Coverage row: 2.1.1. Conflicts settled: C-036, C-280.
- Prior research: production/specs/hook-cast.json gives routines for 41 people and 24 areas; hours out and in per person in production/art/clothing/HOOK-GARMENT-LIST-2026-11-03.md; research/small-town-meetings (dock rhythm, market days; Hull bobbers from about 2 am, auction 7 am).
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-06 a named person's routine repeats each ordinary day; a deed changes it visibly; decided. None measured.
- A day, not a post (catalogue 23 Nov, rank 14; seen in 2 games): Regulars' days run as job chains, meeting at the caff and launderette after work (the newsagent shuts at 18:00), no pub. Partly: hourly routines exist; short are chained jobs and a shared evening place. Feature only; no timing; the part's status is unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/routines.json (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G23, G27, G02, G12, G20.

### 2.1.2 The crowd's clock windows

- How it works: The unnamed crowd keeps clock windows: the dock shift at dawn, shoppers through the day, the street emptying at night; adults only. On Quay Street's parade front (100 m, both pavements) the bands (design pass 4, rescaled) are 05:30 to 07:00 5 to 8 people; 08:00 to 09:30, 12:00 to 14:00 and 16:30 to 18:00 12 to 20; other daytime 6 to 12; 18:00 to 22:00 5 to 10; 22:00 to 01:00 2 to 5; 01:00 to 05:30 0 to 2 besides the constable. On the quay road by the fish dock 05:30 to 07:00 it is 10 to 18. One camera frame holds 4 to 10 at a busy band (GD-02). Rain halves each band; Thursday's market takes a third off the shops' daytime bands; Saturday's match doubles the street at 15:00 and 17:00 for half an hour (up to 30). These bands are the design's until the 1990 hours are found.
- Standard: Opening windows from the 1990 sources already held: Shops Act 1950 (all shut by eight, early closing day, Sunday papers, tobacco, sweets and meals only; research/shop-hours-1990), production/specs/hook-cast.json, dock and market rhythm; who walks the pavement by hour is still owed (B4) Test: S: crowd counts by hour match the researched table
- Source: DESIGN §2; aaa-s01-05 (no reference figure yet). Designed in: DESIGN §2; DESCRIPTION-COPY-2 §5; DEFINITIONS G9 (FIT-G9); CLOUD-FIGURES B4
- Status: unmeasured. Coverage row: 2.1.2.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-06 something within 35 m of any walkable point except routine-empty places; decided. None measured.
- Deciding row (DECIDES-CHECK, 24 Nov): crowd counts by street and hour (read with FIT-G9).
- Data (run 5): exact values in production/lane/blueprint/data/crowd.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G23.

### 2.1.3 Off-screen life

- How it works: Unseen people keep the same rules as seen ones: they go on seeing, remembering and talking. A week plays out the same, deed for deed, whether Frank watches or not. Job steps sleep while he is away and settle by the clock when he returns.
- Standard: Unseen people keep the same rules as seen ones (DESIGN §2) Test: S: a seeded week gives the same result watched or unwatched
- Source: DESIGN §2 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §2; DESCRIPTION-COPY-2 §5; DESIGN §4 (ER-JOB-07)
- Status: decided. Coverage row: 2.1.3.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-06 a named person's routine repeats each ordinary day; a deed changes it visibly; decided. None measured.
- Never break character where watched (catalogue 23 Nov, next tier): No cheat shows where Frank can see it. Partly: unseen people keep the same rules; that no shortcut is visible when watched is for the design proof to place. Feature only; no timing; the part's status is unchanged.
- Self-healing schedules after interference (catalogue 23 Nov, next tier): Routines close up after Frank upsets them. Partly: a week plays out the same unseen; mending a routine after interference is not named. Feature only; no timing; the part's status is unchanged.

### 2.1.4 Weather and hour change who is out

- How it works: Weather comes as weighted profiles (dry overcast, drizzle, rain), never sunshine, and one wetness value drives the look, what is seen and heard, and who is out. Rain cuts sight and sound, empties the street, halves the voices (and halves each crowd band) and makes the road slippery. The same seed dry, in drizzle and in rain gives three different streets, the same way every time. Day turns to night with dusk and lamps; no moving sun, four or five states later.
- Standard: ER-NIGHT-03: rain changes who is out, heard and seen, the same way every time Test: S: the same seed dry, drizzle, rain
- Source: DESIGN §6 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §6 (ER-NIGHT-03); RULINGS 5 Oct and 7 Oct; DEFINITIONS G9
- Status: decided. Coverage row: 2.1.4.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-06 a named person's routine repeats each ordinary day; a deed changes it visibly; decided. None measured.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-08 the night is its own street; a third of jobs and side stories after dark; decided. None measured.
- Weather changes people (catalogue 23 Nov, rank 7; seen in 2 games): In rain people shelter in doorways and the bus shelter, under umbrellas. Partly: rain already empties the street and halves each crowd band; where people stand and umbrellas are not yet named. Feature only; no timing; the part's status is unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/light-weather.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G19, G23.

### 2.1.5 Crowd movement and avoidance

- How it works: Named only; not designed beyond: the crowd walks round people and things without clipping or jamming, looks before stepping into the road and uses the crossings; nobody steps into the road within 23 m of a car at 30 mph or less (G2). The test is 30 minutes walking through crowds with no clipping or jams, plus screenshots. Avoidance distances and step-aside timing are still to be timed from reference footage (PC, 26 to 28 Nov).
- Standard: none yet: avoidance distances and step-aside timing to be measured; the checklist's civilian behaviour items as acceptance checks Test: B: 30 minutes walking through crowds, no clipping or jams; H screenshots
- Source: MASTER-CHECKLIST A12, A13 (no numbers) (no reference figure yet). Designed in: DESCRIPTION-COPY-2 §5; DEFINITIONS G2; MEASUREMENTS-NEEDED A4; PARTS-TREE 2.1.5
- Status: unmeasured. Coverage row: 2.1.5.
- Prep: PRIOR-RESEARCH-INDEX section 8: KCD2 step-aside distance and timing in Kuttenberg (A4) and GTA V pedestrians stepping aside are to be measured from play on his PC.
- Checklist (23 Nov, top twenty no. 3; A13.25, A25.16): missing: nobody may appear or vanish in plain view, and crowd and happening spawns must come in out of sight or beyond a set distance from Frank, with a distance test. Gap for the design proof; status unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

### 2.1.6 The town's calendar

- How it works: The game runs from Monday 15 October 1990. Thursday is market day in Copper Row and empties the Hook's shops; Saturday's match fills the street at three and five; on Sunday the shops shut and the chapel is busy. Two dated days: Bonfire Night (a display on the quay, adults only), taken as Monday 5 November, and Remembrance Sunday at the chapel on 11 November, both in week 4 of the 7-week calendar. Nobody speaks of real people or news; the invented local poll-tax campaign may be talked about. After the ending the town repeats its ordinary weeks with no special days beyond Christmas Day.
- Standard: No real people or events spoken of (canon: no real people); no children (canon) Test: S: routines change on the calendar days; content gate; addendum rules ER-CAL-01 to 02
- Source: canon (his ruling or canon). Designed in: DESIGN-ADDENDUM A20; DESCRIPTION-COPY-2 §5; DEFINITIONS CLK-06, RT2-21; canon (Brands, content rule)
- Status: ruled (his ruling or canon). Coverage row: 2.1.6. Conflicts settled: C-037.
- Prior research: DECISIONS 20 Nov A12 to A22 (RULINGS prototype lines): Thursday market, Saturday match, Bonfire Night on the quay, Remembrance Sunday; one patrol car, two bought constables; ambulance about ten game minutes.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-06 a named person's routine repeats each ordinary day; a deed changes it visibly; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/timetables.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Story needs (frame, 24 Nov): the town's calendar, Bonfire Night and Remembrance Sunday (SYSTEMS-THE-STORY-NEEDS S44). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G08, G02, G13, G19, G30.

### FIT-G9 Crowd counts by hour and place

- How it works: People in view over Quay Street's parade front (100 m, both pavements), by hour, rescaled to GD-02: 05:30 to 07:00, 5 to 8; busy bands 08:00 to 09:30, 12:00 to 14:00 and 16:30 to 18:00, 12 to 20; other daytime hours 6 to 12; 18:00 to 22:00, 5 to 10; 22:00 to 01:00, 2 to 5; 01:00 to 05:30, 0 to 2 besides the constable; the quay road by the fish dock 05:30 to 07:00, 10 to 18. Rain halves each band; Thursday's market takes a third off the shops' daytime bands; Saturday's match doubles the street at 15:00 and 17:00 for half an hour (up to 30, the archive's event-night top). Counts sampled each game hour fall inside the band in dry weather and inside half the band in rain. These are stretch counts, more than one camera frame holds (a frame is 4 to 10, see GD-02).
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4) Test: B (bot) as written
- Source: design pass 3; FIT-CHECK-2026-11-21.md (waits on a dated study). Designed in: DEFINITIONS design pass 3 G9; design pass 4 'The crowd against the counted views' and Run 5 second pass (stretch counts stay as rescaled)
- Status: pending. Coverage row: FIT-G9. Conflicts settled: C-038.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-06 something within 35 m of any walkable point except routine-empty places; decided. None measured.
- Deciding row added (DECIDES-CHECK, 24 Nov): crowd counts by street and hour; a measured floor above what the card can draw (R4) changes how crowds are built. Planned: KCD2 and RDR2 busy daytime, five views each, about 3 h. First counts reported in the builder's row of 24 Nov 09:46 (busiest daytime streets about 5 to 10 in view in both games, middle about 6, quiet streets 0 to 3; clip dates still to read): leads until STATUS.md on wip marks them solid.
- Data (run 5): exact values in production/lane/blueprint/data/crowd.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

### FIT-G10 Opening hours, day and night

- How it works: Shops on Quay Street 09:00 to 17:30 Monday to Saturday, shut on Sunday (Shops Act 1950); the newsagent 06:00 to 18:00 and Sunday 07:00 to 12:00; the caff 06:00 to 15:00 Monday to Saturday, to 22:00 on Friday and Saturday; the chip shop on the parade 11:30 to 14:00 and 17:00 to 23:30 (to 00:30 Friday and Saturday); the launderette 08:00 to 23:00; the pawn 10:00 to 17:00 with its back room by knock to 22:00; the boxing club 18:00 to 21:30 Monday, Wednesday, Friday and 10:00 to 13:00 Saturday; the chapel hall's Tuesday evening 19:00 to 21:30; a tea stall at the dock gate 22:00 to 06:00; the ferry landing's window 22:00 to 01:00. Nothing serves drink and nobody plays for money. At 23:00 at least three places are open with people in them.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4) Test: B (bot) as written
- Source: design pass 3; FIT-CHECK-2026-11-21.md (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §G10; FIT-CHECK F11, P28; canon (content rule)
- Status: decided. Coverage row: FIT-G10.
- Prior research: research/shop-hours-1990 and production/specs/hook-cast.json hold the opening hours (Shops Act 1950, repealed 1 Dec 1994: shut by 8 pm, one early closing day, Sunday listed goods only).
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-08 the night is its own street; a third of jobs and side stories after dark; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/timetables.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 2.2 Perception

The moat: every act exposes seven slots; identification climbs five rungs.


### 2.2.1 Seven slots per act

- How it works: Every act exposes seven slots a watcher may catch or miss: the precursor (a torch beam, a man hanging about), the draw (a weapon coming out), the act, the victim, the actor, the flight and the aftermath (broken glass, a body). A person who caught only the aftermath knows only that something happened. Offers, threats, promises and lies are acts with the seven slots too.
- Standard: Every act exposes seven perceivable slots (canon) Test: S: PerceptionGolden rows
- Source: canon The moat (his ruling or canon). Designed in: canon (The moat); DESIGN §2; DESCRIPTION-COPY-2 §5 (What a person catches); DEFINITIONS RT-14
- Status: ruled (his ruling or canon). Coverage row: 2.2.1.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01.

### 2.2.2 Identification ladder

- How it works: What a witness knew of who did it climbs five rungs: someone, a shape, a mark (the coat, the car, a limp, a bruise), a face, recognition. Recognition is gated by knowing him, never by distance and light alone: a stranger who saw his face clearly at 5 m can describe it but never name Frank. A person knows Frank for good only by four triggers (spoken to face to face, rode as his fare, somebody they know named him in his sight, or saw his face at 8 m or less in light 0.7 or more at the office on two different days). A face seen once can be matched later ('that's the man') and pointed out to the police, but not named until told.
- Standard: Five rungs; recognition gated by relationship, never by distance and light alone (canon) Test: S: golden rows
- Source: canon The moat (his ruling or canon). Designed in: canon (The moat); DESIGN §2; DEFINITIONS RT2-03; DESCRIPTION-COPY-2 §5
- Status: ruled (his ruling or canon). Coverage row: 2.2.2.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-02 a witness who caught a mark but not Frank links him only while he wears it; decided, thin. None measured.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-04 a third of moments turn on a mark a witness connected; decided. None measured.
- Deciding row (DECIDES-CHECK, 24 Nov): being seen in KCD2 and RDR2 (read with 1.4.1); none sampled; about 5 h.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G11.
- Depth audit (30 Nov, 2b.6): the company fact (seen with, 2.4.1's held facts rule 3) is held only by a watcher who can name both people at this ladder's recognition rung; one who can name only one holds the other as a description by slots (GV-02), matched later like any face ("that's the man who was with Frank") and named only once told. Inside a car at night he holds the plate and "two men" unless he knows both faces in light (2.2.3). Strangers and unnamed extras hold no company fact. Courting C6.1 and crew R1.3 are cases of it. Law 1. Rules: G11, G12. Stage 1.

### 2.2.3 Sight by distance and light

- How it works: A watcher sees a shape at 35 m, a mark at 18 m and a face at 8 m, and recognises Frank at 25 m only if they know him. Light scales it: daylight 1, a lamp 0.7, an unlit street 0.25, a doorway 0.12. A glance takes 0.35 s and knowing who it was 1.2 s; running doubles how fast he is noticed; the head turns at the start of the 1.2 s, so there is at least 0.8 s of warning. If Frank can tell a person faces him and he is in light, that person can see him. A still figure in a doorway counts at 0.12; among three or more people within 2 m a glance takes 0.7 s.
- Standard: DESIGN first values (35, 18, 8, 25 m; light 1, 0.7, 0.25, 0.12); ER-EYES-02 symmetry Test: S: figures at 8, 18, 35 m
- Source: DESIGN §2 (LEDGER's own first values) (waits on a dated study). Designed in: DESIGN §2 (ER-EYES-02, -03); DESCRIPTION-COPY-2 §7; DEFINITIONS RT2-03, RT2-16 Reality check (CHECK B028, B029; RESEARCH C2): the 35, 18, 8 and 25 m figures and the light scale are prototype numbers, never measured in a game. One study found familiar faces recognised reliably only within about 15 m and above about 15 lux (abstract only), and a lit side street gives 3.5 to 6 lux (5.4.2). They stay design first values until measured in KCD2 and RDR2, then are applied to the real lamp layout.
- Status: pending. Coverage row: 2.2.3.
- Prior research: research/eyewitness-testimony: identification about 96% at 5 m, 42% at 20 m, about 30% at 40 m; research/gaze-and-knowing (Fotios 2015). KCD2 recognition about 4 s, night minus 0.7, fog minus 0.5 are file-read leads; the old Unity Core held 40 m, not 35.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-05 no reaction without a printable chain of sightings; never through walls; decided. None measured.
- Deciding row (DECIDES-CHECK, 24 Nov): being seen in KCD2 and RDR2 (read with 1.4.1); none sampled; about 5 h.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G14.

### 2.2.4 Sound reach

- How it works: Sound reach is set by the act, the hour and the rain. A footstep at 3 am carries about 3.6 m and at noon nothing; the car is heard within about 44 m by day and much further at night; the horn about 60 m by day; a shot about 177 m by day; a forced door or broken glass at the force reach, the loudest thing in a quiet street. Sound carries twice as far in the small hours, and rain cuts all of it. A searched drawer is heard at about 2 m, a forced cupboard about 10 m at night.
- Standard: Footstep at 3 am about 3.6 m; car 44 m by day; shot 177 m by day (DESIGN) Test: S: reach rows by act, hour and rain
- Source: DESIGN §2, §5, §7 (no reference figure yet). Designed in: DESIGN §2, §5, §6, §7; ONE-SHOT-PROMPT 8 (Light, noise and time); DESIGN-ADDENDUM Reality check (CHECK B033, D188): the reach figures are game-feel numbers from our prototype, owed from by-ear measurement in KCD2; they are not real acoustic levels and are not to be called real.
- Status: unmeasured. Coverage row: 2.2.4.
- Prep: PRIOR-RESEARCH-INDEX section 8: how far footsteps and voices carry in KCD2, by ear against known distances (A7), still to be played; game-design/weapons-spec.md gives the .38 at about 177 m, capped at 250 m.
- Prep: SOUND-PLAN SND-07: Frank's step in the mix must match the reach function within 1 dB at 03:00 (about 3.6 m) and be silent below -60 dBFS at noon; SND-13: after a seen deed the bed and one-shots fall at least 6 dB in that street for about a game hour (own design).
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G02.
- Depth audit (30 Nov, 2b.6): earshot for a question: anyone within speech range of Frank's question, by the sound map's path (FOUNDATION B.4, the Core's speech range), holds "Frank asked about X" as the asked person does (2.4.1's held facts rule 1); beyond speech range he holds only that Frank was talking (F26: every hearer holds what was said). Law 1. Rules: G12, G02. Stage 1.

### WI-P09 Walls, doors and a sleeping house

- How it works: A shut door or a wall cuts any sound to a quarter of its reach and an open door to a half (1.4.3, CS-12; 2.2.4) and a closed window halves it again from inside; a fight or a shot indoors is heard in the next rooms and next door, and on the street only within half reach. Sleepers wake to a sound at their room over a fixed loudness (a forced door, a drawer slammed, a shot in the house; never a careful step), get up, and act as an owner who finds a stranger (1.6.1's warning, warning again, then shout or ring). A household asleep is known from dark windows after 23:00; a dog in a yard is a sound that wakes.
- Standard: Sound through walls and sleepers' waking follow fixed loudness rules, never a roll. Test: S: indoor fight heard map; a break-in with careful and loud acts in a sleeping house.
- Source: checklist A28.06 (listed gap); 2.2.4; 1.6.1. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P09, D6) for him to overturn; the half and the waking loudness are working values.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G12, G02, G14.

### 2.2.5 Give-away rules

- How it works: Each give-away makes a witness catch more than the same act without it: running; the same coat as last night; blood until washed with water in private (the launderette washes a coat too and remembers it); dirt; a weapon in the hand (watchers scatter once one is out); clothes wrong for the door he knocks at; bruises, a cut lip or a limp; a holdall; the car. A deed done from the car always names the car; the coat buys doubt about the face and none about the car. The bank's is the only CCTV in the Hook (answered 24 Nov: his ruling on Q10), its tape recycled weekly.
- Standard: ER-EYES-10; the bank is the only CCTV (his ruling of 24 Nov) Test: S: golden rows per give-away
- Source: CCTV: his ruling of 24 Nov (RULINGS on wip, his decisions page); the rest DESIGN §2 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §2 (ER-EYES-10); DESCRIPTION-COPY-2 §7; canon (Era)
- Status: ruled (his ruling or canon). Coverage row: 2.2.5. Conflicts settled: C-283.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-02 a witness who caught a mark but not Frank links him only while he wears it; decided, thin. None measured.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-04 blood and dirt come from deeds, never walking or rain alone, and are noticed; decided. None measured.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13.

### 2.2.6 Ground rules and trespass

- How it works: Every place carries a label: public, open by hours, private or forbidden. Public is free; open by hours is free in its hours and private out of them. In a private place the owner or a neighbour warns, warns again, then calls someone or acts, within half a minute at worst; the warnings reset but the sighting is kept for good. Forbidden places (the customs shed, the Harbour Board's back office) skip the first warning. Force on a door is loud and shows for a day.
- Standard: Rooms labelled by privacy with a night rule; a challenge warns, warns again, then acts within half a minute (DESIGN §4) Test: S: every place has a label and the warnings fire in order; addendum rules ER-GROUND-01
- Source: DESIGN §4 (no reference figure yet). Designed in: DESIGN §4; DESIGN-ADDENDUM A10; DESCRIPTION-COPY-2 §8
- Status: unmeasured. Coverage row: 2.2.6.
- Data (run 5): exact values in production/lane/blueprint/data/places.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G11, G14, G08.

### RT2-03 What makes a person know Frank

- How it works: A person knows Frank for good once any one of four things happens: he speaks to them face to face in talk; they ride as his fare; somebody they know names him while he is in their sight; or they see his face (8 m or less, light 0.7 or more) at the office counter or Mickey's door on two different days. Everyone staged in the first hour as meeting him knows him from that meeting. Knowing gates recognition at 25 m and the name ladder. A person who saw his face once but does not know him can say 'that's the man' on seeing it again within 8 m and point him out to the police, but cannot name him until told.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-03 Test: B (bot), as written under RT2-03
- Source: design pass 3, RT2-03 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-03; canon (The moat); DESCRIPTION-COPY-2 §5, §26
- Status: decided. Coverage row: RT2-03.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15.

## 2.3 Memory

Permanent per-person memory.


### 2.3.1 Per-person memory store

- How it works: Every person's memory (what they saw, heard and were told) is permanent and per person: nothing is wiped by time, a save and load, or skipped hours. Remediation is behavioural: a man can be talked round, paid, frightened or befriended but still remembers. A crowd extra who catches a slot becomes a kept person with a fixed face, coat, home and routine, saved with the town. The station keeps what was signed, every plate noted and every description.
- Standard: ER-EYES-07: every memory survives save, load and skipped time Test: S: SaveChaos; reload at random moments and compare
- Source: canon; DESIGN §2 (his ruling or canon). Designed in: canon (The moat); DESIGN §2 (ER-EYES-07); DEFINITIONS RT2-10, RT2-16
- Status: ruled (his ruling or canon). Coverage row: 2.3.1.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-09 nothing clears a memory: no payment, item or menu; ruled. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-05 a person with an unsettled deal cites it in the next talk's first reply; decided. None measured.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-05 a coat seen at a deed stays recognised until he changes coat; washing clears blood only; decided. None measured.
- Story needs (frame, 24 Nov): permanent per-person memory and crowd extras becoming kept people (SYSTEMS-THE-STORY-NEEDS S21). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G26, G01, G07, G02, G04.

### 2.3.2 Witness certainty

- How it works: A witness is only as sure as what they caught: a noise or a shape is suspicion, never 'he did it'. A shopkeeper who saw a man in a dark coat says 'a man in a dark coat, could have been anyone', even if Frank was the only man in the street. A told version is weaker than the seen one ('Ada saw him' is sure, 'Ada told me' less, a third telling a guess), and Frank's Ledger shows the same: said to his face is sure, saw them looking is 'thinks so', two heads together is 'guesses'.
- Standard: ER-EYES-06; ruling 30 Sep Test: S: golden rows
- Source: ruling 30 Sep; DESIGN §2 (his ruling or canon). Designed in: RULINGS 30 Sep; DESIGN §2 (ER-EYES-06); DESCRIPTION-COPY-2 §5, §20; ONE-SHOT-PROMPT Who tells whom
- Status: ruled (his ruling or canon). Coverage row: 2.3.2.
- Prior research: research/eyewitness-testimony: weapon focus; witnesses who talk corrupt each other; confidence rises with retelling. The entry omits weapon focus and contamination.
- Deciding row (DECIDES-CHECK, 24 Nov): crowd reactions (spread and settling) decide how one guard against a knot of onlookers is built; KCD2, RDR2 and Yakuza 0 give three answers, so footage bounds a design choice; two games planned, about 4 h.
- Witnesses make the crime (catalogue 23 Nov, rank 1; seen in 4 games): A witness is only as sure as the sight, so a cap or another coat blurs the description, and no heat bar shows. Already covered: the part holds the certainty rule; coat and cap blurring a description sit in 1.4.4, 2.2.5 and 1.6.10. Feature only; no timing; the part's status is unchanged.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G12.

## 2.4 Gossip

Talk passing between people who meet; the engine, never the show.


### 2.4.1 Transmission

- How it works: Talk passes only between people who know each other and meet, within 6 m, weaker with each telling (about 0.8 per hop against a 0.2 floor, so a story fades by about seven hops). In the town code talk passes every 6 game minutes, only between people the cast ties together and puts in the same place that hour. A teller passes a story on at a meeting if confidence x tie x (0.5 + 0.9 x mouth) reaches 0.2; mouth 0.7 or more also tells people at the same place with no tie (tie counted 0.15); mouth 0.2 or under tells no tie under 0.5; a body always passes, whatever the mouth. A deed seen by one of the principals reaches about five of the nine on its first day and then stops. The paper carries news beyond the routines' meetings at the strength Alison wrote. How a deed was done (restraint or cruelty) travels with the telling. The main cast's gossip stays on these rules until a wording layer is tested on and off (2.14.1).
- Standard: Within 6 m, weaker each telling; about 0.8 per hop against a 0.2 floor (PLAYERS standards list); mouth in the passing rule; a weekday deed known by 30 to 70% of the town by Sunday (35 to 41% in the check; proposed band, his to reset). Test: S: golden rows; Soak; the temper week's gossip hour by hour along ties.json
- Source: canon; C# Core; map-players (reference game); mouth rule DECIDED by the temper job for him to overturn (temper/TEMPER-MODEL.md section 3, mouth; Robbins and Karan, Banerjee et al. in temper/RESEARCH.md); his ruling of 24 Nov (advisors 371-372): gossip stays on the rules. Designed in: DESIGN §2; ONE-SHOT-PROMPT Who tells whom; GTAVI-MAP GV-06; PARTS-TREE map-players S6
- Status: decided (the old Core's values plus the temper job's mouth rule; no outside measurement of the 0.8 and 0.2; C-221). Coverage row: 2.4.1.
- Prior research: research/rumour-propagation (14 Sep): 0.8 a hop and the 0.2 floor are tunables with no measurement, corroboration is not modelled; research/small-town-networks: tie layers 5, 15, 50, 150, dense clusters weakly joined.
- Deciding row (DECIDES-CHECK, 24 Nov): crowd reactions (read with 2.3.2); the games read so far give three answers, so footage bounds a design choice.
- Story needs (frame, 24 Nov): gossip at about 0.8 a hop, told never above seen, cooling 1 to 7 game days (SYSTEMS-THE-STORY-NEEDS S22). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G02, G04, G06, G07.
- Depth audit (30 Nov, 2b.5): the town's reading of Frank (G26, FOUNDATION B.3) takes a told deed's mark at this part's strength (0.8 a hop, floor 0.2), never a strength of its own; the keep term below reads the holder's regard for the asker, G26's one goodwill term (regard for Frank, the tie's feeling for anyone else). Law 3. Rules: G26, G07. Stage 2.
- Depth audit (30 Nov, 2b.6), held facts: what people hold of questions, confidences, company and habits. FOUNDATION B.5 already keeps them as records read from deeds (an ask deed, a company deed, a telling's terms, presence holdings); these are the rules. (1) Asked about: a question naming a person, a place or a deed (RT-14 reads the question and its subject) leaves the hearer, and anyone in earshot (2.2.4), holding "Frank asked about X" at face strength with Frank as source (G01); small talk makes none; asked through a go-between, the go-between is the asker (crew v2 R14). It passes by this part's test, most of all to X's own people (ties, G08) and to anyone who asks the holder about X; X, told, acts by temper: changes his routine, moves goods, tells his firm or comes to ask Frank why (G27, G10). Any answer is the disclosure rule (F28); anyone asked who holds nothing names someone who might (R09). (2) Kept for: when someone asks a holder, without a threat, to keep a fact from others or from one named person, and the holder agrees by temper, he holds it kept for the asker (R02's terms, in confidence) and a "kept silence" obligation is written on the ledger of obligations (law 4, G04; its record is 2b.18). In this part's test a kept fact passes only if confidence x tie x (0.5 + 0.9 x mouth) - keep reaches 0.2, keep = 0.3 + 0.5 x the holder's regard for the asker; to the named person only if mouth is 0.8 or more or he holds a cause against the asker still warm (B.2). Asking also tells: the holder now holds that the asker wants it kept, so a greedy holder knows it has a price (G04). A broken confidence is a deed (R02), held by whoever hears and passed back by the ordinary rules (2.4.4); the asker who learns it takes a cause against the breaker (G07, B.2), and a confidence Frank breaks lowers trusted as a broken promise does (B.3). Under a threat there is no keep term for the street and no obligation is written: the threat is a deed he holds (B.3's feared and cruel labels) and works only through 2.5.2's fear on a report to the police, by his ruling of 3 October ("a threat can stop a report to the police, never the street's talk"). (3) Seen with: when two people are seen together (talking within 2 m for more than a game minute, walking side by side, at one table, in one car other than as a fare, at one door, or sharing an act; in a crowd of more than about eight only when talking), a watcher who can name both (2.2.2) holds a company fact; per pair he keeps a count and the last time, and three sightings in two game weeks make "they're thick". Company with a dead or missing man is still held (the inquiry reads it). (4) Usually found: a person (Frank or anyone, G10) seen by one watcher at the same place in the same two-hour band on three days within a game week is held as "usually at P at H", derived from presence holdings, which a level 1 or 2 watcher writes only for someone he can name or a description he has already noted, at most once per person, place and band a game day; it lapses after a game week without. A description usually in a place where the watcher's routine knows no reason for him (not a resident, worker or regular there) is itself an odd fact (gap D4-74: the same shape in the same doorway three nights running), told like any fact; what a hearer does is his temper's (a constable may look, 2.6.1). People with an ask, rivals and Ellis find Frank where he is usually found (G23, G10). (5) None of these moves a reading on its own (G26 moves by deeds; ask and company deeds carry no labels); each changes what people do, and each can make a claim believable (G03), and a believed claim is a claimed deed whose labels mark ("seen with the detective, twice" can make "he talks to the law" stick). Courting C6.1 (an outing seen is told) and crew R1.3 (two firms' men seen together or at a joint act) are cases of rule 3, as is WI-P06's informer found out. (6) Cooling (2.4.2): an asked fact cools as the lightest deed band (a day or two); a seen-with fact never cools for the two people or anyone with a tie to either, and for other holders cools as the lightest band; a kept fact cools as its own deed; usually-at lapses as in rule 4; cooled means no longer passed on, never forgotten (2.3.1). The player sees no sign of any of it: it comes back as talk by the overheard rule (G02: "Somebody's been asking after you, Frank."), and on the People page Frank's guesses in words gain "knows I asked about", "has seen me with" and "asked to keep: the tin, from Ron". The figures (2 m, one game minute, three in two weeks, three days in a week, the two-hour band, keep = 0.3 + 0.5 x regard, the 0.8 mouth line) are first values to run with the style bots, checking that a crew-style player is read as an informer by accident in no more than one run in twenty. Law 1. Rules: G01, G02, G03, G04, G07, G08, G10, G23, G27, R02, R09, crew v2 R14. Stage 1: the fact kinds and kept for (week one: Sheila, the tin and Ron, 2.7.2; Frank seen with Ron and the landing men); stage 2: the passing values, "thick" and usually found.

### 2.4.2 Cooling by kind

- How it works: Talk cools by kind, about 1 to 7 game days: a scuffle or lift a day or two, a break-in about three, a wounding or robbery about a week; a hit-and-run 3 game days, an officer struck 7; a body or a killing never cools, and the person who saw keeps it for good. A told version cools like the seen one. This replaces the Core's single 96-hour half-life and needs new golden rows. KCD2's wanted status fades in a few in-game days; RDR2's bounty stays until paid. Under the 120 s clock talk cools in 48 real minutes to 5.6 real hours (recomputed for the 48-minute day, his ruling of 24 Nov).
- Standard: 1 to 7 game days by kind (a lift or a scuffle a day or two, a break-in about three, a wounding or robbery about a week), replacing the Core's single 96-hour half-life; a told version cools like the seen one; slots shed by GV-02. Test: S: new golden rows
- Source: CLOUD-FIGURES-2026-11-21.md C1: KCD2 wanted fades within a few in-game days (GamerBlurb, PC Gamer, Gfinity 2025); RDR2 bounty held until paid (rdr2.org 2023); GTA VI clues shed by change (Vice, GamesRadar 2026) (reference game). Designed in: DESIGN §2; CLOUD-FIGURES C1; DEFINITIONS RT2-16, CLK-07; ONE-SHOT-PROMPT Who tells whom
- Status: pending (a reference-game lead; measured only when STATUS.md marks it solid). Coverage row: 2.4.2. Conflicts settled: C-039, C-280.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-04 a cost to body or standing shows and has an end or a way back; decided; FF-08 a forced-failure bot still finds jobs, rent and two brakes it can act on (talk it down, buy it quiet, a favour) the next week of Act II; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 5.5): A lift cools in a day or two; a round is told as a told version within a game day; a shop shutting is told for weeks. (Cooling by kind; design restates, no new figure.)
- Rules (question passes, 25 Nov; BLUEPRINT-12): G26.

### 2.4.3 Showing what people know

- How it works: Everyone who knows something of Frank shows it on one ladder: notice, watch, comment, avoid, refuse, confront. It is posture first: half-recognition, lying and having heard of Frank show in how a person stands before a word is said. A woman at the bus stop looks a beat too long; the grocer serves him without a word; a docker crosses the road; a man says 'you want to watch yourself, son'. The step shown matches what the person holds (a told version never above a seen one), and someone who knows nothing shows nothing.
- Standard: Every person who knows something of Frank shows it on that ladder before any line; nobody who knows nothing shows it; the step shown matches what they hold (a told version never above a seen one). Test: B: seeded deed, then a walk past 30 people: each one's shown step is checked against their memory store.
- Source: The description, section 5 (What a person catches; Who tells whom). (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.4.3; ONE-SHOT-PROMPT Who tells whom; DESIGN §2
- Status: decided. Coverage row: 2.4.3.
- Prior research: research/emergent-story-legibility and coverage-audit-disco-elysium: enumerate, do not summarise; show the working in itemised reasons; failure gives content, not refusal.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-01 a deed a named person saw is said to Frank with one concrete detail; decided; MEM-03 each person at the refuse rung refuses Frank something within two game days; decided. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-05 a person with an unsettled deal cites it in the next talk's first reply; decided. None measured.
- Prior research: aaa-studies/MEMORY-SYSTEMS.md: Hitman's most punished fault is noticing that breaks its own rules (5 of 9 players coded, thin), not a missing meter; posture first answers it without a meter.
- Data (run 5): exact values in production/lane/blueprint/data/lines/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G07, G01, G02.

### 2.4.4 It comes back

- How it works: In week one every answer to the outfit and every plainly seen deed is said to Frank's face by somebody he has met, within one game day (on paper at the old clock: the outfit's answer at minute 13 by Darren; a seen night 16 times in 16). Something must come back to him within his first 30 real minutes. Every reaction traces to a chain of sightings and tellings the test hook can print; there is no all-knowing town. At 120 s a game hour a game day is 48 real minutes (recomputed for the 48-minute day, his ruling of 24 Nov); the first 30 real minutes is a feel figure and stays, so both hold.
- Standard: ER-EYES-08: in week one within one game day; and within the first 30 real minutes at the playing clock (gossip timeliness, map-players S4) Test: S: 16 seeded weeks; timeliness at the playing clock
- Source: DESIGN §2; PLAYERS second study (reference game). Designed in: DESIGN §2 (ER-EYES-08); ONE-SHOT-PROMPT Who tells whom, S06; PARTS-TREE map-players S4; DEFINITIONS clock
- Status: pending (a reference-game lead; measured only when STATUS.md marks it solid). Coverage row: 2.4.4. Conflicts settled: C-280.
- Prior research: research/teaching-in-thirty-minutes and game-design/first-hour-2026-09-29.md: the old first-hour minute figures were taken at 2 game minutes a real second (12-minute day); re-run them at 120 s a game hour (recomputed for the 48-minute day, his ruling of 24 Nov) before trusting them.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-01 a deed a named person saw is said to Frank with one concrete detail; decided; MEM-05 no reaction without a printable chain of sightings; never through walls; decided. None measured.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-10 a deed said to his face within 30 real minutes, three named people within two hours; decided. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-04 every way a decision talk fails leaves a state that comes back; decided. None measured.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-01 the tester logs each moment against four tests, with systems and mark; decided; STORY-03 half the moments come from witnesses, recognition or a returning person; physics and driving alone never count; decided. None measured.
- Story needs (frame, 24 Nov): every deed of weight said to Frank's face within a game day for the whole game, with a line bank per deed kind and speaker kind (SYSTEMS-THE-STORY-NEEDS S23). Partly covered: the rule is written for week one only; later weeks and the line bank are missing.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01.

### 2.4.5 The paper and the news

- How it works: The local paper (its name owed by the brand bible) comes out twice a week. Its local page carries only what Alison Sedman knows and chose to write, so a story about Frank is only as sure as what she was told. It lies on the caff's counter and in people's hands; readers know it at the strength she wrote it. Letters open on screen as a page and go into the Ledger (the solicitor's letter from Agar's side, the VAT letter in Act III, notes left at the office). No real people, events or brands in print.
- Standard: The press works only through a person, Alison (D56); a story prints only what she knows (canon moat) Test: S: every printed line traces to what Alison was told or saw; addendum rules ER-PAPER-01
- Source: D56; DESIGN §11 (his ruling or canon). Designed in: DESIGN-ADDENDUM A19; DESCRIPTION-COPY-2 §5; DESIGN §11 (D56)
- Status: ruled (his ruling or canon). Coverage row: 2.4.5.
- The world writes things down (catalogue 23 Nov, rank 18; seen in 1 game): The local paper, notices in the newsagent's window, the cab office's board. Partly: the paper is covered here and the board in 1.7.3; newsagent window notices are not. Feature only; no timing; the part's status is unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/letters-and-print.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Story needs (paper, 24 Nov): Agar's bill as a letter (Frank's deeds carried; SIDE-CARDS D16). Partly covered: letters open as a page and go into the Ledger; this bill is not yet one of them.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G13.

## 2.5 Witnesses after a deed

What people do once they have seen something.


### 2.5.1 The walk to tell

- How it works: A witness who means to tell sets off to a friend, a phone box or the station, and is seen going. No mobiles in 1990, so the walk is the timer: when it starts in Frank's sight it lasts at least 30 real seconds (50% longer with the assist). 'Oi!' stops a walker for about 2 s. A call from the phone box brings the constable to the spot that night; the signed statement is made at the station at nine next morning, and until she has signed Frank can still reach her.
- Standard: No mobiles in 1990: the walk is the timer; at least 30 real s in Frank's sight (ER-EYES-04) Test: S: walk timed and visible
- Source: canon era; DESIGN §2 (his ruling or canon). Designed in: DESIGN §2 (ER-EYES-04); DESCRIPTION-COPY-2 §16; DESIGN-ADDENDUM A10; DEFINITIONS RT2-19
- Status: ruled (his ruling or canon). Coverage row: 2.5.1.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-03 half the moments come from witnesses, recognition or a returning person; physics and driving alone never count; decided. None measured.
- Word passed person to person (catalogue 23 Nov, rank 11; seen in 1 game): A neighbour crosses to tell the grocer, and who heard depends on who talked. Already covered for a witness walking to tell; partly for second-hand tellers shown crossing the street. Feature only; no timing; the part's status is unchanged.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G19.

### 2.5.2 Stopping a witness

- How it works: Frank can reach a witness first and talk her round, pay, threaten, help or let her go. A threat can stop a report to the police, never the street's talk (she may not sign, but she will tell her sister). Paid, she remembers being paid; her temper decides how hard she is to pay or frighten. A witness reports if law + 0.05 + 0.6 x (seriousness - 0.5) - fear - 1.0 x (regard - 0.5, when above 0) reaches 0.5 (seriousness 0.3 damage, 0.5 assault, 0.7 wounding or robbery, 1.0 a killing; a victim adds 0.25; fear is 0.35 x menace x (1 - nerve)). A word yields her if nerve is under 0.5 x (0.8 + 0.4 x menace), a shown weapon at 0.8 x that; a bribe is taken if greed + 0.15 x price (weeks of her own money, at most 2) reaches 0.55 + 0.2 x law x (0.5 + the deed's weight), and a refused bribe from someone with law 0.5 or more makes a report more likely. At a body a threat or a bribe is refused, as the Core does. Mickey's people (keeps-quiet-for owner: Ron, Sheila, Pauline, Kevin, Terry, the outfit's man) never go to the police about one of their own, though Kevin still tells the street; Rita, Wayne, Hal, the scrap dealer, the customs officer and the old firm's man, and the dock gun seller, sit at law 0.15 or under, which replaces the old "never the police" flag. A neighbour who sees him put a window in reports him unless on his side (Ada's tea, a friend) or talked round.
- Standard: Ruling 3 Oct; ruling 1 Oct (neighbour reports unless on his side or talked round); report, threat and bribe by the formulas above; in the check 41% of people report a seen wounding at menace 0.5, 14% damage, 63% a killing, 42% yield to a word, 8 of the 48 who would report a wounding take a week's money and none of the reporters can be bought with two weeks'. Test: S: each answer's effect on the report and the talk; the seven asks put to everyone; golden rows (PerceptionGolden)
- Source: rulings 1 and 3 Oct (his ruling or canon); formulas DECIDED by the temper job for him to overturn (temper/TEMPER-MODEL.md sections 2, 3, 7; replace the Core's fixed 0.4 and 0.575 in PoliceFile.WouldReport). Designed in: RULINGS 1 Oct and 3 Oct; DESIGN §2, §8; DESCRIPTION-COPY-2 §16
- Status: ruled (his ruling or canon); the numbers decided. Coverage row: 2.5.2.
- Prior research: research/police-response-1990 and research/threats-1990: 1991 reporting rates vandalism 27%, burglary with loss 92%, common assault 25.5%, wounding 47.7%, robbery 47.2%; witnesses on high-crime estates report 29% (Maynard 1994), fear of reprisal behind 22% of their silence; no witness-intimidation offence until 1994, a vague threat at most a 400 pound fine.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-09 nothing clears a memory: no payment, item or menu; ruled. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-02 each decision talk has two outcomes that turn on state he can see or know, reason said; decided. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-03 a fact Frank holds changes the reply and is named; a wrong push ends in a state, never a reload; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G07, G05, G01, G12.

### 2.5.3 Crowd reaction to a deed

- How it works: After a seen deed, people within a few metres look, at least one gathers and drifts back, witnesses talk quieter for a game hour, and bystanders who saw a weapon flee. First reactions read the temper: a person fetches the police at law over 0.55, carries the news at mouth over 0.4, flees at low nerve; a witness sets off to tell after 20 + 70 x (1 - mouth) game minutes, to the station at high law or the nearest tie otherwise (runs under nerve 0.35). A person steps in, unarmed, at a hold-up or a beating in the street if nerve reaches 0.75 - 0.05 x (other bystanders, at most 4) and either law is 0.5 or more or they have a tie to the victim (the Core's 0.85 would let 5 of 118 ever step in; someone stepped in in 90.9% of 219 filmed fights, Philpot et al.). Frank's line against women, the over-sixties and the priest is dropped (his ruling of 24 Nov) and covers no one.
- Standard: ER-EYES-09; ruling 23 Sep; stepping in at nerve 0.75 less 0.05 a bystander (replaces the Core's 0.85). Test: S: after a seen deed, look, gather, quieter talk; seeded crowds of 1 and 4 bystanders step in at the stated thresholds; golden rows
- Source: ruling 23 Sep (his ruling or canon); his ruling of 24 Nov (the line dropped); temper rules DECIDED by the temper job for him to overturn (temper/TEMPER-MODEL.md sections 2, 3 nerve, 8 items 7 and 8). Designed in: RULINGS 23 Sep; DESIGN §2 (ER-EYES-09); GTAVI-MAP Y2.6; DESCRIPTION-COPY-2 §16
- Status: ruled (his ruling or canon); the thresholds decided. Coverage row: 2.5.3. Conflicts settled: C-285.
- Prior research: game-design/town-traits-draft-2026-09-29.md: nerve, loyalty and greed for 41 residents (superseded by the five dials in 2.14; Q6 is closed).
- Checklist (23 Nov, top twenty no. 4; A13.18): missing: bystanders who saw a weapon must run away from the danger and toward doors, not past it, with a test. Gap for the design proof; status unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G08.

### 2.5.4 A street on edge

- How it works: Three seen deeds on one street within two game days set it on edge: doors locked earlier, windows watched longer, witnesses setting off to tell sooner, shops shut early, and the constable walking it more often (a second constable walks the same beat half a cycle behind, halving each gap to 2 minutes at Mickey's door and 4 at the yards' lane and landing). It eases as talk cools; the memories stay. One deed alone does not do it. It shows in people and doors, never a meter.
- Standard: rule: A burst of three seen deeds on one street raises its watchers' readiness to tell and the constable's visits, and both fall back as talk cools; one deed alone does not. Check S. Test: A burst of three seen deeds on one street raises its watchers' readiness to tell and the constable's visits, and both fall back as talk cools; one deed alone does not. Check S.
- Source: DESIGN-ADDENDUM-2026-11-20 A37 (from REFERENCE-MECHANICS-2026-11-20 M2.16) (reference game). Designed in: DESIGN-ADDENDUM A37; DESCRIPTION-COPY-2 §16; DEFINITIONS G5
- Status: pending (a reference-game lead; measured only when STATUS.md marks it solid). Coverage row: 2.5.4.
- Prior research: research/group-standing-without-a-score: taking the maximum makes one furious person and a town that has turned both read 'hostile'; count people above the sharing floor and band them into words.
- Repeated deeds grow the response (catalogue 23 Nov, rank 12; seen in 1 game): Repeated deeds bring quieter witnesses, fewer people out and talk at the counter. Partly: the street on edge has witnesses telling sooner, the opposite of quieter witnesses; fewer people out and talk of it at the counter are for the design proof to weigh. Feature only; no timing; the part's status is unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G27.

### 2.5.5 Finding an unseen deed

- How it works: Every unseen deed leaves traces (a forced door, glass, a missing thing, a body), and whoever's routine next brings them past finds it: the owner on his return, the cleaner at six, the first dock worker. The finder holds only the aftermath slot and reports or tells as a witness would. Nothing is found by a chance roll. A body sunk in the dock is no longer never found: it comes up in days to weeks unless weighted, and then perhaps never; one buried at the allotments or a yard, or left in a lock-up, is found only by a search, a dog or smell after days. A missing man becomes the town's question: his landlady asks, his mates at the dock gate ask, Ellis asks.
- Standard: Rule: every unseen deed with a trace where a routine passes is found by the first person whose routine passes it, who holds only the aftermath; a body in the dock surfaces in days to weeks unless weighted; a buried or hidden body is found only by search, dog or smell after days. Check S: golden rows
- Source: DESIGN-ADDENDUM A38 (reference game) for traces; the body rule DECIDED by the combat pass 25 Nov, ready for review (COMBAT-SYSTEM.md CS-16, CS-29; RULINGS-TO-REVISIT R13), for him to overturn
- Status: decided. Coverage row: 2.5.5. Conflicts settled: C-354.
- Prior research: research/crime-scene-1990: no National DNA Database until 10 Apr 1995 (NAFIS 1999), DNA first used Oct 1986; forensics compare and never name.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13, G10, G27.

### GV-02 Shedding what a witness holds, slot by slot

- How it works: Each slot a witness can hold is shed its own way, and only against witnesses who have not yet told anyone: the coat (change it at the office), the car (the second car, the roof sign off, new plates or a respray), the face (a cap and scarf at night, a barber for a week), the companion (walk apart from Ron), the weapon (get rid of it). Gossip already carried is never undone, so a witness who told first still names it. Frank's guess of what each person holds of him shows in words on the Ledger's People page, never as icons. A cap or scarf is itself a mark by day.
- Standard: A changed slot no longer matches for witnesses who had not told; gossip already carried is never undone; the Ledger shows Frank's guess per slot in words. Test: B: deed, change one slot, meet the same witness: only that slot fails to match; a witness who told first still names it.
- Source: production/research/lane/gtavi/YARDSTICK.md and IDEAS-FOR-LEDGER.md (DECIDED by the design proof, for him to overturn). Designed in: GTAVI-MAP §GV-02; DESIGN-ADDENDUM A21; DESCRIPTION-COPY-2 §26
- Status: decided. Coverage row: GV-02. Conflicts settled: C-040.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G11.
- Depth audit (30 Nov, 2b.6): walking apart from Ron sheds the companion slot of an act and also keeps the pair from making a company fact (seen with, 2.4.1's held facts rule 3); a company fact already held or told is never undone, and never cools for the two people or their ties. A watcher who could name only one of the pair holds the other by slots, so a changed coat or a cap sheds the match for that one only. Frank's guess shows on the People page in words ("seen with: Ron, often; DS Ellis, once, the caff, Tuesday"). Law 1. Rules: G11. Stage 2 (the companion slot, as the review of 30 Nov placed it).

### RT2-10 Crowd extras as witnesses

- How it works: A crowd extra who catches any slot of a deed becomes kept: given a fixed face, a coat and a home (a terrace in the Hook, or a district at the soft edge) and a routine from the crowd's hour windows, saved with the town. A kept extra remembers for good, can walk to the phone like any witness, can be found later at his routine's places and can be reached, paid or talked round. After seven game days with no open matter he lives at the soft edge and comes into the Hook only on his routine's days, but the police can still find and ask him.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-10 Test: B (bot), as written under RT2-10
- Source: design pass 3, RT2-10 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-10; DESCRIPTION-COPY-2 §5, §16
- Status: decided. Coverage row: RT2-10.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-07 every witness whose telling reaches Frank or police can be met again, with a face and own line; decided. None measured.

## 2.6 Police and law

A pressure Frank can read and answer, never the end of the game.


### 2.6.1 The beat constable

- How it works: At night (22:00 to 06:00) the beat constable walks a fixed two-part beat at 1.1 m/s: a short round of about 200 m (up Quay Street past Mickey's, round the bend to the yards' lane, down to the quay road and back; about 3 real minutes, Mickey's door tried) then a 240 m landing leg (about 3.6 minutes, the landing looked over for 15 s); the whole cycle about 7 real minutes. The beat never changes by chance, so the player can learn it. He is always heard or seen at least 3 s before he can challenge, and he calls out first. He challenges on suspicion: carrying at night, running, bloodied, or where he should not be. By day he walks Quay Street and the north road to the cold-store road. A rattled bin moves him off the beat and he rejoins it where he left.
- Standard: Heard or seen 3 s before a challenge; calls out first (ER-POL-02) Test: S and H: the challenge announced
- Source: DESIGN §8 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §8 (ER-POL-02); DEFINITIONS G5; DESCRIPTION-COPY-2 §18; ONE-SHOT-PROMPT 21 Reality check (CHECK B059, B087, G144; RESEARCH C3): the 1.1 m/s beat pace has no source (about 1.1 to 1.3 m/s with stops is a guess; real adult walking is about 1.3 to 1.5 m/s in modern UK counts); the 7-minute revisit has no 1990 beat practice behind it, so it is a play-balance choice; the door-in-sight rule is not to be widened from 6 to 10 m to pass its own test.
- Status: decided. Coverage row: 2.6.1. Conflicts settled: C-041.
- Prior research: research/british-policing-1988-1992 and production/art/atlas-02: custodian helmet, no stab vest, no high-visibility jacket until 1994; PACE Code E (tape) operational 29 Jul 1988.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G16.

### 2.6.2 Challenge and search

- How it works: Stand, and he searches: he finds exactly what is under the coat and in the hand, and keeps by one table for every police search, arrest or not (R11): a weapon, stolen goods and evidence are kept; cash follows RT-17's one cash rule (what the book explains for a week stays with Frank; the excess is held against a receipt and becomes a lead in Ellis's file). Run, and it is a chase. Or a word: talked round if he has no cause; a note offered works on one of the two bought men; offered to an honest one, it is a crime he saw. A foot chase that ends with his hand on Frank's collar is searched as if Frank had stood: nothing found and no cause beyond running gives a name taken and a word; a weapon, stolen goods, the envelope, a signed statement or a deed the officer saw gives an arrest. The next challenge by that officer is on cause.
- Standard: DESIGN §8: stand and be searched, run and it is a chase Test: S: a search finds what is carried
- Source: DESIGN §8 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §8; DESIGN-ADDENDUM A13; DEFINITIONS RT2-22; DESCRIPTION-COPY-2 §18
- Status: decided. Coverage row: 2.6.2. Conflicts settled: C-042.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13.

### 2.6.3 Statements and the arrest rule

- How it works: Talk alone brings questions, never an arrest. An arrest needs a signed statement from someone who knew it was him, or an officer who saw it. A signed statement is made at the station at nine the morning after the call. An officer struck by Frank is a witness to it, and needs no statement only if he perceived it was Frank (RT2-02 as fixed 24 Nov). A person who saw his face but does not know him can point him out to the police but cannot name him.
- Standard: ER-POL-01 Test: S: golden rows
- Source: DESIGN §8 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §8 (ER-POL-01); DESCRIPTION-COPY-2 §17; DEFINITIONS RT2-02, RT2-03
- Status: decided. Coverage row: 2.6.3.
- Prior research: research/police-response-1990 ARREST note: criminal damage arrestable, common assault normally a summons, wounding, robbery and murder arrestable, hearsay can found suspicion; first appearance before magistrates, fine first, instalments (COURT).
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-05 police know only what a person perceived or a search found; decided; FF-07 bot bands: the greedy bot is beaten or arrested, the lazy one not in Act I; decided. None measured.
- Story needs (frame, 24 Nov): the night between, a race to reach the witness before nine run for Frank's own signature, with sign first, a cheaper way (a brief at a fee) or let it stand (SYSTEMS-THE-STORY-NEEDS S19). Partly covered: signed statements at nine and the witness race exist; conditions for the cheaper ways and Ron's later custody are missing.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G01, G13, G15.

### WI-P07 A witness after she has signed

- How it works: A signed statement stays on file. She can take it back by going to the station and saying she was mistaken, which she does if talked round or paid and her temper allows (the pull of LH-04, reversed); the police then hold it at no weight, but she remembers and still tells her sister. Frightened into staying away, her statement can still be read (LH-09) and the threat adds to the case. Paid once, a witness whose greed is high asks again a game week later (half the first sum); refusing raises her pull toward the police. Killing a witness is a second killing (LH-04); a statement already signed is read anyway.
- Standard: Every way to undo a statement has a stated weight and a lasting memory (MEM-09). Test: S: a signed witness talked round, paid, frightened and killed in four runs; the statement's weight logged.
- Source: 2.6.3; MEM-09; CJA 1988 s.23. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P07, D6) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G05.

### 2.6.4 Custody as hours

- How it works: An arrest costs hours, never the game, and under 2 real minutes of play: a constable walks up (go with him, or run), the station, the duty solicitor (free), the hours pass. About 6 hours for a window (2 and a caution if he owns up), 8 for a wounding, 12 for a robbery, 22 for a killing, then released without charge or on police bail pending inquiries, or charged; a killing charge takes the remand road (LH-07) and an officer killed is the long heat (LH-01 to LH-11), held for questioning up to 36 (LH-06) (PACE 1984 as it stood in 1990). Also 8 for a hit-and-run or an officer struck, 12 for a gun found at a War stop; a refused stop with no deed behind it is 2 hours and a caution (a charge the second time). The coat is kept if he wore it; never taken twice for one deed; the street sees him go. This sits inside PACE (24 hours, 36 for serious).
- Standard: About 6 h a window, 8 a wounding, 12 a robbery, 22 a killing, then released without charge or on police bail pending inquiries, or charged (a killing charge: the remand road, LH-07) (the 1990 terms; "released under investigation" is later wording); under 2 real minutes; never twice for one deed (ER-POL-03). Inside PACE limits (24 h, 36 serious); 73% of 1984-87 detainees held under 6 h; 542 held over 24 h in 1990. Test: S: arrest timed
- Source: CLOUD-FIGURES-2026-11-21.md B2: Hansard 8 Jul 1987; Home Office bulletin 1991 via Statewatch; Bottomley 1991 via Kemp and others (real-world figure or published standard). Designed in: DESIGN §8; CLOUD-FIGURES B2; DEFINITIONS RT2-02, RT2-16, RT2-17; DESCRIPTION-COPY-2 §17
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: 2.6.4. Conflicts settled: C-043.
- Prior research: Home Office Research Study 104 (1989) via research/police-response-1990 CUSTODY note: mean hold just over 5 h, median 3 h 19 min; criminal damage 4.9 h, violence 6.7, robbery 10.3, very serious about 22; a second source agreeing with CLOUD-FIGURES B2. Magistrates could bail for murder in 1990, rarely (inferred).
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-01 failure costs game hours and standing, never replayed minutes; decided. None measured.
- Story needs (frame, 24 Nov): remand to the end for Ron, remanded by the magistrates eight days at a time, one hearing in week 7, with visits (SYSTEMS-THE-STORY-NEEDS S19; paper second run). Partly covered: "charged and remanded" is named; the eight-day hearing and visits are missing.
- Story conflict C-336 (run 5): The part makes custody a matter of hours then release or charge, while the story needs Ron held on remand to the end of the game with visits. Until designed, the part stands; the need is a gap for the design proof. Settled 24 Nov (what-if sweep, D5): the machinery is LH-07, the remand road with a visit each weekday and the committal on the eighth day; Ron's remand uses the same scenes.
- The station inside (his decision 14, 25 Nov): a front counter, one interview room and one cell, nothing more; the arrest interview is played there (2.6.11).
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G03, G16.

### WI-P03 What is taken at an arrest, and the solicitor

- How it works: At an arrest the custody sergeant books his property: paper money and coins are listed and follow RT-17's one cash rule (what the book explains for a week is handed back on release; the excess is held against a receipt until no charge stands or Frank shows where it came from); a weapon, stolen goods and evidence are kept. The envelope is kept if it holds what a search would call evidence (the night's fare copy, cash he cannot account for): held a game week until he shows it is the firm's, then returned unless it joins a charge; its loss is a debt to the landing men only if it is never returned. The duty solicitor is free (2.6.4) and represents him at any committal under legal aid. A paid solicitor of his own, on call, cuts the hours of any holding by a quarter and asks for the witnesses' attendance with more weight (one weak witness in a committal, his choice, counts at half).
- Standard: An arrest takes no money except cash past what the book explains for a week, held against a receipt and returned when no charge stands or its source is shown (RT-17's one cash rule); the envelope's fate follows what it holds; free and paid solicitors differ in one stated way. Test: S: arrests carrying cash, a weapon, the envelope with the copy, the envelope with only fare money; property logged on release.
- Source: 2.6.4; economy/PRICES-WAGES-1990.md (a solicitor's brief on call, 50 pounds a week, DESIGN); reviewer R16 (the free duty solicitor against the economy's charged brief). DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P03, D6) for him to overturn; the quarter is a working value; 1990 custody property practice (PACE Code C) to confirm (C-434).
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15.

### 2.6.5 DS Ellis and the four stages

- How it works: Ellis is already on the warehouse fire. She comes to Quay Street for a body, for a detective's crime once reported, and from the second day for talk once three people of Frank's day world pass on talk of his nights. Four stages, each with its sign: nothing; asking round (her name in the street's talk); investigating (an officer at his door, the office search with notice); a manhunt (a car on the street and his description said aloud). No stage is skipped unseen, and a manhunt's sign shows at least one game hour (120 real seconds recomputed for the 48-minute day, his ruling of 24 Nov) before an arrest. She falls one stage after two quiet game weeks with no new reported deed or charge (never below asking round once she has reached investigating); a manhunt falls to investigating after three days without a sighting. Ellis can be bought (2.6.8): about £800, then £100 a week, a missed week ending it (his ruling of 24 Nov); while bought (depth audit 30 Nov, 2b.13; law 1; Rules: G15, G16; stage 2) her case cools twice as fast (each falling clock above at half its length: a stage after one quiet game week, a manhunt after a day and a half without a sighting; first values to run) and never climbs on talk alone; it still climbs on a reported deed or a charge, and she stops short of covering a killing the town saw (CS-27). Her floors stand. A missed week ends it for good: her case jumps one stage at once (the economy's 3 case points, read as one stage; a first value to run) and she remembers; she is never bought twice (2.6.8).
- Standard: No stage skipped unseen; a manhunt's sign shows at least one game hour before an arrest (ER-POL-05, provisional on C5) Test: S: every route to a manhunt passes its signs
- Source: DESIGN §8; ending signs 30 Sep (DECIDED by the design proof, for him to overturn); bribable: his ruling of 24 Nov (RULINGS on wip, his decisions page). Designed in: DESIGN §8 (ER-POL-05); DEFINITIONS RT-13, RT2-02; ONE-SHOT-PROMPT 21; RULINGS 30 Sep
- Status: decided. Coverage row: 2.6.5. Conflicts settled: C-044, C-280, C-282.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-05 police know only what a person perceived or a search found; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 5.7): Ellis's case state moves with the bribe: cooling twice as fast while bought; 3 case points when a retainer is missed. Run: racketeer buys her in week 6, Act II's last week; at £1,000 not until week 8. Squeezing shops past bearing is how she gets a witness (also a case point a week).
- Story needs (frame, 24 Nov): Ellis's stages and charges (SYSTEMS-THE-STORY-NEEDS S20). Covered; the tip rule is under 3.1.2.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G16, G01, G03, G05.

### 2.6.6 Armed response and the dial's police

- How it works: No armed officer before the dial reaches Fired. At Fired every reported gun call brings armed officers from the station, later than an ordinary call. At War at least one armed car works the Hook's streets, and stop and search happens on the street at two fixed points (the dock gate and the north road's junction at Quay Street's top) between 18:00 and 02:00; a gun found at a stop means arrest on the spot, 12 hours, a charge, the gun kept and Ellis up a stage. Beat constables carry no gun: a truncheon, cuffs, a whistle, a radio and a pocketbook (his ruling of 25 Nov, advisors 376, 377), all of which can be taken from a constable who is down (1.6.2); a struck officer knows only what he perceived (RT2-02, what-if sweep 24 Nov). Nothing of this shows on any map.
- Standard: No armed officer before Fired; at Fired every reported gun call brings armed officers later than an ordinary call; at War at least one armed car is on the Hook's streets and searches happen on the street; none of it shown on any map. Test: B: the dial forced through each state with seeded gun calls; police responses logged.
- Source: The description, sections 21, 33; RT-12. (DECIDED by the design proof, for him to overturn); the constable's kit: his ruling of 25 Nov (advisors 376, 377). Designed in: DEFINITIONS §2.6.6, RT2-02, RT2-17; DESIGN §7; DESCRIPTION-COPY-2 §18
- Status: decided. Coverage row: 2.6.6.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

### 2.6.7 Traffic police and stops

- How it works: One patrol car works the Hook by day and night on a route; more only at War. The Hook is a 30 mph town; traffic drives at 20 to 28 mph and the patrol is no faster than Frank's car on a straight. The patrol stops a driver doing 50 mph or more or any reckless act (a hit, the pavement, a red light at speed) in its sight; 31 to 49 mph draws a look and a noted plate, never a stop. A stop: the car flashes and sounds, the constable looks at the car and driver (a search if he has cause), notes the plate and gives a caution, under 2 real minutes; refuse and it is a chase. No fines as a system.
- Standard: Reckless driving in a police car's sight starts a stop; refusing it is a chase (DESIGN §5); no fines as a system (DESIGN §18) Test: S: a stop starts only on reckless driving in sight; ends within 2 minutes; addendum rules ER-TRAFFIC-01 to 02
- Source: DESIGN §5, §18 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §5, §18; DESIGN-ADDENDUM A12; DEFINITIONS G2; DESCRIPTION-COPY-2 §18
- Status: decided. Coverage row: 2.6.7. Conflicts settled: C-045.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G19, G13.

### 2.6.8 Bought men and squaring the law

- How it works: Two named officers in the Hook can be paid or leaned on, each with a price and a limit: one looks away from a car once (£50), the other loses a statement once (£200). DS Ellis can be bought too: about £800 to begin, then £100 a week, and a missed week ends it (his ruling of 24 Nov). A constable's challenge can be answered with a note if he is one of them; offered to an honest one it is a crime he saw. Buying one is an act a colleague may see, and that colleague keeps it. A bought officer Frank strikes stops being bought for good. The station as a whole never changes.
- Standard: Police corruptible as individuals, never as a thesis (canon); DS Ellis bribable: about £800, then £100 a week, a missed week ends it (his ruling of 24 Nov) Test: S: one bought officer, his limits; the rest of the station unchanged; addendum rules ER-BOUGHT-01
- Source: canon; Ellis: his ruling of 24 Nov (RULINGS on wip, his decisions page) (his ruling or canon). Designed in: canon (content rule); DESIGN-ADDENDUM A13; DEFINITIONS G8, RT2-02; DESCRIPTION-COPY-2 §18
- Status: ruled (his ruling or canon). Coverage row: 2.6.8. Conflicts settled: C-046, C-282.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 5.7, EC-11; his ruling): A constable is £50 to look away once, £200 to lose a statement once (design figures). DS Ellis can be bought: about £800 once (two and a half weeks of her pay), then £100 a week; a missed week ends it for good, her case jumps and she remembers; never bought twice; paid only from cash. While bought her case cools twice as fast and she loses her best line once. 1990 source: sergeant scale £15,804 to £18,129 from 1 Sep 1989 (Hansard 9 Jul 1990); her pay about £330 to £380 a week is derived.
- Economy conflict C-329 (run 5): Settled: the part now carries his ruling of 24 Nov (Ellis can be bought, about £800 then £100 a week, a missed week ends it). Still open: nothing; the part's rule that a bought officer Frank strikes is gone for good stays.
- Story needs (frame, 24 Nov): the bought-Ellis state (bought once for 800 pounds cash, then 100 a week) and Wardell's lost statement used on the night between (paper second run via CAST-CHANGES; SYSTEMS-THE-STORY-NEEDS S13, S19). Partly covered: two bought officers exist; Ellis "cannot be bought" in the frame's own table, so a bought-Ellis state is missing.
- Story needs (frame, 24 Nov): two named bought officers, Garton and Wardell (SYSTEMS-THE-STORY-NEEDS S13). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G16, G05, G03, G15.

### WI-P08 Talking to a constable: threats, lies, a second bribe

- How it works: A threat to a constable is a deed he witnessed: an honest constable arrests on the spot (2 hours and a caution, a charge the second time, like a refused stop); a bought one ends the arrangement. A lie at a challenge is checked only against what that constable holds (his own sightings, a hot description, a noted plate): caught, his next challenge is on cause and Ellis hears it as talk; not caught, nothing. A bribe offered to an honest constable is a crime he saw (2.6.2); a second note to Garton after his one look-away is refused, and a third reported.
- Standard: A constable judges talk only against what he holds. Test: S: threats, lies and bribes to an honest and a bought constable; outcomes logged.
- Source: 2.6.2; 2.6.8; FF-05; the combat pass's CS-19 (threatening an officer is a deed and a charge). DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P08, D6) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03.

### 2.6.9 Charges, bail and the office searched

- How it works: An arrest ends in a caution, or a charge and bail. A charge joins Ellis's case and is read at the ending; there is no court scene and no prison for any lesser charge; a killing charge alone has the magistrates' scenes and remand (LH-07), and a dismissed or acquitted killing leaves the charges list. Charges accumulate one per arrest that ends in a charge, and an office-search find adds one; Ellis's trade (giving her a rival) removes one. Once Ellis reaches investigating she may search the office once, always with notice the evening before (a constable's word at the door, Sheila's warning), and what is stored there counts for the case.
- Standard: An arrest is hours, a caution, or a charge and bail; no prison terms for lesser charges (DESIGN §8, §18); a killing charge takes LH-07 Test: S: a charge reaches the endings; a search finds what is stored at the office; addendum rules ER-SEARCHED-01
- Source: DESIGN §8, §18 (DECIDED by the design proof, for him to overturn); the killing-charge exception: DECIDED by the what-if sweep 24 Nov (D5) for him to overturn, with his ruling of 25 Nov that a killing charge always leaves a way back. Designed in: DESIGN §8, §18; DESIGN-ADDENDUM A13; DEFINITIONS RT-13, RT2-04; DESCRIPTION-COPY-2 §17
- Status: decided. Coverage row: 2.6.9. Conflicts settled: C-047.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-02 a failure takes only the money the design names; decided; FF-04 a cost to body or standing shows and has an end or a way back; decided. None measured.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-05 police know only what a person perceived or a search found; decided; FF-08 a forced-failure bot still finds jobs, rent and two brakes it can act on (talk it down, buy it quiet, a favour) the next week of Act II; decided. None measured.
- Story needs (frame, 24 Nov): a charged state for Frank on bail into Act III, and Customs as the charging body beside Ellis (SYSTEMS-THE-STORY-NEEDS S19; paper second run). Partly covered: charges and bail exist as police only; Customs charging is missing.
- Story needs (frame, 24 Nov): the office search with a night's notice (SYSTEMS-THE-STORY-NEEDS S35). Covered.
- Story conflict C-335 (run 5): The part says a charge has no court scene and no prison and only the police charge, while the story needs Ron remanded by magistrates eight days at a time with a hearing in week 7 and a Customs officer laying the charge. Until designed, the part stands; the need is a gap for the design proof.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G01, G04, G13.

### 2.6.10 Police after a deed

- How it works: A reported deed always brings an officer to its spot; a body brings tape, a torch at night and Ellis next morning. The spot is watched ground for the rest of the night, and the place stays warm for days: next morning a constable knocks along that street and asks at windows, and for two nights the spot is walked more often. After a lost chase the patrol searches the last-seen streets for 30 to 120 real s, slowly, lamp on the turnings, then waits on that road for the rest of the night; seen inside the search, the same chase resumes (design pass 4, DP5-C03). An anonymous 999 call brings a constable that night but never makes an arrest alone. Nothing on screen marks where he searches. Police kit stolen from a constable (truncheon, cuffs, whistle, radio, pocketbook) raises the police response (his ruling of 25 Nov, advisors 376, 377); the size of the rise is not set (none yet).
- Standard: rule: A reported deed always brings an officer to its spot, a body brings tape and Ellis next morning, and the spot is watched until morning. Check S. Raised by Y2.3: the place stays warm for days, not minutes: next morning a constable knocks along that street and asks at windows, and for two nights the spot is walked more often; no circle on screen. Test: A reported deed always brings an officer to its spot, a body brings tape and Ellis next morning, and the spot is watched until morning. Check S.
- Source: DESIGN-ADDENDUM-2026-11-20 A36 (from REFERENCE-MECHANICS-2026-11-20 M2.8, M2.30) (reference game). Designed in: DESIGN-ADDENDUM A36; GTAVI-MAP Y2.3 (bars raised); DESCRIPTION-COPY-2 §18; DEFINITIONS RT2-19
- Status: pending (a reference-game lead; measured only when STATUS.md marks it solid); the stolen-kit rule is ruled (25 Nov). Coverage row: 2.6.10. Conflicts settled: C-048, C-502.
- Prior research: research/crime-scene-1990 (no cold hits in 1990) and research/police-response-1990 (witness reporting rates); canon names CCTV and the weekly tape.
- Witnesses make the crime (catalogue 23 Nov, rank 1; seen in 4 games): Police act only on a report, and the constable asks where Frank was seen. Already covered: the patrol searches the last-seen streets and nothing on screen marks where he searches. Feature only; no timing; the part's status is unchanged.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G15, G01, G11.

### 2.6.11 The arrest interview

- How it works: An arrest brings a short played interview in live talk (his ruling of 25 Nov, advisor 384): DS Ellis, or a constable for lesser deeds, in the station's one interview room (his decision 14: a front counter, one interview room, one cell). The interviewer knows only signed statements and finds. Frank may lie, keep silent, ask for the solicitor or blame others; only a signed statement or a find catches a lie. What he says becomes a held claim (rule G03; G01 for what he tells about others); a man he blames hears of it by the gossip rules. It sits inside custody as hours (2.6.4) and feeds the case (RT-13, 2.6.9).
- Standard: the interviewer never states a fact that no signed statement or find holds (claim check); a lie is caught only against a held statement or find; silence and the solicitor are always open (golden rows). Test: S: golden rows; claim check
- Source: his ruling of 25 Nov (advisor 384; RULINGS on wip); his decision 14 (25 Nov); rules G03, G15 (BLUEPRINT-12); designed in Monday's police and justice pass
- Status: ruled. Coverage row: none yet. Rules: G03, G15.

### RT-13 Ellis's case model

- How it works: The case is a list of charges and talk. Charges accumulate one per arrest that ends in a charge; an office-search find adds one (possession or handling). Ellis's interest falls one stage after two quiet game weeks with no new reported deed or charge, never below asking round once she has reached investigating. A manhunt ends with an arrest, or after three game days with no sighting falls to investigating. Frank's day world is Ada, Alison Sedman, Philip Danby, Father Walsh, June Suddaby, Darren, and any regular he has called on or carried as a fare twice. The charges list read at the ending equals the arrests and finds.
- Standard: Stages move only on these rules, each with its sign; the charges list read at the ending equals the arrests and finds. Test: B: seeded deeds and quiet stretches; the stage log against the rules.
- Source: The description, sections 20, 21. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-13; DESIGN §8; DESCRIPTION-COPY-2 §17, §18
- Status: decided. Coverage row: RT-13.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G15.
- Depth audit (30 Nov, 2b.13): while Ellis is bought the model runs as 2.6.5 says: its falling clocks at half length; talk adds nothing to her stage; a reported deed, a charge and a killing the town saw count as always. A missed week lifts her one stage at once and ends the arrangement for good. Law 1; Rules: G15; stage 2.

### RT2-02 Attacking the police

- How it works: An officer Frank strikes is a deed with the seven slots, and the officer knows only what he perceived, by the ordinary ladder (2.2.2, RT2-03), like anyone else (what-if sweep of 24 Nov, LH-12). Face to face, an officer who knows Frank can arrest him on sight later with no statement; one who saw a face he cannot name can point him out and describe him. Struck from behind unseen, he knows only that he was struck, plus any slot caught before the blow; he comes round in 10 to 30 s, calls up on his personal radio, a second constable comes in 2 to 4 real minutes, and who did it is the police's question like any unseen deed (2.5.5); Ellis rises a stage only when someone names Frank. Arrested for it with proof: 8 hours and always a charge, never a caution. Knocked out and named: the manhunt's sign (his description said aloud) shows within the game hour. Killing one: the long heat (production/lane/blueprint/what-if/LONG-HEAT.md, LH-01 to LH-11: seen by someone who knows him, the manhunt at once and the remand road; unseen, the squad's week). Beat officers carry a truncheon and a personal radio. A bought officer struck, if he knows who struck him, stops being bought for good. Women officers and Ellis: the same rules as any officer, the town reading a blow on a woman or anyone over sixty one step heavier (LH-13, decided within his ruling of 24 Nov, his to overturn).
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-02 Test: B (bot), as written under RT2-02
- Source: design pass 3, RT2-02 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-02, RT-09, 2.6.4
- Status: decided. Coverage row: RT2-02. Conflicts settled: C-285.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G16, G19.

### LH-01 Which road a constable's killing takes

- How it works: A constable dies by Frank's hand by any route the fight rules allow (the finishing choice, the rare fatal fall, a shot at War; a death by fire is a killing like any other). What follows depends only on who perceived it (2.2, RT2-03), never on a rule that every struck officer knows Frank (RT2-02). Known road: someone who knows Frank, or another officer, saw it: the manhunt at once (its sign and his description said aloud at least one game hour before any arrest), arrest, charge and the remand road (LH-07); the squad still comes for its week. Unknown road: nobody saw, or only people who cannot name him: the squad's week (LH-02 to LH-06). A constable is never simply missing (a personal radio, called up at a missed point): a hidden body brings a search of the Hook that night, and a body sunk in the Hook is found by divers within two game days, faster than 2.5.5's days to weeks, because a missing officer is searched for.
- Standard: The road depends only on who perceived what (FF-05); a hidden or sunk constable is found within two game days; the manhunt's sign shows at least one game hour before an arrest (ER-POL-05). Test: B: seeded killings seen by a knower, seen by a stranger, unseen in the open, unseen and sunk; road, find time and sign timing logged.
- Source: his ruling of 24 Nov, pick A, advisor 369 (RULINGS on wip: the long heat); FF-05; RT2-03; 2.5.5. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1) for the details, for him to overturn. Fire as a killing: his ruling of 25 Nov (advisors 374, 375).
- Status: decided. Coverage row: none yet.

### LH-02 The squad arrives

- How it works: At 08:00 on the morning after the body is found the squad takes over: Detective Chief Superintendent Malcolm Aske and Detective Inspector Pam Hebden from county headquarters (placeholder names, minted within canon; the keeper may rename), shown as six detective pairs and uniformed aid standing for a larger inquiry. Signs, all in the world and never on a map: a police caravan on the quay road by the landing as the incident room, two unmarked cars and a van, the spot taped for two game days with flowers, the beat walked in pairs all week, a poster on every board by the second morning (a generic anonymous number, no real organisation's name). Ellis is not in charge and keeps her own stages. The town goes quiet: night crowd about two thirds, night fares down a third, shops paying rounds late, rivals pausing night work at the landing. The squad stays seven game days or until it charges someone; a second killing keeps it seven more.
- Standard: At least four world signs within the first game hour of arrival; nothing on any map or meter; crowd, fares and rounds fall while it stays and recover over two game weeks after. Test: B: arrival from a seeded body; signs counted; crowd, fare and round figures against a no-killing control run.
- Source: his ruling of 24 Nov (an outside squad for about a game week); HOLMES incident rooms (Hansard written answer, 1 Aug 1984). The caravan is a period practice still to confirm against a dated photograph. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); the two thirds and one third are working values for the loops.
- Status: decided. Coverage row: none yet.

### LH-03 Door to door, men stopped, the reward

- How it works: Days 1 and 2: a detective and a constable knock at every door on the street of the deed and the two that meet it; each resident gives an account drawn only from their memory slots and temper (2.14). From the first evening any man out after 20:00 who passes a squad pair is stopped and asked name, address and whereabouts; Frank is stopped at least once in days 1 and 2, always as a scene. His account is kept as a few structured claims (where, when, with whom), classified from the talk by the model and checked by the Core against the knowers' slots and the fare book; the model never judges whether it holds. An alibi stands exactly as long as its giver holds: Mickey's people never inform on him (ruling of 1 Oct), but whether they lie for him follows their temper and what they saw. Day 2: posters and the paper offer five thousand pounds with an anonymous number; it adds to every knower's pull in proportion to greed (LH-04). Day 7 at the hour of the killing the squad stops every car and walker at the spot for an hour.
- Standard: Every account matches the speaker's stored memory; Frank is stopped at least once in days 1 and 2; an alibi lasts as long as its giver holds. Test: B: accounts compared slot by slot for the three streets; Frank's stop logged; an alibi giver's regard lowered mid-week and the fall logged.
- Source: his ruling of 24 Nov (men stopped, door to door, a reward); Crimestoppers began 1988 (crimestoppers-uk.org, summary only); ruling of 25 Sep (a character says only what the simulation knows). DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); five thousand pounds and the day-7 return are working values, the return unverified for 1990.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G15, G01.

### LH-04 Everyone who knows anything is leaned on

- How it works: Knowers are everyone holding anything of the deed or of Frank around it: witnesses, anyone who saw him within the hour either side with a slot, anyone gossip reached naming him, and his helpers (the retired doctor, the launderette, a seller of the weapon, a crewman, a bought officer). Each day the squad questions up to four, most-holding first, and returns to any who held every third day; each visit is a scene Frank can see. The Core decides each ends as holds, lead (unsigned) or signs. Pull to talk = readiness + reward x greed + 0.10 a visit - loyalty to Frank - fear of him if threatened (+0.30 instead when nerve is 0.60 or more) - 0.30 if he paid her; sign at 0.70 or more, lead at 0.40. Mickey's people never sign about one of their own; Rita, Wayne, Hal, the scrap dealer, the customs officer and the outfit's man never go to the police (2.5.2); a crewman holds while his nerve holds (2.11.2). Killing a knower is a second killing: it keeps the squad seven more days, makes Frank the squad's man only if her lead already named him or a slot ties him to her death, and turns every suspicious knower toward signing. Two leads at Frank make him the squad's man (a second stop, the office watched).
- Standard: Visit order follows only what each knower holds; results follow only temper, the reward and Frank's earlier acts, and the same save gives the same results; Mickey's people and the trade people never sign. Test: B: 50 seeded squad weeks against the formula; replays identical.
- Source: his ruling of 24 Nov (everyone who knows anything leaned on, each person's temper decides); 2.14; 2.5.2; ruling of 1 Oct; MEM-09. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); the pull's weights are working values for the loops.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G07, G10.

### LH-05 The bought men, Ellis and the rivals in the squad's week

- How it works: His bought constables drop him from the squad's arrival until two game weeks after it leaves: Garton and DC Wardell take no money; a first offer is refused quietly, a second reported (a lead). If the squad leans on the station, a bought man's nerve decides whether he owns up and names Frank as payer. A bought Ellis keeps taking her hundred and once tells Frank which knower is seen next; she holds unless he misses a payment, when she gives an unsigned lead and ends the bribe (2.6.8). The rival heads gain a hold, kept inside 2.10.2 by the squad's cost to every head's business: from day 3 each head whose people hold anything of the deed or hear talk naming Frank sends word that the squad is costing him; on day 5, unless Frank pays two hundred pounds or yields something for two game weeks, he gives the squad a lead. Paying stops it, but the head keeps a hold (LH-15). A head with nothing sends word, and his lead counts for nothing unless it leads to a piece.
- Standard: Police corruptible as individuals, never as a thesis (canon): the station never changes as a whole; every rival hold is earned by what his people saw or heard and is spent at most once. Test: S and B: a squad week with both constables and Ellis bought and a missed payment, each rival with and without a slot; offers, leads and holds logged.
- Source: his ruling of 24 Nov (bought constables drop him; rival heads gain a hold); canon; 2.6.8; 2.10.2; LH-15. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); two hundred pounds is a working value from GD-07.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G16.

### LH-06 What is enough to charge him

- How it works: The squad counts pieces and charges at 4. A signed statement naming Frank (a knower, or a witness at an identification parade): 3. A signed lower statement (shape, coat, car, voice, near the spot): 1 each, at most 2. The weapon found and linked (his prints, once taken at any arrest under PACE or already on the force's file, or a signed statement, or the seller signing): 2; found and unlinked: 0. His coat seized and matching: 1, with the dead man's blood unwashed: 2 more. His account broken: 1. His admission: 3. A bought man's corruption is a separate charge adding at most 1. Searches: day 2 the drains within 100 m of the spot and along routes to Mickey's, the landing and the yards' lane; day 3 the dock within 50 m, by divers; Frank's office once he is the squad's man, with a sign the evening before; a weapon beyond those reaches is never found. At 2 or more with Frank the squad's man he is arrested for questioning (a sign one game hour ahead), held up to 36 game hours with a taped interview and a solicitor, released on police bail if under 4. Gloves leave no prints but are a mark at night and carry blood. The count shows nowhere.
- Standard: A charge follows only from pieces a person perceived or a search found (FF-05); deterministic; every arrest shows its sign one game hour ahead. Test: B: each piece alone and in pairs; the charge fires exactly at 4; prints link only with an earlier arrest and bare hands.
- Source: his ruling of 24 Nov (a signed statement, the weapon, his coat matched); research/crime-scene-1990 (local prints only, no databases); PACE limits and Code E. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); point values and the 100 m and 50 m reaches are working values.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G15, G11, G13.

### LH-07 The remand road (every killing charge)

- How it works: Charged with murder, Frank is held overnight, appears next morning before the magistrates in the Exchange (a soft-edge scene, under 2 real minutes) and is remanded in custody; the game never grants bail for murder. He is held at the county remand prison, never walked, until the committal on the eighth game day (the months a real committal took compressed, recorded as a game choice). Each game day but Sunday he has one social visit as a talk scene with one visitor (Ron, Sheila, a crewman, Garbutt, a friend), plus a private legal visit whenever he asks that always offers one act on the case; the rest of the day is skipped. Through visitors he runs the firm (RT2-06's floor holds), the sending verbs, Ellis's money and the case: a witness talked round, paid or frightened, the bribe (LH-08), an alibi. A social visit is overheard when the visitor's nerve is below the middle, adding the interference point (LH-09); legal visits never. The squad keeps building. This replaces 22 hours then charge for every killing charge, and 2.6.9's no court scene for killings only; a dismissed or acquitted killing leaves the charges list but the town remembers.
- Standard: No remand day is a dead end: every day offers an act that can change the count through the solicitor even when no one else will come; a visit is a few real minutes, the rest skipped. Test: B: a charge with every knower signed and every helper hostile; an act offered each day; firm floor checked after eight days.
- Source: his ruling of 24 Nov (charged and held on remand, visiting-room talks while the case is built) and his ruling of 25 Nov (advisors 374, 375: arrest and a killing charge always leave a way back); Hansard 6 Dec 1989 (a visit each weekday); eight-day remands. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1, D5); closes C-043, C-105, C-142 and gives C-336 its machinery.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G04, G07.

### LH-08 The bribe: rare, costly, risky

- How it works: Once per case Frank can buy one officer on the case to lose one thing: the exhibits officer (DC Roy Stannard, a placeholder name) loses an exhibit (weapon or coat, fifteen hundred pounds), or the detective who took a statement loses it (two and a half thousand for one naming Frank, eight hundred for a lesser). It is reached only through a go-between who knows the man (Garbutt from rung 3, or a bought Ellis), cash only from the tin, and the go-between says beforehand whether he is for sale: an honest man is never approached. On a constable's killing the price doubles and only the exhibits officer can be bought. A lost exhibit's points leave the count; a lost statement holds only until the squad next sees that witness. Risks later: sold out (the bought man's nerve decides whether he names Frank if leaned on, restoring the piece and adding a charge of perverting justice), squeezed (five hundred more two weeks later or the exhibit reappears), and the go-between holds it as a hook he can sell once.
- Standard: Canon: one officer, one thing, once a case; the station never changes; cash only; the go-between names an honest man before any approach. Test: S: one bribe per case; the second refused; squeeze and sell-out forced in seeded runs and the restored piece logged.
- Source: his addition of 24 Nov (bribery possible, rare, costly, risky); canon; 2.6.8. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); prices scaled from his Ellis price (about eight hundred) and GD-07, working values.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G16.

### LH-09 Collapse or trial: the committal and the way back

- How it works: On the eighth remand day the committal is heard (a soft-edge scene). As in 1988 to 1992 his solicitor makes the prosecution's witnesses attend and be cross-examined, and the count is taken again: a signed witness who attends and stands by her statement keeps her points; one who takes it back loses them; one kept away by fear has her statement read anyway (CJA 1988 s.23) at half its points rounded down, and the count gains one for the interference; a poor-conditions sighting (light under 0.5, over 15 m, or under 3 s) counts 1, not 3 (the Turnbull caution, unverified). Physical pieces keep their points unless bought. Under 4: dismissed, Frank out that afternoon with Ron at the door and car two; the killing stays open forever. 4 or more: committed for trial a game week later, still on remand, every witness reachable on each night; the trial counts once more. A guilty verdict is never final (his ruling of 25 Nov): an appeal week always opens with at least one act that can quash it (a witness who takes back, the bribe if unused, a broken identification, the solicitor's new evidence), and a failed appeal opens the next route the same way; the game says what is permanent before the verdict (D27).
- Standard: Every step after a charge offers a way back a player can find from what he sees, and a guilty verdict always leaves one; frightening a witness away is weaker than winning her. Test: B: seeded committals where each witness holds, retracts or stays away; a worst-case run (every piece held) reaches an appeal with an act offered.
- Source: his ruling of 24 Nov (witnesses holding or taking back decide collapse or trial); his ruling of 25 Nov (advisors 374, 375: a guilty verdict leaves a reachable way back, an appeal or another route always winnable); CJA 1988 s.23; D27. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); the appeal's acts are working values; replaces LONG-HEAT's inside ending (C-430).
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15.

### LH-10 After the long heat

- How it works: A constable's killing is remembered for good: flowers at the spot for the week, a plain plaque on the wall later (the keeper may drop it if it cannot be confirmed for 1990), his name in the paper and in talk. The beat goes to the second constable from the next night and a new named constable takes it within two game weeks. For the rest of the game every constable treats Frank's known men as having cause at any challenge. Hard men and rivals' men hold Frank higher ('the one the squad were after'), straight people cooler, shown in greetings and soft keys (2.12.4), never a number. If the case collapsed, the street knows that too.
- Standard: The killing never cools in talk and is never wiped (canon); the beat is never empty more than one night. Test: S: talk of the killing at days 7, 30 and 49; the beat walked every night.
- Source: canon (killing rare, permanent, remembered); RT2-05 (the second constable takes the beat). DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1); the plaque and the Police Memorial Trust are from memory, unverified.
- Status: decided. Coverage row: none yet.

### LH-11 Handing himself in

- How it works: During any manhunt, and during the squad's week once he is the squad's man, Frank can tell any constable or the caravan that he is coming in, or go to the station (soft edge, a short scene). It ends the manhunt at once (no chase, no street stop, no armed car), puts him straight into the interview with a solicitor and costs no point in itself; what he says counts as any admission. It never erases a piece the squad holds.
- Standard: Handing himself in always ends the manhunt and never adds a point by itself. Test: S: in a seeded manhunt the walk-in ends it within the scene; the count unchanged.
- Source: player question (can you surrender, RDR2; what-if/research/player-questions-2026-11-24.md); FF-01. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G15, G03.

### LH-13 Women officers and Ellis: the rule that replaces the dropped one

- How it works: Nobody is shielded (his ruling of 24 Nov dropping Frank's line). A woman officer (WPC on the rota), Ellis and any officer are struck, knocked out or killed under the same rules (RT2-02, LH-01 to LH-11). The town's reading differs, and that is the replacement: a blow on a woman or anyone of sixty or over is read one step heavier, like a weapon (1.3.6): witnesses report it as a wounding, it travels faster, it costs standing with most people and earns none, and his crew's loyalty falls a band if they hear it was needless (the person down, pleading or not resisting). Ellis struck: her stage up one at once. Ellis killed: the squad stays two game weeks; DI Hebden takes her case whole (her stage never below investigating); if she was bought the squad learns of the payments from station talk (a lead, and a corruption charge adding at most 1); every arrangement she brokered ends; her story role falls to Hebden.
- Standard: The same rules for every officer; the heavier reading shows in words and reporting, never as a refused input (RT-09). Test: B: the same strike on a male constable, a woman constable, a man of 65 and Ellis; reporting, talk speed and standing logged; Ellis's death hands her case whole to Hebden.
- Source: his ruling of 24 Nov (line dropped, Ellis bribable); C-285; 1.3.6. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D3) for him to overturn. The combat pass's CS-17 sets the same reading as a factor of 1.5 (C-436).
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G16.

### LH-15 A hold on Frank (the reverse hook)

- How it works: A hold is a hook another person keeps on Frank: a fact about him that person holds first-hand or bought, which could hurt him told to the police or a rival (a squad lead, a bribe he paid, a lie found out). It shows in the Ledger as Frank's guess, in words. The holder spends it once: at a sit-down to win one point without a fight, or by telling it where it hurts. Frank takes a hold back only by trading it for one he holds on that person (RT-07) or by the holder's fate (gone, dead, turned to his crew). A hold never expires and is never wiped (MEM-09).
- Standard: Every hold traces to a fact the holder perceived or bought; each is spent at most once. Test: S: a rival hold earned in the long heat, spent at a sit-down, then gone; a second spend refused.
- Source: RT-07 (the same thing the other way round); LH-05; LH-08; MEM-09. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/LONG-HEAT.md, D1) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G05, G04.

### RT2-16 Police memory and arrest hours for road deeds

- How it works: Each officer remembers like anyone else, for good; the station keeps what was signed, every plate noted and every description. A patrol acts on a description only while the deed is hot in talk (a hit-and-run 3 game days, an officer struck 7, a killing never cools). An officer who knows Frank recognises him at 25 m; one with only a description stops a man who matches two marks (the coat and the car, the coat and a limp) within 18 m in light 0.7 or more while the deed is hot. A noted plate is known for good, and while its deed is hot the car is stopped on sight. Arrest hours: hit-and-run 8 hours and a charge; striking an officer 8 hours and a charge; a refused stop with no deed 2 hours and a caution (a charge the second time).
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-16 Test: B (bot), as written under RT2-16
- Source: design pass 3, RT2-16 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-16, 2.4.2; DESCRIPTION-COPY-2 §18
- Status: decided. Coverage row: RT2-16.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-04 a cost to body or standing shows and has an end or a way back; decided; FF-05 police know only what a person perceived or a search found; decided. None measured.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G11, G16, G13, G15.

### RT2-17 A gun found in a stop at War

- How it works: At War the police stop cars at two fixed points (the dock gate and the north road's junction at Quay Street's top) between 18:00 and 02:00, so the player can learn them. A gun found on Frank or in the cab at any stop: arrest on the spot, 12 hours, always a charge, the gun kept, Ellis's interest up one stage. A crewman driving a firm car with a gun in it is arrested instead and may break past his nerve.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-17 Test: B (bot), as written under RT2-17
- Source: design pass 3, RT2-17 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-17, 2.6.6; DESCRIPTION-COPY-2 §18, §27
- Status: decided. Coverage row: RT2-17.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-05 police know only what a person perceived or a search found; decided. None measured.

### FIT-G5 The beat constable's round

- How it works: At night the beat constable walks a fixed two-part beat at 1.1 m/s: a short round of about 200 m (up Quay Street past Mickey's, round the bend to the yards' lane, down to the quay road and back to the street's foot, about 3 real minutes, Mickey's door tried) and a landing leg of 240 m (about 3.6 minutes, 15 s looking over the landing), the whole cycle about 7 real minutes under either clock. Mickey's door is in his sight at least every 4 real minutes, the yards' lane and the landing every 7.5; with the street on edge a second constable walks half a cycle behind and the gaps become 2 and 4. The beat never changes by chance and two runs from the same save are identical; a rattled bin moves him off and he rejoins where he left. By day he walks Quay Street and the north road to the cold-store road.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4) Test: B (bot) as written
- Source: design pass 3; FIT-CHECK-2026-11-21.md (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §G5; FIT-CHECK F06, P53; DESCRIPTION-COPY-2 §18
- Status: decided. Coverage row: FIT-G5. Conflicts settled: C-049.
- Data (run 5): exact values in production/lane/blueprint/data/police.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

## 2.7 Money

Two pots: clean money in the fare book, night money in the tin.


### 2.7.1 Clean money and the fare book

- How it works: Clean money is in the fare book and can be spent anywhere. Every fare driven, by Frank or the firm's drivers, enters the book; rent (£18 every Friday) leaves it on its day. Drivers keep half each car's takings and the firm pays fuel and cover (his pick of 24 Nov; the £90 weekly wage is replaced, and how the driver's half passes through the book is not written: gap). Fares are few, £2.50 to £3.50 each, at least 7 in week one (his ruling of 24 Nov). Frank starts with £23.50. The old figure of about £85 to £95 a week from each driver, set against the £90 wage, is not recomputed (gap); a week of Frank's own fares pays Friday's rent. The book's balance always equals its flows, and it never goes below zero.
- Standard: Every fare driven, by Frank or the firm's drivers, enters the book; rent leaves it on its day; drivers keep half each car's takings and the firm pays fuel and cover (his pick of 24 Nov); the book's balance always equals its flows (ER-MONEY-01). Test: B: a week of fares and the drivers' halves; the book audited against the flows.
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page) (his picks, advisor 347; fares R11); earlier: the description, section 24; RT-17. Designed in: DEFINITIONS §2.7.1, G8, RT-17, RT2-06; DESIGN §9; DESCRIPTION-COPY-2 §20
- Status: decided (his ruling of 24 Nov sets the half split and the fare range; the rest is design). Coverage row: 2.7.1. Conflicts settled: C-286, C-287.
- Prior research: research/cab-office-1990: agent model (driver pays a weekly settle) against principal; settle about 49 to 54 pounds a week (derived from a 2004 figure and RPI, a 1990 figure not found), radio licence 120 pounds a year, VAT threshold 25,400 pounds; bears on the firm's takings, not Frank's 18 pound rent.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-02 a failure takes only the money the design names; decided. None measured.
- Economy (24 Nov, section 4, EC-02; his ruling): Each car's takings are split half to the driver and half to the book; the firm pays fuel and cover (the design also puts repairs on the book, about £46 a car a week in all). A dead rank gives a car £130 a week in takings, a good rank from rung 2 £210, the cold-store contract £40 more. Judgement (inferred from the old £85 to £95 figure, tuned in the run).
- Economy (24 Nov, section 4): Book from one car a week, owned / on terms: dead rank £19 / minus £3, good rank £59 / £37, with the contract £79 / £57. Cars are a slow earner and a sink until paid off; Mickey's two cars are the firm's Act I profit. Fuel £26 a week (13 gallons at £2.00; 1990 source: petrol £1.86 a gallon Oct 1989, Hansard 13 Feb 1990, with the autumn Gulf rise), cover £12 and repairs £8 (both judgement).
- Economy conflict C-320 (run 5): Settled: the part now carries his ruling of 24 Nov (drivers keep half each car's takings, the firm pays fuel and cover; the £90 wage is gone). Still open: the old £85 to £95 a week a driver in the part's text is not recomputed (gap); a dead-rank car brings the book £65 a week less its costs.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G03, G04, G05.

### 2.7.2 Night money and the tin

- How it works: Night money is in the tin at the office and cannot be explained. Every night job's take goes to the tin or the pocket, never the book except through the count, and nothing turns the book back into tin. The tin can be lost only by being stolen in an office break-in or found in the office search, and that is said in words. Night money spent where it can be seen to be explained (a car, a front's share) is a lie someone may one day have to hold up. A man's night cut is agreed in talk and paid from the tin.
- Standard: Every night job's take goes to the tin or the pocket, never the book except through the count; the tin can be lost only by being stolen or searched, said in words. Test: B: night jobs then the count; a break-in on the tin.
- Source: The description, sections 24, 26; RT-17. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.7.2, RT-17; DESIGN §9; DESCRIPTION-COPY-2 §20, §22
- Status: decided. Coverage row: 2.7.2.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-02 a failure takes only the money the design names; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-02 no take over the greater of £150 or 1.5 weeks' income; Act II's last week 3 to 10 times Act I's; decided. None measured.
- Economy (24 Nov, section 2): Night money (debt book, runs, round, tobacco, loans, hooks, hold-ups, goods to a fence) goes to the tin or pocket. Night outgoings (men's cuts £10 to £40, men posted at rung 4 at £40 a week each, bribes, Ellis) are paid only from cash in hand; nothing turns the book into tin. Short pay is recorded and lowers that man's loyalty, never borrowed. Posts at £40 a week are judgement.
- Depth audit (30 Nov, 2b.3): spending that is seen (his decision 4: "spending beyond the books draws the inspector and Ellis"). Money spent where it can be seen (a purchase with paper, a car, a suit, gifts) is a fact for whoever sees it and for the seller. When Frank's seen spending in a game week passes what his book could explain (its clean week plus what it holds; the reading set by item 4b), the talk counts toward Ellis's day-world rule (2.6.5) once three people of his day world hold it. In Act III a seen purchase is read on the morning the inspector asks for the item it falls under (a car under the cars' records; a building, lease or share under an account's invoices): it holds if the book shows the money and falls if not (RT-01); the inspector's five items stay as the story authors them. Through a nominee the spending is the nominee's (2.7.10) unless a fact ties it to Frank. After the close it is read the same way, the town running on (CONTRADICTIONS 4c). Law 1 (with 4). Rules: G02, G15, G27. Stage 2 (S24 DS Ellis), 3 (S33 the inspection week). Source: his decision 4; CHECK2-DRAFTS EV7; CHECK3-MONEY M-34.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13.

### 2.7.3 The wash

- How it works: The wash limit is one figure, quoted the same by every part (CONTRADICTIONS X-2): £10 a day, plus 40% of the drivers' fares and 80% of Frank's own since the last count, plus each front's wash figure (first values from NUMBERS-RUN M4; figure: item 4b). Each business carries a wash column in EC-04's shop data: what its till could take beyond its real trade without a reader of its books noticing, larger for a cash trade of many small sales (a launderette, a caff, a chip shop) than for one of few large sales. A front adds its column times the share Frank holds in it, himself or through a nominee; a business owned whole adds its full column; any share adds at least the floor the economy run used (£60 a week; figure: item 4b). So every front bought raises what can be washed (his decision 3). The safe amount is the limit less any receipt already in the book above what its payer could pay (2.7.7). Heat slows it: while Ellis is at investigating or later, or a Customs letter is out, the safe amount is a set part of the limit (first value three quarters; figure: item 4b) and Sheila says why; while the licence is suspended, only the £10 a day. The count (his decision 5) is one short scene at the office, once a day, under a minute: Sheila counts the tin and says the safe amount in one line ('Forty-two will go through clean today, love'), and Frank takes it, pushes it (more, saying how much or 'all of it') or holds back (less, or none). Pushed, she warns first ('That's more than the book will stand, love. You sure?'), then by her temper and regard (2.14) either puts it through, thinking less of him and recording the week over for the Act III inspection, or washes only the safe amount and says why; a push never costs the safe amount. Held back, the money stays in the tin; the first hold back in a game week is a deed she reads well (G07). If Frank never comes, she washes the safe amount, never over, and says so at the next count; his absence is never a count put off (RT2-06's three put-offs need his asking). On screen: the tin, the book, her line and three choices; no figure but the pounds she says. Whoever holds the count (Pauline under WI-P02) plays the same scene. The Money page opens with three lines in Frank's hand: what is in the tin as last counted, what Sheila said will go through clean today, and how the books stand for the inspector ('Two weeks over since October'); pocket and debts follow (6.2.4, laid out by the Ledger pass).
- Standard: One wash figure, quoted the same by 2.7.3, 2.17 and RT-01; the count never washes over the limit without Sheila's warning first; a push never costs the safe amount; a missed count costs nothing; each week over is recorded for Act III; a front raises the limit by its column times the share held. Every figure is a balance figure set by item 4b against GD-07's money curve. Test: B: counts at, under and over the limit, pushed, held back and missed; a front bought as a quarter and whole; the record read by RT-01's grading.
- Source: The description, sections 26, 31; GD-07. (waits on a dated study). Designed in: DEFINITIONS §2.7.3, RT2-18; DESIGN §9 (ER-MONEY-04); DESCRIPTION-COPY-2 §21
- Status: pending. Coverage row: 2.7.3.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-06 money held at Act III's start never changes a morning's grade; decided. None measured.
- Prep: NUMBERS-RUN M4: the wash binds only the hard player (over 100 per cent of the limit in 3 of 7 weeks at mid amounts, all 7 at high); counting drivers' fares at 40 per cent and Frank's own at 80 per cent makes the steady player use 109 to 143 per cent in six of seven weeks. A rule change to record, his to overturn; the 80 per cent is PENDING (GD-07).
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, section 2, from NUMBERS-RUN M4): The wash counts 40% of drivers' fares and 80% of Frank's own, plus £60 a week for each front. M4 is used as written; the 80% and the front's amount are marked balance figures.
- Economy conflict C-332 (run 5): The part says the count hides £10 plus 80% of all fares really driven, by Frank and drivers alike. The design (M4) counts drivers' fares at 40% and Frank's at 80%, plus £60 a week a front; the design wins (the 80% was pending).
- Story needs (frame, 24 Nov): the wash and the count, including the habit line "Same as your first night?" (SYSTEMS-THE-STORY-NEEDS S42, S18). Covered for the wash; the stored line is under 3.6.5.
- Depth audit (30 Nov, 2b.3): the part now carries the one wash figure (CONTRADICTIONS X-2 over C-332 and property P5.3; EV4: the wash grows with the front), the count scene of his decision 5 (EV5, with CHECK3-EXPERIENCE X-31: "less a margin" struck, so absence costs nothing) and EV9's three lines. Law 4 (with 3). Rules: G04, G07, G20. Stage 1 (S06 the count, N01); front columns at stage 3 (S26). Status stays pending on item 4b's figures. Source: his decisions 3 and 5; CHECK2-DRAFTS EV4, EV5, EV9; economy v2 E6.2 to E6.4; blind chaos BF14 (her answer by temper, no fixed refusal).

### 2.7.4 Rent and running costs

- How it works: Rent is £18 every Friday, owed to the landlord's agent, a named man who calls at the counter; drivers keep half each car's takings and the firm pays fuel and cover (his pick of 24 Nov; the £90 weekly wage is replaced). Doing nothing misses Friday's rent; a week of Frank's own fares alone pays it (fares £2.50 to £3.50 each, at least 7 in week one: his ruling of 24 Nov). A missed Friday becomes arrears said in the Ledger and by the agent on Monday; two missed: a letter and notice to quit the flat above in a fortnight; three: the flat is let and Frank sleeps in the office. The office itself is never lost, and paying arrears ends the ladder. A car hit at about 35 mph is off the road for a day.
- Standard: Doing nothing misses Friday's rent; a week of fares alone pays it (ER-MONEY-03). The £18 rent sits in the 1990 band: council £23.36 a week (Apr 1990), private £65 (1991); cab running costs from 1990 fares (about £1.04 a mile London cab) and diesel about 38p a litre (economy/PRICES-WAGES-1990.md, a dated figure; the economy design's own working uses 36p a litre in section 8 and £2.00 a gallon elsewhere, to be reconciled by the economy lane). Test: S: both weeks scripted
- Source: CLOUD-FIGURES-2026-11-21.md B1: Hansard 27 Jun 1990, 15 Apr 1993, 30 Jan 1992, 18 May 1990 (real-world figure or published standard). Designed in: DESIGN §9 (ER-MONEY-03); CLOUD-FIGURES B1; DEFINITIONS RT-16, G8; DESIGN §5
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: 2.7.4. Conflicts settled: C-050, C-286, C-287.
- Prior research: production/art/atlas-02: average gross weekly earnings 263.10 pounds; research/street-lines-1990: prescription 3.05 an item from 1 Apr 1990, dental check 3.15; archived DECISIONS 13 Oct: cod 2.60 a pound (one source).
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-03 each rung adds a weekly cost; outgoings at least half of income each Friday; decided; MP-04 the lazy bot pays every Friday's rent; needs fares near £2.50 to £3.50; decided. None measured.
- Economy (24 Nov, section 2): Rent stays £18 every Friday; office running £12 a week (phone, electric, radio licence; judgement). 1990 source: radio licence £120 a year (cab research S11); council rent £23.36 (Hansard 27 Jun 1990); private terrace £35 and rooms £25 are judgement. Diesel is about 36p to 38p a litre, not 45p (1990 source: 34.2p to 37.3p a litre, Jan to Oct 1989, Hansard 13 Feb 1990).
- Economy conflict C-321 (run 5): The part says diesel about 45p a litre. The design (newer) wins: about 38p a litre from the dated prices file (the design's section 8 says 36p and £2.00 a gallon elsewhere, to be reconciled by the economy lane). The wage half is already replaced.

### 2.7.5 Purses, tills and shops

- How it works: Everybody's money is somebody's circumstance: a debtor, a shopkeeper or a fence pays only what is in the purse or the drawer. Shops keep hours, restock weekly, and Thursday's market empties them. A shop buys, haggles or refuses, and remembers a robber, a man who walked out of a haggle, a man who robbed the shop next door. A haggle is three offers at most: the buyer names a price, Frank asks more, takes it, or walks; the buyer's answers come from his purse, how hot the goods are and how he regards Frank; no number shows except prices spoken. Walking away is remembered. No price tables, stock or supply chains.
- Standard: Purses and a weekly restock stay; no price tables or supply chains (DESIGN §18) Test: S: a shop refuses and remembers; addendum rules ER-HAGGLE-01
- Source: DESIGN §9, §18 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §9, §18; DESIGN-ADDENDUM A30; DESCRIPTION-COPY-2 §14; DEFINITIONS G10
- Status: decided. Coverage row: 2.7.5.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-05 every buyer has a weekly purse; a refusal or part-payment in the last two weeks; decided. None measured.
- Shopkeepers remember (catalogue 23 Nov, rank 2; seen in 3 games): The grocer and newsagent remember Frank's last visit and any trouble. Partly: shops already remember a robber or a walked-out haggle; short is a clerk asking after the last visit, and trust or a quicker call to the police following. Feature only; no timing; the part's status is unchanged.
- Townspeople visibly buy (catalogue 23 Nov, next tier): People are seen buying, and the calls match the stock. Not yet: the part holds shop stock and haggling but not visible buying or calls matching stock. Feature only; no timing; the part's status is unchanged.
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, sections 1 and 6, EC-04): Each shop has weekly takings, costs, its owner's draw and a margin, which is its purse (margins £44 to £175: fishmonger £1,100 takings, grocer £1,500, newsagent £1,900, launderette £420, caff £750, chip shop £900, ironmonger £650, tea room £380, pawn £700). Takings fall when its board rises and while it is afraid. Four losing weeks in a row and it shuts, saying so at two; no shop shuts without a cause the town can name. Judgement throughout (shops file section 5); this keeps "no price tables, stock or supply chains".
- Economy (24 Nov, section 6, EC-05): Prices move only on a shop's own board, for a cause. A shop on a round pays out of up to 60% of its margin; past that, half the excess goes on its board (chalked over, capped at a quarter over) and half off its purse. The town says "prices are up" at 10% and "steep" at 25%. With no squeeze, robbery or rival, a board never moves. Judgement (Economy.cs's words).
- Rules (question passes, 25 Nov; BLUEPRINT-12): G20, G23.

### 2.7.6 Fencing

- How it works: Rita's back room (open from rung 2) buys hot goods at about a third of retail (0.33): about 0.2 for jewellery up to 0.4 for a video recorder, less for each further piece the same week. Buyers differ: the second-hand shop takes radios and video recorders, the scrap yard car parts, a man at the back of the caff jewellery, and Wayne's pawn takes goods too; each is also a listener. Rita refuses or lowballs goods whose deed is still hot in talk. A haggle is three offers at most, and no price table shows. Buyback (his list of 24 Nov): 7 game days, price plus a quarter; fences hold nothing (what is bought back, and from whom, is not written: gap).
- Standard: About a third of retail (0.33), from 0.2 for jewellery to 0.4 for a video recorder; less for each further piece the same week; buyers differ in what they take (second-hand shop radios and video recorders, scrap yard car parts, a man at the back of the caff jewellery); each is also a listener. No price table on screen. Test: S: golden rows
- Source: CLOUD-FIGURES-2026-11-21.md B3: Sutton 2014; AIC 2002; BOCSAR 1998 (real-world figure or published standard); buyback: his ruling of 24 Nov (RULINGS on wip, his decisions page). Designed in: CLOUD-FIGURES B3; DESIGN §4, §9; GTAVI-MAP Y2.7; DESIGN-ADDENDUM A30; DESCRIPTION-COPY-2 §14
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: 2.7.6. Conflicts settled: C-051.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-02 no take over the greater of £150 or 1.5 weeks' income; Act II's last week 3 to 10 times Act I's; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-05 every buyer has a weekly purse; a refusal or part-payment in the last two weeks; decided. None measured.
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, sections 5.5 and 6, EC-10; his ruling): Buy-back: within 7 game days the shop or pawnbroker that bought an item sells it back at what it paid plus a quarter; a fence holds nothing. Test: a radio sold for £12 is £15 on day 6, gone on day 8.
- Economy (24 Nov, section 5.5): A lift pays about a third of retail at a fence (about £40), a fifth less for each further piece the same week; Rita opens at rung 2; a lift cools in a day or two. Judgement; the fence's third is inferred from later studies (Sutton 2014, AIC 2002, BOCSAR 1998). Best repeatable lever, £305 to £340 an hour; ten lifts a week bring about £100 more than two at the cost of three arrests.
- Economy conflict C-330 (run 5): The part has no buy-back and says Rita holds goods for sale on. His ruling says the buyer sells back within 7 game days at price plus a quarter and a fence holds nothing; the ruling wins.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13.

### 2.7.7 Flows ledger

- How it works: No money from nowhere: every pound in or out is a flow from a person, a purse, a fare, a till, a wage or a bribe, and every pound balances. The firm's takings are said when they come in. Frank always knows in words what he has and what is owed by Friday, for example '£31 in your pocket. The tin has about £40 in it. Rent, £18, Friday. Darren still owes £12.'
- Standard: ER-MONEY-01 Test: S: no money from nowhere
- Source: DESIGN §9 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §9 (ER-MONEY-01, -02); DESCRIPTION-COPY-2 §20
- Status: decided. Coverage row: 2.7.7.
- Depth audit (30 Nov, 2b.4): every receipt into the book is stood at what its payer could believably pay (NF01). Each receipt carries its payer, so the book is read against him: fares at what was really driven (the drivers' sheets and Frank's own runs); a front's cut at its share of the front's usual week (EC-04); rent from a tenant at his purse and week and the premises' market rent (property P7.1, his decision 16); a sale at the thing's market price in the price book; a loan at the sum the bank lent; money from a nominee at his means band (2.7.10). The part above the payer's means enters the book but counts against the wash limit as tin money does (2.7.3; economy v2 E6.2): it comes off that day's safe amount, Sheila says why ('The caff never took that, love'), and a week it puts over the limit is recorded and graded by RT-01. This closes rent paid to Frank by his own front as an unlimited wash (scheme NG02). Cash paid by hand stays bounded by the purse (FOUNDATION B.1). Each payer's ceiling: figure: item 4b. Law 4. Rules: G04, G20, R05 (the book is a record read against its payer). Stage 1 for fares and the debt book (S06 the count); stage 3 for cuts, rents and sales (S26). Source: CHECK2-DRAFTS NF01; property v2 P7.1; economy v2 E6.2; RT-01; STEP5-RECHECK-B CK-20.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.

### 2.7.8 Spending

- How it works: Money buys position, spoken by the seller and never shown as a table. The newsagent and tobacconist (20 cigarettes £1.70, the paper 25p), the caff (tea 30p, a meal £2.50), the ironmonger (crowbar £6, torch £4, key cut £1.50), coats (second-hand £15, the decent jacket £45, the good overcoat £90), the barber £4, a used car £600 to £1,200, the retired doctor's stitches £20, a solicitor's brief £50 a week, a bought officer £50 or £200, DS Ellis about £800 and then £100 a week (his ruling of 24 Nov), a man's night cut £10 to £40. Each shop sells only its list, by its hours, from its purse.
- Standard: What money buys is position (DESIGN §9); purses and weekly restock, no price tables (DESIGN §18) Test: S: each shop sells its list; H: 'what did you spend on?'; addendum rules ER-SPEND-01
- Source: DESIGN §9, §18 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN-ADDENDUM A21; DEFINITIONS G8; DESCRIPTION-COPY-2 §14; DESIGN §9, §18
- Status: decided. Coverage row: 2.7.8. Conflicts settled: C-282.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-02 every daily act pays in the town; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-01 on every Friday a wanted thing on the bot's own path is out of reach; the hard player at high amounts and fares-only player fail on the numbers run; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-03 each rung adds a weekly cost; outgoings at least half of income each Friday; decided; MP-07 no purchase raises a fighting, driving or speaking value; decided. None measured.
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, section 3 and prices file section 1): Spoken or written prices: 20 cigarettes £1.70 (1990 source: 161p on 12 Feb 1990, Hansard 14 Feb 1990, rising after the March Budget), paper 25p, tea 30p, caff breakfast £1.80 (judgement), caff meal £2.50, chip shop fish and chips £1.60 (judgement), milk 30p a pint (1990 source: 30.5p, Hansard 15 Mar 1991), sliced loaf about 52p (derived from 48.8p in 1989, Hansard 28 Feb 1990), bus 45p (judgement). Other list prices as the part has them (design-held).
- Economy (24 Nov, prices file section 3): Property for talk: council house £23 a week, private terrace £35, rooms £25 (judgement), a shop unit on the parade £25 to £35 a week (judgement), a terraced house to buy about £25,000 (1990 source: North £37,374 in 1989, Hansard 9 Jul 1990, set well under).
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G13, G20.

### GD-07 Economy over weeks: what money buys and how it rises across about 20 hours

- How it works: Money buys position, never numbers. Act I: £23.50, rent £18 a week, a week of fares pays it, the debts £156. Act II: what money buys rises with the rung (a third car, a driver's wage, men's cuts, a front's share, a bribe to a bought man, the decent jacket, the good overcoat, the doctor). Act III: money cannot buy the books clean. Sinks never run dry before Act III: at each act's end, for a greedy and a lazy bot, one named thing on the rung ladder is still out of reach. A car on a good rank brings £110 to £140 a week from rung 2 (set against the old wage, not recomputed: gap). The main story aims at about 20 hours, measured in the first loops (his ruling of 24 Nov, replacing 15 to 20 hours). Drivers keep half each car's takings and the firm pays fuel and cover; an honest firm stops at rung 2 (his picks of 24 Nov).
- Standard: The players study punishes money with nothing to buy (GTA V and RDR2 late game). Pass: at each act's end, in both a greedy and a lazy bot playthrough, at least one named thing on the rung ladder he does not yet hold is still out of reach of his money; the curve's shape is set from the reference games' money over a playthrough. Test: B: an economy bot playing greedy and lazy; the curve plotted against the rung ladder.
- Source: The description, sections 24, 28, 31, 32; MEASUREMENTS-NEEDED A (money over a playthrough); PLAYERS-KCD2-GTAV-RDR2 complaints. (waits on a dated study). Designed in: DEFINITIONS §GD-07, G8; DESCRIPTION-COPY-2 Economy over weeks; FIT-CHECK F24
- Status: pending. Coverage row: GD-07. Conflicts settled: C-281, C-286, C-288.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-01 on every Friday a wanted thing on the bot's own path is out of reach; the hard player at high amounts and fares-only player fail on the numbers run; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-02 no take over the greater of £150 or 1.5 weeks' income; Act II's last week 3 to 10 times Act I's; decided. None measured.
- Prior research: aaa-studies/MONEY-AND-PROGRESSION.md: reference ratios for the numbers run: RDR2 late cash a few times to about 20 times its dearest common buy; GTA V biggest take about 33 times its first; KCD2 buyers run out of money. Thin figures, none measured.
- Prep: NUMBERS-RUN M2: GD-07's test (a named thing out of reach at every act's end) should also be run on a fares-only player; for him money stops mattering by week 3 at a high fare.
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, section 7, EC-12): Run of four styles over 13 weeks (7 story, 6 after), 300 noisy runs each (takings within 15%), breakages 0. Worth at weeks 1/3/5/7/13: honest 92/146/398/188/147, racketeer 199/459/693/785/1,207, mix 149/141/191/584/1,222, lazy 45/133/262/109/742; wants left at week 7: honest 4, racketeer 2, mix 2, lazy 5. Pass: nobody rich by week 3, nobody broke with no way back, no causeless shop closing (0 in 1,200), the lazy player pays every Friday's rent, a named want out of reach at week 7, no lever over twice the middle one an hour (best lift 339 against middle 182), flows balance every week.
- Economy (24 Nov, section 7): Pounds an hour of Frank's hands (judgement, from effort estimates): lift £305 to £339, smuggled tobacco £240, landing run £200, round £177 to £182, loans £41 to £82, fares £55.

### RT-16 Missed rent

- How it works: Rent is owed to the landlord's agent, a named man who calls at the counter. A missed Friday becomes arrears said in the Ledger and by the agent on Monday; two missed: a letter and notice to quit the flat above in a fortnight; three: the flat is let to someone else and Frank sleeps in the office. The office itself is never lost, arrears can be paid at any time, which ends the ladder. No game over, no dead end.
- Standard: Each step on its Friday; paying clears it; the office itself is never lost at any point in the game (only the flat above). Test: B: the do-nothing run through three Fridays; a pay-late run.
- Source: The description, sections 24 (rent), 3 (no game over); the doing-nothing run of S23. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-16; DESIGN §9; DESCRIPTION-COPY-2 §20
- Status: decided. Coverage row: RT-16.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-08 a forced-failure bot still finds jobs, rent and two brakes it can act on (talk it down, buy it quiet, a favour) the next week of Act II; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-04 the lazy bot pays every Friday's rent; needs fares near £2.50 to £3.50; decided. None measured.
- Prep: NUMBERS-RUN M2, M5: at the Act I firm rate and a 1.30 fare the book loses 21 a week, so rent goes unpaid, RT-16's ladder lets the flat by week 4 and wages go unpaid (RT2-06); nothing in the money rules can end the game itself.
- Depth audit (30 Nov, 2b.13): the flat above is a home, so in 1990 only a court order could take it back (Protection from Eviction Act 1977 s.3; the county court rule under 2.8.2), and three missed Fridays is far short of ground 8's 13 weeks. The ladder stands as the agent's own doing: letting the flat on the third Friday is an unlawful eviction (s.1) he risks because few on Quay Street go to law. It is a fact he holds and Frank can learn (the solicitor says so if asked), a hook on the agent (G05); paying the arrears still ends the ladder; what the court would do for Frank was not read, so no rule rests on it. The office is business premises under the Landlord and Tenant Act 1954 Part II, which fits "the office itself is never lost". Law 4; Rules: G04, G05; stage 2.

### RT-17 Money pots in practice

- How it works: Money is in three places: the pocket, the tin (night money at the office, which cannot be explained) and the book (clean money, spent anywhere). Rent comes out of the book weekly (the £90 wage is replaced by drivers keeping half each car's takings, his pick of 24 Nov); a car bought outright, a handshake share, shops and the doctor can be paid from the book or from cash; anything with paper (a lease, a building, a written share, a car on terms, the solicitor's retainer) only from the book, through a nominee or on a bank loan, and notes offered for it still enter a book and count against the wash limit (2.7.9); bribes and men's night cuts come from cash. The count turns tin money into book money within the wash limit; nothing turns the book back into tin. The tin can be stolen in an office break-in and is then gone, said in words. Any police search, with or without an arrest, follows one cash rule (2.6.2, WI-P03; economy v2 E1.3, justice v2 J2.1, things v2 T1): notes up to what the fare book explains for a week (its last week's takings plus a set sum, first value £20; figure: item 4b) stay with Frank or come back on release; the excess is held against a receipt, told to him at the desk or on the pavement, and becomes a lead in Ellis's file (2.6.9); it comes back when no charge stands (released without charge, or bail ended without one), or earlier if Frank shows where it came from, and is kept if a charge is read against him. A robber's take is not a search and follows the robbery rule (economy v2 E1.3, first case).
- Standard: Every payment draws from a place the rules allow; the flows ledger balances (ER-MONEY-01); a search finds exactly what is in its scope and keeps cash only past what the book explains for a week (R11's table). Test: B: every kind of payment from each place, paper items by each of the three payments; a break-in; a night search with cash on Frank below and above the week's line, with and without an arrest.
- Source: The description, sections 21 (what he finds he keeps), 24 (two pots; clean money spent anywhere), 26 (the count), 27 (cut from the tin). (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-17, §2.7.2; DESCRIPTION-COPY-2 §20 to §22
- Status: decided. Coverage row: RT-17. Conflicts settled: C-286.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-02 a failure takes only the money the design names; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-03 each rung adds a weekly cost; outgoings at least half of income each Friday; decided. None measured.
- Economy (24 Nov, section 2): Which pocket pays: rent, office running, fuel, cover, repairs and car terms (£22 a week each) come from the book; men's night cuts, men posted, bribes and Ellis's retainer from cash only; loans come out of the tin first.

### FIT-G8 Prices of what money buys

- How it works: Every item on the spending list has a price, spoken by the seller and never shown as a table (1990 prices, to be checked): 20 cigarettes £1.70; the paper 25p; tea at the caff 30p; a caff meal £2.50; a crowbar £6; a torch £4; a key cut £1.50; a second-hand coat £15; the decent jacket £45; the good overcoat £90; the barber £4; a used car £600 to £1,200; the doctor's stitches £20; a brief on call £50 a week; a bought officer £50 to look away once, £200 to lose a statement once; DS Ellis about £800, then £100 a week, a missed week ending it (his ruling of 24 Nov). A driver keeps half his car's takings and the firm pays fuel and cover (his pick of 24 Nov; the £90 wage is replaced); a man's cut £10 to £40. A fare is £2.50 to £3.50 (his ruling of 24 Nov). The old book figures set against the wage (about £85 to £95 a driver in Act I; £110 to £140 a car from rung 2) are not recomputed (gap).
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4) Test: B (bot) as written
- Source: design pass 3; FIT-CHECK-2026-11-21.md (waits on a dated study). Designed in: DEFINITIONS §G8; FIT-CHECK F24, P15; DESCRIPTION-COPY-2 §14
- Status: pending. Coverage row: FIT-G8. Conflicts settled: C-052, C-282, C-286, C-287.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-02 every daily act pays in the town; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-01 on every Friday a wanted thing on the bot's own path is out of reach; the hard player at high amounts and fares-only player fail on the numbers run; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-03 each rung adds a weekly cost; outgoings at least half of income each Friday; decided; MP-04 the lazy bot pays every Friday's rent; needs fares near £2.50 to £3.50; decided. None measured.
- Prep: NUMBERS-RUN sections 1 and 2: the design gives no pence a mile; at a London 1990 fare of 1.30 the first week's rent of 18 needs 14 fares against about 6 offered, so a typical Hook fare should pay 2.50 to 3.50 (answered 24 Nov: his ruling sets fares at 2.50 to 3.50, at least 7 in week one). The driver's wage of 90 is low against 1990 average earnings of 263.10 (ONS, art sheet) unless part-time or commission; minicabs needed no meter in 1990, so the fare rate may be the firm's price board (a lead).
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy conflict C-325 (run 5): Settled: the part now carries his ruling of 24 Nov on the wage and the design's dated prices. Still open: the old £85 to £95 a driver and £110 to £140 a car in the part's text are not recomputed (gap); G8 moves from pending to sourced or inferred as the prices file labels.

### FIT-F24 Money over nine weeks (in against out; seven under the ruled clock)

- How it works: In week one Frank's own fares (at least 7, each £2.50 to £3.50: his ruling of 24 Nov, replacing about 18 at around £1.30) come to £17.50 to £24.50 for seven, set against the £18 rent (seven fares at £2.50 is £17.50, under the £18 rent: at the low fare 8 are needed; gap for the design proof), and the debts alone could bring £156; after week one there is nothing to compare, and the worry is money that stops mattering. The fix is G8's amounts for the spending list, then a money run over the whole calendar on the sim once the figures exist (cloud, by Sat 28 Nov). The related wash row (F25) needs night income, which has no amount; the count can hide at least £70 a week plus 80% of the firm's fares (the economy design counts drivers' fares at 40% and Frank's at 80%: C-332).
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4) Test: B (bot) as written
- Source: design pass 3; FIT-CHECK-2026-11-21.md (waits on a dated study). Designed in: DEFINITIONS §G8, GD-07; FIT-CHECK F24, F25
- Status: pending. Coverage row: FIT-F24. Conflicts settled: C-053, C-287.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-01 on every Friday a wanted thing on the bot's own path is out of reach; the hard player at high amounts and fares-only player fail on the numbers run; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-02 no take over the greater of £150 or 1.5 weeks' income; Act II's last week 3 to 10 times Act I's; decided. None measured.
- Data (run 5): the data sweep (class B) sends its exact figures to the economy job: production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md (see the Economy lines).
- Economy (24 Nov, section 7): Money ratio (MP-02), Act II's last week against week one, counting income before outgoings and leaving out the debt book, judged on the mean curve: honest 3.7, mix 7.0, racketeer 10.0 (the top of the 3 to 10 band). No single take over the greater of £150 or 1.5 weeks' income. Single noisy weeks outside the band are reported, not failed.
- Economy conflict C-326 (run 5): Settled: the part now carries his ruling of 24 Nov (fares £2.50 to £3.50, at least 7 in week one; £1.30 dropped). Still open: seven fares at £2.50 are £17.50, under the £18 rent (gap for the design proof).

### 2.7.9 Buying outright and the paper gate

- How it works: There are three ways to hold premises or a business: a lease, a share (2.17) and a purchase (his decision 2). A purchase is an act with the owner (for a freehold with a sitting tenant, the freeholder), asked in talk ('Would you sell?', 'What would you take for the place?', 'Through the solicitor, then.'), and completed through a conveyancing solicitor at the Exchange, open to anyone (the advisor's reading of 2.12.2, applied there by item 4; rung 3 opens a solicitor on call of his own); from an agreed price to the keys takes a set time (first value two game weeks; figure: item 4b). A building is priced at its 1990 price in the price book; a business at its usual week before any cause Frank made times a years'-purchase figure, a share and a whole priced on one basis (CHECK3-MONEY M-08), never below its trade's usual week in EC-04, so a squeezed, new or dead man's shop is never cheap (BF01); each sale to Frank on the same parade raises the next owner's asking by a set step once he hears (figures: item 4b). The owner sells or not by his temper and attachment. A public body never sells (the council's premises, the closed school, the bank, the police station), and church premises are never for sale (canon: religion is never a mechanic); the data marks them so. Pressure or a favour can make an owner willing to sell at that price but never stands for money on paper; a sale under pressure is a squeeze by 2.17's fold rule and the town hears of it (NF05). A deal through Agar's office, the Hook's only estate agent, is Agar's fact the same day (BF11). A paper deal is one where a written record names the buyer: a lease or freehold, a written share, a car on terms, a bank book, a solicitor's retainer, the cab licence; everything else (stock, a handshake share, a coat, a bribe) is not paper. A paper deal is paid in book money, through a nominee (2.7.10) or on a bank loan (2.7.11) (his decision 3). Offered notes, the other side answers by his law dial: at the gate or above (first value 0.4; figure: item 4b) he refuses or asks for it through the bank; below, he may take them for a price set by his greed. Either way a deal paid in notes still enters the book of whoever signed: signed by Frank, the whole sum counts against that week's wash limit (2.7.3) as tin money does, so a large one is a week far over that Act III reads (RT-01); signed by a nominee, it is capped by what his means could carry (2.7.10). The seller holds "paid in notes" as a fact, and notes over a set sum (property P2.4's £1,000; figure: item 4b) are also a fact the inspector can ask about. With a purchase come the business's man (unless Frank names another), its week, its tenants with their leases or rent books and its insurance while the premium is paid; the seller leaves the trade with his money and holds the sale as a fact by how it came about. The firm's floor holds (RT2-06): if Frank buys the building Mickey's stands in, the rent stops; if he sells it, the firm stays in it as a sitting tenant at the old rent, so the office is never lost. Nothing is shown but prices spoken.
- Data: on each paper deal, the signer, how it was paid (book, nominee, loan, notes) and the record that names him (a record, R05); on each building, its price-book price, the not-for-sale mark, registered or not and its registered owner (the land register open to anyone for a fee from 3 December 1990: SI 1990/1359, https://www.legislation.gov.uk/uksi/1990/1359/made, read 30 Nov 2026, STEP2-SOURCES); on each business, its usual week (EC-04) and its years'-purchase figure. The owner field moves only by exchange rules (FOUNDATION B.1: sale).
- Standard: A paper deal never leaves the tin without entering a book and counting against the wash limit; no purchase discounts a business for a cause Frank made; no sale ever loses the office. Test: B: a purchase by each of the three payments, and by notes to sellers either side of the law gate, with the week's grade read; a squeezed shop priced; the office's building bought and then sold.
- Source: his decisions 2 and 3 (JAFAR-DECISIONS-28-29-NOV.md; RULINGS on wip, 25-28 Nov world rules); CHECK2-DRAFTS EV1, NF05 (first part); CHECK2-DEPTH the nominee merge, rules 1 and 2, with STEP1-CHECK2-REVIEW must-fix 3; run A G6.1, G6.2; paper chaos F04; blind chaos BF01, BF11; CHECK3-MONEY M-08, M-16, M-17, M-21.
- Status: decided (depth audit 30 Nov, 2b.3: the shape of his decisions 2 and 3, for him to overturn; every figure pending item 4b). Coverage row: none yet.
- Law: 4 (exchange). Rules: G04, G13, G20, R05, R14. Stage: 2 for the gate (a car on terms from the book, EC-03); 3 for purchase (S26 the firm grows).

### 2.7.10 Nominees

- How it works: A nominee is a named person who signs a paper deal in his own name for Frank: a lease, deeds, a written share, a car on terms. Asked in talk, he agrees by the crew draft's ask rule (crew R11) at the weight of a lawful favour (figure: item 4b) and at whatever price Frank offers, his loyalty and regard added as that rule says. The other side believes him or not as a claim is weighed (G03): it sets the nominee's means (his purse and trade, a band in the people data) against the price; a laid-off docker buying a building is refused, and the refusal is told. What a believable nominee can front in notes is capped by those means. A nominee whose means do not fit what he bought is a fact the town notices and talks of ('Where did Julie get that?', 2.4.1); talk that names Frank reaches Ellis as any talk of his nights does (2.6.5), and a nominee whose means do not fit his holdings is a question Ellis can ask. In law the holding is the nominee's: he may keep it, sell it, borrow on it, ask a cut each week by his greed, be leaned on by a rival or by Ellis, tell by his nerve if arrested, or die, when it passes to his kin by R14 (by letters and addresses, G21), never to Frank. Frank's hold is the nominee's regard and loyalty and any written side agreement; a side agreement naming Frank is a paper fact (things T7) that ties the holding to him for whoever reads it. Money a nominee passes into Frank's book is a receipt stood at what the nominee could pay (2.7.7) and counts against the wash limit as tin money does; a holding's takings reach Frank as its man brings them. A holding through a nominee counts for Frank's position as a go-between's holding does (his decision 33). A nominee is a knower: more nominees, more who know (his decision 4, G27). The open land register, from 3 December 1990, shows the nominee's name, never Frank's.
- Ledger of obligations (2b.18): each is an entry of kind "nominee holding": parties, Frank and the nominee; kind, nominee holding; terms, what is held for Frank and any weekly ask; due, the ask's day if any; security, none or the written side agreement; created by, the ask in talk; state, holding, asking more, refused, sold, passed to kin; held as fact by, Frank, the nominee and anyone told or who has read a side agreement.
- Standard: The holding is always the nominee's in law; his means cap what he can front; every nominee is a knower. Test: B: a nominee refused for his means and the refusal told; a believed nominee buys; a poor nominee's purchase talked of until Ellis asks; the nominee dies and his heir holds; a side agreement read.
- Source: his decision 3; CHECK2-DEPTH the nominee merge (replacing EV2.2) with STEP1-CHECK2-REVIEW should-fix 4 (EV2.2's town talk and G6.4's Ellis line kept); CHECK2-DRAFTS EV2.1, EV2.3 to EV2.6; run A G6.3, G6.4 and its edges; STEP2-SOURCES (SI 1990/1359).
- Status: decided (depth audit 30 Nov, 2b.3, for him to overturn; figures pending item 4b). Coverage row: none yet.
- Law: 4 (with 3 and 1). Rules: G03, G04, G08, G21, G27, R14. Stage: 3 (S26 the firm grows); the register from 3 December 1990 in play.

### 2.7.11 The bank loan

- How it works: The bank at the Exchange (soft edge) lends toward a paper deal. The manager reads the book's last weeks (first value eight; figure: item 4b) and the buyer's standing, and lends up to a share of the price, the deposit paid in book money (the share, deposit, rate and term: figure: item 4b, which sets them from CHECK3-MONEY M-11, M-12 and M-27 on the 1990 Loan Guarantee Scheme and the base rate). The loan names its security when it is signed: the part it bought, or a car, the cab licence or a front (his ruling: the bank takes parts), never the firm (the office, Pauline's radio and car two, RT2-06). Repayments are weekly from the book, a Friday line on Open with its due time (R17). One missed brings the bank's letter, a second the bank's solicitor's letter, a third and the bank takes the security, said by its letter. Each part has a way back (R19's table): the arrears and the bank's costs paid before its solicitor sells return it (the time and costs: figure: item 4b); once sold, it is bought back from whoever bought it by 2.7.9; while the bank holds the licence the firm works as under a suspension (RT2-18), and the licence is handed back when the arrears are paid. The manager is a role two deep (BF04): his deputy, then the bank's regional office by letter; the loan file stays at the bank (a record, R05). The manager may talk of Frank as any person may (law 1); no 1990 law obliged him to report money that was not drug money (CHECK3-MONEY M-31).
- Ledger of obligations (2b.18): each loan is an entry of kind "loan": parties, the bank and the borrower (Frank or his nominee); kind, loan; terms, the sum, weekly repayment and term (figure: item 4b); due, each Friday; security, the named part; created by, the signing at the bank; state, running, one missed, two missed, security taken, paid off; held as fact by, the manager, his deputy, the bank's file, the borrower and whoever keeps the book.
- Standard: The bank never takes the office, the radio or car two; every part it takes has a stated way back. Test: B: a loan run to its end; three missed Fridays, the part taken and redeemed before sale and bought back after; the licence held and handed back.
- Source: his decision 3; RULINGS on wip, 25-28 Nov world rules ("the bank takes parts (car, licence, a front), each with a way back, never the firm"); CHECK2-DRAFTS EV3 and finding F-R1; blind chaos BF04; CHECK3-MONEY M-11, M-12, M-18, M-27, M-28, M-31; STEP5-RECHECK-B D4-87.
- Status: decided (depth audit 30 Nov, 2b.3, for him to overturn; figures pending item 4b). Coverage row: none yet.
- Law: 4 (exchange). Rules: G04, R14, R17, R19. Stage: 3 (S26 the firm grows).

### 2.7.12 Every holding pays, and brings trouble

- How it works: Each holding adds weekly money by its own rule (his decision 1): a car by EC-02; a front by its cut (2.17) or, owned whole, its profit (EC-04); a round by EC-06; a post by RT2-09 (the night runs, the contract, the Widow's tax not paid); a let by its rent (Frank as landlord, his decision 16). Figures: item 4b, which also checks MP-02's band against his decision 1. Each holding brings trouble through rules that exist (his decision 4): it is a target for rival pressure; its man and any nominee are knowers; it has a weekly line on Open (its envelope or rent day); spending on it is seen (2.7.2). Matters come to the firm from its holdings: one a week, plus one for each three holdings past the first (first values; figure: item 4b; this replaces the drafts' one a week in all, BF20, overturned by his decision 4), each the strongest cause among them, brought by a person (the front's man, a driver, a tenant at the door). Each is a choice of time, talk, money, or letting it go at a stated price: half that holding's money that week, then its man's regard. Never a defence set piece. When a purchase by Frank leaves a trade that had two or more sellers in the Hook with one, a named outsider starts in it within a set time (first value four game weeks; figure: item 4b): from premises to let if any, or as the trade can start small (a car and a telephone for a cab firm, a market stall for goods); he is a business, never a crime power, and 2.15.3's other firm is whichever outside firm works the ranks. The town holds who owns what as facts, so a boycott after a hit-and-run (2.15.3) shuns the firms it knows to be Frank's. After the close all of this runs on (CONTRADICTIONS 4c).
- Holdings off the walked map (pending his scope pick; gap D4-16): the data allows a holding placed by district only (FOUNDATION B.0's district key, one of the six soft-edge districts), with an address and no node on the walked map. Its fields: owner, held in whose name, its man (a name and an address for letters), its weekly money (arriving by its man's envelope or by letter on its day, moved only by causes its letters say) and its matters, by letter (G21). It is a simple fact (his decision 16): no rival eyes, crowd or walked place there; it counts toward matters as any holding does. Whether he may buy off the map is his scope pick, settled by no ruling; until he picks, no off-map holding is offered.
- Standard: Weekly money and matters both grow with holdings; every holding has a weekly line and a person who brings its trouble; a trade left with one seller draws a newcomer. Test: B: one to nine holdings with matters counted each week; a matter let go and its price taken; the other cab firm bought and a newcomer starting.
- Source: his decisions 1, 4 and 16; CHECK2-DRAFTS EV6, EV8; economy v2 E2.5; DEPTH-AUDIT row 23 and STEP5-RECHECK-B D4-16; CONTRADICTIONS 4c.
- Status: decided (depth audit 30 Nov, 2b.3, for him to overturn; figures pending item 4b; off-map holdings pending his scope pick). Coverage row: none yet.
- Law: 4 (with 5). Rules: G10, G20, G21, G27, R17. Stage: 3 (S26 the firm grows, S27 rivals).

## 2.8 Debts

Mickey's debt book.


### 2.8.1 The five debtors

- How it works: Mickey's debt book holds five debts and five lessons, £156 in all: Darren Milner £22 (pays in what he hears); Wayne Harrison £30 (pays in goods from the pawn's back room, haggled); Lee Drewery £15 (stands, with the docks behind him, and it comes to blows); Julie Kettlewell £9 (cannot pay: mercy or shame); Dennis Iveson £80 (has the money, a yard and a yard hand in his twenties; three keys: front up the yard hand, the hut at night, or lean on what he bought out of the burned warehouse). In the first hour Frank can front Darren up, take what he hears, or strike the debt out.
- Standard: Each debt teaches a different answer (DESIGN §4) Test: H: the five debts named as different
- Source: DESIGN §4 (no reference figure yet). Designed in: DESIGN §4; ONE-SHOT-PROMPT 25, 4 (5:30); DEFINITIONS RT2-05
- Status: unmeasured. Coverage row: 2.8.1.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Story needs (frame, 24 Nov): the debts (SYSTEMS-THE-STORY-NEEDS S41). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.

### 2.8.2 Partial payment and the book

- How it works: A debtor pays what his purse holds and the rest stays on the book, said in the Ledger's Money page ('Darren still owes £12'). He pays if regard is 0.5 or more or nerve is under 0.45 + 0.3 x menace; otherwise he begs or refuses, and at grudge 0.5 or more he refuses rather than begs. Fronting up is a collection in person on the lower rungs: a stare, a word, a shove. Squeezing a debtor and letting a debt go are both told on the street, as a told version within a game day. A round, later, is the same collection repeated by a man of his crew.
- Standard: A payment never exceeds the debtor's purse; the remainder stays and is said in the Ledger's Money page; a squeeze or a let-off produces a told version within a game day; pay, beg or refuse by the nerve, regard and grudge rule. Test: B: each of the five debtors fronted up with different purses.
- Source: The description, section 25 (DECIDED by the design proof, for him to overturn); pay rule DECIDED by the temper job (temper/TEMPER-MODEL.md section 3, nerve and grudge). Designed in: DEFINITIONS §2.8.2; ONE-SHOT-PROMPT 25; DESIGN §4; DESCRIPTION-COPY-2 §20
- Status: decided. Coverage row: 2.8.2.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-03 a fact Frank holds changes the reply and is named; a wrong push ends in a state, never a reload; decided. None measured.
- Economy (24 Nov, section 2): Mickey's debt book stays £156, five debts (Darren in news, the other four in money or goods); it is left out of the money-ratio check as inherited. A debtor pays on Friday or not at all, since households have a few pounds left on Friday night and little by Thursday.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.
- Depth audit (30 Nov, 2b.13): the county court decides on the papers. Law 4; Rules: G04, R13 and R14 (candidates, deduped: R13's courts and bailiffs as named people and R14's written claims are carried here; R14's unwritten claims stay the town's to weigh by ties and custom); stage 2. Anyone with a written claim (a rent book, a lease, a signed note of a debt) may take it to the county court through a solicitor, Frank and anyone against Frank alike: a soft-edge scene, a fee and a hearing about three game weeks on (first values to run, from property v2 P7.3 and economy v2 E10.2). The court reads only what the papers show; a debt nobody wrote down is not the court's. A written debt becomes an order to pay from the debtor's purse in weekly sums (this part's purse rule). A home is taken back only by the court's order (Protection from Eviction Act 1977 s.3); putting a residential occupier out without one, or making his life a misery to make him go, is an offence (s.1) and a deed the street hears. A tenancy of a home begun before 15 January 1989 is protected by the Rent Act 1977: the court orders possession only where it thinks it reasonable and the papers show a Case (rent owed, a broken term, nuisance) or another roof is offered (s.98, Schedule 15). A letting from 15 January 1989 is assured or assured shorthold under the Housing Act 1988: the court must order possession when at least 13 weeks' rent (weekly) or 3 months' (monthly) is unpaid at the notice and at the hearing (Schedule 2 ground 8 as enacted), and may for less where it thinks it reasonable (grounds 10, 11). Business premises (the office, a shop, a front) fall under the Landlord and Tenant Act 1954 Part II, not these Acts; its renewal grounds were not read, so no rule rests on them. A lease's consent term is read as the law read it: consent to underlet not unreasonably withheld (Landlord and Tenant Act 1927 s.19(1)(a)) and, from 29 September 1988, answered in writing in a reasonable time (Landlord and Tenant Act 1988 s.1). Each tenancy's start date and kind are data on the holding. Either order is enforced by one bailiff's knock (his decision 18's shape). The court is a few named people with set days (R13). Sources: STEP2-SOURCES Q2 and Q4, read 30 Nov 2026: https://www.legislation.gov.uk/ukpga/1977/42/section/98/enacted; https://www.legislation.gov.uk/ukpga/1977/42/schedule/15/enacted; https://www.legislation.gov.uk/ukpga/1988/50/section/34/enacted and /section/141/enacted (15 January 1989 computed from the two-month rule); https://www.legislation.gov.uk/ukpga/1988/50/schedule/2/enacted; https://www.legislation.gov.uk/ukpga/1988/50/schedule/1/enacted; https://www.legislation.gov.uk/ukpga/1977/43/section/3/enacted and /section/1/enacted; https://www.legislation.gov.uk/ukpga/1954/56/section/23/1991-02-01; https://www.legislation.gov.uk/ukpga/Geo5/17-18/36/section/19/enacted; https://www.legislation.gov.uk/ukpga/1988/26/section/1/enacted (29 September 1988 computed from s.7(2)).

## 2.9 The outfit and the arrangement

The run to the ferry landing that Mickey kept.


### 2.9.1 The asks

- How it works: In Act I the outfit asks on nights one, three, five and seven, at most one a night. Ron brings it in person after dark: a dark coat and an envelope for the ferry landing after ten. Frank can go, say no (asked twice), or stay away; staying away means Ron leaves the envelope with Sheila's word and the ask ends unanswered, written in the Ledger. No ask comes twice before it is taken. At the landing a man says 'Mickey's?', the hand-over plays and Frank's cut comes back into the tin. If a constable stops him and searches, the envelope is kept and the ask fails as a state the outfit hears of.
- Standard: At most one ask a night, every other night in Act I (DESIGN §6) Test: S: ask schedule in a seeded week
- Source: DESIGN §6, §16 (no reference figure yet). Designed in: DESIGN §6, §16; ONE-SHOT-PROMPT 4 (7:00 to 11:30), S04, S05
- Status: unmeasured. Coverage row: 2.9.1.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-02 each decision talk has two outcomes that turn on state he can see or know, reason said; decided. None measured.
- Data (run 5): the data sweep (class B) needs the scenes file (data file 18), still to be made from the story on paper; exact values pending it.
- Economy (24 Nov, section 5.6): Frank's cut of a run to the ferry landing is £20, on nights one, three, five and seven of Act I (about £200 an hour of his hands, judgement). A stop and search keeps the envelope.
- Story needs (frame, 24 Nov): the outfit's asks on nights 1, 3, 5, 7 and the arrangement kept or ended (SYSTEMS-THE-STORY-NEEDS S34). Covered.

### 2.9.2 Keeping or ending the arrangement

- How it works: Kept (he went to the landing and took the firm on): the landing men hand him their end of the Hook in Act II and fade, the asks become his own runs, and he becomes what Mickey was: night money, cover and asks that grow. Ended (wound down or refused): the ground is open, every rival's ladder starts one rung up and each rival's first visit comes earlier on the game clock; freedom without cover. Winding down ends only Mickey's arrangement, never the cab trade. Both roads reach Act II at rung 2.
- Standard: Kept gives the hand-over beat; ended starts every rival one rung up; both reach rung 2 (RT-04). Test: B: week-one runs kept and ended; the Act II state compared.
- Source: The description, sections 36, 37; RT-04. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.9.2, RT-04, RT2-01; DESIGN §16; DESCRIPTION-COPY-2 §30, §31; ONE-SHOT-PROMPT S31
- Status: decided. Coverage row: 2.9.2.
- Depth audit (30 Nov, 2b.2): The landing men's "end of the Hook" is data: the landing patch's post and the doors the landing men collect from (2.17.1), handed to Frank when the arrangement is kept, each obligation passing by that stated act (R14); ended, those doors and the post are open from that day.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G22.

### RT2-01 The cold-store contract and rung 3 are circular

- How it works: The contract comes before rung 3, never from it. The cold stores' shift manager (a named minor man) offers it once the firm has met the packing shift on time on five mornings in one game week and holds at least four cars; winning it opens the dock gate. Rung 3 is reached with five cars, a night desk, a first front, a first round and the contract. It is open on every road out of Act I, wound down included. It is lost after three missed mornings in one game week (its fares stop and the dock gate's daily pass goes, but no rung or name goes back), paused while the licence is suspended, and can be won again once, the same way.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-01 Test: B (bot), as written under RT2-01
- Source: design pass 3, RT2-01 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-01; DESIGN §14; DESCRIPTION-COPY-2 §25
- Status: decided. Coverage row: RT2-01. Conflicts settled: C-054.
- Prep: NUMBERS-RUN M3: no rule says who pays for the third car; at 600 to 1,200 a car the third car runs in week 4 at best and week 7 at worst, only the hard player at high amounts reaches five cars (week 7); a car earns the book 20 to 50 a week over its driver's wage, so cars are a pure sink. Fix proposed: hire purchase (a tenth down, 15 to 25 a week from the book).

## 2.10 Rivals

Three heads, each going after a different ledger.


### 2.10.1 Rival ladders

- How it works: Each rival climbs the same ladder: noticed, a visit, pressure, a threat, a sit-down. No rung is skipped and each is said to his face or shown on his street within a game day. Every climb is lifted from the rung below by a state: noticed by the first thing its people see or hear of Frank; a visit by two more sightings or tellings, or Frank reaching rung 2; pressure by refusing the visit, rung 3 or a deed against its men; a threat by defying or countering a pressure or a second deed; the sit-down by defying the threat, rung 4 or one of its men killed. Paying holds a rival two game weeks unless Frank does a deed against him.
- Standard: ER-RIV-02 Test: S: no rung skipped, each said or shown
- Source: DESIGN §13 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §13 (ER-RIV-02); DEFINITIONS RT2-07, RT-04; DESCRIPTION-COPY-2 §24
- Status: decided. Coverage row: 2.10.1. Conflicts settled: C-055.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-05 a rival's man meets Frank twice; every man he beat meets him within three game days; decided. None measured.
- Story needs (frame, 24 Nov): rivals climb noticed, visit, pressure, threat, sit-down with the fail-safe (SYSTEMS-THE-STORY-NEEDS S3). Covered; the rivals' lieutenants and men are not yet named in the part.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G04.

### 2.10.2 Rival eyes

- How it works: Each rival knows only what its own people saw or heard. Each has eyes among the regulars: Lee Drewery and Kevin Needham for the docks, Susan Coverdale for Agar, Rita Welburn for Cammack, so the first thing the Widow learns of Frank may come from his own day driver over a radio nobody can help overhearing. Every rival move traces to something one of its people saw or heard. Each rival has a base, a named lieutenant and three named men with routines.
- Standard: ER-RIV-01 Test: S: every rival move traces; ER-EYES-05 no all-knowing town: every reaction by a neighbour, the police or a rival prints its chain of sightings
- Source: DESIGN §13; Core rule (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §13 (ER-RIV-01); DESCRIPTION-COPY-2 §24; DEFINITIONS RT2-08
- Status: decided. Coverage row: 2.10.2.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-03 half the moments come from witnesses, recognition or a returning person; physics and driving alone never count; decided; STORY-05 a rival's man meets Frank twice; every man he beat meets him within three game days; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G01, G08.

### 2.10.3 Pressures and answers

- How it works: The Widow taxes his drivers at the dock gate and poaches his least loyal man; Agar sends paper (the licence letter, a solicitor's letter, an inspection of the cars); Cammack brings heat (trouble on Quay Street outside Mickey's). Every pressure has three answers: pay, defy, or counter with what he knows (which needs a hook Frank holds); none ends the game. At the threat rung each shows one harm in its style (the office window put in, a licence hearing date, car two's tyres slashed), all repairable for money and a day. Paying holds a rival on its rung two game weeks.
- Standard: ER-RIV-03: three answers, none ends the game Test: S: each pressure's three answers
- Source: DESIGN §13 (DECIDED by the design proof, for him to overturn). Designed in: DESIGN §13 (ER-RIV-03); DEFINITIONS RT-06, RT2-07, RT2-18; DESCRIPTION-COPY-2 §24
- Status: decided. Coverage row: 2.10.3.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-08 every sit-down and 80% of Act II beats name a deed of Frank's the speaker holds; decided; MEM-11 no memory closes the game or a main thread; another road within a game day; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/happenings.json (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 5.8): The Widow's tax is £5 a car a week at the dock gate once Frank has five cars, until answered (by a man posted there at £40 a week, a cost the run leaves out). Judgement.
- Story needs (frame, 24 Nov): each outside power (police, docks, council, press, Customs) as a named power with one want and one fear the story can read, and the docks as a workforce (SYSTEMS-THE-STORY-NEEDS S5). Partly covered by the rivals' pressures; missing is the powers table for the non-rival factions.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G10, G07, G26.

### WI-P06 Turning a rival's man, paying one to inform, playing rivals off

- How it works: Each rival's three men and lieutenant are named people with temper. Paying one to inform: from rung 2, a man whose greed is high and loyalty to his head below the middle takes thirty pounds a week to tell Frank one true thing a week from what his head's people hold (a read like Garbutt's, narrower); his head learns when another of his men sees the two together, and the man is beaten and gone from the Hook and his head climbs a rung. Recruiting: from rung 3, a man whose loyalty is below a third, or whose head lost a sit-down or fell (2.10.6), or who was beaten by his own side, can be asked in talk; if his temper takes it he joins Frank's crew with his nerve and one hook on his old head; the old head climbs a rung and points his next pressure at him. Playing off: a lie carried to one head about another is believed only if it fits what his people hold and the liar's regard is high enough; believed, it is a deed against the other head in his eyes; found false, Frank's regard falls two bands and the lie becomes a hook against Frank. The Core decides all of it; the talk model only classifies.
- Standard: Every turn, tip and lie traces to held facts and named tempers, each with a stated discovery and cost. Test: B: seeded attempts with men of known tempers; who turns, who is found out, how each ladder moves.
- Source: his story ruling of 24 Nov (rivals fought or played off, rivals' men recruited); RT-07; 2.10; C-342. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P06, D6) for him to overturn; thirty pounds and the thresholds are working values; Danny's own offer stays with the story lane.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G01, G03, G07.
- Depth audit (30 Nov, 2b.6): "his head learns when another of his men sees the two together" is a case of the seen-with rule (2.4.1's held facts rule 3): the man who sees them must be able to name both, and the head learns it by talk along his ties, not at once; contact with an informer (a meeting, a note, a call at a set time) is an act seen the same way (BF10). Crew R1.3's joint acts read the same rule. Law 1. Rules: G10, G01. Stage 2.

### 2.10.4 The Fixer

- How it works: Keith Garbutt, the Fixer, brokers between all three rivals and sells three things: true reads of a rival (true to what the town really holds at that moment), a meeting that then happens, and one truce that holds a rival at its rung for exactly two game weeks, offered once a game. He carries a pager: paged from a box, he rings that box back within half a game hour. His prices follow the economy curve.
- Standard: Every read he sells is true to the town's memory at that moment; a meeting he brokers happens; the truce holds exactly two game weeks and is offered once. His prices follow GD-07's curve. Test: B: reads compared with the rival's true state; truce timing.
- Source: The description, sections 29, 30; RT-06. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.10.4, RT-06, RT2-19; DESIGN §13; DESCRIPTION-COPY-2 §24
- Status: decided. Coverage row: 2.10.4.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-08 every sit-down and 80% of Act II beats name a deed of Frank's the speaker holds; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Story needs (frame, 24 Nov): Garbutt's one truce a game and paying a rival to hold him two game weeks (SYSTEMS-THE-STORY-NEEDS S9). Covered; amounts are gaps.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.

### RT-05 The two rivals not met at Act II's end

- How it works: After Act II's sit-down with one head, the two rivals whose ladders did not reach it keep their rung into Act III and their weekly pressure continues; neither is absorbed or defeated by the story alone. Act III's close names each: what they hold and what they call him.
- Standard: After the sit-down, both other rivals' rungs are unchanged by it, their weekly pressure continues, and the close names both. Test: B: an Act III run checking the other two ladders' state and pressure each day.
- Source: The description, sections 29, 37, 39. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-05; DESCRIPTION-COPY-2 §38
- Status: decided. Coverage row: RT-05.

### RT-06 Rival threat rung and counters

- How it works: At the threat rung each rival shows one harm in its own style, said to his face or shown on his property, never yet done to a person: the Widow's men put the office window in or tell a driver he will not drive again; Agar's solicitor names a date for the licence hearing; Cammack's lads slash car two's tyres on the rank. Property harm is repaired by people for money and a day (the glazier, the tyre man) and the street sees it. A counter spends a hook Frank holds. The Fixer's truce holds a rival two game weeks, once a game.
- Standard: Each rival's threat rung shows one harm in its own style; every harm repairable; a counter needs a hook Frank holds; a truce holds exactly two game weeks. Test: B: ladder runs to the threat rung for each rival; counter with and without a hook.
- Source: The description, sections 29, 30. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-06, RT2-18; DESCRIPTION-COPY-2 §24, §38
- Status: decided. Coverage row: RT-06.
- Studies: aaa-studies/MISSIONS-AND-SIDE-QUESTS.md: MS-08 a threat Frank ignores is kept within the time named, else three game days; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/happenings.json (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

### RT2-07 What moves a rival up his ladder

- How it works: Each rival rung is lifted by a state, from the rung below, never two, never by time alone: noticed on the first thing its people see or hear of Frank; a visit on two more sightings or tellings of his firm on that rival's ground, or Frank reaching rung 2; pressure on refusing the visit, rung 3 or any deed against its men or property; a threat on defying or countering a pressure or a second deed; the sit-down on defying the threat, rung 4 or one of its men killed. A deed against a rival lifts him one rung at once. Paying at a rung holds that rival there two game weeks unless Frank does a deed against him. Each climb is said to Frank's face or shown on his street within a game day. The only climb on time is the fail-safe.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-07 Test: B (bot), as written under RT2-07
- Source: design pass 3, RT2-07 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-07, RT-04, RT-06; DESCRIPTION-COPY-2 §24
- Status: decided. Coverage row: RT2-07. Conflicts settled: C-056.
- Depth audit (30 Nov, 2b.2): "That rival's ground" is a patch he holds or contests (2.17.1). A sighting there is any of his people seeing or being told of Frank's firm at work in it: a man of Frank's on its post, Frank's collector at its doors, premises taken there by any route once his people learn of it (BF11), or a door there that pays the rival asked by Frank's side, which its owner tells the rival's collector by 2.4.1. Asking a door is a sighting, never a deed; taking the door from him (its owner folds and pays Frank instead) is the deed, a hit on his round (RT2-08). Sightings of Frank's men on an ally's ground within the terms of an alliance are not sightings for the ally (2.10.5). Law 1. Rules: G10, G04, R17. Stage 3.
- Prep: NUMBERS-RUN R1 to R3: as written an aggressive player's Act II ends on day 12 (Widow noticed day 8, sit-down day 12); a payer sees rung changes only in weeks 1 and 5. Fix A one rung a rival every 5 game days (hard player ends day 28); fix B a paid rival holds 7 days and takes at most 2 payments (payer's sit-down day 38). Fail-safe kept as written. First notice staggered (assumed): Widow day 8, Cammack day 10, Agar day 13.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G07.

### WI-P13 The truce against deeds

- How it works: Garbutt's truce holds the rival's own moves at his rung for two game weeks; a deed by Frank against that rival during the truce breaks it: the rival climbs a rung as normal, the truce ends at once, Garbutt keeps the money and remembers it (the truce is offered once a game, 2.10.4, so it is simply spent), and his reads cost half again for a game week. A deed against another rival does not break it. The combat pass reads the break as grave to the broker and both outfits (CS-29).
- Standard: A truce holds only while Frank keeps it. Test: S: a deed against the truce rival on day 3; the truce ends and the rung rises.
- Source: 2.10.4; RT2-07. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P13, D6) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.

### RT2-08 Rivals as actors

- How it works: Each rival has a base inside the map, a named lieutenant and three named men with routines: the Widow a dock office over the fish dock's net store; Agar an estate agent's office on the cold-store road holding his papers; Cammack the lock-ups on the north road (east side, y 290 to 320). Sending men at a rival's property hits one thing: the base's windows and door, a vehicle (the Widow's van, Cammack's car) or a front or round of theirs. Each hit is a deed against that rival (he climbs a rung), leaves a mark until mended and points his next pressure at the crewman who did it. A night raid is a break-in with two or three of the base's men inside; what is found (the rival's book, a letter) can be used as a counter at the sit-down.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-08 Test: B (bot), as written under RT2-08
- Source: design pass 3, RT2-08 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-08, RT-07, RT-08; DESCRIPTION-COPY-2 §22
- Status: decided. Coverage row: RT2-08.
- Depth audit (30 Nov, 2b.2; NF04): A base is premises like any other (map.json rival_bases), held by lease, share or ownership as the property rules say. It is lost by eviction through the court's road (NF07), by fire (G18), by sale, or by seizure after a charge (2.6.9); a raid alone never loses it. Within a game week the rival moves it to other premises on the map he holds or can take by the same rules, in this order: premises he already holds (a lock-up, a back room, a front of his: for Cammack the south court lock-ups; for Agar the empty unit on Quay Street while unlet, places.json "Agar & Co until let"; the Widow's to be set in data), then empty premises on a patch he holds (2.17.1), then his lieutenant's home; never a new place (decision 19). The move is seen (a van, men carrying boxes, a plate taken down) and told like any act, and raids, sending verbs and his men's routines read the new base from that day. The loss is a deed against him when his people hold Frank's hand in it (RT2-07), and counts toward the firm being beaten (2.10.6). Floor and way back, in R19's form: he keeps his men, his rung and his book; the way back is the move. The men are named in data/people: the Widow's Stathers (lieutenant), Dougie Saltmarsh, Mark Billany, Steve Brannigan; Agar's Simon Ombler (lieutenant), Barry Coult, Kenny Varley, Ray Spink; Cammack's Craig Fewson (lieutenant), Jason Pinder, Shane Boddy, Wes Akers. Law 3. Rules: G10, G13, R14, R19. Stage 3. The week is a first value, to be run.
- Data (run 5): exact values in production/lane/blueprint/data/map.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G04.

### 2.10.5 Alliances between firms

- How it works: An alliance is a state between two firms (Frank's and a rival's, or two rivals'), made by a talk act at a rival's visit, at a sit-down (3.5.5, the accept answer) or at a meeting Garbutt brokers (2.10.4); three at one table make an alliance between each pair, in one talk where every hearer holds what was said (F26). Its terms are held in the one ledger of obligations as obligations of kind "alliance term", one per term, grouped by the talk act that made them: parties (the two heads, Frank as head of his firm); terms (what each does, which patches, posts and doors each keeps off, what each pays, any joint job, for how long); due (each term's due time and the end date); security (what each holds against the other: money down, a paper, a hook); created by (that talk act); state (in force, kept, missed, broken, lapsed); held as fact by (the two heads and whoever was present or told, Garbutt if he brokered it; anyone else only as law 1 carries it). It is in force while every term is; meanwhile the faction row between the two firms reads truce (B.2), and nothing else is stored.
  Making it: a head takes an offer when a third firm stands against him (holds a patch or post he wants, or stands at wary or feud with him on their faction row), the terms pay him more than they cost him by his greed, and he holds no unanswered heavy cause against the other party (a killing of his kin or crew held as fact); otherwise he refuses in his own words and the refusal is held. Rivals use the same rule (G10, F38): two heads may ally against Frank once both stand at threat or higher on their ladders toward him, through Garbutt's meeting or a sit-down of their own, and Frank learns of it only through his own people.
  While it holds: the ally's ladder toward Frank holds at its rung for the term, as payment does (2.10.3; the story frame's pact); sightings of Frank's men on the ally's ground within the terms are not sightings for the ally (FX8's kept clause); the ally's men let Frank's men pass a post the terms share and act with them on a joint job.
  Who notices: the third firm knows only what its own people see or hear (2.10.2): the two firms' men together, a post where one side no longer stops the other, two crews at one table in the caff. Its head's first held knowledge of the alliance is a sighting on his ladder toward Frank; a joint act against him is a deed by both (RT2-07); his faction row to the ally moves toward feud once he holds the cause (B.2). He answers with Frank's verbs (G10): a better offer to the ally, an alliance of his own, a turned man (WI-P06).
  What each reads by his dials (2.14): greed sets what the terms must pay him and how soon a better offer turns him; mouth sets how fast it leaks (Danny's 0.9 tells the street within days; the Widow's 0.1 leaves only seen deeds to tell it); law of 0.5 or more wants the terms written (a paper in a drawer, a record that passes with it, R05, R14), as Agar does; nerve under the middle keeps a head to words and paper, never a joint fight; grudge sets how long a slight within the terms is held. Each of the ally's men holds the alliance only as told or seen: a man holding a cause against Frank's firm drops a band of loyalty to his own head and becomes a man WI-P06 can turn, for Frank or for the third firm; a man under the middle in nerve takes a joint war as pressure (2.11.2).
  How it ends: by its terms, at its end date, kept: a warm cause on both faction rows (B.2), and where Frank is a party the ally's regard for him rises a band (G07); by a missed term, noticed at its due time (R17): a word within the day, broken at the second miss, or at the first if the wronged head's grudge is 0.8 or more; by a better offer, weighed by greed: a head of greed 0.6 or more who holds an offer worth a quarter more than what the remaining terms pay him takes it, unless his regard for his ally is 0.6 or more; by a grudge: any deed of one side against the other's men or property breaks it at once (the frame's rule), and so does a heavy cause newly held; by the common enemy gone: when the third firm is beaten (2.10.6) the alliance runs to its end date and lapses unless remade on new terms. The story lane's own line stands beside these: Frank grown past what the ally can live with breaks it (rung 4 makes every ally a rival; Danny given the top line never turns, SPINE-CARDS S34).
  Betrayal never comes without signs: from the moment the ally holds a reason to break, at least two signs over at least two game days come before the break, each a deed Frank can see or be told (he stops coming in person, asks for his share early, his men are seen with another firm's: S34), and Frank can mend it in that window by meeting the reason (an early share, a better term). The break takes the ally's own form (the frame: Danny talks and takes the rank; the Widow takes a man and, at rung 4, forecloses; Agar withdraws a paper). A broken alliance is a broken word held by everyone who hears of it (G04): if Frank broke it, it is a deed against the ally and his ladder climbs a rung; if the ally broke it, his ladder runs on from the held rung. After the ending (CONTRADICTIONS 4c) an alliance keeps its terms and can still end, and no rung moves for it.
  An alliance never merges or removes a firm: canon's three rivals stand. The Ledger shows it as one line in words with its terms and its date due; Frank's people say what they see of it. No meter.
- Standard: Every alliance traces to a talk act and held terms; every end traces to one of the five causes or the lane's line; no betrayal without two signs Frank could have seen; the third firm moves only on what its people hold. Test: B: PT15, the Widow's ally (made in week 2; common cause against Danny at the landing; her tax at the gate waived): her ladder holds and Frank's men at the gate are no sightings for her; Danny learns it from his own men and reads the joint act as a deed; at rung 4, two signs, then she takes a man. Then the same with Danny allied and the Widow third; Agar's written terms withdrawn as paper; two rivals allied against Frank at threat, Frank learning it from Kevin's radio talk or not at all.
- Source: his story ruling of 24 Nov (rival gangs fought or played off) and his original conception of 24 Nov, common cause with one rival against another (NEW-STORIES N20 and gap 15); the story lane, which outranks helper files (his decision 11): STORY-FRAME-2026-11-26 section 2, "Pacts, wars, truces and betrayals"; SYSTEMS-THE-STORY-NEEDS rows 6 to 8; SPINE-CARDS S34 and S46; crew v2 R1 (production/lane/helper/design-drafts-v2/DESIGN-DRAFT-CREW-AND-RIVALS-v2-2026-11-28.md); FX8's kept clause (production/lane/helper/story/CHECK-PLAYTHROUGHS-2026-11-28.md, PT15); IMPLICATION-DRILL A3. DECIDED by the depth audit 30 Nov (2b.17) for him to overturn; the quarter, two signs over two game days, 0.6 and 0.8 are first values, to be run.
- Status: decided. Coverage row: none yet. Stage 3 (S27, S34).
- Rules: G10, G04, G08, G07, R05, R14, R17; paper-chaos F26 and F38. Law 3.

### 2.10.6 A fallen firm and its men

- How it works: A rival firm falls in one of two ways. Its head falls (killed, remanded on a killing charge, gone from the Hook, or joined to Frank's crew after losing to him): the chair passes to his named second at the same rung (RT2-05; his decision 30): for Cammack, Craig Fewson; for the Widow, Stathers; for Agar, Simon Ombler; two deep by their data (after Fewson, the oldest of Danny's men; after Stathers, the Widow takes the gate herself and her next man is Mark Billany; after Ombler, the agents' senior partner by letter). After two deaths in one chair inside two game weeks, the next holder is sent from outside the map by letter ("a man of the family is coming over from the coast", G21), arriving after two game weeks; the firm stands at "noticed" until he comes (FX3). Or the firm is beaten, when it loses its head and his second, or its base (RT2-08) and a sit-down: its ladder falls to "noticed" under the next holder and climbs again from there (crew v2 R2.2). Canon's three rivals stand on every road: a firm is weakened, never removed or merged, and nothing new rises in its place.
  The second: what he knows of the fall is what his firm's people hold of it, no more (law 1; BF06). Anything he sells or asks he prices higher than his head did (his decision 30; first value, half again). He must be won or he becomes the next problem: Frank, or another head, may offer him an alliance (2.10.5) or a place in the crew (the join rule below). Not won, he takes the ladder and acts by his temper: he offers terms within a week if his greed is 0.6 or more and he holds no name for the fall; he avenges if he holds a name for it, true or planted (a cap left behind points by G11), and his grudge is 0.7 or more, his ladder climbing one rung against that person at once (a deed, RT2-07; never two) and his next pressure pointed at him; otherwise his men split by the rule below.
  The men: each of the fallen firm's men decides by his own dials, one at a time, when the fall reaches him (law 1). He seeks revenge if he holds a name for the fall, his grudge is 0.7 or more and his nerve 0.5 or more, acting with Frank's verbs against that person (G10). He leaves the Hook if his nerve is under 0.35 and the fall was a killing, expected somewhere and reported missing by his kin in about two weeks (BF07). He goes to Frank if asked and 2.11.1's join rule passes, an offer above what his old firm paid him counting as the need met, and a fallen head counting as a lost sit-down in WI-P06's gate. He goes to another rival if that rival asks by the same rule. Otherwise he stays with the new holder. A man taken keeps his grudge and one hook on his old head and brings what he knows (his round's doors and his old head's habits, one true read), never the doors themselves; his ties come with him (G08), and his old firm's next pressure points at him (WI-P06). A head beaten by Frank can himself come under Frank by the same join rule (the frame: Danny back on the board), and his chair passes as above.
  What passes, by rules that exist (R14: an obligation passes only by a stated act or a party's condition, a written one with its record, a spoken one only to those who heard it): a fallen head's chair takes his premises, posts, doors and book on the same terms, and each door's owner re-tests the fold rule at the new collector's first call (2.17); a beaten firm's posts and doors are unheld for two game weeks, the first side to put a man on a post holds it (RT2-09) and each door's owner decides by the fold rule whoever asks (2.17.1); its base stays its premises under the next holder unless lost (RT2-08); its book is a record (R05): whoever holds it holds its written claims, each debtor bound once he holds the change and weighing it by ties and custom, and taken in a raid it is also a counter at a sit-down (RT2-08).
  The town reads the fall and Frank's part in it person by person (G26), some calling it cunning and some dirty, said in character. The Ledger keeps the men in words: who came, who left, who swore at him.
- Standard: No chair stays empty and no beat waits on a dead head, two deep and then from outside; every man's choice traces to his dials and what he holds; every holding passes by a stated act; three rivals on every road. Test: B: N20 (Craig Fewson paid to kill Danny; Danny's men offered better pay, each choosing by his dials: with today's data Shane Boddy and Wes Akers pass the join rule at their starting regard and Jason Pinder does not; Fewson avenges only if he holds a name for the fall and is not won; the gate fight with the new men by their nerve); PT2 (two deaths in Cammack's chair inside two weeks: the letter, the outsider after two weeks, the firm at "noticed"); NS01 (Agar's base evicted, the move within a week, the base and a sit-down beating the firm); a beaten Widow's gate unheld two weeks, contested by Danny's men and Frank's.
- Source: his story ruling of 24 Nov (rivals' men recruited) and his original conception of 24 Nov, taking a fallen rival's firm in (NEW-STORIES N20 and gap 15); his decision 30 (BLUEPRINT-12); the story lane: STORY-FRAME-2026-11-26 section 2 ("a whole firm can come over once its head has lost"), SYSTEMS-THE-STORY-NEEDS row 10, CAST (Fewson takes the key), SPINE-CARDS S46 (a head dead or gone is sat for by his second); crew v2 R2 and R3; FX3 (production/lane/helper/story/STORY-PLAYTHROUGHS-2026-11-28.md, kept by CHECK-PLAYTHROUGHS); NF04 (production/lane/helper/check-2/CHECK2-DRAFTS-2026-11-28.md); BF06, BF07 (production/lane/helper/blind-check/BLIND-CHAOS-2026-11-28.md). DECIDED by the depth audit 30 Nov (2b.17) for him to overturn; half again, 0.6, 0.7, 0.5, 0.35, two game weeks and the week are first values, to be run.
- Status: decided. Coverage row: none yet. Stage 3 (S27, S29). Settles C-342.
- Rules: G10, G22, G08, G04, G21, G26, R05, R14; R19's row for a fallen firm (floor: its place among the three and its rung under the next holder, or "noticed" if beaten; way back: it climbs again). Law 3.

## 2.11 Crew under the hood

Men who know: needs, nerve, loyalty, fates.


### 2.11.1 Recruiting

- How it works: Recruits come from the thirty regulars by two roads: meet a need (slow, holds; Julie Kettlewell, laid off, wants work and can drive) or spend a hook (quick, brittle). A need recruit's loyalty ceiling is higher and a hook recruit breaks sooner under the same pressure. A person joins on a need if regard + 0.25 + 0.2 x greed - 0.4 x law reaches 0.5, so the lawful refuse crime; 39% of the town would in the check. A crewman leaves for a rival's money if his regard is under 0.35 + 0.3 x greed; a greedy crewman skims sooner. Each brings a use the firm lacks: Ian Megginson's locks, Lee Drewery's fists, Norman Dent's nights on the warehouse row, Karen Grummitt's view of the ferry, Shaun Hewson's paint. Men who train at the boxing club can be recruited there.
- Standard: A need recruit's loyalty ceiling is higher than a hook recruit's; each named recruit brings the use the description gives; boxing club men can be recruited there; the join and leave rules above (20 to 50% join on a need, proposed band). Test: B: both roads on two men; the same pressure applied; who breaks first.
- Source: The description, section 27; RT-07 (DECIDED by the design proof, for him to overturn); join and leave rules DECIDED by the temper job (temper/TEMPER-MODEL.md section 3, law and greed). Designed in: DEFINITIONS §2.11.1, RT-07; DESIGN §12; DESCRIPTION-COPY-2 §22
- Status: decided. Coverage row: 2.11.1.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Story needs (frame, 24 Nov): recruiting a rival's man (low loyalty to his head) by a need met or a hook spent, with one true read of his head, and taking a beaten firm in whole (SYSTEMS-THE-STORY-NEEDS S10). Partly covered: missing are rival men as kept people, the turning check, the true read as a held fact and the old head's reaction; rival men's regard for their head has no data yet (temper job).
- Story conflict C-342 (run 5): closed 30 Nov by the depth audit (2b.17): a rival's man is turned by WI-P06 and a fallen firm's men come by 2.10.6, each by his own dials; recruits from the regulars stand as written.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10.

### 2.11.2 Nerve, loyalty and breaking

- How it works: Crew are named residents with a routine, a need, a temper and a regard with a ceiling. Each man sent is a second person who knows: past his nerve he talks, to a rival or to the police, and the sign always comes first: he looks away, he asks for his cut early, he is not at his post. Paid short or late his regard falls, by the loss multiplied by 0.6 + 0.8 x grudge, and a docked or beaten man with grudge turns sooner; a hook recruit breaks sooner than a need recruit. A man at Frank's side never blocks a door or lane and never lags more than 10 s. The pressure figure for "past his nerve" is not yet set (the temper model breaks on regard only).
- Standard: ER-CREW-03 Test: S: sign before event in every seeded case
- Source: DESIGN §12 (DECIDED by the design proof, for him to overturn); regard loss through grudge DECIDED by the temper job (temper/TEMPER-MODEL.md section 3, grudge; section 9, open point). Designed in: DESIGN §12 (ER-CREW-03); DESIGN-ADDENDUM A40; DEFINITIONS RT-07; DESCRIPTION-COPY-2 §22
- Status: decided. Coverage row: 2.11.2.
- Story needs (frame, 24 Nov): crew nerve and loyalty with signs before a break, read by "who comes for him in the yard" and the successor's offer (SYSTEMS-THE-STORY-NEEDS S11). Partly covered; the break pressure figure is still a gap.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G08, G07, G15, G01.

### 2.11.3 Crew fates

- How it works: Crew can be poached (the Widow takes his least loyal man), frightened off, arrested, docked or expelled by Frank, or killed for good. Each fate is reachable in play, becomes a told version and a Ledger line, and is a town fact. Drivers also leave if unpaid or frightened. Where the man held a post (the dock gate, the cold store, the landing), losing him loses the post.
- Standard: Each fate reachable in play; each produces a told version and a Ledger line; a poach always takes the least loyal man. Test: B: seeded runs for each fate.
- Source: The description, section 27. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.11.3, RT2-09; DESIGN §12; DESCRIPTION-COPY-2 §22
- Status: decided. Coverage row: 2.11.3.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G07.

### WI-P01 Frank strikes his own people

- How it works: Nothing refuses the input (RT-09). Ron, struck, does not hit back the first time: he steps back, says one hard line, and his loyalty falls a band; struck a second time he hits back once and leaves the office for three game days, returning to the door if Frank calls at his house; a third time he leaves the firm for good and his asks come by the outfit's man (RT2-05); the story's loss (Ron taken unless Frank pays) still fires from outside the firm, and he asks Frank's help through Sheila or the solicitor. Sheila, struck once, leaves at once and returns only as RT2-06 says (Frank calls at her house after a quiet week), once; struck again she is gone for good and the books pass as WI-P02 says. Pauline, struck, leaves as RT2-06's unpaid-wages rule. A driver struck quits that night unless his nerve is low, when he stays and his loyalty falls two bands. Mickey's people never go to the police (ruling of 1 Oct), but the street hears within a day and regard falls a band.
- Standard: Every first blow on his own people has a stated cost and a way back; the third is final; Mickey's people never report it. Test: S: one, two and three strikes on Ron, Sheila, Pauline and a driver; who leaves, who returns, what the street says.
- Source: RT-09; RT2-05; RT2-06; ruling of 1 Oct. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P01, D6) for him to overturn; the combat pass's CS-21 covers striking crew in general, this part names the four people.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G08.

### WI-P14 A dismissed man's grudge

- How it works: A crewman or driver sent away keeps what he knows (memory is permanent). If his loyalty was low when he went he may sell it to the rival whose eyes are nearest (one hook against Frank), or, with his nerve broken, tell Ellis what he saw first-hand (a statement only for deeds he witnessed). A man sent away fairly (paid up, with a word) holds unless leaned on. Ron and Sheila cannot be dismissed in Act I, because the arrangement needs them (2.9); after Act I, sending either away is WI-P01's third-strike state without the blow.
- Standard: Every dismissed man keeps what he knows; what he does follows his temper and how he was let go. Test: B: dismissals at high and low loyalty; hooks and statements logged.
- Source: 2.11.3; RT-07; MEM-09. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P14, D6) for him to overturn.
- Status: decided. Coverage row: none yet.

### 2.11.4 Crew pay and the cut

- How it works: A driver keeps half of his car's takings and the firm pays fuel and cover (his pick of 24 Nov; the weekly £90 wage is replaced); drivers leave if unpaid or frightened (what unpaid means under the split is not written: gap). A man on a night job gets a cut (£10 to £40) agreed in a line of talk before it, paid from the tin. Going alone keeps the whole take but brings no second man. Paid short or late, a man's loyalty falls and he asks for his cut first, the sign before breaking; paid fairly he holds longer. Every pound paid out balances in the flows ledger.
- Standard: rule: S: a seeded night job paid short lowers that man's loyalty and he asks for his cut before any break; every pound paid out balances in the flows ledger. Test: S: a seeded night job paid short lowers that man's loyalty and he asks for his cut before any break; every pound paid out balances in the flows ledger.
- Source: DESIGN-ADDENDUM-2026-11-20 A40 (from REFERENCE-MECHANICS-2026-11-20 M7.8) (reference game). Designed in: DESIGN-ADDENDUM A40; DEFINITIONS G8, RT-17; DESCRIPTION-COPY-2 §22
- Status: pending (a reference-game lead; measured only when STATUS.md marks it solid). Coverage row: 2.11.4. Conflicts settled: C-286.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-06 cars and men show harm; no repeated care action required; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-03 each rung adds a weekly cost; outgoings at least half of income each Friday; decided. None measured.
- Economy (24 Nov, section 2): Men's night cuts £10 to £40 from cash; a man posted at the gate, cold store or landing £40 a week (judgement, a part-time wage beside the £227 manual figure). Short pay is recorded and lowers loyalty. The honest firm would pay yard men from the book.
- Economy conflict C-322 (run 5): Settled: the part now carries his ruling of 24 Nov (the driver keeps half his car's takings). Still open: nothing; the loyalty and short-pay rule for night cuts stands.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G07, G10.

## 2.12 Position in the town

The rise under the hood: never a number.


### 2.12.1 The name ladder

- How it works: Each person uses the name they have reached: the new owner, then Nowak, then Frank, then Frankie (Frank to most and Frankie to two or three at rung 4). The gate is knowing, not liking: a man who fears him may still call him Frank. A step never goes back, and each step up is heard within a game day of being reached. Sheila withholds his name until she trusts him; her trust is a state the town sees, not a day count (answered 24 Nov: his ruling on Q7). The clean week in which he never asked her to put the books off was the meanwhile build; what the state is and what shows it is not yet written (gap).
- Standard: canon; ER-RISE-02 (heard within a game day, never goes back); Sheila's trust a state the town sees (his ruling of 24 Nov) Test: S: each step heard within a day
- Source: canon premise; ruling 29 Sep; canon of 24 Nov (the lead is Frank Nowak; the ladder is the new owner, Nowak, Frank, Frankie); Sheila's trust: his ruling of 24 Nov (RULINGS on wip, his decisions page) (his ruling or canon). Designed in: canon (Premise and cast); DESIGN §14 (ER-RISE-02); DESCRIPTION-COPY-2 §26; RULINGS 29 Sep
- Status: ruled (his ruling or canon). Coverage row: 2.12.1. Conflicts settled: C-284.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-02 each decision talk has two outcomes that turn on state he can see or know, reason said; decided. None measured.
- Story needs (frame, 24 Nov): the name ladder (the new owner, Nowak, Frank, Frankie) heard within a game day of each rung and never going back, with Sheila's exception (SYSTEMS-THE-STORY-NEEDS S1, S40). Covered; Sheila's trust is still open as Q7.

### 2.12.2 Rung table

- How it works: Four rungs, each on exactly its holdings. Rung 1, the nephew: two cars, two drivers, Ron, Sheila, £23.50, the debt book; opens the street, the rank, the landing. Rung 2, Nowak: his answer to Sheila, a third car, a first recruit; opens Mickey's locked office and the real book (on trust) and Rita's back room. Rung 3, Frank: five cars, a night desk, a first front, a first round and the cold-store contract; opens the Harbour Board's counter and a solicitor. Rung 4, the port's man: fronts and rounds across the Hook (at least two of each), men at the dock gate, cold store and landing, a brief on call; opens the sit-down and people stepping aside. An honest firm stops at rung 2 (his pick of 24 Nov, advisor 347).
- Standard: As RT-04: each rung on exactly its holdings; what opens at each rung opens then and not before; an honest firm stops at rung 2 (his pick of 24 Nov). Test: B: rung climbs with holdings added one at a time.
- Source: honest firm stops at rung 2: his ruling of 24 Nov (RULINGS on wip, his decisions page) (his picks, advisor 347); earlier: the description, section 32; RT-04. Designed in: DESIGN §14; DEFINITIONS §2.12.2, RT-04, RT2-01, RT2-09; DESCRIPTION-COPY-2 §26
- Status: decided (his ruling of 24 Nov sets that an honest firm stops at rung 2; the rest is design). Coverage row: 2.12.2. Conflicts settled: C-057, C-058, C-288.
- Economy (24 Nov, sections 0 and 7; ruling): An honest firm stops at rung 2, because rung 3 needs a front and a round; the clean firm stays a respectable cab office. Rung 2 brings the third car on terms, the £90 deposit from the book. Run: racketeer rung 3 in week 5, rung 4 in week 9; mix rung 3 in week 7; honest and lazy never past rung 2.
- Economy (24 Nov, section 5.2 and 7): Smuggled tobacco is a night lever tied to rung 4 posts: two cases a week pass unseen, four with men at the gate; pushed past, customs take the week's load and Ellis hears (run: seizures and three arrests within three weeks).
- Depth audit (30 Nov, 2b.2): Rung 4's "fronts and rounds across the Hook" reads: at least two of each, and a paying door of Frank's or a held post in more than half the Hook's patches (2.17.1; first value, to be run in the economy run with rivals collecting). EC-07's "the Widow's ground" is the dock gate patch while she holds or contests it: a load of Frank's seen crossing it by her people is a sighting on her ground (RT2-07), never a deed, so the Widow is one of the loads' learners (F02); taking the gate's post or a door there from her is the deed.
- Economy conflict C-334 (run 5): The table asks for a first front and a first round for rung 3, and RT2-01 says the contract comes before rung 3, yet the design pays the contract's £40 a week from rung 3 and the run does not model the recruit (rung 2), night desk (rung 3) or three posts (rung 4). The table wins; his ruling that an honest firm stops at rung 2 agrees. Contract income from rung 3 is the design's own looseness (RT2-01 notes the circle).
- Story needs (frame, 24 Nov): four rungs on exactly their holdings (SYSTEMS-THE-STORY-NEEDS S1). Covered; the gaps the blueprint already lists stand (what earns "Nowak" before rung 2, rung 4 fleet size).
- Rules (question passes, 25 Nov; BLUEPRINT-12): G25, G20.

### 2.12.3 Access and soft keys

- How it works: Access is by soft keys: standing, dress, an introduction, an appointment the Fixer brokers. The Harbour Board's counter refuses him in the arrival clothes and lets him in with the decent jacket (£45); any door that opens to him clean refuses him bloodied or filthy. Three outfits across the game (as he arrived, the decent jacket, the good overcoat £90) plus a dark coat for nights; the licensing hearing needs the decent jacket or better.
- Standard: Each soft key opens exactly its doors: the Harbour Board's counter refuses him in the arrival clothes and lets him in with the decent jacket; any door that opens to him clean refuses him bloodied or filthy. Test: B: the same doors tried in each outfit and state.
- Source: The description, section 32. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.12.3, RT2-18, G8; DESIGN §14; DESCRIPTION-COPY-2 §26
- Status: decided. Coverage row: 2.12.3.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-03 each person at the refuse rung refuses Frank something within two game days; decided. None measured.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-02 each decision talk has two outcomes that turn on state he can see or know, reason said; decided. None measured.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-03 Acts II and III each open a new place or way; decided. None measured.
- Studies: aaa-studies/IMMERSION-FEATURES.md: IM-02 every daily act pays in the town; decided; IM-05 a coat seen at a deed stays recognised until he changes coat; washing clears blood only; decided. None measured.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G11, G22.

### 2.12.4 Greetings by regard

- How it works: How the rise is heard in the street: greetings by regard (afraid, angry, knows and likes him, his appearance, neutral), at least 6 lines per situation per kind of speaker. A nod, a door held, a path cleared, 'morning, Mr Nowak', or a street that goes quiet. A person's own line is said once a day and a shared line once a week per street; everyday street talk comes at most every 45 s. Walked at rung 1 and at rung 3 the same street gives at least three differences a newcomer can point to. Street lines number 60 own street lines for each of the 12 people seen most, 30 for the rest (FIT-L01); residents (200 to 300) share lines and each has about 5 own lines, made after the first loops (his ruling of 24 Nov, Q9 and R13).
- Standard: At least 6 lines per situation per kind of speaker (DESIGN §11); street lines 60 own for each of the 12 people seen most, 30 for the rest (FIT-L01); residents 200 to 300 with shared lines plus about 5 own each, after the first loops (his ruling of 24 Nov) Test: H: same street walked at rung 1 and rung 3 (ER-RISE-03)
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page) for the line counts; DESIGN §11, §14 for the rest. Designed in: DESIGN §11, §14 (ER-RISE-03); DESCRIPTION-COPY-2 §26; ONE-SHOT-PROMPT 32
- Status: unmeasured (his ruling of 24 Nov sets the line counts; the rest is design). Coverage row: 2.12.4. Conflicts settled: C-289.
- Prior research: production/cloud-week/lines: 1,626 ambient lines, at least 8 per kind and situation, with silence rules, not yet merged; the count of 6 is met on paper (PRIOR-RESEARCH-INDEX section 4 item 6); KCD2 crowd pool median 5 variants, repeat gap 32 s is a file-read lead.
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-06 every person answers a street manner within 1 s (ruled, though the study says measured). None measured.
- Data (run 5): exact values in production/lane/blueprint/data/lines/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Story needs (frame, 24 Nov): each rung change said to Frank's face by a named person within a game day, Pauline's on-air name following the ladder, and each rung adding one new kind of night job (SYSTEMS-THE-STORY-NEEDS S2). Partly covered by greetings by regard; missing is the "named person says it within a game day" rule for every rung and the new job kind per rung.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G26, G01, G07, G11, G08.

### 2.12.5 Property that reacts

- How it works: Each rung changes at least three things a newcomer can point to. The office fills (a night desk, more phones, the board crowded) and the flat above stops being Mickey's; his cars pass him in the street. The rung 1 street and the rung 3 street, walked, differ in at least three listed ways.
- Standard: Each rung changes three things a newcomer can point to (ER-RISE-03) Test: H: office at rung 1 and rung 3 compared
- Source: DESIGN §14 (no reference figure yet). Designed in: DESIGN §14 (ER-RISE-03); DESCRIPTION-COPY-2 §26
- Status: unmeasured. Coverage row: 2.12.5.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-01 three changes a week a returning player can point to; decided. None measured.
- Studies: aaa-studies/MONEY-AND-PROGRESSION.md: MP-07 no purchase raises a fighting, driving or speaking value; decided. None measured.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-02 Act II in at least four stages of 4 real hours at most, each ending in a rung change; decided. None measured.
- Prior research: aaa-studies/MONEY-AND-PROGRESSION.md MP-07: KCD2 skills reach about 20 of 30 by the first region's end and late Henry is a powerhouse (two reviews, thin); growth here is mainly position (his ruling of 23 Nov: practice, taught skills, hand skills at most a quarter better).
- Data (run 5): exact values in production/lane/blueprint/data/rooms.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G20.

### RT-07 Hooks and knowledge as leverage

- How it works: A hook is a fact Frank holds (a Ledger People line he is sure of) about a person which that person would not want told to a named other. He gets one by being told (Darren sells what he hears), seeing it himself, or from Mickey's real book. Spending it is one line of talk and buys a recruit (quick, brittle), an answer to a pressure, or a counter at a sit-down. A hook is spent once: the person now knows Frank knows and remembers. A 'guesses' line is no hook; using it is a bluff that works only if believed.
- Standard: Hooks exist only from a perceived source; spent once; a hook recruit breaks sooner than a need recruit under the same pressure. Test: B: recruit two men by each road and apply the same pressure; hook use logged.
- Source: The description, sections 24 (Ledger certainty), 27, 29, 30. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-07; DESIGN §12; DESCRIPTION-COPY-2 §38
- Status: decided. Coverage row: RT-07.
- Economy (24 Nov, section 5.4, EC-09): A hook spent for money takes what the person's purse holds (£50 to £300; the run uses £120) and is spent once; the person hates him and is a teller waiting. Rationed by hooks, never a timer, about one a fortnight at most; 0.6 of a case point. Judgement.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G05, G03, G13, G04.

## 2.13 The escalation dial

Fists, shown, fired, war: a fact in the town's memory, not a meter.
- Prior research: game-design/combat-design.md (12 Oct): eight-rung ladder (stare, square up, threaten, shove, strike, weapon out, weapon used, kill); most confrontations end on rungs 1 to 4.

### 2.13 The escalation dial

- How it works: The dial is a fact in the town's memory, not a meter, in four states: 0 Fists (nobody carries a gun); 1 Shown (a gun has been seen, news across town, the rivals' top men start carrying); 2 Fired (a shot heard to about 177 m by day, kept for good; armed officers come slowly; Ellis up a step); 3 War (a few named men on each side carry and everyone knows who; armed cars and stop and search; watchers run sooner, night fares fall; a shot can kill, each death named and permanent). Fired moves to War on a second shooting by a different side, a named man wounded by another firm's shot, or more than two of Frank's men seen carrying. It never moves on a deed nobody saw or heard, and falls one step after about two quiet game weeks, never back to 0.
- Standard: ER-FIGHT-08, ER-FIGHT-09 (guns and killing stay rare at every state); falls one step after about two quiet game weeks, never back to 0 Test: S: dial never moves on an unseen deed; War weeks counted
- Source: ruling 18 Nov; DESIGN §7 (his ruling or canon). Designed in: DESIGN §7 (ER-FIGHT-08, -09); DEFINITIONS RT-12; RULINGS 18 Nov; DESCRIPTION-COPY-2 §27
- Status: ruled (his ruling or canon). Coverage row: 2.13.
- Story needs (frame, 24 Nov): the escalation dial 0 to 3, moving only on what was seen, read directly by the quay's "fists unless Fired or War" (SYSTEMS-THE-STORY-NEEDS S4). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G27.

### RT-12 Escalation dial War trigger

- How it works: Fired moves to War when the town learns of either a second shooting by a different side from the first or a named man of one firm wounded by a shot from another. Frank's men seen carrying (more than two, each seen by someone) also move it. Nothing that nobody saw or heard moves it. It falls one step after about two quiet game weeks, never back to 0.
- Standard: War only on these learned events; never on an unseen one; the fall rule as the description. Test: B: seeded sequences of shootings seen and unseen; the dial's state checked.
- Source: The description, section 33. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT-12; DESIGN §7; DESCRIPTION-COPY-2 §27
- Status: decided. Coverage row: RT-12.
- Prep: NUMBERS-RUN R4: the dial and Ellis each fall one step after about two quiet game weeks (RT-12, RT-13), so in a 5-week Act II either falls at most twice; the cooling numbers were set for 7 weeks and should be re-read when the panel plays a 5-week Act II. No rate change proposed. RT2-14's first gun ways can arrive in Act II's first week for a player Sheila trusts early.

## 2.14 Each person's temper

Nerve, loyalty and readiness to talk for each named person.
- Prior research: game-design/town-traits-draft-2026-09-29.md: nerve, loyalty to Frank (a stranger 0.3), greed and a 'police never' flag drafted for all 41 residents (Ron 0.8/0.7/0.3, Sheila 0.6/0.6/0.2); ready, pending his scope answer (Q6).
- Studies: aaa-studies/TALK-AS-PLAY.md: TALK-09 no empty dodge: a reply lacks neither a fact nor a stated reason; decided. None measured.

### 2.14 Each person's temper

- How it works: Every named person has five dials from 0 to 1: nerve (how hard to frighten), greed (how readily money moves them), mouth (how much they pass on), law (how readily they bring the police in) and grudge (how long they hold a wrong). Regard (goodwill to Frank) is a state that moves in play, not a dial; keeps-quiet-for is one of four words (owner, friend, anyone, nobody). So the same deed goes differently with different people there: Ada reports, will not be frightened or paid and would never work for him; Darren keeps quiet, folds to a word, takes the money and joins; Grace reports and refuses everything. One home: temper/tempers.json (119 people); data/people/ derives from it. Each person has at least one dial at 0.2 or under or 0.8 or over, and no two principals, firm or regulars share all five. The old four (nerve, dutiful, willingness, keepsQuiet) and venal, talk, discretion are retired.
- Standard: Every named person their own temper; in the test week over 118 townspeople at least 40 distinct behaviour patterns (56 measured against 3 under the old values) and no group behaving identically larger than 15 (10 measured); a seen wounding reported by 20 to 45% (41% in the check), a word yields 15 to 45% (42%), a week's money taken by 20 to 50% (37%); the proposed bands are the temper job's, which he may reset. Test: S: temper_sim.py week and the seven asks put to everyone; the same deed goes differently with Ada, Darren and Grace; golden rows before the formulas land
- Source: his ruling of 24 Nov (Story: "each a temper") and his answer to Q6 (every named person their own temper, per the temper job's handover); the five dials, formulas and bands are DECIDED by the temper job for him to overturn (temper/TEMPER-MODEL.md sections 2, 3 and 7; research in temper/RESEARCH.md: HEXACO, Pletzer 2019; Maynard 1994; Fehr 2010; Philpot; Banerjee; Short, GDC 2017). Designed in: QUESTIONS 3; DESCRIPTION-COPY-2 §5; DESIGN §2
- Status: ruled (that each person has their own); the dials and values are decided, not measured against real play. Coverage row: 2.14.
- Data (temper job, 24 Nov): values in production/lane/blueprint/temper/tempers.json; data/people/ derives from it (tools/wave2/build_people.py, validate_data.py: 338 passed, 0 failed). Fits people/ as built at lane-2026-11 after ecc0ee9.
- Story needs (frame, 24 Nov): values for the core six and thirty supporting people from their casting sheets (SYSTEMS-THE-STORY-NEEDS S14). Covered by the values; the residents to come take theirs in the seeded pass (rule in cast.json).
- Open (temper job): crew break pressure (2.11.2); rival men's regard for their head (a tie, no data); facet-level evidence does not exist, the dials sit at factor level.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G26, G07, G04, G19, G27.

### 2.14.1 The brain level: rules or AI proposes (pending his decision)

- How it works: Every time a named person must answer Frank, the Core builds one decision request (the person's dials and regard, facts held, the player's line, and the allowed set the temper rules permit here). Two modes answer it: Rules, today's design (the Core picks by the temper formulas, the model only voices it) and Propose (one call returns action and reply; the Core carries out only an action inside the allowed set). Money, freedom, life and the story's turning points always take the rules' action. For the fourteen principals an optional wording overlay may retell what they hold in their own slant, off until tested on and off in the loops; who knows what stays with 2.4.1. One setting per tier, a cassette for deterministic replays. Pending: after Monday's playthrough and town-fabric pass, V1 to V4 and the hybrid V2 are re-run on the newest rules, dead asks counted; V5 is dropped; the design stays as it is until he decides on the result.
- Standard: No carried-out outcome outside the allowed set; zero impossible asks granted on the red-team set; knowledge spread identical with the overlay on or off; first word within 2 s (two serial calls measured about 2.8 s, a miss); spend under US$0.05 an evening for the overlay. Test: S: the 30 breaker talks in both modes, cassette replay identical; H: the friends' evening, both modes. Not measured; the numbers wait for the re-run.
- Source: his ruling 24 Nov (advisors 371-372, RULINGS on wip: gossip stays on the rules until the wording layer is tested; re-run on the newest rules; V5 dropped; design stays until he decides); ai-brain/RESULTS.md and REVIEW.md (V2 2.92 retellable moments an evening against 1.83 for V1, one judge, proxies; the guarded hybrid not run); ai-brain/BRAIN-SWITCH.md (8.13.1 to 8.13.4, proposed).
- Status: pending (his decision after the re-run). Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G02.

## 2.15 The firm runs without him

Kevin drives days, Terry nights; the book fills slowly; the firm's name rises and falls.


### 2.15.1 Fleet and drivers

- How it works: Two cars and two drivers at rung 1 (Kevin Needham days, Terry Hodgson nights), a third car at rung 2, at least four for the cold-store contract, five at rung 3. A car is bought from a man selling one or from the used-car lot by the north road (£600 to £1,200); a driver is hired from the regulars or a stranger who asks at the counter; drivers leave if their half is under £60 two weeks running, or if frightened. The board is a chalkboard in the office with a line per car and driver; it takes a minute a day at most and Pauline runs it if he never touches it. Car two is Mickey's own and cannot be sold, seized or wrecked for more than a day.
- Standard: Two cars and two drivers at rung 1, five cars at rung 3 (DESIGN §14) Test: S: a bought car joins the board and the ranks; addendum rules ER-FIRM-01 to 02
- Source: DESIGN §14 (no reference figure yet). Designed in: DESIGN §12, §14; DESIGN-ADDENDUM A14; DEFINITIONS RT2-01, RT2-06, G8; DESCRIPTION-COPY-2 §23
- Status: unmeasured. Coverage row: 2.15.1.
- Prior research: production/art/mickeys-cars drew the office for nine cars; production/specs/hook-cast.json has Mickey's open 7 to 27 every day, while cab-operations.json differs.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 4, EC-03): More cars come on terms: about £90 down and £22 a week for a year from the book; a missed week is a letter said by Sheila, two and the car goes back; Mickey's car two is never taken. Outright price £600 to £1,200 (the run uses £900). Judgement (no 1990 used-car list reached). A steady player reaches five cars inside Act II (run: week 6; racketeer week 4; honest week 7).
- Economy (24 Nov, section 4; ruling): A driver whose half of the takings is under £60 for two weeks running leaves, or if frightened. Drivers are not paid a wage. Judgement; the run records such weeks, none on the recommended figures.
- Economy conflict C-323 (run 5): Applied: the part says cars on terms (£90 down and £22 a week) under the half split, and drivers leave if their half is under £60 two weeks running. Won: his ruling where one speaks, else the newer economy design.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G20, G14.

### 2.15.2 Ranks and accounts

- How it works: The rank outside Mickey's is his. The ferry rank and a second rank are won by being there with a car on the board five days in a fortnight, or by a word with whoever holds them. Accounts open in order: the cold-store contract, the Harbour Board's late men, a solicitor's office. The cold-store manager offers the contract once the packing shift has been met on time five mornings in one game week and the firm holds at least four cars; it is lost after three missed mornings in a week and can be won again once. From rung 2 each car on a good rank takes £210 a week, £105 to the book (£125 with the cold-store contract), under the half split (economy design of 24 Nov).
- Standard: A rank is won by either road and never otherwise; accounts open in that order, each at its rung (the cold store at rung 3); "enough days" is five days in a fortnight (a balance figure checked with GD-07). Test: B: rank presence runs; account order.
- Source: The description, sections 28, 31. (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §2.15.2, RT2-01, G8; DESIGN-ADDENDUM A14; DESCRIPTION-COPY-2 §23
- Status: decided. Coverage row: 2.15.2. Conflicts settled: C-059.
- Prior research: research/cab-office-1990: radio licence 120 pounds a year, VAT threshold 25,400 pounds, settle about 49 to 54 a week bear on ranks and accounts; the laundering cap for a cab office is still owed from the 28 Sep outline.
- Data (run 5): exact values in production/lane/blueprint/data/places.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy conflict C-324 (run 5): Applied: the part now says takings £210 a week, £105 to the book, £125 with the contract (economy design, newer); the ruling only fixes the half split.
- Story needs (frame, 24 Nov): ranks (SYSTEMS-THE-STORY-NEEDS S43). Covered.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G20.

### 2.15.3 Other firms on the ranks

- How it works: One other minicab firm works the Hook, a small outfit with two cars whose owner is a new minor person. It takes the fares people stop giving Mickey's after a hit-and-run and gives them back as the talk fades. It is a business, never a fourth rival and never a crime faction.
- Standard: 'People ring another firm for a while' (DESIGN §5); the three rivals stay three (canon) Test: S: fares move to the other firm after a drive-off and come back
- Source: DESIGN §5; canon (his ruling or canon). Designed in: DESIGN-ADDENDUM A14; DESIGN §5; canon (three rivals)
- Status: ruled (his ruling or canon). Coverage row: 2.15.3.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G20, G01, G10.

### RT2-06 The firm failing for good

- How it works: The firm has a floor: the office, Pauline's radio and car two are never lost; car two cannot be sold, seized or wrecked for more than a day. The fare book never goes below zero; unpaid wages make drivers leave; Pauline leaves after two unpaid weeks and comes back when paid (until then fares come only by the office phone when Frank is there). Sheila leaves if asked to put the books off three counts running; without her there is no count and no wash, every week without her reads as put off, and she comes back if Frank calls at her house after a game week in which he asked nobody to put the books off. From any failed state but a revoked licence the way back is the same: drive car two, pay Pauline, hire a driver, buy a car at the lot.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-06 Test: B (bot), as written under RT2-06
- Source: design pass 3, RT2-06 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-06, RT-16, RT2-18; DESCRIPTION-COPY-2 §20
- Status: decided. Coverage row: RT2-06.

### WI-P04 The firm while Frank is held

- How it works: Under 24 game hours held, the firm runs by its floor (2.15, RT2-06): Pauline dispatches, drivers drive, rent and wages fall due as normal, and a job or story appointment inside the hold is missed and settles by the clock as any missed appointment (windows, not minutes). A driver arrested or frightened while carrying something for Frank: goods or the envelope are kept as WI-P03; his nerve decides whether he names Frank (a statement only if he saw the deed; otherwise a lead to Ellis, a talk entry); a body in his boot is a killing found, and he is a knower with his nerve; Frank learns it from Pauline's radio within the game hour. Longer holds on a killing charge: LH-07.
- Standard: Every hold has a stated effect on the firm and the jobs; a crewman's arrest traces to Frank only through what the crewman perceived. Test: S: a 22-hour hold across a night job and an appointment; a driver stopped with goods, the envelope and a body.
- Source: 2.15; RT2-06; RT2-17; FF-05. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P04, D6) for him to overturn.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G15.

## 2.16 Death, bodies and the missing

A killing is permanent and remembered forever; a man who stops keeping his routine becomes the town's question.
- Studies: aaa-studies/FAILURE-AND-FRUSTRATION.md: FF-04 a cost to body or standing shows and has an end or a way back; decided. None measured.

### 2.16 Death, bodies and the missing

- How it works: A killing is rare, permanent and remembered forever; a body never cools in talk and is never wiped. Frank cannot die: beaten, he comes round on the pavement, in Grace Rinaldi's kitchen or in hospital, in control within 60 real seconds. Fists never kill on open ground; a fall onto a kerb's edge, a step or a wall's foot within 3 s of a heavy blow, when the man was already spent, can kill, rarely (critical 1 in 50 such knock-downs, about half of those die; RT2-12). Finishing a downed man is a separate decision, asked twice. A fire can kill: a death by fire is a killing like any other, to the town and the police (his ruling of 25 Nov, advisors 374, 375). Anyone down, out or dead can be searched (1.6.2). A body left where a routine passes is found; a body in the dock surfaces in days to weeks unless weighted, a buried or hidden one is found only by search, dog or smell (2.5.5), a constable within two game days (LH-01), and the missing man becomes the town's question. The blow on a downed man stays, fully animated with no cut-away (his ruling of 24 Nov, Q4; PEGI 18 within canon's limits: the blows fully animated, the gore light).
- Standard: Killing possible, rare, permanent, remembered forever (canon) Test: S: a missing routine is noticed; a body never cools
- Source: canon content rule; the downed man: his ruling of 24 Nov (RULINGS on wip, his decisions page) (his ruling or canon); fire and searching: his ruling of 25 Nov (advisors 374 to 377). Designed in: canon (content rule); DESIGN §7; DEFINITIONS RT2-11, RT2-12; ONE-SHOT-PROMPT 14
- Status: ruled (his ruling or canon). Coverage row: 2.16. Conflicts settled: C-503.
- The gap the bar leaves (catalogue 23 Nov, rank 13; seen in 1 game): A regular who stops appearing is noticed, asked after and talked about. Already covered for a killed or missing man; partly for an ordinary absence such as illness. Feature only; no timing; the part's status is unchanged.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G18.

### RT2-05 Killing principals and needed people

- How it works: Frank's line is dropped (his ruling of 24 Nov) and keeps no one from his hands; it once kept Sheila, Pauline, Ada, June, Alison, Ellis, the Widow, Father Walsh and anyone of sixty or over, whose fallbacks by role WI-P02 writes. Anyone can be killed or hospitalised and the story falls back by role: Ron's asks come by the outfit's man at the office door; Darren's tips come through Pauline's radio talk and the caff, his debt closed; Kevin or Terry, a car short until a driver is hired; a rival head, his lieutenant takes the ladder at the same rung, holding of the deed what his firm's people hold (BF06; the chair two deep and the men as 2.10.6); Garbutt gone means no reads or truce; Danby gone ends that friendship; a hurt person is absent for the days their hurt sets; the beat constable's place goes to the second constable from the next night; the cold-store manager's deputy holds the contract; the car-lot man, cars come from a man selling one; Iveson, the fire thread runs on through Alison and Ellis, his debt closed; the dock gun seller, guns come the other three ways; the landlord's agent, letters by post; Rita, her back room's buying passes to Wayne's pawn on North Road (2.7.6), where rung 2 opens Rita's back room it opens Wayne's instead (2.12.2), and her watching for Danny passes to his own men (Fewson on the ferry rank), then, with Wayne gone too, the buying goes to what is left at Hal's back door; Wayne, his £30 is struck from the debt book as Darren's is and his pawn's buying passes to Rita's back room, then to the second-hand shop and the scrap yard (2.7.6); Hal, what is left at his back door goes to Rita's back room, then to Wayne's pawn; Ian Megginson, locks for the crew pass to Les Cotterill, the other locksmith, then to Tadeusz Wrona at the ironmonger's, who cuts keys from a key Frank holds and opens no lock; each one's side story closes with a change to what someone knows (law 7). Act II's beats, the sit-down and Act III never depend on one killable person.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-05 Test: B (bot), as written under RT2-05
- Source: design pass 3, RT2-05 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-05; DESCRIPTION-COPY-2 §38
- Status: decided. Coverage row: RT2-05. Conflicts settled: C-285.
- Data (run 5): exact values in production/lane/blueprint/data/people/ (data build wave 2, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Story needs (frame, 24 Nov): three chairs of fallback carriers (the opponent's place, the bond's place, the book's place if Sheila has left) (SYSTEMS-THE-STORY-NEEDS S33). Partly covered: role fallbacks exist for rival heads and others; these three are missing.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G22, G10, G19.

### WI-P02 Fallbacks for everyone the dropped line once shielded

- How it works: The line is gone (his ruling of 24 Nov), so each person it shielded gets a fallback by role, as RT2-05 does for the rest. Sheila: the count and wash pass to Pauline at half the wash, one week in four put off by mistake; her place in the ending's friends is empty. Pauline: the board and radio pass to Kevin's sister-in-law, hired from the counter at the same wage, a fare in four missed. Ada: her witness role on Frank's side is lost; the parade's watching passes by routine. June: the envelope and Mickey's family thread pass to Father Walsh, who holds Mickey's letter. Alison: the paper's side passes to a Pilot staff reporter, and the fire thread runs on through Ellis. Ellis: DI Hebden (LH-13). The Widow: her lieutenant takes her ladder at the same rung. Father Walsh: a supply priest from Fairview; Mickey's letter, if June is gone too, goes to the solicitor's office. The retired doctor: stitching only at the hospital, where a knife wound is noticed (2.18). Anyone of sixty or over: as their role. A second death in a chain falls to the role's generic holder named from cast.json.
- Standard: Act II's beats, the sit-down, Act III and the endings never wait on one killable person, two deep. Test: B: each named person killed in turn at Act I's end and again at Act II's start, with the first fallback killed too; the story bot reaches an ending every time.
- Source: his ruling of 24 Nov (Q3, line dropped); RT2-05; C-285. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P02, D6) for him to overturn; the generic holders are for the keeper to name from cast.json.
- Status: decided. Coverage row: none yet.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G22, G10.

## 2.17 Fronts and rackets held

Taking a share of a business, putting a man in, money and trouble coming back; run through people, never sliders.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-01 three changes a week a returning player can point to; decided. None measured.

### 2.17 Fronts and rackets held

- How it works: A front is a share of a real business on the street (the launderette, the caff, the empty unit once let), got by money, a favour or pressure. It washes night money through its till, hides men and things, and is a place his men are. A round is a set of payments collected on a day by a man of his crew; trouble on it comes back to Frank through that man. Each has a named man with a temper and is a target for rival pressure. An owner folds to a squeeze if nerve is under 0.4 + 0.3 x menace - 0.1 x grudge or regard is 0.6 or more; after three squeezed weeks one with grudge refuses and tells. Rung 3 needs a first front and round, rung 4 at least two of each. No stock, prices, sliders or screen; money arrives as the man brings it, short if the man is.
- Standard: A first front and a first round at rung 3 (DESIGN §14); empire as management on the street (his lesson 8); not an economy game (canon); fold rule as stated. Test: S: a front pays through its man; trouble at it reaches Frank through people; addendum rules ER-FRONT-01 to 02
- Source: DESIGN §14; canon (DECIDED by the design proof, for him to overturn); fold rule DECIDED by the temper job (temper/TEMPER-MODEL.md section 3, nerve). Designed in: DESIGN §14; DESIGN-ADDENDUM A15; DESCRIPTION-COPY-2 §25; DEFINITIONS RT-04
- Status: decided. Coverage row: 2.17.
- Data (run 5): exact values in production/lane/blueprint/data/places.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Economy (24 Nov, section 5.1, EC-06): Protection is £5 to £15 a shop a week by what it can bear (eight shops at £10 is about £60 a week to the tin); the man on the round keeps a quarter. Asking past what a shop can bear raises its board and thins its trade; after three squeezed weeks the owner refuses and tells; four losing weeks shuts it. At £40 a shop Frank ends the story poorer (£224 against £785 at week 7). Judgement (margins from the shops file).
- Depth audit (30 Nov, 2b.3): a front may now also be a business owned whole or held through a nominee (2.7.9, 2.7.10); pressure or a favour stands for money only in a handshake share, never on paper (NF05); each front adds its wash column to the count's limit by the share held (2.7.3); front matters come by 2.7.12 (one a week, plus one for each three holdings past the first; figure: item 4b).
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G20, G07.
- Depth audit (30 Nov, 2b.13): the insurer as a learner, one row for economy v2 E7's learner table at its adoption (E7.3: a source with no learner may not be built). Law 4, with law 1; Rules: G27, G18, R05, R13; stage 3. Source: claims on an insured holding. Learner: the insurer, through its adjuster and the claim file kept at its office (property v2 P6.2 to P6.4 already read the file; the role is two deep, BF04). Signal: a claim by the same policyholder, or on the same premises, within a year. Step: a second claim goes to the police unless the brigade read the fire accidental (G18: insurers follow the brigade's reading); a third ends the cover and no other insurer takes the premises, so a further fire leaves them boarded until a newcomer takes them (BF16). The file is a record (R05), so E7.2's halving does not wipe it within its year. First values to run.

### RT2-09 Turf: posts held and lost

- How it works: The three posts (the dock gate, the cold store, the landing) are held by one crewman each, standing there by his routine: the dock gate and cold store 06:00 to 22:00, the landing 22:00 to 02:00. Contested: a rival's men stand there too and it is a stare each time Frank or his man arrives. Lost: the post's man poached, frightened off, arrested or killed, the post empty three game days, or a sit-down defied and lost on it. Retaken by putting a man there and winning the stare or the fight. Holding all three is part of rung 4; losing one never drops the rung but costs: the landing loses the night runs, the cold store puts the contract at risk, the dock gate brings the Widow's tax back.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-09 Test: B (bot), as written under RT2-09
- Source: design pass 3, RT2-09 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-09; DESIGN §14; DESCRIPTION-COPY-2 §26
- Status: decided. Coverage row: RT2-09.
- Data (run 5): exact values in production/lane/blueprint/data/timetables.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.
- Story needs (frame, 24 Nov): a post stands while its man is loyal and has the nerve, and the player is called only to one authored crisis per post (landing by night, cold store before dawn, dock gate by day) (SYSTEMS-THE-STORY-NEEDS S12). Not covered; the part says the opposite (see CONFLICT).
- Story conflict C-337 (run 5): The part has a post lost after three empty days and a stare each time Frank arrives, while the story drops the daily stare and the three-day count and calls him only to one authored crisis per post. Until designed, the part stands; the need is a gap for the design proof.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10.

### 2.17.1 Ground: the doors that pay

- How it works: Ground is who the doors pay, read from the world each day and never stored as a score or shown as a colour. The Hook is cut into patches in the map data, each a stretch of street with its doors and, for three of them, a post (RT2-09). A paying door (a shop, a stall, a front, a trade) pays at most one firm: a protection obligation in force between its owner and that firm in the one ledger of obligations (G04), its collector's day its due time (R17); it changes firm only by its owner's choice under 2.17's fold rule. A patch is a firm's when that firm holds its post (where it has one) and collects from more than half its paying doors (where it has any). Contested: two firms each collect from a door there, or one holds its post while another holds its doors, or both stand on its post. Open: nobody collects there and nobody holds its post. Public bodies (the chapel, the customs house, the bonded store, the Harbour Board, the police) hold no ground and pay no one; a door nobody has asked is open, not anybody's; a rival's base pays no one. What follows uses rules that exist: a sighting on a rival's ground is a sighting in a patch he holds or contests, and asking his door is a sighting while taking it is the deed (RT2-07, RT2-08); a door asked by two firms tells each about the other through its owner (2.4.1), which is how wars between neighbouring firms start; the same holds the other way, so a rival's man asking one of Frank's doors is told to Frank's collector, and taking it is trouble on his round (2.17). Typed claims ("this street is mine now") are talk (RT-15, law 1): ground follows the doors. Rung 4's "fronts and rounds across the Hook" reads: a paying door of Frank's, or the held post of a doorless patch, in more than half the Hook's patches (2.12.2). Frank learns ground as a newcomer would: a shopkeeper asked "who do you pay?" answers by what she holds and her nerve ("Fridays, a lad of the Widow's", or nothing, frightened); collectors are seen on their day; men stand where their firm holds. The Ledger's Holdings page lists in words, by patch, the doors that pay him, and People notes what he knows a door pays; his reading at each act's end says it in words ("The fish dock is the Widow's. The parade is ours. The yards are anybody's."). No map colour, marker or count.
- Data (stage 1; first values for the data keeper, from map.json version 2026-11-24): a patches list in map.json and a patch id, beside the district id (district 1, the Hook), on every plot and door. The parade (Quay Street and Back Parade: ten trading plots and the empty unit once let; Mickey's is Frank's own); the quay west (the Quay's north side from the landing to the basin bridge: the smoke house, the snooker hall, Regent House, Rinaldi's, Metcalfe's, the second-hand shop, the chandler's store, the boxing club; the ship's stores shuttered); the landing (the ferry landing and its shelter; post_landing; no paying doors); the fish dock (the Quay east of the basin: the net store, the Widow's base; the fish merchants' office; the ice hut); the dock gate (Dock Road: the tea stall and the gate's sheds; post_dock_gate; the customs house, the bonded store and the Harbour Board public); the cold-store road (Holt's garage, two workshops, the cold stores; Agar's agents, his base; post_cold_store); North Road south of Chapel Lane (Harrison's, the corner shop; the Mariner boarded, not trading); North Road north of Chapel Lane (the used-car lot; Cammack's lock-ups, his base); the basin (Basin Road, Basin Top and Warehouse Row: Iveson's yard and the warehouses, owners to set); Chapel Lane (the barber; the chapel, its hall, the closed school, the allotments and the pigeon loft hold no ground). Ten patches, so "more than half" is six. Each door's starting payer and each post's starting holder are set with them (data/people already puts the Widow's men at the gate and the cold-store yard and Coult's men at the cold store; the protection round's six parade shops start unsigned). No other new field: the fold rule, protection, posts and the ladders hold the rest.
- Standard: Every patch's state is read from its doors' obligations and its post; no rival climbs on a question asked; a door changes firm only by its owner's fold; rung 4's reading can be checked by a newcomer walking the patches. Test: B: the generous route: Frank pays a door's weekly protection to the Widow himself on its owner's behalf, to win the owner's regard, then asks him to pay Frank. The door still pays the Widow; the owner's regard for Frank rises (G07) and his reading may add "generous" (G26); at the next collection the Widow's man hears it (law 1) and it is a sighting on her ground; when Frank asks, the fold rule decides with the regard he bought; no special case. Also: a question to a door that pays Cammack lifts no rung and the fold that follows lifts one; rung 4 counted from the world in the economy run with rivals collecting.
- Source: run B D2 (production/lane/helper/depth-audit/run-b/DEPTH-GAP-DESIGNS-2026-11-28.md) with CHECK2-DEPTH's four fixes (production/lane/helper/check-2/CHECK2-DEPTH-2026-11-28.md, part 2 (c)) and the fresh review's correction (production/lane/blueprint/depth/STEP1-CHECK2-REVIEW.md: map.json in the repository; patch ids stage 1, the rule stage 3); map.json read at source 30 Nov (production/lane/blueprint/depth/STEP2-SOURCES.md, Q7); Hobbs, "Organized Crime Families", Criminal Justice Matters 50, winter 2002/03, pp. 26 to 27, as read by run B on 28 Nov (British firms of the period lived mainly by extorting the businesses of their own neighbourhood and pushed against the next one). DECIDED by the depth audit 30 Nov (2b.2) for him to overturn; the patch list, "more than half" and rung 4's reading are first values, to be run.
- Status: decided. Coverage row: none yet. Stage: patch ids 1 (data); the rule 3, with RT2-07 to RT2-09 (STAGES.csv).
- Rules: G04, G10, G27, R14, R17. R19 is not absorbed; ground's rows in its form: a door lost leaves the rest of the round, its way back asking again once the owner's grudge has cooled; a patch lost is only its doors and post; a post as RT2-09. Law 4 (law 1 for what is seen and told).

### RT2-18 The licence hearing

- How it works: Agar's licence letter is his pressure; his threat is a hearing at the council's licensing committee (in the Exchange, reached at the soft edge, a talk scene under 2 real minutes). The firm keeps its licence if at least two of four hold: every car passed Agar's inspection (no unmended damage), the fare book's last four weeks have no week put off, Frank attends in the decent jacket or better, and no road deed charge is outstanding; not attending counts as one failed. Otherwise the licence is suspended two game weeks: no bookings, Pauline cannot dispatch, the contract is paused and the count washes only £10. A firm car seen carrying a booked fare while suspended is stopped, and a second such stop revokes the licence for good, so the business does not survive.
- Standard: see DEFINITIONS-2026-11-21.md, design pass 3 (run 4), RT2-18 Test: B (bot), as written under RT2-18
- Source: design pass 3, RT2-18 (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS §RT2-18, RT2-01, RT2-04; DESCRIPTION-COPY-2 §24
- Status: decided. Coverage row: RT2-18.
- Story needs (frame, 24 Nov): a charge that suspends the licence a fortnight, back before the books open (SYSTEMS-THE-STORY-NEEDS S19). Partly covered: the suspension exists only as the hearing's outcome; the charge trigger is missing.
- Story conflict C-340 (run 5): The part suspends the licence only after a failed hearing, while the story needs a charge to suspend it a fortnight (back before the books open, since RT2-04 needs the licence standing). Until designed, the part stands; the need is a gap for the design proof.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13.

## 2.18 Ambulance and the hospital

Someone hurt is taken to hospital after a call from the phone box; stopping to help means making that call.
- Studies: aaa-studies/PLAYERS-STORIES.md: STORY-03 half the moments come from witnesses, recognition or a returning person; physics and driving alone never count; decided. None measured.

### 2.18 Ambulance and the hospital

- How it works: Stopping to help after a hit costs minutes and puts Frank's face beside the cab. Help is a call from the nearest phone box (10p) or the office, or a neighbour rings; the ambulance comes in about ten game minutes and takes the hurt person to hospital for the days their hurt sets. A car never kills, and only the player's car can strike anyone.
- Standard: Stop and help costs minutes and puts his face beside the cab (DESIGN §5) Test: S: an ambulance arrives after a call within its set time; addendum rules ER-AMB-01
- Source: DESIGN §5 (no reference figure yet). Designed in: DESIGN §5; DESIGN-ADDENDUM A22; DEFINITIONS RT2-19; canon (content rule)
- Status: unmeasured. Coverage row: 2.18.
- Emergency services come (catalogue 23 Nov, rank 16; seen in 2 games): An ambulance for a man hurt, never killed. Partly: the ambulance is covered (tape only for a body, 2.6.10); short are a crowd kept at a distance and the constable's notebook. Feature only; no timing; the part's status is unchanged.
- Story needs (frame, 24 Nov): the infirmary's next-of-kin label and a hurt person's days in hospital (Frank's deeds carried; SYSTEMS-THE-STORY-NEEDS S26). Partly covered: the hospital stay exists; the next-of-kin label is missing.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G07.

### WI-P11 The hospital as a scene

- How it works: The hospital is a soft-edge place: a visit is a short talk scene in visiting hours (afternoons and evenings) with a patient Frank knows to be there; a man Frank put there can be visited (to apologise, to frighten, to pay), and the ward sister and other patients are witnesses at face distance. Violence in a hospital is a deed like any other, seen by many, police called at once (the street reads it worse, CS-17); nothing in the hospital is walked.
- Standard: The hospital is reachable as a scene, never a dead end. Test: S: visit a patient Frank hurt; a threat there is witnessed.
- Source: 2.18. DECIDED by the what-if sweep 24 Nov (production/lane/blueprint/what-if/PROPOSED-PARTS.md P11, D6) for him to overturn.
- Status: decided. Coverage row: none yet.

## 2.19 Lasting marks on the town

A forced door shows for a day; glass stays broken until mended; his cars on the ranks; things stay where they were left.
- Studies: aaa-studies/MEMORY-SYSTEMS.md: MEM-04 a man Frank beat shows a mark for a game day and mentions it first; decided. None measured.
- Studies: aaa-studies/DENSE-DISTRICT-REVIEWS.md: DENSE-01 three changes a week a returning player can point to; decided. None measured.

### 2.19 Lasting marks on the town

- How it works: Damage stays until mended: a forced door shows for a day, broken glass stays broken until the owner mends it, blood stays until rain or a bucket washes it; a rival's base keeps a mark until mended and property harm is repaired by people for money and a day. A beaten Frank carries bruises and a cut lip for three game days and a limp for one. Marks keep across save and load, and nothing is ever wiped.
- Standard: Force shows on the door for a day (DESIGN §4); nothing is ever wiped (canon) Test: S: marks persist across save and load for their set time
- Source: DESIGN §4; canon (his ruling or canon). Designed in: DESIGN §4; ONE-SHOT-PROMPT 15; DEFINITIONS RT-06, RT2-08; canon (The moat)
- Status: ruled (his ruling or canon). Coverage row: 2.19.
- Economy (24 Nov, section 5.1): A shop shutting from protection, a hold-up or smuggled tobacco is told for weeks and is a lasting mark, with the cause the town can name.
- Rules (question passes, 25 Nov; BLUEPRINT-12): G07, G13, G19, G18.


# LEDGER foundation: the eight laws and the shared data

Part B.2 of the build-plan brief. Written 30 November 2026 on lane-2026-11. Status: a design for adoption, decided within canon and his rulings for him to overturn; nothing here is ruled until he says so. Binding order: canon.md, his rulings (newest first: JAFAR-DECISIONS-28-29-NOV.md items 1 to 18), the blueprint, then this file. Tests: TESTS.md beside this file.

How it was made. The helper's research (production/lane/helper/foundation/FOUNDATION-RESEARCH-2026-11-28.md, read in full) already did the shipped-game method for all six items; this design builds on its findings (cited F1.01 and so on) and shapes, and fills only its gaps, from sources listed in B.0. Also read: BLUEPRINT-02 2.1 to 2.5 and 2.14, BLUEPRINT-01 1.6, BLUEPRINT-12, RULES-R01-R23.md, the recipe's laws, the data files named, the C# Core headers, tools/lane/one-sim, the things and Ledger drafts v2, the blind review and check 2 (depth order items 1, 5 and 6).

## A. The three levels: laws, rules, data

His pick: eight laws at the top; the rules sit under a law and never above it; the data sits below the rules and every rule names the data it reads and writes. A rule that cannot name its law is not a rule. Data that no rule reads is not built (depth follows play).

### A.1 The eight laws

1. Knowing. People learn only by what they see, hear, read or are told, and hold it at the strength they came by it: a witness is only as sure as what he caught, a told version is weaker than the seen one and never grows above it, and nothing reaches anyone through a wall, a map or the code's own knowledge. What a speaker says is chosen by the Core from what he holds before any words are made. Words make nothing true: a fact voiced in talk that the speaker does not hold builds nothing, moves nothing, is told on by no one and is kept by no one, except as that person's word in Frank's Ledger, struck once he finds nothing behind it. Nothing on screen shows what another person knows or thinks.

2. Things. The world has readable physical rules. Every thing is in exactly one place, has an owner, and moves only by an act someone could have seen; stealth works when it is done right, and a search finds what is in its scope. Damage climbs one ladder (whole, marked, damaged, broken, destroyed) and changes what a thing does until it is mended. Text a thing carries (a timetable, a price, a book's entries) lives in data and is checked against its place. Chance appears only at the violent end, and only from the run's one seed.

3. People. Every named person keeps his own temper, past, routine, ties and memory, and acts on them by the same rules whether Frank is watching or not. Ties are typed data that form, strengthen and break in play, or talk would have nothing to travel on. Each person reads Frank for himself, from the deeds he holds. The people who matter are modelled in full, the kept are modelled lightly, and the crowd holds nothing until it sees something; the cost of each level is stated and kept.

4. Exchange. Money, goods, favours, debts, promises and protection are one ledger of obligations between named people, changed only by a stated act or a party's condition. Prices are the 1990 prices each business sets on its own board; the economy grows with the empire and is run long per play style so that no route dominates. Clean money and paper are the gate for big purchases.

5. Time. The clock runs at 120 real seconds a game hour and every change of state is saved; a save waits but is never refused. One seed, so the same save and the same acts give the same world: every draw comes from the run's one seed held in the save, keyed to the act and the moment, same-step events resolve in one fixed order, and a reload never rerolls. Every expected act has a due time and is noticed when it does not come. A restart costs at most two minutes.

6. Recovery. Failure carries on as a named outcome the world keeps and later events read, never a reload and never an end. Fail forward: every failure opens a person, a route or a lead as well as costing something, said to Frank by a person and kept in his Ledger. Every holding Frank can lose has a stated floor and a named way back.

7. Story. The story reads the world, never the other way: a beat fires on what people hold and what has happened, every role names a fallback two deep, and no beat writes a fact into anyone's memory that they could not have come by. Every job and beat has at least three routes, each leaving its own traces. Side stories end in a change to what someone knows or says.

8. The player. The player acts only through what Frank can do and say: his hands, his car, his feet, and his talk acts. Nothing outside the fiction (a menu, a marker, a meter) gives him a power Frank lacks. The town's reading of Frank, person by person, is the character build. Every act the reader knows is reachable from suggested lines when it fits the moment; free wording adds colour, never power.

Beside the laws stands one stated principle, his decision of 27 November (item 16): depth follows play. Model in full only where it changes the player's choices or what happens next; the rest is a simple fact; past the model the world answers in character. It decides, for each field below, whether the field is built at all.

### A.2 Rules written under the laws by his rulings

- Under law 8, his ruling of 25 November 22:21: every act the reader knows is always reachable from suggested lines when it fits the moment, so a pad player has the same powers as a typist. Free wording adds colour, never extra power. The style bots play one whole run per style by pad alone as a stage test. (Data: the act menu reads Frank's holdings, section B.5, and the claim builder of the Ledger draft L5.4, widened to every act of RT-14 as check 2 directs.)
- Under law 3, his ruling (D33, D34): no reputation numbers on screen. Under law 6, his pick A of 25 November 23:26: fail forward.

### A.3 Which general and candidate rules sit under each law

Each rule sits under exactly one law; a rule that also touches another law names it in its own text.

| Law | General rules (BLUEPRINT-12) | Candidate rules (R01 to R23) |
|---|---|---|
| 1 Knowing | G01 Frank as a source of talk; G02 overheard talk from what people hold; G03 every claim weighed; G05 hooks from held facts; G11 dress and marks read by place and role; G12 one sight and sound map; G21 places beyond the map by letters | R01 talk voices the store; R02 every telling the teller's choice; R03 independent seers count once; R04 a true fact weighed for its source; R05 a record is a holder; R06 a message is a carried thing; R07 a witness budget; R08 the cause is said; R09 leads for every thread; R21 content held by meaning (canon's rule, enforced here); R22 the record |
| 2 Things | G13 objects carry owners and facts; G14 doors, locks, hiding places, routes; G18 fire; G19 one body and deed table for harm | R10 cash is a thing as well as a sum; R11 every search has a scope |
| 3 People | G06 courting; G07 regard by deeds and amends; G08 ties as data; G09 a past and a routine each; G10 rivals and crew by Frank's rules; G15 the police case; G16 officers as townspeople; G17 holding a person; G23 real routines; G26 reputation per person; G27 the town adapts | R12 one stated condition per person; R13 every body is a few named people |
| 4 Exchange | G04 one ledger of obligations; G20 the firm and every business | R14 obligations change hands by a stated act |
| 5 Time | G30 a second run, same people, freshly drawn week | R15 one order when claims collide; R16 town-wide states state their effects; R17 every expected act has a due time; R18 same save, same acts, same world; R23 saves carry held state across versions |
| 6 Recovery | G32 difficulty by stakes and circumstance (losing stakes is the cost; the floor is law 6's) | R19 every holding has a floor and a way back |
| 7 Story | G22 beats read what happened; G25 three routes, each with traces; G28 the arc paced per style; G31 every run accounted for | none |
| 8 The player | G24 assists change input or pace, never rules; G29 every ending walked by each pure style | R20 every typed line read as at most one act |

All 32 and all 23 placed once; R22 and R23, marked technical, sit under laws 1 and 5 for what they protect.

## B. The shared data

### B.0 Conventions every record keeps, and the new sources

Conventions (from check 2's districts merge, which this design adopts whole):
- One coordinate frame for the town: metres from the ferry landing, x east, y north (map.json frame). A district added later moves no position.
- Every placed record carries `district` (a row of districts.json: canon's seven, the Hook walked, the other six soft edge). Counts a rule uses come from the district's own row, never from a number in the rule's text. "The Hook" in a rule reads "the district it runs in" unless canon or a ruling names the Hook.
- Ids are strings, unique town-wide, stable across saves and versions (F1.01: each thing its own id, never a shared kind id).
- Time is one integer: game minutes since the run began (int32 lasts four thousand game years).
- One writer per field. Each field below names the one system allowed to change it; every other system reads. A field written by two systems is a fault the data checks catch.
- Delta saves. Everything made at build (people, things, containers, ties, places) lives in the build data; the save holds only what changed and what play created, with the content version and the districts present (R23, check 2 rule 7).
- Life of a record: build (exists from the build data until changed), run (made in play, kept for the run), or instant (lives inside one tick and leaves only what it wrote into other records).

New sources for the research's gaps (all read 30 Nov 2026 through a fetch tool that returns an extract of the whole page):
- S1. Skyrim: an NPC's inventory is a list of object, count and optional owner; the default outfit is the role's ("clothes for townspeople, armor for guards"). UESP, "Inventory Tab", <https://ck.uesp.net/wiki/Inventory_Tab>.
- S2. Skyrim: pocket contents come from wealth tables (Poor, Common, Rich); some kit is fixed by role ("Common bandits will always wear a cuirass and boots"). UESP mirror, "Skyrim:Leveled Lists", <https://app.uesp.net/wiki/Skyrim:Leveled_Lists>.
- S3. KCD2: NPCs pick up things "based on the value of the item and their social status" (Patrik Papšo, Warhorse, 14 Feb 2025, reported by Issy van der Velde, GamesRadar+, 17 Feb 2025), <https://gamesradar.com/games/rpg/kingdom-come-deliverance-2-just-got-even-better-to-me-after-watching-this-video-showing-npcs-scavenging-and-a-dev-explaining-nobles-might-ignore-cheap-items-but-beggars-will-pick-them-up>. KCD1's wiki gives no role tables ("each person has his own inventory"): <https://kingdomcomedeliverance.wiki.gg/wiki/Pickpocketing>.
- S4. The Sims: one bar "from -100 to 100", later daily and lifetime bars; scores "return towards a baseline of zero" without contact; absent Sims lose 2 daily points a day while lifetime scores hold; labels are thresholds; The Sims 4 has friendship and romance bars. The Sims Wiki, "Love", <https://www.thesimswiki.com/wiki/Love>.
- S5. Crusader Kings II (CK3's predecessor): "the game more aggressively eliminates unnecessary characters", protecting rulers, prisoners, anyone with parents, spouse or children, a council seat, a claim, or under 40; an old save held "30 000 living characters". Diary 18 and comments by Magne Skjæran, <https://admin-forum.paradoxplaza.com/forum/developer-diary/ck2-dev-diary-18-optimization-and-modding.962057/page-7>. CK3's diary 08 gives no culling rule: <https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-08-courts-guests-and-wanderers.1297711/page-2>.

Not searched again, as the research covered them from two or more shipped games: reputation, sight and sound, the deed record. Nothing below is claimed from memory unless marked so.

### B.1 Objects with owners and facts (G13)

Kept from the research: each thing its own id (F1.01), owner on the thing falling back to the place (F1.02), owners and their people know the thing (F1.11), history only for things a deed touched (F1.13 to F1.15), stolen never a flag. Filled here: carried against owned by role, containers, the chain of custody, traces, cost.

Records.

| Record | Field | Type | Writer | Notes |
|---|---|---|---|---|
| Thing | thing_id | string | build, or the Core when play makes one | never reused |
| | kind | kinds-table id | build | the kinds table says size class (pocket, coat, one hand, two hands, body, car), value band default and whether the kind is tracked |
| | owner | party | exchange rules only (law 4: sale, gift, inheritance by R14, seizure by a court) | party = person, business, public body (the council, British Telecom, the Royal Mail), estate of a dead person, or none; empty means the owner of the place it sits in (F1.02) |
| | where | one of: carried(person, slot), in(container), at(district, node, x, y), water(district, x, y), destroyed(deed) | act rules only (take, put down, hide, plant, give, search, throw, burn) | one field, so a search reads one chain (1.6.9, T1); slots: hand, coat one, coat two, worn, holdall, pocket |
| | marks | 0 to 3 mark ids | build, or the act that marks it (a dent, initials scratched, a serial filed off) | G11's mark slots; zero marks is a plain thing |
| | value_band | low, middling, dear | build (price book) | |
| | state | whole, marked, damaged, broken, destroyed | the harm table (G19, T3) | |
| | level | plain or kept | the deed writer, when a deed touches it | |
| | history | list of deed ids | the deed writer (kept things only) | never free text |
| Container | container_id, kind, district | string, kinds-table id, district | build | drawer, shed, tin, boot, cab, lock-up, a listed hiding place (G14), the station's property store |
| | holds | counts by size class | build (things draft T1 table) | a full container takes nothing more |
| | owner, keys, finders | party, key thing ids, roles | build; owner by exchange | finders: who reaches it by routine (T1, T2) |
| Role kit | role, band | role id, wealth band (poor, common, comfortable) | data (people pass) | S1, S2, S3 |
| | on_person, at_home, at_work, in_car, in_lockup | lists of kinds with counts, and an hour band where it varies | data | e.g. a docker: on person a work knife, a door key, a little cash, cigarettes and a lighter |
| Trace | trace_id, kind, district, node, x, y | string, trace-kinds id, place | the act that leaves it | shoe mark, blood, glass, forced door, tyre mark, turned earth, smell |
| | deed, made, life, found_by | deed id, minute, life rule id, holdings | deed writer; life from the trace-kinds table; finders by the sight map | |

Carried against owned, from role. Skyrim builds an NPC's kit from a role outfit and wealth tables (S1, S2); KCD2 has NPCs judge things by value against their standing (S3). LEDGER takes the method but not the randomness: each named person's things are minted once at build from his role kit and band by a seeded pass (law 5), so the same town comes out every time and the people pass can read and correct each list. Only tracked kinds are minted: a thing a verb can touch and someone would miss (a key, a wallet, a watch, a knife, a radio, a book, cash in a stated place, a coat). Spoons, plates and the furniture are scenery, not things (depth follows play). A level 1 person gets about 6 things on his person, 10 at home, 5 at work, 3 in a car if he has one and whatever a lock-up holds if he rents one. A kept person (level 2) gets his on-person kit only, minted at promotion from his role and seeded by his id. The crowd (level 3) carries kit computed from the place-and-hour seed when searched, which becomes real things only if the man is promoted. What a search finds is therefore exactly his role's kit, as N04 needs, and R11's table of what each searcher keeps reads the same kinds.

Owners know their things, cheaply. A person does not hold a memory row for each thing he owns. Knowing is a rule: an owner knows his own things and where they should be (their build place or the last place he put them). A loss becomes a held fact only when his routine brings him to the container or spot and the thing is not there (2.5.5, report kind "saw a thing missing", F5.03). Recognition elsewhere: a viewer ties a thing to its owner only if the thing has at least one mark, the viewer sees it within the mark band (18 m by 2.2.3, scaled by the light at the thing, B.4), and the viewer is the owner, or has a tie of kin, household, friend, workmate or crew of strength 0.5 or more to the owner, or holds a deed showing the owner with it. Recognition writes a held fact ("Frank had Ron's coat, Tuesday, Quay Street") into the viewer's holdings, and from there gossip, claims and the police carry it.

Stolen and hot. Stolen is not a field: a thing is stolen when its holder differs from its owner and no exchange deed moved it (law 4). Hot is not a timer: a fence reads a thing as hot if it has marks and he believes (from his holdings or what is said in the sale) that the owner or someone tied to him could see it in his trade, weighted by value band. This replaces KCD2's hidden fade (F1.07 to F1.10) with something the player can reason about. Cash follows R10; notes are not traced in the Hook (T8).

The chain of custody. A kept thing's history is the chain: every move is a deed; police custody is a container (the station's property store), owner unchanged. A link no officer holds is a weak link the solicitor can name (G15).

Traces with lives. Each trace kind has a base life and the factors that shorten it, as data: a shoe mark lasts until the next rain on open ground and a day under cover; blood outdoors a day dry, an hour of rain; broken glass until swept by the owner's routine; a forced door a day, then until mended (2.2.6, T4); turned earth two weeks (T5); a smell begins after four days (T5). A trace is found by whoever's routine next passes within sight (2.5.5) and writes a "found" holding. A dropped glove is a thing, not a trace, and never fades (G13). All lives are balance figures.

Rules (cited): T1, T2, T3, T7, T8, R10, R11, 1.6.9 as ruled.

Cost. A plain thing about 40 bytes (research 1.8), a container about 32, a kept thing 4 bytes more a deed. Per level 1 person about 24 things, about 1 kB, saved only as changes; per level 2 person about 6, 0.25 kB. 119 people and their places: about 2,800 things, 0.12 MB. Time: recognition runs only when a look already reaches the mark band on a marked thing; a missing thing is checked only when a routine stop visits its container.

Growth. Things carry their place's district; role kits are town-wide; a new district mints its things by the same seeded pass.

### B.2 Ties typed as data (G08)

The research gives a directed tie with kind and strength, feeling as a base by kind plus remembered causes, grudges that never fade, and ties formed where people are idle together (F2.01 to F2.17, shape 2.6). Filled here: forming and fading in numbers, caps, and regard and rival ladders on the same row. The Sims (S4), which the research skipped, confirms the shape: a score returning toward a baseline without contact, labels as thresholds, long ties of absent people kept.

Record: one directed row per tie, an extension of ties.json, never a second table.

| Field | Type | Writer | Life |
|---|---|---|---|
| from, to | person ids (Frank included) | build; the forming rule | run |
| kind, sub | kin (parent, child, sibling, spouse, cousin, in-law), household, courting, friend, workmate, crew (head id), neighbour, regular, rival, faction | build (build_ties.py, people_fix.py); kind changes only by a rule (courting by G06, crew by hiring, rival by a heavy cause) | run |
| strength | 0 to 1 | build; then the forming and fading rules only | run |
| met | routine (place, hour, days: today's fourth field) or message (way) | build_ties.py from routines.json | build |
| causes | up to 8: deed id, sign, size (small, middling, heavy), cooling kind (2.4.2), answered | the deed writer, when the "from" person holds a deed in which the "to" person acted | run |
| regard | 0 to 1, on rows to Frank only | G07's rules only, each move citing a cause | run |
| ladder | at peace, wary, truce, feud, on faction rows only | the rival-ladder rules (2.10.1) when a head holds the cause | run |
| compat | 0 to 1, fixed | build | build |

Rules.
- Feeling is computed, never stored: a base by kind (kin and household warm, friend and courting warm, workmate and neighbour mild, crew middling, regular neutral, rival cold) plus the sum of causes still warm. Never shown (G26).
- Forming: two people idle in the same place and hour (not at work: F2.13) for six game hours in two game weeks gain a regular tie at 0.2; each further shared idle hour adds 0.02, up to a cap by kind (regular 0.5, neighbour 0.5, friend 0.8). Workmate ties form the same way at work, capped at 0.4. Talk, kindness and favours write causes as blows do (F2.17's fault avoided). All figures are balance figures for temper_sim.
- Fading: regular, neighbour and friend ties with no meeting for a game week lose 0.05 a week down to their build value (S4's return to baseline; F2.14). Kin, household, crew and rival rows never fade, and heavy causes never cool (2.4.2: a killing never cools; F2.14: grudges never forgotten).
- One-sided: rows are directed; Ron may count Frank a friend while Frank's row to Ron is low (F2.03).
- Killer of kin: every kin and household row to a killed person writes a heavy cause against the killer, never cooling, acted on by grudge and nerve, never as town-wide vigilantes (decision 37).
- Shared grievance: when two people each hold a deed by the same actor against themselves and talk passes between them (2.4.1), each row gains a middling cause "shared grievance", written by talk, not a roll.
- Gathering and stepping in: the research's two read rules (2.6) stand.
- Regard is the tie to Frank, moved only by G07 and read by 2.5.2's formulas unchanged, so one rule set reads "how Ada feels about Frank" and "how Ada feels about Darren".
- Factions: the faction row joins two heads, holds the rival ladder, and moves only when the head himself holds the cause (law 1).
- Caps (F2.14's 50, smaller for seven weeks): a level 1 person keeps at most 24 non-kin rows, dropping the weakest regular or neighbour row unmet for two weeks; a level 2 person at most 4.

Gossip compatibility. Today's undirected graph passes talk if confidence x tie x (0.5 + 0.9 x mouth) reaches 0.2. The directed row is read teller to hearer and built symmetric from today's strengths, so every gossip golden row holds until play moves a row.

Cost. A full row about 90 bytes; per level 1 person at most 2.2 kB, per level 2 0.36 kB; about 950 rows today, under 0.1 MB. Reading feeling adds at most 8 causes a hop; forming and fading run once a game day. Growth: ties cross districts, talk only where routines cross (check 2 rule 5).

### B.3 Reputation: the town's reading of Frank, per person (G26)

His ruling: no reputation numbers on screen. This merges the research's shape (a value per person from deeds he holds, labels on deeds, weighting by who was hurt, groups summed on demand: F3.01 to F3.12) with run A's G4 as check 2 adopted it, adding one choice: the victim's standing is weighed by the holder's own tie to the victim.

Data.
- On each deed (B.5): five labels, one per word (feared, trusted, quiet, cruel, generous), each a whole number from minus 2 to plus 2, set once by rule from the deed's own fields when it is written (writer: the deed writer, using the label table; never set by hand per deed). The label table is data: force used or threatened in front of the watcher raises feared; a threat not carried out, running, or refusing a fight in front of watchers lowers it; a promise kept, a debt paid on the day, a confidence kept raise trusted; a lie found out (G03), a promise broken, a man given up lower it; no fuss and no face seen raise quiet, a public scene lowers it; harm beyond need (GV-06's cruelty) raises cruel; money, goods or help given with nothing asked raise generous.
- On each holding (B.5): an `answered` flag and the date answered (writer: G07's amends rule).
- Per person a reading cache: five values from 0 to 1 and the date of the newest deed about Frank he holds (writer: the reading rule; a convenience rebuilt from holdings on load or on any doubt, so a fix never needs a save edit).

Rule (check 2's G4 with the research's labels):
1. A person's marks are his holdings of deeds whose actor, as he holds it, is Frank (by name or by a face he will later put a name to only once told; a shape or a coat makes no mark), or a deed by someone he holds to be Frank's man on Frank's business.
2. A mark's weight on a word is label / 2 x the strength he holds it at: first hand 1.0, told at 2.4.1's strength (0.8 a hop, floor 0.2). Cruel is further multiplied by 1 + his feeling toward the victim, held between 0.5 and 1.5, so harm to someone he likes counts more than harm to a man he despises (F3.07, weighed per holder so law 1 holds).
3. A word's value is the heaviest positive mark plus a third of the other positive marks, less the same sum over the negative marks, held between 0 and 1. One great deed dominates; many small ones add. A stranger holds no marks and reads Frank at 0 on every word: neutral.
4. Told marks halve over two game weeks in which he gains no new holding about Frank, and go at 0.1. First-hand marks never fade (G26).
5. Amends (G07): an amends deed toward the person (paying back, an apology with something given, a public act on his behalf) writes its own trusted or generous mark and sets the old mark answered, which halves it; answered and two quiet weeks with no new mark on that word, it is forgiven and counts a quarter. Nothing is deleted: those he hurt never forget. Owning a lie before it is found counts as an amends (courting C9.1). Decision 7's friendship read counts a lie as unforgiven until it is answered and forgiven.
6. A word counts for that person at 0.5. G26 says what each word opens; menace still meets nerve (it works when feared is at or above his nerve).
7. No dead end (law 6): whatever the readings, three ways always remain with anyone: money for a small act by the fold rule (G04), a go-between he reads better (decision 33), and the ghost route, which needs no reading.

Groups and places are summed when a rule asks (the director choosing a beat, a crewman's words "the quay thinks you're soft", Frank's own reading at the back of the Ledger in his words); never stored, never a number. Frank's own page reads Frank's guesses of other people's holdings, not their real values (law 1: Frank does not see minds).

Cost. Per person 24 bytes of cache; per deed 5 bytes of labels; per holding 3 bytes for the answered flag and date. Time: a reading is recomputed only when the person gains or loses a holding about Frank, over his holdings about Frank (a few hundred at most); the two-week fade is checked once a game day per person.

### B.4 One sight and sound map (G12)

The research gives one map in three layers, light sampled at the target, a narrowing view, one test point, a rising and falling timer, sound by path (F4.01 to F4.15, shape 4.7). Filled here: how real 1990 light becomes the watcher's light value without breaking 2.2.3's anchors, the map data against the period code, and cost.

Layer 1, places and openings (the graph). One graph, reusing map.json's graph, rooms.json and the door list (G14), never a second door list.

| Record | Fields | Writer | Life |
|---|---|---|---|
| Node | id, district, kind (street segment about 10 m, room, yard, ginnel, shop floor, car interior), outline, surface (flags, cobbles, lino, gravel), privacy label (2.2.6), owner | build | build |
| Opening | id, node a, node b, kind (door, window, gap, party wall, net curtain), state (open, shut, locked, forced, broken; lit behind for windows), sight factor and sound factor by state, keys, owner | build; state by door rules, routines and harm | build, state saved as a change |

Sound factors are WI-P09's: a shut door or a wall passes a quarter of the reach, an open door a half, a closed window halves again from inside. Sight passes only open air, open gaps, glass (lit side to dark side) and net curtains from the dark side.

Layer 2, light. Sources: street lamps (map.json lamp_columns: id, district, x, y, column height, lamp kind, state lit, out, broken or warming, owner the council), lit windows (from routines: a lit window means someone is home), shop fronts by opening hours, headlamps (computed while they move). The field is illuminance in lux on a one-metre grid, made at build per lamp as a small tile (each lamp's contribution within about 25 m, by the point formula of F4.15, E = I cos³γ / H²) and summed at run time over lit lamps, so a broken lamp or a power cut removes only its own tile. Weather multiplies by light-weather.json's sight factors (1.0, 0.916, 0.82). Daylight comes from light-weather.json's hourly curve.

The watcher's light value. 2.2.3's anchors (daylight 1, a lamp 0.7, an unlit street 0.25, a doorway 0.12) are kept as the meaning of the sim's light value, and the value at a spot is read from lux by one fixed table, interpolated on the logarithm of lux:

| Lux at the target's feet | 400 or more | 15 | 3 | 1 | 0.1 | 0.03 or less |
|---|---|---|---|---|---|---|
| Light value | 1.0 | 0.7 | 0.45 | 0.25 | 0.12 | 0.07 |

The 15-lux anchor follows the study 2.2.3 already cites (familiar faces recognised reliably within about 15 m and above about 15 lux, abstract only); 0.07 is the existing night floor (light-weather.json, sim_light 0.07). The rest are first values, unverified, to be checked against the KCD2 and RDR2 measuring BLUEPRINT-11 still owes. With a real 35 W low-pressure sodium lamp at 5 to 6 m and 34 m spacing, the research's calculation gives about 14 to 20 lux under the lamp (light value about 0.7) and about 1 lux midway (about 0.25): the old anchors land where they were meant to, now from real lamps.

The real 1990 street, and what the map data holds. Residential roads were lit to BS 5489-3:1977 group B5/6 (5 or 6 m columns) at 34 m spacing, 10% tolerance, so 30.6 to 37.4 m; from 31 August 1989 the code set results instead (class 3/1 average 10 lux, minimum 5; 3/2 average 6, minimum 2.5; 3/3 average 3.5, minimum 1) (F4.11, Fotios and Robbins 2020; the 1989 table's reading is ambiguous on one row and the publication dates rest on a search extract: unverified). Main roads followed BS 5489-2 under TD 30/87, with 8, 10 and 12 m columns and a whole-life choice between high and low pressure sodium (F4.12). The map data (map.json, 93 columns, all 5.0 m, 35 W low-pressure sodium) against this:

| Road | Columns in data | Spacing in data | Against the code |
|---|---|---|---|
| Quay Street | 4 | about 12.5 m, alternating sides | his ruling of 24 Nov says two, about 34 m apart; the data is stale (4.1.1 says so) |
| Quay Road, North Road, Chapel Lane, Coldstore Road | 18, 11, 8, 13 | 30 to 31.8 m between nearest columns | inside or just under 34 m less 10% depending on how staggered spacing is read; unverified |
| Dock Road, Basin Road, Basin Top, Warehouse Row | 9, 9, 6, 9 | 40 to 41.6 m | longer than B5/6; if these are district roads (B8, 8 m columns) the spacing varied with width and the 5 m column is the wrong height; unverified |
| Ginnel, yards' lane | 3, 2 | one at each end | no code figure found |

So the light field is built from the map's columns as they stand, and the map is corrected in one place (map.json) when the photo count or his answer settles each road; the field rebuilds by itself. Whether the dock road had high pressure sodium in 1990 is open (the research's open question).

Layer 3, sound events. An instant record: id, deed id or noise kind, node, x, y, reach (2.2.4's table by act), minute. A listener hears it if the path through the graph (straight within a node, choke to choke between nodes: F4.05) is within the reach after each opening's factor, doubled in the small hours and cut by rain. Within Acoustics.cs's speech range he catches words; beyond it only that talking happened. The event leaves only the holdings it wrote and the deed's first-hand list.

A watcher's look (each frame within 35 m of a target; in the town tick for the unseen): is the target inside a view that narrows with distance (Perception.cs's field and acuity band) or moving inside a short rear sense; is the one test point (the chest) in line of sight; the light value at his feet; moving or not; people within 2 m. A timer per watcher and target rises while seen and falls at half that rate while not, so three 0.3 s glimpses never make a face (F4.02, F4.07). Crossing 0.35 s gives the shape, 1.2 s the face (0.7 s among three or more), bands scaled by light and weather; each crossing writes a slot into a holding (2.2.1). Errors are deterministic from light and distance, never a roll.

Rules (cited): 2.2.1 to 2.2.6, WI-P09, RT2-03, GV-02; no telepathy (F4.08): watchers share only by talk, a shout, a whistle, the phone box or the police radio.

Cost. The graph is a few kilobytes; light tiles about 0.23 MB (93 lamps x 2,500 cells x 1 byte) plus windows and shop fronts; sound events nothing after the tick. Each watcher tests only targets in his view within 35 m, one ray each, inside the recipe's 3.5 ms people budget. Growth: everything carries its district, and a spatial index per district (100 m cells) keeps the cost per watcher flat as the town grows.

### B.5 The one record of deeds

The research gives three tables (deeds append-only, holdings as pointers, cases with the accused apart from the actor: F5.01 to F5.10, shape 5.7). Filled here: R22, R05, R03, claims and lies, facts that are not events, and the Core's mapping.

Table 1, deeds (append-only; life: the run; written only when someone holds the deed, Frank included).

| Field | Type | Writer |
|---|---|---|
| deed_id | integer, the save's sequence, in the fixed order of R18 | deed writer |
| kind | one act list: blow, theft, lift, plant, threat, promise, lie, payment, gift, fire, killing, telling, ask, search, find, company (two people seen together), arrest, amends, and the talk acts of RT-14 | the act's rule |
| happened | true, or false for a claimed deed (a lie or a frame chosen by the Core: R02) | the telling rule |
| when, district, node, x, y | minute and place | the act's rule |
| actor, helpers, targets, things | person ids, thing ids | the act's rule |
| outcome | who won, yielded or ran; damage (G19) | the harm table |
| manner, labels | restraint and cruelty (GV-06); five labels (B.3) | deed writer, label table |
| part_of, caused_by | job or beat id; an earlier deed | job and story rules; the deed writer |
| first_hand | person ids who caught a slot at the time | the sight and sound map |
| crowd_seen | how many level 3 watchers folded (R07, B.6) | the witness budget |

Table 2, holdings (one row per person per deed held; this is 2.3.1's memory store).

| Field | Type | Writer |
|---|---|---|
| person, deed_id | ids | the sight map, talk, reading or finding |
| how | saw (slots), heard (what), told (by whom, terms: open, to pass on, in confidence, a duty of silence: R02), read (which record), found (a body, a missing thing, a trace) | same |
| actor_as_held | someone, a shape, a mark set, a face, a name, or a wrong name (2.2.2) | same |
| version | the slots and details carried, wrong or borrowed ones included (G12) | same |
| confidence | 0 to 1 (2.4.1's strength) | same |
| origins | the set of first-hand seers this version comes from (R03) | talk copies it |
| learned, answered | minute; amends flag (B.3) | same; G07 |
| cooled | the talk-cooling state by deed kind (2.4.2): whether he still passes it on | gossip |

Table 3, cases (the police; G15, RT-13): case_id, deed_id, accused (may differ from the actor: decision 24), reports (person, kind: saw it, found the body, saw a thing missing, saw a thing disturbed, confessed, named by another; whom named; when the walk of 2.5.1 ended), to ask, asked (LH-03), stage (G15). Writer: the police rules only.

Records are holders (R05). Every book or paper (the fare book, the debt book, Mickey's book, a constable's pocketbook, a signed statement, the paper, a letter, the Ledger itself) is a thing (B.1) and also a holder: it has holdings rows like a person, written only at stated acts by a named writer, errors and lies kept, changed only by its keeper. Reading it writes a holding with how = read and origins carried from the record's row. Where a record and a memory differ, the hearer weighs both as claims (G03). Destroying the book removes its holdings from that place only, never from memories or copies (T7). The station's every signed description is the station's holdings (2.3.1).

Words make nothing true (law 1, R01). Three cases, kept apart: a fact the Core chose for the speaker from his holdings is a telling deed and writes the hearer a holding; a lie the Core chose (R02) writes a claimed deed (happened false) and the hearer's holding points to it, so a lie can be caught when a holding of the true deed meets it (G03); a fact the wording model voiced that the speaker does not hold writes nothing at all, except a struck line in Frank's Ledger as that person's word. Claimed deeds move no thing, no owner, no tie strength and no case stage by themselves; they act only through what people believe (their holdings), which is exactly law 7's reading.

Facts that are not events are read from deeds, never stored twice: "Lee carries a knife" is a find deed; "Frank asked about Lee" an ask deed; "seen with" a company deed held by a viewer who can name both, "thick" at three in two weeks; "usually found" is derived from presence holdings; "kept for" is the telling's terms (check 2's held facts rules 1 to 5).

Independent seers count once (R03). Every weigher (a hearer, a rival, the police, the Ledger) counts the distinct seers in the origins of the versions he holds, never the copies.

The record (R22). Every change the Core makes is written to a change log: sequence, minute, rule id, cause (a deed id or an input id), the record and field changed. Replay needs only the save, the seed and the recorded inputs (keys, picks, typed lines and the talk cassette), which travel with the save. The test builds keep the full change log; the release build keeps the inputs and the last seven game days of the log, enough for the divergence log R18 asks. The world can be asked who holds a fact, by subject, place and time, with how and how sure, from the holdings index; this is how the AI tester prints a chain of sightings (ER-EYES-05) and how the director asks.

How the Core maps on. MemoryStore's events (time, kind, importance, text; 112 bytes plus text, measured) become holdings, the text a version over a deed id. Gossip's Rumor (copied Fact, origin, teller, confidence, hops, rung, indelible) becomes a holding pointing at the deed with the same values; Indelible becomes "this deed kind never cools". TownWeek's single deed slot (one-sim finding 7: a second deed erased the first's witnesses) becomes the table.

Cost. A deed about 70 bytes with labels; a holding about 20 bytes packed (more as C# objects until measured). At 200 recorded deeds a game day, seven weeks is about 10,000 deeds (0.7 MB) and 200,000 holdings (4 MB). Writing a deed is one append; holdings are written only when sight, sound, talk or reading already runs.

### B.6 Levels of detail for growth (R07)

The research gives three levels the rules do not see, promotion by contact, nothing deleted that someone holds (F6.01 to F6.08). Filled here: R07's witness budget, CK2's protection rule (S5; LEDGER keeps the protection but replaces removal with the soft edge, since memory is permanent), cast.json's residents, and a stated budget per person.

| Level | Who | Keeps | Ticked | Saved |
|---|---|---|---|---|
| 1 the cast | everyone named in people data (119 today) | routine, temper, ties (24), holdings, reading cache, things by role kit (B.1) | every town tick, seen or not (2.1.3) | as changes from build |
| 2 the kept | crowd extras who caught a slot (RT2-10); anyone a deed or a question later reaches; the 200 to 300 residents made by cast.json's seeded pass (kept from build, holding nothing until they catch something) | fixed face, coat and marks, home, routine from the clock windows, temper drawn once from the seed, ties to home and work (4), holdings of what he holds, on-person kit | every town tick at the place-per-hour resolution; after seven game days with no open matter he lives at the soft edge (ruled) and still answers the police | yes |
| 3 the crowd | the unnamed by clock windows (2.1.2) | nothing; made from a seed per place and hour; kit computed if searched | only within Frank's sight | never |

Promotion is by contact only, never by the camera: a crowd member who catches any slot becomes level 2 on the spot, with a face and home from his seed so a replay agrees. Nobody who holds anything, or is held by anyone, is ever removed (S5's protection rule, made total by canon's permanent memory).

The witness budget (R07). Past six watchers of one deed (a balance figure), crowd cover thins what each catches (2.2.3's crowd rule) and the rest fold into a crowd version: up to three of them, chosen in a fixed order (best slots caught, then nearest, then person id), are promoted to level 2 and hold the crowd version, each a face Frank or the police can meet again; the deed records how many folded (crowd_seen). The street's reaction (2.5.3), the street on edge (2.5.4) and G27's "many holders make silencing any one worth less" read crowd_seen.

Growth without rework. Every record carries its district; counts are district rows; a new district brings its own level 1 people, crowd windows, places and lamps and mints its things by the same seeded pass; a level 1 person whose routine crosses districts is ticked where his routine puts him that hour and keeps one set of holdings. Cost grows with kept people and deeds, never with area.

The stated budget per person (the scale test in TESTS.md holds the game to it; measured on the C# Core, .NET 8, then on the PC build at the first packaged build, and written into 8.1.1's budget table):

| Item | Memory each | Town-tick time each | Today (Hook) |
|---|---|---|---|
| Level 1 person | at most 12 kB (routine 0.1, cache 0.03, ties 2.2, things 1, holdings up to 8) | at most 5 µs a tick on average | 119, about 1.4 MB |
| Level 2 person | at most 0.8 kB | at most 1 µs a tick | 200 to 300 residents plus the kept, under 0.4 MB |
| Level 3 person | nothing saved | animation only, inside the 3 ms animation budget | 4 to 10 in a busy frame |
| Deed | about 70 bytes plus 20 per holder | one append | about 10,000 by week 7, about 5 MB with holdings |
| Thing | about 40 bytes | none unless touched | about 2,800, about 0.12 MB |
| Light | 1 byte per square metre per lamp tile | a table read | about 0.25 MB |

The town tick runs every 12 real seconds; at 119 plus 300 people that is well under a millisecond, far inside KCD's measured 2 ms for 300 simple NPCs per frame (F6.02). All figures are first values, unverified until measured.

### B.7 Determinism (law 5, R18), which every item above relies on

- One seed per run, held in the save; a new game draws a new seed (G30's fresh week); a reload never rerolls.
- Every draw is a pure function of the seed and a key: system id, person or thing id, deed id or input id, and game minute. No draw depends on frame time, thread order or the order a container is walked.
- Same-step events resolve in one fixed order: by system, in a stated list (routines, sight and sound, talk, police, exchange, story), then by person id, then by deed id. The same list in the browser build, the C# Core and Unreal.
- The town code itself stays chance-free (2.1.1); draws exist only at the violent end (combat's zones, decision of 25 Nov), in G30's per-run variation and in build-time seeded passes (role kits, residents).
- A live line may be worded afresh on replay but carries the same act (R01). The divergence log names the first change-log entry where two runs part.
- The goldens: today's 102,960 rows (267 rules) and the port's 102,949 checked rows stay the reference. See C.4 for what changes.

## C. Hand-over lines for the passes that follow

C.1 The reaction chain (seen, told, reported, interviewed). It takes the holdings table as the only memory, the sight and sound map as the only writer of "saw" and "heard", the telling's terms and keep term (check 2's held facts rule 2) as the only gate on "told", and the case table as the only police state. It must design the walk to tell (2.5.1) as a holding that ends in a report row, the interview (2.6.11, N11) as G03 weighing a claimed deed against the officer's holdings with origins counted once (R03), and LH-03's door to door as the case's to-ask list read from first_hand and crowd_seen. It inherits one-sim finding 6 (the hour's order) and must state its step in R18's fixed list.

C.2 People. It takes the tie row (kind, strength, causes, regard, ladder), the five-dial temper, the reading rule and the role kit. It owes: role kits for every role in cast.json, with the hour bands (N04's gap 6); compat values and the build strengths with kinds for ties.json's 147 rows; standing for the 200 to 300 residents in their seeded pass; R12's one stated condition per person as a field on the person record (free, hurt, in hospital, held, in custody, hiding, gone, dead) with its stand-in and heir; and the label table's rows, run in temper_sim so that one seeded week of deeds gives at least three distinct readings along one street.

C.3 Story routes. It takes the rule that the story reads the world: a beat's condition is a query over holdings and deeds (who holds which deed in what form, how many independent seers, which readings reach 0.5), never a flag the story set. Each route of G25 is a set of step states that any deed can meet, by any hand, and each leaves its traces in the deed record (talk leaves holdings and promises, stealth leaves things moved and traces, force leaves bodies, marks and witnesses). Every beat names its two-deep fallback (G22) and every failure its opening (law 6), said by a person whose holding gives the cause (R08). It must write no fact into anyone's holdings that they could not have come by.

C.4 Machinery. Core changes: MemoryStore and Rumor onto holdings with the same values; SocialGraph to directed rows built symmetric; light at a spot from the lux field (B.4); TownWeek's deed slot to the deed table. Goldens that hold: perception rows away from Quay Street's lamps, every gossip row (0.8, 0.2, the mouth rule), temper, witness and routine rows. New rows from the design: light at Quay Street once its lamps move to his two at 34 m; cooling by kind (2.4.2 already needs them); two deeds in a week (finding 7); a sighting that is not damage; the week played the game's way (finding 6).

## D. What changes in the blueprint chapters when this is adopted

| Part | Change |
|---|---|
| BLUEPRINT.md, the binding lines | The eight laws as written in A.1, depth follows play beside them, and A.3's placement of G01 to G32 and R01 to R23 |
| BLUEPRINT-12 | G08, G12, G13, G26 move from proposed to designed, citing B.2, B.4, B.1, B.3; every rule carries its law |
| 1.6.2, 1.6.9, WI-P05 | Search, carrying and the boot read the thing record's where chain and the role kit; 1.6.9's ruled sizes unchanged |
| 1.6.3 | The hot mark that fades with value and distance becomes the computed reading of B.1; "notes from a till are hot for a week" is struck for R10 and T8 |
| 1.6.7, things T5 | Bodies, sunk things and traces read the trace table and its lives |
| 2.2.1 to 2.2.4, WI-P09 | Sight scaled by the light value from the lux field (B.4 table); sound heard by path through the graph; the narrowing view and the falling timer added |
| 2.3.1 | The memory store is the holdings table pointing at the deed record |
| 2.3.2 | Witness certainty reads actor_as_held and origins (R03) |
| 2.4.1, 2.4.2 | Talk passes the pointer and the teller's version along directed tie rows; the keep term for requests made without a threat; cooling by deed kind on the holding |
| 2.5.1, 2.5.5, GV-02, RT2-10 | Reports become case rows; finds become found holdings; promotion and the witness budget of B.6 |
| 2.6.3, 2.6.5, RT-13, G15 | Statements and the pocketbook are records that hold (R05); the case table is Ellis's case model |
| 2.10.1 | Rival ladders live on faction rows |
| 2.12.4, 7.7 | Greetings and names read the five words (N12's gap 2: 2.12.4's five greeting kinds are mapped to G26's words by the people pass) |
| 2.14 | Regard lives on the tie row to Frank; formulas unchanged |
| 3.6.6, 3.6.8, RT-14 | The act menu and claim builder read Frank's holdings and offer every RT-14 act by pad (A.2) |
| 4.1.1, 4.4, 5.4.2 | Quay Street's columns set to his two at about 34 m in map.json; the other roads' spacing and the dock road's column height and lamp checked against B.4's table; the night look checked against the lux field's pool-to-gap ratio (3.0 to 5.2 stops) |
| 6.2, Ledger L1 to L7 | Every Ledger line is one of Frank's holdings rendered in his words; the Ledger is a thing and a record (T7, R05) |
| 8.1.1 | The budget table of B.6 replaces the per-person estimates; measured at the first PC build |
| 8.11.3, 9.13, chapter 10 | Saves as deltas with the content version and districts present (R23); the record and replay of R22; the divergence log of R18 |
| TECH-PLAN and data/schemas.json | New files: districts.json, things.json (kinds, things, containers), role-kits.json, trace-kinds.json, label-table.json; ties.json gains kind, sub, direction, compat; people records gain condition (R12) and band; map.json lamps corrected |
| BLUEPRINT-11 | Gaps closed for G08, G12, G13, G26 data shapes; gaps left open: the watcher numbers' measuring in KCD2 and RDR2, the 1990 lamp per road, the measured costs |

## E. What is unverified

Every balance figure above; the lux table's middle anchors (the 15-lux anchor rests on an abstract); the 1990 spacing, column height and lamp type of the dock-side roads and the staggered reading of 30 m; the 1989 table's ambiguous row and BS 5489's dates; memory per record as C# objects (only MemoryStore's 112 bytes plus text is measured); and what the research already marks unverified.

# LEDGER foundation: the eight laws and the shared data

Part B.2 of the build-plan brief. Written 30 November 2026 on lane-2026-11. Status: a design for adoption, decided within canon and his rulings for him to overturn; nothing here is ruled until he says so. Binding order: canon.md, his rulings (newest first: JAFAR-DECISIONS-28-29-NOV.md items 1 to 18), the blueprint, then this file. Tests: TESTS.md beside this file.

How it was made. The helper's research (production/lane/helper/foundation/FOUNDATION-RESEARCH-2026-11-28.md, read in full) already did the shipped-game method for all six items; this design builds on its findings (cited F1.01 and so on) and shapes, and fills only its gaps, from sources listed in B.0. Also read: BLUEPRINT-02 2.1 to 2.5 and 2.14, BLUEPRINT-01 1.6, BLUEPRINT-12, RULES-R01-R23.md, the recipe's laws, the data files named, the C# Core headers, tools/lane/one-sim, the things and Ledger drafts v2, the blind review and check 2 (depth order items 1, 5 and 6).

## A. The three levels: laws, rules, data

His pick: eight laws at the top; the rules sit under a law and never above it; the data sits below the rules and every rule names the data it reads and writes. A rule that cannot name its law is not a rule. Data that no rule reads is not built (depth follows play).

### A.1 The eight laws

1. Knowing. People learn only by what they see, hear, read or are told, and hold it at the strength they came by it: a witness is only as sure as what he caught, a told version is weaker than the seen one and never grows above it, and nothing reaches anyone through a wall, a map or the code's own knowledge. What a speaker says is chosen by the Core from what he holds before any words are made. Words make nothing true: a fact voiced in talk that the speaker does not hold builds nothing, moves nothing, is told on by no one and is kept by no one, except as that person's word in Frank's Ledger, struck once he finds nothing behind it. Nothing on screen shows what another person knows or thinks.

2. Things. The world has readable physical rules. Every thing is in exactly one place, has an owner, and moves only by an act someone could have seen; stealth works when it is done right, and a search finds what is in its scope. Damage climbs one ladder (whole, marked, damaged, broken, destroyed) and changes what a thing does until it is mended. Text a thing carries (a timetable, a price, a book's entries) lives in data and is checked against its place. Chance in play appears only at the violent end, and only from the run's seed. The town's variety (who lives where, what each person carries, the residents) is made once from the fixed build seed in the content, never drawn in a rule's outcome.

3. People. Every named person keeps his own temper, past, routine, ties and memory, and acts on them by the same rules whether Frank is watching or not. Ties are typed data that form, strengthen and break in play, or talk would have nothing to travel on. Each person reads Frank for himself, from the deeds he holds. The people who matter are modelled in full, the kept are modelled lightly, and the crowd holds nothing until it sees something; the cost of each level is stated and kept.

4. Exchange. Money, goods, favours, debts, promises and protection are one ledger of obligations between named people, changed only by a stated act or a party's condition. Prices are the 1990 prices each business sets on its own board; the economy grows with the empire and is run long per play style so that no route dominates. Clean money and paper are the gate for big purchases.

5. Time. The clock runs at 120 real seconds a game hour and every change of state is saved; a save waits but is never refused. One seed, so the same save and the same acts give the same world: there are two seeds and only two: the build seed, fixed in the content, which makes the same town every run, and the run's seed, held in the save, from which every draw in play comes, keyed to the act and the moment, same-step events resolve in one fixed order, and a reload never rerolls. Every expected act has a due time and is noticed when it does not come. A restart costs at most two minutes.

6. Recovery. Failure carries on as a named outcome the world keeps and later events read, never a reload and never an end. Fail forward: every failure opens a person, a route or a lead as well as costing something, said to Frank by a person and kept in his Ledger. Every holding Frank can lose has a stated floor and a named way back.

7. Story. The story reads the world, never the other way: a beat fires on what people hold and what has happened, every role names a fallback two deep, and no beat writes a fact into anyone's memory that they could not have come by. Every job and beat has at least three routes, each leaving its own traces. Side stories end in a change to what someone knows or says.

8. The player. The player acts only through what Frank can do and say: his hands, his car, his feet, and his talk acts. Nothing outside the fiction (a menu, a marker, a meter) gives him a power Frank lacks. The town's reading of Frank, person by person, is the character build. Every act the reader knows is reachable from suggested lines when it fits the moment; free wording adds colour, never power.

Beside the laws stands one stated principle, his decision of 27 November (item 16): depth follows play. Model in full only where it changes the player's choices or what happens next; the rest is a simple fact; past the model the world answers in character. It decides, for each field below, whether the field is built at all.

### A.2 Rules written under the laws by his rulings

- Under law 8, his ruling of 25 November 22:21: every act the reader knows is always reachable from suggested lines when it fits the moment, so a pad player has the same powers as a typist. Free wording adds colour, never extra power. The style bots play one whole run per style by pad alone as a stage test. (Data: the act menu reads Frank's holdings, section B.5, and the claim builder of the Ledger draft L5.4, widened to every act of RT-14 as check 2 directs.)
- Under law 3, his ruling (RULINGS, the line headed D27, D30): no reputation numbers on screen. Under law 6, his pick A of 25 November 23:26: fail forward.

### A.3 Which general and candidate rules sit under each law

Each rule sits under exactly one law; a rule that also touches another law names it in its own text.

| Law | General rules (BLUEPRINT-12) | Candidate rules (R01 to R23) |
|---|---|---|
| 1 Knowing | G01 Frank as a source of talk; G02 overheard talk from what people hold; G03 every claim weighed; G05 hooks from held facts; G11 dress and marks read by place and role; G12 one sight and sound map; G15 the police case (it moves only on what its officers hold); G21 places beyond the map by letters | R01 talk voices the store; R02 every telling the teller's choice; R03 independent seers count once; R04 a true fact weighed for its source; R05 a record is a holder; R06 a message is a carried thing; R07 a witness budget; R08 the cause is said; R09 leads for every thread; R21 content held by meaning (canon's rule, enforced here) |
| 2 Things | G13 objects carry owners and facts; G14 doors, locks, hiding places, routes; G18 fire; G19 one body and deed table for harm | R10 cash is a thing as well as a sum; R11 every search has a scope |
| 3 People | G06 courting; G07 regard by deeds and amends; G08 ties as data; G09 a past and a routine each; G10 rivals and crew by Frank's rules; G16 officers as townspeople; G17 holding a person; G23 real routines; G26 reputation per person; G27 the town adapts; G32 difficulty by stakes and circumstance (rivals hardening by what they hold) | R12 one stated condition per person; R13 every body is a few named people |
| 4 Exchange | G04 one ledger of obligations; G20 the firm and every business | R14 obligations change hands by a stated act |
| 5 Time | G30 a second run, same people, freshly drawn week | R15 one order when claims collide; R16 town-wide states state their effects; R17 every expected act has a due time; R18 same save, same acts, same world; R22 the record (replay from save, seed and inputs); R23 saves carry held state across versions |
| 6 Recovery | none | R19 every holding has a floor and a way back |
| 7 Story | G22 beats read what happened; G25 three routes, each with traces; G28 the arc paced per style; G31 every run accounted for | none |
| 8 The player | G24 assists change input or pace, never rules; G29 every ending walked by each pure style | R20 every typed line read as at most one act; C13 speech input (deferred to the loops) |

All 32 and all 23 placed once, and RANKING.md's law column now agrees rule for rule (settled after review: G05 law 1, G15 law 1, G23 law 3, G27 law 3, G29 law 8, G32 law 3, R22 law 5).

## B. The shared data

### B.0 Conventions every record keeps, and the new sources

Conventions (from check 2's districts merge, which this design adopts whole):
- One coordinate frame for the town: metres from the ferry landing, x east, y north (map.json frame). A district added later moves no position.
- Every placed record carries `district` (a row of map.json's districts list: canon's seven, the Hook walked, the other six soft edge; a record with no district field is in map.json's district_default, the_hook; depth audit 2b.1). Counts a rule uses come from the records of the district it runs in, never from a number in the rule's text. "The Hook" in a rule reads "the district it runs in" unless canon or a ruling names the Hook.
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
| | owner | party | exchange rules only (law 4: sale, gift, inheritance by R14, seizure by a court) | party = person, business, public body (the council, the telephone company, the post office; their fictional names owed by the brand bible), estate of a dead person, or none; empty means the owner of the place it sits in (F1.02) |
| | where | one of: carried(person, slot), in(container), at(district, node, x, y), water(district, x, y), destroyed(deed) | act rules only (take, put down, hide, plant, give, search, throw, burn) | one field, so a search reads one chain (1.6.9, T1); slots: hand, coat one, coat two, worn, holdall, pocket; the pocket slot holds pocket things up to a set count (first value four; 1.6.9's chaos rerun line, M6-1) |
| | marks | 0 to 3 mark ids | build, or the act that marks it (a dent, initials scratched, a serial filed off) | G11's mark slots; zero marks is a plain thing |
| | value_band | low, middling, dear | build (price book) | |
| | state | whole, marked, damaged, broken, destroyed | the harm table (G19, T3) | |
| | level | plain or kept | the deed writer, when a deed touches it | |
| | history | list of deed ids | the deed writer (kept things only) | never free text |
| | amount, form | pence (integer); loose, roll, envelope | exchange and act rules (R10) | cash only; see Cash below; banknotes are never traced (CONTRADICTIONS X-8), so no serials field |
| | count | integer, or none | act rules (load, fire, split, join) | counted kinds only (the kinds table marks them and gives a capacity): rounds in a box or loaded in a gun (RT-10's six and the empty click), cartons in a goods case; never on screen (1.3.10); system pass item 4, things (DEPTH-AUDIT rank 14, D4-01) |
| Container | container_id, kind, district, where | string, kinds-table id, district, the same where chain as a thing | build; where by act rules | a container is a thing that holds: a boot moves with its car, a tin sits in a drawer, a holdall is carried, so a search still reads one chain; drawer, shed, tin, boot, cab, till, purse, wallet, lock-up, a listed hiding place (G14), the station's property store |
| | holds | counts by size class | build (things draft T1 table) | a full container takes nothing more |
| | owner, keys, finders | party, key thing ids, roles | build; owner by exchange; keys by the cut (G14 rule 5) | finders: who reaches it by routine (T1, T2); keys: the lock record, every key thing that opens it, copies included; the owner holds only the keys he gave or knows of (law 1; M6-6) |
| Role kit | role, band | role id, wealth band (poor, common, comfortable) | data (people pass) | S1, S2, S3 |
| | on_person, at_home, at_work, in_car, in_lockup | lists of kinds with counts, and an hour band where it varies | data | e.g. a docker: on person a work knife, a door key, a little cash, cigarettes and a lighter |
| Trace | trace_id, kind, district, node, x, y | string, trace-kinds id, place | the act that leaves it | shoe mark, blood, glass, forced door, tyre mark, turned earth, smell |
| | deed, made, life, found_by | deed id, minute, life rule id, holdings | deed writer; life from the trace-kinds table; finders by the sight map | |

Carried against owned, from role. Skyrim builds an NPC's kit from a role outfit and wealth tables (S1, S2); KCD2 has NPCs judge things by value against their standing (S3). LEDGER takes the method but not the randomness: each named person's things are minted once at build from his role kit and band by a seeded pass (law 5), so the same town comes out every time and the people pass can read and correct each list. Only tracked kinds are minted: a thing a verb can touch and someone would miss (a key, a wallet, a watch, a knife, a radio, a book, cash in a stated place, a coat). Spoons, plates and the furniture are scenery, not things (depth follows play). A level 1 person gets about 6 things on his person, 10 at home, 5 at work, 3 in a car if he has one and whatever a lock-up holds if he rents one. A kept person (level 2) gets his on-person kit only, minted at promotion from his role and seeded by his id. The crowd (level 3) carries kit computed from the place-and-hour seed when searched or touched by any act, which becomes real things at that act, the man then promoted (B.6; system pass, item 4, chaos rerun hand-overs). What a search finds is therefore exactly his role's kit, as N04 needs, and R11's table of what each searcher keeps reads the same kinds.

Cash (R10, stage 1). Cash is a thing of kind cash with an amount in pence, a form (loose notes and coins, a roll, an envelope) and a place like any thing: in a purse, a wallet, a till, the tin, a coat slot, on the ground. Taking part of a sum splits it: a new cash thing with the taken amount, the same owner, and the deed in its history. Putting cash where cash of the same owner lies joins it. Putting it with another owner's cash mixes it: the sum takes the holder's ownership and the mixed part carries nothing from then on (R10: spent or mixed it carries nothing; notes are not traced in the Hook, T8). There is no exception: banknotes are never traced, and a robber is found as a person, by witnesses (CONTRADICTIONS X-8, settled by his decision 16; system pass item 4, things). A dropped roll is a thing anyone may find and keep by temper (T2). Cash has bulk like any thing: its size class follows its amount, wherever it lies (first values, in the Hook's run of fives and tens: a pocket thing up to £300, RT-17's bulk line; a coat thing up to £3,000; a two-hand thing up to £30,000; each further £30,000 one more two-hand thing; the pound lines set by 4b), so a container or hiding place takes only the cash its size class holds, and a sum is split between places only by acts (system pass item 4, chaos rerun, things, M6-2; the notes' sizes behind the lines are own knowledge, unverified). A purse holds an amount, so Darren pays what his purse holds and the rest stays on the book. The count against the book: a till, the tin and the firm's takings each have a record (R05) of what should be there; a count compares the amount with the record and writes a found holding, "short by £4" or "right", for the person counting. Money held only as a record (a bank book, a debt) cannot be lifted.

Gift or sale by a non-owner. A thing given or sold by someone who is not its owner changes its where and its holder, never its owner: the buyer holds "bought it from Wayne", the owner keeps his claim, and only the owner's own act, a court or inheritance (R14) moves the owner field.

Price boards (law 4, his decision of 27 Nov). Each business keeps a board as data: per item, a price in pence, the date set and who set it (its owner, by his own rule). The fare tariff of 24 Nov is the starting board in stage 1; a board is a record (R05) people read, so a price is known only to those who have seen the board or been told.

Owners know their things, cheaply. A person does not hold a memory row for each thing he owns. Knowing is a rule: an owner knows his own things and where they should be (their build place or the last place he put them). A loss becomes a held fact only when his routine brings him to the container or spot and the thing is not there (2.5.5, report kind "saw a thing missing", F5.03). Recognition elsewhere: a viewer ties a thing to its owner only if the thing has at least one mark, the viewer sees it within the mark band (18 m by 2.2.3, scaled by the Core's light factor of the light value at the thing: 14.2 m at light 0.7, B.4), and the viewer is the owner, or has a tie of kin, household, friend, workmate or crew of strength 0.5 or more to the owner, or holds a deed showing the owner with it. Recognition writes a held fact ("Frank had Ron's coat, Tuesday, Quay Street") into the viewer's holdings, and from there gossip, claims and the police carry it. A report of a thing taken that gives its marks (a plate, initials, a serial) is a record at the station (R05; 2.5.5's saw a thing missing); its officers hold those marks from their next turn of duty, and a car's plate is also on the Police National Computer's stolen and suspect vehicles index, which an officer checks by radio whenever he has a reason to look at a car (a stop, a car left long, a description; RT2-16). An officer who sees a reported thing's mark within the mark band ties it to its owner as an owner's tie would, and acts on it as a find (system pass item 4, chaos rerun, things, M6-4; the index in use in 1990: HC Deb 19 July 1990 vol 176 cc663-6W, read 30 Nov 2026; the briefing and the radio check are own knowledge, unverified).

Stolen and hot. Stolen is not a field: a thing is stolen when its holder differs from its owner and no exchange deed moved it (law 4). Hot is not a timer: a buyer (a fence, a shop, a pawn, a passer-by offered goods) reads a thing as hot if he believes, from its marks, from his holdings (the deed told to him while it is still hot in talk, 2.4.2, included) or from what is said in the sale, that the owner or someone tied to him could see it in his trade, weighted by value band. This is the one hot rule: 1.6.3 and 2.7.6 read it, and waiting cools only talk, never a mark (system pass item 4, chaos rerun, things, M6-7). This replaces KCD2's hidden fade (F1.07 to F1.10) with something the player can reason about. Cash follows R10; notes are not traced in the Hook (T8).

The chain of custody. A kept thing's history is the chain: every move is a deed; police custody is a container (the station's property store), owner unchanged. A link no officer holds is a weak link the solicitor can name (G15).

Traces with lives. Each trace kind has a base life and the factors that shorten it, as data: a shoe mark lasts until the next rain on open ground and a day under cover; blood outdoors a day dry, an hour of rain; broken glass until swept by the owner's routine; a forced door a day, then until mended (2.2.6, T4); turned earth two weeks (T5); a smell begins after four days (T5). A trace is found by whoever's routine next passes within sight (2.5.5) and writes a "found" holding. A dropped glove is a thing, not a trace, and never fades (G13). Fingerprints are a trace kind (1990 had them; no DNA work on street crime): left by a bare hand on a smooth surface (glass, a car, a drawer front, a weapon's grip), lasting until wiped, handled over or rained on; gloves leave none. Wiping is an act with the seven slots, about 5 s a surface (balance). Police lift prints only by searching a scene and match them only against prints they hold (taken at an arrest), so a print names nobody until then; the 1990 procedure details are unverified. Water: a body in the dock comes up in days to weeks; a weighted one when the rope gives, or when divers search where an inquiry's facts point (2.5.5's rule, settled 30 Nov; T5). All lives are balance figures.

Rules (cited): T1, T2, T3, T7, T8, R10, R11, 1.6.9 as ruled.

Cost. A plain thing about 40 bytes (research 1.8), a container about 32, a kept thing 4 bytes more a deed. Per level 1 person about 24 things, about 1 kB, saved only as changes; per level 2 person about 6, 0.25 kB. 119 people and their places: about 2,800 things, 0.12 MB. Time: recognition runs only when a look already reaches the mark band on a marked thing; a missing thing is checked only when a routine stop visits its container.

Growth. Things carry their place's district; role kits are town-wide; a new district mints its things by the same seeded pass.

### B.2 Ties typed as data (G08)

The research gives a directed tie with kind and strength, feeling as a base by kind plus remembered causes, grudges that never fade, and ties formed where people are idle together (F2.01 to F2.17, shape 2.6). Filled here: forming and fading in numbers, caps, and regard and rival ladders on the same row. The Sims (S4), which the research skipped, confirms the shape: a score returning toward a baseline without contact, labels as thresholds, long ties of absent people kept.

Record: one directed row per tie, an extension of ties.json, never a second table.

| Field | Type | Writer | Life |
|---|---|---|---|
| from, to | person ids (Frank included) | build; the forming rule | run |
| kind, sub | kin (parent, son or daughter, sibling, spouse, cousin, in-law; all adults), household, courting, friend, workmate, crew (head id), neighbour, regular, rival, faction | build (build_ties.py, people_fix.py); kind changes only by a rule (courting by G06, crew by hiring, rival by a heavy cause) | run |
| strength | 0 to 1 | build; then the forming and fading rules only | run |
| met | routine (place, hour, days: today's fourth field) or message (way) | build_ties.py from routines.json | build |
| causes | up to 8: deed id, sign, size (small, middling, heavy), cooling kind (2.4.2), answered | the deed writer, when the "from" person holds a deed in which the "to" person acted | run |
| regard | 0 to 1, on rows to Frank only | G07's rules only, each move citing a cause | run |
| ladder | at peace, wary, truce, feud, on faction rows only | the faction ladder rule (BLUEPRINT-02 2.10.5's system pass line, item 4, chaos rerun) when a head holds the cause | run |
| compat | 0 to 1, fixed | build | build |

Rules.
- Feeling is computed, never stored: a base by kind (kin and household warm, friend and courting warm, workmate and neighbour mild, crew middling, regular neutral, rival cold) plus the sum of causes still warm. Never shown (G26).
- Forming: two people idle in the same place and hour (not at work: F2.13) for six game hours in two game weeks gain a regular tie at 0.2; each further shared idle hour adds 0.02, up to a cap by kind (regular 0.5, neighbour 0.5, friend 0.8). A shared idle hour counts only on a game day on which the two exchanged a word (for Frank, a talk act of his to that person or of theirs to him, small talk and a greeting included, RT-14; for two other people, at one table or within 2 m for a game minute, BLUEPRINT-02 2.4.1 (3)), and at most two shared idle hours a game day count (first values; system pass, item 4, chaos rerun, talk and regard, C7-05), so ties grow by days spent together, never by hours waited through. Workmate ties form the same way at work, capped at 0.4. Talk, kindness and favours write causes as blows do (F2.17's fault avoided). All figures are balance figures for temper_sim.
- Fading: regular, neighbour and friend ties lose 0.05 at the end of each whole game week with no meeting, down to their build value (S4's return to baseline; F2.14). Kin, household, crew and rival rows never fade, and heavy causes never cool (2.4.2: a killing never cools; F2.14: grudges never forgotten).
- One-sided: rows are directed; Ron may count Frank a friend while Frank's row to Ron is low (F2.03).
- Killer of kin: every kin and household row to a killed person writes a heavy cause against the killer, never cooling, acted on by grudge and nerve, never as town-wide vigilantes (decision 37).
- Shared grievance: when two people each hold a deed by the same actor against themselves and talk passes between them (2.4.1), each row gains a middling cause "shared grievance", written by talk, not a roll.
- Gathering and stepping in: the research's two read rules (2.6) stand.
- Regard is the tie to Frank, moved only by G07 and read by 2.5.2's formulas unchanged, so one rule set reads "how Ada feels about Frank" and "how Ada feels about Darren".
- Factions: the faction row joins two heads, holds the rival ladder, and moves only when the head himself holds the cause (law 1).
- Caps (F2.14's 50, smaller for seven weeks): a level 1 person keeps at most 24 non-kin rows, dropping the weakest regular or neighbour row unmet for two weeks; a level 2 person at most 4. Nothing is lost by a cap: rows and causes are derived from held deeds and rebuilt from holdings whenever a rule asks, and rows with a heavy cause are never dropped (canon: nothing is ever wiped).
- Golden runs: forming and fading are switched off by one flag in the golden weeks, so today's TownWeekHour, GossipFuzz and tie rows hold; new rows cover them switched on.

Gossip compatibility. Today's undirected graph passes talk if confidence x tie x (0.5 + 0.9 x mouth) reaches 0.2. The directed row is read teller to hearer and built symmetric from today's strengths, so every gossip golden row holds until play moves a row.

Cost. A full row about 90 bytes; per level 1 person at most 2.2 kB, per level 2 0.36 kB; 294 directed rows today (147 pairs), about 950 once kinds are added (about 8 a person), under 0.1 MB. Reading feeling adds at most 8 causes a hop; forming and fading run once a game day. Growth: ties cross districts, talk only where routines cross (check 2 rule 5).

### B.3 Reputation: the town's reading of Frank, per person (G26)

His ruling: no reputation numbers on screen. This merges the research's shape (a value per person from deeds he holds, labels on deeds, weighting by who was hurt, groups summed on demand: F3.01 to F3.12) with run A's G4 as check 2 adopted it, adding one choice: the victim's standing is weighed by the holder's own tie to the victim.

Data.
- On each deed (B.5): five labels, one per word (feared, trusted, quiet, cruel, generous), each a whole number from minus 2 to plus 2, set once by rule from the deed's own fields when it is written (writer: the deed writer, using the label table; never set by hand per deed). The label table is data: force used or threatened in front of the watcher raises feared; a threat not carried out, running, or refusing a fight in front of watchers lowers it; a promise kept, a debt paid on the day, a confidence kept raise trusted; a lie found out (G03), a promise broken, a man given up lower it; no fuss and no face seen raise quiet, a public scene lowers it; harm beyond need (GV-06's cruelty) raises cruel; money, goods or help given with nothing asked raise generous. Rows for the bought and the faked (so the town can read a bought Hook): a bribe taken gives the bribed man trusted +1 and generous +1, and a watcher of law 0.5 or more who sees it trusted -1 and quiet -1; a forgery (made only through a person, G13) gives the forger trusted +1 and quiet +1, and anyone who later holds that it was forged trusted -2; a frame (a planted thing or a claimed deed against another man) moves nothing about Frank while unfound, and once a holder learns Frank was behind it gives trusted -2 and cruel +1 (+2 if the framed man was charged). All label values are balance figures for temper_sim.
- On each holding (B.5): an `answered` flag and the date answered (writer: G07's amends rule).
- Per person a reading cache: five values from 0 to 1 and the date of the newest deed about Frank he holds (writer: the reading rule; a convenience rebuilt from holdings on load or on any doubt, so a fix never needs a save edit).

Rule (check 2's G4 with the research's labels):
1. A person's marks are his holdings of deeds whose actor, as he holds it, is Frank (by name or by a face he will later put a name to only once told; a shape or a coat makes no mark), or a deed by someone he holds to be Frank's man on Frank's business.
2. A mark's weight on a word is label / 2 x the strength he holds it at: first hand 1.0, told at 2.4.1's strength (0.8 a hop, floor 0.2). Cruel is further multiplied by 1 + his feeling toward the victim, held between 0.5 and 1.5, so harm to someone he likes counts more than harm to a man he despises (F3.07, weighed per holder so law 1 holds). Frank's word about himself (system pass, item 4, chaos rerun, talk and regard; C4 S1): a holding whose every origin (R03) is Frank's own telling of his own deed (a boast or an admission, true or invented, however many mouths it passed through) marks at that weight times the holder's trusted value for Frank (rule 3), so a stranger, who reads him at 0, takes a boast as talk and marks nothing, and a boast marks only as far as the hearer has come to rely on his word; a boast with a demand or a warning in it is also a threat in words (L04) and keeps that row's due (L06). Law 1, with law 3. Rules: G26, G01, G03; R03. Stage 1, 2 for told marks.
3. A word's value is the heaviest positive mark plus a third of the other positive marks, less the same sum over the negative marks, held between 0 and 1. Kindness plateaus (G27): positive marks on trusted or generous that one holder holds from the same label row (L07 to L09, L15, L16, L21) within four game weeks count as one mark, the heaviest, and G07 moves his regard for them once in that window; negative marks and every other word add as written, so fear hardens while kindness plateaus (first value; system pass, item 4, chaos rerun, talk and regard, C7-04). One great deed dominates; many small ones add. A stranger holds no marks and reads Frank at 0 on every word: neutral.
4. Told marks halve over two game weeks in which he gains no new holding about Frank, and go at 0.1. First-hand marks never fade (G26).
5. Amends (G07): an amends deed toward the person (paying back, an apology with something given, a public act on his behalf) writes its own trusted or generous mark and sets the old mark answered, which halves it; answered and two quiet weeks with no new mark on that word, it is forgiven and counts a quarter. Nothing is deleted: those he hurt never forget. Owning a lie before it is found counts as an amends (courting C9.1). Decision 7's friendship read counts a lie as unforgiven until it is answered and forgiven.
6. A word counts for that person at 0.5, reached from at least two counted marks or from one mark of label 2 on that word; one mild deed (label 1) alone never makes a word (first value; system pass, item 4, chaos rerun, talk and regard, C7-04). G26 says what each word opens; menace meets nerve as G26 states it (menace 0.3 + 0.5 x the holder's feared value of whoever threatens, in every formula: Frank's stored reading, anyone else's computed from the deeds the holder holds by him and never stored, BLUEPRINT-12 G26 (3); depth audit 2b.5; system pass, item 4, chaos rerun hand-overs), which supersedes "it works when feared is at or above his nerve".
7. No dead end (law 6): whatever the readings, three ways always remain with anyone: money for a small act by the fold rule (G04), a go-between he reads better (decision 33), and the ghost route, which needs no reading.

Depth audit (30 Nov, 2b.5): rule 6's menace line and how regard (B.2) relates to trusted are settled in BLUEPRINT-12 G26 (gap D4-07): menace in every formula is 0.3 + 0.5 x feared; regard is the one goodwill term; trusted is read only where someone relies on Frank's word. Law 3. Rules: G26, G07. Stage 2.

Groups and places are summed when a rule asks (the director choosing a beat, a crewman's words "the quay thinks you're soft", Frank's own reading at the back of the Ledger in his words); never stored, never a number. Frank's own page reads Frank's guesses of other people's holdings, not their real values (law 1: Frank does not see minds).

Cost. Per person 24 bytes of cache; per deed 5 bytes of labels; per holding 3 bytes for the answered flag and date. Time: a reading is recomputed only when the person gains or loses a holding about Frank, over his holdings about Frank (a few hundred at most); the two-week fade is checked once a game day per person.

### B.4 One sight and sound map (G12)

The research gives one map in three layers, light sampled at the target, a narrowing view, one test point, a rising and falling timer, sound by path (F4.01 to F4.15, shape 4.7). Filled here: how real 1990 light becomes the watcher's light value without breaking 2.2.3's anchors, the map data against the period code, and cost.

Layer 1, places and openings (the graph). One graph, reusing map.json's graph, rooms.json and the door list (G14), never a second door list.

| Record | Fields | Writer | Life |
|---|---|---|---|
| Node | id, district, kind (street segment about 10 m, room, yard, ginnel, shop floor, car interior), outline, surface (flags, cobbles, lino, gravel), privacy label (2.2.6), owner | build | build |
| Opening | id, node a, node b, kind (door, window, gap, party wall, net curtain), state (open, shut, locked, forced, broken; lit behind for windows), sight factor and sound factor by state, keys, owner | build; state by door rules, routines and harm | build, state saved as a change |

Sound through openings keeps the Core's decibels, so the goldens hold: a shut door or a wall takes 22 dB off the loudness (Perception.WallAttenuation), which with the Core's reach r = 1.5 x 2^((L - A)/8) leaves about 0.15 of the reach; an open door takes 8 dB (half the reach); a closed window takes 8 dB more from inside. WI-P09's "a quarter" is superseded by the Core's 22 dB. Each opening on a path subtracts its decibels, so two walls take 44 dB. Sight passes only open air, open gaps, glass (lit side to dark side) and net curtains from the dark side.

Layer 2, light. Sources: street lamps (map.json lamp_columns: id, district, x, y, column height, lamp kind, state lit, out, broken or warming, owner the council), lit windows (from routines: a lit window means someone is home), shop fronts by opening hours, headlamps (computed while they move). The field is illuminance in lux on a one-metre grid, made at build per lamp as a small tile (each lamp's contribution within about 25 m, by the point formula of F4.15, E = I cos³γ / H²) and summed at run time over lit lamps, so a broken lamp or a power cut removes only its own tile. Weather multiplies by light-weather.json's sight factors (1.0, 0.916, 0.82). Daylight comes from light-weather.json's hourly curve.

The watcher's light value. 2.2.3's anchors (daylight 1, a lamp 0.7, an unlit street 0.25, a doorway 0.12) are kept as the meaning of the sim's light value, which the Core then turns into its light factor for every band (unchanged), and the value at a spot is read from lux by one fixed table, interpolated on the logarithm of lux:

| Lux at the target's feet | 400 or more | 15 | 3 | 1 | 0.1 | 0.03 or less |
|---|---|---|---|---|---|---|
| Light value | 1.0 | 0.7 | 0.45 | 0.25 | 0.12 | 0.07 |

The 15-lux anchor follows the study 2.2.3 already cites (familiar faces recognised reliably within about 15 m and above about 15 lux, abstract only); 0.07 is the existing night floor (light-weather.json, sim_light 0.07). The rest are first values, unverified, to be checked against the KCD2 and RDR2 measuring BLUEPRINT-11 still owes. With a real 35 W low-pressure sodium lamp at 5 to 6 m and 34 m spacing, the research's calculation gives about 14 to 20 lux under the lamp (light value about 0.7) and about 1 lux midway (about 0.25): the old anchors land where they were meant to, now from real lamps.

The real 1990 street, and what the map data holds. Residential roads were lit to BS 5489-3:1977 group B5/6 (5 or 6 m columns) at 34 m spacing, 10% tolerance, so 30.6 to 37.4 m; from 31 August 1989 the code set results instead (class 3/1 average 10 lux, minimum 5; 3/2 average 6, minimum 2.5; 3/3 average 3.5, minimum 1) (F4.11, Fotios and Robbins 2020; the 1989 table's reading is ambiguous on one row and the publication dates rest on a search extract: unverified). Main roads followed BS 5489-2 under TD 30/87, with 8, 10 and 12 m columns and a whole-life choice between high and low pressure sodium (F4.12). The map data (map.json, 93 columns, all 5.0 m, 35 W low-pressure sodium) against this:

| Road | Columns in data | Spacing in data | Against the code |
|---|---|---|---|
| Quay Street | 2 | about 34 m, east then west | his ruling of 24 Nov: about 34 m apart, checked by photo count; the data corrected 30 Nov (queue item 3) |
| Quay Road, North Road, Chapel Lane, Coldstore Road | 18, 11, 8, 13 | 30 to 31.8 m between nearest columns | inside or just under 34 m less 10% depending on how staggered spacing is read; unverified |
| Dock Road, Basin Road, Basin Top, Warehouse Row | 9, 9, 6, 9 | 40 to 41.6 m | longer than B5/6; if these are district roads (B8, 8 m columns) the spacing varied with width and the 5 m column is the wrong height; unverified |
| Ginnel, yards' lane | 3, 2 | ginnel one at each end and one at the Chapel Lane crossing; the lane one at each end | no code figure found |
| Back Parade | 1 | a single column | no code figure found |

So the light field is built from the map's columns as they stand, and the map is corrected in one place (map.json) when the photo count or his answer settles each road; the field rebuilds by itself. Whether the dock road had high pressure sodium in 1990 is open (the research's open question).

Layer 3, sound events. An instant record: id, deed id or noise kind, node, x, y, reach (2.2.4's table by act), minute. A listener hears it if the path through the graph (straight within a node, choke to choke between nodes: F4.05) is within the Core's audible radius, computed from the loudness less each opening's decibels against the ambient floor where he stands (Perception.AudibleRadius; 15 dB at 3 am, 45 on a daytime street, rain adds 12). The AudibleRadius and Heard golden rows hold, since they take the distance as an input; what changes is only that the caller measures that distance along the path, not straight through a wall.

Noise from things. A thing or an opening can be a noise source: kind (an alarm bell, a car alarm, a radio, a running tap or a cistern, a kettle, fireworks on Bonfire Night under R16), loudness in dB, state on or off, start minute and how it stops (switched off by a person, or the kind's fixed run; a 1990 bell's cut-off time is unverified). A source on is a sound event each tick it runs and also raises the ambient floor round it within its reach, so a radio masks a forced drawer as the Core's relative loudness already does. It is switched by acts (anyone's), routines and harm. Within Acoustics.cs's speech range he catches words; beyond it only that talking happened. The event leaves only the holdings it wrote and the deed's first-hand list.

Light inside a car. A car interior is a node whose light value is the outdoor value at the car's position times its glass's sight factor (0.8, balance), or the dome light's when it is on (a door open or switched on: about 0.6, balance); headlamps light the road ahead, never the inside. A man in a dark parked car is seen as a shape at most; with the dome light on he is lit for anyone outside and sees out poorly (2.2.3's symmetry).

Dogs. A dog is a watcher with sight, hearing and (for T2 finds) smell, by the same map, but it holds nothing that talk can pass and never testifies. By its rule it barks at a stranger near its yard or a sound over its loudness (WI-P09), and the bark is a sound event; a person who hears it may look or come out (2.5.5), and its owner holds only "the dog went off at two". Data: id, owner, place, waking hours, who it knows.

A watcher's look (each frame within 35 m of a target; in the town tick for the unseen): is the target inside a view that narrows with distance (Perception.cs's field and acuity band) or moving inside a short rear sense; is the one test point (the chest) in line of sight; the light value at his feet; moving or not; people within 2 m. A timer per watcher and target rises while seen and falls at half that rate while not, so three 0.3 s glimpses never make a face (F4.02, F4.07). Crossing 0.35 s gives the shape, 1.2 s the identification (0.7 s among three or more); every band is scaled by the Core's light factor, 0.12 + 0.88 x light^0.78 (Perception.LightFactor), and by weather, so under a lamp (light 0.7, factor 0.786) a stranger reads a face at most about 6.3 m and a mark at 14.2 m, and a watcher who knows Frank recognises him at up to 19.7 m; at light 0.25 (factor 0.42) a shape needs 14.6 m or nearer; each crossing writes a slot into a holding (2.2.1). Errors are deterministic from light and distance, never a roll.

Rules (cited): 2.2.1 to 2.2.6, WI-P09, RT2-03, GV-02; no telepathy (F4.08): watchers share only by talk, a shout, a whistle, the phone box or the police radio.

Cost. The graph is a few kilobytes; light tiles about 0.23 MB (93 lamps x 2,500 cells x 1 byte) plus windows and shop fronts; sound events nothing after the tick. Each watcher tests only targets in his view within 35 m, one ray each, inside the recipe's 3.5 ms people budget. Growth: everything carries its district, and a spatial index per district (100 m cells) keeps the cost per watcher flat as the town grows.
- Measure (item 10, 1 Dec 2026): canon's two recorders (the bank's camera, the town's one camcorder) are holders by this map from their place and facing while running, their tapes records (BLUEPRINT-02 2.2.7, mend M11). Law 1.

### B.5 The one record of deeds

The research gives three tables (deeds append-only, holdings as pointers, cases with the accused apart from the actor: F5.01 to F5.10, shape 5.7). Filled here: R22, R05, R03, claims and lies, facts that are not events, and the Core's mapping.

Table 1, deeds (append-only; life: the run; written only when someone holds the deed, Frank included).

| Field | Type | Writer |
|---|---|---|
| deed_id | integer, the save's sequence, in the fixed order of R18 | deed writer |
| kind | one act list: blow, theft, lift, plant, threat, promise, lie, payment, gift, fire, killing, telling, ask, search, find, company (two people seen together), arrest, amends, shadowing (BLUEPRINT-01 1.1.6), a mark on a surface (1.6.14), and the talk acts of RT-14 | the act's rule |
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
| how | saw (slots), heard (what), told (by whom, terms: open, to pass on, in confidence, a duty of silence: R02; a priest's silence is his own held terms and temper like any confidence, never a rule of religion and never a player verb), read (which record), found (a body, a missing thing, a trace) | same |
| actor_as_held | someone, a shape, a mark set, a face, a name, or a wrong name (2.2.2) | same |
| version | the slots and details carried, wrong or borrowed ones included (G12) | same |
| confidence | 0 to 1 (2.4.1's strength) | same |
| origins | the set of first-hand seers this version comes from (R03) | talk copies it |
| learned, answered | minute; amends flag (B.3) | same; G07 |
| cooled | the talk-cooling state by deed kind (2.4.2): whether he still passes it on | gossip |
| errand | kind (report, tell, look or call), to, set_off (a minute), state (waiting, walking, ended, stopped, lapsed): BLUEPRINT-02 2.5.1's reaction chain line; the call is G18 rule 3's | the reaction chain (2.5.1) only |

Table 3, cases (the police and Customs; G15, RT-13, BLUEPRINT-04 4.2.3): case_id, deed_id, body (police or Customs), accused (may differ from the actor: decision 24), reports (person; kind, this list being the kinds' one home: saw it, heard it, found the body, saw a thing missing, saw a thing disturbed, a person missing (BLUEPRINT-02 2.16), found a deed (the brigade's fire report, G18), confessed, named by another; whom named; way: counter, 999, constable, home phone or letter; anonymous; when the walk of 2.5.1 ended), to ask, asked (LH-03), stage (G15; for a Customs case none, inquiry, seized, compounded or charged, 4.2.3). Writer: the police rules only, and Customs' rules for a row whose body is Customs. (Final review settlement, item 4, 30 Nov: law 1; Rules: G15, G16, R05; stage 2; sources: final-review FR-A M-D2, FR-B RC-M2; BLUEPRINT-02 2.5.1's reaction chain line, 2.16 and G18's justice lines.)

Records are holders (R05). Every book or paper (the fare book, the debt book, Mickey's book, a constable's pocketbook, a signed statement, the paper, a letter, the Ledger itself) is a thing (B.1) and also a holder: it has holdings rows like a person, written only at stated acts by a named writer, errors and lies kept, changed only by its keeper. Reading it writes a holding with how = read and origins carried from the record's row. Where a record and a memory differ, the hearer weighs both as claims (G03). Destroying the book removes its holdings from that place only, never from memories or copies (T7). The station's every signed description is the station's holdings (2.3.1).

Words make nothing true (law 1, R01). Three cases, kept apart: a fact the Core chose for the speaker from his holdings is a telling deed and writes the hearer a holding; a lie the Core chose (R02) writes a claimed deed (happened false) and the hearer's holding points to it, so a lie can be caught when a holding of the true deed meets it (G03); a fact the wording model voiced that the speaker does not hold writes nothing at all, except a struck line in Frank's Ledger as that person's word. Claimed deeds move no thing, no owner, no tie strength and no case stage by themselves; they act only through what people believe (their holdings), which is exactly law 7's reading.

Facts that are not events are read from deeds, never stored twice: "Lee carries a knife" is a find deed; "Frank asked about Lee" an ask deed; "seen with" a company deed, written only when a viewer who can name both is present, and at most once per pair per place per game day, "thick" at three in two weeks; "usually found" is derived from presence holdings; "kept for" is the telling's terms (check 2's held facts rules 1 to 5).

Independent seers count once (R03). Every weigher (a hearer, a rival, the police, the Ledger) counts the distinct seers in the origins of the versions he holds, never the copies.

The record (R22). Every change the Core makes is written to a change log: sequence, minute, rule id, cause (a deed id or an input id), the record and field changed. Replay needs only the save, the seed and the recorded inputs (keys, picks, typed lines and the talk cassette), which travel with the save. The test builds keep the full change log; the release build keeps the inputs and the last seven game days of the log, enough for the divergence log R18 asks. The world can be asked who holds a fact, by subject, place and time, with how and how sure, from the holdings index; this is how the AI tester prints a chain of sightings (ER-EYES-05) and how the director asks.

How the Core maps on. MemoryStore's events (time, kind, importance, text; 112 bytes plus text, measured) become holdings, the text a version over a deed id. Gossip's Rumor (copied Fact, origin, teller, confidence, hops, rung, indelible) becomes a holding pointing at the deed with the same values; Indelible becomes "this deed kind never cools". Rumor.Sensitive (the night circle) becomes a holding term; a person's Suppressed topics and Leashed flag become obligations (G04: a paid or promised silence) or hooks (G05) on the obligations ledger (B.8: a kept silence or bribe row), read by the passing test; DiscreditFactor becomes the lowered confidence G03's weighing writes. Their values are unchanged, so the gossip golden rows that pin them hold. TownWeek's single deed slot (one-sim finding 7: a second deed erased the first's witnesses) becomes the table.

Cost. A deed about 70 bytes with labels; a holding 20 bytes packed in the save (in memory as C# objects up to three times that, to be measured). At 200 recorded deeds a game day (company deeds counted within it, by their rate rule), seven weeks is about 10,000 deeds (0.7 MB). Holders per deed average about 8: a few first hand, and talk that reaches about five of nine principals on a deed's first day and then stops (2.4.1) and cools by kind (2.4.2). So about 80,000 holdings (1.6 MB packed) by week 7: about 68,000 with the 119 named (about 570 each, 11.4 kB) and about 12,000 with about 500 kept people (about 24 each). These are budgets checked by measurement, never caps that delete: memory is permanent, and a person over budget is a finding. Writing a deed is one append; holdings are written only when sight, sound, talk or reading already runs.
- Measure (item 10, 1 Dec 2026): a held fact of kind suspicion (BLUEPRINT-02 2.3.1's measure line, mend M2): the one who brought a man to the place of a harm, held at "thinks so", never a find. Law 1.

### B.6 Levels of detail for growth (R07)

The research gives three levels the rules do not see, promotion by contact, nothing deleted that someone holds (F6.01 to F6.08). Filled here: R07's witness budget, CK2's protection rule (S5; LEDGER keeps the protection but replaces removal with the soft edge, since memory is permanent), cast.json's residents, and a stated budget per person.

| Level | Who | Keeps | Ticked | Saved |
|---|---|---|---|---|
| 1 the cast | everyone named in people data (119 today), and any level 2 person promoted on taking a seat or being named by a beat (BLUEPRINT-02 2.3.1), counted in the budget | routine, temper, ties (24), holdings, reading cache, things by role kit (B.1) | every town tick, seen or not (2.1.3) | as changes from build |
| 2 the kept | crowd extras who caught a slot (RT2-10); anyone a deed or a question later reaches; the 200 to 300 residents made by cast.json's seeded pass (kept from build, holding nothing until they catch something) | fixed face, coat and marks, home, routine from the clock windows, temper drawn once from the seed, ties to home and work (4), holdings of what he holds, on-person kit | every town tick at the place-per-hour resolution; after seven game days with no open matter he lives at the soft edge (ruled) and still answers the police | yes |
| 3 the crowd | the unnamed by clock windows (2.1.2) | nothing; made from a seed per place and hour; kit computed if searched | only within Frank's sight | never |

Promotion is by contact only, never by the camera: a crowd member who catches any slot, or is touched by any act on him or what he carries (a lift, a plant, a sale, a hold-up), felt or not (BLUEPRINT-02 2.7.7's chaos rerun line), becomes level 2 on the spot, with a face and home from his seed so a replay agrees. Nobody who holds anything, or is held by anyone, is ever removed (S5's protection rule, made total by canon's permanent memory).

The witness budget (R07). Past six watchers of one deed (a balance figure), crowd cover thins what each catches (2.2.3's crowd rule) and the rest fold into a crowd version: up to three of them, chosen in a fixed order (best slots caught, then nearest, then person id), are promoted to level 2 and hold the crowd version, each a face Frank or the police can meet again; the deed records how many folded (crowd_seen). The street's reaction (2.5.3), the street on edge (2.5.4) and G27's "many holders make silencing any one worth less" read crowd_seen.

Growth without rework. Every record carries its district; counts are district rows; a new district brings its own level 1 people, crowd windows, places and lamps and mints its things by the same seeded pass; a level 1 person whose routine crosses districts is ticked where his routine puts him that hour and keeps one set of holdings. Cost grows with kept people and deeds, never with area.

The stated budget per person (the scale test in TESTS.md holds the game to it; measured on the C# Core, .NET 8, then on the PC build at the first packaged build, and written into 8.1.1's budget table):

| Item | Memory each | Town-tick time each | Today (Hook) |
|---|---|---|---|
| Level 1 person | mean at most 20 kB packed, none over 64 kB (routine 0.1, cache 0.03, ties 2.2, things 1, holdings about 11.4 by week 7, budget 16) | at most 5 µs a tick on average | 119, about 2.4 MB |
| Level 2 person | mean at most 1.6 kB packed (face, home, routine 0.1, ties 0.36, things 0.25, holdings 0.8) | at most 1 µs a tick | about 500 by week 7 (residents plus the kept), about 0.8 MB |
| Level 3 person | nothing saved | animation only, inside the 3 ms animation budget | 4 to 10 in a busy frame |
| Deed | about 70 bytes, plus 20 per holder counted with that holder | one append | about 10,000 by week 7: 0.7 MB, plus 1.6 MB of holdings |
| Thing | about 40 bytes | none unless touched | about 2,800, about 0.12 MB |
| Light | 1 byte per square metre per lamp tile | a table read | about 0.25 MB |

The town tick runs every 12 real seconds; at 119 plus 500 people that is well under a millisecond, far inside KCD's measured 2 ms for 300 simple NPCs per frame (F6.02). All figures are first values, unverified until measured.

### B.7 Determinism (law 5, R18), which every item above relies on

- Two seeds. The build seed is fixed in the content and makes the town: role kits, residents, crowd faces by place and hour; the same town every run. The run's seed is held in the save; a new game draws a new one (G30's fresh week); a reload never rerolls.
- Every draw is a pure function of the seed and a key: system id, person or thing id, deed id or input id, and game minute. No draw depends on frame time, thread order or the order a container is walked.
- Same-step events resolve in one fixed order: by system, in a stated list (routines, sight and sound, talk, police, exchange, story), then by person id, then by deed id. The same list in the browser build, the C# Core and Unreal.
- The town code itself stays chance-free (2.1.1). In play, draws from the run's seed exist only at the violent end (combat's zones, decision of 25 Nov) and in G30's per-run variation, which is set at a new game and never inside a rule's outcome; everything else that varies comes from the build seed.
- A live line may be worded afresh on replay but carries the same act (R01). The divergence log names the first change-log entry where two runs part.
- The goldens: today's 102,960 rows (267 rules) and the port's 102,949 checked rows stay the reference. See C.4 for what changes.

### B.8 The ledger of obligations (law 4, G04)

Added by the depth audit, 30 Nov (2b.18, gap D4-88): law 4 names one ledger of obligations and B.5 maps paid silences onto it, but B.1 to B.7 gave it no record. Built from law 4, G04, R14, R17, B.1's party and B.5's deeds; no outside source is claimed. Rules: G04, R14, R17 (law 5, cited), R05, R12, R19, R23. Stage 1 (the record and the kinds stage 1 uses: debt, lease, protection, promise, bribe, kept silence); the other kinds arrive with the passes that write them.

Record: one row per obligation (life: the run; ended rows stay, since what was owed and met is a fact people hold).

| Field | Type | Writer | Notes |
|---|---|---|---|
| obligation_id | string | the exchange rules (R14) at the making act, or build | never reused |
| kind | debt, loan, lease, share, nominee holding, policy, protection, promise, kept silence, appointment, alliance term, settlement term (terms Garbutt names between two sides, BLUEPRINT-02 2.10.4), bribe | the making act | a wage or retainer is a debt with a weekly due; rent is a lease, of premises or of a thing (a car let by the week, RT2-06); a favour owed is a promise whose term is a deed (1.7.2); the kinds table gives each kind's making acts and its default on_fall |
| parties | two or more: a party (B.1: person, business, public body or estate; never none) and its side (owes, is owed, both) | exchange rules only | a firm or institution is one named party acting through its head or a named officer (the bank's manager, the Widow for her firm) |
| terms | per party: money (pence, once or at each due, and how paid: notes or through the book), goods (kind and count, or thing ids), a deed (an act kind with its place and target: be at the rank at 18:00, stand at the dock gate, look away from a named matter), a silence (a deed or subject, and from whom) | exchange rules | |
| due | a minute; a weekday and hour, repeating; or none | exchange rules | read by R17's due-time rule |
| security | what is lost on breach: a thing or holding (thing id, a share, a lease), a stated step (notice to quit, the truce rung), or none (only word and regard) | exchange rules | the bank takes parts, never the firm (RULINGS 25 to 28 Nov) |
| on_fall | per party: waits, passes to a named heir on the same terms, or closes (R14) | the kinds table's default unless the terms say otherwise | |
| record | the thing id of its written record (a debt book page, a lease, a share certificate, a loan letter) or none (spoken) | exchange rules; the thing's destruction is B.1's | written passes with its record, spoken only to those who heard (R14); a county court hears only a debt with a record (the game's simplification, 2.8.2, not a statement of 1990 law) |
| made_by | the deed id of the stated act (B.5: promise, payment, gift, ask and the RT-14 talk acts), or build with a src | exchange rules | |
| state | open, met, missed, ended (by a party's condition, R12, or by the terms) | exchange rules only | |
| late | dues missed in a row, and the minute of the last | exchange rules | the kind's ladder reads it (RT-16 for a lease) |
| history | deed ids: each due met, each due missed, each change of party | deed writer | never free text |

Who holds it as fact (law 1) is read, never stored: the parties hold the making deed by being there or by its record; anyone else holds it through holdings of made_by or of a history deed (B.5, table 2), at the strength he came by it. A rumoured debt is a told holding like any other. A party is bound by a change (a debt sold, an heir) once he holds it (R14; a game rule chosen for play: s.136 below asks express written notice, and holding by any route stands for it). A payment to the party the payer holds to be owed, made before he holds the change, discharges that due; whoever took it then owes the sum to the new party as a debt row made by that act, which the new party learns only by the knowing rules (system pass, item 4, chaos rerun, money: C1 scheme 14; the shape of the Law of Property Act 1925 s.136(1) as enacted, where a debt passes on express written notice to the debtor, https://legislation.gov.uk/ukpga/Geo5/15-16/20/section/136/enacted?view=plain, read 30 Nov 2026; Rules: G04, R14; stage 1).

Rules.
- Made only by a stated act. A threat alone makes no row: "pay by Friday or else" is a deed the hearer holds; only his yielding by 2.17's fold rule makes the protection row (he owes pence each Friday; Frank owes a deed, answering trouble at the shop). A kept silence is a row only when keeping was asked and agreed for something given or promised; a telling "in confidence" with nothing given stays a term on the holding (B.5), not a row.
- Changed only by a stated act or a party's condition (R14): payment, goods handed over, the deed done, release by the side owed, sale or inheritance of the right, a court, or a party's condition (R12) applying on_fall. What no living party holds, with no record left, ends.
- Due and missed (R17, law 5). At a due with the terms unmet the exchange rules set missed and add to late; the due-time rule writes a missed deed, held by whoever expected the act when his routine reaches the moment (the agent at the counter, the man at the post). What follows reads the creditor's temper and the kind's ladder (RT-16 for a lease, 2.8.2 for a debt, G04 for a bribe), never a timer of its own. A repeating row whose arrears are paid returns to open with late 0; a one-off row goes to met. A breach with no due (a promise broken, a silence told) is missed when the breaking deed happens; the side owed learns it only by the knowing rules.
- Books hold, they do not decide (R05, T7): Mickey's debt book is a record whose holdings name the debt rows. Burnt, its rows stand with record none, the debtors still hold their debts, a debtor may deny by his temper (2.8.2), and the court route closes.
- Money terms move cash things or book entries (B.1, R10). A paper deal paid in notes is still a book entry against the wash limit, and the seller holds "paid in notes" (2b.3 writes this).
- Terms and paid holds (system pass, item 4, chaos rerun, money). A thing bought on terms (a car from the lot, EC-03) stays the seller's (B.1's owner field) until the last payment, the buyer holding it; sold by him meanwhile, B.1's sale by a non-owner applies (the buyer holds it, the seller keeps his claim), save that a private buyer in good faith without notice takes a car clear and the seller's claim is then on the man who sold it (Hire-Purchase Act 1964 s.27(2), (6), Part III as substituted by the Consumer Credit Act 1974, https://www.legislation.gov.uk/ukpga/1964/53/section/27, read 30 Nov 2026 in its revised text; the text in force in 1990 unconfirmed). Sold, scrapped or destroyed by the buyer's own act before the last payment, the unpaid sum falls due at once as a written debt (the agreement is its record; the county court open, BLUEPRINT-02 2.8.2) and the lot learns (2.7.13's terms row); lost by another's deed, the row runs on until the cover pays (2.17.4). A hold bought from a rival head (RT2-07: paying holds him at his rung two game weeks) is a protection row: Frank owes the sum, the head owes a deed (no climb by his own moves while it runs), due two game weeks on; renewing it is a new making act priced by the head's greed (2.7.13's holds row); a deed by Frank against the head is a breach that ends it; the fail-safe (RT-04) is outside its terms, so a climb by the fail-safe ends the row met for the days held, the head saying so as his cause. Rules: G04, R14, R17, R19. Stage 2 (EC-03; S20 the visit).
- A kept silence is weighed, never a flag (F19): each time the keeper is asked, the disclosure rule (BLUEPRINT-02 2.4.1, F28) weighs the row's terms against his ties and temper; the row makes keeping likelier and never forbids telling.
- No number on screen: Open names what is owed in words, as the Ledger already does; nothing shows a party's willingness, temper or a count of late dues.

Writers: the exchange rules only, for every field but history (the deed writer). They act on stated acts from talk (RT-14's promise, agree, ask, pay), the hands (money or goods handed over), the squeeze fold rule (2.17), the bribe rules (2.5.2, 2.6.8), R17's due-time rule (which writes only the missed deed) and R12's condition rule (which writes only the person's condition), and on build's starting rows.

Readers: the Ledger's Open page (6.2.3: the rows Frank is a party to or holds, each with a person and a landmark); the people pass (the fold rule; a met obligation a small warm cause and one missed against a man a cold cause, G07; "a bought man asks again by greed", G04); the economy (each money term met is a flow, D1.9's total; the wash limit); the police (a bribe row is what a bought officer weighs: a bought Ellis whose week is missed is ended for good, never bought twice, read from history; 2.6.8, CS-27); the story (law 7: a beat's condition may query rows, as Ron's road reads whether Frank paid); the gossip passing test (B.5's Suppressed and Leashed); routines (an appointment row adds a stop, 2b.12).

Starting rows (build, obligations.json): Mickey's debt book's five debts (156 pounds, rooms.json; jobs debt_darren and its four fellows) and the rent (a lease: Mickey's firm owes £18 each Friday to its landlord through Agar & Co's agent (RT-16), timetables.json), plus whatever arrangements the story lane and the people pass give Mickey's estate, passing by R14. The jobs and timetables then name the obligation id instead of repeating amounts and ladders (one home per fact; the data pass).

What later passes write onto it:
- 2b.3: loan rows (the bank or a lender and Frank or the firm; the sum and weekly repayment in pence; due weekly; security a named part, a car, a licence or a front, each with its way back, R19, never the firm; record the loan letter); nominee holding rows (the nominee owner of record by B.1's owner field, Frank who paid; terms: the nominee acts on Frank's word for a fee; security none, so the nominee's own temper is the risk); share and lease rows (BF21: whoever holds premises may let them, with consent where the lease asks); purchases paid in notes carry "paid in notes" in the terms.
- 2b.6: kept silence rows only, for silences asked and agreed for something given or promised; "kept for" without an exchange stays the telling's term on the holding (B.5).
- 2b.12: appointment rows (both parties, terms each "be at this landmark", due the end of the agreed window (at least 2 game hours, 6.2.3 and 7.11), where a miss is noticed); the other person's routine reads open rows for a stop, and the one who came holds the missed deed.
- 2b.17: alliance term rows between two heads standing for their firms (terms: keep off each other's ground, a share of a take, act together against a named third, pass word; due none or weekly; security what each holds against the other (money down, a paper, a hook) and the truce rung on B.2's faction ladder, which falls on a breach the other head holds).

- Item 4, property (30 Nov): lease rows for every let in the town (landlord and tenant; rent in pence, due weekly unless stated; security the notice step and the court road, BLUEPRINT-02 2.8.2; record the lease or rent book; the tenancy's kind and start date as data on the holding), including leases Frank takes, hands over or grants (2.17.2, 2.17.5); share rows (owner and holder; terms the cut on its day; record a written share, or none for a handshake); policy rows, a new kind (the insurer acting through its adjuster, and the policyholder; terms the premium, the sum insured and the conditions; due the premium's day; security the cover itself, lapsing on an unpaid premium; record the policy, the claim file kept at the insurer's office; on_fall passes with the building), 2.17.4.

Cost. A row about 64 bytes plus 4 a history deed. Today's starting rows about 6; by week 7 about 500 in all (a protection round, appointments that end within a day, bribes, kept silences, loans), about 40 kB in the save as changes. Time: rows with a due sit in one queue ordered by next due minute; a tick pops only the dues reached; nothing scans the table. First values, unverified until measured.

Growth. A row's places are its parties' and its terms' places, each with its district; the record is town-wide, so a debt owed across districts needs no change.

## C. Hand-over lines for the passes that follow

C.1 The reaction chain (seen, told, reported, interviewed). It takes the holdings table as the only memory, the sight and sound map as the only writer of "saw" and "heard", the telling's terms and keep term (check 2's held facts rule 2) as the only gate on "told", and the case table as the only police state. It must design the walk to tell (2.5.1) as a holding that ends in a report row, the interview (2.6.11, N11) as G03 weighing a claimed deed against the officer's holdings with origins counted once (R03), and LH-03's door to door as the case's to-ask list (superseded: under law 1 the to-ask list is read from the case's records only, never from first_hand or crowd_seen, BLUEPRINT-02 2.6.10's system pass line and RT2-10). It inherits one-sim finding 6 (the hour's order) and must state its step in R18's fixed list.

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
| 2.12.4, 7.7 | Greetings read the five words (N12's gap 2: 2.12.4's five greeting kinds are mapped to G26's words by the people pass); names stay on the name ladder, gated by knowing him, never by liking |
| 2.14 | Regard lives on the tie row to Frank; formulas unchanged |
| 3.6.6, 3.6.8, RT-14 | The act menu and claim builder read Frank's holdings and offer every RT-14 act by pad (A.2) |
| 4.1.1, 4.4, 5.4.2 | Quay Street's columns set to his two at about 34 m in map.json; the other roads' spacing and the dock road's column height and lamp checked against B.4's table; the night look checked against the lux field's pool-to-gap ratio (3.0 to 5.2 stops) |
| 6.2, Ledger L1 to L7 | Every Ledger line is one of Frank's holdings rendered in his words; the Ledger is a thing and a record (T7, R05) |
| 6.2.3, 2.8.2, RT-16, 2.17, 2.5.2, 2.6.8, G04 | Debts, rent, protection, bribes and paid silences are rows of the obligations record (B.8); Open lists the rows Frank is party to or holds; RT-16's ladder and 2.8.2's partial payment read state and late |
| 8.1.1 | The budget table of B.6 replaces the per-person estimates; measured at the first PC build |
| 8.11.3, 9.13, chapter 10 | Saves as deltas with the content version and districts present (R23); the record and replay of R22; the divergence log of R18 |
| TECH-PLAN and data/schemas.json | New files: obligations.json (B.8's starting rows), things.json (kinds, things, containers, cash), role-kits.json, trace-kinds.json, label-table.json, noise-sources (as thing kinds), dogs (as a people kind), price boards per business; map.json gains district_default (the_hook) and a districts list of canon's seven (no districts.json: one home per fact, depth audit 2b.1); map.json lamp columns gain state and owner, and a district only where off the default; ties.json gains kind, sub, direction, compat; people records gain condition (R12) and band; map.json lamps corrected |
| BLUEPRINT-11 | Gaps closed for G08, G12, G13, G26 data shapes; gaps left open: the watcher numbers' measuring in KCD2 and RDR2, the 1990 lamp per road, the measured costs |

## E. What is unverified

Every balance figure above; the lux table's middle anchors (the 15-lux anchor rests on an abstract); the 1990 spacing, column height and lamp type of the dock-side roads and the staggered reading of 30 m; the 1989 table's ambiguous row and BS 5489's dates; memory per record as C# objects (only MemoryStore's 112 bytes plus text is measured); and what the research already marks unverified.

## Changed after review, 30 Nov

- One law per rule: G15 moved to law 1, G32 to law 3, R22 to law 5; RANKING.md's law column changed for G05 (to 1), G23 and G27 (to 3) and G29 (to 8); C13 shown under law 8. Both files now agree rule for rule.
- Two seeds named (law 2, law 5, B.7): the fixed build seed makes the town and its kit; the run's seed in the save gives every draw in play; play chance only at the violent end and in G30's new-game variation.
- Sound through walls keeps the Core's 22 dB (about 0.15 of reach); WI-P09's quarter is superseded; AudibleRadius and Heard goldens hold; distance is now measured along the path.
- Sight bands scale by the Core's light factor (a stranger's face under a lamp at most about 6.3 m, a mark 14.2 m, recognition 19.7 m for a familiar watcher); TESTS R4.1, R4.3, R4.7 and R1.3 changed to match.
- Cash on the thing record (amount in pence, form; notes never traced, X-8), with split, join, mix, a dropped roll, the purse and the count against the book (R10 in stage 1).
- Memory figures reconciled: about 8 holders a deed, 80,000 holdings by week 7, 20 bytes a holding packed; level 1 mean at most 20 kB (none over 64 kB), level 2 at most 1.6 kB; budgets checked by measurement, never caps that delete; company deeds rate-limited.
- Re-answer gaps closed: noise sources on things (masking, alarms, fireworks under R16); gift or sale by a non-owner moves possession only; light inside a car; fingerprints and wiping as traces (no DNA on the street); dogs as watchers that bark and never testify; label rows for bribe, forgery and frame. Settled, not open: no fog (his pick of 25 Nov, three weathers); a body in the dock comes up in days to weeks, a weighted one when the rope gives or divers search where an inquiry points (2.5.5).
- Should-fixes taken: containers carry a where; price boards per business; lamp columns gain district, state and owner; tie caps lose nothing (rebuilt from holdings, heavy causes never dropped); forming and fading off in golden runs; 294 directed rows today; names gated by knowing, not liking; the priest's silence is his own terms; Quay Street cited to 4.1.1, Back Parade and the ginnel's third column added; gossip states (Sensitive, Suppressed, Leashed, Discredit) mapped; "son or daughter" and "shop assistant" for the content gate. The ruling citation stays on RULINGS' line headed D27, D30 (the reviewer's reading; checked).
- Not done: RANKING's stage 2 and stage 3 columns (outside this amendment's scope: only the law column had to agree).


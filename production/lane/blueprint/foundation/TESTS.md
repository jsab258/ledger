# LEDGER foundation: the stage 1 checks

Companion to FOUNDATION.md in this folder, 30 November 2026. Each data item gets three kinds of check: data tests (shape and invariants, run by tools/validate_data.py and the Core's CoreTests on every commit), rule tests (cases with inputs and expected results, as golden rows the C# Core writes and the port must match), and played tests (judged only by what a player sees or hears, in the form of production/lane/ONE-SHOT-PROMPT.md, "How every story is played and judged": played from a save the game made, real key or pad input, every run twice with the same result, leaving a named save). Played tests are linked to the stories they extend (S01 to S09 in ONE-SHOT-PROMPT.md, N01 to N06 in production/lane/build-plan/NEW-STORIES.md). A game hour is 120 real seconds. Figures marked "balance" are first values read from tune.json, as the prompt's rule 7 says.

Ids: D for data tests, R for rule tests, P for played tests; the number after the item letter.

## 1. Objects with owners and facts (G13)

Data tests
- D1.1 Every thing has exactly one `where`; no two things share an id; no id is reused after destruction.
- D1.2 Every `where` resolves: a carried slot names a person and a slot that exists; a container exists; a spot lies inside its district and on a node; a destroyed thing names its deed.
- D1.3 No container holds more than its `holds` by size class (T1); Frank carries at most two coat things and one hand thing; the boot at most the envelope, a spare coat or a box (1.6.9 as ruled).
- D1.4 Every role in cast.json has a role kit; every level 1 person's minted things match his kit by kind and count; the seeded pass gives byte-identical things.json from the same seed.
- D1.5 Only tracked kinds are minted; every kind has a size class and value band.
- D1.6 A kept thing's history lists only deed ids that exist and touched it, in order; a plain thing has no history.
- D1.7 No field "stolen" or "hot" exists on any record.
- D1.8 Every trace names a deed and a life rule from trace-kinds.json.
- D1.9 Every cash thing has an amount in whole pence above 0 and a form; noted serials appear only on cash a police or bank act noted; the sum of all cash things plus cash records equals the flows ledger's total.
- D1.10 Every container has a where in the same chain as a thing; no container is inside itself, directly or through others.

Rule tests
- R1.1 Owner fallback. A cup with no owner in Grace's caff: owner read as the caff's owner. Expected: Grace's business.
- R1.2 Stolen by derivation. Ron's coat (one mark) moved to Frank by a take deed with no exchange: stolen true; moved by a gift deed from Ron: stolen false.
- R1.3 Recognition (the research's test 1). Noon, Quay Street. Ron's sister (kin, 0.7) passes Frank wearing the coat at 15 m: holds "Frank had Ron's coat". A stranger at 5 m: holds nothing about the coat. Night, under a lamp at light 0.7, the sister at 15 m (mark band 18 x the Core's light factor 0.786 = 14.2 m): holds nothing; at 13 m she holds it.
- R1.4 A plain carton (no marks) taken unseen and sold at the caff: no holding ever ties it to the shop; the shop's count shows a loss when its owner's routine counts stock.
- R1.5 Owner notices a loss only on visit. Mickey's cash box taken at 14:00; Sheila's routine opens the drawer at 17:00. Expected: no holding before 17:00; at 17:00 Sheila holds "found: the box is missing", report kind "saw a thing missing", nobody named.
- R1.6 Hot. A watch with two marks owned by a docker, offered to Rita's back room in the Hook: hot (the owner's workmates pass the parade). The same watch with its marks filed off (T8): not hot to anyone but the man who filed it.
- R1.7 Cash (R10). £20 from a till carried together: owner the shop. Spent at the grocer: carries nothing.
- R1.8 Trace life. A shoe mark on open ground at 22:00, rain at 01:00: gone at 01:00. A dropped glove: present a week later.
- R1.9 Chain. A knife taken from Frank at an arrest into the station store and later handed back: history shows three deeds; owner unchanged throughout.
- R1.11 Cash. Darren's purse holds £14 against a £22 debt: fronted up, £14 moves, a new cash thing with Mickey's as owner, and £8 stays on the book. Frank lifts £5 of the till's £40: two cash things, £35 and £5, both the grocer's. The £5 put in Frank's own coat with his £10: one £15, Frank's, carrying nothing of the grocer's. A police-noted £10 note mixed the same way keeps its serial. The grocer's evening count against his till roll writes "short by £5".
- R1.12 Gift by a non-owner. Wayne sells Ron's radio to the caff: where and holder change, owner stays Ron; Grace holds "bought it from Wayne".
- R1.13 Prints. Frank forces the office drawer bare-handed: a print trace on the drawer front. Wiped (5 s, seen by anyone in sight): gone. Not wiped: a scene search lifts it; it names nobody until the police hold Frank's prints from an arrest, then it names him.
- R1.14 Role kit, exactly. Lee's minted things on a Tuesday evening equal his role kit (docker, poor band) by kind and count; a crowd docker searched and promoted gets the docker kit from his seed, the same on every run.
- R1.10 The dead owner (research test 3). Mick's watch owned by his estate passes to his widow by the kin rule; save and load at a random minute: id, owner and where unchanged.

Played tests
- P1.1 What a downed man carries. Extends N04.
  Start: "S08 after", Lee down by the docks.
  Does: Kneels at Lee (E) and searches; takes each thing in turn; opens the Ledger's People page; on a second branch searches a stranger from the crowd knocked down in the same fight.
  Must happen: each find shows with its owner ("Lee Drewery's door key") and nothing shown is out of place for a docker on a Tuesday evening (the exact match is R1.14); the stranger's finds likewise, and the stranger is seen next day at a home and a routine place (promoted, B.6).
  Leaves: "P1.1 searched". Proves: B.1 role kits, R11, G13.
- P1.2 Ron's coat on Quay Street. Extends S06.
  Start: "S05 home", Tuesday morning.
  Does: Takes Ron's coat from the office hook unseen, wears it along Quay Street at noon past Ron's sister; on a second branch at 21:00 under the lamps.
  Must happen: at noon Ron's sister looks a beat too long and within a game day someone says to Frank's face that he had Ron's coat on; at night nobody says it; the Ledger shows only what Frank could know (no line saying who saw).
  Leaves: "P1.2 coat". Proves: B.1 recognition, 2.2.3, 2.4.3.

## 2. Ties typed as data (G08)

Data tests
- D2.1 Every tie row has from, to, kind from the list, strength 0 to 1, met; kin rows carry a sub-kind; crew rows name a head.
- D2.2 At build both directions of each of today's 147 pairs carry today's strength (gossip goldens hold).
- D2.3 No level 1 person has more than 24 non-kin rows; no level 2 person more than 4; no crowd person any.
- D2.4 Every cause names an existing deed in which the "to" person acted, held by the "from" person.
- D2.5 regard appears only on rows to Frank; ladder only on faction rows; no stored "feeling" field.

Rule tests
- R2.1 Forming. Two strangers idle at the caff 10:00 to 11:00 on six days in two weeks: a regular row at 0.2 each way; the same hours at the dock shift: a workmate row at most 0.4 (balance).
- R2.2 Fading. A friend row at 0.7 built 0.5, no meeting for three whole game weeks: a loss of 0.05 at the end of each, 0.55. A kin row: unchanged. A heavy cause: never cools.
- R2.3 Killer of kin. Lee Drewery killed by Ian: every kin and household row to Lee gains a heavy cause against Ian that never cools; no person without such a row gains one (decision 37).
- R2.4 Wake (research test 1). Lee's month's mind: mourners are exactly the rows of kin, friend, workmate, crew or neighbour 0.5 or more to Lee or his family whose routine allows the hour.
- R2.5 Shared grievance (research test 2). Frank cheats Darren and beats Ian; both regulars at the caff at 10:00; after talk passes each holds the other's deed and each row gains a middling "shared grievance" cause.
- R2.6 The leak (research test 3). Frank tells one of Garbutt's men a true thing about Agar's load: the faction row moves a step only once Garbutt himself holds it.
- R2.7 One-sided. Ron's row to Frank 0.8, Frank's row to Ron 0.3: Ron's gossip to Frank passes at 0.8; Frank's telling to Ron is weighed at 0.3.
- R2.8 Regard. 2.5.2's report formula gives the same result reading regard from the tie row as from today's state, over every golden case.

Played test
- P2.1 Two men Frank wronged. Extends S09 and N03.
  Start: "N03 force" (Lee beaten); Frank has also fronted Darren up in S03's first branch.
  Does: Plays Wednesday and Thursday as a player would; on Thursday at 10:00 walks into the caff where Lee and Darren sit.
  Must happen: Lee and Darren are seen together at the caff table, look up together when Frank enters, and one of them says something to his face about what he did to the other; on the branch where Frank struck Darren's debt out instead (S03's third branch) they do not.
  Leaves: "P2.1 caff". Proves: B.2 shared grievance, 2.4.3.

## 3. Reputation per person (G26)

Data tests
- D3.1 Every deed carries five labels, whole numbers from minus 2 to plus 2, equal to the label table's result for its fields (recomputed and compared).
- D3.2 Every reading cache rebuilt from holdings equals the stored cache; a person with no holdings about Frank reads 0 on all five words.
- D3.3 No reading value, label or mark is reachable from any screen, subtitle, Ledger page or sound in the release build (a text search of every player-facing string and UI binding).

Rule tests
- R3.1 Docks and street (research test 1). One seeded week: Frank beats a docker in front of three dockers; pays a widow's coal on his street. The three: feared 0.5 or more, generous under 0.5. The widow's neighbours: generous and trusted 0.5 or more. A docker who lives on the street: both.
- R3.2 Told against seen. A cruel label 2 held first hand: weight 1.0; held three hops out: 0.8³ = 0.51 (with the holder's feeling to the victim at 0, multiplier 1).
- R3.3 Heaviest plus a third. Marks on feared of 1.0, 0.5 and 0.4: value 1.0 held at 1. Marks of 0.4, 0.3, 0.3: 0.6.
- R3.4 Fading (research test 2). A shop assistant with one told mark hears nothing new for two game weeks: the mark halves; at 0.1 it goes. The beaten docker's first-hand mark never changes. Holds after save and load at random minutes.
- R3.5 A threat not kept (research test 3). "Pay by Friday or else", nothing on Friday: Darren's feared falls; it falls for those Darren tells and only for them.
- R3.6 Amends. Frank sends Lee £10 and an apology in front of the same dockers: Lee's cruel mark is answered (halved); two quiet weeks later forgiven (a quarter); Lee's holding of the beating is still there.
- R3.7 The victim weighed by the holder. The same beating held first hand by Lee's friend (feeling 0.5) and by a man who despises Lee (feeling minus 0.5): cruel weights 1.5 and 0.5.
- R3.8 Floor. A person reading Frank cruel 1.0 and trusted 0: money for a small act by the fold rule, a go-between and the ghost route each remain open.

Played test
- P3.1 Two readings of one deed. Extends N12 and N06.
  Start: "S08 after" (Lee beaten on the quay before three watchers).
  Does: Plays to Wednesday noon; walks the fish dock, then Quay Street, greeting the same three kinds of person on each (a docker, a shopkeeper, a regular).
  Must happen: on the fish dock at least two people cross over or will not meet his eye and one says something wary; on Quay Street, where nobody saw it and only told versions arrived, greetings are at most cool and talk of it is in guesses; Frank's reading at the back of the Ledger says it by place in his words; no number, bar or icon appears anywhere.
  Leaves: "P3.1 readings". Proves: B.3, G26, his ruling of no reputation numbers.

## 4. One sight and sound map (G12)

Data tests
- D4.1 Every opening joins two existing nodes and has a sight and a sound factor for each of its states; every door in map.json is an opening (no second door list).
- D4.2 Every lamp column has a district, height, lamp kind and state; every lamp tile sums to the point formula within 1% at five sample cells.
- D4.3 The lux field rebuilt from map.json's columns is byte-identical to the stored one; removing one lamp changes only cells within its tile.
- D4.4 Light values from the lux table: 400 lux gives 1.0, 15 gives 0.7, 1 gives 0.25, 0.1 gives 0.12, values between are monotonic.
- D4.5 Report, not fail, while open: each road's column spacing against BS 5489-3:1977 B5/6 (34 m, 30.6 to 37.4 m), and Quay Street's count against his ruling (two). Becomes a failing check when the map is corrected.

Rule tests
- R4.1 Two lamps (research test 1). Two 35 W SOX columns 34 m apart at 5 m: under the lamp, midway and average fall inside class 3/3 to 3/2; pool to gap within 3.0 to 5.2 stops. A stranger at the lamp reads Frank's face at 6 m under it (light 0.7, face band 6.3 m) and not at 7 m; with Frank midway, 17 m off in light 0.25, he gets nothing (shape band 14.6 m); a watcher who knows Frank recognises him under the lamp at 19 m, not at 20 m.
- R4.2 Through a wall (research test 2). A drawer forced in a back room, door shut, neighbour through a party wall at 3 am (ambient 15 dB): heard only if the path distance through the graph is within AudibleRadius(loudness less 22 dB, 15), the Core's own function and golden rows; never by straight line through a second wall (another 22 dB); opening the yard door (8 dB) lets the yard's watcher hear it.
- R4.3 Glimpses (research test 3). A constable who knows Frank glances three times for 0.3 s, three seconds apart, at 15 m under a lamp: no recognition (the timer falls between); one look of 1.2 s: he names Frank. A stranger the same way at 6 m: no face, then the face.
- R4.4 The narrowing view. A man standing still 1 m to the side of a watcher's shoulder at 30 m: not seen; walking there: seen by the rear or edge sense as movement only (a shape, never a face).
- R4.5 A broken lamp. Lamp qs_1 broken: the light value under it falls to the gap's; the face band there shrinks accordingly; mended after three game days (T4) it returns.
- R4.6 Rain. The same look in rain uses the sight factor 0.82; the same shout in rain is heard at the reduced reach (tune.json).
- R4.7 Deterministic errors. A coat seen at light 0.25 at 12 m (a shape, inside 14.6 m; no mark, outside 7.5 m) is held as "dark" every run; at light 1.0 at 12 m (inside the 18 m mark band) it is held by its colour.
- R4.9 Noise from things. A radio on in the next room (a source on) raises the floor there, so a drawer forced under it is not heard by the sleeper who would hear it with the radio off. A shop's alarm bell set off by a forced door is a sound event each tick until switched off or its run ends, and brings those in reach to look.
- R4.10 A car at night. Frank sits in a parked car under a lamp, dome light off: a passer at 5 m gets a shape at most; dome light on: his face at 5 m.
- R4.11 A dog. A stranger in a yard at 02:00 sets the yard's dog barking; the sleeper next door wakes by the bark's loudness and looks out; the dog holds nothing anyone can be told and is never in a case's reports.
- R4.8 No telepathy. A constable who sees Frank tells nobody until talk, a whistle, the phone box or the radio carries it; a second constable 50 m away holds nothing until then.

Played test
- P4.1 The lamp and the gap. Extends S05.
  Start: "S04 yes", Monday night.
  Does: Walks the envelope along the lit quay under the lamps past the constable; on a second branch keeps to the gaps between lamps at walking pace; on a third, in the yard, forces the shed door with the yard gate shut, then with it open.
  Must happen: under a lamp the constable turns and calls out within a few seconds; in the gaps he turns his head (at least 0.8 s of warning) but never names Frank, and later talk of it says "a man", never Frank; with the gate shut the next yard's window stays dark, with it open a light comes on and a head appears.
  Leaves: "P4.1 night". Proves: B.4 light field, path sound, 2.2.3, WI-P09.

## 5. The one record of deeds

Data tests
- D5.1 The deed table is append-only: no deed changes after writing except first_hand during its own tick (checked by hashing earlier deeds each save).
- D5.2 Every holding points at an existing deed; every deed has at least one holding (Frank counts) or is not written.
- D5.3 Every case's deed exists; every report names a person who holds that deed; accused may differ from actor.
- D5.4 Claimed deeds (happened false) move no thing, owner, tie strength or case stage: no change-log entry cites a claimed deed as cause for those fields.
- D5.5 Every record (book, pocketbook, statement, the paper, the Ledger) is a thing and has holdings rows written only by its named writer at stated acts.
- D5.6 The change log's entries reference only rules in the rule list and causes that exist (a deed or an input id).

Rule tests
- R5.1 The wrong man (research test 1). Frank robs a till in a donkey jacket at dusk; Mrs Agar sees a donkey jacket at 15 m and has seen Darren in one: her holding names a donkey jacket; her report names Darren; the case accuses Darren; the deed's actor is Frank; Frank's Ledger shows only what Frank could know.
- R5.2 The missing thing (research test 2). Nobody sees Frank take the box: Sheila's holding "found: missing"; report kind "saw a thing missing", nobody named; gossip carries "Mickey's box went" with no actor.
- R5.3 The story reads the world (research test 3). "Ellis reads the line back" asks whether Ellis holds the yard deed in any form: answered from her holdings alone, the same watched or unwatched, the same after save and load at random minutes.
- R5.4 Independent seers (R03). Ada tells three people what she saw; each tells Ellis: Ellis counts one seer. Ada and Grace both saw it and both tell: two.
- R5.5 Words make nothing true. The wording model's reply for Darren names a fact Darren does not hold: no deed, no holding, nothing passes; Frank's Ledger shows "Darren's word" and strikes it once Frank finds nothing.
- R5.6 A chosen lie (R02). Darren, by his dials, lies to Ellis that Frank was at the caff: a claimed deed and Ellis's holding of it; when Ellis also holds Grace's sighting of Frank on the quay, the lie is caught and Darren's trusted with Ellis falls.
- R5.7 A record holds (R05). The constable's pocketbook entry of a man in a donkey jacket written at 21:10; the constable later told Frank's name: the pocketbook still says a donkey jacket; a solicitor reading both weighs both as claims.
- R5.8 Two deeds (one-sim finding 7). A seen window on Tuesday, an unseen deed that evening: the first deed's witness still reports.
- R5.9 Replay (R22). A recorded run of one game day replayed from its save, seed and inputs gives an identical change log.

Played test
- P5.1 The witness who names the wrong man. Extends S06 and S10.
  Start: "S07 evening".
  Does: Puts on a donkey jacket, takes the grocer's till at dusk while Mrs Agar is across the street; plays to the next noon; walks past Darren's corner and the office.
  Must happen: within a game day the constable is seen talking to Darren, and someone tells Frank to his face that Darren's in bother over the grocer's; nobody names Frank; Frank's Ledger has a line in pencil ("they say it's Darren") and no line Frank could not know.
  Leaves: "P5.1 wrong man". Proves: B.5, 2.2.2, decision 24, G03.

## 6. Levels of detail for growth (R07)

Data tests
- D6.1 Every person is level 1, 2 or 3; level 3 people are never saved.
- D6.2 No person who holds anything or is held by anyone is ever removed; a level 2 person after seven days with no open matter is at the soft edge, still present in the save.
- D6.3 Every placed record has a district (its own field, or map.json's district_default when it names none) that is a row of map.json's districts list; no district field is null; the list holds canon's seven, the_hook walked and six soft_edge; every district a soft edge offers is a row; no rule text contains a count the district's records hold.
- D6.4 Residents made by cast.json's seeded pass are byte-identical from the same seed.

Rule tests
- R6.1 Promotion (research test 2). A woman in the crowd sees Frank lift a wallet at 10 m: level 2 at once with a face and home from her seed; at her routine place the next day; askable by the constable on day 3; at the soft edge after seven quiet days and still found by the police.
- R6.2 Witness budget. Twelve watchers of one beating: six hold their own versions; of the rest, three (fixed order: best slots, nearest, id) are promoted and hold the crowd version; crowd_seen is 3 more than those promoted; the street on edge reads the total.
- R6.3 Watched or not (research test 1). One seeded week with Frank in the office all week and one with Frank walking the Hook (making no deeds): every level 1 and 2 person ends in the same place with the same holdings, ties and readings. Widened (item 10b, 1 Dec 2026; FOUNDATION B.6's follow-up line): the same seeded week with one deed far from Frank and with Frank beside it gives the same crowd_seen, the same promoted faces and the same holdings.
- R6.4 A second district (research test 3). A stub district of 40 level 1 people behind the test flag: the Hook's behaviour unchanged deed for deed; a person who works in one district and takes tea in the other keeps one set of holdings.

## 7. Determinism (law 5, R18)

- R7.0 Two seeds. Two new games with the same build seed give the same town (people, homes, kits, residents) byte for byte; two different run seeds differ only in G30's variation and violent-end draws.
- R7.1 Same save, same acts, same world. From each named save S01 to S09 and N01 to N06, replay the recorded inputs twice: the change logs are identical, entry for entry, and the save files are byte-identical.
- R7.2 Three engines. The same seeded week in the C# Core, the browser build (one-sim) and the Unreal port gives the same digest of the town (the one-sim's engines_agree check, widened to holdings, ties, readings and things).
- R7.3 A reload never rerolls. A fight's blow resolved after a save and again after loading that save lands in the same zone with the same result.
- R7.4 Order. Two events in one step on two systems resolve in the stated system order then person id, whatever order they were queued in (planted swaps, as one-sim's breaks.py does, must fail this test).
- R7.5 A new game draws afresh. Two new games differ in at least twenty street things by week six (G30's test); the same seed typed in gives the same week.
- R7.6 Divergence log. Two runs made to part on purpose (one key changed at minute 300): the log names the first entry where they differ.

Played test
- P7.1 Twice the same. Extends S09 (which already plays every story twice).
  Start: "S08 after".
  Does: Plays Wednesday by pad alone (N02's rule), saves at a random minute, quits, continues, plays on to Thursday 09:00; then repeats with the same inputs.
  Must happen: both runs show the same people in the same places at Thursday 09:00, the same acts and facts said to Frank's face (live wording may differ; with the talk cassette played, the same words), the same Ledger pages and the same money in words; after Continue he stands where he was at the same game minute with every Ledger line as before.
  Leaves: "P7.1 twice". Proves: law 5, R18, 2.3.1.

## 8. Scale: ten times the people

- R8.1 Ten times. Build a test town of ten copies of the Hook's people (1,190 level 1, 3,000 level 2), each copy in its own stub district, with the same seeded week of deeds per copy. Pass if, on the reference machine and the C# Core:
  - packed memory per level 1 person stays at a mean of 20 kB or under with none over 64 kB, and per level 2 person at a mean of 1.6 kB or under (FOUNDATION B.6); in-memory size is reported beside it, at most three times the packed figure;
  - mean town-tick time per level 1 person stays at or under 5 µs and per level 2 at or under 1 µs, and the per-person figure at ten times is within 25% of the figure at one time;
  - per deed, memory stays at or under 70 bytes plus 20 bytes a holder;
  - the frame's people update near Frank stays inside 3.5 ms, since a watcher's search is local (100 m cells);
  - each copy's outcome, deed for deed, equals the single Hook's (districts do not leak into each other except where routines cross).
- R8.2 Seven weeks. The Soak runs the Hook for seven game weeks of seeded deeds; deeds stay near 10,000 and holdings near 80,000 (each within 25%, company deeds included), both growing linearly with deeds made; nothing is pruned; and the save loads in under the restart bar (law 5: any restart at most 2 minutes, of which load is a part, measured).
- R8.3 The measured figures replace FOUNDATION B.6's estimates in 8.1.1's budget table at the first PC build; a measured figure over budget is a finding, not a silent change of the budget.

## 9. The ledger of obligations (G04)

Data tests
- D9.1 Every obligation has an id, a kind from the list, at least two parties none of which is "none", terms for at least one party, a state, and a made_by that names an existing deed or "build" with a src.
- D9.2 No field of an obligation changes without a change-log entry from the exchange rules citing a deed or a party's condition as cause (history alone from the deed writer).
- D9.3 Every row with a due has a party owed, or a named expecter, whose routine reaches the due; a row with no due has late 0.
- D9.4 A row's record, where present, is an existing thing that is a record (R05); a destroyed record leaves the row standing with record none.
- D9.5 Every money term met has its cash or book movement and its flow (D1.9's total holds).
- D9.6 No two rows share kind, parties and made_by; timetables.json and the jobs give amounts and ladders only by obligation id; no row has the firm as security.
- D9.7 No player-facing string shows a party's willingness, temper or a count of late dues (with D3.3's search).

Rule tests
- R9.1 A threat is not an obligation. Frank tells the grocer "pay by Friday or else": the grocer holds a threat deed; no row. The grocer yields by 2.17's fold rule: a protection row, the grocer owing pence each Friday, Frank owing a deed (answering trouble at the shop), made_by the yielding.
- R9.2 Due and missed (R17). Friday 11:00 to 12:00, the agent at the counter, the £18 not paid: at 12:00 the row is missed, late 1, and the agent holds a missed deed; on Monday he says the arrears (RT-16). Paid on Tuesday: open again, late 0. Unpaid three Fridays: RT-16's third step, the office kept.
- R9.3 Burning the book (BR04, T7). Frank burns Mickey's debt book: the five rows stand with record none; Darren still holds his £22; a debtor whose temper favours it denies the debt when asked (2.8.2); no county court route remains for any of the five.
- R9.4 A party's condition (R14, R12). Darren held in custody: his debt waits (the due is missed as in fact and the creditor's ladder waits once the creditor holds where he is, running again from his release: BLUEPRINT-02 2.14.2's follow-up (2), item 10b). Darren dead: it passes to his named heir on the same terms, binding once the heir holds it. No living party holds it and no record survives: it ends.
- R9.5 A sold right. Frank buys a debt owed to the caff for its sum: the parties change by the sale deed; the debtor still owes the caff until he holds the change, then owes Frank.
- R9.6 A kept silence (F19). Frank pays a witness £10 to keep quiet about deed X: a kept silence row. Asked by the police, she keeps quiet by the disclosure rule (BLUEPRINT-02 2.4.1); the same witness with a tie of 0.7 to the victim tells; the row is missed when she tells, and Frank learns of it only by the knowing rules.
- R9.7 An appointment (2b.12). Frank agrees with Lee: the caff, Thursday 10:00. Lee's routine gains the stop; Frank absent: the row is missed and Lee holds the missed deed; his regard falls by a small cause (balance).
- R9.8 A loan and its part (2b.3). A loan against the second car, repaid weekly: on the ladder's last missed step the car's owner field moves to the lender by the exchange rules, with its way back named (R19); a row naming the firm as security is refused.
- R9.9 Across saves and versions (R23). Every row is identical after save and load at random minutes and after a data version change: terms kept as agreed.
- R9.10 A keep with nothing given (2b.6). Frank asks Sheila, offering nothing, to keep the tin from Ron, and she agrees by temper: no row is written; she holds the tin kept for Frank as the telling's term (B.5), and when Ron asks her, 2.4.1's keep term and the disclosure rule weigh it. The same ask with £5 given writes a kept silence row.

Played test
- P9.1 The debts on the Open page. Extends S03.
  Start: "S03" after Sheila shows Mickey's debt book.
  Does: Opens the Ledger's Open page; settles Darren's page by any of the job's keys; on a second branch burns the book in the yard that night, then plays to the next evening.
  Must happen: Open names each debt with a person and a landmark and the rent's Friday, in words; after Darren's page is settled it is gone from Open and the others stay; after the burning Open still lists what Frank recalls, and within a game day a debtor says to his face that there is no book now; no number but money in words appears.
  Leaves: "P9.1 debts". Proves: B.8, R14, T7, 6.2.3.

## What these checks do not prove

The watcher numbers (35, 18, 8 m and the 0.35 and 1.2 s) and the lux table's middle anchors stay first values until KCD2 and RDR2 are measured (BLUEPRINT-11). The lamp spacing check (D4.5) reports until the map is corrected. Every balance figure is checked against tune.json, not against the world.

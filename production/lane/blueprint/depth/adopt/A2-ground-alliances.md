# A2: ground and a rival's base (2b.2); alliances and a fallen firm (2b.17); RT2-05's four fallbacks (keeper edit)

Depth audit, step 9 adoption, 30 November 2026. Written for the main session to apply in order. No chapter was edited by this helper.

## 1. Re-check

Opened at source this job: canon.md and RULINGS.md on wip (git show FETCH_HEAD, fetched 30 Nov, after the 14:41 write); JAFAR-DECISIONS-28-29-NOV (decisions 2, 4, 11, 16); CONTRADICTIONS (4c after the close; 2e the other cab firm is never a fourth rival); BLUEPRINT-02 2.9.2, 2.10.1 to 2.10.4, WI-P06, RT2-05, WI-P02, RT2-07, RT2-08, RT2-09, 2.11.1 to 2.11.3, 2.12.2, 2.14, 2.17, 2.7.6, 2.8.1; BLUEPRINT-03 3.5.5; BLUEPRINT-04 4.2.3; BLUEPRINT-11 (C-337, C-342, the RT2-05, RT2-08 and story-needs gap lines); BLUEPRINT-12 G04, G08, G10, G22 and decision 30; FOUNDATION A.1 and B.2 (faction rows: ladder at peace, wary, truce, feud); RULES-R01-R23 (R13, R14, R17, R19); STAGES.csv; run B D2; CHECK2-DEPTH part 2 (c) and (d); CHECK2-DRAFTS NF04 and its NS01 trace; crew v2 R1 to R3 and its data table; property v2 P2.2; STEP1-CHECK2-REVIEW (D2 row, item 2's split, the dedupe order); STEP2-SOURCES Q7; map.json (roads, plots, turf_posts, rival_bases) and places.json (the empty unit "Agar & Co until let", Harrison's); data/people for every rival man, Rita, Wayne, Hal, Ian Megginson, Les Cotterill and Tadeusz Wrona; ECONOMY-DESIGN EC-07; IMPLICATION-DRILL A3; NEW-STORIES N19, N20 and gap 15; the story lane: STORY-FRAME-2026-11-26 section 2 ("Pacts, wars, truces and betrayals"), SYSTEMS-THE-STORY-NEEDS rows 6 to 10, SPINE-CARDS S34 and S46, CAST (Danny's path notes); STORY-PLAYTHROUGHS and CHECK-PLAYTHROUGHS (FX3, FX8, PT15, PT9); the paper-chaos fix lists and BF01 to BF23.

Confirmed: ground is defined nowhere (CK-14); no base can be lost (CK-23); no alliance state, nobody notices one, nothing shows it (DR-03); no vacuum when a head falls and no taking men in (DR-04, C-342); RT2-05 has no fallback for Rita, Wayne, Hal or Ian (BLUEPRINT-11; WI-P02 does not cover them). RT2-07 to RT2-09, 2.10.x and 3.5.5 are stage 3; G04, G08, G10, R14, R17 and R19 stage 1.

Changed from the accepted designs, and why:
- Run B D2, fix 1: asking a door that pays a rival is a sighting on his ground; taking it is the deed (RT2-08's hit on a round). Fix 2: patches set now from map.json (ten, listed in the part; my reading of the plots' "use" field, as STEP2-SOURCES did). Fix 3: NF04 written beside it under RT2-08. Fix 4: rung 4's "more than half the patches" (six of ten) marked to be run.
- Run B's "pays" fact is not a new field: a door paying a firm is a protection obligation in the one ledger (G04; 2b.18's record), its collector's day its due time (R17). Run B held a post only for a doorless patch; the dock gate and cold store posts sit on patches with doors, so a patch is a firm's when it holds the post (where there is one) and most of the doors (where there are any), any split being contested. Run B said stage 2; STAGES.csv makes the rule stage 3, the patch ids stage 1 data.
- NF04 kept, with an order for the move and a last place (the lieutenant's home), so a rival is never baseless and decision 19 holds; a raid alone never loses a base (RT2-08's raid is a break-in). Business-tenancy law is not in STEP2-SOURCES, so eviction is routed through NF07's court road and nothing is asserted.
- Crew v2 R2.1's "avenge: climbs two rungs at once" is rejected against RT2-07 ("never two"): one rung, as a deed, with his next pressure pointed at the named person.
- Crew v2 R1's states (arrangement, common cause, broken) are folded into the story frame's pact (the lane outranks helpers, decision 11) and held on the obligation's state field; FX8 keeps only the clause CHECK-PLAYTHROUGHS kept (sightings within the terms are not sightings for the ally); the hold itself is the frame's ("while it holds, that rival does not move against Frank"). Break forms and S34's conditions are the lane's, quoted.
- RT2-05's "counts as having seen the deed" replaced by BF06's law 1 reading.
- FX3 kept; its quoted letter reworded so it names a grown man ("a man of the family"), not a "lad".
- R19 not absorbed: it stays the home of the one table of what losing costs; ground's and a base's rows are written in its form.
- Not changed, recorded: Wayne Harrison is Harrison's pawnbroker on North Road in places.json and 2.7.6 ("Wayne's pawn") but Rita's back-room hand in his people file; the fallbacks follow 2.7.6 and places.json, and the people file goes to the data keeper. can_die false for Rita, Hal, the Widow and Agar still stands in data against the 24 Nov ruling (BLUEPRINT-11 already lists it for the builder). C-337 (the post's daily stare against one authored crisis) is left to item 4, as DESIGN-QUEUE's note says.

Checked with today's data (2.11.1's join rule, regard + 0.25 + 0.2 x greed - 0.4 x law at 0.5): at start regard Shane Boddy 0.52 and Wes Akers 0.50 pass, Jason Pinder 0.48 and Craig Fewson 0.47 do not; Agar's men (law 0.2 to 0.7) fall 0.23 to 0.48, so the old-money men mostly refuse crime under Frank, as the rule intends.

## 2. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Status: decided. Coverage row: RT2-07. Conflicts settled: C-056.
<<<NEW>>>
- Status: decided. Coverage row: RT2-07. Conflicts settled: C-056.
- Depth audit (30 Nov, 2b.2): "That rival's ground" is a patch he holds or contests (2.17.1). A sighting there is any of his people seeing or being told of Frank's firm at work in it: a man of Frank's on its post, Frank's collector at its doors, premises taken there by any route once his people learn of it (BF11), or a door there that pays the rival asked by Frank's side, which its owner tells the rival's collector by 2.4.1. Asking a door is a sighting, never a deed; taking the door from him (its owner folds and pays Frank instead) is the deed, a hit on his round (RT2-08). Sightings of Frank's men on an ally's ground within the terms of an alliance are not sightings for the ally (2.10.5). Law 1. Rules: G10, G04, R17. Stage 3.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Status: decided. Coverage row: RT2-08.
<<<NEW>>>
- Status: decided. Coverage row: RT2-08.
- Depth audit (30 Nov, 2b.2; NF04): A base is premises like any other (map.json rival_bases), held by lease, share or ownership as the property rules say. It is lost by eviction through the court's road (NF07), by fire (G18), by sale, or by seizure after a charge (2.6.9); a raid alone never loses it. Within a game week the rival moves it to other premises on the map he holds or can take by the same rules, in this order: premises he already holds (a lock-up, a back room, a front of his: for Cammack the south court lock-ups; for Agar the empty unit on Quay Street while unlet, places.json "Agar & Co until let"; the Widow's to be set in data), then empty premises on a patch he holds (2.17.1), then his lieutenant's home; never a new place (decision 19). The move is seen (a van, men carrying boxes, a plate taken down) and told like any act, and raids, sending verbs and his men's routines read the new base from that day. The loss is a deed against him when his people hold Frank's hand in it (RT2-07), and counts toward the firm being beaten (2.10.6). Floor and way back, in R19's form: he keeps his men, his rung and his book; the way back is the move. The men are named in data/people: the Widow's Stathers (lieutenant), Dougie Saltmarsh, Mark Billany, Steve Brannigan; Agar's Simon Ombler (lieutenant), Barry Coult, Kenny Varley, Ray Spink; Cammack's Craig Fewson (lieutenant), Jason Pinder, Shane Boddy, Wes Akers. Law 3. Rules: G10, G13, R14, R19. Stage 3. The week is a first value, to be run.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10.

### RT2-18 The licence hearing
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10.

### 2.17.1 Ground: the doors that pay

- How it works: Ground is who the doors pay, read from the world each day and never stored as a score or shown as a colour. The Hook is cut into patches in the map data, each a stretch of street with its doors and, for three of them, a post (RT2-09). A paying door (a shop, a stall, a front, a trade) pays at most one firm: a protection obligation in force between its owner and that firm in the one ledger of obligations (G04), its collector's day its due time (R17); it changes firm only by its owner's choice under 2.17's fold rule. A patch is a firm's when that firm holds its post (where it has one) and collects from more than half its paying doors (where it has any). Contested: two firms each collect from a door there, or one holds its post while another holds its doors, or both stand on its post. Open: nobody collects there and nobody holds its post. Public bodies (the chapel, the customs house, the bonded store, the Harbour Board, the police) hold no ground and pay no one; a door nobody has asked is open, not anybody's; a rival's base pays no one. What follows uses rules that exist: a sighting on a rival's ground is a sighting in a patch he holds or contests, and asking his door is a sighting while taking it is the deed (RT2-07, RT2-08); a door asked by two firms tells each about the other through its owner (2.4.1), which is how wars between neighbouring firms start; the same holds the other way, so a rival's man asking one of Frank's doors is told to Frank's collector, and taking it is trouble on his round (2.17). Typed claims ("this street is mine now") are talk (RT-15, law 1): ground follows the doors. Rung 4's "fronts and rounds across the Hook" reads: a paying door of Frank's, or the held post of a doorless patch, in more than half the Hook's patches (2.12.2). Frank learns ground as a newcomer would: a shopkeeper asked "who do you pay?" answers by what she holds and her nerve ("Fridays, a lad of the Widow's", or nothing, frightened); collectors are seen on their day; men stand where their firm holds. The Ledger's Holdings page lists in words, by patch, the doors that pay him, and People notes what he knows a door pays; his reading at each act's end says it in words ("The fish dock is the Widow's. The parade is ours. The yards are anybody's."). No map colour, marker or count.
- Data (stage 1; first values for the data keeper, from map.json version 2026-11-24): a patches list in map.json and a patch id, beside the district id (district 1, the Hook), on every plot and door. The parade (Quay Street and Back Parade: ten trading plots and the empty unit once let; Mickey's is Frank's own); the quay west (the Quay's north side from the landing to the basin bridge: the smoke house, the snooker hall, Regent House, Rinaldi's, Metcalfe's, the second-hand shop, the chandler's store, the boxing club; the ship's stores shuttered); the landing (the ferry landing and its shelter; post_landing; no paying doors); the fish dock (the Quay east of the basin: the net store, the Widow's base; the fish merchants' office; the ice hut); the dock gate (Dock Road: the tea stall and the gate's sheds; post_dock_gate; the customs house, the bonded store and the Harbour Board public); the cold-store road (Holt's garage, two workshops, the cold stores; Agar's agents, his base; post_cold_store); North Road south of Chapel Lane (Harrison's, the corner shop; the Mariner boarded, not trading); North Road north of Chapel Lane (the used-car lot; Cammack's lock-ups, his base); the basin (Basin Road, Basin Top and Warehouse Row: Iveson's yard and the warehouses, owners to set); Chapel Lane (the barber; the chapel, its hall, the closed school, the allotments and the pigeon loft hold no ground). Ten patches, so "more than half" is six. Each door's starting payer and each post's starting holder are set with them (data/people already puts the Widow's men at the gate and the cold-store yard and Coult's men at the cold store; the protection round's six parade shops start unsigned). No other new field: the fold rule, protection, posts and the ladders hold the rest.
- Standard: Every patch's state is read from its doors' obligations and its post; no rival climbs on a question asked; a door changes firm only by its owner's fold; rung 4's reading can be checked by a newcomer walking the patches. Test: B: the generous route: Frank pays a door's weekly protection to the Widow himself on its owner's behalf, to win the owner's regard, then asks him to pay Frank. The door still pays the Widow; the owner's regard for Frank rises (G07) and his reading may add "generous" (G26); at the next collection the Widow's man hears it (law 1) and it is a sighting on her ground; when Frank asks, the fold rule decides with the regard he bought; no special case. Also: a question to a door that pays Cammack lifts no rung and the fold that follows lifts one; rung 4 counted from the world in the economy run with rivals collecting.
- Source: run B D2 (production/lane/helper/depth-audit/run-b/DEPTH-GAP-DESIGNS-2026-11-28.md) with CHECK2-DEPTH's four fixes (production/lane/helper/check-2/CHECK2-DEPTH-2026-11-28.md, part 2 (c)) and the fresh review's correction (production/lane/blueprint/depth/STEP1-CHECK2-REVIEW.md: map.json in the repository; patch ids stage 1, the rule stage 3); map.json read at source 30 Nov (production/lane/blueprint/depth/STEP2-SOURCES.md, Q7); Hobbs, "Organized Crime Families", Criminal Justice Matters 50, winter 2002/03, pp. 26 to 27, as read by run B on 28 Nov (British firms of the period lived mainly by extorting the businesses of their own neighbourhood and pushed against the next one). DECIDED by the depth audit 30 Nov (2b.2) for him to overturn; the patch list, "more than half" and rung 4's reading are first values, to be run.
- Status: decided. Coverage row: none yet. Stage: patch ids 1 (data); the rule 3, with RT2-07 to RT2-09 (STAGES.csv).
- Rules: G04, G10, G27, R14, R17. R19 is not absorbed; ground's rows in its form: a door lost leaves the rest of the round, its way back asking again once the owner's grudge has cooled; a patch lost is only its doors and post; a post as RT2-09. Law 4 (law 1 for what is seen and told).

### RT2-18 The licence hearing
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Status: decided. Coverage row: 2.9.2.
<<<NEW>>>
- Status: decided. Coverage row: 2.9.2.
- Depth audit (30 Nov, 2b.2): The landing men's "end of the Hook" is data: the landing patch's post and the doors the landing men collect from (2.17.1), handed to Frank when the arrangement is kept, each obligation passing by that stated act (R14); ended, those doors and the post are open from that day.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Economy (24 Nov, section 5.2 and 7): Smuggled tobacco is a night lever tied to rung 4 posts: two cases a week pass unseen, four with men at the gate; pushed past, customs take the week's load and Ellis hears (run: seizures and three arrests within three weeks).
<<<NEW>>>
- Economy (24 Nov, section 5.2 and 7): Smuggled tobacco is a night lever tied to rung 4 posts: two cases a week pass unseen, four with men at the gate; pushed past, customs take the week's load and Ellis hears (run: seizures and three arrests within three weeks).
- Depth audit (30 Nov, 2b.2): Rung 4's "fronts and rounds across the Hook" reads: at least two of each, and a paying door of Frank's or a held post in more than half the Hook's patches (2.17.1; first value, to be run in the economy run with rivals collecting). EC-07's "the Widow's ground" is the dock gate patch while she holds or contests it: a load of Frank's seen crossing it by her people is a sighting on her ground (RT2-07), never a deed, so the Widow is one of the loads' learners (F02); taking the gate's post or a door there from her is the deed.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Recruiting: from rung 3, a man whose loyalty is below a third, or whose head lost a sit-down, or who was beaten by his own side, can be asked in talk;
<<<NEW>>>
Recruiting: from rung 3, a man whose loyalty is below a third, or whose head lost a sit-down or fell (2.10.6), or who was beaten by his own side, can be asked in talk;
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G10, G04.

## 2.11 Crew under the hood
<<<NEW>>>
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
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Story conflict C-342 (run 5): The part draws recruits from the thirty regulars and rivals only poach Frank's men (2.11.3), while the story needs Frank to turn a rival's man and take a beaten firm in. Until designed, the part stands; the need is a gap for the design proof.
<<<NEW>>>
- Story conflict C-342 (run 5): closed 30 Nov by the depth audit (2b.17): a rival's man is turned by WI-P06 and a fallen firm's men come by 2.10.6, each by his own dials; recruits from the regulars stand as written.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
it once kept Sheila, Pauline, Ada, June, Alison, Ellis, the Widow, Father Walsh and anyone of sixty or over, and no fallback by role is written for them (gap).
<<<NEW>>>
it once kept Sheila, Pauline, Ada, June, Alison, Ellis, the Widow, Father Walsh and anyone of sixty or over, whose fallbacks by role WI-P02 writes.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a rival head, his lieutenant takes the ladder at the same rung and counts as having seen the deed;
<<<NEW>>>
a rival head, his lieutenant takes the ladder at the same rung, holding of the deed what his firm's people hold (BF06; the chair two deep and the men as 2.10.6);
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the landlord's agent, letters by post. Act II's beats, the sit-down and Act III never depend on one killable person.
<<<NEW>>>
the landlord's agent, letters by post; Rita, her back room's buying passes to Wayne's pawn on North Road (2.7.6), where rung 2 opens Rita's back room it opens Wayne's instead (2.12.2), and her watching for Danny passes to his own men (Fewson on the ferry rank), then, with Wayne gone too, the buying goes to what is left at Hal's back door; Wayne, his £30 is struck from the debt book as Darren's is and his pawn's buying passes to Rita's back room, then to the second-hand shop and the scrap yard (2.7.6); Hal, what is left at his back door goes to Rita's back room, then to Wayne's pawn; Ian Megginson, locks for the crew pass to Les Cotterill, the other locksmith, then to Tadeusz Wrona at the ironmonger's, who cuts keys from a key Frank holds and opens no lock; each one's side story closes with a change to what someone knows (law 7). Act II's beats, the sit-down and Act III never depend on one killable person.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- C-342 Story against part 2.11.1 (run 5). The part draws recruits from the thirty regulars and rivals only poach Frank's men (2.11.3), while the story needs Frank to turn a rival's man and take a beaten firm in. Settled for now: the part stands until the design proof designs the story's need (listed as a gap); the story lane's cards name it.
<<<NEW>>>
- C-342 Story against part 2.11.1 (run 5). The part draws recruits from the thirty regulars and rivals only poach Frank's men (2.11.3), while the story needs Frank to turn a rival's man and take a beaten firm in. Settled 30 Nov by the depth audit (2b.17): 2.10.6 designs the fallen firm and its men, and WI-P06's gate counts a fallen head; closed.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- RT2-05 Killing principals and needed people: No fallback is written for Rita, Wayne, Hal, Ian Megginson, Sheila's own absence (she is kept from his hands, but can leave, see RT2-06) or the retired doctor.
<<<NEW>>>
- RT2-05 Killing principals and needed people: Rita, Wayne, Hal and Ian Megginson have their fallbacks two deep (keeper edit, 30 Nov); Sheila's absence and the retired doctor are WI-P02's.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- RT2-08 Rivals as actors: The lieutenants' and the nine men's names are left to the casting sheet; none is given here.
<<<NEW>>>
- RT2-08 Rivals as actors: The lieutenants and nine men are named from data/people under RT2-08 (30 Nov); their regard for their own head is still data owed (2.14's open list).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- 2.10.1: Faction wants and relations between the three rivals (the cold peace that died with Mickey; neutral, allied or at war; the other two noticing when one reaches "threat") is a system from SYSTEMS-THE-STORY-NEEDS S6, and no part holds it yet.
<<<NEW>>>
- 2.10.1: Faction wants and relations between the three rivals (the cold peace that died with Mickey; neutral, allied or at war; the other two noticing when one reaches "threat") is a system from SYSTEMS-THE-STORY-NEEDS S6. Partly held since 30 Nov: relations on the faction rows (B.2) and alliances, against Frank too, in 2.10.5; the others notice a threat only as their people see its harm shown (RT2-07, law 1). Each head's want and fear as a written row is still content.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- 2.10.3: Pacts with one rival against another (terms kept in the Ledger, the ally's ladder frozen while it holds, offer and refusal lines per head) is a system from SYSTEMS-THE-STORY-NEEDS S7, and no part holds it yet.
<<<NEW>>>
- 2.10.3: Pacts with one rival against another (terms kept in the Ledger, the ally's ladder frozen while it holds, offer and refusal lines per head) is a system from SYSTEMS-THE-STORY-NEEDS S7. Designed 30 Nov in 2.10.5 (depth audit 2b.17); the offer, terms and refusal lines per head are content for the loops.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- 2.10.3: Betrayal of a pact (break conditions, signs first, a form of betrayal per ally, three betrayal beats) is a system from SYSTEMS-THE-STORY-NEEDS S8, and no part holds it yet.
<<<NEW>>>
- 2.10.3: Betrayal of a pact (break conditions, signs first, a form of betrayal per ally, three betrayal beats) is a system from SYSTEMS-THE-STORY-NEEDS S8. Designed 30 Nov in 2.10.5 (break conditions, two signs over two game days, the frame's forms); the three betrayal beats stay the story lane's (S34).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
| 30 | Danny Cammack dies early | a named second, two deep, priced higher | 3.1.2 | G10 |
<<<NEW>>>
| 30 | Danny Cammack dies early | a named second, two deep, priced higher | 3.1.2, 2.10.6 | G10 |
<<<END>>>

## 3. Changelog, status and the chaos fixes

Changelog lines:
- 2026-11-30 depth audit 2b.2: 2.17.1 new, ground as the doors that pay (patches in map.json as stage 1 data, ten listed; a patch held by its post and most of its doors; asking a door a sighting, taking it the deed; rung 4 read as more than half the patches, to be run); RT2-07 defines "that rival's ground"; 2.9.2 the landing men's end of the Hook as data; 2.12.2 rung 4's reading and EC-07's ground (source: run B D2 with CHECK2-DEPTH's four fixes; STEP1-CHECK2-REVIEW; STEP2-SOURCES Q7; map.json 2026-11-24)
- 2026-11-30 depth audit 2b.2: RT2-08 a base lost and moved within a week, never a new place, and the bases' men named from data (source: CHECK2-DRAFTS NF04; decision 19; map.json rival_bases; places.json)
- 2026-11-30 depth audit 2b.17: 2.10.5 new, alliances between firms (an "alliance term" obligation; the ally held; the third firm's eyes; each side's dials; five ways it ends; two signs before betrayal; rivals may ally against Frank) (source: his conception of 24 Nov; STORY-FRAME section 2, SYSTEMS rows 6 to 8, SPINE-CARDS S34; crew v2 R1; FX8's clause)
- 2026-11-30 depth audit 2b.17: 2.10.6 new, a fallen firm and its men (decision 30's second two deep, FX3's outsider third, beaten to "noticed", each man by his dials, what passes by R14); WI-P06's gate counts a fallen head; RT2-05 reads BF06; C-342 closed (source: his conception of 24 Nov; decision 30; STORY-FRAME; crew v2 R2, R3; FX3; BF06, BF07)
- 2026-11-30 keeper edit: RT2-05 fallbacks for Rita, Wayne, Hal and Ian Megginson, two deep; its "(gap)" points to WI-P02 (source: data/people; 2.7.6; 2.8.1; places.json; BLUEPRINT-11's RT2-05 line)

Status changes:
- 2.17.1: new, decided (stage 3; patch ids stage 1 data). Needs a STAGES.csv row and a status-file row.
- 2.10.5: new, decided (stage 3). Needs both rows.
- 2.10.6: new, decided (stage 3). Needs both rows.
- RT2-07, RT2-08, RT2-05, 2.9.2, 2.12.2, WI-P06: decided to decided (amended).
- C-342: open to closed. BLUEPRINT-11 gap lines S7 and S8: open to designed; S6: open to partly held; RT2-05's and RT2-08's gap lines updated.

Paper-chaos and blind-chaos fixes:
- F02 adopted in 2.12.2's EC-07 line: the Widow's people are a named learner of loads crossing her ground (law 4).
- F26 adopted in 2.10.5: three at one table is one talk, every hearer holding what was said (law 1).
- F38 adopted in 2.10.5 and 2.10.6: rivals ally, turn and take men by Frank's rules, and Frank by theirs (law 3, G10).
- F33 adopted in the keeper edit: the four fallbacks run two deep (law 7, G22).
- BF04 adopted in the keeper edit (two deep); BF06 adopted in RT2-05 and 2.10.6 (law 1); BF07 adopted in 2.10.6 for a man who leaves (law 5); BF11 adopted in RT2-07's line (premises on a rival's ground a sighting, law 1).
- F06 (information as goods), F15 (the one send rule), F24 (go-betweens), BF01 (buying out the other cab firm) and BF21 (letting) touch these parts only at their edges and are left to their own items; rejected here as outside 2b.2 and 2b.17, not on their merits. No other F or BF group touches these items.

## For item 4 (crew and rivals pass)

Figures to run (all first values above): the ten patches and their starting payers and post holders; "more than half" (six) and rung 4's reading, in the economy run with rivals collecting; a base's move within a week; the better-offer quarter, greed 0.6, regard 0.6 and grudge 0.8 in 2.10.5; two signs over two game days; the second's half-again price; revenge at grudge 0.7 and nerve 0.5; leaving at nerve under 0.35; two weeks unheld; FX3's two deaths in two weeks; rival men's regard for their own head (data owed, crew v2's default 0.6 until set); the worth of a term or a patch in money, so greed can weigh offers.

Lines (content for the loops): offer, terms and refusal lines for each of the three heads and their seconds; each side's signs before a break; the three betrayal beats (the lane's S34 forms); a shopkeeper's "who do you pay?" by nerve; Frank's act-end reading of ground; the FX3 letter; a fallen firm's men coming over, refusing or swearing revenge; the base move as seen and told.

Combination tests: N19 (the paid woman's lure, needing courting's steps and a hired person's temper on a job); N20 end to end, including sending a man who is not crew to kill (no stated weighing yet: CS-21 covers crew only); PT15 with each head as the ally in turn; two rivals allied against Frank at threat; PT2's two deaths in one chair; NS01 Agar evicted; the generous route on a door; a beaten Widow's gate contested by two firms; an alliance broken after the close (no rung moves); Danny beaten and back on the board while Fewson holds the chair.

Data for the keeper: Wayne Harrison's role (pawnbroker at Harrison's in places.json and 2.7.6; Rita's back-room hand in his people file); the Widow's fallback premises; warehouse owners in the basin; can_die false still on Rita, Hal, the Widow and Agar against the 24 Nov ruling.

Left to item 4 by the queue's note: C-337, the post's daily stare against one authored crisis per post (DEPTH-AUDIT rank 18).

# Edits: owed data rows for stage 1

Job I, 2 Dec 2026. The stage 1 rows from OWED-DATA.md (measure follow-up, item 10b) that land in files this zip holds. Apply in the order given; every ANCHOR is one complete line of its file, unique in it. The rows owed to stages 2 and 3, the rows for the story lane and the stage 1 rows whose files were not in the zip are listed in OWED-DATA-DONE.md.

=== EDIT
FILE: production/lane/blueprint/data/police.json
ACTION: insert-after
ANCHOR:   "A night is 960 real seconds, about 2.3 beat cycles of 7 real minutes.",
TEXT:
  "Shift roster (item 10b A-M05 (1)): CID works 08:30 to 18:30 on weekdays; DC Wardell's routine (routines.json, mirrored in people/graham_wardell.json) still runs 09:00 to 18:00 and must move to the roster at its home, routines.json, not here. The three eight-hour turns (early 06:00, late 14:00, night 22:00) are chosen; PC Garton's late turn in his routine already fits them. Who holds each post on the other turns is the cast's, from the story lane.",
  "Doors tried (item 10b A-M06 (5)): each try is in stride and adds no time, so the night beat's arrival times, sight_checks and FIT-G5's passes stand; only Mickey's door keeps a stand (6 s). Which Quay Street and north road doors are shops, offices or works is read by the builder from places.json and map.json, which this step did not have.",
=== END

=== EDIT
FILE: production/lane/blueprint/data/police.json
ACTION: replace
ANCHOR:  "beat_constable": {
TEXT:
 "shift_roster": {
  "id": "shift_roster",
  "src": "item 10b A-M05 (1); G16 (officers are townspeople under one rule set); 2.6.1; 2.6.7; people/trevor_garton.json, graham_wardell.json, carol_ellis.json",
  "rule": "every post below is a role with person_ref, held each day by the person whose routine puts him there for that turn; no post is ever left empty, and the station as a whole never changes (bought_officers.rule)",
  "turns": [
   {
    "id": "early",
    "hours": "06:00-14:00",
    "days": "mon-sun",
    "posts": [
     {
      "post": "day beat",
      "role": "beat_constable",
      "route": "beat_constable.day"
     },
     {
      "post": "the car",
      "role": "patrol_driver",
      "second_role": "patrol_passenger",
      "vehicle": "patrol_panda"
     },
     {
      "post": "the desk",
      "role": "desk_officer",
      "where": "the station's front desk (off the map)"
     }
    ]
   },
   {
    "id": "late",
    "hours": "14:00-22:00",
    "days": "mon-sun",
    "posts": [
     {
      "post": "day beat",
      "role": "beat_constable",
      "route": "beat_constable.day"
     },
     {
      "post": "the car",
      "role": "patrol_driver",
      "second_role": "patrol_passenger",
      "vehicle": "patrol_panda",
      "known_holder": "trevor_garton drives, Monday to Friday (his routine: the late turn)"
     },
     {
      "post": "the desk",
      "role": "desk_officer",
      "where": "the station's front desk (off the map)"
     }
    ]
   },
   {
    "id": "night",
    "hours": "22:00-06:00",
    "days": "mon-sun",
    "posts": [
     {
      "post": "night beat",
      "role": "beat_constable",
      "route": "beat_constable.night"
     },
     {
      "post": "the car",
      "role": "patrol_driver",
      "second_role": "patrol_passenger",
      "vehicle": "patrol_panda"
     },
     {
      "post": "station officer",
      "role": "station_officer",
      "where": "the station by night (off the map)"
     }
    ]
   }
  ],
  "cid": {
   "hours": "08:30-18:30",
   "days": "mon-fri",
   "posts": [
    {
     "role": "detective_sergeant",
     "person": "carol_ellis"
    },
    {
     "role": "station_detective_constable",
     "person": "graham_wardell"
    }
   ],
   "off_duty": "Saturday, Sunday and weekday nights; Ellis comes out then only as ellis.comes_for says (a body, a detective's crime once reported)"
  },
  "handover": {
   "beat": "at 06:00, 14:00 and 22:00 the incoming man starts his route at its start node, phase 0 (j_quay_street_foot), as the night beat already does at 22:00; the outgoing man walks off toward the station by the shortest way and is off the post",
   "car": "the car keeps its loop without a gap; the crew changes at the station, off the map, and is not shown",
   "why": "so two runs from one save stay identical (G5 standard 2)"
  },
  "second_constable": "beat_constable_second works the turn the street is on edge, half a cycle behind on the same route (beat_constable.second_constable)",
  "chosen": true,
  "chosen_note": "the three eight-hour turns and the handover are chosen; the posts and CID's hours are the owed row's"
 },
 "beat_constable": {
=== END

=== EDIT
FILE: production/lane/blueprint/data/police.json
ACTION: insert-after
ANCHOR:   "carries": "a wooden truncheon, his only weapon (2.6.6); handcuffs, a whistle, his personal radio, his pocketbook and his warrant card (CS-33; RULINGS 25 Nov, advisor 376)",
TEXT:
  "doors_tried": {
   "src": "item 10b A-M06 (5); 2.6.1; G5 (Mickey's door tried); G14",
   "how": "a hand on the handle and a push as he passes, in stride; a try adds no time, so arrival_s_at_node, leave_s_at_node and sight_checks stand; Mickey's door keeps its 6 s stand (waypoint mickeys_door_tried)",
   "night": {
    "hours": "22:00-06:00",
    "doors": [
     "d_qs_1",
     "d_mickeys_yard_quay_gate",
     "d_qs_3_yardgate",
     "d_qs_5_yardgate",
     "d_qs_7_yardgate",
     "d_qs_9_yardgate",
     "d_qs_11_yardgate",
     "d_landing_gangway"
    ],
    "doors_note": "Mickey's front door (beat_mickeys_door) and his yard's quay gate; the parade's yard gates on the yards' lane; the landing's gangway door",
    "business_doors": "also the street door of every shop, office or works whose door node is on night.cycle_nodes and which is shut at that hour by places.json; read by the builder from places.json and map.json; a house door is never tried"
   },
   "day": {
    "hours": "06:00-22:00",
    "doors": [
     "d_lockup_3",
     "d_lockup_4",
     "d_lockup_5"
    ],
    "doors_note": "the lock-ups on the north road, unattended by day",
    "business_doors": "also any business door on day.route_nodes that is shut by its hours when he passes (the empty unit to let at all hours); read by the builder from places.json"
   },
   "second_constable": "tries the same doors on the same route",
   "finds": {
    "locked_or_fastened": "nothing to do; he holds the door as he found it",
    "unlocked": "at night he looks in by torch, writes it in his pocketbook and tells the keyholder at the next morning's call; nothing is taken from it",
    "forced": "a deed found by an officer: the after_a_deed row door_forced, needing no report, and 2.5.5's found holding"
   },
   "what_he_holds": "each try is a look at the door at arm's length, so a fastening, a fresh mark or a light behind the glass is his to hold (G12)",
   "chosen": true,
   "chosen_note": "the gates, the lock-ups, the in-stride try and what a try finds are chosen; Mickey's door is G5's"
  },
=== END

=== EDIT
FILE: production/lane/blueprint/foundation/FOUNDATION.md
ACTION: insert-after
ANCHOR: Rules (cited): T1, T2, T3, T7, T8, R10, R11, 1.6.9 as ruled.
TEXT:

Kinds table rows owed by item 10b (the data step, 2 Dec 2026). These are the stage 1 rows of OWED-DATA's kinds list; things.json takes them when it is made (D, TECH-PLAN's new files). Values are first values unless a source is named. Value bands follow money-figures.json `theft_bands` (under £50 low, £50 to £500 middling, over £500 dear). Times are real seconds. Sound words: loud is 2.2.4's force reach, glass its breaking glass reach (the force reach where it gives none), quiet is neither. Where rooms.json gives a door its own force time, that wins over these. The other owed kind rows (body-size containers, creaks, the still camera, poisons, garden flowers, the mechanic's repair row) wait for their stages.

Fasteners (G14 rule 6; mend C-M03). A fastener holds an opening shut from one side; the opening's state reads fastened, with that side (B.4).

| Kind | Fastens | Side | Needs | To fasten | To undo, from its side | From the other side | Sound | src |
|---|---|---|---|---|---|---|---|---|
| `door_bolt` | a door or gate fitted with one | the side it is fixed on | nothing (part of the opening) | 2 | 2 | holds as a lock does: the opening must be forced (tools below) | quiet | C-M03 (2 s) |
| `door_chain` | a door fitted with one | inside | nothing (part of the opening) | 2 | 2 | the door opens a hand's width and no more; forced as a lock | quiet | C-M03 (2 s) |
| `chair_or_wedge` | a door that opens toward the fastener's side | that side | a chair or a wedge to hand | 5 | 3 | a push gives nothing; forcing takes 6 more than the door's own force time | the scrape of a moved chair, quiet | C-M03 (5 s); undo and force first values |
| `planks_and_nails` | a door, gate or window | the side the planks are on | planks, nails and a hammer | 60 a door, 40 a window | 30, with a crowbar or a claw hammer | cannot be opened: the door or window must be broken | loud, the whole time of hammering | C-M03 (named); times first values |
| `padlocked_chain` | a gate, or a door with two handles or a hasp | the side the chain is on | a chain and a padlock | 8 | 5, with the padlock's key | reached only through a gap; cut or levered off (tools below) | quiet | C-M03 (named); times first values |
| `rope` | a gate, or a door with handles | the side the rope is on | a rope | 15 | 10 | holds; reached through a gap, a knife cuts it in 4 | quiet | C-M03 (named); times first values |

Fasteners hold openings only, never a person (RULINGS 25 Nov: no tying shown). A fastened opening is a fact to whoever tries it (police.json `doors_tried`).

Tool acts on targets (1.6.8; mend C-M07). What each tool kind enables on each class of target. Every act has its seven slots like any act; a target class not listed for a tool is one the tool does nothing to. Harm to people is COMBAT-SYSTEM.md's, not this table's.

| Tool | Value band | Enables: target, act, time, sound | Cannot | src |
|---|---|---|---|---|
| `crowbar` | low (£6, PRICES-WAGES s.1) | a locked or bolted door or gate: force, 8, loud; a sash or casement window: force the catch, 5, loud; a car door: force, 6, loud (vehicles.json `taking_a_car`); a steering lock: snap, 6 more, loud (GV8); a padlock or hasp: lever off, 6, loud; a drawer, desk or cash tin: force, 3, quiet; a till: force, 5, loud; planks and nails: pull, 30, loud; a pane or a lamp: break, 1, glass | a safe (GV6's own rule, stage 2) | 1.6.8; C-M07 |
| `claw_hammer` | low | planks and nails: drive (the fastener above) or pull, 30, loud; a pane, a car window or a lamp: break, 1, glass; a padlock: knock off, 8, loud | a locked door; a safe | 1.6.8; C-M07 |
| `screwdriver` | low | a sash window's catch: slip, 10, quiet; a drawer or cash tin lock: force, 5, quiet | a door, a padlock, a car | 1.6.8; C-M07 |
| `bolt_cutters` | low | a padlock or chain: cut, 4, quiet; a rope: cut, 2, quiet | a door, a window, a car | 1.6.8; C-M07 |
| `knife` (any blade kind) | low | a rope: cut, 4, quiet | every lock and opening | 1.6.8; C-M07 |
| `brick_or_stone` (found, no owner) | none | a pane, a car window or a lamp: break, thrown or in the hand, 1, glass | every lock | 1.6.8; C-M07 |
| `key` (the cut for one lock, G14 rule 5) | low (a cut £1.50, PRICES-WAGES s.1) | its own lock (a door, gate, padlock, car door and ignition, drawer or till): open or lock as the owner does, 2, quiet | any other lock | 1.6.8; G14 rule 5 |
| `bare_hands` | none | a bolt, chain, chair or rope from its own side: undo as above; an unlocked sash window: open, 3, quiet; a pane: break with an elbow, 2, glass | a lock, planks and nails, a padlock | 1.6.8; C-M07 |
| `lighter_or_matches` | low | a light to see by (light kinds below); fire is G18's (fire.ignition, stage 2) | every lock and opening | 1.6.8 |
| `torch` | low (£4, PRICES-WAGES s.1) | light only (light kinds below) | every lock and opening | 1.6.8; 1.6.12 |

Who climbs a set climbing place (G14 rule 8; mend C-M12). The places themselves (foot point, top point, kind, height) are map.json's rows, owed there.

| Who | Climbs | Time | src |
|---|---|---|---|
| men aged 18 to 55 (young and middle-aged; the band's edges are first values) | yes, unless hurt (R12's condition) or carrying more than a coat thing (1.6.9's sizes) | the place's own clip time; a vault 1.2, as the constable's | C-M12 (young and middle-aged men); police.json `beat_constable.vault_s` |
| constables in uniform on duty, any age | yes, in a chase or a search | as above (G4: a vault 1.2) | C-M12 (constables); G4 |
| everyone else (women, men over 55, anyone hurt or carrying) | no: stops at the foot and goes round on the ground | none | C-M12; G14 rule 8 says what follows |

Wearables' dress rows (G11; mends D-M02, N-ROL06). The role each claims is what a stranger reads at the mark band; the standing band is the role kit's band (poor, common, comfortable), read against each place's standing band (places.json, owed there). A worn thing's colour and any tear or stain are its marks (G11).

| Kind | Slot | The role it claims | Standing band | Value band | src |
|---|---|---|---|---|---|
| `good_overcoat` (dark) | coat | a man with business: an office man, a trader, a firm's owner; at home in the Exchange and on Quay Street alike | comfortable | middling (£90, PRICES-WAGES s.1) | D-M02 |
| `decent_jacket` | coat | a working man in his better clothes | common | low (£45, PRICES-WAGES s.1) | D-M02 |
| `second_hand_coat` | coat | a man with little, or one who wants to look it | poor | low (£15, PRICES-WAGES s.1) | D-M02 |
| `donkey_jacket` | coat | a docker, a labourer or a council man; at home on the quay and the dock road, marked in the Exchange | poor | low | D-M02 |
| `mac` | coat | anyone respectable on foot: an office worker, a shop manager, a detective | common | low | D-M02 |
| `anorak` | coat | a man about his own business; unmarked anywhere by day | common | low | D-M02 |
| `leather_jacket` | coat | a young man with money to show: the new crew's look (canon: the new crew, flashy and reckless) | common | middling | D-M02 |
| `suit_and_tie` | top | an office man, a solicitor's clerk, CID | comfortable | middling | D-M02 |
| `work_overalls` | top | a tradesman or a mechanic: a man with a reason to be in a yard or under a car | poor | low | D-M02 |
| `bright_shirt` | top | a man out for the night, the new crew's sort; loud on Quay Street by day, its colour a mark read far | common | low | N-ROL06 |
| `flat_cap` | head | an older working man | common | low | D-M02 |
| `gloves` | hands | nobody in particular in October; at night on a man near a door, a reason to look twice | common | low | D-M02; B.1 traces (gloves leave no prints) |

The constable's tunic and helmet are not a wardrobe row: they are worn only as taken from a constable (RULINGS 25 Nov, advisor 388; N08, stage 2).

Light kinds and their flashing flag (G-M01, the reduce flashing setting). The setting reads this flag; what it does to a flashing light is G-M01's.

| Light kind | Flashes | src |
|---|---|---|
| `street_lamp` (35 W low pressure sodium, B.4) | no; warming is a slow red to orange glow over minutes, not a flash (own knowledge, unverified) | B.4; G-M01 |
| `lit_window` | no | B.4 |
| `shop_front` | no | B.4 |
| `floodlight` | no | B.4 follow-up (3) |
| `headlamps` | no | B.4 follow-up (1) |
| `dome_light` | no | B.4 (light inside a car) |
| `carried_torch` | no | B.4; 1.6.12 |
| `indicator_or_hazard_lamp` | yes, where the build shows it | G-M01 |
| `emergency_blue_lamp` | yes | B.4; BLUEPRINT-08 AX-03 |
| `fireworks` | yes | B.4 (noise from things, R16) |
| `muzzle_flash` | yes | G-M01 (1.3.10, stage 3) |
| `camera_flash` | yes | G-M01 (the still camera, stage 2) |

Violence tags for scene warnings (mend N-ACC52; G-M01). The scale is written here; each scene's tag goes in its scene file (scenes/<id>.json, the story lane's). A scene carries the highest tag anything in it reaches, and the warning reads that tag. Canon's limits bind every tag: no torture, no cruelty as spectacle.

| Tag | Means | src |
|---|---|---|
| `none` | no harm shown or spoken of beyond words | N-ACC52 |
| `menace` | a threat, a weapon shown, a man held against a wall; no blow lands | N-ACC52 |
| `blows` | fists, a shove, a fall, a man knocked down; no blood beyond a split lip | N-ACC52 |
| `blood` | a cut, a stab, a bloodied face, light gore (canon: blood and light gore stay) | N-ACC52; canon (the content rule) |
| `death` | a killing on screen, or a body shown | N-ACC52; canon (the content rule) |
=== END

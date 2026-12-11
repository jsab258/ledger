# Stage 2: data rows owed, drafted

Every data row the fourteen stage 2 designs (production/lane/blueprint/stage2/D01 to D14) say are owed, drafted in the form data/schemas.json gives for that file. Each row names its src: the design and section that asks for it, and the research file and line where a number has a source. Where a number needs research not yet done, the row says so and does not invent a figure beyond the first value the design already sets.

The five stage 2 research files are named in short: CUSTODY (CUSTODY-DURATIONS-1990.md), WITNESS (WITNESS-CONTAMINATION.md), BEAT-KIT (BEAT-KIT-AND-IMPERSONATION-1990.md), ARM-LEG (ARM-LEG-GUN-FIGURES.md), DUTY (DUTY-AND-TRUST-IN-POLICE.md). All are at production/research/lane/stage2/ on branch pc2/stage2-design.

## D01 The arrest interview

police.json, custody (D01 "Data", rules 2, 7, 9, 10):
```json
"custody": {
  "interview": {
    "interviewer_cid_line": 0.5,
    "max_exchanges": 10,
    "consult_max_exchanges": 4,
    "timing_bot_real_s_per_exchange": 12,
    "owned_up_share_of_row": 0.75,
    "provocation_rows_down": 1
  },
  "solicitor_wait_game_hours": { "day": 2, "night": 3 },
  "one_case_adds_game_hours": 2
}
```
src: D01 rules 2, 7, 9 and 10 (first values). The 0.5 interviewer line is the seriousness scale at BLUEPRINT-02 line 363, not research. Custody rows and the 24-hour limit: CUSTODY lines 37 and 56 to 63. The exchange counts have no research: TALK-AS-PLAY.md line 16 says no source gives the length of an exchange; the design marks them first values for the browser build to measure. The assault row's 6 is left to the advisor at CUSTODY line 62.

police.json, custody.play_real_s_at_most: keep 120, relabel as unplayed time with a note pointing to D01 rule 9. src: D01 "Data"; the value already exists.

Advice table, six rows (D01 rule 6, first values):
```json
"advice": [
  { "id": "adv_a", "when": "he says he did it and the case holds two or more distinct seers or a linked find", "line": "Own up. It'll go easier." },
  { "id": "adv_b", "when": "he says he did it, one seer and no find", "line": "Say nothing. Let them prove it." },
  { "id": "adv_c", "when": "he says he did not and names where he was and who can say so", "line": "Tell them where you were, and who with." },
  { "id": "adv_d", "when": "he says he did not, with nobody to back it", "line": "Tell them you weren't there. Then say nothing." },
  { "id": "adv_e", "when": "he says the other man started it", "line": "Tell them that. If anybody saw it, it helps." },
  { "id": "adv_f", "when": "he tells the solicitor nothing", "line": "Then say nothing, and we'll see what they've got." }
]
```
src: D01 rule 6; no research; the six rows are the design's first values.

lines/ rows (D01 "Data"): the counter's four lines; the suspend and resume lines; the record-put lines by kind (signed statement, find, officer's sighting); the six advice lines above; the caught-lie line; the outcome lines (caution, charged, bail, released, no-further-action letter); the alibi giver's three answers and his line to Frank. Form: `{ "id": "d01_counter_cause", "text": "...", "sure": "ink|pencil" }`. src: D01 rules 3 to 6, 12 to 15; N11's Must happen lines, NEW-STORIES.md lines 230 to 253. No research gives the words; they are owed to the lane's line-writing.

cast.json: a duty solicitor role, and (if D01 story choice 4 takes a new minor) one named paid solicitor. src: D01 story choice 4; CAST.md line 480 and lines 155 to 158.

## D02 The police station

places.json, police_station row (D02 "Data", rules 1, 3, 10):
```json
{ "id": "police_station", "kind": "edge_set", "district": "the_exchange", "via": "edge_north",
  "walk_in": "front steps and front office only", "tom_can": ["report a deed", "make or take back a statement", "answer bail", "call for cash or property", "ask for the custody record", "ask after a held man", "engage a paid solicitor", "hand himself in", "offer money", "leave"],
  "who_works": ["desk_officer", "station_officer", "sgt_bellwood", "carol_ellis", "graham_wardell"],
  "chosen": true, "src": "D02 rule 10; BLUEPRINT-02 2.6.4" }
```
src: D02 "Data" and rules 1, 3, 10. The kind "edge_set" is new; no research on the 1990 interior exists (shortfall 1; production/research/british-policing-1988-1992/SUMMARY.md line 121).

rooms.json: a plotless local frame rule, then seven rows in it:
```json
[
  { "id": "station_steps", "kind": "outside", "lit": "blue lamp all night" },
  { "id": "front_office", "size_m": [6, 4], "parts": ["counter with lifting flap", "bench for four", "wall clock", "notice board"] },
  { "id": "charge_area", "size_m": [4, 4], "parts": ["custody desk", "locked cabinet", "locked property cupboard"] },
  { "id": "cell", "size_m": [2, 3], "parts": ["fixed bench", "blanket", "steel door with hatch"] },
  { "id": "passage", "size_m": [1.2, 8], "parts": ["shut CID door", "back door"] },
  { "id": "interview_room", "size_m": [3, 3], "parts": ["table", "three chairs", "no tape machine"] },
  { "id": "back_step", "kind": "outside", "parts": ["yard wall"] }
]
```
with containers: the locked cabinet (owner the police, key the station officer on duty) and the property cupboard; the cell lock; the hatch as a door part with open and shut states. Approximate box sizes from D02 rule 2 (6x4 m front office, 4x4 charge area, 2.4x3 cell, 1.2x8 passage, 3x3 interview room) are first values and unconfirmed; the only source on a small 1990 station interior was not found (D02 shortfall 1). src: D02 rule 2.

sounds.json: a tiled cell room kind; the hatch's open and shut attenuation; the loud clock. src: D02 rules 2, 4; first values for the builder to tune (D02 rule 4).

police.json, shift_roster (D02 rule 5 and "Data"):
```json
{ "post": "custody_officer", "hours": "every turn", "held_by": "sgt_bellwood within 06:00 to 18:00 Monday to Friday, else the counter officer", "person_ref": null, "src": "D02 rules 5 and 6; routines.json sgt_bellwood line 4097" }
{ "post": "reviews", "first_at_game_hours": 6, "then_every": 9, "extension_at": 24, "warrant_past": 36, "src": "s.40, s.42(4), s.43; CUSTODY lines 35 to 39" }
```
src: D02 rule 8. The review hours are sourced (CUSTODY line 36); the extension before 24 is sourced (line 38); the warrant past 36 is sourced (lines 39 and 64).

routines.json: rows for the desk officer and station officer posts in every turn, two deep; weekend and weekday-evening holders of the custody post. src: D02 rules 5 and 6, "Data"; story choice 10. No research on 1990 shift practice; the turns are D02's first values.

ui-text.json and lines/: the review lines, the counter's lines for each act, the flap warning. src: D02 "Data".

## D03 Working vehicles

vehicles.json, special_vehicles:
```json
{ "id": "fire_engine", "model": "invented fire-engine model", "colour": "red", "crew": 4,
  "enters_at": "j_north_edge", "arrival": "first appliance in 5 game minutes, second in 8",
  "src": "D03 rules 1 and 2; G18 rule 4; BLUEPRINT-04 C5-06 line 261" }
```
The brigade's appliances and crew of four are first values; the 5 and 8 minute arrivals are G18 rule 4's first value (D03 rule 1 table). No research on 1990 fire response times; mark unverified.

vehicles.json, working_vehicles:
```json
{ "id": "dock_trucks", "count": 2, "kind": "machine", "yards": ["cold-store yard", "fish dock"],
  "hours": "working hours", "not_on_road_graph": true, "look": "yellow fork-lift, open cab, counterweight",
  "src": "D03 rules 1, 2 and 10; first value, own knowledge, unconfirmed (D03 shortfall 4)" }
```

vehicles.json, models: a fire-engine model and a fork-lift model under invented makes; per-model handling fields (top speed share, turning circle share) for rule 9:
```json
{ "id": "invented_van_model", "handling": { "top_speed_share_of_cab": 0.85, "turning_circle_share": 1.3 } }
{ "id": "invented_lorry_model", "handling": { "top_speed_share_of_cab": 0.65, "turning_circle_share": 1.8 } }
```
src: D03 rule 9, every figure a first value "for the driving study to set"; no research (D03 shortfall 6, no vehicle has been driven in a build).

vehicles.json, special_vehicles.patrol_panda.livery: unchanged until he rules (D03 "For him" 1). Ambulance livery: drop the orange band, "AMBULANCE across the front", the orange band unverified (D03 rule 2).

vehicles.json, wv_ambulance: crew 2 and a second-ambulance fallback time of 20 game minutes after the first was due. src: D03 rules 6 and 13; the 10-minute arrival is DECISIONS.md line 545 (20 Nov, A22) and vehicles.json, not new research.

people or crowd data: the ambulance crew and the fire crew as kept roles. src: D03 rule 6 (FOUNDATION B.6 level 2, first value) and rule 2.

## D04 Buyback

Buyers table (D04 "Data"; 2.7.6 line 877 (1) asks for it):
```json
"buyers": [
  { "id": "rita_welburn", "doors": ["counter", "pledge", "back_room"], "rates": { "counter": 0.4, "back_room": 0.33 },
    "purse": "from 2.7.5", "run_day": "every 3 game days", "src": "D04 rules 1 to 7; S14 Must line; 2.7.6" },
  { "id": "second_hand_shop", "doors": ["counter"], "rates": { "counter": 0.4 }, "src": "D04 rule 8; places.json second_hand" },
  { "id": "scrap_yard", "doors": [], "breaks_within_days": 2, "src": "D04 rule 8; 2.7.6 line 877 (1)" }
]
```
The 0.4 and 0.33 rates are S14's Must line and 2.7.6's fence rate, not research; they disagree and story choice 6 leaves the choice open.

Thing record fields (D04 "Data"): `door` (counter, pledge, back room), `sold_at_minute`, `price_paid`, `seller`, `buyback_until_minute`, `ticket_id`. src: D04 rules 3, 6 and 7; no research.

kinds row (D04 rule 6):
```json
{ "id": "pawn_ticket", "material": "paper", "size": "pocket", "halves": ["pledger", "pawn_stub"],
  "names": ["pledger", "thing", "sum", "day"], "src": "D04 rule 6; obligations.json thing_pawn_ticket_mickeys_watch" }
```

obligations.json: a pledge row per pledge, in the shape of ob_ron_watch_pledge; its open points (the pledge's day, the charge's sum) filled by the story lane or by D04's first values. Draft for Ron's watch:
```json
{ "id": "ob_ron_watch_pledge", "kind": "debt", "secured_on": "thing_mickeys_watch", "sum": 14,
  "charge_per_fortnight": 0.03, "made_when": "before Monday 15 October 1990", "term": "6 months",
  "src": "D04 rule 6; obligations.json lines 23 to 86; CCA 1974 ss.116 and 120 via economy/ECONOMY-PASS-2026-12.md line 159" }
```
The 3% a fortnight (about 6% a month) is unverified: economy pass line 160 says no 1990 rate was found.

tune.json (D04 "Data"): reuse `econ.buyback_game_days` (7) and `econ.buyback_markup` (0.25), which exist at lines 6001 to 6020; add
```json
"econ": { "buyback_round_to_pence": 50, "pledge_loan_share": 0.33, "pledge_charge_per_fortnight": 0.03, "fence_run_days_rita": 3 }
```
src: D04 rules 3 and 6; the loan share is the economy pass's "about a third" (line 160, unverified); the rounding and run days are first values.

The pawn's book as a record row (R05). src: D04 rule 10.

## D05 Masks

FOUNDATION wearables table (D05 rule 1 and "Data"): rows `balaclava` (slot face; claims no role; standing poor; value low), `woollen_hat` (slot head; claims a seaman or docker on the quay and dock road; common; low), `scarf` (slot neck; no role; common; low), and `cut_hat` (made from woollen_hat; slot face; as the balaclava). Face and neck are new values for the slot column. src: D05 rule 1; FOUNDATION lines 158 to 174; no research on 1990 mask law (D05 shortfall 3). Prices are first values for 4b: balaclava £2.50, woollen hat £2 (chandlery), hat £1.50, scarf £2 (market), scarf £1 (second-hand shop). No 1990 price research was done for these; say so.

kinds table flags (D05 "Data"): `face_cover`, `hides_face_in_all_light` (balaclava, cut hat), `hides_face_at_or_below_light` (scarf with hat or cap, 0.7). src: D05 rule 5; the 0.7 threshold is 2.2.3's lamp value (BLUEPRINT-02 line 163), not measured.

FOUNDATION trace kinds: an `offcuts` row (wool, swept by the room's keeper). src: D05 rule 3.

verbs.json: the coat verb's deed for a face cover put on or taken off becomes "seen" (today "none", line 899); the coat verb's objects name a balaclava and a cut hat; a cut act under 1.6.8's tool table. src: D05 rules 6 and 7.

places.json tom_can: "buy a balaclava, a woollen hat" at the chandlery; "buy a woollen hat or a scarf" at the market; "buy a scarf" at the second-hand shop, with the first-value prices above. src: D05 rule 2.

tune.json:
```json
"face_cover": { "on_off_real_s": 2, "cut_real_s": 20, "avoid_nerve_below": 0.3 }
```
src: D05 rules 3 and 6; first values, not measured. The names avoid `cover.*`, which clashes with data/cover.json (CS-37).

ui-text.json: pick labels "Mask on", "Mask off". src: D05 rule 7.

## D06 The remand hearing

Case table (B.5) per held man: `hearing_count`, `next_hearing_date`, `committal_at`; where he is held is D11's custody condition `where` field, not a second field. src: D06 rules 1 to 5 and "Data".

police.json, custody.no_prison_no_court_scene (line 1901, true today): amend to "no prison scene; the court is the remand hearing's soft-edge scene only", or read as lesser charges only. src: D06 "Data"; 2.6.9 line 579.

obligations.json: a hearing due per date, kind appointment. src: D06 rule 1.

places.json:
```json
{ "id": "magistrates_court", "kind": "off_map", "district": "the_exchange", "via": "edge_north",
  "hours": "Monday to Friday 10:00 to 13:00", "src": "D06 rules 2, 8 and 10; first values, no 1990 court hour source (shortfall 3)" }
{ "id": "remand_wing", "kind": "off_map", "district": "the_exchange", "via": "edge_north",
  "visiting": "Monday to Friday 14:00 to 16:00", "src": "D06 rule 11; the scene of record line 11; weekday visits are story choice 2" }
```
The court's start time and Saturday sittings are first values (shortfall 3); remand visiting rules beyond LH-07's Hansard are unread (shortfall 4).

timetables.json: the court's sitting (weekdays, list at 10:00) and the van (09:00 out, 13:00 back). src: D06 rules 7 and 8; first values.

routines.json: Walsh's Tuesday remand round (14:00 to 16:00, then Mickey's counter on Wednesday morning); a remanded person's routine template (the wing, the van on hearing days). src: D06 rule 12; story choice 3; routines.json line 1070.

tune or police.json:
```json
"remand": { "clear_days": 8, "weekend_moves_to": "friday_before", "committal_hearing_other": 3,
  "killing_committal_day": 8, "visit_game_minutes": 15, "result_fixed_at": "10:15",
  "court_list_print_seriousness": 0.5 }
```
src: D06 rules 3, 5, 7, 9 and 11. Eight clear days: MCA 1980 s.128(6) as 2.6.9 reads it and production/research/police-response-1990/CUSTODY-2026-09-29.md line 29. The 10:15 and 15-minute visit are first values.

lines/: the hearing's lines (remanded, bailed, discontinued, committed), the usher's word, Pauline's line with the solicitor's news. src: D06 rule 9; owed to the lane's line-writing.

## D07 The returning pool

tune.json:
```json
"pool": { "hates_feeling_below": 0.3, "owes_regard_min": 0.6, "cast_rest_game_days": 12, "rival_meet_game_days": 7 }
```
src: D07 rule 5 and "Data"; all first values. The crossing's three game days and the coming-back bars are CS-20's and 2.1.3's, not new keys.

A pool kind table (data, beside B.3's label table): for each of the seven kinds, the deed kinds and fields that make it. Draft:
```json
"pool_kinds": [
  { "kind": "hurt", "deeds": ["blow", "theft", "fire", "lift", "wound"], "fields": ["target"], "src": "D07 rule 3" },
  { "kind": "shamed", "deeds": ["any deed against him lost or yielded in public"], "test": "L14: 3 or more first-hand watchers not party, or a shout; or a debt struck out with shame", "src": "D07 rule 3; label-table.json L14 line 221" },
  { "kind": "spared", "deeds": ["fight won with no blow on a downed man", "a yield taken and not followed by a blow", "a debt struck out kindly"], "src": "D07 rule 3" },
  { "kind": "helped", "deeds": ["gift", "free fare", "help after harm", "a word to the police for him"], "test": "generous +1 or more", "src": "D07 rule 3" },
  { "kind": "paid", "deeds": ["bribe", "kept silence", "payment"], "src": "D07 rule 3; B.8" },
  { "kind": "let_down", "deeds": ["obligation missed or broken", "short pay", "sacked", "thrown out"], "src": "D07 rule 3; ledger-texts.json db_man_short" },
  { "kind": "poached", "deeds": ["a man taken off a rival's crew"], "src": "D07 rule 3; B.2" }
]
```
No research gives these mappings; D07 shortfall 3 marks them a guess.

A person field for a lasting scar: `{ "scar": { "zone": "face|limb", "deed_id": "...", "life": "the run" } }`. src: D07 rule 4; COMBAT-SYSTEM.md line 371 designs the scar; whether its record exists is unconfirmed.

The card format (3.1.7 rule 1): a Carriers value of kind "pool" with K, A and optional limits (role, routine place, tie to a named person), always with a named Fallback and Second fallback. src: D07 rules 8 and 9.

line-situations.json: the existing after_deed situation (line 127) extended with a pool kind and attitude per line. src: D07 rule 6; the lines are owed to the story lane.

## D08 The cause in the Ledger

ledger-texts.json day_book rows (D08 "Data"):
```json
[
  { "id": "db_consequence_said", "sure": "ink", "line_template": "{what}. {who}: {why}" },
  { "id": "db_consequence_told", "sure": "pencil, they say", "line_template": "{what}. {teller} says {why}" },
  { "id": "db_consequence_guess", "sure": "pencil, a guess", "line_template": "{what}. A guess: {why}" },
  { "id": "db_consequence_unknown", "sure": "ink", "line_template": "{what}. {speaker} would not say why." },
  { "id": "db_consequence_folded", "sure": "ink", "line_template": "{what} still. Same talk: {why}" },
  { "id": "db_consequence_over", "sure": "ink", "line_template": "{what}. Over, {day}" },
  { "id": "db_consequence_while_away", "sure": "ink", "line_template": "While I was in, {day}: {what}. {why}" }
]
```
Each with `struck_through_reason`: "Struck by {first}: {why}" for the player's strike only. src: D08 rules 2, 6, 8, 13; the 22-word limit is ledger-texts.json's voice (line 21); no research.

ledger-texts.json: a `consequence_kinds` table, one row per consequence of rule 1 (deed or not), each with its what template; a `belief_lines` row `bl_cause_guess`; a people line set `people_cause_lines` (sure, thinks so, a guess). src: D08 rules 1 and 9 and "Data".

FOUNDATION B.5 table 2 (holdings): a cause slot on a holding of a consequence (the cause deed id as the teller holds it, the teller, the strength), or none. src: D08 rule 1 and "Data"; this is the one save change.

tune.json:
```json
"ledger": { "consequence_fold_after": 2, "cause_guess_lookback_game_days": 14 }
```
src: D08 rules 6 and 9; first values.

line-situations.json: the speaker's cause line per consequence kind and speaker kind. src: D08 rule 1; owed to the story lane.

## D09 Courting's steps

people/alison_sedman.json (D09 "Data"):
```json
{ "draws": ["a straight answer to a question she asked", "a promise kept", "help given to someone with less"],
  "cannot_abide": ["a public scene", "a lie found out"],
  "places_liked": [], "places_disliked": [], "present_likes": [],
  "src": "D09 rule 1 and story choice 5; first values from the system pass; regard 0.3, grudge 0.3, nerve 0.8, law 0.6 unchanged" }
```
The draws and cannot-abides are first values, not research; Alison's dials come from data and DUTY's "What this settles" (story people's law dials stay their casting sheets' values).

people/carol_ellis.json: the same five fields, empty today; owed by the story lane. src: D09 rule 5, story choice 2.

ties.json: rows gain a `kind`, with kind `courting`. src: D09 "Data"; FOUNDATION C.2 owes the kinds.

obligations.json: the walking-out promise is kind `promise`, due weekly. src: D09 rule 1; B.8.

label-table.json: an open point whether a kept appointment writes L07. src: D09 shortfall 4 and story choice 7.

tune.json:
```json
"courting": { "walk_out_regard": 0.38, "walk_out_good_outings": 3, "late_minutes": 15, "fright_fear_min": 0.035, "law_line": 1.2 }
```
src: D09 rules 1, 3 and 4. The quarter-hour lateness is courting v2 C4.3 (DESIGN-DRAFT-COURTING-v2-2026-11-28.md line 52); the 0.38, 0.035 and 1.2 are first values worked on paper (shortfall 3), not run in temper_sim. The 0.5 line in 3.2.8 point 3 goes.

map.json: the outing places exist; routines.json gives Alison's Tuesday and Thursday mornings. No new place rows. src: D09 "Data".

## D10 R08, the cause is said

tune.json:
```json
"r08": { "weight_min_cool_game_days": 3, "weight_min_label": 2 }
```
src: D10 rule 2; first values, read from 2.4.2's cooling days and B.3's labels.

FOUNDATION B.5 act list: one act kind `world` (weather, a dated town day), written by the deed writer. src: D10 rule 4; B.5 line 333 and TESTS.md D5.6 (line 136). No research.

The consequence_kinds table (D08's Data), with each kind's writing rule named (6.1.3's list and D10 rule 4's additions). src: D10 rules 4 and 5.

The data checker beside TESTS.md D5.6. src: D10 rule 4 and "Data".

line-situations.json: the cause said with a consequence, per consequence kind and speaker kind; the first line after a deed extends the existing after_deed situation. src: D10 rules 1 and 5.

## D11 R12 every person in one stated condition

tune.json:
```json
"hospital_days": {
  "bruise": 0, "split_knuckles": 0, "hurt_blunt": 0, "minor_cut_arm_leg": 0,
  "serious_blunt_head_torso": 3, "serious_arm_broken": 3, "serious_leg_broken": 14,
  "serious_stab_arm_leg": 3, "serious_stab_torso": 5, "serious_gunshot_arm_leg": 7,
  "critical_survived": 14, "cold_hurt": 0, "cold_serious": 3, "cold_critical": 7
},
"home_days": {
  "bruise": 0, "split_knuckles": 0, "hurt_blunt": 1, "minor_cut_arm_leg": 2,
  "serious_blunt_head_torso": 3, "serious_arm_broken": 0, "serious_leg_broken": 7,
  "serious_stab_arm_leg": 4, "serious_stab_torso": 7, "serious_gunshot_arm_leg": 7,
  "critical_survived": 7, "cold_hurt": 1, "cold_serious": 3, "cold_critical": 7
},
"hospital": { "cap_days": 14, "two_hurts_extra_days": 2, "discharge_hour": "10:00" }
```
src: D11 rule 1. The three existing prototype rows are bruise 0, broken_leg 14, badly 30 (data/tune.json); the 30 goes as outside 1.3.11's band. The `hurt_blunt` row's one home day is pending story choice 2, a change to a decided part. Every day count is judgement: ARM-LEG answer 5 (line 35) says time out of use is "not given", and no medical source for days in hospital by kind of injury was read (D11 shortfall 2). The knife wound's 5 is BLUEPRINT-11 line 590's, kept.

people records: the condition field of 2.14.2 (state, since, until, where, by whom, cause), with custody's where (station or remand prison) and next hearing. src: D11 rule 2; owed by stage 1 (shortfall 4); schemas.json has no condition field today.

ties.json: the kind field (kin, household, among others). src: D11 rule 3; FOUNDATION C.2 owes it.

map.json or places.json: a telephone flag on homes. src: D11 rule 3; owed, no research on which 1990 homes had a telephone.

rooms.json: lock-ups and sheds with their keys (exist in part). src: D11 rule 3; G17 rule 2.

police.json: the custody hours rows exist (window 6, wounding 8, robbery 12, killing 22; assault 6 chosen). "Assault 6" is D11 story choice 1; CUSTODY line 62 offers 6.7 or 8.2 and recommends 7.

seats.json: 2.14.2's table of seats, owed by stage 1. src: D11 "Data" and shortfall 4.

## D12 R13 every body is a few named people

data/bodies.json, one row per body (D12 rule 1 and "Data"):
```json
{ "id": "police", "name": "the police", "place": "police_station", "hours": "station always; CID 08:30 to 18:30 Monday to Friday; beats in three turns",
  "posts": [ { "post": "ds_carol_ellis", "seat_ref": "seats.ds_carol_ellis", "hours": "CID" }, { "post": "dc_graham_wardell", "seat_ref": "seats.dc_graham_wardell", "hours": "CID" }, { "post": "desk_officer", "seat_ref": "seats.desk_officer", "hours": "turns" }, { "post": "station_officer", "seat_ref": "seats.station_officer", "hours": "turns" }, { "post": "reviewing_inspector", "seat_ref": "seats.reviewing_inspector", "hours": "as called" } ],
  "want": "Ellis: one case joining the warehouse fire to the street's crimes", "fear": "the file back in its drawer",
  "procedure": [ { "step": "report", "post": "desk_officer", "clock_game_minutes": 0, "record_kind": "occurrence_book" } ],
  "capacity": 1, "channels": ["visit", "charge", "talk", "paper"], "stage": 2,
  "src": "D12 rule 1 and the table; police.json shift_roster; STORY-FRAME-2026-11-26.md lines 88 to 91" }
```
That row is drafted in full shape; the other stage 2 rows follow it:
```json
[
  { "id": "infirmary", "place": "infirmary", "hours": "always", "visiting": "14:00 to 16:00 and 19:00 to 20:00",
    "posts": ["ward_sister (name owed)", "casualty_doctor (name owed)", "sandra_newbould (night nurse)"], "capacity": "exempt", "stage": 2 },
  { "id": "insurer", "place": "off the map", "hours": "Monday to Friday 09:00 to 17:00 (first value)",
    "posts": ["loss_adjuster (name owed)", "claim_clerk (role)"], "stage": 2 },
  { "id": "fire_brigade", "place": "fire station off the map by the north edge", "hours": "always",
    "posts": ["officer_in_charge (name owed)", "crews (level 2, unnamed)"], "stage": 2 },
  { "id": "the_paper", "place": "the paper", "hours": "issues Tuesday and Friday, on sale 06:30",
    "posts": ["alison_sedman (reporter)", "editor (name owed)"], "stage": 2 },
  { "id": "magistrates_court", "place": "letter only", "hours": "sits Monday to Friday (first value)", "posts": [], "stage": 2 },
  { "id": "customs", "place": "customs", "hours": "Fenwick weekdays 08:30 to 16:30; counter hours chosen; a duty officer at night",
    "posts": ["douglas_fenwick", "rummage_pair (one proposed, one owed)", "kieran_rourke", "duty_officer"], "want": "books that match", "fear": "nothing", "stage": 2 }
]
```
src: D12's table and rule 8; BLUEPRINT-04 line 120 for Customs; STORY-FRAME-2026-11-26.md lines 88 to 91 for the wants and fears it holds. Wants and fears for the Infirmary, insurer, brigade and court are story calls (D12 story choice 9) and stay empty rather than invented. The Customs row's src is BLUEPRINT-04 line 120, which already designs it (Fenwick never reports; a duty officer comes out at night; it fears nothing).

letters-and-print.json: `paper.copy_deadline` 18:00 the day before issue. src: D12 rule 8 and the table; a new first value (2.4.5 says only "press day"). Insurer office hours (Monday to Friday 09:00 to 17:00) and court sitting hours are first values (shortfall 6).

seats.json rows for every post above, each with holder, stand-in, heir and heir's heir. src: D12 rule 6; 2.14.2 lines 1462 and 1591; owed, D11 names the file.

An insurance policy row for Iveson's yard (insurer, premises, cover, sum), not found in data. src: D12 shortfall 8 and Standard 7; no research.

New people rows when the story lane names them: the loss adjuster, the brigade's officer in charge, the Infirmary's ward sister, the Pilot's editor. src: D12 shortfall 5 and story choice 2.

## D13 R16 town-wide states

timetables.json, a `states` block, one row per state with eight fields (routes, crowds, light and sound, police strength, phones and radio, deadlines and routines, prices, dressing), each naming its key. Draft for the home Saturday and the market:
```json
"states": [
  { "id": "home_match", "when": "Saturday 27 October 1990, windows 14:30 to 15:00 and 17:00 to 17:30 (choice 4)",
    "scope": ["quay_road", "north_road", "quay_street"], "routes": "traffic_rhythm.match_bump (home only)",
    "crowds": "ev_match_1500, ev_match_1700, ev_match_walk_north (fixture home)",
    "light_and_sound": "crowd bed; result on the caff board 17:30", "police": "day beat at the ground 13:30 to 18:00",
    "phones_radio": "none", "deadlines": "named match-goers away 14:15 until back",
    "prices": "none", "dressing": "red and white hooped scarves", "src": "D13 rules 4 and 9; story choice 4" },
  { "id": "thursday_market", "when": "Thursday 18 and 25 October, 08:00 to 16:00",
    "crowds": "crowd.json thursday_market; ev_market_pitches", "police": "none", "src": "D13 rule 4; timetables.json market" }
]
```
src: D13 rules 1, 4, 9. The match windows, the police posting and the walk-home time are first values or open in story choice 4; no 1990 research on a football Saturday's effect (shortfall 2).

crowd.json: a `fixture` field ("home") on ev_match_1500, ev_match_1700 and ev_match_walk_north, so away Saturdays do not fire. src: D13 rule 9 (a).

timetables.json and crowd.json: one window reading; `traffic_rhythm.match_bump` limited to home Saturdays; one walk-home time; one Sunday morning service time (10:30, the owner's pick of 2 December) across places.json, crowd.json, routines.json and timetables.json; one Sunday-trading list. src: D13 rule 9 (b) to (e); story choice 4.

routines.json: home-match rows for the named match-goers (at least six, story choice 3). src: D13 rule 6.

police.json: a home-match note on shift_roster (first value). src: D13 rule 4 and story choice 2.

## D14 R19 every holding has a floor and a way back

data/losses.json, one row per loss with the fields of rule 1 (id, holding, lost_by, cost, floor, way_back, said_by, opens, ledger, part, stage), and a schema row in schemas.json. Draft of the stage 2 rows is D14 rule 4's table; LOSS-01 to LOSS-09. src: D14 rules 1 to 4. The car, fares, hours, friendship, rent, body, cash and standing costs come from their parts; the sums are left to 4b (D14 shortfall 1).

obligations.json: a lease row with its late count for LOSS-06; its line 79 says the rent is "not yet moved here". src: D14 "Data".

timetables.json: the rent updated to £45 a week by his decision 39; lines 25 and 868 still say £18 and Leonard Askew. src: D14 story choice 1; BLUEPRINT-12 line 534 and BLUEPRINT-11 C-558 line 446.

tune.json: a key for RT-17's week line (£20). src: D14 "Data"; the £20 is RT-17's own first value, in its text only.

STAGES.csv: move RT2-06's lot-car line (only) to stage 2. src: D14 story choice 3.

## Rows across designs

- The `seats.json` table is owed once and read by D11, D12 and D02's posts. src: 2.14.2 lines 1462 and 1591.
- The `consequence_kinds` table is owed once and read by D08 and D10. src: D08 rule 1, D10 rule 4.
- The `after_deed` situation is extended once and read by D07, D08 and D10. src: line-situations.json line 127.
- The evidence and statement rows D01, D02, D05 and D12 read are R05 records, not new tables. src: their Data sections.

## Research still needed, named not invented

- 1990 police station interiors: none found (D02 shortfall 1; production/research/british-policing-1988-1992/SUMMARY.md line 121).
- Hospital days by kind of injury: no source (D11 shortfall 2; ARM-LEG answer 5, line 35, says time out of use is not given).
- The 1990 mask law: not researched (D05 shortfall 3).
- The 1990 pawn interest rate and who may redeem: unverified (D04 shortfall 3 and 4; economy pass line 160).
- 1990 court hours, Saturday sittings and remand visiting rules: first values, unread beyond LH-07's Hansard (D06 shortfalls 3 and 4).
- 1990 fire response times and dock machinery: none (D03 shortfalls 2 to 4).
- The 1990 whistle, radio, pocketbook and warrant card: unverified (BEAT-KIT lines 8, 39 and 57 to 61).
- A football Saturday's effect on police, phones and buses in a 1990 port town: not researched (D13 shortfall 2).
- Insurer office hours and the adjuster's week: first values (D12 shortfall 6).
- The match's and the pool's thresholds, and the interview's exchange counts: design first values, to be measured in the build, not research gaps (D09 shortfalls 3 and 5; D01 shortfall 7; D10 shortfall 5; D07 shortfall 4).

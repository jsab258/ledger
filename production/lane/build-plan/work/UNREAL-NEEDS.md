# What each rule asks of Unreal

Written 30 Nov 2026 by a helper for the build-plan job, as his point of 25 Nov (20:57) asks: many rules carry needs for Unreal, faces, animation and clothing. One line per law, rule and candidate. The browser stages are not held back by this; Part B's ranking counts it.

Cost bands: none (data, saves, tests only); cheap (a prop, a sound, a UI panel, a state swap); medium (a few clips, a set piece, a variant set, one crowd behaviour); expensive (two-body contact animation, crowds reacting, layered clothing changes, effects that change whole buildings, anything with no reference yet).

References (short codes):
- KIM: the Kimodo two-body test, first Unreal-phase animation test (BLUEPRINT-05 5.2.7; his ruling of 25 Nov, advisor 379; C-507). Six two-body can-you moves, not yet named (GAP-720). Kimodo is not on the licence allowlist; no clip ships from it until it is. Generated clips are one body, 10 s at most, with foot skating. Fallbacks: warping or Epic samples, Mixamo, CMU.
- CLO: the clothing pipeline (BLUEPRINT-05 5.1.4 and 5.11 garment caps; CLOTHES.md; Kiln garments, skinned to the MetaHuman bodies in F:\LedgerTools\bodies; garments to F:\LedgerTools\garments). Four bodies exist, no crowd bodies (5.1.2).
- FACE: the face work (5.1.1 four faces frozen, eleven to cast in MetaHuman from approved sheets; 5.2.4 and 5.2.9 mouths, MetaHuman Animator test after KIM).
- CROWD: 5.1.5 crowd variety, 5.2.5 crowd and idle animation, 8.1.1 budget (70 people in full detail within 150 m, about 3.5 ms people).
- ANIM: other BLUEPRINT-05 animation parts (5.2.1 locomotion, 5.2.2 fights, 5.2.3 interaction, 5.2.6 body language of knowing, 5.2.8 reactions and falls).
- SND: SOUND-PLAN.md (SND-nn) and BLUEPRINT-05 5.5.
- ENV: BLUEPRINT-05 5.3 and 5.4 (kits, materials, light).
- UI: BLUEPRINT-06 and BLUEPRINT-08 8.4 (assists, AX-nn).
- TECH: TECH-PLAN.md and BLUEPRINT-08 (saves, data, budgets).
- none-ref: no project reference covers it; a reference must be found first.

## Top: the expensive ones and what they wait on

Expensive (12 in all: 7 general rules, 2 candidate rules, 2 fixes, 1 of the nine GTA VI candidates):
- G11 dress read by role (layered clothing, uniforms worn): waits on CLO (garment layers on the four bodies, constable's tunic and helmet, crowd bodies that do not exist).
- G13 objects found, lifted, planted (pocket lift and plant is two-body contact): waits on KIM.
- G15 police case (station interior, custody, arrest, parade): waits on KIM for the arrest and handling, CLO for uniforms, ENV for one station set.
- G17 holding a person (a held man walked beside Frank, hands on): waits on KIM.
- G18 fire (spreading, burnt states of buildings): waits on a fire reference nobody has named (none-ref); ENV state swaps.
- G19 body and deed table (every weapon, takedown, pulling a driver out, drowning, injuries that show days): waits on KIM, ANIM 5.2.2 and 5.2.8, CLO for blood and wear layers.
- G23 street routines that show their work (shutters, swept steps, bundles): waits on CROWD and a prop-animation list per routine.
- R11 every search has a scope (pat-down of a person, a car, a room): waits on KIM for the person search.
- R16 town-wide states (match crowd, Bonfire Night, lights, power cut): waits on CROWD, ENV light states and SND-12/13.
- F13 body disposal as acts (carrying, burying, water): waits on KIM.
- F17 soft-edge hand acts (a touch, a lift, a bump): waits on KIM.
- GTA VI: townspeople visibly differing in height, build and age: waits on CLO (every garment fitted to more than four bodies) and CROWD, FACE (more cast faces).

A car bump becoming a row (GV3) stays medium while no shove is kept; it becomes expensive if one is.

Main waits, in order: (1) KIM, including the allowlist reading and the six moves being named; (2) CLO on more bodies (crowd bodies and body variety), then layers (coat on and off, uniforms); (3) FACE, eleven faces to cast and MetaHuman Animator after KIM; (4) CROWD behaviours (reacting crowds, routines) against the 70-person budget; (5) fire and weather effects, which have no reference named yet.

## The eight laws

| id | name | Unreal need | cost | reference |
|---|---|---|---|---|
| L1 | Knowing | Witnesses show what they saw: head turns, pointing, a walk to find a constable, a face that goes still; sight and sound rendered by the same rule, sound shown on the quiet street | medium | ANIM 5.2.6, SND-13, SND-26 |
| L2 | Things | Effects by body zone need hit, stagger and fall clips per zone, readable injury marks on face and clothes; stealth reads from sight cones, no extra art; text on objects (timetables, prices) as small textures per place | medium | ANIM 5.2.2, 5.2.8, CLO |
| L3 | People | Ties and traits show in behaviour: full routines for named people, lighter crowd behaviour; each of the fifteen faces cast and distinct | medium | FACE 5.1.1, CROWD 5.2.5, 8.1.1 |
| L4 | Exchange | Every talk act (offer, threat, lie, bluff) needs a gesture and face set for live and prepared lines; money shown as 1990 notes and coins props | medium | FACE 5.2.4, 5.2.9, ANIM 5.2.3 |
| L5 | Time | Saves and restarts only; one save thumbnail; nothing physical | none | TECH 8.2, AX-07 |
| L6 | Recovery | Failure outcomes shown by what the world keeps (a bandaged Frank, a lost car gone from its spot); no new animation | cheap | ENV 5.3, CLO |
| L7 | Story | Three routes per beat means three staged versions of each scene (force, talk, stealth), the quiet ones written first | medium | ANIM 5.2.3, 5.2.6, BLUEPRINT-03 |
| L8 | The player | The town's reading of Frank shows in how people stand, greet or avoid him; no art beyond line variants | cheap | ANIM 5.2.6, FACE |

## General rules G01 to G32

| id | name | Unreal need | cost | reference |
|---|---|---|---|---|
| G01 | Frank as a source of talk | Voiced lines for told facts and a pass-it-on gesture; nothing new in the body | cheap | SND, FACE 5.2.9 |
| G02 | Overheard talk comes from what people hold | Spatialised overheard speech at benches, bus stops, the caff; mouths for live lines; a lowered murmur so the words carry | medium | SND-12, SND-24, FACE 5.2.9 |
| G03 | Every claim weighed against what the hearer holds | Interview-room speech and doubting faces; no extra assets | cheap | FACE 5.2.4 |
| G04 | One ledger of favours, debts, payments, bribes | Hand-over of cash and small items, tick book and envelope props | cheap | ANIM 5.2.3, KIM (hand-to-hand only if shown close) |
| G05 | Hooks and leverage from held facts | Letter, photograph and dispatch-book props readable in the Ledger; no sexual imagery (canon) | cheap | UI, ENV |
| G06 | Courting by the dials, women only | Walking out side by side, a doorstep scene, a call; no touching beyond walking; her face cast and distinct | medium | FACE 5.1.1, ANIM 5.2.3 |
| G07 | Regard moves by deeds, kindness and amends | Small-kindness gestures (a cigarette offered, a tea set down, a lift); read through face and stance | cheap | ANIM 5.2.3, 5.2.6 |
| G08 | Ties as data: who gathers, who steps in | Gatherings (wake, funeral, month's mind, street collection) need grouped mourners in formal dress and a group-arrival routine; someone chasing a snatcher | medium | CROWD 5.2.5, CLO |
| G09 | Everyone holds a past and a routine | Content in casting sheets; a habit shown by a weekly spot and idle clip | cheap | CROWD 5.2.5 |
| G10 | Rivals and crew act by the same rules | Crew on a job holding, freezing, skimming, going too far: a clip set per crewman temper | medium | ANIM 5.2.2, 5.2.6 |
| G11 | Dress, marks and descriptions read by place and role | Garment layers (donkey jacket, good suit, uniform worn by Frank), a change of coat or cap sheds slots; uniforms must be wearable and checkable on more bodies; marks (height, walk, plate, dent) as readable variants | expensive | CLO 5.1.4, 5.1.2 (no crowd bodies), 5.1.5 |
| G12 | One sight and sound map for every watcher | Lamps, power cut, net curtains, wet street, footwear by surface, alarms and lures by reach | medium | ENV 5.4, SND-05 to SND-07, SND-13 |
| G13 | Objects carry owners and facts, and are found | Lift, plant, drop and find as one verb: two-body pocket contact, held objects in the hand, a dropped glove, a body; trace marks (shoe prints washed by rain) | expensive | KIM, ANIM 5.2.3, ENV 5.3.3 |
| G14 | Doors, locks, hiding places, set routes | Door and lock props with open, forced and locked states; hide spots; climb and drop-in as set clips (no roof routes, decision 22) | medium | ANIM 5.2.1, SND-18 |
| G15 | The police case as one visible ladder | A front counter, one interview room, one cell; custody handling, parade, observation posts with a world sign; officers in uniform | expensive | KIM, CLO, ENV, BLUEPRINT-05 5.1.4 |
| G16 | Officers are townspeople under one rule set | Off-duty officers in ordinary clothes and in uniform; a constable's tunic and helmet that Frank can wear (decision 13); a nurse reading a wound | medium | CLO, FACE |
| G17 | Holding a person as one state | A held man walked beside Frank (hand on arm), a locked room for one night, nothing shown tied | expensive | KIM |
| G18 | Fire as one spreading, witnessed, investigated deed | Fire and smoke effects that spread through rooms, terraces, cars and sheds; burnt and boarded building states; brigade arrival; smell shown by people's reactions | expensive | none-ref (fire effects), ENV 5.3, SND |
| G19 | One body and deed table for every harm | Every weapon's hit, takedown, shove, pulling a driver out, drowning, falls; injuries that show their days on face and clothes; broken phone box, lamp, window states; fight outcome seen by watchers | expensive | KIM, ANIM 5.2.2, 5.2.8, SND-19, CLO |
| G20 | The firm and every business by their name, week and people | The cab and fare passengers (sitting, hailing), the radio, business changing hands (a changed sign, a new owner at the till), money as 1990 objects | medium | ANIM 5.2.3, ENV, SND-08 to SND-11 |
| G21 | Places beyond the map stay off it | Letters, calls and addresses only; one bailiff's knock | cheap | UI, SND |
| G22 | Story beats read what already happened, with fallbacks | Each fallback holder needs a cast face and clothes; scenes staged for the fallback | medium | FACE 5.1.1, CLO |
| G23 | The street keeps real routines with real ends | Every routine step shows its work (shutters, swept step, bundles sorted); rain sends people to shelter; props change by date; Christmas lights on | expensive | CROWD 5.2.5, ENV 5.3, 5.4 |
| G24 | Assists change input or pace, never the rules | Captions with who, where and how; sound shown with its side; text sizes; motion switches; warnings before violent scenes | medium | UI AX-01 to AX-11, SND-26 |
| G25 | Three routes through every job and beat | Three staged versions per beat; the quiet routes written first; a go-between's face | medium | ANIM 5.2.3, BLUEPRINT-03 |
| G26 | Reputation is the town's reading of Frank | Line variants in the five heaviest scenes; stance and greeting differences | cheap | FACE, ANIM 5.2.6 |
| G27 | The town adapts; nothing dominates | Owners add a lock, a dog, a man sleeping in: door, lock and dog props; a constable walking by more; shops shut early | medium | ENV, ANIM 5.2.1, SND |
| G28 | Whole arc paced and measured per style | Measurement only | none | TECH |
| G29 | Every ending walked by each pure style | Measurement only | none | TECH |
| G30 | A second run is the same people in a fresh week | Weather and crowd draws, scene draws; no new assets | cheap | ENV 5.4, CROWD |
| G31 | Every run accounted for, in the town and the close | The close: two to four minutes, up to five voices; last-state shots of people | medium | FACE 5.2.9, SND-24 |
| G32 | Difficulty rises by stakes and circumstance | Numbers only | none | TECH |

## Candidate rules R01 to R23 (and C13)

| id | name | Unreal need | cost | reference |
|---|---|---|---|---|
| R01 | Talk voices the store and never writes it | Voiced lines with written fallback; mouths follow the voice; a late line falls back to the written one | medium | FACE 5.2.9, BLUEPRINT-08 8.6 |
| R02 | Every telling is the teller's choice | Lie, shade, withhold shown by face and stance; confessional-seal scene staging | cheap | FACE, ANIM 5.2.6 |
| R03 | Independent seers count once | Data only | none | TECH |
| R04 | A true fact Frank had no way to hold is weighed for its source | A doubtful look and a line | cheap | FACE |
| R05 | A record is a holder | Debt book, fare book, pocketbook, register as props that can be read in the Ledger | cheap | ENV, UI |
| R06 | A message is a carried thing | Letters, notes, phone calls as props and sounds; a phone box that rings | cheap | SND, ENV |
| R07 | A witness budget | Crowd cover thins what each catches; a few kept faces for a crowd version; crowd reaction within the 70-person budget | medium | CROWD 5.2.5, 8.1.1 |
| R08 | The cause is said for the whole game | A person's line says the cause; Ledger text | cheap | UI, FACE |
| R09 | Leads for every thread | Ledger page only | none | UI |
| R10 | Cash is a thing as well as a sum | Notes and coins as props that drop, hide, lift, are counted and found; tin and wad variants | cheap | ENV, KIM (only if lifted from a person) |
| R11 | Every search has a scope | Search of a person (pat-down, two-body), a car (boot, glove box), a room and a yard; finds shown by sight | expensive | KIM, ANIM 5.2.3 |
| R12 | Every person is in one stated condition | Hurt at home, in hospital (a ward set), held, in custody, hiding, gone: bandages and slings on the body, bed-bound clips, a hospital room | medium | CLO (wound layers), ENV, ANIM 5.2.8 |
| R13 | Every body is a few named people | Institutions' named people in uniform or office dress with their own faces; letters and visits only | medium | FACE 5.1.1, CLO |
| R14 | Obligations change hands by a stated act | Papers and a handshake; data | cheap | UI, ENV |
| R15 | One order when claims collide | Data; a person seen deciding (a pause, a turn) | none | TECH |
| R16 | Town-wide states state their effects | Market day, match, Bonfire Night, Remembrance Sunday, the lights, a power cut: each changes crowds, light, sound and dressing | expensive | CROWD, ENV 5.4, SND-12, SND-13 |
| R17 | Every expected act has a due time | A man missing at his post; a creditor's visit; a word at the door | cheap | ANIM 5.2.3, SND |
| R18 | Same save and same acts give the same world | Fixed order of events in Unreal; seeded animation picks; no physical asset | none | TECH |
| R19 | Every holding has a floor and a way back | Losing a car, flat or front shows as an empty space or a changed shop; one table | cheap | ENV |
| R20 | Every typed line is read as at most one act | Typed input and a patient-running-out line; no art | none | UI, FACE |
| R21 | Content is held by meaning | A reader screens generated lines; nothing physical | none | BLUEPRINT-08 8.8 |
| R22 | The record | Logs and replay only | none | TECH |
| R23 | Saves carry held state across versions | Save converter only; story and scenes walked again | none | TECH 8.2, BLUEPRINT-10 |
| C13 | Speech input (deferred) | Microphone capture and a reader; no art | none | BLUEPRINT-08 8.6 |

## Candidate fixes that add a physical need

Only fixes that add something to build or animate are listed; the rest of BF, NF, EV, F, X, FX and SE are data, text or tests (none). Groups judged: BF01 to BF23, NF01 to NF09, EV1 to EV9, F01 to F40, X-1 to X-11, FX1 to FX9, SE1 to SE9.

| id | name | Unreal need | cost | reference |
|---|---|---|---|---|
| BF08 | A strike while driving first stops the car | A driver struck in the seat: car braking, the in-car hit, a person pulled out | medium | ANIM 5.2.2, SND-08 to SND-11 |
| BF09 | The map marks diggable ground; a body indoors smells in four days | Diggable-ground decal, a digging clip, a smell shown by people's reactions | medium | ENV, ANIM 5.2.1, SND |
| BF16 | Burnt buildings boarded, then rebuilt | Three building states (burnt, boarded, rebuilt) per building a fire can reach | medium | ENV 5.3 (follows G18) |
| BF17 | The Ledger is an object; a new book keeps what Frank recalls | A book prop on the table and in the hand; UI page | cheap | UI, ENV |
| BF19 | A business Frank starts is a front with man, stock and week | A shop front dressed as his own, a man at the counter, stock props | medium | ENV 5.3.4, CLO |
| EV9 | The Money page opens with three lines | UI only | cheap | UI |
| X-1 | Two tins; one at the office, the flat a stash | Two tin props and hide spots | cheap | ENV |
| F13 | Body disposal as acts | Carrying, dragging, loading a boot, burying, water: heavy two-body animation, a body prop | expensive | KIM, ANIM 5.2.8 |
| F17 | Soft-edge hand acts | A touch, a lift, a nudge, a hand on a shoulder between two bodies | expensive | KIM |
| F26 | Talk with several | A small group in conversation, turn-taking gaze and gestures | medium | ANIM 5.2.3, FACE 5.2.9 |
| F30 | One water-edge rule | Edge of the quay: a fall in, a pull out, a body in water; water interaction effects | medium | ENV, ANIM 5.2.8, SND-15 |
| F31 | A destroyed step and public mending | Broken-step states and a repair crew at work | cheap | ENV 5.3 |
| F32 | Books as objects and records | Books and papers as props readable in the Ledger | cheap | ENV, UI |
| BF23 | Divers search where the inquiry's facts point | Divers and a boat at the dock; a search in water | medium | ENV, ANIM, SND-15 |
| FX6 | The street answers for a silent Frank | The crowd goes quiet and watches or speaks for him | medium | CROWD, SND-13 |

## The nine GTA VI candidates

| id | name | Unreal need | cost | reference |
|---|---|---|---|---|
| GV1 | Hearing a shout or scuffle and going to find it | A shout sound with a side shown (UI); people near turn their heads, walk to the sound, a scuffle staged for them to find | medium | SND-13, SND-26, ANIM 5.2.6, CROWD |
| GV2 | Townspeople visibly differing in height, build and age | More bodies than the four now made (short, tall, heavy, thin, old), every garment refitted to each, aged faces, hair variants, walk cycles per build | expensive | CLO 5.1.2, 5.1.5, FACE 5.1.1, 5.11 caps |
| GV3 | A small bump between cars turning into a row at the roadside | Two cars with a dent state, two drivers out and arguing (gestures and shouted lines), a gathering of watchers; no shoving kept, else expensive | medium | ANIM 5.2.3, SND-10, SND-14, CROWD |
| GV4 | A weather or shipping forecast to plan a job around | A forecast on radio, a notice at the dock office, three weathers as already planned | cheap | SND-23, ENV 5.4, UI |
| GV5 | Cramped lanes | Narrow-lane kit pieces, vehicles that scrape and jam, passers pressing to the wall; sightlines kept closed | medium | ENV 5.3.1, BLUEPRINT-05 5.11 street kit, SND-10 |
| GV6 | Forcing a safe fast and loud against opening it slowly | One safe prop with fast (levering, hammering) and slow (listening, turning) interactions, noise by reach, a dented-door state | medium | ANIM 5.2.3, SND-18, ENV |
| GV7 | A haul limited by what a boot or van holds | Boot and van load volumes with prop crates, bags and bundles that show in the car; loading and carrying clips; the car sits lower | medium | ANIM 5.2.3, ENV, BLUEPRINT-05 5.5.5 |
| GV8 | Cars with alarms or steering locks harder to take | Alarm sound and flashing lamps (period-plausible, not all 1990 cars had them), a steering-lock prop and a forcing clip | cheap | SND-10, SND-18, ANIM 5.2.3 |
| GV9 | One of the crew driving the getaway | A crewman at the wheel (seat, driving and waiting clips), Frank in the passenger or rear seat, the car's AI driving to a place and timing | medium | ANIM 5.2.1, SND-08 to SND-11, CLO |

## Totals

Expensive: 12 rows (G11, G13, G15, G17, G18, G19, G23, R11, R16, F13, F17, GV2). Medium, cheap and none counts can be taken from the tables.

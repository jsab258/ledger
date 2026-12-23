# The whole of LEDGER: what was meant for Unreal, and what is true today

Written 22 December 2026, late evening, for the reassessment (steps 1 to 4). Facts only. No way forward is named here.

## One page

**What the plan was.** The browser game was a light prototype to prove rules and story. Unreal would make it look and move like a real game, in 2027. In the design book, 52 of 526 parts are marked "Unreal work": people, clothes, hair, movement, light, wet streets, cars, buildings, speed, packaging.

**What is true today.** Of those 52 parts, 30 now run in a browser on your PC. 13 hold up. 17 run but are not good enough yet. 7 more, the wider town and its rooms, stood as rough shapes in our November version. Neither game has them today. Four exist only in Unreal: spoken voices, two kinds of talking face, and the finished package. 8 are only on paper. 3 were never tried. Most of this moved in one night and day, in the driving build.

So the lines do blur, but unevenly.
- **Crossed over:** streets, surfaces, cars, crashes, damp ground, smoke and debris, people jumping clear, traffic. You called it "easily the best piece of work we've ever produced".
- **Crossed over, but weak:** bodies, hair, clothes, the way people move, doors and seats. These are your complaints of tonight. In Unreal you passed the everyday walk, not the rest.
- **Not crossed:** voices, talking faces, live talk, two men touching each other. Rain that comes and goes, and a proper night, exist only half made.

**Two halves that have never met.** The driving build has the picture and no depth: no memory, no story, no crime, no saving. Our own game has rules, memory, saving and a story on paper, and a weak picture. No piece of one is in the other. I found one time you played the depth half: 18 November, its first version. That afternoon you wrote "we don't want a gossip simulator". You have not played its crime, police, fights or story.

**Furthest from your goal of 13:35:** talking people with real voices; people's bodies and movement; fights; the size of the town; story and police as played.

**What changed.** The jump came with Opus 5.6 and one long run, but which ingredient did it is not known. MetaHumans may leave Unreal; we read that rule rightly only yesterday. Unreal 5.9 is out and we never opened it. So nobody knows how fast we would be there today.

**What we must not guess:**
1. Does everything fit at once in the browser?
2. How good and how fast would we be in Unreal 5.9 now?
3. What can be carried from the browser into Unreal, and at what cost?
4. Do the two halves join?
5. Is the depth fun when you play it now?

The first can be measured on your PC Wednesday. The third and fourth can start in the cloud tonight. The fifth needs half an hour of you. The second cannot be settled before Thursday. Testing it breaks your rule of this morning (no Unreal while the prototype is made), so it needs your word.

## How to read the sources

| Short name | File |
|---|---|
| BP03 to BP11 | production/lane/blueprint/BLUEPRINT-03 to 11, first written 23 Nov 2026 |
| RUL | RULINGS.md, branch lane-2026-11 |
| A, B, C | production/lane/advisor/what-we-have/A-people.md, B-place-and-machine.md, C-talk-story-town-ui.md (22 Dec) |
| PLAY | production/lane/advisor/after-play-2026-12-22/PLAY-NOTES.md (his words after playing) |
| UIB | production/research/lane/UNREAL-IN-THE-BROWSER-2026-12-22.md (facts only) |
| NOTES, TARGETS, CREDITS | the driving build, C:\Users\Jafar\driving; read as he played it (code last changed 20:52, notes 21:00) |
| P1 to P14 | the AI players' reports there, plays/p1 to p14/REPORT.md |
| CLO | the clothes run's REPORT.md, C:\Users\Jafar\clothes |
| STATE, PROGRESS | build/STATE.json and build/PROGRESS.md, branch stage-1-build |
| CHECK-1, CHECK-2 | production/lane/ONE-SHOT-CHECK-1 and -2 (20 Nov) |
| map.js, INVENTORY | src/map.js on stage-1-build (the November version's map); production/lane/blueprint/INVENTORY.md |
| NEEDS | production/lane/build-plan/work/UNREAL-NEEDS.md (30 Nov) |
| CHK | production/lane/blueprint/checklist-check/CHECKLIST-VS-BLUEPRINT.md (23 Nov) |
| BO | production/lane/synthesis/BUILD-ORDER.md (18 Nov) |
| PORTING | production/lane/ONE-SHOT-PORTING.md (20 Nov) |
| JUDGING | production/lane/blueprint/look/F01-fable-quay-street/JUDGING.md, stage-1-build |
| TECH | production/lane/blueprint/TECH-PLAN.md (23 Nov) |
| COM | production/lane/advisor/ADVISOR-COMMITMENTS.md |
| FIELD | production/research/lane/OPUS-5-6-FIELD-2026-12-22.md and VOICES-STORY-UI-FIELD-2026-12-22.md |

A number after a colon is the line. "The hourly build" is our browser game on stage-1-build. "The November version" or "20 November version" is the older browser game (first played 18 Nov). "The driving run" or "driving build" is the one he played tonight. AI players judged pictures, never sound or feel.

# Part 1. The split as planned, and as it stands

**The sentence behind the split, by date**
- 10 Sep: Unreal is the engine (canon.md, OPEN 1).
- 18 Nov: "A system enters Unreal only after its round has passed its rules ... and he has played it once. What carries over is behaviour ... never the browser's own settings" (BO:110). Looks, sound and camera are "not browser work" (BO:115).
- 20 Nov: light, reflections, wet streets and hair are "the Unreal bar, not the browser's" (production/research/lane/gtavi/YARDSTICK.md, Y5.1). 21 Nov: no Unreal work until the prototype is done (BP09:15).
- 23 Nov: the design book marks 52 of 526 parts "outside: Unreal-only work (looks, engine, performance)" (BLUEPRINT.md:37 and its chapter table).
- 1 Dec: the book adds browser methods for wetness, light, rain and night (BP05:541 to 828), marked as ideas for Unreal, whose code does not carry over.
- 7 Dec, his words: "we have a full year for UE. prototype will be done by eoy" (DECISIONS.md:592). The advisor that night: "MetaHuman, Kiln clothes, strand hair and full animation are the Unreal year" (COM:91).
- 22 Dec: the look is made in the browser now (RUL:54). His words 12:37: "the browser game was meant as a light prototype before we buold properly in UE. But that can change."

**What the last column's words mean.** RUNS IN BROWSER: shown running, and no serious fault stands against it. RUNS, WEAK: shown running, and he, an AI player or our own judge found it not good enough. RAN ROUGH, NOVEMBER: stood in plain shapes in the browser version of 18 to 20 November, on an older map, and can be reached in neither of today's builds. FAILED IN BROWSER: tried there and set aside, or refused. ONLY IN UNREAL: shown running there and never tried in a browser. PAPER: designed, or data, or tested outside a game. NEVER TRIED: nothing running anywhere.

**The count.** 81 lines. A star marks the 52 parts the design book gave to Unreal.

| | Runs in browser | Runs, weak | Ran rough, November | Failed in browser | Only in Unreal | Paper | Never tried |
|---|---|---|---|---|---|---|---|
| The 52 parts | 13 | 17 | 7 | 0 | 4 | 8 | 3 |
| All 81 lines | 19 | 21 | 8 | 2 | 5 | 20 | 6 |

The sorting is mine, from the evidence in the last column. The line between "runs" and "weak" is a reading, not a measurement.

**People**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 1* | Faces (four approved, eleven to cast) | BP05:16, BP05:19 (23 Nov) | RUNS, WEAK | Driving run: Frank L1 and six walkers built from our own cast: walker 3 has Ron's approved face, walker 4 Darren's, walkers 1, 5 and 6 Sheila's or mixes of it (make_people.py:32 to 50). His words: "almost metahuman level" (11:40), "face ok" (PLAY:8). Last AI player: "smooth plastic skin, dead eyes" (P14, fault 5). The other eleven: text only. |
| 2* | Bodies | BP05:24, BP05:27 (23 Nov) | RUNS, WEAK | Seven bodies walk in the browser, about 30,000 triangles each (UIB:6). His words: "body bad" (PLAY:8). 33 export folders exist (UIB:7). |
| 3* | Hair (strands) | BP05:31, BP05:34 (23 Nov); RUL:67 | RUNS, WEAK | Driving run uses flat hair cards, not strands (frank/README.md:15; make_people.py:9). AI players: "a painted cap", "a smooth helmet" (P11 fault 18, P10 fault 8). Strands only in Unreal, and no hair ever passed his list (A:190). |
| 4* | Clothes | BP05:40, BP05:43 (23 Nov); RUL:74 | RUNS, WEAK | In the driving run they hold at about four metres (A:220). The clothes run, a test page in Chrome: 8 of 8 beat the old ones, the photograph spotted every time (CLO:5). His words: "Better than anything we've had so far but not convincing" (PLAY:17). Not yet in the game (CLO:38). |
| 5* | Crowd variety | BP05:49, BP05:52 (23 Nov) | RUNS, WEAK | Six outfits give 25 looks on six bodies (A:220). No repeat rule. The look of the crowd was not judged by him apart from "body bad". |
| 6* | One complete person who walks, sits, turns and talks | BP03:256 (23 Nov); PLAN phase 1 | RUNS, WEAK | Unreal, 9 Nov: NOT MET (A:253). Browser: Frank walks, carries, drives; he does not talk. His verdict: body and animations bad (PLAY:8 to 11). |

**Movement**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 7* | Everyday walk, run, start, stop, turn (motion matching) | BP05:65, BP05:68 (23 Nov); RUL:81 | RUNS, WEAK | Browser: about thirty library clips chosen by rules. Feet: under 1 cm in 28 of 30 kinds of movement (TARGETS G7). His words: "running animation glitchy", "backwards: he turns round and walks forward" (PLAY:9, 10). Motion matching itself: only in Unreal, passed by his eye 26 Oct (A:20). |
| 8* | Fight animation | BP05:72, BP05:75 (23 Nov) | RUNS, WEAK | Only in the hourly build's ring: two punches, a push, two hits, one fall (A:163). Machine checks green 22 Dec. Not seen by him (A:154). |
| 9* | Hands on things: doors, sitting, carrying, cars | BP05:79, BP05:82 (23 Nov) | RUNS, WEAK | Browser: box lifted, carried, put in the boot; in and out by both car doors; hands on the wheel within 1 cm (TARGETS E1, G8). His words: "animations bad (entering car, steering etc)" (PLAY:11). Chairs and house doors: only tried in Unreal (A:94, A:102). |
| 10* | Faces and mouths for prepared lines | BP05:86, BP05:89 (23 Nov) | ONLY IN UNREAL | Unreal, on since 2 Oct (C:43). He refused the films of 1 Oct (C:42). Browser faces have jaw, eyes, blink and brow, no speech (UIB:6; skins.js:28). |
| 11* | Live-talk faces | BP05:127, BP05:130 (23 Nov) | ONLY IN UNREAL | Unreal: mouth follows loudness (C:43). Never tried in the browser (C:45). |
| 12* | Idles and crowd movement | BP05:94, BP05:97 (23 Nov) | RUNS, WEAK | Browser: Frank breathes, changes legs, hands in pockets (NOTES:80); sixteen walkers step aside, greet, jump clear. AI player: "the same fidget every time" (P13 fault 11). Cafe guests sit still (NOTES:20). |
| 13* | Where clips come from; the two-body test with Kimodo | BP05:111, BP05:114 (25 Nov); RUL:57 | PAPER | Kimodo made three one-man clips on his PC, 30 Nov, put on Frank in Blender only (A:61 to 65). Two bodies: not tested in any engine (A:123). |
| 14* | Reactions and falls | BP05:120, BP05:123 (23 Nov) | RUNS IN BROWSER | Driving run: 40 of 40 jump clear with 1.5 s warning; 20 of 20 hit are up within 8 s (TARGETS H7). He loves it: "people reacting and jumping out of the way" (PLAY:3). Weak: with less warning 27 of 58 are hit (NOTES:20). The last mends unseen by any player. |
| 15 | Two men touching: hold, choke, search, pull from a car | RUL:57 (25 to 27 Nov); NEEDS:21 to 33 | FAILED IN BROWSER | Hourly build's ring: in the choke Frank's arm is nowhere near the neck, the man falls through his legs (A:120). |
| 16 | Backing away and sidestepping | CHK A06.07, A06.08 (23 Nov) | NEVER TRIED | Never built. In the driving run he turns round instead, and Jafar named it a fault (PLAY:9). |
| 17 | Stairs and uneven steps | CHK A09.04, A09.05 (23 Nov) | NEVER TRIED | No test on a stair found in any engine (A:39). |

**Place**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 18* | Quay Street | BP04:18 (23 Nov); RUL:49 | RUNS, WEAK | Twice in the browser. Hourly build: from our own map, judged 2 to 3 of 10 beside Saltline on 14 Dec, before its last rework (JUDGING.md). Driving run: loved, but its street plan is its own: Albion Street, Chapel Hill and Custom House Hill are not in our map (docs/briefs/WORLD.md; map.json). Unreal: one 48 m street (B:11). |
| 19* | The rest of the Hook | BP04:28 (23 Nov) | RAN ROUGH, NOVEMBER | November version: a rough town on an older map, about 290 by 340 m, 57 buildings (map.js:6; INVENTORY:41). The hourly build replaced it on 9 Dec with Quay Street from our true map, plus a few houses that close the view (PROGRESS:32, 35). The rest of the true map is data: 187 plots, 201 doors. Step C7b not started (STATE). |
| 20* | Rules for building streets | BP04:59 (23 Nov) | PAPER | Written. The driving run used its own brief. |
| 21* | Ferry landing and quay | BP04:95 (23 Nov) | RUNS, WEAK | Hourly build: Frank walks off the ferry there (step A4). Judge: "an empty, flat brown deck" (JUDGING.md, P1). A better one lies unmerged on look-1-exp. |
| 22* | Basin, fish dock, cold stores | BP04:105 (23 Nov) | RAN ROUGH, NOVEMBER | November version: a fish dock with one shed (map.js:62, 251), no basin, no cold stores. The driving run shows a harbour as a backdrop of its own design. |
| 23* | Dock gate, customs, Harbour Board | BP04:115 (23 Nov) | RAN ROUGH, NOVEMBER | November version: the Harbour Office, outside and one plain room (map.js:658). No gate. The rest is data. |
| 24* | Mickey's office and yard | BP04:148 (23 Nov); RUL:61 | RUNS, WEAK | Hourly build: the office with Sheila in it (step A5). Driving run: a yard and workshop of its own design; no room can be entered there (B:36). Unreal: office passed packaged 4 Nov (B:33). |
| 25* | The flat above | BP04:157 (23 Nov) | RAN ROUGH, NOVEMBER | November version: a plain room where he sleeps (map.js:682; CHECK-2:56). In the true map it is data. |
| 26* | Shops and workplaces | BP04:170 (23 Nov) | RUNS, WEAK | Unreal: seven fronts with rooms as pictures behind glass (B:12, B:31). Driving run: shop windows with rooms behind them; none can be entered. November version: twelve plain rooms to walk into, from the caff to the pawn shop; locked in the hourly build since 17 Dec (PROGRESS:95). His word on Rita's window in Unreal: "the best thing on the page" (B:33). |
| 27* | Homes | BP04:179 (23 Nov) | RAN ROUGH, NOVEMBER | November version: one, Ada's front room (map.js:669). The rest is data. |
| 28* | Iveson's yard | BP04:188 (23 Nov) | RAN ROUGH, NOVEMBER | November version: a walled yard with scrap heaps and a closed cabin (map.js:29, 244, 325). |
| 29* | Chapel and hall | BP04:196 (23 Nov) | RAN ROUGH, NOVEMBER | November version: the chapel, outside and one plain room (map.js:638). No hall. |
| 30* | Police station | BP04:205 (23 Nov) | PAPER | Design lies on pc2/stage2-design, agreed by nobody yet (C:132). |
| 31* | Where a beaten Frank wakes | BP04:213 (23 Nov) | PAPER | Data only. |
| 32* | Props and street furniture | BP04:242 (23 Nov) | RUNS IN BROWSER | Driving run: posts lean and stay leaning, bins and crates fly, wires shake. Praised by the last three AI players. Weak: benches slide (P5 fault 14, early build). |
| 33* | Parked cars | BP04:276 (23 Nov); RUL:10 | RUNS IN BROWSER | Driving run: they stand along the streets, can be shoved and dented (TARGETS H2). Unreal has outlines only (B:65). |
| 34* | Car designs | BP04:289 (23 Nov) | RUNS IN BROWSER | Driving run: the cab outside and inside, five other cars. He loves "rust, dirt, paint" (PLAY:3). |
| 35* | Working vehicles | BP04:297 (23 Nov) | PAPER | One van in the driving run. Bus, police car, ambulance: none drawn at this level. |
| 36 | Traffic, "in the friends' build", then "with the first town" | RUL:10 (17 Nov); BO:121 (18 Nov) | RUNS IN BROWSER | Driving run: cars drive, stop, give way, get round a parked cab (NOTES:78, P13). Never in Unreal. |
| 37 | Driving at AAA quality, "the end state, costed first" | RUL:10 (17 Nov); BO:121 (18 Nov) | RUNS, WEAK | Never in Unreal. Driving run: 57 rows measured and nearly all marked met. He played: "easily the best piece of work we've ever produced", and named wrong wheels, slowing, jerking and a wide turn (PLAY:6 to 15). |
| 38 | Size of the town: ten street lengths, then the Hook | PLAN phase 5 (5 Oct); BP08:23 | RAN ROUGH, NOVEMBER | Unreal: ten lengths at 14 ms with nobody in them (BP08:19). November version: about 290 by 340 m in rough shapes. Today's builds: one street, one block. AI player on the driving run: "one block, and I had seen most of it in seven minutes" (P12). |

**Light, weather and surfaces**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 39* | Building kits | BP05:139, BP05:142 (23 Nov) | RUNS IN BROWSER | Driving run: terraces, shops, yard, viaduct made by script from photo scans. His words: "overall visual quality" (PLAY:3). |
| 40* | Materials and wear | BP05:147, BP05:150 (23 Nov) | RUNS IN BROWSER | Driving run: he loves the details, "rust, dirt, paint" (PLAY:3). Known: "washing too smooth" (NOTES:24). |
| 41* | Wet street | BP05:157, BP05:160 (23 Nov); RUL:49 | RUNS IN BROWSER | Driving run: damp ground after rain, puddles, a road and harbour that mirror. Praised by the last three AI players. Weak: puddles at the kerb "like brown rags" (P12). Unreal: a wet street too (B:22). |
| 42 | Rain, soaking, drying, dry spells | BP05:157 (5 Oct ruling); RUL:53 | FAILED IN BROWSER | Step C6 failed its one full check (the yard looked dry in full rain) and was set aside after 249 builder minutes (STATE). A thin rain runs in the hourly build (B:21); a fuller one lies on look-1-exp, unmerged. Unreal: always wet, no change of weather (BP11:244). |
| 43* | Shop glass and windows | BP05:168, BP05:171 (23 Nov) | RUNS IN BROWSER | Driving run: glass with sky in it and rooms behind (P12, "What already feels right"). Glass does not break at a slow hit (P14 fault 6). |
| 44* | Day exposure and sky | BP05:181, BP05:184 (23 Nov) | RUNS, WEAK | Driving run: one late afternoon, a photographed sky, moving clouds, a fixed sun (NOTES:113). Browner than his four pictures (B:57). |
| 45 | Night | BP05:193 (1 Oct ruling); RUL:53 | RUNS, WEAK | Hourly build: a plain dark night only; its night step C7 never started (STATE). A fuller night lies on look-1-exp, unmerged, its frame time never read on his card. November version: rough lamp light (render/core.js:82). Driving run: none. Unreal: readable night, 4 Nov (B:22). |
| 46* | Grade, grain, depth of field | BP05:204, BP05:207 (23 Nov) | RUNS IN BROWSER | Hourly build: a whole chain, step C5 green. Driving run: a tone curve and blur at speed, no grain. Judged by nobody as a finished look. |
| 47* | Effects: rain, smoke, breath, blood, glass | BP05:393, BP05:396 (23 Nov) | RUNS IN BROWSER | Driving run: smoke, steam, sparks, dust, glass, tyre marks; he loves them (PLAY:3). Blood and breath: none there. |
| 48* | The look's target | BP05:406, BP05:409 (23 Nov); RUL:48 | PAPER | Four pictures since 22 Dec. Never judged blind against a running game (B:59). |
| 49 | "The Unreal bar, not the browser's": light, reflections, wet streets, hair | YARDSTICK Y5.1 (20 Nov) | RUNS, WEAK | P12 on the driving run: "It holds up beside GTA VI at a glance." That is an AI player with stills. Hair does not. No blind test against a finished game yet. |
| 50 | All work on the look is done in Unreal | RUL:54 (23 Sep), replaced 22 Dec | RUNS IN BROWSER | Reversed by his ruling of 22 Dec: the look is now made in the browser. |

**Voices, talk, sound**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 51* | Making voices, watermark | BP05:306, BP05:309 (23 Nov) | ONLY IN UNREAL | Pocket voices on his PC, heard in Unreal. His words: "okay, not really convincing" (C:12). No person speaks aloud in the browser. The hourly build can read menus aloud with the computer's own voice, off at first (narrate.js:1). |
| 52 | Live talk with voices in the browser | BP08:290 to 300 (23 Nov, 7 Dec: after stage 3) | ONLY IN UNREAL | Unreal: 2.40 s and 2.63 s to first sound on real questions; the 2 s bar was never met (C:22). Browser: never tried. |
| 53 | Talk by microphone | RUL:90; BP05:292 (30 Nov) | NEVER TRIED | Never tried (C:25). |
| 54* | Local models on the player's card | BP08:208, BP08:211 (23 Nov) | PAPER | Tests outside the game only (BP08:204). |
| 55 | Recorded sound in the running game | BO:115 (18 Nov: "Not browser work") | RUNS IN BROWSER | New against our own overview (B:90): the driving run plays recorded sounds, cut from free recordings (CREDITS, 155 sound rows; sound.js). No AI player could hear them; he said nothing about sound. The hourly build's sounds are made in code; our own 97 recordings are in neither. |
| 56* | Cut scenes | BP05:365, BP05:368 (23 Nov) | RUNS IN BROWSER | Driving run: Alf's repairs, 3 to 5 seconds, five versions, skippable (NOTES:80). Players find them short and funny (P13, P14). |

**Speed, saving, starting**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 57* | 60 pictures a second at 3440 x 1440 with voice, rain, night, crowd | BP08:15, BP08:18 (23 Nov) | RUNS, WEAK | Driving run: 99.6% in time on a lap at 1920 x 1080 with sixteen walkers (TARGETS I1); 79 to 98% after four hard crashes (NOTES:9). Its picture is capped below his screen (main.js:144). Unreal: 60.5 a second at 3440 x 1440, 664 of 1,500 late (B:97). |
| 58* | Loading the town as you move | BP08:23, BP08:26 (23 Nov) | NEVER TRIED | Driving run loads its one block whole, before play. |
| 59* | No stutter from new effects; other PCs | BP08:31, BP08:34 (23 Nov) | RUNS IN BROWSER | Driving run prepares everything first: 29 s at the first start, 11 s after (NOTES:25). Only his PC was tried. |
| 60* | Starts from its shortcut | BP08:182, BP08:185 (23 Nov) | RUNS, WEAK | Driving run: PLAY.bat; it needs Node and Chrome and shows a black window. Unreal: proper shortcut, 5 Oct. |
| 61 | Memory: game under 6 GB of card | BP08:15 (24 Oct) | RUNS IN BROWSER | Driving run: one window takes about 2.3 GB of the card's 10 (NOTES:94). Its notes hold no figure for main memory. Unreal peaked at 6.6 GB (B:97). |
| 62 | Saves that never break | BP08:137 to 140 (23 Nov) | RUNS IN BROWSER | Hourly build: step A6 green; saves survive reloads in tests. Driving run: no save of play at all, only settings (main.js:15). |

**Rules that need costly pictures (twelve, NEEDS:21 to 33, 30 Nov)**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 63 | Dress read by role, uniforms worn | NEEDS:22 | PAPER | The rule for the dark coat runs in the 20 Nov version ("REAL IN PLAY", CHECK-2). No garment can be seen to change at this level. |
| 64 | Lifting from a pocket, planting | NEEDS:23 | PAPER | The act is in the November version's code as a rule with a written result (game/crime.js:165). No movement. Not seen in play by its two checkers. |
| 65 | Arrest, custody, station | NEEDS:24 | PAPER | In the 20 Nov version an arrest is a talk, then the hours pass (game/law.js:63). No station, no hands on him. |
| 66 | Holding a man and walking him | NEEDS:25 | PAPER | Nothing built. |
| 67 | Fire | NEEDS:26 | PAPER | Nothing built; no reference named. |
| 68 | Harm by where it lands, shown for days | NEEDS:27 | PAPER | Rules in the fight core. In the driving run people limp and hold an arm for a while. |
| 69 | Street routines that show their work | NEEDS:28 | PAPER | Alf works at his bench in the driving run. Nobody else has a trade to be seen. |
| 70 | Searching a person | NEEDS:29 | PAPER | A constable's search runs as text in the 20 Nov version. |
| 71 | Town-wide days: match, market, power cut | NEEDS:30 | PAPER | Data and rules only. |
| 72 | Carrying and hiding a body | NEEDS:31 | PAPER | Nothing built. |
| 73 | Small touches: a lift, a bump, a hand on a shoulder | NEEDS:32 | RUNS, WEAK | Driving run: shoulder to shoulder she turns and catches herself (NOTES:97); mended after the last player, seen by nobody. |
| 74 | People of clearly different height, build and age | NEEDS:33 | RUNS IN BROWSER | Driving run: six walkers from 1.59 to 1.82 m, aged 23 to 66 (people.json). He judged their bodies bad as a group. |

**Crossing over, and getting it out**

| No. | What the plans gave to Unreal, or put off | Plan and date | Today | Where, and how good |
|---|---|---|---|---|
| 75 | Money, debts, jobs, fights and talk rebuilt in Unreal under the same tests | RUL:32 (18 to 19 Nov); BP09:108; PORTING (20 Nov) | PAPER | 491 test cases exist for the browser's rule pieces (PORTING:22). Not one has been carried into Unreal. Method and cost still open (PREMORTEM 21 Dec, no. 7). |
| 76 | The Unreal year: all of 2027 | DECISIONS:592 (7 Dec) | PAPER | Never sized. Two old guesses: 11,152 hours for the Unreal game against 310 for the prototype (PLAN-VIEW:7, 31). |
| 77* | The packaged release | BP10:15, BP10:18 (23 Nov) | ONLY IN UNREAL | Unreal package launched 5 Oct. No browser build was ever made into a program. |
| 78* | Friends' builds | BP10:41, BP10:44 (23 Nov) | NEVER TRIED | Never held. Nobody but him has played. |
| 79* | Credits and notices | BP10:53, BP10:56 (23 Nov) | RUNS IN BROWSER | Driving run: a full list with a Credits page. Two of its lines are marked "must check" by the run itself (CREDITS:7, 8). |
| 80* | Release testing | BP10:67, BP10:70 (23 Nov) | NEVER TRIED | Nothing whole to test yet. |
| 81* | Trailer, key art, store picture "from a packaged frame" | BP10:111, BP10:114 (24 Nov) | PAPER | A one minute film of the driving run exists; it was not made for that. |

## The same question asked 132 times

On 23 November every item of our 957-item checklist was sorted, and 132 were set down as "Unreal phase" (CHK summary; the two unlisted ones, A06.05 and A06.06, were moved there that day). Checked one by one tonight against the driving build, the hourly build and the clothes test page:

- **Run in the browser, no fault named by him or the last three players: 42.** A01.01 a working launch from the installed shortcut or platform library (PLAY.bat); A01.02 a visible response while the application starts (loading bar); A01.05 a sensible initial display resolution (fills the window); A01.14 progress information during lengthy initial preparation (bar, 29 s first start); A08.02 consistent scale between characters and their surroundings; A08.14 consistent appearance across gameplay, menus and cutscenes (Alf's scene uses the same people); A09.01 idle breathing and small posture changes (NOTES:80); A09.03 feet that remain planted instead of sliding during stops (TARGETS G7); A09.06 stride length that matches travel speed (TARGETS G7); A09.09 upper-body actions that coexist with leg movement (carries while walking); A09.11 hands that meet handles, rails and other contact points (TARGETS E1); A09.13 two-handed objects held by both hands (TARGETS G8); A09.14 seated bodies that actually meet the chair (car seat only); A09.16 animation appropriate to the character's current weapon or burden (box walk); A09.23 no sudden default pose while an animation loads (test begin); A10.07 blinking rather than a permanent stare (blink); A22.04 texture scale consistent with real object size; A22.05 materials distinguishable as wood, metal, glass, cloth and stone; A22.07 buildings and props visibly grounded rather than floating; A22.10 variation that disguises obvious repeated components; A22.11 wear and dirt consistent with use and exposure (his "rust, dirt, paint"); A23.01 lighting that establishes readable shapes and space; A23.02 shadows connecting people and objects to their surroundings; A23.11 a sensible solution for player visibility in mirrors where mirrors are usable (his "mirrors with reflection"); A23.12 glass that behaves consistently as transparent, reflective or obscured; A23.15 consistent colour and brightness across gameplay and cutscenes; A24.02 hanging fabric and similar objects responding to the environment (washing); A24.05 wet surfaces looking different from dry ones; A24.08 water surfaces moving rather than appearing solid (harbour); A24.12 smoke and dust appearing to originate from their causes (his "smoke"); A24.13 surface-specific debris from impacts (his "debris"); A24.17 effects staying attached to moving sources (steam on the wreck); A26.08 wheels rotating at a plausible rate (TARGETS A12); A26.10 suspension responding to road irregularities (TARGETS B8, C4); A26.11 tyre contact that broadly matches the ground; A32.13 no prolonged loading hidden behind a frozen character or black screen without feedback (bar); A39.26 loading screens that provide progress or signs of life (bar); A41.02 windowed, borderless or fullscreen options appropriate to the platform (window and full screen); A41.04 refresh-rate handling that uses the chosen display correctly (runs at his 91 a second); A48.03 no major hitch at the first use of an ordinary effect or weapon (warm-up); A48.07 no large visible objects appearing suddenly at short range (0 of 146 moved in sight); P3 post-processing chain (hourly build, step C5).
- **Run in the browser, but with a named fault, or in part, or judged by nobody: 52.** A01.03 startup that does not require unrelated windows or manual commands (black command window); A06.05 turning that looks and feels connected to the feet (his "animations bad"); A06.06 stationary turning without impossible foot rotation (turns with steps; not judged since); A08.01 a complete character model from ordinary viewing angles ("face ok, body bad"); A08.03 clothing that fits the body rather than visibly floating (bulges, P10); A08.04 believable hands and fingers (stiff fingers, P14); A08.05 believable eyes, eyelids and gaze direction (dead eyes, P14); A08.07 hair that behaves plausibly under the game's lighting (helmet); A08.08 skin, fabric, leather and metal that look different (plastic skin, P14); A08.12 no major body or clothing gaps during ordinary poses (hole at armpit, P13); A08.13 a character shadow that matches the visible body and equipment (knife-sharp edge on his back, P12); A08.15 detail changes with distance that do not transform identity (simpler people beyond 27 m; judged by nobody); A09.02 idle variation rather than a conspicuous repeating loop (same fidget, P13); A09.07 body lean during acceleration and turning (stiff walk); A09.08 smooth transitions between idle, walking and running (his "running glitchy"); A09.10 head movement that is partly independent of the torso (head turn added late); A09.12 finger poses that fit held objects (fingers at the put-down); A09.15 sit-down and stand-up transitions (his "entering car"); A09.22 hair, clothing and attachments that follow body movement (only in the clothes test page); A10.01 nPCs turning their eyes toward someone addressing them (in the code, judged by nobody); A10.04 limits that prevent impossible head and neck rotation (in the code, judged by nobody); A10.05 gaze directed at the player's face rather than their feet or empty space (in the code, judged by nobody); A13.10 hands and props matching the activity being performed (Alf only); A18.01 attack animations that fit the equipped weapon (fists in the ring only); A22.01 complete visible surfaces without holes or missing faces (hole in Albion Street, P14); A22.02 appropriate detail at normal viewing distance (brick like foam close up, P12); A22.03 textures that do not stretch conspicuously (smeared bricks, P11); A22.06 object edges that do not all look infinitely sharp (judged by nobody); A22.08 believable joins between walls, floors, roofs and terrain (bare roof slab, P13); A22.09 no conspicuous flickering between overlapping surfaces (players saw stills only); A22.16 detail changes with distance that do not cause conspicuous shape popping (dots while things fade); A22.17 interior dressing that survives viewing from both directions (one office to walk into; the driving run's rooms seen from the street only); A23.03 shadows that broadly follow moving characters and lights (knife-sharp edge, P12); A23.05 indoor light levels that differ plausibly from outdoors (net shed too dark); A23.09 switchable lights whose appearance and illumination change together (car lamps only); A23.10 reflections that broadly agree with the environment (good on road and harbour, ragged at the kerb, P12); A23.13 stable image edges without distracting shimmer (judged by nobody in motion); A23.14 motion rendering without severe ghost trails (judged by nobody in motion); A23.16 distant scenery integrated with sky and atmosphere (hill of flat cards, P13); A24.03 rain that does not visibly fall through ordinary roofs (look-1-exp only); A24.15 footprints or tracks where a visibly impressionable surface invites them (tyre marks yes, footprints no); A24.16 effects ending when their source ends (judged by nobody); A26.02 entry animation that fits the door and seat (his "entering car"); A26.09 front wheels turning with steering where appropriate (they turn the wrong way); A41.01 resolution selection appropriate to the display (three picture steps); A41.07 quality presets with meaningful performance differences (three steps, gain not measured); A41.14 film grain, chromatic aberration and similar presentation controls where used (hourly build has the blur switch only); A41.15 upscaling and image-quality choices where supported (caps the picture, no upscaler choice); A48.04 world loading that keeps up with supported travel speeds (one block, loaded whole); A48.05 terrain and collision loaded before the player reaches them (one block, loaded whole); A48.06 textures resolving before their absence becomes conspicuous (one block, loaded whole); H9 animation budget at crowd scale (16 walkers at 60, no figure per person).
- **Not found running in the browser: 38.** A01.06 startup on the intended monitor; A06.07 backward movement with an appropriate gait (he turns round); A06.08 sideways movement with an appropriate gait; A08.06 a mouth interior that survives ordinary close-ups (teeth modelled, never seen); A09.04 foot placement that follows stairs and uneven ground; A09.05 knees and hips that accommodate different foot heights; A09.18 interruptions that leave the body in a valid pose; A09.24 no identical synchronised idle motion across a crowd; A10.03 the torso turning when the player moves beyond a comfortable head angle; A10.06 eye contact that occasionally breaks; A10.08 facial expression that broadly fits the line being spoken; A10.09 listener reactions while another person speaks; A10.10 gestures that fit the conversation rather than random arm waving; A19.05 muzzle flash or another appropriate firing cue; A19.08 different impact responses for flesh, wood, metal and stone; A19.13 reload animation that matches the weapon; A19.21 thrown objects leaving from a plausible position; A19.24 weapon behaviour near walls that does not visibly put the barrel through everything; A22.15 objects that remain recognisable across lighting conditions (one hour of day); A23.04 no major light leaking through solid walls; A23.06 exposure changes that do not blind the player during ordinary transitions; A23.08 visible lamps whose surroundings respond to their light (no night); A24.01 vegetation moving appropriately in wind; A24.09 ripples or splashes when entering water; A24.10 wakes from moving boats or swimmers; A24.11 fire giving appropriate light, movement and sound; A31.04 mouth movement synchronised approximately with speech; A41.03 monitor selection on supported PC setups; A41.05 a frame-rate limit option on PC; A41.06 vertical synchronisation or an equivalent tearing control; A41.08 individual control over major expensive visual features; A41.09 texture quality appropriate to available graphics memory; A41.11 brightness or gamma calibration with a useful reference; A41.12 hDR configuration where HDR is supported; A41.16 clear distinction between rendered frame rate and generated-frame options where offered; A41.19 preview or explanation of what a graphics setting changes; A41.20 confirmation with automatic reversal of an unusable display mode; A2 first-run hardware detection and default quality preset.

This list is a reading of reports, code and his words. It was not made by playing. The November version was left out of it. Most of the last group is guns, stairs, night, listening and talking faces, and screen settings.

## Where this corrects our own overview of 18:55

- "Never tested: by him" for the town and talk (C:75) is too strong: he played the first version on 18 November (production/lane/PROTOTYPE-PLAYTEST-1-2026-11-18.md:3).
- "No road brings sound files into the browser" (B:90) holds for the hourly build only. The driving run plays recorded sounds.
- The driving run's hair was "unread" (A:192). It is flat cards, the kind our own test of 8 November turned down for main people (A:189, A:191).
- "64 written as data, one drawn" (B:34) is true of the new rooms. The November version had 17 plain rooms (INVENTORY:42), 16 of which can no longer be entered.
- "Never tested: moving cloth in the browser" (A:222) is out of date: the clothes run did it today, in a test page (CLO:37).

## Three things the driving build does that our rulings forbid or our canon does not know

- It shows an arrow, a white ring on the ground and a small map (docs/DESIGN.md, "A reason to drive"; P12 fault 7). RULINGS say no minimap (RUL:113) and no waypoints or markers (RUL:114).
- Its town is not Meridian's map (line 18 of the table).
- Alf the mechanic is not in canon.md.

# Part 2. The whole game, area by area

His goal, 13:35: "a AAA level game completely with AI ... good visuals (ps5 level at least), gameplay, UI, story, dialogue, but also AI voices/speech". Each area is held against a reference we measured, named in the line. Where we have none, it says so.

**1. Look and light**
- Best: the driving run, one block in late afternoon light, 22 Dec.
- His words: "Visually its amazing" (11:40); "overall visual quality" first among what he loves (PLAY:3). Of our hourly build's looks, 11 Dec: "absolute shit vs saltline" (B:53).
- Distance: never tested blind beside a finished PS5 game. An AI player beside GTA VI clips: "It holds up beside GTA VI at a glance" (P12). Up close not: smeared brick, brick like foam (P11, P12). Against his own four pictures: browner, no night (B:57).
- Cost: no separate figure; the whole run took 21.4 hours (COM, 22 Dec 20:20). The first shop front in Unreal took 10.5 hours, later ones 3 to 4.5 (B:13).
- Failed: look steps built one by one. Judged blind, 14 Dec: hourly step 2 to 3 of 10, Fable's single page 7 to 8 (JUDGING). Likely cause, not shown: small steps without the whole picture in view.
- Unmerged: look-1-exp (rain, night, brighter day, 15 Dec).

**2. Weather and night**
- Best: Unreal, readable wet night, 4 Nov (B:22). In the browser: look-1-exp, never read on his card.
- His words: none on weather or night in play. He liked a relit night picture: "I think we're close" (22 Dec 09:00, COM:347).
- Distance: no reference measured but his night picture. The driving run has one hour of day and a fixed sun (NOTES:113). No version anywhere changes from dry to wet and back.
- Cost: step C6 took 249 builder minutes. Its one full check failed: the yard behind Mickey's looked dry in full rain and no puddle stood in any picture. Then it was set aside by his pick of 15 Dec, for one pass over the whole look (STATE).

**3. Town and interiors**
- Best outside: the driving run's block. Best room: Mickey's office in Unreal, passed packaged 4 Nov (B:33). In the browser the office stands in the hourly build, with Sheila.
- His words: Rita's window in Unreal, "the best thing on the page" (B:33). No word of his on a browser room.
- Before: the November version had a rough town of about 290 by 340 m with 17 plain rooms. It was replaced by one street and one room from our true map, from 9 Dec.
- Distance: our true map has 187 plots and 64 rooms; one street and one room of it are drawn. AI player on the driving run: seen "most of it in seven minutes" (P12). GTA VI's bar is things and people per street, not size (YARDSTICK Y4.1).
- Cost: see 1. Unreal, nine more street lengths cost 0.2 ms a picture and about 100 MB each, empty (BP08:19).

**4. People: bodies and faces**
- Best: the driving run's seven MetaHumans. Approved faces: four (A:180).
- His words: "almost metahuman level" (11:40, from pictures); after playing "characters look like shit (face ok, body bad)" (PLAY:8).
- Distance: beside GTA VI's man on a bench: "Frank up close is a doll" (P14). No blind test. HARROW's hero has 318,000 triangles and wears a helmet (FIELD A1); ours have about 30,000.
- Cost: six walkers made by script within the 21.4 hours. Autumn: faces took 24 Sep to 8 Oct.
- Failed: blending faces, ten steps (A:182).

**5. Clothes**
- Best: the clothes run's test page, 22 Dec, two people, ten garments, 100 pictures a second (CLO:37).
- His words: "Better than anything we've had so far but not convincing" (PLAY:17). Autumn, 11 Nov: boots like rubber slippers (A:201).
- Distance: beside photographs the real one was spotted 8 times of 8, every round (CLO:5). Reason given: folds too soft, collars like one sheet, seams that do not pull (CLO:31 to 34).
- Cost: eight hours for ten garments; about 1 hour for the next body in known cuts, the run's estimate (CLO:42). Autumn: about 3 hours a garment, an unfinished jacket 6.8 (A:204).
- Failed: Kiln 0 of 6 on its finish line (A:209); MetaTailor and Houdini (A:211); Humanoit cannot dress a man (CLO:3).
- Unmerged: all of it. A run to put it into the game started tonight (COM, 22:23).

**6. Hair**
- Best: strands in Unreal, 8 Nov. In the browser: flat cards.
- His words: 11 Nov, Frank's face and hair good (A:180), but no hair passed his list of 3 Nov (A:190).
- Distance: beside GTA VI: "a painted cap" (P11). GTA VI's man shows single strands.
- Failed: curls in Blender three times; Loomwright five rounds, hard hairline (A:188, A:189).

**7. Speaking faces**
- Best: Unreal, October. Loudness moves live mouths, Epic's tool the prepared ones (C:43).
- His words: "the mouths only open and close" (1 Oct, C:42). No later word found.
- Distance: I found no record of a speaking face of ours set beside a game's. Browser: none tried. One maker shows a single speaking head in a browser, prepared lines only (FIELD, voices 3).

**8. Movement**
- Best by his eye: Epic's motion matching in Unreal, passed 26 Oct (A:20). In the browser: the driving run.
- His words tonight: "running animation glitchy", "animations bad", stick back turns him round (PLAY:9 to 11). 21 Dec on the hourly build: "animations look like shit" (A:37).
- Distance: GTA VI's own numbers for walk, sprint, start and camera are met (TARGETS G1 to G3, G5, G6), and he still finds it bad. Likely, not shown: the rows do not hold what the eye sees, the trunk, arms and head.
- Cost: about 9 hours on Epic's sample; one night holding a foot down (A:266, A:268).
- Failed: famous clips slide up to 50 cm at starts and turns (A:29). The run's own jump test could hardly fail (PLAY:24).
- Unmerged: Kimodo's three clips and Motionsmith's 23 moves, never put before him (A:61, A:69).

**9. Touching things**
- Best: the driving run: box, boot, both car doors, wheel.
- His words: "animations bad (entering car, steering etc)" (PLAY:11). He loves that Frank slides over from the wrong side (PLAY:3).
- Distance: GTA VI, door handle to door shut 1.8 s, ours 1.9 (TARGETS F1); but "getting in is a dance", 6.6 s in one case (P14), mended after that player.
- Failed: sitting in Unreal, three goes (A:272). House doors with a hand: never (A:107). Two bodies: line 15 of the table.

**10. Driving**
- Best: the driving run.
- His words: "easily the best piece of work we've ever produced", and eight faults (PLAY:6 to 15). The hourly build's yard the day before: "I dont like it at all" (B:66).
- Distance: 57 rows were set, most with a number from GTA VI film; a few say "not seen" (TARGETS). Turning follows its usual rate, not its most: 32 against up to 48 degrees a second at about 10 mph (TARGETS A2). He asks for the tighter turn.
- Cost: 21.4 hours. The old yard: 63 sessions, about 48 hours, about half of it checking (B:69).
- Failed: wheels drawn to the wrong side while the row said "met"; AI players steering blind (PLAY:20, 26).

**11. Fights**
- Best: the hourly build's ring, green 22 Dec after a third attempt, 493 builder minutes (A:152).
- His words: none. No record he was given one (A:154).
- Distance: blow timing sits in the band read from four games, 0.16 to 0.27 s (A:161). The bodies do not meet (A:120). KCD2 and RDR2 frames were never set beside it.
- Failed: rules passed 31 tests while mashing won 76% (A:153).

**12. Police and crime**
- Best: the 20 November version: a constable on a beat, search, chase, break-ins. Checker: the beat is real, "A word" is a dead answer (C:82). In Unreal: one broken window, seen, told and answered for.
- His words: none in play.
- Distance: other games on film: challenge about 1 s after being seen (KCD2), foot chase in the middle 66 s (Sleeping Dogs), heat about 47 s (GTA VI). Ours: a chase in the 20 November version lasted 1 second (CHECK-2, S05).
- Unmerged: 43 rules made general (agreed by him 18 Dec); 14 stage 2 designs. Not in the hourly build yet.

**13. Town life and memory**
- Best: the town program, the same in C#, Unreal and the browser; Unreal's copy passes 102,997 checks (C:72). In the browser a deed reaches about five of nine people on day one.
- His words: he played the first version on 18 November at 13:02 and named three faults: the talk button picked the wrong person, people repeated stock lines, and, as the report orders them, too little to do (PROTOTYPE-PLAYTEST-1-2026-11-18.md). At 16:02: "we don't want a gossip simulator. We want an exciting, immersive, novel game" (canon.md:192). That this was his verdict on the play is likely, not shown. Nothing since.
- Distance: no other game was measured on this; our own index calls it ahead of GTA VI "on paper" (YARDSTICK Y2.1). To be seen: people. While driving, the picture holds 0 to 4 people within 50 m, two most often (measure/final, people_life). Busiest views of KCD2 and RDR2: 6 in the middle (measurements/STATUS.md on wip). Not the same measure, so a hint only.
- Failed: 11 of 30 planted faults slip through (C:72). Temper: only a paper week.

**14. Story**
- Best: the whole story on paper, closed 7 Dec. In the browser: the walk off the ferry (hourly), six stories (20 November version), of which a checker called the first three thin (CHECK-1).
- His words: he adopted rounds 2 and 3 on 7 Dec. Never judged in play.
- Distance, by blind AI readers on eight shipped games: ours 7.57 overall, RDR2 about 9.2 to 9.5, KCD2 about 8.3 to 8.7; ours 6th of nine on the page before (story/remeasure-2026-12/round-2; COM:78). On the average of fifteen aspects ours led with 7.91. They read a summary, not a game.

**15. Dialogue as written**
- Best: 1,698 lines for stage 1, in the hourly build as text (C:61). The driving run's jokes: every late player quotes "That is not crockery, Frank. That is gravel."
- His words: he approved Ron's tone and 58 more lines (C:62). No word on December's lines.
- Distance: only weak comparison sets so far (C:62). Steam players punished two praised games this month for unchecked AI text (FIELD, story).

**16. AI voices and live speech**
- Best: Pocket voices in Unreal, first sound in about 0.2 s; live replies 2.40 and 2.63 s on real questions (C:12, C:22).
- His words: "very flat", "very robotic and unemotional", at last "okay, not really convincing" (C:12).
- Distance: his bar is 2 s, never met. No game measured.
- Failed: the good readings of November ran on the small model by mistake (C:22). Hotter settings, recut clips (C:14).
- Unmerged: 53 of Sheila's lines; feelings for 287 lines; both wait for his ear.

**17. Screens**
- Best: the evening paper in Unreal, his pick of 1 Oct, liked "as drawn" (C:102). The browser has a typewriter look; no step asks for the paper.
- Distance: thirteen games' record books were studied (C:101). I found no record of ours judged beside them.

**18. Sound**
- Best: the driving run: recorded engines, doors, crashes, harbour, rain drip. Heard by no judge. He said nothing about it.
- Distance: no measured reference.
- Failed: the hourly build's street sound, two attempts; a third waits for its check (STATE, C2b).
- Unmerged: 97 sounds of ours, heard by nobody (B:87).

**19. Music**
- Paper only: 223 radio items and a chosen tool (C:136, B:86). Nothing plays anywhere.

**20. Saving**
- Best: the hourly build, green (step A6). Unreal: saves survive a restart since September.
- The driving run saves settings only.

**21. Speed and memory with everything in at once**
- Best parts: driving run 99.6% of pictures in time at 1920 x 1080, sixteen people; Unreal 60.5 a second at 3440 x 1440.
- Distance: his ruling is 60 at 3440 x 1440 with voice, rain, night and crowd (BP08:15). That was never measured in any engine. The driving run never draws more than 2560 x 1440 (main.js:144), and has no town mind, talk, voice or saving beside it.

**22. Testing**
- Best: machine measures (8 of his 10 faults, but written after he named them) and fourteen AI players.
- His words: "I expected a properly done AI playtester to find this kind of stuff" (COM:337).
- Distance: he found eight faults tonight. AI players had reported four and those were left or overruled; nobody had seen the other four (TESTERS-WHY-2026-12-22.md).

**23. Ways of working**
- Hourly steps since 7 Dec: 217 sessions, about 158 logged hours, 16 of 65 steps, 21.4 of 100 shares; building 81 hours, checking and reviewing 77 (STATE, added up tonight).
- One long run: 21.4 hours, the result he loves. A second long run (clothes, 8 hours): better than all before, "not convincing".
- Not known: which ingredient did it. See part 4.

# Part 3. What has changed since the plans were written

| Date | What | What is new in it, and what is not | Lines of table 1 it touches |
|---|---|---|---|
| 22 Dec 13:35 | His goal: PS5 level at least, and depth | It stands above his line of 21 Nov ("highly unlikely and not the target", REASSESSMENT-PREP:9). The design book still judges browser work as a proof of rules | all |
| 22 Dec 09:30 | Four pictures are the look's target | Replaces the Hook sheet. The driving run was built before it and is browner | 18, 41, 44, 45, 46, 48, 49, 50 |
| 21 Dec | Opus 5.6; long runs of 8 to 21 hours | New. Public for one day, so little is known from others (FIELD, B). Max against high effort: never measured by us for this model. For Opus 5.5 on 9 Nov: high 7.5, max 8.5 (C:125). Use counts half until 4 January | every line marked as running, and 75, 76 |
| 21 to 22 Dec | The driving run | Moved cars, traffic, crashes, surfaces, props and passers-by from Unreal's list into the browser. Not a clean test of the engine: newer model, one long session and real film to measure came together | 14, 32, 33, 34, 36, 37, 39, 40, 41, 43, 47, 55, 56, 57, 59 |
| 22 Dec | The clothes run | Humanoit is ruled out for men. Our own cloth now works in a browser page | 4, 63 |
| 21 Dec | MetaHumans may be used outside Unreal | Not new in the world: reported since June 2025 (CREDITS:188). New is our reading. Our rule file said "Unreal-only" from 3 Oct to 21 Dec, and THIRD-PARTY.md:139 still does. Epic's garments and clips stay in Unreal; the licence note on hair is still open (UIB:23) | 1, 2, 3, 6, 74 |
| 10 Dec | Unreal 5.9 | New: an agent works inside the editor and sees the picture; Kimodo inside; talking faces in batches; an early export to browsers with a 4 GB limit (UIB:20, 21). We have not opened it. Our last own packages took 39.7 minutes each on the older version (BP09:79) | 10, 13, 59, 75, 76, 77 |
| 12 Nov | 23,000 photo scans free again | The right to use them in any engine dates from March 2025 (UIB:15). We used a few in Unreal in November (leak stains, a test crate). The driving run used other free scans | 32, 39, 40 |
| 15 Oct | Kimodo 1.2 | Older than our own test of 30 Nov, which ran 1.1 (A:16). Untried. One body only. One licence part unread | 7, 9, 13, 15, 64, 66, 70 |
| 13 and 22 Dec | MotionBricks | Read, never tried. Its makers show walking, sitting and picking up. In a browser it needs about 0.5 s of work for 0.6 to 1.9 s of movement (UIB:36) | 7, 9, 13, 15, 64, 66, 70 |
| 16 Dec on | Voices, faces and live talk by others | A small free voice, a free voice-to-face tool, a game that claims to do it all on a 12 GB card. None tried by us, none heard (FIELD) | 10, 11, 51, 52, 53, 54 |
| 22 Dec | HARROW | The best browser picture seen from one prompt, dark and with a helmet; 26 to 36 pictures a second on a MacBook. Its study is planned for Wednesday | 18, 41, 44, 45, 46, 48, 49, 50 |

# Part 4. What we do not know, and must not guess

In order of how much hangs on the answer. Hours are session hours. They are estimates; where our own records give a like case it is named. "PC Wed" means it can run on his PC on Wednesday beside two other jobs. "Cloud tonight" means here, without his PC. "Not before Thursday" means no honest answer by then.

| No. | The question | Why it matters | Smallest test that would settle it | Machine and hours | From him | When |
|---|---|---|---|---|---|---|
| 1 | What does "PS5 level at least" mean to him in a picture, and how does he weigh looks against depth? | Every other result is judged by it. His lines of 21 Nov and 22 Dec differ. | One page: five frames of the driving build beside five of finished games, same kind of scene. He marks which are good enough, then answers one question on the two lines. | Cloud, 1 to 2 h to make | 5 minutes | Cloud tonight; his answer Wed |
| 2 | Does everything fit at once: town mind, 40 people, live voice, saving, his full screen? | If not, no amount of polish helps. A tab is said to end near 4 GB (not our figure). | In a copy of the driving build: the town program stepping, 40 walkers for 16, the Pocket voice speaking without a stop, 3440 x 1440. Read picture times, card and main memory at the start and after 2 hours. | His PC, 3 to 4 h, 2 of them unattended | Nothing but the PC on, and about 20 quiet minutes for the readings | PC Wed (set-up beside two jobs, readings alone) |
| 3 | How good and how fast are we in Unreal 5.9 with today's model? | We compare today's browser work with autumn's Unreal work, made by older models in small pieces. | The same brief as the driving run's first hour: Mickey's yard, Frank walks, gets in, drives round. Same film to measure against, same judges. | His PC, card to itself: about 8 h for a first look, 21 h for a like-for-like run (the driving run's length) | His word: it breaks his rule of 22 Dec 09:03. Disk room for the engine; F: had 22 GB free in November | Not before Thursday |
| 4 | What crosses from browser to Unreal, and what does it cost? | "The Unreal year" was never sized. If little crosses, browser work on looks is made twice. | Turn the driving build's car.js (it knows nothing of the browser) into Unreal's language outside Unreal, feed both the same ten recorded drives, compare. Count hours. Then list which files (models, pictures, movement) open there as they are. | Cloud, 3 to 4 h for the code half. The files half needs Unreal | Nothing for the first half | First half cloud tonight; second half not before Thursday |
| 5 | Do the two halves join: LEDGER's rules and the driving build in one game? | Today one has the picture, the other the depth. | (a) Without a picture: our town and systems stepped beside the driving build's people and car; list what clashes and what it costs in time. (b) With a picture: one passer-by who sees a crash, remembers it, tells another, and answers about it after a save and restart. | (a) cloud, 3 to 4 h. (b) his PC, 4 to 6 h | Nothing | (a) cloud tonight, (b) PC Wed |
| 6 | Is the depth fun when he plays it? | He played the first version once, on 18 November, and nothing of the town, crime, police or story since. All later verdicts are ours. | He plays the 20 November version for half an hour: first evening, one job, one crime, one talk. Known before: thin in places. It tells whether the idea grips, not whether the whole design does. | Any machine; 1 h to make sure it starts | 30 minutes and his pad or keyboard | Wed evening |
| 7 | Can the driving build grow, and what does each new piece cost? | One block is not a town. | In a copy: one room to walk into, one more street from our own map, one new person. Time each; run its 50 tests after each. | His PC, 6 to 8 h for all three; the room alone 2 to 3 h | Nothing | PC Wed for one or two of the three |
| 8 | Can our people move like people? | His first complaint tonight, and never solved in any engine. | Running now: the movement run, started about 22:20. Then he plays. | His PC, 8 h, already going | 10 minutes of play | His verdict Wed |
| 9 | Can a face of ours talk in the browser, with a voice, in under 2 seconds? | Voices and talking people are in his goal and exist only in Unreal. | (a) The driving build's own small server passes a typed line to our talk program and Pocket; six time stamps, 30 newcomer questions. (b) Sheila's head at 1.5 m says ten of her 53 finished lines, mouth by loudness and by the free voice-to-face tool; two films. | His PC: (a) 2 to 4 h and well under a dollar of his talk key, (b) 3 to 5 h | His ear and eye, 5 minutes. (b) may need his old Unreal project opened to export face shapes | PC Wed (one of the two) |
| 10 | What made the long run good, and does it repeat? | We would plan a year on it. Length, max effort, one prompt, film of the real thing, finished MetaHumans and fresh players all came together. | First evidence is free: tonight's three runs, judged the same way. A clean answer: one small piece built twice from the same brief, once as one long session, once in hourly steps. | Free part: 1 h. Clean test: about 2 x 6 h | His eye on tonight's three | First evidence Wed; clean test not before Thursday |
| 11 | What does a long run cost in a normal week? | Use counts half until 4 January. Our only figure (8 to 10% of a week, UIB:31) was a guess made two thirds of the way through, with other work running. | Read the meter before and after one run with nothing else on. | No extra hours | Two readings | Next lone run; not before Thursday |
| 12 | How far is our best picture from a finished game, blind? | We have only AI players who knew which was which. | Three fresh judges: ten frames, driving build, December's Unreal street, KCD2, GTA VI, unnamed and shuffled. | Cloud, 1 to 2 h. Needs a few frames of other games, kept only while in use (ruling of 18 Dec) | Nothing | Cloud tonight |
| 13 | Can two bodies meet: hold, search, choke, handshake? | Twelve of our rules need it (table, lines on costly pictures). | One paired library clip and one Kimodo clip on two MetaHumans in the browser. Measure the gap at the touch; film it. | His PC, 3 to 4 h | Nothing | PC Wed |
| 14 | Do the new clothes hold in the real game with the real movements? | Clothes were never solved. | Running now, started about 22:20: the clothes run's second part. | His PC, 6 h, already going | 5 minutes of play | His verdict Wed |
| 15 | Night, rain and drying in the driving build, at full speed? | Grey, wet and night are LEDGER's normal weather. The build knows one dry-ending afternoon. | One street, three states: grey, rain, night, with the wet and lamp parts of look-1-exp. Read picture times. | His PC, 4 to 6 h | Nothing | PC Wed, if 2 and 9 leave room |
| 16 | How long does one finished named person take now? | 20 to 30 named people and 200 to 300 residents are planned. Six walkers were made in one night, dressed for four metres. | One of the eleven approved text sheets made into a person who walks in the driving build. Timed, then judged at 1.5 m. | His PC, 3 to 5 h; opens his Unreal project for the face | His eye | PC Wed or later |
| 17 | Can any AI player feel what a hand feels? | Long runs without him are only as good as their testers. | An exam: the yard he played on 21 Dec, ten known faults, a steering program with a thumb's delay and noise, an AI that watches running film. Told nothing. | Cloud for the yard, 4 h. The driving build's eight need his PC | Nothing | Yard: cloud tonight, but drawing is slow there |
| 18 | Is there a local voice that can act? | He called ours "not really convincing". | Ten lines each from the two untried voices on our list and from Pocket fed with an acted clip, on one listening page. | His PC, 2 to 3 h | 10 minutes of listening; his yes to the downloads | PC Wed |
| 19 | Does Opus 5.6 write our people better than what we have? | 1,698 lines stand; others disagree about its writing. | One scene and twenty street lines, written by both, read blind by three fresh readers. | Cloud, 1 to 2 h | Nothing | Cloud tonight |
| 20 | Does it run on other machines? | The driving build has run on his PC only. | PLAY.bat's game on his Mac for ten minutes, frame count shown. | His Mac, about 30 minutes | 15 minutes | Any day |

**What Wednesday can hold.** The card has room for three game windows of about 2.3 GB each (NOTES:94, 128). HARROW is already planned for Wednesday, and tonight's three runs have to be joined. So on the PC two or three of questions 2, 5b, 7, 9, 13, 15, 16 and 18 fit in the day, not all. Any reading of speed needs a quiet card.

**What cannot be known by Thursday, whatever we do:** question 3, the second half of 4, the clean test of 10, and 11. A decision on Thursday would be taken without them.

# Part 5. The check on this paper

**Thirty lines drawn at random, in two draws of fifteen, each held against its source again.** 23 held as written. 7 were mended.

First draw: 12 held, 3 mended.
- Movement: the cause was written as a fact. It now says "Likely, not shown", and names the right rows.
- Screens: "never judged" became "I found no record".
- Question 20: it said the build cannot run elsewhere. True is that it has run on his PC only.

Second draw: 11 held, 4 mended.
- The rest of the Hook. This was the worst one. It said "paper". The November version had a rough town and 17 rooms. Seven of the 52 parts changed their place in the count because of it, and one line outside the 52.
- Speaking faces: "never set beside a game's" became "I found no record".
- Driving: not all 57 rows hold a number from GTA VI.
- Max against high effort: it was measured once, for the older model.

**Errors found outside the draws, all mended.** A first draft said he had never played the depth half; he did, on 18 November. It said no photo scans of the free library had been used; a few were, in Unreal. It gave the wrong reason for the failed rain step. It said the browser has no voice of any kind; it can read menus aloud. Two lines left out what the November version already does as a rule with written results. The front page said Unreal had solved none of his complaints; he passed the everyday walk there on 26 October.

**What this means for the rest.** About one line in four needed a mend, most of them in wording. The weak spot is the words "never" and "none". They mean that I searched and did not find.

**What I could not check**
- I did not play, see in motion or hear anything. Every judgement of quality is his, an AI player's or an earlier report's.
- I did not open his F: drive, the private picture store or the long films.
- Dates before 30 November come from the files' own words. The history of our copy starts that day.
- The sorting into "runs" and "weak", and the reading of the 132 items, are mine.
- Hours in Part 4 are estimates. Cost for many areas is not in any record, and the lines say so or are silent.
- The two other papers of tonight, on the driving build, were not read. Where they differ from this one on that build, they looked closer.
- The runs that started after 22:00 are not judged here.

# Added 23 December, 09:49: what the night of 22 to 23 December changed (facts only)

| Area | Before | Now | Shown by |
|---|---|---|---|
| Driving, handling (his four faults) | half trigger and full stick died to 11 mph; turned 28 to 33 degrees a second | 23 mph; 38 to 46 at 5 to 15 mph; mended wheel direction | the advisor ran old against new car.js; he has not driven it |
| Clothes | "not convincing" | better than the old in every blind round; fourth of five behind the three best games in all fifteen; 2.2 ms for two people; tried in the driving game | clothes REPORT.md, FILES.md |
| Movement on foot | "running animation glitchy" | **no settled result.** Blind judges 11 (06:55) and 12 (08:05) preferred the new man in nearly every moment. Judge 13 (09:40), on the final state after further repairs, preferred the OLD man in five of six; new better only in the turn. GTA VI best in all six, always. The session's own table says nearly every row met | movement plays/judge/11 to 13, TARGETS.md |
| Movement, touching things | hands glide | pad player h7: splits on the way to the boot, forearms through the body when standing, face in the box | movement plays/h7/REPORT.md |
| Night | half made | a dusk of the whole block, no measured cost, no new light baked | harrow NOTES.md, seen by the advisor and by Jafar ("pics look nice") |
| Calm picture, contact shade, shaken after a crash | none | tried in a copy: edges crawl about a tenth as much, everything together 0.46 ms cheaper in the street than today | harrow NOTES.md; not yet in the game |

What it says about method: a table of measured rows can be met while a fresh eye prefers the old. That happened in the driving run (57 of 57) and again here.


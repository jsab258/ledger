# The driving build: its parts, and how the run was made (points 2 and 6, 22 December 2026, about 22:50)

## One page

**What it is.** One block of a town, 200 by 56 metres, with two streets, two hills, a back lane, Mickey's yard and a harbour view. One cab, three cars driving at a time, 20 parked cars, Frank, 16 walkers and a mechanic. About 2 million letters of code and about 480 MB of files. (Part A)

**Where it came from.** The town, the cars, the driving, the crashes and the screens were made new, by code, in this run. Surfaces, sky and sounds are free downloads. The bodies, the faces and Frank's clothes are our own earlier work out of Unreal. The movement comes from the Mixamo files. (Part A, table 1)

**What he loves was there early.** Of the twelve things he praised, players had already praised eight by the third build, at 04:34, six hours in. Four came later: rust and dirt, debris, smoke, getting in from the wrong side. (Part B4)

**What he hates was never cured.** Players complained about Frank's body or movement in every round, and about wide corners in ten of fourteen. The steering help was changed after four of them. It is the cause of the slowing he felt, and probably of the jerking. (Part B4)

**What is tied to this one block.** The driving, the crashes and the cameras know nothing of this place. The light, the routes, the small map, the traffic's path and the walkers' habits are made for exactly this block, one hour and one weather. (Table 2)

**What it goes against.** In our canon Mickey is dead; here he is alive on the radio and gives Frank orders. Arrows, a ring on the ground and a corner map are against his rulings. The passers-by wear the approved faces of Ron, Sheila and Darren. The run could not know most of this: its brief named none of it and told it to open nothing else. (Part A3)

**How it was made.** 21.4 hours, no recorded waits. 1.1 hours of measuring, 1.8 to the first player, then 14 rounds of play and mending, then 2.6 hours of last mending, tests and film. At least ten helper jobs, plus 14 players. (Part B)

**The old way.** 63 sessions, 48.5 hours, 25.1 of them checking.

**What we may not conclude.** Which cause made the difference. Model, length, prompt, players, freedom from the rest of the game and ready-made bodies all changed at once. (Part B6)

**Not known.** What each part costs in milliseconds: only the whole was kept. No test player heard the sound or used a real pad. (Parts A2, B7)

---

How to read the sources: D = C:\Users\Jafar\driving. L = /home/claude/lane. "NOTES:30" = D\NOTES.md line 30. "p4:113" = D\plays\p4\REPORT.md line 113. "film 24.0" = second 24.0 of D\film\ledger_minute_phone.mp4. File times are from his PC, Swiss time. The build is judged as he played it. The car files I read were last changed at 16:27 (car.js), 17:38 (collide.js) and 15:24 (carview.js); nothing I read was newer than 21:04. Between the end of the run (20:05) and his play, only the pad and screen files changed (20:49 to 20:56, for his DualSense, NOTES:116).

# PART A. PART BY PART

## A1. What is there and where it came from

Table 1. "Code" is the size of the game's own code; its lines are very long, so letters say more than line counts. Shares are of 2,067 KB in all (counted in D\game\src).

| Part | Code | Shapes and pictures | Where every ingredient came from |
|---|---|---|---|
| Town, sea, far view, light | 668 KB, 33 files, 32% | 746,000 triangles in houses, shops, yard and ends (my count, by running its own building code; without ground, far view, boats, posts). Picture files 392 MB | Shapes: code. 58 free surfaces (Poly Haven, ambientCG) and 1 free sky, all CC0 (CREDITS.md table "Textures, sky and sounds"). Signs drawn by script |
| Our cab, outside and inside | 67 KB (drawing) | 157,851 + 86,521 triangles, 13.9 MB (D\assets\car\README.md, README_INT.md) | Blender by script (D\tools\car, D\tools\carint). Invented make |
| Five parked models, two drivers | shared | 23,352 to 24,654 triangles each; drivers 11,800 | Same scripts. Drivers cut from two of the passers-by |
| Damage and debris to look at | 82 KB | 84 hard pieces on the cab, 14 loose pieces | Code and script |
| Driving | 26 KB, 1 file | none | Code. Numbers fitted to the GTA VI table |
| Crash sums | 62 KB, 1 file | none | Code |
| Traffic | 37 KB, 1 file | none | Code |
| Cameras, smear at speed | 37 KB | none | Code |
| Frank | 412 KB, 9 files, 20% | 126,322 triangles, 18.8 MB | Our MetaHuman MH_TomL1, exported from Unreal in the run. Our jacket, jeans, jumper, boots |
| Passers-by and Alf | 402 KB, 16 files, 19% | 6 bodies, 30,157 to 34,888 triangles each | Our MetaHumans and garments, refitted by script; caps, scarf, belts made by script |
| Movement | in the two above | 125 clips from 57 Mixamo files (D\assets\anims\README.md:3); 104 are named in the code (my count) | Mixamo, plus moves the tool built itself |
| Sound | 87 KB | 91 named sounds, 375 files, 15 MB | Free recordings from freesound; the engine is three real recordings replayed in step with the revs |
| Words, small map, prompts | 21 KB | none | Code |
| Controls | 13 KB | none | Code |
| Jobs and their writing | 48 KB, about 260 lines of talk | none | Written in the run |
| Alf's repair scenes | 39 KB | none | Code |
| The file that joins all | 61 KB | none | Code |

Correction to our own notes: the advisor's notes say "about thirty Mixamo clips" (what-we-have/A-people.md:28). It is 125 clips made, about 104 in use.

About 87 MB of finished files are not used by the game: six older bodies (45 MB) and 80 clips fitted to each passer-by (42 MB, "the game does not load them", anims README).

## A2. What a picture costs

Known, for the whole only:

| Measure | Value | Source |
|---|---|---|
| A lap round the block, 1920 x 1080 | average 11.0 ms, slowest 33; 99.3 to 99.6% within 16.7 ms | D\TARGETS.md row I1 |
| Why 11.0 says little | the screen beats 91 times a second, so 11 ms is the screen's own beat | NOTES:9 |
| Card alone | 4 to 7 ms a picture | NOTES:9 |
| After four hard crashes, card | middle 8.5 to 11.2 ms, 19 of 20 pictures under 16.4 to 19.6 | D\measure\final\frames_after_crashes_two_builds.txt |
| Same, main processor | middle 5.1 to 6.0 ms | same |
| Same, drawing orders and triangles | about 1,040 orders, 8 to 11 million triangles, mirrors and shadows counted in | same |
| After hard crashes, on time | 79 to 98% in eight runs | TARGETS row I1 |
| Card memory | about 2.3 GB of 10 for one window | NOTES:94 |
| Start | 29 s the first time, 11 s after that | NOTES:25 |

Per part: **not known.** A test that leaves out one part after the other exists and was run (D\tools\tests\hardparts.mjs, NOTES:9), but its result is not in measure\final. The briefs set limits (town 8 ms, 1.8 million triangles, 700 MB: D\docs\briefs\WORLD.md:25; six people 0.8 ms of processor: PEOPLE.md:17). I found no record of whether they were met. The computer's own memory is not recorded.

Card memory by part, my sums from picture sizes, not measured: town about 390 MB (its pictures stay packed on the card, game\src\world\materials.js:77). Our cab about 430, Frank about 320, six passers-by about 340, parked cars and drivers about 210 (these unpack). So the cars and people together would take about three times what the town takes. That adds up to 1.7 GB, which fits the 2.3 GB of the whole.

## A3. Where it goes against our rules (list only)

1. **Mickey is alive.** canon.md:79-80: he "has died and left him Mickey's". Here he gives every order by radio (jobs.js:64; film 5.5: "Mickey: Frank, the crockery ... wants to go to the cafe").
2. **Frank is Mickey's driver.** Repairs "come off your week" (jobs.js:14). In canon he is the new owner and a stranger. The helper's brief called him "about 45, ex-docker" (CHARACTERS.md:4); canon.md:75 says 32, and the ex-docker is Ron.
3. **Alf** the mechanic is not in canon. Our cast already has another Alf: Alf Garside, 61, a ship's cook (stage-1-build, data/people/alf_garside.json:66).
4. **Arrow, words with yards, white ring, yellow route, corner map.** RULINGS.md:114 "no waypoints or markers", :113 "no minimap; a paper map and street signs". Film 24.0 shows map and arrow; jobs.js:58 makes the ring. The map can be switched off (main.js:97); I found no switch for the arrow.
5. **The view from the seat** is first-person. canon.md:15 "never first-person". He praised the three views tonight (PLAY-NOTES.md:3).
6. **Approved faces on strangers.** RULINGS.md:66 freezes Ron P2, Sheila S4, Darren S6. The passers-by are built on them: p1, p5, p6 on Sheila's, p3 on Ron's, p4 on Darren's (D\tools\frank\make_people.py:32-50, old names Lena, Rocco, Sam). Alf wears Ron's too (people.js:24). By my count 14 of the 17 people in the street.
7. **The crowd is not persons.** Whoever is out of sight is moved ahead of the player and "comes back in other clothes, with another walk" (people\life.js:1-3). canon's moat is lasting memory per person.
8. **Quay Street** is another street than ours. canon.md:27-39 has Mickey's on a shop parade there; here it is a yard on a harbour road. Albion Street, Chapel Hill and Custom House Hill are not in our map (no hit in data/map.json). RULINGS.md:48: streets come from our own map.
9. **One hour, one weather.** RULINGS.md:53 wants grey as the base, short bright spells, day and night. Here it is always low sun under dark cloud; the sun stands still (NOTES:113). The same line says no fog; the build has haze over distance (world.js:52, film 39.6).
10. **Red iron phone box** (world\street.js:12-14). RULINGS.md:56: "the KX100 phone box stays". The same line bars skips and pallets until real; both stand in the yard (layout.js:232, 282).
11. **Steel lamp columns**, 8 of 21 (layout.js:239-244). RULINGS.md:62: columns stay concrete.
12. **Sound**: RULINGS.md:117 "CC0 only". Three engine recordings are CC BY (CREDITS.md, "These must be named").
13. **Text in code.** RULINGS.md:114 "text out of code". All talk sits in the code: jobs.js, alfscene.js:24 and two lines in main.js.
14. **Other cars can hit Frank** with too little warning (final\runover_40.txt). canon.md:143-144: only the player's car can strike anybody. And after knocking somebody down Frank can neither help nor be chased (canon.md:144-145); Mickey says a line, and passers-by say one (jobs.js:32).
15. **Clothes** are his to approve in the game's camera (RULINGS.md:74), and trainers are barred. p4 "wears white shoes" (people.json:83). Frank's rule is black lace-up boots (RULINGS.md:77); a player saw "smooth clogs without laces" (p8:73).
16. **Screens** are in Gill Sans and Georgia. His pick of 1 October was the evening paper (what-we-have/C-talk-story-town-ui.md:102).
17. canon.md:234 still names Unreal as the engine.

## A4. How each part hangs on the rest

Table 2, from the import lines and the interfaces in D\docs\ARCH.md. "Library" is the picture library three.js.

| Part | Knows the library? | Needs | Its numbers | Tied to this block? |
|---|---|---|---|---|
| Driving (car.js) | no, imports nothing | a ground function | handling.json, 325 numbers | no |
| Crash sums (collide.js) | no | the list of solid things | handling.json, 105, some in code | no, reads any list |
| Cameras (camera.js) | no | ground, "is the way free" | handling.json, 261 | no |
| Traffic | no | crash sums, town's measures | handling.json, 61, some in code | yes: its road is a rounded rectangle round the block (traffic.js:18, 130) |
| Town as numbers (layout.js) | no | nothing | in code | it is the block |
| Town drawn (world) | yes | layout, baked light, visibility table | in code | yes: yard, shops, ends have fixed places; light is baked for this ground (world\light.js) |
| Our cab drawn | yes | crash outline, named parts of the model | in code | no |
| Damage look | yes | the outline from collide.js | in code | no |
| Frank | only at the edge: 7 of 9 files do not | car, model parts, crash sums, ground, clips fitted to this cab and to his own hands | in code (loco.js:10) | no, but tied to this cab and this body |
| Passers-by | mostly not: 12 of 16 files do not | layout, crash sums, Frank's clips | in code (who.js) | yes: windows, doors and bench spots have fixed places (who.js:23-35), four walks too (town.js:36) |
| Sound | no | events of car, Frank, people | in code | partly: yard, lane and water are fixed boxes (sound\town.js:5) |
| Small map | yes | nothing | drawn by hand in code (hud.js:22-27) | yes |
| Controls | no | nothing | in code | no |
| Jobs | yes, only for the ring | almost everything (it holds the whole game) | in code | yes: the route is counted along this ring of 512 m (jobs.js:43-48) |

Three.js is pinned to version 0.187.0 and its inner shader pieces are rewritten by name; the code stops with an error if three.js changes them (world\look.js:3).

How the driving is taken along is written down with sample code (D\docs\HANDLING.md:5-20). Nobody has tried it: untested.

## A5. Each part: how good

"I saw" means the film, the twelve pictures and our own previews. I describe; I do not rank engines.

**Town: streets, houses, shops, yard, sea, far view**
- His words: "overall visual quality" (PLAY-NOTES.md:3).
- Players: the place is praised in all fourteen reports. Faults were mended as they came: houses without sides (p2), a garage like a test level (p3), dolls in the cafe (p4:88), an empty cafe (p5:48), a hole in Albion Street (p14). "After that, it is four streets and a lane" (p13:61).
- I saw: long terraces where each house has its own colour, sills, curtains and chimneys; a wet road with patches; rope, boats and a crane behind the wall (film 39.6). Close to the lens some walls are plain (film 57.0, grey house on the left). The far hill and houses are flat shapes.
- Our own Unreal street, 13 December (L, branch wip, production/previews/morning-hook-day-2026-12-13.jpg): one short climbing street under an even grey sky, a road that mirrors the sky strongly, richer shop fronts with tiles, gilt letters and stock in the window, a town on the hill behind. The brick is one strong red all over. No cars. The people are small and stiff. Mickey's office is a room one enters in our Unreal and in our old browser build (what-we-have/B, section 3). In the driving build one can walk into the open workshop; the office, the net shed and the shops are solid blocks with a picture or a shallow room behind the glass (layout.js:204, 216).

**Light and weather**
- His words: part of "visual quality".
- Players: loved from the first (p1:105). Looking into the sun it burned out (p4, item 15); part of that was mended (NOTES:69).
- I saw: warm low sun on one side, slate-blue cloud on the other, long shadows, and pale haze towards the sun (picture_01, film 39.6). Under the lean-to it stays readable (film 5.5).
- Ours: grey rain, and a night with orange lamp pools and lit windows (wip, n16-5-s1/cam_hook-night-2026-11-17.jpg). The driving build has neither night nor rain.

**The car: model, inside, paint, damage**
- His words: "details (rust, dirt, paint)", "damage, debris after a heavy crash", "lights on the car, mirrors with reflection".
- Players: inside view praised from p1:104 on. "One clean flat blue. I see no rust" (p4:113). By p8:87 "rust, sagging bumper". The paint "looks printed" (p14:47), changed after that player.
- I saw: rust along arches and sills, dull bumpers, a worn sign (picture_12); after the crash an open bonnet over a real engine, a starred windscreen, a torn nose (film 57.0).
- Fault he found and no player did: the front wheels turn the wrong way (PLAY-NOTES.md:20).
- Ours: the cars of the old browser build are plain, flat-sided shapes without dirt (stage-1-build, look-quay-run-car/quay-run-car-own-front-corner-2026-12-14.jpg). Unreal had no car one could drive.

**Driving**
- His words: "car slows down when turning", "large turning radius", "car jerking a lot right and left when turning".
- Players: ten of fourteen said it turns too wide. TESTERS-WHY counts eight; the first two say it as well (p1:73, p2:118). Pulling away and braking were praised (p8, p12).
- Its table says all rows met (TARGETS.md, A to C). The rows A1 to A5 took GTA VI's usual turning, not its most (PLAY-NOTES.md:23).
- The slowing comes from three things added in the run (PLAY-NOTES.md:21). The jerk: likely, not shown.
- Ours: the old yard turned 74 degrees a second and rolled 225 m (L, driving-oneshot-2026-12-21/README.md).

**Crashes**
- His words: loves the damage and the debris. "Really night and day".
- Players: "no punch" (p1:25), "no violence" (p6:23), "no force" (p7:33). Then "the best thing in the game" (p14:60).
- I saw: a lamp post that leans, parts in the air, steam (picture_10, film 44 to 46).
- Known: after 8 mph into a wall she looks almost new (NOTES:22).
- Ours: I found no crash like it in the previews I looked at.

**Traffic**
- His words: none.
- Players: none in the first build (p1:20); later "a dummy" (p3), jams behind a parked cab (p9), then it steers round (p13).
- What is there: three cars at a time, no drawing in the file. Drivers never get out (NOTES:20).
- Ours: Unreal had outlines of cars only (what-we-have/B, section 6). That file names no traffic for the old browser build.

**Cameras**
- His words: loves "three camera views".
- Players: on foot beside walls it was a fault in almost every report, a grade 1 in p8:7. Still named in p13 and p14.
- One thing not in its table: in the final film the camera came 0.55 m closer after a hard stop and settled after 1.37 s, against a target of 0.05 to 0.25 m and 1 s (final\rows_film_and_test.txt, D5). The table says "0.07 m ... Met", from another test.
- Ours: he picked our on-foot camera from pictures (what-we-have/B, section 7).

**Frank**
- His words: "characters look like shit (face ok, body bad)", "running animation glitchy", "animations bad", "backwards: he turns round and walks forward". Loves: looks back when reversing, scoots over.
- Players: a fault in every round. "A doll" in the last (p14:25). Lifting the box, and getting in and out, were often praised.
- I saw: the face reads as a man; the jacket is one smooth blue shape with few folds, the hands hang open (film 57.0). When he sets off one bent arm sticks out behind (film 3.0).
- Test note: the limit for a jumping joint is 25 degrees a picture, and the legs are held at 24.6 before drawing, so that test can hardly fail (PLAY-NOTES.md:24).
- Ours: his walk in Unreal, picked move by move from recordings, passed his eye on 26 October (what-we-have/A, 1a).

**Passers-by**
- His words: "people reacting and jumping out of the way" (loves); "body bad".
- Players: jumping clear praised from p3:137. "Freeze like shop dummies" (p8:15). A man flat in the air like a plank (p5). In picture_11 the leap still looks like that.
- With little warning on a narrow pavement 27 of 58 are hit; all get up (NOTES:20).
- Ours in Unreal: people turn heads, gather after a broken window, are talked to. None of that is here.

**Clothes**
- His words on the separate clothes run: "Better than anything we've had so far but not convincing" (PLAY-NOTES.md:17). None of that run is in this build (D ..\clothes\REPORT.md, "Nothing has been put into the game itself").
- What is there: our autumn garments, refitted: 25 looks (REASSESSMENT-PREP).
- I saw: they hold at four to eight metres; close, seams and folds are painted rather than there (picture_10, the man at the right).

**Sound**
- His words: none. No player heard it (NOTES:15).
- What is there: an engine from real recordings, tyres, crashes, gulls, footsteps, shouts. No spoken words and no music: all talk is text.
- Ours: 97 recorded street sounds and Pocket voices, neither in any browser game.

**Small map, words, menus, controls**
- His words: none, beyond his pad failing at 20:26 and mended by 21:00 (NOTES:16, 116).
- Players: no map (p3:115), a "stamp" (p4:143), then a board over the picture (p7), then small. "A sign hangs in the middle of my view" (p12). The pause menu was called clear (p7, p11).

**The jobs and their writing**
- His words: none.
- Players: the first jobs were a grade 1 fault (p2, p3). From p6 on every report quotes the writing with pleasure: "That is not crockery, Frank. That is gravel."
- What is there: one first job, then horn, box, lap, box for ever (NOTES:112).

# PART B. HOW THE RUN WAS MADE

## B1. The clock

| Time | Hours in | What |
|---|---|---|
| 21 Dec 22:42 | 0.0 | Start; brief saved |
| 22:48 | 0.1 | First two helpers: Frank out of Unreal, movements onto his bones |
| 22:50 to 23:43 | 1.0 | GTA VI films measured by the lead, then by a blind second helper from 23:21 |
| 23:24 to 23:29 | 0.8 | Helpers for car outside, car inside, gathering, sound, town |
| 23:42 | 1.0 | A bare car in numbers tried against the table |
| 23:48 | 1.1 | Targets fixed |
| 00:05 | 1.4 | A test drives the car twice round the block without a picture, at the latest: **first drivable in numbers** |
| 00:37 | 1.9 | A tool films a lap, at the latest: **first drivable to look at** |
| 01:33 | 2.9 | First player |
| 04:34 | 5.9 | Third report done |
| 07:20 | 8.6 | Final light of the town baked |
| 17:27 | 18.8 | Fourteenth report done |
| 18:26 | 19.7 | Last change to the game |
| 18:23 to 19:55 | 21.2 | Last films, tests, table, pictures, minute of film |
| 20:05 | 21.4 | End; 55.7 GB of scratch deleted at 19:57 (NOTES:135) |
| 20:49 to 21:03 | - | His pad mended |

Two notes. A file's time is its last change, so "at the latest". The brief asked for eight hours; it went on to 21.4.

## B2. Where the hours went, on the clock

| Stretch | Hours |
|---|---|
| Measuring and fixing targets (helpers already building) | 1.1 |
| From targets to the first player | 1.8 |
| Fourteen players at work, report included | 5.1 |
| Between a report and the next player: mending, testing, freezing a copy | 10.8 |
| After the last player: mending | 1.0 |
| Last films, tests, pictures, clean-up | 1.6 |
| Waiting at a usage limit | none logged (tools\clock.json, "waits" empty) |

These are stretches of the clock, not hours of work. Mending went on while players played (NOTES:46). How the 10.8 hours split between building, testing and mending is not recorded. Waiting for a quiet PC is mentioned (NOTES:130) but not timed.

## B3. Helpers

- Named jobs with a written brief: Frank's body, movements, blind measurer, car outside with parked cars, car inside, gathering, sound, town, Frank and people in motion, passers-by. That is ten (D\docs\briefs).
- Fourteen fresh players on one brief (PLAYTEST.md). It forbids telling them what was wrong or fixed (NOTES:132).
- The lead kept driving, crashes, camera, traffic, screens, jobs (NOTES:108).
- Helpers came back for more rounds (NOTES:55, 62, 80). How many separate helpers there were in all is not recorded.

## B4. The rounds

The notes list the mending only from player 6 on. For rounds 1 to 5 I read it from file times and the next report; those lines are marked *.

| Player | Session | "Would you play an hour?" | Grade 1 faults | What came in after it |
|---|---|---|---|---|
| 1 | 01:33 to 01:43 | No, quarter of an hour | 2 | * traffic (p1:20, p2:42), leaning posts |
| 2 | 02:36 to 03:35 | No, 6 minutes | 2 | * sides on houses, Alf by radio (p3:56), arrow with words |
| 3 | 03:58 to 04:34 | No, 10 minutes | 2 | * small map, driver seen from behind |
| 4 | 05:04 to 05:41 | No, 7 minutes | 3 | * money for repairs; rust and dirt (tools\car\grime.py last changed 06:34, so in p5's or p6's build) |
| 5 | 06:23 to 06:49 | 20 minutes | 1 | * people in the cafe (06:52), breakable crockery, she stops by herself |
| 6 | 07:45 to 08:05 | 20 minutes | 2 | off posts and walls by herself; heave her out |
| 7 | 08:38 to 08:54 | Not yet | 0, one "2, or 1" | in by either door; view at the car door; men dive clear of each other |
| 8 | 09:34 to 09:46 | 20 to 30 | 1 | calm view at walls; the picture takes the blow; true mirrors |
| 9 | 10:22 to 10:34 | 15 | 1 | car brakes itself in corners; Alf comes to her; tail lifts |
| 10 | 11:30 to 11:46 | 20 | 1 | that braking out again; new sprint; steering wheel lowered |
| 11 | 12:44 to 13:05 | 15 to 20 | 0 | never rolls back; new walk; Alf's scene; smear at speed |
| 12 | 14:30 to 14:46 | half an hour, gladly | 0 | car sees the wall and slows; marks at low speed; relief in walls |
| 13 | 15:58 to 16:10 | half an hour, gladly | 0 | 77 places made solid; stick full at 82% |
| 14 | 17:14 to 17:27 | half an hour, gladly | 0 | straight in at the door; bumps with people; paint; box held level. Seen by no fresh player |

Sources: each report's last question and grades; NOTES:30 to 104.

**What he praised, and when a player first praised it.** By player 3: the look (p1:105), the wreck (p1:103), the mirror and the inside view (p1:104), lights (p2:185), lasting tyre marks (p2:181), looking back in reverse (p3:135), people hurrying clear (p3:137). That is eight, with the views counted apart from the mirror. Later: broken parts that stay in the street (p4:153; at p2 they were "flat paper confetti"); smoke, a fault at p1:47 and liked at p7:112; rust (p8:87); in from the wrong side (p8:88), finished after p14 (NOTES:96). The wreck was liked from p1, but each of the first nine called the blow itself weak or too short. From p10 on that is said of slow knocks only.

**Rounds that changed little.**
- Rounds 5 to 11, by the players' own answer: between 15 and 30 minutes, up and down.
- Rounds 12 to 14: always half an hour. What stopped them then was being on foot, and the size of the block.
- Corners: help added after p9, changed after p10, a second kind added after p12, the stick changed after p13 (NOTES:57, 64, 75, 92). Turning itself never changed, "because the rows fix it" (NOTES:42).
- Frank's body: worked on in nearly every round, still a doll at p14.

## B5. Thrown away and done again

- First drawing of the car and its damage (D\docs\old, 00:49). First list of jobs (D\docs\jobs_old.txt, 00:34).
- The repair, five times: a fade in the yard, a black screen by radio, Alf at the car in the dark, a scene, five scenes (p2, p3; NOTES:33, 59, 80).
- The help in corners (above).
- Hands lower on the wheel: tried and taken back (NOTES:70).
- People in the cafe: dolls, nothing, then pictures of people (p4:88, p5:48, guests.webp).
- The passers-by's bodies packed again at 11:05; the first six and their own clips are unused.
- Walls are at their third version, ground and sky at their second, by their file names (v3_walls, v2_ground, sky2). Likely, not shown: the earlier ones are deleted.

## B6. Beside it: the old way

From build/STATE.json on branch stage-1-build (it is not under production/lane/blueprint).

| Step | Sessions | Hours | Building | Checking | Tries |
|---|---|---|---|---|---|
| B2 The cab | 15 | 9.7 | 4.1 | 5.5 | 3 |
| B3 The driving yard | 12 | 9.9 | 6.3 | 3.6 | 3 |
| B2f mended after an AI playtest | 23 | 18.4 | 8.7 | 9.8 | 2 |
| B3f mended after the second | 13 | 10.6 | 4.3 | 6.3 | 1 |
| Together | 63 | 48.5 | 23.4 | 25.1 | |

16 December 16:54 to 19 December 07:22, 62 hours by the clock. Planned: 3.6 to 6.2 hours of building. Five building sessions were DeepSeek Flash (all four of its tries failed), nineteen were Opus 5.5, two stopped at the door. Not counted: the opening jobs of 15 December and step B3b (screens for his pad).

He gave up on it after five minutes, with ten faults (driving-oneshot-2026-12-21/README.md).

**What the two do not let us conclude.** They differ in at least these things at once:
1. Model: Opus 5.6 against Opus 5.5 and Flash.
2. Effort: max in the new run. For the old Opus sessions STATE.json records none.
3. One session that remembers for 21 hours, against sessions of about an hour with a handover.
4. One prompt of one page, against a step with fixed test scripts, two starting numbers and saves.
5. A game that stands alone, against a part that had to fit the whole game and all earlier checks.
6. Fresh players 14 times, against two AI playtests.
7. Ready bodies, clothes and movements allowed from the start, against stock people.
8. No limit on size (about 480 MB), against a browser page. How much that held the old one back: not looked at.
9. The new prompt already knew what had been wrong with the old one.
10. Hours: 21.4 is the clock with several helpers at once; 48.5 is a sum of sessions. The new run's helper hours are not recorded, so the two numbers cannot be set against each other.
11. He judged each once.

So we may say: this run gave a result he calls the best yet, and the old way gave one he left after five minutes. We may not say which of the eleven did it, that a second run would do the same, or that it was cheaper.

## B7. What I could not check
- Cost per part in milliseconds, and the computer's own memory.
- The cost of the run in weekly allowance.
- Sound: I have not heard it. Movement I judged from stills.
- Builds t1 to t14: deleted (NOTES:135). Rounds are read from reports and notes.
- Whether the driving code really runs in another game.

## B8. Trying to break my own result

Every pointer (file and line) in this paper was looked up again by a small script and read; eight had pointed at the wrong line in the first draft and were corrected.

Then ten lines drawn by chance, each checked again at the source:
- Seven held as written: sound tied to fixed places; the car's paint story; what the lead kept; the older bodies unused; effort; the new prompt; the two hour counts.
- Three did not and are corrected above: talk sits in three code files, not one; passers-by also say a line when somebody is hurt, not only the radio; the source line for the slowing was wrong, its content right.

Because three of ten had failed, ten more were drawn. All ten held: the screen's beat; pictures on time after crashes; Frank's role and age; one hour and one weather; the burned-out sun; the turning rows; his words on people; the first bare car; round 11; the old part having to fit the whole game.

While checking I also corrected two lines of our own notes: "about thirty Mixamo clips" is 125 made and about 104 in use, and "eight players said she turns too wide" is ten.

# Test 5. Do the two halves join?

## One page

Yes, for one street, without a picture.

For the first time both ran as one game. Frank walked to the car, got in, drove once round the block and put her into a lamp post in Quay Street at 19 mph. Darren and June on the pavement and Ada at her window saw it. Darren told Sheila. Frank's own Ledger says "Nobody saw". We saved, started a new program and loaded. All of them still knew.

Neither game was changed. A small new piece joins them.

How often it held:
- This story, ten times: ten.
- Forty other starts: 26. In the other 14 nothing broke. Nobody known by name saw it, or nobody told it within four hours.
- After loading, the same memories: 49 of 49.

Our rules add about a fifth to the driving build's sums.

What clashes most:
1. The town. Their block holds our Quay Street and Mickey's yard. The rest, and all 17 rooms, are missing.
2. The people. Theirs are 16 bodies that change clothes out of sight. Ours are persons.
3. After a hit their man walks again in six seconds. Ours has a broken leg and two weeks in hospital.
4. In our story Mickey is dead. In the driving build he is on the radio.
5. In 22 of those 26 the first two who talked were not in one place. Darren stood outside, Sheila sat in the office. That fault is ours.

Not shown: a picture, speed on your PC, a talk about the crash.

---

# Details

Written 23 December 2026, 00:36. Facts, and estimates where marked. No way forward is named here.

Short names: "ours" is the browser game on stage-1-build, "theirs" is the driving build. J is my folder, scratchpad/join. NOTES is the driving build's own NOTES.md.

## 1. What ran

| | Ours | Theirs |
|---|---|---|
| Copy | stage-1-build at 784777e90, taken 22 December 22:41 | builds\played-22-dec, the build as he played it, taken 22:40 to 22:41 |
| Checked | src and data equal to that commit, file for file | game/src equal to the frozen build, file for file. One small drawing helper (world/thin.js) came from the copy of 22:20, same size |
| Ran for real | clock, weather, 28 people by name and 29 without, their timetables, seeing, memory, gossip, the compiled town, police, money, all 29 systems, the save | car, crash sums, traffic, camera sums, all 17 walkers with their skeletons and falls, and in the one story Frank's own body |
| Did not run | the picture, the sound, Frank's hands and keys (player.js), our own cars, buses and patrol car (drive.js) | the picture, the sound, the words on the screen, the errands, Mickey's radio and Alf's repair (jobs.js) |

**What I had to fake**
- The page. Our game got an empty page to write on. A written choice ("Stop and help" or "Drive off") was answered by the test.
- The pictures inside their model files were cut out before loading. No sum reads them.
- The driver is a small steering program.
- In the forty other starts the car began at 20 mph, with Frank as a name at the wheel and no body. Where he had to hit a person he got up to 15 tries, because their walkers jump clear. Most runs needed one to four, one needed ten.
- Twenty-five lines of our own code are a copy, not a call (clash 10).

**The new piece**: J/join.mjs, 70 long lines, and two openers of 56 and 17. The first whole story ran within twenty minutes of the start. The rest of the evening went into checking.

**How it works.** Their clock steps 120 times a second. Ours takes one step after every second one of theirs. Our places are turned by a quarter and shifted, so that our Quay Street lies on theirs and our Mickey's lies in their yard. A person of ours who is out on that street gets one of their 16 walkers as a body. Our timetable says where he wants to be. Their code walks him there. Where the body really stands goes back into our record. The driving side's state sits in our save as one more system, by our own way of adding one (core.js, register).

## 2. The one story (J/onestory.mjs, seed 3)

| Seconds | Our clock | What happened | Whose code |
|---|---|---|---|
| 0 | 15:36 | Frank on foot in the yard. Ron, Darren, June, Kevin, Albert and Julie have bodies | both |
| 2.7 to 6.9 | 15:37 to 15:39 | he walks to the door, opens it, sits. Our game now says "in the car" | theirs, then ours |
| 7 to 89 | to 16:20 | once round the block, 10 to 20 mph, three other cars about | theirs |
| 89.0 | 16:20 | lamp post at 19.4 mph, dent 24 cm | theirs |
| 89.0 | 16:20 | our record: the cab was put into something on Quay Street, the quay end | ours |
| 89.0 | 16:20 | Darren (70 % sure), June (72 %) and Ada (61 %) saw it. They know it was the cab, not that it was Frank | ours |
| 168 | 17:00 | Darren tells Sheila (34 % sure). June tells Father Walsh | ours |
| 168 | 17:00 | Frank's Ledger: "Nobody saw" | ours |
| 168 | 17:00 | saved, a new program, loaded. Eight people know, the same eight. Thirty seconds later still all eight. Car and dent stand as saved | both |

Three saw it, two were told, three only heard the bang.

## 3. The numbers

**Time for one picture's worth of sums (1/60 second).** This cloud machine, quiet, 60 seconds of play each (J/bench_quiet.txt). A picture at 60 a second has 16.7 ms in all.

| | Middle | 99 of 100 are under | Worst |
|---|---|---|---|
| Theirs, 17 walkers, no body for Frank | 0.87 ms | 2.5 | 9.2 |
| Theirs without any walkers | 0.22 | 1.2 | 8.9 |
| Ours alone | 0.09 | 1.0 | 9.3 |
| Both joined | 1.48 | 3.1 | 14.6 |
| Both, and Frank's own body | 1.76 | 3.6 | 13.3 |

- Joined, our share is 0.23 to 0.26 ms, the joining piece 0.01.
- Our own written limit for rules is 1 ms in the middle and 4 ms at 999 of 1,000 (data/tune.json:162-163). If their sums counted as rules, both together would be over it here: 1.5 to 1.8, and 6.5 to 6.8.
- On his PC their sums took about 1.7 to 2.1 ms a picture after crashes (measure/final/frames_after_crashes_two_builds.txt, work less drawing). By the same share ours would add 0.3 to 0.4 ms. Worked out, not measured.

**Memory.** Theirs 257 MB, ours 160, both 335, with Frank's body 430. An empty Node takes 38. No picture was loaded, so this says nothing about the game with its picture.

**Save.** 64,000 to 134,000 characters in the forty starts, about 90,000 in the one story. Our limit is 200,000 (tune.json:171). The driving side's part is 1,150 to 1,810 characters.

## 4. Every clash I met

Hours are my estimates, for rules and code only, without drawing. No like case has been measured, except where a source is named.

**The town**

| No. | Clash | Where seen | How I got round it | Hours |
|---|---|---|---|---|
| 1 | Three maps. Ours where people live: 292 by 338 m. Our true map: 187 plots, Quay Street 57 m long with a 6 m road. Theirs: one block, 236 by 105 m, Quay Street about 190 m with a 9 m road | map.js:6; map.json; layout.js:350 | A quarter turn and a shift, for Quay Street and the yard only | 6 to 10 to seat our people on their block |
| 2 | Of the hours our 28 people spend out of doors, 55 % fall on their Quay Street, the part I joined. 41 % fall on none of their streets. 4 % would fall on their other streets, where in my join nobody known by name ever stands | J/strip.mjs | Whoever is outside goes on living, unseen | in no. 1 |
| 3 | We have 17 rooms, they have none one can enter. Our people spend 25 % of the week in a room and 21 % at home. On the street they appear and vanish: 326 times in thirty starts one of ours by name was set down where a turn of the head would show it | J/mapfit.mjs; J/sweep.jsonl | He is set down at his place, in view if need be | 10 to 20, each room's drawing extra |
| 4 | Their walkers, traffic and errands have the block written into the code | life.js:8, who.js:23, people/town.js:36, traffic.js:130, jobs.js:25 | Not needed on their block | 8 to 15 for any other map |
| 5 | Street names: our map calls Albion Street "the Hook" and Custom House Hill "Copper Row". The phone box to which our witnesses walk is 16 m from theirs | J/mapfit.mjs; walks.js:38; layout.js:246 | Left as it is | 1 |

The other way round is easier for the car alone: car.js and collide.js drove in both of our own maps and met a lamp post at 20 mph in 8 of 8 tries. They only wanted a list of solid things and the height of the ground (J/car_on_ours.mjs).

**The clock**

| No. | Clash | Where seen | How I got round it | Hours |
|---|---|---|---|---|
| 6 | 120 steps against 60 | their main.js:8; tune.json:173 | Two to one. It fits | 0 |
| 7 | Our hour is two minutes long. Once round the block takes 41 of our minutes. Their sun never moves | tune.json; NOTES:113 | Our rules go by our clock: at 20:30 they say night, the picture would say afternoon | 1 for rules, 4 to 6 for the picture (0-THE-WHOLE-GAME, question 15) |
| 8 | Ours stands still for a written choice, and jumps: ten minutes for the ambulance, hours for sleep. Theirs can only play on | cars.js:79; scenes.js:1932 | Both stand still together. After a jump of eight hours three people popped up in view | 3 to 5 |

**The car**

| No. | Clash | Where seen | How I got round it | Hours |
|---|---|---|---|---|
| 9 | Damage: five steps against real dents. From about 35 mph ours will not drive on and is fetched next day. Theirs is mended on the spot by Alf for 1 to 5 pounds | rules.js:1008; cars.js:98; jobs.js:14 | Both kept, side by side | 3 to 5, and one ruling |
| 10 | Our rule for "a crash happened" sits inside our own car's step and cannot be called | drive.js:408 to 487 | I copied 25 lines | 1 |
| 11 | Under 11 mph our rules hear no crash, theirs shows a dent. Theirs fall from 6 mph, ours are knocked down from 7 | rules.js:1007, 1012; person.js:17; NOTES:76 | Their report counts | 0.5 |
| 12 | Traffic twice. Ours has buses, fares and a patrol car. In one test our police pulled Frank over ("a blue light in the mirror") and no police car was there | law.js:377 | Only their cars run | 8 to 12 |
| 13 | A car of theirs can run somebody down. Ours has no such act. Nor has it one for a near miss, though they jump aside and shout about it | kinds.js; jobs.js:28 | Both are lost to memory | 2 to 3 |
| 14 | Our driving study uses its own exact mathematics, so a drive repeats in every browser. Theirs uses the browser's | qr/dmath.js | Left. In Node the same start gave the same story twice, word for word | 2 to 4 |

**The people**

| No. | Clash | Where seen | How I got round it | Hours |
|---|---|---|---|---|
| 15 | Sixteen bodies against up to 27 of ours out at once. They are moved and put into other clothes when nobody looks: 1,828 times in half an hour | life.js:63; J/soak.txt | People by name come first. A body that remembers something is never swapped. Whoever has no body sees nothing | 4 to 6, and 3 to 5 for each person's own face and clothes (0-THE-WHOLE-GAME, question 16) |
| 16 | Who decides where somebody goes? Ours go to a spot and stand. Theirs stroll for ever. Seven times in half an hour one of ours stood a minute at a wall, his spot behind it | J/soak.txt | Our timetable leads, their legs follow | 4 to 6 |
| 17 | After a hit: theirs are up in 5 to 8 seconds and limp away. Ours: broken leg from about 15 mph, 14 days in hospital | tune.json:934; J/sweep.jsonl | The record goes to hospital, the body walks off as somebody else | 4 to 8 |
| 18 | Frank twice: 1,620 lines of ours (talk, doors, carrying, fighting, all the prompts) and 949 long lines of theirs (his body) | player.js; frank.js | Theirs moved, ours only heard where he is | 12 to 25, not tried at all |
| 19 | People at their windows see by our rules. Their windows show nobody. That was 26 of 64 sightings | J/ten.jsonl, J/sweep.jsonl | Allowed and counted | with no. 3 |

**Seeing, words, saving**

| No. | Clash | Where seen | How I got round it | Hours |
|---|---|---|---|---|
| 20 | Our sight is flat, theirs has height. Parked vans hide nothing. Our lamps stand elsewhere: 32 of ours, 21 of theirs | seeing.js; collide.js:283 | Their ray, our rules. Lamps left | 3 to 5 |
| 21 | Mickey is dead in canon and is the voice on their radio. Their Alf is a mechanic, our Alf Garside a ship's cook | canon.md:79-80; jobs.js:17; data/people/alf_garside.json | Their words were not run | 2 to 4 |
| 22 | Two sets of shouting. One of their passers-by says "Mickey's Cars. I shall remember that" and remembers nothing | jobs.js:28 | Not joined | 4 to 8 |
| 23 | Money twice: our pence with a book, their pounds in a tin | state.js; jobs.js | Not joined | 2 to 3 |
| 24 | Theirs saves settings only | their main.js:15 | I save the car, its dents, what lies flat, who has which body. Not saved: what a body was doing, the traffic, errands, words | 4 to 6 |

Axes, metres and angles agree between their build and our old map: x east, z south, the same turning. Our true map runs north instead, so it is mirrored against both. Both sides use three.js 0.187.0, and their names for stored settings do not collide today.

Added up, without drawing, without no. 4 and without faces: about 80 to 140 hours. Estimate.

## 5. Trying to break it

| Try | Result |
|---|---|
| The one story with ten seeds | 10 of 10. In nine he met the lamp post, once another car |
| Ten set starts: other seeds, places, hours, days | 6 of 10. Twice nobody known by name saw it, once two saw it and told nobody, once at 20:30 there was nobody to drive at |
| Thirty more, drawn by chance before the first ran | 20 of 30. Six times nobody known by name saw it, four times nobody was told within four game hours |
| Where somebody known by name saw it | told on in 26 of 31, after 83 game minutes in the middle, 204 at most |
| Who could see it, worked out a second time by other code | same in 37 of 39. Both differences explained: one man was in view but had no body, one check was overwritten when the same car hit a second man |
| A save from before the crash | nobody knows of it, as it should be |
| A save while a man is in the air | our record says he is down, his body stands up and walks. A real gap (no. 24) |
| A jump of eight hours | nothing failed, three people popped up in view |
| Half an hour of play, 15:36 to 11:11 the next day | First try stopped at night: our rule puts Frank to bed and waits for the page's clock, which I had not wound. Second try: no fault, memory steady |
| The same seed twice | the same story, word for word |
| Tonight's newer files of both games (ours a83022f7a, 882 new lines; theirs at 00:32, six files changed) | the same story, joining piece unchanged. One seed only |

My first version had a hole: a man without a body saw a crash. It was mended before any count above. The unwound clock was mended after the first two rows. The one story, run again after that (seed 3), came out the same.

## 6. Faults of our own game, found on the way

None of these comes from the join.
- **Our compiled town lets people talk who are not together.** It passes stories by its own list of places. In the forty starts 51 of its 51 tellings had the two in different places. Our simpler talk (gossip.js) had them together in 7 of 7. The first telling came from the compiled town in 22 of 26 stories.
- **A man with a broken leg walks to the phone box.** Hospital takes him off the street, and the rule for witnesses puts him back (game/walks.js:94 to 100).
- **Our rules still say "Tom".** 55 lines in kinds.js alone. He has been Frank since 24 November.
- **A rule draws.** The fares rule moves a marker in the picture itself (fares.js:83).

## 7. What this test does not show

- Any picture, sound or feel. Nobody has seen these two halves together.
- Speed on his PC, or how much room is left once the picture is drawn.
- A person who answers about the crash. The talk was not run.
- Our crimes, fights, shops, doors or jobs with Frank's new body. They hang on clash 18, which was not tried.
- More than one street. The people of the other streets never met a car.
- That witnesses know it was Frank. In every start they knew only the cab.
- That 26 of 40 is what a player would get. The starts are mine, and most have the car set down in the road.
- The hours in section 4. They are estimates.

## 8. Where everything is

All in /tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/join. The story: `node onestory.mjs 3`. The forty: ten.json, sweep.json, `many.mjs`, results in ten.jsonl and sweep.jsonl, counted by sumup.py. The half hour: soak.mjs. The timings: bench.mjs. The tries of section 5: odd.mjs. Tonight's newer files: newer/ and newest/. Nothing was pushed, and nothing was changed on his PC or in /home/claude/lane. For the last test I fetched tonight's newer driving files. The shared copy in /mnt/user-data/uploads/driving/game is back to the build as he played it.

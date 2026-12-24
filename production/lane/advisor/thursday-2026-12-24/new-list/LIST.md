# The building list: one game that grows in pieces

24 December 2026, second version. The first was written this morning without reading the blueprint's chapters whole. This one was held against all twelve chapters, canon, RULINGS, the map's data and our own records of hours; CHANGES.md says what changed and why. Nothing here is agreed by Jafar beyond the sketch of six pieces.

- `parts.csv` holds every part with its step, what stands already and its size; `steps.csv` the steps, what each asks of him and both orders; `map.csv` every road, plot, place and room; `hands.csv` his 73 acts; `jobs.csv` which row pays for each of the 54 authored jobs.
- `CHANGES-BY-ROW.csv` holds every fault found in the first version, row by row, with its reason.
- `when.py` reckons the calendar, `make_list.py` writes this page, `check.py` proves that nothing is missing, twice, unpaid or before what it needs.

## The sums

| Piece | Steps | Hours as listed | With doubt | Of these with his PC |
|---|---|---|---|---|
| 1 The one evening (running) | 7 | 248 | 530 | 204 |
| 2 The real town under it, and the whole Hook | 21 | 791 | 1581 | 517 |
| 3 What he does with his hands | 12 | 371 | 714 | 235 |
| 4 The whole first week | 9 | 357 | 712 | 175 |
| 5 The story to its end | 22 | 829 | 1687 | 431 |
| 6 Unreal | 7 | first look 21, rest not sized | ? | all |
| **Pieces 2 to 5** | 64 | **2347** | **4694** | 1359 |

The first version said 1,779 hours for pieces 2 to 5, with doubt 3,493. The difference: 374 hours for mending what he names and for joining what ran side by side (it had none), about 60 for rooms, streets and people at the price our own tests expect for the tenth and not for the first, about 30 for rules that are far longer than their hour, about 115 for work no row had or a row had at nothing; some 10 fall away because work of this morning pays them.

**How the hours are counted.** Hours of a session, checks included.
- **Scaled from something measured:** a room 1 h (the first took 0.75 h, with nobody to serve in it; the same report expects 1 h for a tenth), a street 1.25 h (0.95 h for a dead end without a car; 1 to 1.5 h expected), a person 2.5 h down to 1.5 h (2.75 h the first, about 3 h the constable; 1 to 1.5 h expected, clothes another hour), a rule or part 1 h (160 hours of the old build held 165 rows) or more where its text is long (7,000 letters an hour in the old build's rule steps), a new movement 1.9 h, 250 written lines an hour.
- **Guess:** 67 hours in a hundred. That is the honest state of it: nobody has made these things here before.
- **With doubt:** scaled things half as much again, guesses two and a quarter times. The reason is our own record: 18 steps of the old build were planned at about one hour each and took 84 hours in building alone, four times the plan, and as much again in checking.
- **Trials and his notes:** 201 hours of fresh players and mending, 412 hours for what he names. In the old build half of all hours went into checking.

## When

| What he plays | Step | If every size holds | In the middle | With doubt |
|---|---|---|---|---|
| The evening | 1.3 | 1 January | 3 January | 21 January |
| A lap of the whole loop | 2.1 | 1 January | 10 January | 31 January |
| The first week as words | 4.1 | 6 January | 17 January | 13 February |
| A car he takes | 3.2 | 7 January | 26 January | 28 February |
| A chase | 3.3 | 9 January | 29 January | 5 March |
| Shops to walk into | 2.7 | 17 January | 11 February | 27 March |
| Arrested | 2.10 | 18 January | 19 February | 10 April |
| The first fight | 3.6 | 24 January | 27 February | 24 April |
| The whole Hook, in all weathers | 2.17 | 31 January | 22 March | 4 June |
| A free day in it | 2.19 | 8 February | 10 April | 5 July |
| Monday, off the ferry | 4.2 | 9 February | 12 April | 10 July |
| The first week | 4.9 | 20 February | 5 May | 19 August |
| A gun | 3.12 | 28 February | 8 June | 17 October |
| The Landing | 5.12 | 9 March | 13 June | 25 October |
| The story to its end | 5.17 | 20 March | 2 July | 25 November |
| Piece 5 closed | 5.21 | 23 March | 13 July | 18 December |

All in 2027. **Tell him the span from the middle to doubt**; the first column has never happened to us.

**What limits it is his weekly allowance, not the PC and not the number of windows.** On 23 December five runs cost about 14 hundredths of a week in eight hours: 0.35 for each session hour, at half price. From 4 January, 01:00, it costs double, and he wants everything stopped at 90 (24 December, 08:43). So one week pays for about 130 session hours, somewhere between 100 and 200: less than one session running round the clock. Three windows and five helpers round the clock would be about 1,300. This morning's reading was worse still, two points in 26 minutes with eight sessions; if that held, a week would pay for 80. Until 4 January the same week pays for about 260 hours, from today's reset to Monday and then once more: some 500 hours at half price, a fifth of pieces 1 to 5 as listed. After that the windows matter little; the order matters, since every hour goes to one thing and not to another. (One account is reckoned here.)
**His PC** gives about 30 working hours a day in three windows (23 December: four runs of ten to eleven hours; the night one of nine). One graphics card: speed may be measured only with one game window open, and looks are judged in it, so no two steps that change the same street run together. A new job waits below 15 GB free on C:.
**His eye and ear** hold work up in 8 places (steps.csv, column work_waits_for_him): voices twice, the first finished road, the first five people, the first rooms, the first fight, the first week, the story. Everywhere else the work goes on and his notes are mended behind it. All his looks together are about 66 hours, 26 of them the whole first week and the whole story.

What moves the end of the story most, reckoned from the middle (`python3 when.py --why`): whether the sizes hold (about nine weeks earlier or nine later), what a week pays for (eight and a half earlier at 200 hours, seventeen later at 80). Two windows instead of three: about a week. That he looks after three days and not at once: a day or two. Leaving the cheap days until 4 January half used: about a week.

**The end of 2027.** When piece 5 is closed, Unreal has 40 weeks left if every size holds, 24 in the middle, 2 with doubt. Nobody has sized Unreal; the only figure on record is an old guess of 11,152 hours. On what we know the date does not hold with everything drawn to the end here first. That is his to weigh, not ours to hide.

## The order

As he saw it: evening, real town, his hands, the first week, the story, Unreal. The recommended order keeps this and mixes the second and the third, so that he gets something for his hands every week. The first version proposed five changes. Held against the chapters:

1. **A car he can take, and a chase, early: right, with two mends.** The first players asked for it, he loves it most in what stands, and canon puts the hands first. But pulling a driver out needs two bodies that touch (3.1), and a chase needs other cars and all the roads (2.4), or it is a race on an empty ring. So 2.4, 3.1, 3.2, 3.3 in a row. Being caught is the evening's night at the station until 2.10 stands.
2. **Words first: right for the first week, half right for the seven.** The week in words (4.1) comes once the town's own rules carry the evening (2.2), or it is written twice. The seven weeks (5.1) wait for witnesses and arrest (2.9, 2.10): without them the case against him cannot run. His ruling of 7 December wants detail step by step.
3. **Guns, the held man, fire and the tunic after the first week: right** by the blueprint (guns rare and late, all four in its later stages), and nothing in week one needs them. It moves the guns behind the week, where his sketch had them before it: tell him.
4. **The docks only in week three: wrong.** Chapter 12 lets cold kill, in the cold store (3.8); Alison's fare goes to the burnt warehouse on Thursday (4.4); the honest morning is at the dock gate (4.5). He asked on 23 December for the whole Hook, and the helper is building all of it now. The docks stay in piece 2.
5. **A look at Unreal before the week is staged: against his word of 24 December.** What is lost by waiting, and nothing more: nobody knows our pace there until he says so, while about 396 hours at his PC go into streets, weather, rooms and people that are drawn again there; and if the pace is bad, we learn it in July instead of January.

When he plays each step he should have something that is new to him. Three steps have not: the night on the town's rules (2.2, played together with the lap of 2.1), who still knows on Sunday (2.3, a page) and every way through the week (4.8, nothing for him).

The recommended order, whole: 1.1, 1.2, 1.5, 1.7, 1.6, 1.3, 1.4, 2.1, 2.2, 4.1, 2.3, 2.4, 3.1, 3.2, 3.3, 2.5, 2.20, 2.6, 2.7, 2.8, 2.9, 2.10, 5.1, 3.5, 3.4, 3.6, 2.11, 2.12, 2.13, 2.14, 2.15, 2.21, 2.16, 2.17, 3.7, 3.8, 3.9, 3.10, 2.18, 2.19, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 3.11, 5.2, 5.3, 5.22, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 5.10, 5.11, 3.12, 5.12, 5.13, 5.14, 5.15, 5.16, 5.17, 5.18, 5.19, 5.20, 5.21, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7.

## Running since this morning

His PC: the night at the window (30 h at most), seven people (24), voices (16), Kiln (40), the street (24), Frank (24); three at once. The cloud: the evening's words, the town carrying the evening's rules (2.2), the whole Hook as streets and houses by code (2.1, 2.4, 2.13, 2.15, 2.17), the police chase on the real car sums (3.3). Whoever closes one of these changes its row here the same day.

## What is his to decide

1. **Scope.** On 14 December he took the whole story in the browser first. On this reckoning that leaves Unreal 2 to 24 weeks of 2027. Recommended: keep it whole until the first week stands and he has played it; that day decide with real hours whether weeks two to seven get their picture here or only there.
2. **Money.** Nothing now. If he wants outside voices or a month of Marvelous after hearing and seeing ours, that is asked then, with the two side by side.
3. **Story.** A shorter way to kill (poison, asked in the fight design), and robbing the bank (Q21): recommended no to both for this version. A score under the great scenes: nothing is built until he says so.
4. **Small and his:** the view from the driver's seat, which he praised and canon forbids. Recommended: keep it in the car only.

## What nobody can size

- **Two bodies touching** (3.1): tried twice, failed twice. Searches, arrests, holds, takedowns, disarming and pulling a driver out hang on it. After two failed goes the piece goes on at arm's length, and he is told.
- **Faces that speak in the browser** (2.18): never tried here.
- **A town that loads as he drives** (2.1): never tried by us; the whole of piece 2 hangs on it, so it comes first.
- **A police car that hunts** (3.3) and **fire** (3.11): nothing like them was ever built.
- **Rain** (2.14): the only try took 4.2 hours and failed.
- **How often he will say "not yet"** about faces, hair, clothes and voices. Frank took a day and a night to go from 39 to 60 marks of 100.
- **All of Unreal.**

## What was decided on the way

- **"Then guns" could not be kept whole in piece 3.** The gun in his hand can stand there (3.12). A shot in the street comes with the Landing (5.12), as the blueprint has it.
- **Nobody dies before a death is answered.** Fatal falls, drowning, the blow on a downed man, bodies, revenge and the inquiry stand together in 3.8; before it a blow ends at hurt (chapter 7.1).
- **The police station gets four rooms** (2.10), by his rulings of 25 November and 18 December. Eight more rooms the story plays in lie off the walked map: the ward, the licensing committee, the council counter, the bank manager, the solicitor, the magistrates, the visiting room, the Custom House. The first version had only the ward.
- **The last week is told as story round three has it**: no five mornings, no grading; five job files and two letters still tell the old one and are rewritten in 5.1.
- **"Strangers" and "fresh players" in the finish lines are AI players** who know nothing. Real people come once before Unreal, by his ruling of 21 November: his friends play the evening (1.4).
- **Kiln runs.** He lifted its pause this morning; its rows in piece 6 are only its Unreal end.
- **19 fight parts stand twice in the table.** Both rows are kept; the second counts nothing.
- **Left out, with the reason:**
  - OUT-01, OUT-03, OUT-04, OUT-05, OUT-06, OUT-07, OUT-08, OUT-09, OUT-10, OUT-11, OUT-12, OUT-13: left out by canon or his ruling; kept as a rule that a check holds.
  - OUT-02: left out by canon, but the view from the seat stands in the joined game and he praised it: his word is owed.
  - 9.14: replaced by his word of 23 and 24 December: one game grows in pieces, not three stages.
  - D22: left out by his answer of 25 November: no roof routes in chases.
  - CS-OUT: the fight design's own list of things left out on purpose.
  - INV-31: 200 to 300 residents: his own word of 24 November puts them after the first loops; 119 named people and passers-by who become kept people carry the game until then.
  - TP-R: settled by his ruling of 24 November: a late reply becomes a written line.
  - C13: speaking into a microphone: put off by his own word until live talk holds; the evening's rules already take a spoken line as text.
  - 6.11.1, 6.11.2, 6.11.3: the labs menu, the walking lab and the driving yard: replaced, since one game grows, and walking and driving were made anew in it.
  - RT-09: dropped by his ruling of 24 November.
  - 10.6: the other six districts come after release, his ruling of 28 October.
  - GD-06: no mods at release.

# Piece 1. The one evening (running)

Goal: he does something, somebody saw it, and the town makes something of it that he did not order. Agreed on 23 and 24 December (EVENING-1.md). Stands: the joined game of the last night (car, crash, traffic, one block by night, Rita's window, Mickey's office, Frank, Sheila, Ron, Darren, Constable Haigh) and the evening's rules and 2,479 lines without a picture.
Three lines run beside it by his own words of 24 December and hold nothing up: Frank close to (1.5), Kiln (1.6), more people, movement and sound (1.7). The first list did not have them.
Not to be sized: whether he accepts faces and voices at the first showing.

### 1.1 The night at the window (37 h, with doubt 82; 29 with his PC)
- He plays: Wednesday seven in the evening to Thursday nine: the pawnshop window, whoever saw it, the constable's knock, the morning after.
- Finish line: Two players who know nothing go through it by pad, two different ways, without a fault, and both can say who saw him and how they know.
- It asks of him: plays, about 60 minutes.
- The big things: Joining rules and picture for the night: nine places, clock, eleven choices on the pad, talk, sleep, morning. With the rows of this step it makes the 30 hours its order allows (X1.1a, 13.7 h, guess); Reading watchers (1.4.1, 3 h, guess); Reaching the witness (1.4.5, 3 h, guess); Damage by hand (1.6.14, 2 h, guess); Mickey's office and yard (4.3.1, 2 h, guess).
- From the blueprint: parts 1.1.1, 1.1.2, 1.2.1, 1.2.2, 1.2.3, 1.4.1, 1.4.2, 1.4.5, 1.6.8, 1.6.14, 3.6.8, 4.3.1, 5.4.2, 5.5.5, 5.10, 5.11.1, 5.11.2, 5.11.3, 5.11.4, 6.1.1, 6.7, 7.13, RT-18, 9.5, 9.7, 9.7.1, 9.7.2, 9.10, 9.11, 9.12, 5.12.9; stories S38, S39, S40; moments SM-02, SM-03; data data/content-words.json; technical TP-01, TP-07, TP-09; counted things INV-32, INV-33.
- Stands already: 16 on paper only, 15 in the joined game, 8 in the evening's rules, 3 in the town's code.
- Beside it, without his PC: The evening's words again, until nine typed lines in ten are understood.

### 1.2 Seven faces, eleven voices (52 h, with doubt 99; 48 with his PC)
- He plays: One page with three voices for each of the eleven; Ada, Peart, Rita, Jason, Danny, Brenda and Pauline from near and far.
- Finish line: He has chosen in ten minutes, and two fresh judges find no hole, no tear and no doll's arm on any of the seven in sun, shade and dusk.
- It asks of him: listens to voices, looks at faces, about 20 minutes. The next steps wait for it.
- The big things: Ada, Peart, Rita, Jason, Danny, Brenda, Pauline (X1.2a, 24 h); Three voices to choose from for each of eleven, then every written line spoken (X1.2b, 16 h, guess).
- From the blueprint: parts 3.2.6, 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.6.1, 5.6.2.
- Stands already: 5 in the joined game, 2 in the Unreal game.
- Beside it, without his PC: Nothing; both jobs need his PC, the voices only its processor.

### 1.3 The evening from five to a quarter past five (39 h, with doubt 84; 16 with his PC)
- He plays: All of it: two fares, Darren, Danny's twenty pounds, the last fare, Sheila's count, eighteen or short.
- Finish line: He plays it alone to the end and, asked only "what happened?", names one person and one thing that came of his own deed.
- It asks of him: plays, about 60 minutes.
- The big things: Two fares, Darren on the rank, Danny at the counter, the last fare, Sheila's count, Pauline on the radio in place of dead Mickey (X1.3a, 14 h, guess); The evening's words once more, two new first players (X1.3c, 8 h, guess); Typed-talk interpretation (RT-14, 3 h, guess).
- From the blueprint: parts 1.2.7, 1.2.11, 3.6.5, 3.6.6, 5.5.1, 5.5.2, 5.8.1, 6.1.2, 6.1.5, RT-14, 7.2, 7.11, RT2-20; rules R20.
- Stands already: 8 in the evening's rules, 5 in the joined game, 1 in the town's code.
- Beside it, without his PC: Two new first players of the words; the town's own rules (2.2) begin.
- After: 1.1, 1.2.

### 1.4 Danny's car (23 h, with doubt 48; 16 with his PC)
- He plays: Danny's car stands across the rank: round the corner, to the edge of the quay, or into the dock.
- Finish line: Each of the three ways is said back to him within a game day by somebody who saw it or was told, and the car still stands where he left it after a restart. His friends have played the evening by then, and what two of them name is mended.
- It asks of him: plays, about 60 minutes.
- The big things: A second car he can drive: the driving sums know one car (X1.4a, 4 h, guess); A car over the quay's edge and into the dock (X1.4b, 4 h, guess); His friends play the evening on his PC; what they say is mended (X1.4d, 4 h, guess); What Danny, Ron and the town make of it, three ways (scene 05 is written) (X1.4c, 3 h).
- From the blueprint: parts 1.1.4.
- Stands already: 1 in the joined game.
- Beside it, without his PC: What Danny, Ron and the street say to each way.
- After: 1.3.

### 1.5 Frank, close to (26 h, with doubt 59; 26 with his PC)
- He plays: Frank from half a metre in four lights, today's beside the new one.
- Finish line: Four fresh judges, not told which is which, put him at least eight marks above today's.
- Why it stands here: It runs beside the evening and holds nothing up.
- It asks of him: looks, about 10 minutes.
- The big things: Frank from half a metre to three: skin, eyes, a living face, hands, shoes, stubble (X1.5a, 24 h, guess).
- Beside it, without his PC: Nothing.

### 1.6 Clothes that move (44 h, with doubt 99; 43 with his PC)
- He plays: Frank's jacket on his back, walking; then four garments on four people.
- Finish line: Three garments each beat today's way with both fresh judges and cost no more to draw.
- Why it stands here: It runs beside the evening and holds nothing up.
- It asks of him: looks, about 10 minutes.
- The big things: Kiln: Frank's jacket, the constable's tunic, Ada's cardigan, Rita's blouse and skirt, Danny's leather jacket, with folds that change at each step (X1.6a, 40 h, guess).
- Beside it, without his PC: Nothing.

### 1.7 A street with people in it (26 h, with doubt 59; 26 with his PC)
- He plays: The evening street with twenty people, heard and seen, old and new one after the other.
- Finish line: Two fresh players choose the new street blind in people, movement and sound, and 58 pictures a second hold.
- Why it stands here: It runs beside the evening and holds nothing up.
- It asks of him: looks, about 10 minutes.
- The big things: Twenty people on the evening street, livelier movement, the sound of a street at night (X1.7a, 24 h, guess).
- From the blueprint: parts 5.2.1.
- Stands already: 1 in the joined game.
- Beside it, without his PC: Nothing.

# Piece 2. The real town under it, and the whole Hook

Goal: the evening's simple rules are replaced by the town's own, and the whole map can be walked and driven: 15 roads and lanes, 187 plots, 31 places to walk into, 64 rooms. `map.csv` names each of them with its step. Stands: the town's code (57 people with days, sight, memory, gossip; money, police, shops, saving; seen by him once, on 18 November), all of the map as data, 119 people with cards, looks and tempers, about 6,000 written lines.
He was told 60 to 100 hours for the Hook on top of the rules. Roads, houses, traffic, loading and 58 rooms come to about 158 hours here. A helper in the cloud has been making the streets and houses by code from map.json since this morning, 08:29, with twelve hours at most; if its road pleases him, a good part of this falls away.

### 2.1 The long loop (49 h, with doubt 103; 42 with his PC)
- He plays: A lap of a mile round the Hook in his cab: six roads at their true size, houses still plain.
- Finish line: Three laps at full speed on his wide screen: no picture later than 34 thousandths of a second, not two in a hundred late, and no street seen to appear.
- Why it stands here: No build of ours ever loaded a town while driving. If this stutters, the whole Hook does not stand, and we know it in the first week.
- It asks of him: plays; his yes to one finished road before the others are dressed, about 20 minutes. The next steps wait for it.
- The big things: Streets that load as he drives: never tried in any build of ours (X2.1a, 12 h, guess); The joined game takes its town from our map and no longer from its own block (X2.1d, 11.5 h, guess); The six roads of the 1,528 metre loop in plain houses (X2.1c, 7.5 h).
- From the blueprint: parts 4.1.4, 8.11.1, 5.12.7, 8.1.2; data data/map.json; technical TP-06.1, TP-06.3, TP-06.4.
- Stands already: 6 in the joined game, 1 in the town's code, 1 on paper only.
- Beside it, without his PC: The town's rules (2.2); the first week in words (4.1).
- After: 1.1.

### 2.2 The same night on the town's own rules (48 h, with doubt 107; 16 with his PC)
- He plays: The night at the window again, to be played together with the lap of 2.1: behind it fifty-seven people now see, remember and tell.
- Finish line: The evening's 2,076 cases pass on the town's rules, the save grows by less than 5,000 characters an hour, and two fresh players finish the night without naming a difference for the worse.
- It asks of him: plays it with 2.1, about 10 minutes.
- The big things: Our town runs inside the joined game: its clock, its sleep, its Frank (X2.2a, 13 h, guess); Our town passes the evening's 2,076 cases, so that one set of rules is left (X2.2c, 10 h, guess); Per-person memory store (2.3.1, 4 h, guess); Transmission (2.4.1, 4 h, guess); One sight and sound map for every watcher; stage-1 touch: S01 light/time; S05 seen and heard by constable (G12, 4 h, guess).
- From the blueprint: parts 2.3.1, 2.4.1, 7.8, 8.9, 8.11.2, 8.11.3, 9.3, 9.13.1, 9.13.2, 9.13.3; rules G12; data data/schemas.json, data/tools/; technical TP-02.1, TP-02.2, TP-02.3, TP-02.4, TP-02.5, TP-02.R, TP-03.1, TP-03.2, TP-03.3, TP-03.4, TP-03.5, TP-03.6, TP-03.7, TP-04, TP-05.
- Stands already: 23 in the town's code, 3 on paper only, 1 in the evening's rules, 1 in the joined game.
- Beside it, without his PC: Two thirds of it: rules and cases run in the cloud, only the last join needs his PC.
- After: 1.3.

### 2.3 Who still knows on Sunday (32 h, with doubt 58; 4 with his PC)
- He plays: One deed on a Monday; then a page that shows, day by day, who holds it, from whom, and how sure they are.
- Finish line: After seven weeks run by a program the save is under 200,000 characters, nobody has lost a memory over three restarts, nobody holds one without a chain, and the same start with the same deeds gives the same Sunday twice.
- It asks of him: looks at a page, about 5 minutes.
- The big things: Every save of his opens in the next build: converter, stand-ins for what was removed, a reported fault played again (X2.3e, 3 h, guess); Who told it, and how he knew (X2.3d, 2.3 h, guess); A crash, a closed tab, a lost picture card: back at the last deed, and the fault written down for us (X2.3f, 2 h, guess).
- From the blueprint: parts 2.1.3, 2.2.1, 2.2.2, 2.2.3, 2.2.4, RT2-03, 2.3.2, 2.14, 9.6, 2.14.2; rules L1, L2, L3, L4, L5, L6, L7, L8, G01, G03, G07, G08, R02, R03, R04, R06, R12, R15, R17, R18, R22, R23; data data/tune.json, data/ties.json; technical TP-06.2, TP-06.5, TP-06.6, TP-08.1, TP-08.2, TP-08.3, TP-08.4.
- Stands already: 15 in the evening's rules, 14 in the town's code, 12 on paper only.
- Beside it, without his PC: All but a little: this is the town's mind.
- After: 2.2.

### 2.4 Every road, with traffic (36 h, with doubt 72; 22 with his PC)
- He plays: Anywhere he likes: all fifteen roads and lanes, other cars on them, lamps at night, name plates at the corners.
- Finish line: From the landing to North Road in 60 to 100 seconds among other cars, and in an hour of traffic no car stands stuck for more than five seconds.
- It asks of him: plays, about 30 minutes.
- The big things: The rest of the Hook (4.1.2, 11.3 h); Traffic drivers (4.5.1, 10 h, guess); 91 street lamps and the light for all of it (X2.4b, 4 h, guess).
- From the blueprint: parts 4.1.2, 4.1.3, 4.1.5, GD-01, FIT-G1, 4.5.1; his decisions D19; data data/map-topdown.svg; technical GV5; counted things INV-22, INV-23.
- Stands already: 8 on paper only, 2 in the town's code, 1 in the joined game.
- Beside it, without his PC: The words of forty fares.
- After: 2.1.

### 2.5 Five who belong here (40 h, with doubt 79; 26 with his PC)
- He plays: Kevin, Terry, Lee, Julie and Wayne; he picks one and follows them for a day.
- Finish line: Any of the five can be followed from door to door for a whole game day without appearing, vanishing or changing clothes in sight, and he has said yes to them before the next seven are made.
- It asks of him: plays; his yes to the first of its kind before the rest are made, about 20 minutes. The next steps wait for it.
- The big things: Everybody's home and work seated on our map (X2.5c, 8 h, guess); Three regulars first: Lee, Julie and Wayne (X2.5a, 7.5 h); Schedules of named people (2.1.1, 5 h, guess); Firm's people (INV-02, 5 h); Own lines of the twenty-five, about 750 (X2.5b, 3 h).
- From the blueprint: parts 2.1.1, 3.2.2; rules G09; data data/cast.json, data/people/, data/routines.json, data/lines/own-*.json; technical GV2; counted things INV-02.
- Stands already: 6 on paper only, 2 in the town's code, 1 in the joined game.
- Beside it, without his PC: Their own lines, about 750.
- After: 2.1, 2.3.

### 2.6 The street by the hour (41 h, with doubt 83; 23 with his PC)
- He plays: The rank at eight, at noon, at six and at midnight; a face that knows something and shows it.
- Finish line: The number of people lies inside the blueprint's bands at all four hours, and two of three fresh players point out the person who knows something without a word being said.
- It asks of him: plays, about 30 minutes.
- The big things: Two sets of shouting become one (X2.6b, 6 h, guess); Passers-by (distinct bodies) (INV-07, 4 h, guess); Showing what people know (2.4.3, 3 h, guess); Controls (6.6, 3 h, guess); Reputation is the town's reading of Frank, per person; stage-1 touch: S06 the deed comes back (2.4.4); 7.7 rises S28 (G26, 2.1 h); Crowd movement and avoidance (2.1.5, 2 h, guess).
- From the blueprint: parts 1.4.7, 2.1.2, 2.1.5, FIT-G9, FIT-G10, 2.4.3, 2.12.4, 2.19, 3.2.3, 3.2.4, 3.6.3, 3.6.4, FIT-F19, FIT-L01, 5.1.5, 5.2.5, 5.2.6, 6.9, 6.6; rules G02, G23, G26; data data/timetables.json, data/crowd.json, data/lines/shared-street.json, data/lines/directions.json, data/line-situations.json; counted things INV-03, INV-07, INV-09, INV-10, INV-11.
- Stands already: 18 on paper only, 7 in the town's code, 7 in the joined game.
- Beside it, without his PC: Shared street lines for the situations that lack them.
- After: 2.20, 2.4.

### 2.7 Doors that open (44 h, with doubt 82; 39 with his PC)
- He plays: The caff, the grocer, the newsagent, Rita's, the ironmonger: nineteen rooms, walked into from the street.
- Finish line: All nineteen open and shut by their hours, somebody serves or sends him out, and what he buys is his and is paid for.
- It asks of him: plays; his yes to the first of its kind before the rest are made, about 20 minutes. The next steps wait for it.
- The big things: Shops and workplaces (4.3.3, 19 h); Interaction animation (5.2.3, 5 h, guess); Doors, stairs and thresholds (1.1.3, 4 h, guess); Purses, tills and shops (2.7.5, 2.2 h).
- From the blueprint: parts 1.1.3, 2.2.6, 2.7.5, FIT-G8, 4.3.3, 5.2.3; data data/rooms.json, data/places.json.
- Stands already: 4 on paper only, 3 in the town's code, 1 in the joined game.
- Beside it, without his PC: Prices, hours and what each shop refuses.
- After: 2.20, 2.4.

### 2.8 A week's money (46 h, with doubt 89; 22 with his PC)
- He plays: Fares across the Hook, five debts in the book, the tin, the rent, the wash at Sheila's count.
- Finish line: In a week run by a program every pound comes from somebody, and a fresh reader of the screen alone can say what is owed by Friday and which money cannot be explained.
- It asks of him: plays, about 30 minutes.
- The big things: Fare people (INV-06, 8.3 h, guess); Crashes, damage and unsticking (1.2.4, 4 h, guess); 40 fare people with 80 rides, wrinkle and Pauline's way; Complete structure; most words TO WRITE (data/fares.json, 3 h); Clean money and the fare book (2.7.1, 2.5 h, guess); Fare people (3.4.1, 2 h, guess).
- From the blueprint: parts 1.2.4, 1.6.9, 2.7.1, 2.7.2, 2.7.3, 2.7.4, 2.7.7, RT-17, 2.8.1, 2.8.2, 3.4.1, 3.4.2, 3.4.3, FIT-G7, FIT-F20, 3.5.6; rules G04, G20, R10, R14; stories N01; data data/fares.json, data-sweep/DATA-SWEEP-2026-11-25.md, data-sweep/DATA-SWEEP.csv, economy/ECONOMY-DESIGN-2026-11-26.md, economy/PRICES-WAGES-1990.md; counted things INV-06, INV-12, INV-13, INV-18.
- Stands already: 16 in the town's code, 13 on paper only, 1 in the joined game.
- Beside it, without his PC: Nearly half of it: the money rules and the words of 80 rides.
- After: 2.7.

### 2.9 Seen and told, by anybody (22 h, with doubt 39; 9 with his PC)
- He plays: Break anything, anywhere; whoever saw it does what is in them: rings, tells a friend, says nothing.
- Finish line: In thirty starts at thirty places every report and every rumour has a chain back to somebody's eyes, and an unseen deed is found by whoever comes past next.
- It asks of him: plays, about 30 minutes.
- The big things: Police after a deed (2.6.10, 2.7 h); The beat constable (2.6.1, 2 h, guess).
- From the blueprint: parts RT2-19, 2.2.5, 2.5.1, 2.5.2, 2.5.5, RT2-10, 2.6.1, WI-P07, 2.6.10, FIT-G5; rules R05, R07; stories S10; moments SM-08; his decisions D04, D37; data data/police.json; counted things INV-08, INV-25.
- Stands already: 7 on paper only, 6 in the town's code, 5 in the evening's rules, 1 in the joined game.
- Beside it, without his PC: The rules for witnesses, told versions and finds.
- After: 2.6.

### 2.10 Taken in (35 h, with doubt 62; 21 with his PC)
- He plays: Searched in the street, taken to the station, asked questions he can lie to, out again hours later.
- Finish line: The officer who asks knows only signed statements and finds, three lies out of three are held against him later, and the game never ends there.
- It asks of him: plays, about 30 minutes.
- The big things: A second constable and the sergeant (X2.10a, 5 h); The police station (4.3.7, 4.5 h); The arrest interview (2.6.11, 4 h, guess).
- From the blueprint: parts CS-19, 2.6.2, 2.6.3, 2.6.4, WI-P03, WI-P08, 2.6.11, 4.3.7; rules G15, G16, R11, R13; fight parts CS-19; stories S11, N11; his decisions D14, D15, D24.
- Stands already: 9 on paper only, 6 in the town's code, 3 in the evening's rules.
- Beside it, without his PC: The interview's rules and lines.
- After: 2.9.

### 2.11 Talk to anybody on the street (41 h, with doubt 78; 16 with his PC)
- He plays: He types what he likes to any of the twenty-three who then live there.
- Finish line: Of forty new questions thirty are answered aloud within two seconds, the rest by a written line, and no answer says what that person cannot know.
- It asks of him: plays, about 30 minutes.
- The big things: Live talk (3.6.1, 8 h); Every kind of deed in plain words for the talk; voice and picture share one machine (X2.11b, 7.5 h, guess); A talk card for each of the twenty-three who live there by then (X2.11c, 3 h, guess); Claim check (3.6.2, 2 h, guess); Hear it again, the talks of the day, a man's patience, a line nobody understood (6.7+2, 2 h).
- From the blueprint: parts 2.14.1, 3.6.1, 3.6.2, 3.6.7, 5.6.3, 8.6.1, 8.8, RT-15, 8.12.1, 8.12.2, 8.12.3, 9.8, 10.11, 6.7+2; rules R01, R21; moments SM-10; data data/lines/frank.json, ai-brain/BRAIN-SWITCH.md, ai-brain/RESULTS.md, VARIANTS.md, SAMPLES.md, REVIEW.md, SUMMARY.md, ai-brain/brain_harness.py, ai-brain/inputs/; technical TP-10.1, TP-10.2; counted things INV-30.
- Stands already: 11 on paper only, 9 in the Unreal game, 3 in the town's code, 2 in the evening's rules.
- Beside it, without his PC: Turning every kind of deed into plain words for the talk.
- After: 2.9.

### 2.12 The book, the map and the menus (33 h, with doubt 65; 15 with his PC)
- He plays: Sheila's Ledger, the folded paper map, saving, settings.
- Finish line: A newcomer says from the book alone what comes next and where, finds three named places within three minutes each, and reaches every setting by pad.
- It asks of him: plays, about 30 minutes.
- The big things: Map, fare book, letters, the paper and signs in their finished look, the map first (X2.12b, 8 h, guess); The paper map (6.3, 3 h, guess); Menus (6.4, 3 h, guess).
- From the blueprint: parts 6.1.3, 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.3, 6.4, AX-01, AX-02, AX-04, AX-06, AX-07, AX-09, AX-10, 6.2.8; rules G21, R08; his decisions D26; data data/paper-map.svg, data/ledger-texts.json, data/ui-text.json; counted things INV-19.
- Stands already: 14 in the town's code, 6 on paper only, 2 in the evening's rules.
- Beside it, without his PC: The texts, and the drawing of the map.
- After: 2.8, 2.9.

### 2.13 Quay Street, finished (40 h, with doubt 90; 27 with his PC)
- He plays: Quay Street and Back Parade as they shall look, by day.
- Finish line: Three fresh judges, shown it unlabelled among finished games, give it at least the 62 of 100 that the joined game's block has now.
- It asks of him: looks, then plays, about 20 minutes.
- The big things: Quay Street (4.1.1, 15 h, guess); Sounds (INV-29, 6 h, guess); Props and street furniture (4.4, 3 h, guess); 1990 detail (4.9, 2 h, guess).
- From the blueprint: parts 4.1.1, 4.4, 4.9, 5.3.2, 5.3.4, 5.5.3; data data/sounds.json; counted things INV-29.
- Stands already: 7 in the joined game, 1 on paper only.
- Beside it, without his PC: Nothing; this is picture.
- After: 2.1.

### 2.14 Rain, dry and dark (49 h, with doubt 108; 42 with his PC)
- He plays: One day that goes from dry to rain to wet to dry, and into the night, on every road.
- Finish line: The yard behind Mickey's is as wet as the street, the puddles come and go, and 60 pictures a second are kept with eight people near.
- It asks of him: looks, then plays, about 20 minutes.
- The big things: Weather (4.8, 6 h, guess); Day and night (4.7, 4 h, guess); Wetness on every material (5.12.1, 4 h, guess); The puddle ground and its reflections (5.12.3, 4 h, guess); Rain (5.12.4, 4 h, guess); Day exposure and sky (5.4.1, 2 h, guess).
- From the blueprint: parts 2.1.4, 4.7, 4.8, 5.3.3, 5.4.1, 5.4.3, 5.5.4, 5.12.1, 5.12.2, 5.12.3, 5.12.4, 5.12.6, 5.12.8, 1.2.1+2; data data/light-weather.json.
- Stands already: 10 in the joined game, 3 in the town's code, 2 on paper only.
- Beside it, without his PC: What rain does to sight, sound and who is out.
- After: 2.13, 2.4.

### 2.15 North Road and Chapel Lane (19 h, with doubt 43; 13 with his PC)
- He plays: The terraces where people live: a hundred front doors.
- Finish line: Two fresh players sent to three addresses find them by number and landmark, and none calls two houses the same.
- It asks of him: looks, then plays, about 20 minutes.
- The big things: Building kits (5.3.1, 10 h, guess); Grime, contact darkening and world-space variation (5.12.5, 2 h, guess).
- From the blueprint: parts 4.10, 5.3.1, 5.12.5.
- Stands already: 2 in the joined game, 1 on paper only.
- Beside it, without his PC: The shapes of the houses, by code from the map.
- After: 2.4, 2.5.

### 2.16 Behind their doors (42 h, with doubt 72; 39 with his PC)
- He plays: Ada's front room, the flat above Mickey's, the chapel, the doctor, the snooker hall, Iveson's hut: thirty rooms.
- Finish line: Each can be entered as its owner or the hour allows, nobody stands in a wall, and the camera never leaves the room.
- It asks of him: looks, then plays, about 20 minutes.
- The big things: Homes, flat, chapel, hall, doctor, barber, clubs, Wayne's pawn, second-hand shop (X2.16a, 28 h); Iveson's yard and hut (4.3.5, 2 h).
- From the blueprint: parts 4.3.2, 4.3.4, 4.3.5, 4.3.6; counted things INV-24.
- Stands already: 5 on paper only.
- Beside it, without his PC: Nothing much; the rooms' data is finished.
- After: 2.15, 2.7.

### 2.17 The basin and the docks (38 h, with doubt 80; 29 with his PC)
- He plays: The fish dock at dawn, the cold stores, the dock gate, the crane.
- Finish line: Fresh judges name the five working places without being told, and the long loop still passes 2.1's finish line.
- It asks of him: looks, then plays, about 20 minutes.
- The big things: Old Basin, fish dock, cold stores (4.2.2, 15 h, guess); Garage, net loft, Harbour Board, cold store, warehouse offices (X2.17a, 9 h); Dock gate, customs, Harbour Board (4.2.3, 4 h, guess).
- From the blueprint: parts 4.2.2, 4.2.3.
- Stands already: 2 on paper only.
- Beside it, without his PC: Nothing; this is picture.
- After: 2.4, 2.7.

### 2.18 Voices, and faces that speak (43 h, with doubt 97; 41 with his PC)
- He plays: Twenty-five more people he can hear, with mouths that move.
- Finish line: He listens to three lines of each on one page and sends back fewer than five, and no fresh judge says that a mouth moves for somebody else's words.
- It asks of him: listens to voices, about 30 minutes. The next steps wait for it.
- The big things: A voice for each of the twenty-five, and mouths that fit (X2.18a, 15.8 h, guess); Faces and mouths (5.2.4, 9 h, guess); The fares speak (X2.18c, 4 h, guess).
- From the blueprint: parts 5.2.4, 5.2.9, 5.5.7.
- Stands already: 2 in the Unreal game, 1 in the joined game.
- Beside it, without his PC: Talk cards for the twenty-five.
- After: 2.11, 2.21.

### 2.19 A day without a script (30 h, with doubt 67; 17 with his PC)
- He plays: A free Thursday in the whole Hook.
- Finish line: Four strangers play a day each: three of them tell of something that came of their own doing and that nobody had arranged, none was ever stuck, and 60 pictures a second held everywhere.
- It asks of him: plays a day, about 60 minutes.
- The big things: Four strangers play a free day, what two of them name is mended; 60 pictures a second everywhere (X2.19a, 16 h, guess); The 126 small basics of the checklist, run once: camera in narrow rooms, a pad pulled out, a save that cannot be written, a door blocked by a body (X2.19b, 8 h, guess).
- From the blueprint: parts 8.10, 8.1.1.
- Stands already: 2 in the joined game.
- Beside it, without his PC: Ten thousand days run by a program without a picture.
- After: 2.12, 2.10, 2.14, 2.17, 2.16, 2.18.

### 2.20 Seven more who belong here (25 h, with doubt 44; 22 with his PC)
- He plays: Seven more regulars of Quay Street, each with a day of his own.
- Finish line: Any of the twelve can be followed for a whole game day without appearing, vanishing or changing clothes in sight.
- It asks of him: looks, about 10 minutes.
- The big things: Seven more regulars of Quay Street (X2.20a, 17.5 h); Their routines walked and their own lines spoken as text (X2.20b, 2 h, guess).
- Beside it, without his PC: Their lines and routines.
- After: 2.5.

### 2.21 Thirteen more neighbours (36 h, with doubt 62; 33 with his PC)
- He plays: The people behind the doors of North Road and Chapel Lane.
- Finish line: Two fresh players shown thirteen faces call no two the same, and each neighbour comes home to a door of his own.
- It asks of him: looks, about 10 minutes.
- The big things: Thirteen more who live there (X2.15b, 26 h); Their routines, homes and names on the doors (X2.21b, 2 h, guess).
- Beside it, without his PC: Routines and lines of the thirteen.
- After: 2.15, 2.20.

# Piece 3. What he does with his hands

Goal: steal a car and be hunted, fight, go unseen, break in, and at last hold a gun. Stands: the driving, the crashes, people who leap clear, a box that is carried and stowed; in the town's code rules for all of it, with first blows and a chase that lasted one second; on paper the whole fight design with 44,000 fights run by a program. The rules of a police chase run in the cloud since this morning. `hands.csv` names all 73 acts of the verb book with their steps.

### 3.1 Two men take hold of each other (19 h, with doubt 43; 18 with his PC)
- He plays: Frank takes a man by the collar, shoves him against a wall, is thrown off.
- Finish line: In ten filmed holds and ten shoves a fresh judge sees the hand on the cloth every time, and nobody passes through anybody.
- Why it stands here: Two bodies touching was tried twice and failed twice. Holds, takedowns, searches, arrests and disarming hang on it. After two failed goes the piece continues with blows and falls at arm's length, and he is told.
- It asks of him: plays, about 10 minutes.
- The big things: Grabs, holds and the ground (CS-08, 9 h, guess); Clip sourcing and cleanup (5.2.7, 3 h, guess).
- From the blueprint: parts CS-08, 5.2.7, 9.9; fight parts CS-08.
- Stands already: 2 on paper only, 1 in the town's code, 1 in the joined game.
- Beside it, without his PC: Nothing; this is bodies.
- After: 1.1.

### 3.2 A car that is not his (21 h, with doubt 42; 13 with his PC)
- He plays: Any of five parked makes: force the door and drive it away; stop one that moves; or pull the driver out.
- Finish line: It takes about six loud seconds, the owner finds it gone and is seen going to report it, and from then on the police know the plate and nobody blames the firm.
- It asks of him: plays, about 30 minutes.
- The big things: Car designs (4.6.1, 4 h, guess); Taking a parked car (1.2.10, 3.8 h); Five parked makes can be driven (their owners' walk to report is 2.5.1's) (X3.2a, 3 h, guess); A moving car stopped by standing in its way; a ride hidden in the back of a van (X3.2b, 2.5 h).
- From the blueprint: parts 1.2.9, 1.2.10, GV-01, 4.6.1; data data/vehicles.json; technical GV8.
- Stands already: 2 in the town's code, 2 in the joined game, 2 on paper only.
- Beside it, without his PC: What owners, neighbours and police make of a taken car.
- After: 1.4, 2.1, 2.2, 3.1.

### 3.3 The blue lamp in the mirror (30 h, with doubt 62; 22 with his PC)
- He plays: A police car sees him, follows him round the loop, loses him or stops him.
- Finish line: Of fifty chases by a driving program every one ends lost, caught, wrecked or at the edge of the map, half of them after one to three minutes; and he loses one himself without being told how.
- It asks of him: plays, about 30 minutes.
- The big things: Car chases (1.5.3, 9 h, guess); Cars (INV-26, 5 h, guess).
- From the blueprint: parts GV-03, FIT-G2, 1.5.3, FIT-G3, FIT-F03, FIT-F04, DP5-C01, DP5-C02, DP5-C03, 2.6.7, RT2-16, 1.2.2+2; technical GV3; counted things INV-26.
- Stands already: 8 in the town's code, 4 on paper only, 2 in the joined game.
- Beside it, without his PC: What the police know after a chase, and for how many days.
- After: 3.2, 2.4.

### 3.4 Somebody under the wheels (19 h, with doubt 41; 10 with his PC)
- He plays: Stop and help, or drive on.
- Finish line: Whoever is hit lies there until the ambulance he can watch, is missing from her place for the days the table says, never dies, and both answers come back to him.
- It asks of him: plays, about 30 minutes.
- The big things: Cars and people (1.2.5, 6 h, guess); Ambulance and the hospital (2.18, 3 h, guess); Running somebody down becomes a deed that people remember (X3.4a, 2.5 h, guess).
- From the blueprint: parts 1.2.5, FIT-F05, FIT-P04, 2.18; stories S20.
- Stands already: 2 in the town's code, 2 in the joined game, 1 nowhere.
- Beside it, without his PC: Being run down becomes a deed people remember.
- After: 3.3.

### 3.5 Down the back lanes (17 h, with doubt 30; 10 with his PC)
- He plays: On foot from a constable: the ginnel, the low wall, a dark yard; or a hand on his collar.
- Finish line: Out of sight for seven seconds he is lost and searched for, in sight he is never lost, in fifty runs of a program and three of his own.
- It asks of him: plays, about 30 minutes.
- From the blueprint: parts 1.1.8, FIT-G4, CS-28, 1.5.1, 1.5.2, 1.5.4, RT2-22, WI-P10; fight parts CS-28; stories S19.
- Stands already: 7 in the town's code, 3 on paper only.
- Beside it, without his PC: The search after he is lost.
- After: 3.1, 2.10, 2.4.

### 3.6 The first fight (50 h, with doubt 97; 35 with his PC)
- He plays: Lee, on the quay, with people looking.
- Finish line: He wins one and loses one and says it feels right; a program that only hammers the button wins at most fifteen in a hundred; the street tells each fight as it was fought.
- It asks of him: plays; his hands decide whether it feels right, about 40 minutes. The next steps wait for it.
- The big things: Fight sound and animation (CS-26, 6 h, guess); Feel (CS-03, 3 h, guess); Physical reactions and falls (5.2.8, 2 h, guess); Effects (5.9, 2 h, guess).
- From the blueprint: parts 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.7, 1.3.8, 1.3.9, CS-17, CS-26, RT-11, 2.5.3, RT2-02, 4.3.8, 5.2.2, 5.2.8, 5.5.6, GV-06, 5.9, 7.9, AX-03, 6.11.4; rules G19; fight parts CS-00, CS-01, CS-02, CS-03, CS-04, CS-05, CS-09, CS-10, CS-14, CS-15, CS-17; stories S37; data combat/COMBAT-SYSTEM.md, combat/SIM/combat_sim.py, combat/CENSUS.md, CENSUS-BLIND.md, census-work/, RESEARCH.md, rev1-work/, tests-work/, TESTS.md, REVISION-1.md, METHOD.md, RULINGS-TO-REVISIT.md, SUMMARY.md; technical GV1.
- Stands already: 24 in the town's code, 9 on paper only, 3 in the evening's rules, 2 in the joined game.
- Beside it, without his PC: The paper fights become the test: the same answers in the game.
- After: 3.1, 2.9.

### 3.7 Two against one (31 h, with doubt 62; 18 with his PC)
- He plays: More men, other men, a bat, a railing, the pockets of the man who is down. Nobody can die of it yet; that comes with its answers in the next step.
- Finish line: A careful program wins two against one about one time in four and a hammering one under one in ten, as the paper fights say.
- It asks of him: plays, about 30 minutes.
- The big things: The street as a weapon (1.3.5, 5 h, guess); Things to hand and carried weapons (1.3.6, 4 h, guess); Several men, crews and tactics (CS-11, 3 h, guess).
- From the blueprint: parts 1.3.5, 1.3.6, 1.3.12, CS-29, CS-30, CS-31, CS-32, CS-33, CS-34, CS-35, FIT-P17, FIT-P18; rules G32; fight parts CS-06, CS-07, CS-11, CS-29, CS-30, CS-31, CS-32, CS-33, CS-34, CS-35; stories N04, N07; moments SM-05.
- Stands already: 20 on paper only, 6 in the town's code.
- Beside it, without his PC: Kinds of fighter and weapons as data.
- After: 3.6, 2.7.

### 3.8 Hurt, and found (26 h, with doubt 49; 13 with his PC)
- He plays: A beating that lasts days; the hospital; a man who comes back for his own; a head on a kerb, the quay's edge, somebody who finds a body.
- Finish line: His limp and his black eye are there each morning for the days the table says, the beaten man returns within three days in the way his temper says, Frank cannot die, and whoever does die is found, asked after and never forgotten.
- It asks of him: plays, about 30 minutes.
- The big things: Death, bodies and the missing (2.16, 3 h, guess); The hospital as a scene (WI-P11, 2 h, guess); The water's edge (4.2.4, 2 h, guess).
- From the blueprint: parts CS-20, 1.3.11, CS-27, RT2-11, RT2-12, RT2-13, WI-P15, 2.16, WI-P11, 4.2.4; fight parts CS-18, CS-20, CS-27; stories S13, S16, S17; his decisions D06, D07.
- Stands already: 11 on paper only, 6 in the town's code, 1 in the joined game.
- Beside it, without his PC: Days, grudges, what a finder does and the inquiry.
- After: 3.7, 2.10, 2.17.

### 3.9 Unseen (34 h, with doubt 62; 21 with his PC)
- He plays: Past two watchers at night; behind a man; after a man, on foot and by car.
- Finish line: Three fresh players cross the quay, and each can say afterwards why he was seen or was not; the rule gives the same reason nine times in ten.
- It asks of him: plays, about 30 minutes.
- The big things: Takedowns from behind (CS-13, 4 h, guess); Hearing his own noise (1.4.3, 2 h, guess).
- From the blueprint: parts 1.1.5, 1.1.6, 1.1.7, 1.2.6, CS-13, 1.4.3, CS-12, 1.4.8, 1.6.11, 6.1.4, 6.11.5, 1.1.1+2; rules G11; fight parts CS-12, CS-13; stories S15, S18.
- Stands already: 11 in the town's code, 4 on paper only, 2 in the evening's rules.
- Beside it, without his PC: What each kind of ground, light and rain does to a footstep.
- After: 3.1, 2.2, 2.4, 3.8.

### 3.10 In by the back door (44 h, with doubt 77; 22 with his PC)
- He plays: Rita's back room by a key, by the yard or by force; a drawer, a safe, a coat in the caff; what the fence pays.
- Finish line: The three ways in leave three different traces, and next day's talk differs to match.
- It asks of him: plays, about 30 minutes.
- The big things: Getting in (1.6.1, 3.8 h); Break-in sites (3.5.3, 3 h, guess); Objects carry owners and facts, and are found; stage-1 touch: S02-S05 carried parcel and fare book; S06 it comes back (G13, 2.6 h); Doors, locks, hiding places and set routes as one system; stage-1 touch: S01 map; S05 dark route and yard door (G14, 2.1 h).
- From the blueprint: parts 1.4.4, 1.6.1, 1.6.2, 1.6.3, 1.6.7, 1.6.12, 1.6.13, WI-P05, 1.6.15, WI-P12, WI-P09, GV-02, 2.7.6, 3.5.3, GV-04, FIT-P34, FIT-P52, 4.11.1; rules G13, G14; stories S12, S14; moments SM-01; his decisions D12, D25; technical GV6, GV7.
- Stands already: 16 in the town's code, 8 on paper only, 2 in the evening's rules, 1 in the joined game.
- Beside it, without his PC: What is hot, who recognises it, what it fetches.
- After: 3.9, 2.10, 2.16.

### 3.11 Held, burnt, dressed up (43 h, with doubt 86; 23 with his PC)
- He plays: A man kept overnight in a locked room; a fire; a constable's tunic on Frank's back.
- Finish line: The fire spreads by what a thing is made of and draws a crowd, the held man is missed at the hour the rule says, and nobody who knows Frank is fooled by the tunic.
- It asks of him: plays, about 30 minutes.
- The big things: Fire (CS-22, 10 h, guess); Holding a person as one state; stage-1 touch: none in stage 1 (cited only by CS-19, GV-01; first S10 to S12 judged) (G17, 5 h, guess); Wearing a police uniform (D13, 4 h); What a fire brings to look at: the engine, its crew, a burnt and a boarded house (X3.11b, 4 h, guess); What each thing can do: nail shut, cut a tyre, a rope or a wire, wipe a handle, a crowbar, a camera (1.6.8+2, 3 h); Chalk and paint, a door fastened, a sign pulled down, and what it says to whom (1.6.14+2, 2 h).
- From the blueprint: parts CS-22, 1.6.8+2, 1.6.14+2; rules G17, G18; fight parts CS-22, CS-HO; stories N08, N09, N10; his decisions D01, D13.
- Stands already: 12 on paper only.
- Beside it, without his PC: All three as rules, already designed.
- After: 3.10, 3.8.

### 3.12 The gun in the hand (37 h, with doubt 64; 31 with his PC)
- He plays: A revolver and a sawn-off behind the warehouses at 3, 8 and 15 metres, then three armed men with cover.
- Finish line: Brick stops a shot and a door does not, a shot is heard as far as the paper says, he hits at three metres and mostly misses at fifteen, and he says it is worth having.
- It asks of him: plays, about 30 minutes.
- The big things: Firearms (1.3.10, 9 h); Firearms as a verb (RT-10, 9 h).
- From the blueprint: parts 1.3.10, RT-10, 6.11.6, CS-36, CS-37, CS-38, CS-39, CS-41, CS-42, CS-46, CS-45; fight parts CS-23.
- Stands already: 11 on paper only, 1 in the town's code.
- Beside it, without his PC: Fear, cover and who gives up, as rules.
- After: 3.7.

# Piece 4. The whole first week

Goal: Monday 15 October, off the ferry, to Sheila's question on Sunday. Four to six hours of play. Stands: the evening (Wednesday five o'clock to Thursday a quarter past five), five written scenes, eleven story cards, the first six stories played as tests on 20 November on an older map, 1,698 lines for the first evenings.

### 4.1 The first week in words (49 h, with doubt 80; 0 with his PC)
- He plays: Any day from Monday to Sunday on a page, by choosing or typing, in about ten minutes.
- Finish line: Of three strangers two go on unasked from day to day until Sunday, and no two of their Fridays end alike.
- Why it stands here: The two first players of the evening would play once more, not five times. If the week in words does not pull them on, a picture will not save it. It is written on the town's own rules (2.2), so that nothing is carried over twice.
- It asks of him: plays it on his phone, about 30 minutes.
- The big things: The other days of the week as rules and words, played on a page (X4.1a, 32 h); Written answers for when live talk is away or late: the first week's people (X4.1b, 3.6 h); Car_three, debt_darren, debt_iveson, debt_julie, debt_lee, debt_wayne, envelope_landing, mind_julie, ritas_back_room (ac; Structure complete; most words TO WRITE (data/jobs/, 2 h); Who shows him each act the first time he needs it, and what they say (X4.1c, 2 h, guess).
- From the blueprint: parts 3.1.1, GD-08, GD-03, CLK-01, CLK-02, CLK-03, CLK-04, CLK-05, CLK-06, CLK-07; rules G22, R09; data data/lines/story.json, data/jobs/; counted things INV-14.
- Stands already: 13 on paper only, 2 in the town's code.
- Beside it, without his PC: All of it. It needs no PC and can start now.
- After: 1.3, 2.2.

### 4.2 Monday (48 h, with doubt 99; 29 with his PC)
- He plays: Off the ferry with one suitcase; Sheila; the first fare; Ron with a dark coat; the landing after ten.
- Finish line: He holds the pad within ninety seconds, does something with his hands within three minutes, has chosen and done something within twenty, and is never a minute without either.
- It asks of him: plays, about 45 minutes.
- The big things: Arrival and Sheila's round, the first fare, Ron's ask, the landing (X4.2a, 12 h, guess); Ferry landing and quay (4.2.1, 4 h, guess); Cut scenes (5.8.2, 3 h, guess); Men at his side (1.7.4, 3 h, guess); Birds and animals (FIT-P45, 2 h, guess).
- From the blueprint: parts 1.6.6, 2.9.1, 3.5.1, 3.5.7, 4.2.1, FIT-P45, 5.8.2, 6.5, 7.1, 1.7.1, 1.7.4; stories S01, S02, S04, S05; counted things INV-28.
- Stands already: 14 in the town's code, 2 on paper only.
- Beside it, without his PC: Nothing left over; the words are 4.1's.
- After: 4.1, 2.8, 2.16, 2.12.

### 4.3 Tuesday and Wednesday (32 h, with doubt 66; 17 with his PC)
- He plays: The half line in the day book, five names who owe Mickey money, Lee who will not pay, and on Wednesday the evening he knows.
- Finish line: Each debt ends in three different ways, and what he did is said to his face within one game day in ten starts out of ten.
- It asks of him: plays, about 45 minutes.
- The big things: The line in the book, and four more doors: Lee, Julie, Wayne, Iveson (X4.3a, 15 h, guess).
- From the blueprint: parts 1.6.4, 2.4.4, 3.5.2; stories S03, S06, S07, S08, N03; moments SM-04.
- Stands already: 7 in the town's code, 1 on paper only, 1 in the evening's rules.
- Beside it, without his PC: The ways through each door that nobody tried in 4.1.
- After: 4.2, 3.6.

### 4.4 Thursday and Friday (53 h, with doubt 102; 41 with his PC)
- He plays: Ada's tea, Alison in the back of the cab, two appointments on one evening, the rent.
- Finish line: Friday is paid, late or short, and each is told differently on Saturday; a fresh player can name whom he let down on Thursday.
- It asks of him: plays, about 45 minutes.
- The big things: Principals (INV-01, 12.5 h); Ada's tea, Alison's fare to the warehouses, Friday's rent (X4.4b, 9 h, guess); Craig Fewson, the old firm's man, the landlord's agent (X4.4a, 7.5 h); A voice and a talk card for each of the first week's eight new people (X4.4c, 6 h, guess).
- From the blueprint: parts 2.12.1, 3.1.6, 3.2.1, 5.8.3; stories S21; counted things INV-01.
- Stands already: 3 in the town's code, 2 in the joined game, 1 on paper only.
- Beside it, without his PC: Alison's, Ellis's and June's lines.
- After: 4.3, 2.18, 2.17.

### 4.5 The street's own week (55 h, with doubt 118; 29 with his PC)
- He plays: A van stuck in the lane, a row on a step, the radio in the caff, the paper with his deed in it.
- Finish line: A program that walks the whole week never goes five minutes without something new or half a minute by day without something to do.
- It asks of him: plays, about 45 minutes.
- The big things: Twenty happenings of the first week on the street (X4.5a, 10 h, guess); Radio programmes and period songs (5.7.1, 5 h, guess); Minding and waiting (1.6.5, 4 h, guess); Tails, minding and lifts content (3.5.4, 4 h, guess); Ten to twelve pieces of music made on his PC, two radio voices for his ear (X4.5c, 4 h, guess); Street happenings (3.7, 3 h, guess).
- From the blueprint: parts 1.6.5, 2.4.5, 3.5.4, 3.7, FIT-G6, 5.7.1, FIT-P09, 6.10, 7.12, GD-02, FIT-F32, 7.14; stories S41; his decisions D11, D17, D18; data data/letters-and-print.json, data/happenings.json; technical GV4; counted things INV-16, INV-20, INV-21.
- Stands already: 11 on paper only, 10 in the town's code, 1 in the evening's rules.
- Beside it, without his PC: Words for sixty-three happenings and the paper's issues.
- After: 4.2, 2.14, 3.9, 2.17.

### 4.6 The weekend and Sheila's question (29 h, with doubt 62; 14 with his PC)
- He plays: Match day, the chapel, the shut shops, and "So which is it going to be?"
- Finish line: Each of his three answers leads to a Monday that a fresh reader can tell from the other two.
- It asks of him: plays, about 45 minutes.
- The big things: The asks of nights five and seven, match day, chapel, Sheila's question (X4.6a, 12 h, guess); The town's calendar (2.1.6, 2 h, guess); Heard, not seen: the voice down a telephone, the cab radio's hiss, a television through a wall, the ferry's horn on its minute, the Sunday bells (X4.6b, 2 h, guess).
- From the blueprint: parts 2.1.6, 2.4.2, RT-16, 2.9.2, RT-04; rules R16; stories S23, N12.
- Stands already: 5 in the town's code, 3 on paper only.
- Beside it, without his PC: Two readings of one deed by two people.
- After: 4.4, 4.5.

### 4.7 Nine small stories (31 h, with doubt 66; 14 with his PC)
- He plays: People with a trouble of their own, found on foot.
- Finish line: Three fresh players find at least six of the nine without a hint, and each story ends in something the town knows.
- It asks of him: plays, about 45 minutes.
- The big things: The nine side stories of act one, three to five steps each (X4.7b, 18 h, guess); Step graphs with title, giver, opens_when, ends. Act I 9, I-II 12, II 8, II-III 1, any 2; Structure only; words TO WRITE (data/side-stories/, 4 h).
- From the blueprint: stories S09; his decisions D32; data data/side-stories/.
- Stands already: 2 on paper only, 1 in the town's code.
- Beside it, without his PC: About three hundred lines.
- After: 4.5.

### 4.8 Every way through it (24 h, with doubt 45; 11 with his PC)
- He plays: The week by pad alone, unseen, by talk alone, by a clumsy hand, by one who says no to everything.
- Finish line: All five reach Sunday, none meets a dead end, and none finds one best way.
- It asks of him: nothing.
- The big things: The experience measures (7.18, 6 h, guess).
- From the blueprint: parts CS-25, 1.4.6, 7.10, 7.17, 8.4.1, AX-05, AX-11, 3.5.8, 7.18; rules G24, G25; fight parts CS-25; stories N02, N05, N06.
- Stands already: 10 on paper only, 5 in the town's code.
- Beside it, without his PC: The players themselves, on the week in words.
- After: 4.6, 4.7.

### 4.9 The week, whole (35 h, with doubt 75; 20 with his PC)
- He plays: Monday to Sunday without a gap, saved and loaded anywhere.
- Finish line: Of eight strangers five would tell a friend to play it, the blueprint's first mark for a week, and he himself wants to go on on Monday.
- It asks of him: plays the whole week, about 6 hours. The next steps wait for it.
- The big things: Eight strangers play the week, what two of them name is mended (X4.9a, 20 h, guess); Every line of the week spoken, the bad ones made again (X4.9b, 3 h, guess); Speed, loading, memory and the size of the save, measured with the whole town after a week (X4.9c, 2 h, guess).
- From the blueprint: parts 7.3, 7.6, GD-05; rules G30; stories N14; his decisions D35.
- Stands already: 4 on paper only, 1 in the town's code, 1 in the evening's rules.
- Beside it, without his PC: A hundred weeks by program, looking for dead days.
- After: 4.8.

# Piece 5. The story to its end

Goal: weeks two to seven, three rivals, a crew, a firm, one night that costs something, and three ends, as story rounds two and three have it (adopted 7 December). Stands: 59 living story cards, thirty scenes written, 54 jobs and 32 side stories as skeletons, and thin code for crew, firm, rivals, dial and endings that nobody but its maker has played.

### 5.1 Seven weeks in an hour (44 h, with doubt 72; 0 with his PC)
- He plays: One whole run from the second Monday to the last day, told on a page; press again for another.
- Finish line: Six kinds of player reach all three endings and find a way back from a charge, none goes broke without a road out, and no week passes without a rung, a change in the firm and a deed that comes back.
- Why it stands here: Nobody has ever run the story to its end, not even on paper with the rules switched on. If the money or the rivals stall in week five, it shows here and not after a hundred hours of staging.
- It asks of him: reads one run on his phone, about 20 minutes.
- The big things: Weeks two to seven as rules and words, run by a program and read on a page (X5.1a, 23.5 h); The story engine: cards, chairs, lapses and signs (3.1.7, 4 h, guess); 24 files at act 2 rung 2 (ferry_rank, ron_lessons, danny_visit, five_mornings, garbutt_meeting, protection_round, sit_do; Structure complete; words TO WRITE (data/jobs/, second group, 3 h); The last week's old job files and letters written anew after story round three (X5.1b, 2 h).
- From the blueprint: parts GD-07, FIT-F24, RT2-05, WI-P02, 3.1.2, 7.4, FIT-F13, 7.5, FIT-F15, FIT-F16, 3.1.7; data data/jobs/, second group, economy/economy_run.py.
- Stands already: 11 on paper only, 2 in the town's code.
- Beside it, without his PC: All of it. It needs no PC.
- After: 4.1, 2.10.

### 5.2 Men who do what he says, or not (28 h, with doubt 53; 12 with his PC)
- He plays: Julie at the wheel, Ron at his shoulder, a man sent to do something at night.
- Finish line: Eight kinds of order each end in a yes, a no with a reason, or a mistake that somebody saw; and the man who talks showed it beforehand.
- It asks of him: plays, about 30 minutes.
- The big things: Sending (the eight verbs) (1.7.2, 8 h, guess).
- From the blueprint: parts CS-21, CS-24, 1.7.2, RT-08, 2.11.1, 2.11.2, 2.11.3, WI-P01, WI-P14, 2.11.4, RT-07, 6.2.7; rules G05; fight parts CS-21, CS-24; stories S25; his decisions D02, D10; technical GV9.
- Stands already: 10 in the town's code, 9 on paper only.
- Beside it, without his PC: Nerve, loyalty and what a dismissed man sells.
- After: 4.9, 3.7.

### 5.3 The firm grows (23 h, with doubt 46; 14 with his PC)
- He plays: A third car and a fourth, a night desk, the ferry rank, the packing shift at half past five.
- Finish line: Won and lost by the same rules in ten program runs each way, and the firm can always start again next morning.
- It asks of him: plays, about 30 minutes.
- The big things: Working vehicles (4.6.2, 5 h, guess); Fleet and drivers (2.15.1, 2 h, guess).
- From the blueprint: parts 1.2.8, 1.7.3, RT2-01, 2.15.1, 2.15.2, 2.15.3, RT2-06, WI-P04, 4.6.2, DRV-REP, 6.2.6; rules R19; his decisions D21.
- Stands already: 6 in the town's code, 5 on paper only, 2 in the joined game.
- Beside it, without his PC: Two thirds of it: cars, drivers and accounts are figures.
- After: 5.2, 2.8.

### 5.4 The other three, in the flesh (50 h, with doubt 88; 45 with his PC)
- He plays: The Widow's dock office, Agar's agency, Cammack's lock-ups, and the people who belong to them.
- Finish line: He goes into all three bases, and each man in them keeps his own day like everybody else.
- It asks of him: plays, about 30 minutes.
- The big things: Rival men (INV-05, 20 h); Geoffrey Agar, Maureen Jensen, Keith Garbutt (X5.4a, 7.5 h); The three bases (X5.4b, 5 h); Rivals as actors (RT2-08, 3 h, guess).
- From the blueprint: parts RT2-08; counted things INV-05.
- Stands already: 2 on paper only.
- Beside it, without his PC: Their lines.
- After: 2.16, 2.20.

### 5.5 What they do about him (51 h, with doubt 100; 32 with his PC)
- He plays: A first look, a visit, pressure, a threat, spoken aloud; pay, refuse or play one against the other.
- Finish line: Every rung a rival climbs has a cause Frank can be told, and nobody moves on something his own people did not see or hear.
- It asks of him: plays, about 30 minutes.
- The big things: A voice and a talk card for each of the rivals and their men (X5.5c, 9.8 h, guess); A voice and a talk card for each of the sixteen (X5.5a, 8 h, guess); Rivals and crew act by the same rules as Frank; stage-1 touch: S04 the outfit's ask (a rival-like giver 2.9.1); Ron at his shoulder S08; rivals proper S27 (G10, 2.2 h); Bought men and squaring the law (2.6.8, 2 h); Two rooms the story plays in, off the walked map: the licensing committee, the council counter (X5.5d, 2 h).
- From the blueprint: parts 2.6.8, LH-15, 2.10.1, 2.10.2, 2.10.3, WI-P06, 2.10.4, RT-06, RT2-07, WI-P13, RT2-18, 2.10.5, 2.10.6; rules G10, G27; stories S27; his decisions D05.
- Stands already: 9 in the town's code, 8 on paper only.
- Beside it, without his PC: Most of it.
- After: 5.4, 5.1, 5.2.

### 5.6 Week two (38 h, with doubt 84; 20 with his PC)
- He plays: The old firm's end, Ron's first lesson, Danny's six minutes, the ferry rank.
- Finish line: Nine scenes play in any order the town allows, and refusing any of them changes the next week.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S11, S12, S12b, S13, S14, F2, S15, S16, S17 (X5.6a, 27 h, guess).
- From the blueprint: stories N16.
- Stands already: 1 on paper only.
- Beside it, without his PC: The ways through that 5.1 did not try.
- After: 5.22, 5.5.

### 5.7 Week three (43 h, with doubt 97; 18 with his PC)
- He plays: Mickey's locked office, the first wash, five early shifts on the minute, Customs at the gate at dawn.
- Finish line: The contract is won by five mornings on time, lost after three missed in one week and won back once, and what was counted at Sheila's counter comes back out of a rival's mouth, through one of three named people.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S18, S19, S19b, S20, F3, S21, S21b, S22 (X5.7a, 24 h, guess); What Customs and the Harbour Board do: the daybook, the two officers, the bonded store, tobacco, the hiring at the pen (X5.7b, 8 h, guess); The hunt for who talks: one question in the book, a name in pencil, Kevin's Monday, Terry's four o'clock (X5.7c, 2 h, guess).
- From the blueprint: his decisions D27.
- Stands already: 1 on paper only.
- Beside it, without his PC: As before.
- After: 5.6, 2.17.

### 5.8 He is somebody (30 h, with doubt 60; 17 with his PC)
- He plays: The better coat, the door held open, the office that fills up, the boxing club.
- Finish line: Shown the street of week one and the street of now without his name, a fresh player points out three things that changed because of him.
- It asks of him: plays, about 30 minutes.
- The big things: Pastimes (7.16, 6 h, guess); Frank's wardrobe (1.6.10, 5 h); Property that reacts (2.12.5, 5 h, guess).
- From the blueprint: parts 1.6.10, 2.7.8, 2.12.2, 2.12.3, 2.12.5, 7.7, 7.16; stories S28; moments SM-09; his decisions D33; counted things INV-17, INV-27.
- Stands already: 9 in the town's code, 3 on paper only.
- Beside it, without his PC: Who calls him what, and when.
- After: 5.3, 5.7.

### 5.9 Ground, and paper (42 h, with doubt 82; 18 with his PC)
- He plays: Doors that pay him on Fridays, a front, a lease, a loan, a business of his own.
- Finish line: Every holding pays and brings its own trouble within two weeks, and none can be held without somebody who learns of it.
- It asks of him: plays, about 30 minutes.
- The big things: Job and mission catalogue after week one (RT-03, 12 h, guess); Fronts and rackets held (2.17, 4 h, guess); Two rooms the story plays in: the bank manager, the solicitor (X5.9a, 2 h).
- From the blueprint: parts 2.17, RT2-09, RT-03, 2.7.9, 2.7.10, 2.7.11, 2.7.12, 2.7.13, 2.17.1, 2.17.2, 2.17.3, 2.17.4, 2.17.5, 2.17.6; stories S26; his decisions D16.
- Stands already: 14 on paper only, 2 in the town's code.
- Beside it, without his PC: Nearly all of it.
- After: 5.8, 5.5.

### 5.10 Ellis's case (13 h, with doubt 24; 5 with his PC)
- He plays: DS Ellis at the counter, the office searched, two officers with a price.
- Finish line: Her case can be read back line by line to what somebody signed, saw or found, and it falls when that falls.
- It asks of him: plays, about 30 minutes.
- The big things: DS Ellis and the four stages (2.6.5, 4 h, guess); Charges, bail and the office searched (2.6.9, 3.1 h).
- From the blueprint: parts 2.6.5, 2.6.9, RT-13; stories S24; moments SM-07.
- Stands already: 3 in the town's code, 2 on paper only.
- Beside it, without his PC: Most of it.
- After: 4.9, 2.10, 3.10.

### 5.11 Somebody worth being honest for (19 h, with doubt 38; 8 with his PC)
- He plays: Tea, a walk, a lie that is found out; Alison, Danby, June; Ellis off duty.
- Finish line: Three calls and one true thing held make a friend, one unforgiven lie unmakes one, and he can say why.
- It asks of him: plays, about 30 minutes.
- The big things: The calls on Alison, Danby and June (X5.11a, 6 h, guess); Courting by the dials (3.2.8, 2 h, guess).
- From the blueprint: parts 3.2.5, 3.2.7, 3.2.8; rules G06; stories S22, N13, N17; his decisions D09, D20, D31.
- Stands already: 7 on paper only, 3 in the town's code.
- Beside it, without his PC: The lines.
- After: 4.6, 5.10.

### 5.12 Week four: the Landing (51 h, with doubt 108; 26 with his PC)
- He plays: A day of looking, the last boat on the night of the fireworks, the first shot in the Hook.
- Finish line: The gun fires on every path, who is hit follows from that night, and next day the whole town knows that guns are here.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S23, S24, F4, S25, S26, S26b (X5.12a, 22 h, guess); The night of the fireworks: the display on the quay, the fire on the waste ground, a crowd of grown people, bangers all week and what a hearer makes of a shot among them (X5.12b, 4 h, guess); Armed response and the dial's police (2.6.6, 3 h, guess).
- From the blueprint: parts CS-16, RT2-14, 2.6.6, RT2-17, 2.13, RT-12, CS-40, CS-43, CS-44; fight parts CS-16; stories S29.
- Stands already: 6 on paper only, 5 in the town's code.
- Beside it, without his PC: What a shot does to every rival, officer and shopkeeper.
- After: 3.12, 5.5, 5.7, 3.8, 5.10.

### 5.13 Week five: the squeeze (33 h, with doubt 71; 17 with his PC)
- He plays: Garbutt's read, Ron cornered, a hold-up, a street on edge.
- Finish line: Each rival has tried one of his men by its end, and the man who breaks had shown it.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S27, S28, S29, S30, S30b, S31, S32 (X5.13a, 21 h, guess).
- From the blueprint: parts 2.5.4, RT-02; stories S30; moments SM-06; his decisions D08.
- Stands already: 3 on paper only, 2 in the town's code.
- Beside it, without his PC: As before.
- After: 5.12.

### 5.14 Week five: the night between (48 h, with doubt 106; 27 with his PC)
- He plays: The search, the line from the first Tuesday read back, Ron at the door.
- Finish line: Ron walks in if Frank kept faith and does not if he did not, in ten saves out of ten, and he can say why.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S33, S33b, S34, S34b, S35, S36, S37, S38, F5, S39 (X5.14a, 30 h, guess); The remand road (every remand in custody) (LH-07, 3 h, guess); Three rooms the story plays in: the magistrates' court, the visiting room, the Custom House (X5.14b, 3 h).
- From the blueprint: parts LH-07.
- Stands already: 1 on paper only.
- Beside it, without his PC: As before.
- After: 5.13.

### 5.15 Week six: what he has left (39 h, with doubt 83; 20 with his PC)
- He plays: The yard, the Widow awake at four, forty a week; then, on the Monday of the last week, three heads at one table in Grace's back room.
- Finish line: Accept, defy or turn it round: each gives another last week.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S40, S43, S44, F6, S45, S45b, F7, S46 (X5.15a, 24 h, guess).
- From the blueprint: parts RT-05, 3.5.5; stories S31, S32; his decisions D03, D36.
- Stands already: 3 in the town's code, 3 on paper only.
- Beside it, without his PC: As before.
- After: 5.14, 5.9.

### 5.16 Week seven: the last afternoon (43 h, with doubt 93; 22 with his PC)
- He plays: The inspector reads the books on Tuesday; two quiet days; then car two does not answer, and one drive round the Hook ends on the brow at four.
- Finish line: The books stand or fall at five by one line he wrote in the first week, nothing on the way is counted or graded, and a fresh player can say before five how it will end.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S47, S48, S49, S50, S53, S56, S57, S58 (X5.16a, 28 h, guess).
- From the blueprint: parts 3.1.3, RT-01, RT2-15; stories S33.
- Stands already: 3 in the town's code, 1 on paper only.
- Beside it, without his PC: What the books hold, run through by a program.
- After: 5.15.

### 5.17 Three closes and after (35 h, with doubt 69; 15 with his PC)
- He plays: The Kingdom, the Straight Life, Burn Both, or the morning boat; then the town goes on.
- Finish line: All of them are reached from real saves, one of them by somebody on the run, and none is picked from a list.
- It asks of him: plays, about 90 minutes.
- The big things: Cards S59, S60, S61 and the walk-out by the boat (X5.17a, 12 h, guess); Speed, loading, memory and the size of the save, measured in week seven (X5.17b, 2 h, guess).
- From the blueprint: parts 3.1.4, 3.1.5, RT2-04, 6.2.5, 7.15, GD-04, RT2-21; rules G31; stories S34, S35, S36; his decisions D28, D29, D30, D38.
- Stands already: 10 in the town's code, 5 on paper only.
- Beside it, without his PC: What is different on a second run.
- After: 5.16, 5.11.

### 5.18 The town in later weeks (39 h, with doubt 82; 18 with his PC)
- He plays: Forty-three more things that happen in the street, at hours and in places he had stopped expecting them.
- Finish line: No scene comes twice in a run of seven weeks, and none is met by all of four players.
- It asks of him: plays, about 30 minutes.
- The big things: The other forty-three happenings on the street (X5.18a, 17 h, guess); Written answers for everybody else, weeks two to seven (X5.18b, 6.8 h); The other dated days of weeks two to seven: Quay Street shut for the gas main, the march, Remembrance Sunday and its silence, the dance, the last wash, the gate chained (X5.18c, 5 h, guess).
- From the blueprint: parts RT-19, 2.2.7; his decisions D23.
- Stands already: 3 on paper only.
- Beside it, without his PC: About a thousand lines.
- After: 4.5, 5.4.

### 5.19 Sixteen more small stories (49 h, with doubt 106; 23 with his PC)
- He plays: Debts, a boat's name, a lodger, a camcorder.
- Finish line: Each can be missed, each ends in something the town knows, and two change what a main scene says.
- It asks of him: plays, about 30 minutes.
- The big things: Sixteen side stories of weeks two to seven (X5.19c, 32 h, guess); The last thousand or so own lines (X5.19b, 5 h).
- From the blueprint: parts 3.3; counted things INV-15.
- Stands already: 1 in the town's code, 1 on paper only.
- Beside it, without his PC: About seven hundred lines.
- After: 5.18, 4.7.

### 5.20 When a constable dies (30 h, with doubt 65; 18 with his PC)
- He plays: The outside squad, door to door, remand, the visiting room.
- Finish line: Six program runs through it all come out with a way back, and he is never charged on three points of evidence and always on four (a signed statement that names him counts three, the weapon two).
- It asks of him: plays, about 30 minutes.
- The big things: The outside detectives (X5.20a, 4 h).
- From the blueprint: parts LH-01, LH-02, LH-03, LH-04, LH-05, LH-06, LH-08, LH-09, LH-10, LH-11, LH-13.
- Stands already: 11 on paper only.
- Beside it, without his PC: Most of it; it is designed to the figure.
- After: 5.12, 5.10.

### 5.21 Six ways to the end (45 h, with doubt 96; 26 with his PC)
- He plays: Any save of any week.
- Finish line: The ghost, the talker, the schemer, the brute, the honest man and the clumsy one all reach an ending of their own, none in under half the time of the others, and of eight strangers seven would tell a friend to play it, the blueprint's mark for the finished game.
- It asks of him: plays the whole story, about 20 hours. The next steps wait for it.
- The big things: Six whole playthroughs, one for each way of playing; money and rivals set right (X5.21a, 24 h, guess); Every line of weeks two to seven spoken, the bad ones made again (X5.21b, 6 h, guess).
- From the blueprint: rules G28, G29; stories N15, N18, N19, N20; his decisions D34.
- Stands already: 7 on paper only.
- Beside it, without his PC: A thousand runs without a picture.
- After: 5.17, 5.19, 5.20.

### 5.22 The sixteen that business brings (35 h, with doubt 60; 31 with his PC)
- He plays: A shift manager, the other cab firm, an inspector and thirteen more, each at his own place.
- Finish line: Each does his work at his hours, and a fresh player can say what each of them wants from the firm.
- It asks of him: looks, about 10 minutes.
- The big things: Minor named people (INV-04, 24 h); Their places, hours and lines (X5.22b, 3 h, guess).
- From the blueprint: counted things INV-04.
- Stands already: 1 on paper only.
- Beside it, without his PC: Their places, hours and lines.
- After: 5.3.

# Piece 6. Unreal

Goal: the same game in Unreal, on sale by the end of 2027 (his ruling of 7 December). When it starts he decides after he has played the evening (24 December); until then it stands here, at the end. Only the first look has a size, and that is a guess: 21 hours. What is known: the sums of car, walls and camera crossed in 0.7 hours, outside Unreal, and gave the same drives; by size about half of the driving game's code should cross like that, a quarter must be made again (surfaces, light, wet ground, glass, smoke), the rest partly.

### 6.1 The same night in Unreal (21 h, with doubt 47; 21 with his PC)
- He plays: Rita's window, the street before it and Frank, at night, in Unreal beside ours.
- Finish line: After at most 21 hours he sees both unlabelled and picks one; three fresh judges mark both.
- Why it stands here: Everything drawn in pieces 1 to 5 is drawn again there, and nobody has seen our pace there. His word of 24 December: when Unreal starts is decided only after he has played the evening. So it stands at the head of piece 6 until he says otherwise.
- It asks of him: looks and picks, about 30 minutes. The next steps wait for it.
- The big things: Rita's window, the street before it and Frank, by night, in Unreal 5.9 (X6.1a, 21 h, guess).
- Beside it, without his PC: Nothing.
- After: 1.3.

### 6.2 The rules cross (not sized)
- He plays: Nothing new to play: a list of cases, all green.
- Finish line: Every case and every saved run gives the same answer in Unreal's language.
- It asks of him: nothing.
- From the blueprint: parts 9.4.
- Stands already: 1 on paper only.
- Beside it, without his PC: All of it.
- After: 5.21.

### 6.3 One street and its people (not sized)
- He plays: The night at the window, whole, in Unreal.
- Finish line: He would rather play it there.
- It asks of him: plays, about 60 minutes.
- From the blueprint: parts 4.5.2, 9.1, 9.1.1, 9.1.2, 9.1.3, 9.1.4, 9.1.5, 9.1.6, 9.1.7, 9.1.8, 9.2.
- Stands already: 10 in the Unreal game, 1 in the joined game.
- Beside it, without his PC: Nothing.
- After: 6.1, 6.2.

### 6.4 The whole Hook (not sized)
- He plays: The long loop at 60 pictures a second.
- Finish line: 2.1's finish line, in Unreal, in rain, at night.
- It asks of him: plays, about 60 minutes.
- Beside it, without his PC: Nothing.
- After: 6.3.

### 6.5 The hands (not sized)
- He plays: Piece 3 again.
- Finish line: Every finish line of piece 3 holds there.
- It asks of him: plays, about 60 minutes.
- Beside it, without his PC: Nothing.
- After: 6.4.

### 6.6 The story played through (not sized)
- He plays: Monday to the last day.
- Finish line: The finish lines of 4.9 and 5.21 hold there.
- It asks of him: plays, about 20 hours.
- Beside it, without his PC: Nothing.
- After: 6.5.

### 6.7 Out of the door (not sized)
- He plays: The game started from its own icon on a PC that is not his.
- Finish line: Three nights of whole evenings without a blocking fault, on five different PCs.
- It asks of him: plays, about 60 minutes.
- From the blueprint: parts 6.8, GV-05, AX-08, 10.4, 10.5, 8.1.3, 8.2.1, 8.3.1, 8.5, 8.7, 10.1, 10.2, 10.3, 10.7, 10.8, 10.9, 10.10, 10.12.
- Stands already: 13 on paper only, 5 in the joined game.
- Beside it, without his PC: Store page, notices, rating papers.
- After: 6.6.

# How this list was checked

- All twelve chapters of the blueprint were read whole, canon, RULINGS and the index too, and held against the first version row by row. The faults found and mended are in CHANGES.md.
- `check.py` passes for the agreed order and the recommended one. Faults put in on purpose, and whether it saw them, are listed at the end of CHANGES.md. It cannot see whether a size is right or a finish line worth playing.
- Read whole as well: the sound plan, the technical plan, the verb book and the dates in the timetables. What stands already was looked up in the old build's own files and in the reports of the joined game; `CHANGES-BY-ROW.csv` lists every row that changed.
- Not read whole: the blueprint's change log, the 806 rows of the staged table beyond what the first version took from them, the files on his PC.

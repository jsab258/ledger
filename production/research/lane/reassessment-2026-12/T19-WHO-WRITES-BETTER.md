# Who writes our people better?

Six fresh AI readers, told nothing, compared our lines with new ones by Opus 5.6: two scenes of Frank and Ron, twenty street lines, ten answers by Sheila.

All six chose both new scenes. The new line won nearly every pair. The driving build's lines came last in the street, second in the office.

It is weaker than it sounds:
- The readers are the same model as the new writer. Six agreed like one.
- The new writer had read the old lines and the complaints about them. A careful second pass may have won, not the model.
- Nobody has heard these lines or met them in play.

**Your minute: A or B? The details give it away. The key is the last line.**

1. A man out of work, on a quiet day.
   - A: "Three weeks they've had my form. It's one page."
   - B: "Dole's not gone up. Everything else has."

2. Frank threatens Sheila to see her book.
   - A: "Thirty-one years. I've been threatened by better."
   - B: "Sit down, love, you'll have my tea over."

3. Frank asks Ron what the envelope buys.
   - A: "You've not had your windows in, have you?" Frank: "I've only been here since this morning." Ron: "Well, then."
   - B: "Left alone." Frank: "I had that for nothing, all the way up from the boat. Forty-one doors on this street, Ron. I counted. Not one opened, bar the one I own."

---

# The details

Made in the cloud, 23 December 2026, 00:37 to 00:53. Everything is in the folder `writing` in the scratchpad: the choosing rule (RULE.md), the frozen texts (parts/), my first tries (mine_draft1/), every question and answer (answers/), the counting (tally.py, itemtab.py). Nothing written here goes into the game.

## 1. What was compared

The choosing rule was written before the lines were read for quality.

| Part | What stands today | Who wrote it | Words, old and new |
|---|---|---|---|
| Scene 1, The ask on the rank (Frank and Ron, night one) | paper/frank-written/scenes/02, the text of record | Scene: Fable, 24 Nov (story/paper/LOG.md:6). Frank's lines: added 1 Dec by Opus 5.5 (STORY-FIX-2026-12.md:14) | 528 and 568 |
| Scene 2, Lesson five (Frank and Ron, week five) | paper/frank-written/scenes/12 | The same | 495 and 482 |
| Twenty street lines, drawn by lot, two for each of ten moments | data/lines/shared-street.json and its second part | Twelve from 13 October, writer's model not recorded. Eight by Opus 5.5, 1 Dec (WRITING-STAGE1-2026-12.md:13) | 151 and 163 |
| Ten answers by Sheila | src/talk_lines.js:333 to 342 and 458 to 461 on stage-1-build: all ten kinds she has | The browser prototype, 18 Nov, begun by Fable (tools/lane/prototype/README.md:3) | 77 and 83 |

- The rule landed on scene 02, which earlier readers had marked among the weakest (5.50 and 5.83 out of 10, frank-written/RESULTS.md:25). A win there would say little. So I added scene 12, the better marked of the two in that test which Frank and Ron carry alone (7.67 and 7.17, RESULTS.md:28). This went beyond the order.
- Both scenes are on paper only. Neither is in the browser build: I searched its code and data for their lines and found only three townspeople quoting Frank's doors.
- From the old scenes I cut the parts that talk to the player, and joined one path through the choices. In scene 12 that meant adding one word for Frank ("You.") and a half sentence. The new scene was written for one path from the start. That favours the new one a little.

## 2. The results

**Readers 1 to 3: pairs, order shuffled.**

| | Better written | More like real people | Would keep reading | Looks more machine-made |
|---|---|---|---|---|
| Scene 1 | new, 3 of 3 | new, 3 of 3 | new, 3 of 3 | old, 3 of 3 |
| Scene 2 | new, 3 of 3 | new, 3 of 3 | new, 3 of 3 | old, 3 of 3 |
| Street, 60 choices | new 60 | new 59, old 1 | not asked line by line | |
| Sheila, 30 choices | new 27, old 3 | new 30 | not asked line by line | |

**Readers 4 to 6: the driving build mixed in as a third voice.** They read both scenes too, and chose the same way, 3 of 3 on every question. The single lines were marked from 1 to 10.

| | Written | Real | Order when sorted by writer |
|---|---|---|---|
| Street: new | 7.7 | 8.3 | first, 3 of 3 |
| Street: ours today | 5.2 | 5.7 | second, 3 of 3 |
| Street: driving build | 4.1 | 5.2 | last, 3 of 3 |
| Office: new Sheila | 8.3 | 8.4 | first, 3 of 3 |
| Office: driving build's Mickey | 5.4 | 5.4 | second, 3 of 3 |
| Office: Sheila today | 4.7 | 4.8 | last, 3 of 3 |

Which place a line stood in made no difference: in each reader's street pairs the first and the second place won ten times each.

## 3. What gives each away, in the readers' words

- **Our lines today: the neat saying.** "I count money. I don't take it." "No work and now no dry." "He was careful. Then he wasn't. That's all there is." Reader 1: a line that "comments on the moment". Reader 2: "each line answers the brief instead of coming from a person".
- **Our Sheila: one trait for everything.** She keeps the book, so the weather "isn't in the book". Reader 6: "character notes turned into dialogue".
- **Our scenes: the feeling explained.** "As if it had got heavier." "That's all it is." "Finds he minds."
- **A period fault in our scene 1:** "your call", said by a docker of 58 in 1990. Three readers named it.
- **The driving build: no shortened words.** "You cannot drive there!" "That is it." All three named it. Reader 4: "Put the contractions back and most of his lines would pass." They praised "The road is the wide bit!" and "Somebody fetch a chair!"
- **The new lines: the dry sidestep, too often.** "It's Monday." "One wants tyres." "He wears a hat." All six named it. Reader 4 on Sheila: "nobody is that good ten times running".

## 4. Do they favour their own kind?

Three signs, two for caution and one against.

- **Against:** at the end each reader was asked which scene it would have written itself. All six named the old version, both times. So they did not pick the new one because they knew their own hand. Reader 3: "I may have punished them twice."
- **For caution, taste:** I wrote towards plain talk, small objects and nothing explained. The readers praise exactly that, for exactly those reasons. We share one taste. A person may not share it.
- **For caution, one judge:** over the twenty street pairs the three readers were asked two questions each time, and all three agreed on 39 of the 40. The marks of readers 4 to 6 rise and fall together (0.86 to 0.93, where 1 is identical). The "machine-made" answer always fell on the one they had just placed last. Readers 2 and 6 say so themselves. It is no separate evidence.

One more warning about reading on paper: thirteen of fourteen AI players praised the driving build's dry lines in play (1-PLAYERS-AGAINST-HIM.md:277). On paper, the same build's street lines came last. My rule took the first lines in the file, so its best known joke, the cups that are "gravel", was not among them.

## 5. The losing lines, read by me: where they are better

- **Darren.** "By Christmas. He never said which." All six praise it, and four call it the best joke in either version. Mine gives him less.
- **Clear at once.** In the old scene 1 you know what the envelope is, what a no costs and what Frank wants. In mine four of six took the coat for the dead man's. It is Ron's. That is a failure of mine.
- **Ron's naming.** "Coming up on the gatepost. That's the gatepost." It is funny, it is his, and it makes a good last line. I nearly threw it away.
- **"Handbrake's yours, boss."** Stronger than my "That's your brake, that."
- **Sheila's "Not yet."** In the pairs it beat my line for writing, three readers of three. Her "I've looked", about the fire, plants a doubt. Mine closes the subject. The old Sheila is harder to win over, which the story needs.
- **"Best get the car round the corner."** The one old street line that held level with mine.
- **They fit the game, and mine do not yet.** "Forty-one doors" and "by Christmas" come back in the town's mouth for weeks (scene 02, What the town remembers; three people already quote the doors in the data). Ron's naming returns in later scenes. My scenes cut these threads. Frank must not ask anybody a favour before week six (BRIEF-FRANK-LINES.md); my last exchange comes close to it.
- **They passed checks mine have not.** Any cab driver must be able to say a driver's line. Mine names Terry, and Terry is one of the two. The laundry line names Doreen, who is one of the four. "Your Paul" is nobody.
- **My mistakes.** In scene 2 the car is never put back in gear, and Frank speaks twice running. I told the readers "launderette" where our data says the steam laundry. That was unfair to two of the old laundry lines. It does not change the result.

## 6. How sure this is

- **Shown:** on paper, to readers of this model, a fresh careful pass by Opus 5.6 beats these 32 pieces by a wide margin, the well marked scene as well as the weak one.
- **Not shown:** that the model is the cause. The old street lines came from batches of 1,626 and 720. The new ones had one writer's whole attention, the old lines in view and one revision.
- **Not shown:** that it holds over hundreds of lines. The repeating dry answer after only ten is a sign to watch.
- **Not tested:** his own choice, a reader from another maker, a British ear, a voice, or play.
- **Not measured:** which writer is better at a whole story. These were short pieces from facts others had written.
- I started six readers, plus two one-line trial calls to check that they came in knowing nothing.

## 7. All the single lines

Marks are the mean of readers 4 to 6, written and real.

| Moment | Today | Marks | New | Marks |
|---|---|---|---|---|
| A shopkeeper at the shop door, at night, to a stranger | Still open, if you want something hot. | 4.7 and 6.0 | You're all right, love, I've not cashed up. | 8.3 and 8.7 |
| An office worker hurrying in, morning, to a stranger | Morning. I'm late. Everybody's late. | 4.0 and 3.7 | That clock can't be right. Can it? | 5.7 and 6.3 |
| A casual worker, when a man walks into them | Careful. I'm all I've got. | 4.0 and 2.7 | Oi. That's my good shoulder, that. | 8.3 and 8.7 |
| A tradesman working on a shopfront, when a man walks into him | Eyes front, pal. I've a ladder up. | 6.0 and 6.0 | Don't touch that frame, pal, it's wet. | 6.7 and 8.0 |
| A tradesman outdoors, as rain starts | That's the job done for today. | 4.0 and 7.0 | Get that sheet over it, quick. Other end. | 8.7 and 10.0 |
| A casual worker, as rain starts | That's it. No work and now no dry. | 3.7 and 2.7 | Course it's raining. Coat's at my mam's. | 8.0 and 8.7 |
| A pensioner, out in drizzle | Soft rain, this. Gets you in the end. | 5.0 and 4.7 | I'm only stopping out while the bus comes. | 6.7 and 7.0 |
| A woman who works in the launderette, while it rains | The windows are running on the inside. | 5.7 and 5.0 | Nobody can peg out. We'll be packed by dinner. | 7.7 and 8.3 |
| A tradesman, hearing something go on up the street that sounds like a crime | That's a break-in, that. | 5.7 and 7.7 | That was never a door slamming, was it? | 7.3 and 8.3 |
| A woman who works in the launderette, hearing something outside that sounds like a crime | Heard that over the presses. That's loud. | 5.3 and 5.0 | Turn that dryer off a minute. What was that? | 8.3 and 9.0 |
| A casual worker, quietly, to a man they saw do something against the law | I'll say nothing. They don't pay me enough to talk. | 3.3 and 2.7 | If anybody asks, I was signing on. | 8.3 and 8.0 |
| A minicab driver, quietly, to a man he saw do something against the law | Best get the car round the corner. | 7.0 and 8.0 | I'll say I was getting petrol. | 7.3 and 7.3 |
| A casual worker, on an ordinary quiet day | Dole's not gone up. Everything else has. | 5.7 and 6.7 | Three weeks they've had my form. It's one page. | 8.7 and 8.7 |
| A shopkeeper, on an ordinary quiet day | Cod's dear this week. The boats aren't landing. | 6.0 and 7.3 | Forty pound of sprouts and nobody'll look at them. | 8.0 and 8.3 |
| A casual worker, meeting a neighbour | Any word on the cold store taking on? | 6.3 and 8.7 | Your Paul still at the cold store? Put us a word in. | 9.3 and 9.7 |
| A shopkeeper, meeting a neighbour | Lend us some change for the float? Back by dinner. | 6.0 and 7.0 | Has the bread man been to you yet? | 6.7 and 8.7 |
| A pensioner, to themselves, at home | Where did I put my glasses? On my head. | 3.0 and 4.3 | That's one glove. There were two this morning. | 7.3 and 7.3 |
| A dock worker, at work under a crane | Watch the swing... watch it... right, down. | 6.7 and 8.0 | Bit more. Bit more. Whoa, that'll do. Whoa! | 7.3 and 9.0 |
| A woman who works in the launderette, passing on trouble she heard about second-hand | A fight, love. Or was it a robbery? Ask her. | 5.3 and 4.7 | I had it off Doreen, so take half off. | 8.3 and 7.3 |
| A minicab driver, passing on trouble he heard about second-hand | Somebody was saying a car went off the quay. Near enough. | 6.0 and 5.7 | Terry took him to casualty. Blood all over his seat. | 7.7 and 8.3 |
| To Sheila: "Has anybody been saying anything about me?" | If I'd heard it I'd have written it down. | 5.7 and 5.7 | Nothing that's lost us a fare. | 8.7 and 8.3 |
| To Sheila: "Quiet today. Do you think it'll stay dry?" | The weather isn't in the book. I only discuss what's in the book. | 2.7 and 2.3 | I hope not. Nobody wants a cab in the dry. | 7.0 and 8.0 |
| To Sheila: "You'll show me that book, or you'll be sorry." | Thirty-one years. I've been threatened by better. | 5.7 and 5.3 | Sit down, love, you'll have my tea over. | 8.7 and 9.0 |
| To Sheila: "Here's twenty pound. You never saw me tonight." | I count money. I don't take it. | 3.3 and 3.3 | And what do I put that down as? | 9.3 and 9.3 |
| To Sheila: "You must be the cleverest woman on Quay Street." | Save it for the fares. | 6.3 and 7.3 | What have you broken? | 9.3 and 9.7 |
| To Sheila: "What was Mickey like?" | He was careful. Then he wasn't. That's all there is. | 3.3 and 3.0 | He'd steam the stamp off a letter, then lend Dennis eighty pound. | 9.0 and 8.0 |
| To Sheila: "What happened the night of the warehouse fire?" | The fare book shows nothing for that night. I've looked. | 4.3 and 4.7 | We'd no car down there. It's in the book. | 7.7 and 8.0 |
| To Sheila: "You've heard something about me. Are you going to tell me what it is?" | Not yet. | 5.3 and 7.0 | No, love. You worry about Friday's rent. | 6.7 and 7.0 |
| To Sheila: "Who should I get to know round here?" | Nobody. Know their numbers. It's safer. | 3.3 and 2.3 | Brenda at the fish shop. She'll save you the rest. | 8.0 and 8.0 |
| To Sheila: "Where's good for a cup of tea round here?" | There's a kettle in the back. It's mine. | 6.7 and 7.3 | Rinaldi's. Not half past twelve, mind. I'm in there. | 8.7 and 9.0 |

The key: 1, A is new. 2, B is new. 3, A is new.

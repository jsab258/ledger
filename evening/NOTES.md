# Notes: where the work stands

Started 10:02 Swiss time on 23 December 2026, to run to about 20:05. Branch evening-1, made from stage-1-build. Only this folder is touched.

## Where things are

- `rules/` the rules, 23 files. `data/numbers.json` every number. `data/words/` every line. `data/street.json` the stand-in street.
- `door/` the one list between rules and picture, one page on how to use it, and one on live talk.
- `play.html` the page to play it on. Built by `node check/build.mjs` from `play/` and everything above. Build it again after any change to rules or words.
- `check/` the programs that try to break it. `node check/all.mjs` runs them all, `node check/all.mjs quick` in about four minutes.
- `VOICES-CHANGED.txt` which spoken lines are new, changed or gone since 23 December.
- `samples/` to read: three evenings (one who tries to be decent, one who lies, one who hits), and `witness.txt`, every answer to a witness and what each one changes.
- `check/ear/` the sentences the ear was made from, and what makes it.
- `cases/` cases as plain data, for a port to another language. `cases/evenings.json` holds 20 whole evenings, input by input; after a change to rules or words make them again with `node check/cases.mjs --make`.

## How to change a line

1. Edit `data/words/<person>.json`. `b` is the moment, `if` what must be true for it to fit, `c` what the speaker must hold to say it, `t` the words, `d` what he does, `r` may be said again, `p` goes first or last, `x` shuts the door.
2. `node check/stamp.mjs` gives new lines their names and tidies the file.
3. `node check/words.mjs`, then `node check/hunt.mjs --check --mend` and `node check/hunt.mjs 60 --only` find an evening for each new line. A line no evening reaches is dropped, or gets a way to it in `check/hard.mjs`.

4. What a typed sentence means is `data/words/reading.json`: `topics` for what is asked about, `acts` for what is done by saying it, with whom and in which talk. Put the sentence and its meaning into `cases/typed.json` as well, and run `node check/cases.mjs`.
5. Where no phrase fits, the ear decides (`rules/ear.js`, below). To teach it a new kind of remark, or that it has something wrong, put sentences under the right heading in `check/ear/sorted-*.txt` (a heading is the kind, to whom, in which talk, and how much it counts; a dash is anybody) and make the ear again: `node check/ear/parts.mjs > parts.jsonl && python3 check/ear/train.py parts.jsonl`. It takes two minutes and needs scikit-learn; the game does not. Then `node check/cases.mjs`, and `node check/hunt.mjs --check --mend`, because some lines are reached by typing.

## The ear (24 December)

Until the 23rd a typed sentence was read by phrases, and where none fitted, by the nearest of some 1,800 sentences in a list. A stranger was misunderstood about one time in four by the builder's own count, and three times in five when somebody else judged it hard. The list is gone. In its place:

- Some 48,000 sentences, written by helpers who were shown moments of the evening and never the rules, each sorted into one of 214 kinds (`check/ear/sorted-*.txt`). None of the sentences used for measuring is counted as new after it has been learnt from.
- What is left of them for the game is a weight for each word and pair of words towards each kind, whole numbers, `data/words/ear.json`, loaded as `reading.ear`. `rules/ear.js` adds them up. It is the same sum every time, it needs no service, and it takes about four thousandths of a second.
- `rules/hear.js` holds what the phrases say against what the ear says. Where they agree, it is so. Where not, the surer one is taken; what cannot be taken back (owning up, a threat, a name, a bargain) is asked about first; where neither is sure the person says he did not follow. Two sentences in one breath are read apart. A sentence broken off is heard as broken off. A word with a slip in it is put right.
- A port must bring `ear.js` and `hear.js` and load `ear.json`. `cases/typed.json` holds what must come out.

`check/moment.mjs` brings an evening to a named moment by the words on the buttons and says something there: for measuring again with strangers.

## What was used of the code we had, and what was replaced

The rules here are written new. They follow the older ones where those had been measured or ruled on:

- `src/game/pieces/eyes.js`: what a watcher catches by distance and light, in rungs from a shape to a known face, and how a new coat or a turned back changes it. Kept as the rungs in `rules/senses.js`, with fewer inputs.
- `src/game/walks.js`: nothing is on record until the walk to the telephone ends, and until then he can be reached. Kept whole in `rules/walks.js`. Theirs walks a body over the map and reads the page's clock; here a walk is a length and a speed, and a picture shows it.
- `src/gossip.js` and the town's own telling: one holds, one hears, each telling weaker and poorer. Kept in `rules/travel.js`. New: what is lost is lost for good and filled with what people would suppose; two tellers are two tellings; nobody passes on what he has been talked out of.
- `src/game/pieces/law.js`: no arrest without a name, a thing found on him, or his own word. Kept in `rules/constable.js`.
- `src/game/pieces/money.js`: every pound as a flow. Kept in `rules/money.js`.
- `src/game/pieces/talk.js`: the claim check. Replaced by `rules/gate.js`, which asks the same tokens the written lines ask.

They could not be called as they stand. They read the page's own state (`state.js`, `core.js`), use chance without a seed, write their lines inside the rule, or draw. `data/tune.json` was not used because its numbers belong to a whole town over weeks; the ones for one evening are in `data/numbers.json`, with a word beside each group.

## Departures from EVENING-1

Added: Ron's two pounds and the suit at Rita's (players looked for money and there was none); the constable's second visit when a name reaches him after his first; the afternoon at the station for striking somebody by day; Rita taking the watch in when she finds the hole; Sheila's question about Wednesday's blank line; the constable going to ask Darren when Frank has given him that name. Left out: nothing.

Added after the two first players, on the coordinator's word: work for whoever asks Pauline or Ron (boxes on Wednesday, returns on Thursday); buying the watch back from Rita; a third pound or two lent by whoever can; being short costs him car two's key and his place on the board, being paid puts his name there; whoever is told something that would bind him asks back first; the constable goes to ask whoever Frank named; Rita goes with Kevin, Darren keeps off and Danny lends nothing or thirty for twenty when Frank has hurt them or theirs. No new place, person or crime.

## Log

- 10:02 to 11:15: read; rules, street, 1,113 lines, page, door list, ten players, gate, cases.
- 11:20: every "never without an answer" thing done in sixty evenings each, none missing.
- 12:15: no line without its source; words said go round in the third person; two evenings of one kind less than half alike, except doing nothing.
- 12:40: typed words are weighed; what each answer to a witness changes, counted.
- 13:20: the gate knows hours, sums and doings; people who have been hit behave so; what is said on a doorstep reaches the constable; short typed words; every line has an evening; 20 whole evenings as cases.
- 14:00: a light for the lad and a flask for the constable, each remembered later; the small rules written again in Python from the cases; Peart can be the only witness (Ada's third absence, 22.34).
- 14:20: a typed line could close Sheila's count without ending the evening: mended. If Sheila has gone home nobody speaks for her, and Danny asks where she is. Brenda tells his crime before anything smaller.
- 14:45: 1,600 more typed lines known. What a witness saw counts: the glass going, an arm through it, or only a man walking away; for the last a denial works, and the Ledger says so.
- 15:00: the threat to Ada was not on the list while he still had the watch (a list of seven, and it was the eighth): the list holds eight. `node check/changes.mjs` now fails if any answer but three changes nothing.
- 15:20: the gate asks of any tale whether it was given; one false answer in forty gets through instead of one in six.
- 15:40: a window broken after Rita is home is another story than one broken while she was out. The constable leaves her a note when he has his man. Once Frank has kept his word to a witness, that is what she tells. `samples/` holds three evenings to read, made by `node check/build.mjs`.
- 15:50: live talk. `rules/live.js` puts together what a model is told for one answer, `door/LIVE-TALK.md` says how it is asked and judged, `check/live.mjs` holds the briefs to it. No model was asked anything.
- 16:35: `check/witness.mjs` lays every answer to a witness side by side: the same window, the same dice, what is said, what follows from it and what does not happen now (`samples/witness.txt`). Reading it found some thirty faults no player had come to, all mended: asking her not to ring now reaches the constable; at her door in the morning Frank and she speak of the signature and not of the telephone; Rita on her own step at night has her own words and remembers them in the morning; whoever has it for certain no longer guesses; Darren at the rank is not at the phone box; whom he struck may not be there to be told sorry before nine, and she says so. What people say they will do about it they now do: the constable asks Darren, Danny asks him, the lad leaves nothing out, Rita rings when she is struck or threatened.
- 17:00 to 18:00: samples and reading; the first evening from outside came back.
- 18:01: two people who knew nothing had played three evenings each (their answers are with the coordinator). From here on their faults rule the work. `check/mends.mjs` holds one evening for each thing they ran into; 25 of the first 29 fail on commit f8518e5af, which is what they played.
- 18:45: the last of their list mended; kind sentences read as well as hard ones, and a kindness is said back the next day.
- 19:00 to 19:40: six evenings typed from end to end and five lots of new sentences, 170 in all, each written after the words were thought done. 127 were taken as meant the first time; all are cases now. What came of it: yes in more words than one is a yes, an offer put with an if is an offer, Danny's twenty can be taken with a thank you, something to tell is not a confession, that lad Milner is Milner.
- 19:00: typed sentences tried on all eleven. Lifts, food, compliments, his own name, the funeral, whom to trust, how long somebody has been here, no money, paying later: each has an answer from each of them. He and she are the one just spoken of.
- No helper could be started from that session. `FOR-A-FRESH-READER.md` holds both tasks.

### 24 December

What was asked: typed words, the newest lines, the empty hours, two new first players. The door was not to change, and has not.

- 7:49 to 11:15: typed words. The untouched evening was measured first, with 252 sentences strangers wrote and another stranger judged: 101 taken as meant. Then the ear (above), then more measures, each on new sentences: 156, 162, 158 and 179 of 252, 119 and 116 of 150, 134 of 165 (`check/ear/measured.txt`). What a sentence was mended for was a kind of remark, never the one sentence; each measured lot went into the lessons only after it had been measured.
- New things people understand: jokes, groans, half sentences, praise, doubt, a bare no, "what if I put it right", what somebody means by the last thing he said, how he died, whether somebody did it, who else saw, how they know, what people say, what they will tell the police, when they last saw Mickey, what they talked about. Each of the eleven has words for each; where one has nothing of his own to say about it, `reading.instead` names what comes nearest.
- Mickey's heart. The story bible says it was his heart and nobody did it, so people say so when asked. The missed doses, and what Ron keeps to himself about them, are not hinted at anywhere.
- 10:24 to 11:03: two fresh readers read all 1,434 lines written since half past five the day before, each in the scene where it happens. One marked 638, the other 394; 320 were marked by both. 660 lines were changed, nearly all of them made plainer: the fault they named most was a last sentence that rounds the thing off. 13 lines were dropped because nothing leads to them. A third stranger, given 220 of the lines with the names and the forms of address taken off, named the speaker of 139 before and 146 after.
- The empty hours. Wednesday from half past six: the lad at the box can be asked in to the fire; the box is empty while he is in, somebody sees his bike, and Danny hears of it. Darren can be told to work it off: he comes on Thursday at one with Ron's broom, two pounds come off, and Danny, Brenda, Ron and Sheila each have a word for it. Whoever asks Ada may he come on Thursdays, as Mickey did, is waved over at five and twenty past two. All three are people and places that were there; the picture needs nothing new for them.
- `rules/base.js` copies the state without going through text: an evening runs in half the time.
- 11:17 to 11:50: two new first players, two evenings each, by typing and choosing. What both named is mended and held by eleven more evenings in `check/mends.mjs`. What came of it in the rules: `S.heardof` (names Frank has heard; the list leaves out whoever is not in it, `phrases.mustHear`), `S.put` (in what words he has asked about something wide, so that a second question about Danny is not taken for the first), `S.talk.undo` (what he typed about money can be taken back by the next thing he says), `glassLeft` in `rules/money.js`, and the offers of work (`workWed`, `workThu`). None of it is on the door.
- Decided and not asked: a typed bargain is always put back to him before it counts, unless he used plain words for it; "I am going to take that watch", said to Rita or the constable, is remembered by them; a word for the Hook, for where Darren and Danny are, and for a warning about Darren was given to all eleven.
- 11:52 to 12:16: another lot of lessons for the ear, from evenings an hour in, and the last measure: 127 of 165.
- The gate for live talk lets no joke or word about the weather lend its words to a tale (`claims.smallBeats`): with seven hundred lines more, anybody's words could be put together to say anything.
- `play.html` holds the rules, the words and the page packed small, because the guard allows no text file over a megabyte. To read them, read the files.
- 12:47 to 13:15: one line of Brenda's (`ride.story.taken.3`) dropped, since nothing led to it any more. Danny asked about the lad's five pounds "the same night Rita's window goes" when he had not heard of the window (one evening in 2,200): he now has to have heard.
- The allowance ran short at 12:17: no further players after these two. The lines are frozen from the last push of this day on, because the voices are being recorded: `node check/since.mjs <commit> > VOICES-CHANGED.txt` says what is new or changed.

## Next, if this is picked up again

Measure the typed words again with strangers (`node check/strangers.mjs`), on numbers nobody has used. Then the voices of Danny, Darren and Sheila: by ear they are the three most often taken for somebody else.

## Evening-2 (from 17:06 on 24 December, up to eight hours)

Branch evening-2, made from 17a67e6. The task: typed talk (90 in a hundred, at most 2 wrong; in long play at most one in eight missed), the quiet hours, three openings, the first ten minutes. The voices are being recorded from 17a67e6: no line that stood there changes its name or its words. New ones go on `VOICES-NEW.txt`.

- No helper can be started from this session. The coordinator starts them from prompts in /home/claude/ev2-strangers (each in a folder of its own, with a sealed program made by `check/kit.mjs`, so that nothing but the page can be seen).
- Round 1, on the untouched evening: two typing players, one ten-minute reader, one writer of 264 sentences to learn from.
- What the 69 that failed have in common, looked at one by one, and then 264 new ones: (1) a remark of no known kind gets "I don't follow you", though a person would have said something to it: about a third of what is missed; (2) the kind is right and has one line, which answers another side of it (who somebody is, when he asked is he honest): another third; (3) the wrong kind: a sixth; (4) an offer or a threat is asked back though it was plain: a tenth; the rest leans on what the other has just said. The report of evening-1 held that only more lines would mend it. That is true of (2) and not of (1), (3) and (4).

### 17.45 to 19.10

- **The ear.** 8,000 sentences strangers wrote to learn from (`check/ear/strangers/learn`), 4,400 of them in the middle of a talk, straight after a given line, each sorted by whoever wrote it. What helped, each measured on sentences of talks the ear had not seen: words of the line just said to him, and which moment it is of (57 to 63 in 100 taken exactly as meant), then twice as many such sentences (63 to 67). The 50,000 old sorted sentences count three tenths now: without them it is nearly as good. A second judge looked at the 230 rows the ear found odd: 196 were right as sorted.
- Taken exactly as sorted now: 70 in 100 of held-out sentences from the middle of talks. When the evening is handed the right reading, about 90 of 100 answers fit: that is what the lines can do, and what a better reader would reach (`data/words/kinds.json` is its list, the shape of the result is unchanged, `rules/sure.js` stands behind any reader).
- **Costly acts** (`rules/sure.js`, `reading.costs`, `check/costs.mjs`: 200 sentences, none wrong): done only when plainly said, else asked back in the other one's words, else only talk. Said outright it is done whatever the reader made of it. What was misheard can be taken back.
- **Hands** (`check/fists.mjs`): a long player's "I push the twenty back to you" knocked Danny off the counter. The list of plain words for shoving had "i push" without whom. Mended at the root: no typed sentence lays a hand on anybody, ever.
- **The breaker** (`check/breaker.mjs`): the first time a kind of moment comes up in a scripted evening, every act that can be meant in it is said there; and strangers' sentences at every step. It finds the crash of 16.18 (Brenda on foot, "steady") on the old file.
- **What comes back** (`rules/scenes_word.js`): see the count in REPORT.md.

#### What the older designs say, and where this differs

Read: BLUEPRINT-06 6.7, BLUEPRINT-07 rule 10, BLUEPRINT-02 2.3.2, 2.4.1, 2.6.3, 2.6.11 and G03 in BLUEPRINT-12, `Claims.cs`, evening-town.

- Taken as they stand. Two contrary things in one breath are not understood, and nothing of it is kept (`reading.conflicts`). A denial is no alibi. An alibi is a plain sentence in the first person: no question, no if, nobody else's words, no other hour. It is weighed by what the hearer holds, own eyes and the right hour against it; what nobody contradicts stands. The one he names is asked and answers by what he holds and by his temper: Ron says he was in whether he was or not, Ada says what she saw. Who has been caught out once is weighed below a stranger. A man learns that he was named only from whoever tells him. "I didn't mean that" after an insult or a threat is held as a taking back, as a person would.
- Different, with the reason. (1) *No confirm before remembered acts* (6.7). Here seven kinds of act that cost money or settle the evening are asked back when they were not plainly said. The older rule stands for a reader that is right 95 times in 100; this one is right 70 times, and the coordinator asked for it after a suit was pawned by a question. It is asked in the person's own words and never by the page. (2) *Never reversed*. Here a misheard bargain is undone whole, money and memory, if he says so in the next line or plainly later in the same talk: the mistake is the reader's and not Frank's, and nobody in the shop would remember a bargain that was not made. What he did say is not undone: it is taken back, and held as that. (3) *Patience by temper* (item 10b). The evening keeps one number for all; a typing player asks forty things of one person, and the limit is only there so that a talk ends. (4) *The hearer counts seers by their origins* (2.6.11). Here a hearer has one version of a deed and at most two tellings of it; the count comes to the same, so it is not kept.

### 19.10 to 20.00

- **The seven points of the comparison.** (1) What stands on the list is word for word what Frank says, eleven words at the most. (2) Four at once and the way out; the rest one press further (`page` in every choice). (3) See G03 above. (4) Every deed of weight is said to his face within the day by somebody, with one exact detail; a third hour for it (12.40 to 14.00) for whoever kept away from people: of 105 evenings with a deed none is left in which nobody speaks of it. (5) The longest stretch with nothing new: see REPORT.md. (6) What Frank has been told is a line he can choose, the freshest and most fitting first, and only what he holds. (7) The other set of typed sentences is measured once, at the very end.
- **The last resort.** 248 of 550 sentences the four long players typed had no line of their own; of the answers to those 47 in 100 fitted, of the others 82. Looked at one by one: an "I couldn't tell you what, it never came through this book" is wrong whenever he asks after something she must know. So there are now three answers a head that fit any question at all (`tail.any`: why do you ask; I'd have to think; I'd sooner not say) and one that fits anything he states (`tail.fair`), and the narrower ones come after them. What he offers to do, and that he will keep quiet now, are shapes of their own. "All right?" at the end of a sentence asks nothing.
- **The questions everybody asks at the same place** (whose nine pounds are they; how does Rita lend; who asks, Ron; what do you want for it, Danny; did you ring) are taken by plain words before the ear is asked (`reading.scenes`).
- A greeting, a thank you or a sorry before a question gives way to the question.
- **What he does** (`deedIn` in `rules/shape.js`, `reading.deeds`): "I turn the card round", "(nods)" is not said aloud any more. It is done if it is one of the acts there are (`reading.deedsDo`), else nothing comes of it and the other one waits. In 9,629 strangers' sentences it picks 19, all deeds.
- **A confession** in plain words is never asked back, and told twice to the same person it is not news (`truth.known`).
- **Waiting** ends when the one he waits for comes: Rita at her door at five past eleven, Darren at the box with his chips.
- Round 8 (two whole evenings): 64.5 and 75.1 in 100. The mends after it, tried on every sentence the four players of rounds 7 and 8 had marked down, are in `reading.scenes`.

#### Against KNOWN.md (lane-2026-11, 24 December), the parts on talk, on who sees, on the first evening and on what the player may know

- Mended because of it: no dots on the screen (`paused` in `play/tell.js`: a pause is a new line; the words for the voices keep them); the page says that every word is written by an AI and has a way to note a wrong line; `door/DOOR.md` said a voice could be recorded for Frank: he has none.
- Stands as it is ruled: exact words on every choice; four and Leave; every act that counts can be chosen as well as typed; words never lay a hand on anybody; one rule for claim, lie, alibi and blame; the retold deed may be wrong; a deed of weight said to his face within the day; nothing after the last scene; Mickey died of his heart and Ron found him; the town says nothing real of 1990 but the date.
- Differs, with the reason. *A typed line never decides by itself* (B03 3.6.5): here it does when it says so in plain words ("it was me", "here is the rent"); all else that costs him something is asked back first. The coordinator's order of this evening was that handing Sheila the rent must work in any wording; with a question after every plain sentence both players of round 8 named the asking back as what annoyed them. *You what?* for two meanings: the other one asks in words of his own, because eleven people who all say "You what?" are one person.
- Not looked at here: the look of the page against the evening paper (STYLE-GUIDE), brightness, the buttons. That is the picture's side.


### 20.10 to 21.10

- **The final measure**: three fresh players, one hurried, one friendly with little English behind the sentences, one who breaks the window; a whole evening each, by typing only. 629 sentences: 469 fitted by their own marks (77, 71 and 76 in 100), 146 went beside, 10 were asked back, 4 did or said something not meant. The same count on 17a67e6, two players, 403 sentences: 58, 27, 11 and 3 in 100. Where the evening has a line for what was said 84 of 100 fit, where it has none 56, and that is a third of all sentences. No reader mends that third. Only lines do, or a model behind the gate.
- Changed under them while they played (20.32 and 20.35, all three still on the Wednesday): the initials on the watch, and "I'll take your twenty", which had been heard as a no.
- **What all three ran into**, mended after the count and before anything else was done with it: whoever took the headset on the rank was never called, because the calls went to the desk; the coal took eighty minutes and any visitor sent him back to the start; "take your twenty back" was a question to Danny, "a cup would be very welcome" was nothing to Ada, "nine pounds then, cash in my hand" was gossip to Darren. Each has a check in `check/mends.mjs` or `check/costs.mjs`. The number above is from before these.
- **The same way out.** Eleven people had each their own words for "why do you ask" and "I'd have to think", and after the fifth the players saw the machine. `reading.waysOut` names the families; once somebody has used one, nobody else does while there is anything else to say.
- **Patience** (`tires` in `rules/talk.js`): a talk in which the same thing is denied over and over comes to an end. Two of 660 evenings by chance had hung on it.
- **What Frank has in his head**: see `door/DOOR.md`. Three ways of showing it, tried on one Thursday with one player each.
- No blind judge has compared the old and the new answers, and there was no round of 300 new sentences: the allowance for helpers was cut at half past eight. In their place stand the players' own marks.

### 21.10 to the end

- **The three ways of remembering**: `THREE-WAYS.md`. What the three ran into is mended whichever way is taken: a note ends when something later settles it (`off`), says only what was said to him, and whoever was near enough to hear him is written down (`S.near`). Brenda's boxes stay on his list until they are run, on the Thursday too; before, Ron offered them once and they were gone. No lie is offered any more to somebody he has owned up to.
- **What looking for an evening for every line brought up.** Lines that never came were not all rare: some could not come. "Why was there salt on his shoes?" went to a word nobody but Ron had a line for, so nobody who asked got a line about it. All six last players had brought the salt up. The same for the lamps, for who pawned it, for the suit that is pledged already, for work that is gone and for an empty hand. "It was Mr Peart broke that window" was heard as a confession of Frank's. Rita named the price of a watch that was gone. Sheila said "his name" of Ada in the last scene (one word changed: "that name"; it is a new line, not one of 17a67e6). All mended, with examples in `cases/typed.json`.
- `check/second.mjs`: evenings played on purpose for the new lines. `check/hunt.mjs --harvest`: types at every kind of moment what might bring a missing line. 3,994 of 4,039 lines have an evening; the other 45 stand under `waiting` in `cases/lines.json`, and the check counts them aloud.
- `cases/typed.json`: 80 of 1,884 examples are heard otherwise than on 17a67e6, most of them a reproach that was taken for a denial and now gets an answer of its own kind. They were changed on purpose, after 41 plain denials, threats and pleas had been given back their old meaning.
- **The ready set of 300 lines** was run once, at 21.17: 146. It has not been looked at since, and nothing was mended for it. The patterns written after that hour came from the project's own examples and from the hunt for lines.

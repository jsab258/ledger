# Notes: where the work stands

Started 10:02 Swiss time on 23 December 2026, to run to about 20:05. Branch evening-1, made from stage-1-build. Only this folder is touched.

## Where things are

- `rules/` the rules, 22 files. `data/numbers.json` every number. `data/words/` every line. `data/street.json` the stand-in street.
- `door/` the one list between rules and picture, one page on how to use it, and one on live talk.
- `play.html` the page to play it on. Built by `node check/build.mjs` from `play/` and everything above. Build it again after any change to rules or words.
- `check/` the programs that try to break it. `node check/all.mjs` runs them all, `node check/all.mjs quick` in about four minutes.
- `samples/` to read: three evenings (one who tries to be decent, one who lies, one who hits), and `witness.txt`, every answer to a witness and what each one changes.
- `cases/` cases as plain data, for a port to another language. `cases/evenings.json` holds 20 whole evenings, input by input; after a change to rules or words make them again with `node check/cases.mjs --make`.

## How to change a line

1. Edit `data/words/<person>.json`. `b` is the moment, `if` what must be true for it to fit, `c` what the speaker must hold to say it, `t` the words, `d` what he does, `r` may be said again, `p` goes first or last, `x` shuts the door.
2. `node check/stamp.mjs` gives new lines their names and tidies the file.
3. `node check/words.mjs`, then `node check/hunt.mjs --check --mend` and `node check/hunt.mjs 60 --only` find an evening for each new line. A line no evening reaches is dropped, or gets a way to it in `check/hard.mjs`.

4. What a typed sentence means is `data/words/reading.json`: `topics` for what is asked about, `acts` for what is done by saying it, with whom and in which talk. Put the sentence and its meaning into `cases/typed.json` as well, and run `node check/cases.mjs`.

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
- No helper could be started from this session. `FOR-A-FRESH-READER.md` holds both tasks.

## Next, if this is picked up again

A third and fourth player on the mended evening, by `FOR-A-FRESH-READER.md`. Then the voices of Sheila, Pauline and Rita (`node check/voices.mjs sheila` lists the lines that could be somebody else's).

# Notes: where the work stands

Started 10:02 Swiss time on 23 December 2026, to run to about 20:05. Branch evening-1, made from stage-1-build. Only this folder is touched.

## Where things are

- `rules/` the rules, 21 files. `data/numbers.json` every number. `data/words/` every line. `data/street.json` the stand-in street.
- `door/` the one list between rules and picture, and one page on how to use it.
- `play.html` the page to play it on. Built by `node check/build.mjs` from `play/` and everything above. Build it again after any change to rules or words.
- `check/` the programs that try to break it. `node check/all.mjs` runs them all, `node check/all.mjs quick` in about four minutes.
- `cases/` cases as plain data, for a port to another language. `cases/evenings.json` holds 20 whole evenings, input by input; after a change to rules or words make them again with `node check/cases.mjs --make`.

## How to change a line

1. Edit `data/words/<person>.json`. `b` is the moment, `if` what must be true for it to fit, `c` what the speaker must hold to say it, `t` the words, `d` what he does, `r` may be said again, `p` goes first or last, `x` shuts the door.
2. `node check/stamp.mjs` gives new lines their names and tidies the file.
3. `node check/words.mjs`, then `node check/hunt.mjs --check --mend` and `node check/hunt.mjs 60 --only` find an evening for each new line. A line no evening reaches is dropped, or gets a way to it in `check/hard.mjs`.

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

Added: Ron's two pounds and the suit at Rita's (players looked for money and there was none); the constable's second visit when a name reaches him after his first; the afternoon at the station for striking somebody by day; Rita taking the watch in when she finds the hole; Sheila's question about Wednesday's blank line. Left out: nothing.

## Log

- 10:02 to 11:15: read; rules, street, 1,113 lines, page, door list, ten players, gate, cases.
- 11:20: every "never without an answer" thing done in sixty evenings each, none missing.
- 12:15: no line without its source; words said go round in the third person; two evenings of one kind less than half alike, except doing nothing.
- 12:40: typed words are weighed; what each answer to a witness changes, counted.
- 13:20: the gate knows hours, sums and doings; people who have been hit behave so; what is said on a doorstep reaches the constable; short typed words; every line has an evening; 20 whole evenings as cases.
- No helper could be started from this session. `FOR-A-FRESH-READER.md` holds both tasks.

## Next, if this is picked up again

The two tasks in `FOR-A-FRESH-READER.md`. Then the voices of Sheila, Pauline and Rita (`node check/voices.mjs sheila` lists the lines that could be somebody else's).

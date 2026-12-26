# Notes for whoever goes on

Stopped on 24 December, 18.30, on order. No page, table or film is asked for any more. What comes back to Frank before the count is measured in COMES-BACK.md; a thought-through order follows.

## What holds

- **Who saw, who was told, by whom, what changed on the way**: `facts.js` reads it out of the rules' own saved state. `node check/facts-proof.mjs 400` goes back to the raw records by another road: 17,858 rows, 10,989 tellings, 3,820 with something wrong in them, none unproved; every row was spoilt once on purpose and every one was caught.
- **The evening written down while it is played**: `record.js`. `begun()` at the start, `noted()` after every step. It asks the rules for nothing and changes nothing.
- **A new evening by one button, with a name**: N on the keys, Y on the pad. The page gives back `{ what: 'new', name }` and fires `evening:new`. Names by typing or letter by letter with the pad (`index.js`, `name.js`, `pad.js`).
- **The old ones kept**: `store.js`, with export to a file and back; it works when the browser keeps nothing, throws, is full or holds rubbish.
- **Six example evenings** by players who behave differently (`example/`), and evenings by chance (`check/chance.mjs`). `example/evenings.json` was made with the rules of 17a67e60; with today's rules Mirjam's evening breaks off (see COMES-BACK.md, last part), so do not make them anew before that is mended.
- `after.html` opens by a double click. It still shows the cash book, which is out.

## What does not hold

- **The cash book as it stands now is not proved.** It was rewritten after three strangers had read it, and `check/proof.mjs` was not. Commit 5fee0788 has the last version whose sentences were all proved, with the rules of 17a67e60 (17,719 sentences, none open; of 6,025 spoilt ones 6,016 caught). `tell.js`, `end.js`, `sides.js`, `table.js` can go once `index.js` no longer calls them; `facts.js` and `words.js` stand without them.
- `check/look.mjs` reported nine faults on the cash book's pages when last run; they were left. The tenth was the test's own: it wrote a name with ë, which the test browser sends without a key press.
- `draft/bank.js`: 245 sentences for the scenes that were called off. Never tried, never proved, used by nothing.
- Not written, because what they belonged to was stopped: JOIN.md, MISSING.md, REPORT.md, VOICES-NEW.txt.

## What three strangers taught

- A table is read as work. Nobody wanted the column that says who it was; they wanted what somebody did, and then who had seen it.
- A hint that explains or scolds was hated ("None of you made use of that"). A bare fact was liked.
- What they would say across the room: "you gave the kid a fiver and you're three quid short", "you owned up and you're the one who got arrested".
- What surprised them most: he drove Rita out himself two hours before he broke her window; the five pounds bought nothing, because Ada had seen it anyway; people who knew, spoke to him and did not say so.
- Two tellings merged into one row told an untruth. Each telling needs its own line, with only its own facts.
- British turns that were not understood: "put the window in", "came on the hole", "returns", "the station".

## Good to know about the rules

- Whoever tells leaves one part out, and the listener fills it with what most people would suppose. So the brick is born in the listener, not in the teller.
- A name holds from a certainty of 0.5, "one of Mickey's" from 0.3; each telling takes a fifth off.
- Danny finds the five pounds on his lad, but the rules let him say it only to Frank.
- The lock-ups, the caff and the station have no picture. Much of the talk happens there.

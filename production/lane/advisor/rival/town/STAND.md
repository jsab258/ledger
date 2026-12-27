# Where the rival town stands

Branch `pc2/rival-1`, folder `production/lane/advisor/rival/town`. Node only, nothing to install.

**Stands (27 December, 04:00):** the first draft, whole, with its checks and a dry telling of every day. The frame (record, clock, map, people at three
levels, bonds, purse, memory, body, contests, his day); things and tills; law, with a 999 call, a lamp at the window, and one man at the station who can be
paid; deeds from rows; matters and the hour they come to a head; feuds between others, who take his cab to have it out; people who come and ask him who it
was; the beaten and the dead; crew; what he owns; three rival firms; the county squad; the story's 65 cards; the street (63 happenings, 32 side stories,
letters, the evening paper with a likeness in it); twelve kinds of job that somebody offers him (the blueprint's other jobs live as cards, debts, posts, sit-downs and what he
sends a man to do); ambulance and fire, the telephone, clothes and tools thrown away, a person held a night, an empty
shop, cars and paint, the pages he reads; a save that is small and exact.

Since the first reader: **an enemy with a plan** (`rules/foe.js`, `data/plans.json`): the firm with most cause wants one thing of his by a named hour, in nine
ways; its steps can be seen, told on, met, paid off, and what is lost can be fetched back. **Whoever gave him away** can be asked why, docked, sent off or paid to
forget it (`rules/talked.js`). **A cell** has its own choices (`rules/bars.js`). **Enemies hit back** (`rules/heads.js`: `heads.blow`, `heads.after`, `heads.door`): who has the nerve and no
love of the law waits in the yard, follows him into a room, or beats on his door, and can take what he carries. Joint tables are judged by each for himself.

| Condition | Checked by | Last result |
|---|---|---|
| 1 | `lives.mjs` | 100 lives of 49 days, five unlike Franks, no crash; one life about a second |
| 2 | `check/wednesday.mjs` | 270 of 270 old evenings the same to the letter with the town's rules off; on, over 5,000 differences, each with the name of its rule |
| 3 | `check/rules.mjs` | 418 rows; an ordinary Frank meets 353; of forty by lot 36, of a thousand other lots 846 have 32 or more |
| 4 | `check/truth.mjs`, `check/planted.mjs` | 100 lives without a fault; twelve planted lies of twelve found |
| 5 | `check/without.mjs`, `check/tenth.mjs`, `check/care.mjs` | 40 of 40 without a loose end (it now also sees who was sent where); the first deed costs £25, the tenth £69; careless caught 57 in 100, careful gets away 76 |
| 6 | `check/names.mjs`, `check/writers.mjs`, `check/save.mjs` | no name; one writer for each field; 100 saves exact, the biggest 1.5 MB |
| 7 | a fresh helper | done: 15 minutes with ADD.md alone, no rule file opened (`proof/add.md`) |
| 8 | three fresh readers | done: three of three want the next day (`proof/readers.md`, with what became of every point they made) |

**The critic was here** (27 December, 04:30; `proof/critic.md` when it is done). Mended since: driving pays what the blueprint says it pays; a car earns only
while somebody sits in it, and a man who drives or stands on a post is really there; sleeplessness ends in a ditch; a constable who was struck is always a
charge, the second time a cell until the hearing; nobody warms to him or fears him for what no eye, ear or mouth brought (`rules/hearsay.js`); everybody
has a purse that can run out; an entry must name a cause that has something to do with it (`check/fits.mjs`, `check/causes.json`). The numbers in the table
above are from before that and will be run again.

**Next:** guns, idleness and the ending; what the telling says wrongly; all 418 rows once more, each rule counted by itself; every check; REPORT.md.

**Commands** (from this folder)

- one life, told dry: `node run.mjs <seed> [ordinary|honest|careful|brute|boss] [from day] [to day]`
- all lives: `node lives.mjs [seeds per Frank = 20] [workers = 4]` (writes out/uses.json and out/lives.json)
- the 418 parts and the lot of forty: `node check/rules.mjs [any word to draw another lot]` (after lives; writes RULES.csv)
- the rows against the blueprint: `node check/data.mjs`
- is the record true, over all lives: `node check/truth.mjs [seeds = 20] [workers = 5]`; does it see a lie: `node check/planted.mjs`
- what can bring what, after a new rule: `node check/causes.mjs write keep 40 6`, then read what is new
- ways of living beside each other (what pays, what it costs): `node check/ways.mjs [seeds = 12] [workers = 6] [way,way]`
- one deed taken out: `node check/without.mjs [lives = 40] [workers = 5]`
- one to ten deeds: `node check/tenth.mjs [seeds = 60] [workers = 6]`; careless, plain and careful: `node check/care.mjs [seeds = 40] [workers = 6]`
- a sixth Frank who answers by lot, to walk every branch: `node check/lot.mjs [lives = 60] [workers = 5]`
- saves stopped and taken up again: `node check/save.mjs [seeds = 20] [workers = 6]`; is there always something: `node check/pace.mjs`
- every kind of entry has a dry line: `node check/told.mjs [seeds per Frank = 4] [workers = 5]`
- one kind of deed, watched: `node check/kind.mjs <id>`; how to add one: ADD.md
- names in rule files: `node check/names.mjs`; one writer for each field: `node check/writers.mjs [seeds = 2]`
- the old evening, unchanged: `cd ../ground/after/lift && node same.mjs | cmp - same-before.txt`
- the old Wednesday with the town beside it, off and on: `node check/wednesday.mjs [seeds = 25] [workers = 5]` (every difference in out/wednesday.txt)
- one such Wednesday and the days after it, told: `node play/evening.mjs <seed> [helper|brutal|...] [ordinary|...] [from day] [to day]`

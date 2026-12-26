# Where the rival town stands

Branch `pc2/rival-1`, folder `production/lane/advisor/rival/town`. Node only, nothing to install.

**Stands (26 December, 21:50):** the first draft and its checks but one. The frame (record, clock, map, people at three levels, bonds,
purse, memory, body, contests, his day); things and tills; law, with a 999 call and a lamp at the window; deeds from rows; matters and
the hour they come to a head; feuds between others, who take his cab to have it out; people who come and ask him who it was; the beaten
and the dead; crew; what he owns; three rival firms; the county squad; the story's 65 cards; the street (63 happenings, 32 side stories,
letters, the evening paper with a likeness in it); 54 jobs; ambulance and fire, the telephone, clothes and tools thrown away, a person
held a night, an empty shop, cars and paint, the pages he reads; a save that is small and exact.

| Condition | Checked by | Last result |
|---|---|---|
| 1 | `lives.mjs` | 100 lives of 49 days, five unlike Franks, no crash; one life about a second |
| 2 | `check/wednesday.mjs` | 270 of 270 old evenings the same to the letter with the town's rules off; on, 5,188 differences, each with the name of its rule |
| 3 | `check/rules.mjs` | 418 rows; an ordinary Frank meets 348; of forty by lot 35 |
| 4 | `check/truth.mjs`, `check/planted.mjs` | 100 lives without a fault; twelve planted lies of twelve found |
| 5 | `check/without.mjs`, `check/tenth.mjs`, `check/care.mjs` | 40 of 40 without a loose end; the tenth deed costs more than the first; careless caught 53 in 100, careful gets away 83 |
| 6 | `check/names.mjs`, `check/writers.mjs`, `check/save.mjs` | no name; one writer for each field; 100 saves exact, the biggest 1.7 MB |
| 7, 8 | fresh helpers | still to do |

**Next:** a dry line for every kind of entry; ADD.md and a fresh helper; three readers; a critic; a second pass; REPORT.md.

**Commands** (from this folder)

- one life, told dry: `node run.mjs <seed> [ordinary|honest|careful|brute|boss] [from day] [to day]`
- all lives: `node lives.mjs [seeds per Frank = 20] [workers = 4]` (writes out/uses.json and out/lives.json)
- the 418 parts and the lot of forty: `node check/rules.mjs [any word to draw another lot]` (after lives; writes RULES.csv)
- the rows against the blueprint: `node check/data.mjs`
- is the record true, over all lives: `node check/truth.mjs [seeds = 20] [workers = 5]`; does it see a lie: `node check/planted.mjs`
- one deed taken out: `node check/without.mjs [lives = 40] [workers = 5]`
- one to ten deeds: `node check/tenth.mjs [seeds = 60] [workers = 6]`; careless, plain and careful: `node check/care.mjs [seeds = 40] [workers = 6]`
- saves stopped and taken up again: `node check/save.mjs [seeds = 20] [workers = 6]`; is there always something: `node check/pace.mjs`
- names in rule files: `node check/names.mjs`; one writer for each field: `node check/writers.mjs [seeds = 2]`
- the old evening, unchanged: `cd ../ground/after/lift && node same.mjs | cmp - same-before.txt`
- the old Wednesday with the town beside it, off and on: `node check/wednesday.mjs [seeds = 25] [workers = 5]` (every difference in out/wednesday.txt)
- one such Wednesday and the days after it, told: `node play/evening.mjs <seed> [helper|brutal|...] [ordinary|...] [from day] [to day]`

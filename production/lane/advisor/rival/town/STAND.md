# Where the rival town stands

Branch `pc2/rival-1`, folder `production/lane/advisor/rival/town`. Node only, nothing to install.

**Stands (26 December, 20:46):** the whole first draft. The frame (record, clock, map, people at three levels, bonds, purse, memory, body,
contests, his day); things and tills; law; deeds from rows; matters and the hour they come to a head; the beaten and the dead; crew;
what he owns; three rival firms; the county squad after a constable is killed, with a wrong man who may be Frank; the story's 65 cards;
the street (63 happenings, 32 side stories, letters, the evening paper); 54 jobs; ambulance and fire, the telephone, clothes and tools
thrown away, a person held a night, an empty shop, cars and paint, the pages he reads; a save that is small and exact.
100 lives of 49 days (five unlike Franks, twenty each) end without a crash. Condition 4 holds: the truth program works everything out again
from the record alone and finds no fault in 100 lives (434,000 entries), and it finds twelve lies out of twelve when they are planted.
No person or place by name in a rule file; one writer for each field. RULES.csv: of the 418 parts an ordinary Frank meets 346.

**Next:** the checkers still missing (one deed taken out, caught or not, pace, save, the Wednesday layer); a dry line for every kind of
entry; ADD.md and a fresh helper; three readers; a critic; a second pass; REPORT.md.

**Commands** (from this folder)

- one life, told dry: `node run.mjs <seed> [ordinary|honest|careful|brute|boss] [from day] [to day]`
- all lives: `node lives.mjs [seeds per Frank = 20] [workers = 4]` (writes out/uses.json and out/lives.json)
- the 418 parts and the lot of forty: `node check/rules.mjs [any word to draw another lot]` (after lives; writes RULES.csv)
- the rows against the blueprint: `node check/data.mjs`
- is the record true, over all lives: `node check/truth.mjs [seeds = 20] [workers = 5]`; does it see a lie: `node check/planted.mjs`
- names in rule files: `node check/names.mjs`; one writer for each field: `node check/writers.mjs [seeds = 2]`
- the old evening, unchanged: `cd ../ground && node after/lift/same.mjs | diff - after/lift/same-before.txt`

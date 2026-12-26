# Where the rival town stands

Branch `pc2/rival-1`, folder `production/lane/advisor/rival/town`. Node only, nothing to install.

**Stands (26 December, 20:14):** the whole first draft. The frame (record, clock, map, people at three levels, bonds, purse, memory, body,
contests, his day); things and tills; law; deeds from rows; matters and the hour they come to a head; the beaten and the dead; crew;
what he owns; three rival firms; the county squad after a constable is killed, with a wrong man who may be Frank; the story's 65 cards;
the street (63 happenings, 32 side stories, letters, the evening paper); 54 jobs; ambulance and fire, the telephone, clothes and tools
thrown away, a person held a night, an empty shop, cars and paint, the pages he reads; a save that is small and exact.
100 lives of 49 days (five unlike Franks, twenty each) end without a crash in 36 seconds. RULES.csv: of the 418 parts an ordinary Frank meets
350, 12 are held by program, 49 have no rule and say why, 7 are met by others only or by nobody. A lot of forty: 35 met.

**Next:** the checkers for the eight conditions (truth, one deed taken out, names and writers, caught or not, pace, save); the Wednesday
layer; a dry line for every kind of entry; ADD.md and a fresh helper; three readers; a critic; a second pass; REPORT.md.

**Commands** (from this folder)

- one life, told dry: `node run.mjs <seed> [ordinary|honest|careful|brute|boss] [from day] [to day]`
- all lives: `node lives.mjs [seeds per Frank = 20] [workers = 4]` (writes out/uses.json and out/lives.json)
- the 418 parts and the lot of forty: `node check/rules.mjs [any word to draw another lot]` (after lives; writes RULES.csv)
- the rows against the blueprint: `node check/data.mjs`
- the old evening, unchanged: `cd ../ground && node after/lift/same.mjs | diff - after/lift/same-before.txt`

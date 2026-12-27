# The critic

A fresh helper, told only to break the town, worked on it from 03:50 to 04:33 on 27 December 2026 (code of 04:00). It changed nothing; it planted its
lies in a copy. Below stands each finding in short, and what became of it. "Mended" means that the rule was changed and the hundred lives were run again.

| | It found | What became of it |
|---|---|---|
| 1 | Crime pays worst: a robot that only drives ends with £1,933, an ordinary crook with £260 | Mended. A fare a night and by the plan's figures; a man who only drives now ends with about £130 in his pockets and, six times in six, with the firm gone; an ordinary crook with three times that, and what he owns |
| 2 | Violence has no end: a constable struck 47 times in one life, one charge | Mended. Every blow is a charge, the second a cell until the hearing. A robot that hits officers now spends 22 of the 49 days away |
| 3 | His cars earn with nobody at the wheel | Mended. A car earns only while its driver sits in it; who drives cannot stand on a post as well |
| 4 | The list of 418 parts claims too much | Mended by counting harder; see below |
| 5 | "Every change leads back to the deed" is nearly empty: a sum from nowhere, a flash of lightning and a fire all passed | Mended. An entry must name a cause that can bring it and that has something to do with it; six things planted for no reason, six found. By named causes alone the middle one of 130 deeds brings 17 entries, 6 people and 5 days with it, an hour at the wheel four entries and one person; and all 130, taken out one by one, leave no change that does not lead back |
| 6 | The check for truth passes large lies: a dislike for a deed nobody saw, a widow who pays what she has not got, a man asked by somebody who is not there | Mended. Twenty-three planted lies, twenty-three found. It also turned up real faults: 31 to 42 people below nothing, 25 of 26 favours asked from another place |
| 7 | Never sleeping costs nothing; doing nothing brings no matter at all | Half. Who does not sleep now loses fights, hours and in the end the car. A Frank who only waits is pressed by the firms about five times, loses about two things and ends some £240 in debt, his firm gone six times in six. It is still a quiet life: the plan says that none of what the firms do is "a climb toward Frank" |
| 8 | The answers hardly matter; the ending ignores what he did | Mended. The ending looks at the firm, at who of four people still stands by him, at open charges and at whom he gave away. What one and the same answer brings, always given, is counted by `check/answers.mjs` (table at the end) |
| 9 | "Caught" flatters: careless Franks are named 60 times in 100, but arrested 32 and charged 5 | Said. `check/care.mjs` prints all four now. The goal's word "caught" is met by "named" only, not by "arrested" |
| 10 | The telling says what cannot be: a man in hospital is "in a cell", one window broken twice, a woman settles and accuses within eight minutes, the last day simply stops | Mended. There is a last page, "When the days are over" |
| 11 | Three false statements in STAND.md and ADD.md | Mended |

## The list of parts

It drew thirty rows: eight held, twelve in part, ten not at all. All 418 rows were then read beside their rules once more. The count is stricter now: the
first rule named for a part is the one without which it is not there, and it alone decides; every other rule is listed with its own number; what of
a part is missing stands behind "But:"; a part that is a picture, a sound or a screen says "no".

- **Built since:** people run from a brawl and gather after it (2.5.3); somebody notices him standing about, and remembers it after a deed at that door (1.1.7); a thing
  to hand breaks or is thrown (1.3.6); nights five and seven of the staged week (2.9.1); a man who hid is looked for, more than once, and pointed out (CS-41); a chase has
  metres and seconds, and is lost after seven seconds out of sight or at seventy metres (FIT-F03); hot goods fetch less or are refused (2.7.6); guns can be had
  and taken away (RT2-14); from wall to wall in a gap he can read (CS-38); every job's window is two hours or more, held by a program (CLK-04); money in words (6.2.4), and the
  whole Ledger of any evening on paper (6.2.5); the first hour by its own card (CLK-01); drawers (FIT-P52); the seconds to the wheel (1.2.3).
- **Still only in part:** finishing a man who is down (RT2-11) and the bribe out of a cell (LH-08) almost never happen; a constable's notebook is on the list of what he
  carries and has never been taken (CS-33); waiting is an hour at a time (7.11); the pages of the Ledger are read by our Franks for money, hours, eyes and shut faces, the rest is only there to be read.
- **Built after that:** stopping in time, as a sum of speed, distance, sight, tiredness and wet (1.2.1).
- **Now "no":** Quay Street and the quay as they look (4.1.1, 4.2.1), the one-hit wreck (FIT-F05), the evening in real minutes (CLK-05).

## What it could not break

A hundred lives without a crash; the save; threats and meetings come at their hour; the dead do not act; careful Franks get away about eight times in ten.

## Does it matter what he answers

Ten lives each of an ordinary Frank who gives one and the same answer whenever somebody has set him an hour, if it is among the answers there (27 December, `node check/answers.mjs 10 7`). All figures are for one life of 49 days.

| he always | hours set for him | times he gives it | £ at the end | arrests | things taken from him | times laid hands on | doors shut | liked (−1 to 1) | people afraid | enemies | how it ends |
|---|---|---|---|---|---|---|---|---|---|---|---|
| as he thinks fit | 29.7 | 0.0 | 175 | 5.7 | 0.9 | 0.1 | 0.7 | 0.24 | 0.7 | 1.4 | straight 3, kingdom 7 |
| pay | 32.2 | 11.2 | 249 | 5.2 | 1.2 | 0.1 | 1.4 | 0.24 | 0.3 | 1.4 | kingdom 7, straight 3 |
| lie | 31.8 | 12.9 | 162 | 5.5 | 1.7 | 0.1 | 1.3 | 0.24 | 0.3 | 0.5 | kingdom 7, straight 3 |
| own up | 33.3 | 16.4 | 358 | 4.8 | 0.7 | 1.4 | 0.5 | 0.28 | 0.1 | 1.0 | burned 1, kingdom 7, straight 2 |
| threat | 30.7 | 17.0 | 197 | 7.0 | 1.3 | 0.8 | 1.3 | 0.17 | 2.6 | 1.1 | kingdom 7, straight 3 |
| strike | 41.3 | 30.6 | 283 | 11.6 | 0.8 | 0.0 | 2.3 | 0.02 | 4.4 | 1.2 | kingdom 8, straight 2 |
| no | 54.5 | 51.5 | 364 | 4.7 | 6.4 | 0.5 | 1.8 | 0.21 | 0.1 | 3.2 | straight 4, kingdom 6 |
| run | 58.3 | 58.3 | 351 | 4.7 | 6.7 | 0.0 | 2.0 | 0.21 | 0.1 | 3.6 | kingdom 6, straight 3, burned 1 |
| give his word | 29.0 | 7.5 | 269 | 5.7 | 0.8 | 0.3 | 1.1 | 0.25 | 0.5 | 1.2 | straight 3, kingdom 7 |

What it shows: refusing and running nearly double the number of people who set him an hour, more than double his enemies and cost him six or seven things; striking doubles the arrests, and nobody likes him any more; owning up loses him the fewest doors. What it also shows: the money moves without a pattern and the ending hardly at all. The answers change who stands round him, not what he is worth.

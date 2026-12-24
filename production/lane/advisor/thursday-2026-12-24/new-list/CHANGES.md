# What was changed, and why

24 December 2026. Line numbers are those of the first `parts.csv`; `CHANGES-BY-ROW.csv` holds all 284 changes, row by row. "Ch." is a chapter of the blueprint. Biggest first.

1. **Mending his notes and joining side-by-side work had no hours.** One row a step (Y1.1 to Y5.22), 412 h, 374 of them in pieces 2 to 5. Source: three steps of the old build took 18.1 h to build and 14.4 h to mend after he had seen them (STATE.json, B2 to B4 and B2f to B4f); one night's join took 3 h.
2. **The calendar was wrong.** It put the PC first and 100 h a week. The weekly allowance is the limit: 0.35 of a hundredth for a session hour on 23 December at half price, double from 4 January (ADVISOR-COMMITMENTS 23 and 24 Dec; 5-WAYS, 8-WAYS). `when.py` now reckons day by day with his stop at 90 of 100 (24 Dec, 08:43): about 260 h a week at half price until 4 January, then 100 to 200.
3. **Three of the six jobs he set running on his PC this morning were missing, one of them called paused:** Frank close to (1.5), Kiln (1.6), the street with people and sound (1.7), 88 h. Lines 935 to 944 called Kiln paused; he lifted that at 08:08 (thursday-2026-12-24/jobs 4 to 6). X1.3b (line 70) is paid by them; 192, 205, 209 and 356 shrink.
4. **The last week was told as it was before story round three.** No five mornings, no grading (RULINGS 7 Dec). Steps 5.15 and 5.16 and lines 876 to 879 reworded; five job files and two letters are written anew (X5.1b; ch. 11, "Stale stage 3 data").
5. **Prices of first tries were used for tenth ones.** Rooms 0.75 to 1 h (227, 382, 385, 389, 768), streets 0.95 to 1.25 h (87, 164), people 1 to 1.75 up to 1.5 to 2.5 h (179, 186, 301, 378, 647, 648, 760, 766, 767), police station 4.5 h (292). Source: 10-TESTS-REPORT-FINAL ("a tenth one"), 10-MAN-REPORT, jobs/2-people.
6. **Docks: his proposal to put them after week one is refused.** The cold store kills (ch. 12, G15; line 525), the burnt warehouse is Thursday's fare (4.4), the honest morning is at the gate (666). Step 2.17 stands before 3.8.
7. **The chase stood on an empty ring.** Now 2.4, 3.1, 3.2, 3.3: a chase needs traffic and all roads (1.5.3), pulling a driver out needs two bodies that touch (line 406, 1.2.10).
8. **48 rules longer than their hour** (+28 h), at 7 thousand letters an hour as the old build's rule steps took (A4a, A4, A5, A6). The worst: 829 (2.6.9) 1 to 3.1; 272 (2.6.10) to 2.7; 569 (G13) to 2.6; 783 (G10) 0.5 to 2.2; 225 (2.7.5) to 2.2; 215 (G26), 570 (G14) to 2.1; 771 (2.6.8) to 2.
9. **Whole kinds of work nobody had thought of,** new rows: his save opens in the next build (X2.3e), crash and closed tab (X2.3f), speed, memory and saves with the whole town and in week seven (X4.9c, X5.17b), 126 small basics such as a pad pulled out (X2.19b, ch. 11), who teaches him each act (X4.1c, 6.5), 2,600 written answers for when live talk is away (X4.1b, X5.18b, 3.6.6), his friends playing before Unreal (X1.4d, RULINGS 21 Nov).
10. **The night of the fireworks and every other dated day were nowhere** (X5.12b, X5.18c, 9 h): the Landing plays on that night; `timetables.json` has 23 dated events, the 63 happenings hold none of them (ch. 2, 2.1.6).
11. **Sound was paid once for the evening.** 98 of 126 sounds have no recording, only a recipe nobody has heard: line 357 (INV-29) 0 to 6 h. Telephone voice, television through a wall, ferry horn, Sunday bells: X4.6b (SOUND-PLAN SND-29 to 31, 35, 36). Music and two radio voices: X4.5c.
12. **What Customs and the Harbour Board do** had only its picture (388): X5.7b, 8 h; the hunt for who talks: X5.7c.
13. **Seven rooms the story plays in were missing:** licensing committee, council counter (X5.5d), bank manager, solicitor (X5.9a), court, visiting room, Custom House (X5.14b).
14. **Six later halves had been lost** where a part of two stages was built once and early: crouch 1.1.1+2 (line 5), wet grip 1.2.1+2 (7), look behind 1.2.2+2 (8), what each thing can do 1.6.8+2 (13), marks and fastened doors 1.6.14+2 (14), hearing talk again 6.7+2 (25).
15. **Placed too late:** Ron at his side (735, 1.7.4) and orders to him (733, 1.7.1) from 5.2 to 4.2, he walks along on the first Monday; the pick, which carries manners, orders and held acts (696, 6.6), from 4.8 to 2.6 (VERB-BOOK, stage 1 core) and 1 to 3 h; Holdings (824) 5.9 to 5.3; Arrangements (825) 5.9 to 5.2; the town adapting to his way of playing (927, G27) 5.21 to 5.5; Ron's hearing (916, LH-09) gets a light form in 5.14.
16. **Placed too early:** letters and tips (82, G21) 2.1 to 2.12, where they can be written and read.
17. **Wrongly said to stand already** (looked up in branch stage-1-build, `src`): story engine (728), animals (624, 628), robbed when beaten (519), second playthrough (890) are on paper only; the ferry shot (625) is not in the joined game; a gun is a line and a reach, not a thing in his hand; the ambulance is a time and a sentence; of the pastimes only sparring exists.
18. **Wrongly said not to stand:** the old build draws Quay Street from map.json (351); also 4.1.3, 4.1.5, RT2-11 light, CS-35 light, D35, FIT-G4, AX-11.
19. **The map was proved by numbers, not by names,** and the plots came to 186 of 187. `map.csv` names every road, plot, place and room with its row and step; `hands.csv` does it for his 73 acts.
20. **Steps too big for one showing were cut:** ten regulars into five and seven (2.5, 2.20), thirteen neighbours out of 2.15 (2.21), sixteen minor people out of 5.3 (5.22). His yes to the first of a kind comes before the rest are made (RULINGS).
21. **Paid in a place that comes later:** talk cards (316, INV-30) stood in 2.18, live talk in 2.11: X2.11c.
22. **Smaller new rows:** final look of what is read close (X2.12b, RULINGS 24 Nov), bright spell and three finish pictures (X2.14c), a moving car stopped and a hidden ride (X3.2b), fire engine, crew, burnt house (X3.11b), clashing names and numbers (X4.1d), one honest shift (X4.5b).
23. **Half of streets and houses needs no PC** (87, 164, 351, 376, 387): shapes come from map.json by code; a helper has done it since 08:29.
24. **The early look at Unreal** goes back to the head of piece 6, against the first author's wish: his word of 24 December. LIST.md says only what waiting costs.
25. **28 needs that nobody had written down** stand in `needs_parts`, for example the body on the quay (X5.12a) needs death answered (2.16).
26. **`steps.csv`** says for each step what it asks of him, how long, and whether work waits for it (8 places). **`LIST.md` and the calendar are written by programs,** so no number in them grows old.

# How check.py was tried

The first one passed with a room, a plot or an act missing (it looked at none of them), with a counted row that said "nothing" or "done", and with "2.16" read as a part when a step was meant. The new one got 63 faults planted one at a time, with calendar and list made again after each, as a careless hand would. At first it missed five: 28 rooms at 5 h, hours below nothing, a part quietly left out with a made-up reason, all needs of the steps rubbed out, a guess called measured. Two more holes were found by reading it: the police station's rooms gone from the map, our own rows deleted. All are mended; it now sees 63 of 63, and passes the real files.

- **Rows:** gone, twice, wrong number, wrong piece, out without reason. **Halves:** later half gone, hours that do not add up, PC mark that does not fit.
- **Map and hands:** room or road gone, twice, wrong step, unpaid; plot renamed; bollards miscounted; an act gone or in a step without its part.
- **Story:** card dropped, twice, struck one staged; job gone, unpaid, old one called living; five mornings back.
- **Payment:** a counted row pointing at itself, in a circle, at a part left out, at a later step, at nothing.
- **Order:** step before its need, two on one place, light form after the whole, killing before death is answered, Unreal early.
- **Papers:** a number or date altered, a month or the weeks for Unreal wrong on his page, long dash, part number, too many words.

It cannot see: whether a size is right, whether a finish line is worth playing, whether a new row says what the chapter means, or a need nobody wrote down.

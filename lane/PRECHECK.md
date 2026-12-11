# J08 pre-check: C6, C7 and B1 to B9

The list for the advisor. Nothing here changes a plan, a part or data. Each row's full quote, place, cost and fix is in lane/PRECHECK.csv.

## The ten most likely to cost a session

1. **B6 cannot run its own drills (sure).** Both drills name 6.11.5 as their part, but 6.11.5 is built at B7.
2. **B9 builds 9.9, a measuring sheet, but finishes the labs page (sure).** 9.9 is machinery with no page; the page and notes are 6.11.1's, built at B1.
3. **The reload verb is stage 3 while B8 needs it in the stage 1 range (sure).** data/verbs.json says stage 3 and, in the same row, "the range lab from stage 1".
4. **B5 has two win figures for the same fight (sure).** FIT-P18 says one in four (about 27 to 29% of all runs); B5 says about 40% won, which is 39.6% of decided fights.
5. **B8 is told a case is missing that the simulator holds (sure).** 6.11.6 says no revolver row at 15 m; results.json has four.
6. **The three shot bands are owed data with no home (sure).** sounds.json has only the old sound.reach.shot alias, not the near, middle and far keys.
7. **No harness control for 30, 60 and 144 frames a second (sure).** The door has launch, press and tick, but no frame pacing, so B2's and B3's replays cannot be run at three rates.
8. **C6 cannot open its own proof (likely).** The bright spell's look is 4.8 at C6, but its opening and length are 2.1.4 at C28, and the door has no weather or time start.
9. **B1's footstep test has no named sound (likely).** The step files exist, but sounds.json has no footstep row or reach key for mix() to tag.
10. **B8b asks for ten times the shots its own part tests (sure).** B8b says 2,000 car-door shots; CS-37's test says 200 a class.

## Per step

**C6 Wet streets and rain: small fixes.** The wet rows, the rain and the lamp numbers are well sourced. Two inputs are missing: a list of which materials count as lit outdoor for the audit, and the dry albedos that turn "0.07 to 0.08" into a checkable figure. The step's proof also needs a bright spell whose draw is written in 2.1.4 (C28), and the door has no weather start to open one at C6.

**C7 Night and air: small fixes.** The lamp data gives 10.3 to 1 and tune holds the 0.05 floor, so the numbers exist. The gap is "readable" for the yard and dock, which has no measure, and the TP-06.3 note asks for the crowd at a step that runs before the crowd is built. The near-black share and 10 to 1 may also need a picture read the harness does not yet provide.

**B1 The Labs menu and the walking lab: small fixes.** 6.11.1 and 6.11.2 are full and the pad path exists. The footstep data rows are missing, the note test has no record shape or route, and the labs page is claimed by both B1 and B9.

**B2 The cab: small fixes.** 1.2.1 and 1.2.2 carry clear bands, and the driving study's car exists in src/qr. The frame-rate replay has no harness control. The cab also has no browser method or data row, because 4.6.1 is outside and Unreal-only.

**B3 The driving yard: small fixes.** The grip rule matches light-weather and the drills are named. The same frame-rate gap applies, and one car_gear_dip sound cannot show four or five separate gear changes to mix().

**B4 The fight core: small fixes.** The timings and the chance rule are written, and the fight sounds exist. The takedown clause has no runnable test until B5's drill, and a block or a slip has no named sound in 5.5.6 or sounds.json.

**B5 The fight ring: needs a design decision.** results.json is present and complete, but the blueprint's own standard (one in four) and B5's finish (about 40% won) use different bases and differ by 11 to 15 points. The six-drill list also disagrees with 6.11.4: the fists, guard, slip and counter drill has no build id, and TEMPERS is a style, not a drill. The advisor should pick the basis and the roster before B5's oracle is written.

**B6 Sight and sound: small fixes.** The shares match results.json within rounding, so the measure is sound. The blocking fault is the 6.11.5 build at B7; moving that chapter to B6 fixes both drills.

**B7 The stealth yard: small fixes.** 6.11.5, CS-12 and the follow row's 20 to 40 s are all present. Once 6.11.5 moves to B6, B7 keeps only the glance and foot-tail drills and its 6.11.5 lines, so its brief must say which of the chapter's four drills remain its own. 1.2.6 (the car tail) is also built here with no drill or finish line that names a car.

**B8 The player's gun: small fixes.** The gun table, the reload time and the band distances exist in tune.json. Four fixes are needed: the reload verb's stage, the missing sound band keys, the false "no 15 m row" line, and a single stated case list (3 cases versus 24).

**B8b Armed men and cover: small fixes.** The eleven classes and the car zones are in cover.json and the gunfight rules are complete. Two fixes: the 2,000-shot car-door count against CS-37's 200, and the prop list that "every listed prop" points at with its cover class field.

**B8c Crews, flanks and the hunt: ready.** The three drills, CS-38 to CS-41, cover.json and the six-round revolver row are all in place. No problem found beyond those already listed for B8, which this step reads.

**B9 The labs page: needs a design decision.** Its only built part, 9.9, is a measuring sheet marked machinery with no coverage row, and it contains no labs page. The page, the notes box and the publication line are 6.11.1's, built at B1. As written, B9 has nothing to build and its cross-lab grime and wet checks are fixes in B1 to B8, too large for 0.9. The advisor should either point B9 at the labs page's own part and give it a coverage row, or make B9 the measurement sheet and move the page finish to B1.

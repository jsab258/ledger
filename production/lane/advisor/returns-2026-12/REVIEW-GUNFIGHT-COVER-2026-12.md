# REVIEW-GUNFIGHT-COVER-2026-12.md

Review of GUNFIGHT-RULES-2026-12.md, EDITS-GUNFIGHT.md and COVER-PENETRATION-2026-12.md, done 3 Dec 2026 by a reviewer who did not write them. Every source named below was opened on 3 Dec 2026 unless marked not opened.

## Verdict

PASS WITH FIXES. 6 must-fixes.

The work is careful and mostly right. Nearly every number checked against its source holds, the arithmetic holds, and the armed men's rules are general, read from temper and the senses, and written for everyone. The must-fixes are these. The cover research gives the sawn-off two loads, which breaks the one-round ruling. A shotgun near miss is counted per pellet, so one birdshot blast would rout anyone. EDITS-GUNFIGHT.md would still write the superseded soft-cover numbers into the blueprint. One Hansard figure is from the wrong table. A few sources are reported as saying things they do not say. One table row puts a bar counter in the town, which breaks the no-alcohol ruling.

## How to apply

Apply the blocks in the order written. Within each file, a later anchor is a line that the earlier edits leave untouched. An ANCHOR is everything after "ANCHOR: ", leading spaces included (one anchor in MF3 begins with four spaces). Every block was checked by script on 3 Dec 2026 against the three attached files: each anchor was found exactly once when its turn came. The amended EDITS-GUNFIGHT.md still holds 27 well-formed blocks. Its tune.json blocks, applied to a stand-in tune.json that holds their anchors, give JSON that parses with no key appearing twice. No block has an em dash. COMBAT-SYSTEM.md, the blueprint chapters and the real tune.json were not attached, so the EDITS blocks were not run against them: run the amended EDITS file through its own script before it is applied.

## Must-fixes

### MF1. The sawn-off has two loads; the rulings allow one round

Reason: his rulings give each gun one kind of round, with no ammunition types (24 Nov). COVER-PENETRATION's table gives the sawn-off an SG column and a birdshot column. Its tests include a nine-ball SG test, and its data rows add cover.sg_near_m and gun.sg.balls. The fix keeps birdshot as the one round. It matches the shotgun wounds already in CS-23 (one mass under 5 m, scattered pellets, mostly minor, beyond 15 m) and the combat simulator's sawn-off (kills 50%, 18% and 1% at 3, 10 and 20 m). SG would still be deadly at 20 m. The SG column stays as research for the owner (point P1). The two freed tune rows carry the birdshot board limits, which the file's cover.json field list had squeezed into one field for two values.

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: How to read the loads: Revolver is one roll per shot. SG is one roll per ball (nine). Birdshot is one lookup for the whole charge by the distance from the muzzle to the cover: massed (within 3 m), near (3 to 5 m), far (beyond 5 m). "Full", "-1", "-2" are harm left (CS-31's levels); "stop" means nothing gets through.
TEXT:
How to read the loads: each gun has one round (his rulings: one kind of round each; no ammunition types, 24 Nov): the revolver fires the .38 lead round-nose of 4.1 and the sawn-off fires birdshot (a game cartridge, No. 6 to No. 7.5), which matches the shotgun wounds already in CS-23 and the combat simulator. Revolver is one roll per shot. Birdshot is one lookup for the whole charge by the distance from the muzzle to the cover: massed (within 3 m), near (3 to 5 m), far (beyond 5 m). The SG column is research only, kept so the owner can see what a heavier load would do (4.1); it is not written to cover.json, tune.json or any test. "Full", "-1", "-2" are harm left (CS-31's levels); "stop" means nothing gets through.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: - A man crouched behind a car's front door, shot from 8 m at 60 degrees to the door: the revolver gets through 3 times in 4 with full harm, aim bent up to 3 degrees; each SG ball gets through half the time at one lower; birdshot is stopped. He moves two steps forward behind the front wheel and engine: nothing gets through.
TEXT:
- A man crouched behind a car's front door, shot from 8 m at 60 degrees to the door: the revolver gets through 3 times in 4 with full harm, aim bent up to 3 degrees; the sawn-off's birdshot, at 8 m in its far band, is stopped. He moves two steps forward behind the front wheel and engine: nothing gets through.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: - Frank behind three full fish boxes in a row (90 cm): nothing. Behind one (30 cm): the revolver comes through one level weaker every time; SG balls half the time, two lower; birdshot never.
TEXT:
- Frank behind three full fish boxes in a row (90 cm): nothing. Behind one (30 cm): the revolver comes through one level weaker every time; birdshot never.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: The eleven rows are the table in section 5, one row each, with these fields: class, hard (true for masonry and heavy_metal), band_unit (cm, mm, walls, none), band_min, band_max, revolver_through, revolver_harm_drop, sg_through_near, sg_through_far, sg_near_m, sg_harm_drop, bird_massed, bird_near, bird_far (each a harm drop or "stop"), bird_board_max_cm (massed and near only), angle_rule (true or false), deflect_deg, deflect_down (true for windscreen), break (none, holes, shatters, falls, crazes), impact_sound, through_sound, basis (the source label as in section 5). Packed and partition carry their steps as rows of steps (depth or wall count, through, harm drop).
TEXT:
The eleven rows are the table in section 5, one row each, with these fields: class, hard (true for masonry and heavy_metal), band_unit (cm, mm, walls, none), band_min, band_max, revolver_through, revolver_harm_drop, bird_massed, bird_near, bird_far (each a harm drop or "stop"), angle_rule (true or false), deflect_deg, deflect_down (true for windscreen), break (none, holes, shatters, falls, crazes), impact_sound, through_sound, basis (the source label as in section 5). Packed and partition carry their steps as rows of steps (depth or wall count, through, harm drop). The SG column of section 5 is research only and is not written (one round per gun). The birdshot board limits are the tune rows cover.bird_massed_board_max_cm and cover.bird_near_board_max_cm.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: | cover.sg_near_m | 10 | m | first value; Kashuba (buckshot through a house wall at 25 m) as direction |
TEXT:
| cover.bird_massed_board_max_cm | 2.5 | cm | McHale 2015 (one hole through 22 mm plywood, and through two 12.7 mm sheets, at 3.0 m) |
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: | gun.sg.balls | 9 | count | unverified (Eley-Kynoch and Sellier and Bellot listings) |
TEXT:
| cover.bird_near_board_max_cm | 1.5 | cm | McHale 2015 (No. 7.5 through one 12.7 mm sheet and stopped by the second at 4.6 m) |
=== END

### MF2. A shotgun near miss is counted per pellet

Reason: CS-39 adds 0.25 of menace for each shotgun pellet passing within 1 m. A charge of birdshot holds a few hundred pellets, so one shot near a man would add far more menace than any will can carry, and every man near any shotgun blast would run or yield at once, whatever his nerve. The files never set a pellet count for this rule, so the rule cannot be run as written. The fix counts a charge as one near miss, measured from its nearest pellet, plus the existing 0.05 for the louder report. It is fixed in GUNFIGHT-RULES and in both places EDITS carries it.

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: How it works: a shot passing close frightens. A near miss adds to the menace a man faces (CS-36): 0.25 for a shot within 1 m of him or striking his cover, 0.1 within 3 m (first values; the 1979 review: suppression likely only with misses under about 1 m, half the time at 6 m for a machine gun, so a pistol's reach is set tighter). The fear lasts 3.6 s after the last near miss, plus 0.6 s for each further near miss within that time, at most 10 s (the CDEC model in Kubala and Warnick 1979, p. 1-4; the cap is a first value inside their 10 to 60 s). A shotgun's spread counts each pellet passing within 1 m; its louder report adds 0.05 (judgement). While the fear lasts his will may sit in keep-down: he does not show, and the man who pinned him has his gap to move. It wears off on its own: suppression is temporary.
TEXT:
How it works: a shot passing close frightens. A near miss adds to the menace a man faces (CS-36): 0.25 for a shot within 1 m of him or striking his cover, 0.1 within 3 m (first values; the 1979 review: suppression likely only with misses under about 1 m, half the time at 6 m for a machine gun, so a pistol's reach is set tighter). The fear lasts 3.6 s after the last near miss, plus 0.6 s for each further near miss within that time, at most 10 s (the CDEC model in Kubala and Warnick 1979, p. 1-4; the cap is a first value inside their 10 to 60 s). A shotgun's charge counts as one near miss, measured from the nearest pellet of its pattern, however many pellets pass; its louder report adds 0.05 (judgement). So each barrel fired is one near miss, never hundreds. While the fear lasts his will may sit in keep-down: he does not show, and the man who pinned him has his gap to move. It wears off on its own: suppression is temporary.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - How it works: A near miss adds to the menace a man faces (CS-36): 0.25 for a shot within 1 m of him or striking his cover, 0.1 within 3 m (first values). The fear lasts 3.6 s after the last near miss, plus 0.6 s for each further near miss inside that time, at most 10 s (a CDEC model's minimum and step; most models then used 10 to 60 s). A shotgun's pellets each count as a near miss within 1 m; its louder report adds 0.05 (judgement). While it lasts his will may sit in keep-down: he does not show, and the man who pinned him has his gap. It wears off by itself. The player has no fear term: a near miss on Frank instead adds half again to his sway for 1 s (first value), shown as a flinch, and the same flinch applies to everyone.
TEXT:
- How it works: A near miss adds to the menace a man faces (CS-36): 0.25 for a shot within 1 m of him or striking his cover, 0.1 within 3 m (first values). The fear lasts 3.6 s after the last near miss, plus 0.6 s for each further near miss inside that time, at most 10 s (a CDEC model's minimum and step; most models then used 10 to 60 s). A shotgun's charge counts as one near miss, measured from its nearest pellet, however many pellets pass; its louder report adds 0.05 (judgement). While it lasts his will may sit in keep-down: he does not show, and the man who pinned him has his gap. It wears off by itself. The player has no fear term: a near miss on Frank instead adds half again to his sway for 1 s (first value), shown as a flinch, and the same flinch applies to everyone.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - How it works: A near miss adds fear: 0.25 within 1 m or on his cover, 0.1 within 3 m, each shotgun pellet counted, its report 0.05 more. It lasts 3.6 s after the last near miss plus 0.6 s a further one, at most 10 s; while it lasts a man may keep down, and the man who pinned him has his gap. On Frank a near miss is a flinch instead: half again on his sway for 1 s, for everyone alike.
TEXT:
- How it works: A near miss adds fear: 0.25 within 1 m or on his cover, 0.1 within 3 m, a shotgun charge counted once, from its nearest pellet, its report 0.05 more. It lasts 3.6 s after the last near miss plus 0.6 s a further one, at most 10 s; while it lasts a man may keep down, and the man who pinned him has his gap. On Frank a near miss is a flinch instead: half again on his sway for 1 s, for everyone alike.
=== END

### MF3. EDITS-GUNFIGHT.md would still write the superseded CS-37 into the blueprint

Reason: COVER-PENETRATION replaces CS-37's soft-cover numbers (through 2 in 3, harm one lower, pellets through under 5 m and stopped beyond 15 m, the 68% range test). EDITS-GUNFIGHT.md still carries the old numbers into COMBAT-SYSTEM.md, BLUEPRINT-01 (1.3.10's standard and the CS-37 entry), BLUEPRINT-06's drill list and four tune.json rows. Applied as it stands, it would install numbers the research shows to be wrong. Fogleman's 68% mixes a .22, a 9 mm and a .44 Magnum, and the .44 was never stopped at 90 degrees.

The fix also settles two conflicts inside the new CS-37 text, so that the carried text is right:

- Section 6 lets a glance happen only on glass and steel, but section 5's angle rule and its own test ("at 5 degrees none through any class") glance on every class. The fixed text glances on every class.
- Section 6 lets any man fire through soft cover at where his target was. CS-36's hold band says a man at hold shows to shoot only when the target shows. The fixed text allows firing through soft cover at press only. This also keeps men at hold from killing Frank through stalls and doors where he cannot see them coming.

The fix also gives the in-between classes and the step classes a testable shape. The blind naming test draws only from plainly hard or plainly soft classes, and the per-class test names the depths for packed goods and walls. It drops the SG test (MF1).

For tune.json, the four soft-cover rows cannot be cut line by line, because most of their lines are not unique. So they are folded, unchanged, into one record row, gunfight.soft_cover_withdrawn, with status "withdrawn" and value null. Nothing reads that row. The new cover rows of COVER-PENETRATION 7.2 go in front of it. The new file data/cover.json cannot be made by an edit block, so it is listed as a hand-over, as sounds.json already is.

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: How it works: cover is anything between a man and the line of a shot. Each prop, wall and car zone in the data carries a material class and, where the class has a band, its thickness (data/cover.json, eleven rows; section 5 of COVER-PENETRATION-2026-12.md). Hard classes (masonry, heavy metal) stop every shot a man in the Hook carries. Every other class hides a man but lets shots through by the table: by gun and load, by thickness, and for glass and steel by the angle the line makes with the surface (under 10 degrees the shot glances off; 10 to 30 degrees it is weaker; above 30 the angle does not matter). A shot that gets through keeps the harm the table leaves it (full, one lower, two lower); things in line are rolled in turn, nearest first, and the drops add. Thin soft cover takes little from a revolver bullet but bends its line (glass, car bodywork). Where a shot lands after the bend, and whether it gets through, are the violent-end chances the chance rule allows, fixed to the save.
TEXT:
How it works: cover is anything between a man and the line of a shot. Each prop, wall and car zone in the data carries a material class and, where the class has a band, its thickness (data/cover.json, eleven rows; section 5 of COVER-PENETRATION-2026-12.md). Hard classes (masonry, heavy metal) stop every shot a man in the Hook carries. Every other class hides a man but lets shots through by the table: by gun, by thickness and by the angle the line makes with the surface (under 10 degrees the shot glances off any class; for glass and steel, 10 to 30 degrees it is weaker; above 30 the angle does not matter). A shot that gets through keeps the harm the table leaves it (full, one lower, two lower); things in line are rolled in turn, nearest first, and the drops add. Thin soft cover takes little from a revolver bullet but bends its line (glass, car bodywork). Where a shot lands after the bend, and whether it gets through, are the violent-end chances the chance rule allows, fixed to the save.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: Taking it: a man shot at or shown a gun moves to the nearest cover that hides him from every gun he holds to be on him, if it is within 6 m (first value), hard before soft at equal distance, and at a car to its engine end and wheels before its doors. Every man reads a thing's class as Frank does, by its look (data), never by a hidden flag. A man whose target is behind soft cover he can see is soft may fire through it at the place he last saw or heard him; behind hard cover he waits for him to show. Low cover (under 1.2 m: a car, a wall, a stall) is used crouched. A man in cover is hidden by the sight map like any figure. Showing to shoot from cover exposes only the zones that clear its edge (head and the shooting arm round a side; head and both arms over a top), so a shot at a man firing from cover hits the head or arm or the cover itself (CS-31's arm rule: an arm hit makes him drop the gun). No snap-to-cover key (CS-29). The fixed aiming shoulder (his ruling of 24 Nov) applies to everyone: leaning out from the right side of cover shows the head and right arm; from the left side a man shows more of his body. Frank shares every rule.
TEXT:
Taking it: a man shot at or shown a gun moves to the nearest cover that hides him from every gun he holds to be on him, if it is within 6 m (first value), hard before soft at equal distance, and at a car to its engine end and wheels before its doors. Every man reads a thing's class as Frank does, by its look (data), never by a hidden flag. A man at press (CS-36) whose target is behind cover he can see is soft may fire through it at the place he last saw or heard him; at hold or below, and behind hard cover, he waits for him to show (CS-36's hold: show to shoot only when the target shows). Low cover (under 1.2 m: a car, a wall, a stall) is used crouched. A man in cover is hidden by the sight map like any figure. Showing to shoot from cover exposes only the zones that clear its edge (head and the shooting arm round a side; head and both arms over a top), so a shot at a man firing from cover hits the head or arm or the cover itself (CS-31's arm rule: an arm hit makes him drop the gun). No snap-to-cover key (CS-29). The fixed aiming shoulder (his ruling of 24 Nov) applies to everyone: leaning out from the right side of cover shows the head and right arm; from the left side a man shows more of his body. Frank shares every rule.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: Standard: cover works as its material does, and readably: hard cover stops every shot of 1990's guns, soft cover hides a man and does not save him, and a player can tell which is which by looking and listening before he trusts it. Test: B (range lab, one each of the eleven classes and a car): 200 revolver shots at 90 degrees into each class pass within 5 points of the table; 0 of 200 through masonry, heavy metal or the car's engine end; through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10; nine-ball SG through a car door at 8 m within 5 points of half the balls over 100 shots; S: every prop in the props list carries a class (and a thickness where the class has a band); every shot's log line holds the class, angle, layers, through or stopped and harm left; no class number appears in code, only in cover.json; H: after the range lab's hard-and-soft drill, a player shown 12 props cold names each hard or soft right at least 10 times in 12 (first value).
TEXT:
Standard: cover works as its material does, and readably: hard cover stops every shot of 1990's guns, soft cover hides a man and does not save him, and a player can tell which is which by looking and listening before he trusts it. Test: B (range lab, one each of the eleven classes and a car): 200 revolver shots at 90 degrees into each class (packed at 20 cm and 45 cm deep, partition one wall and three) pass within 5 points of the table; 0 of 200 through masonry, heavy metal or the car's engine end; through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10; S: every prop in the props list carries a class (and a thickness where the class has a band); every shot's log line holds the class, angle, layers, through or stopped and harm left; no class number appears in code, only in cover.json; H: after the range lab's hard-and-soft drill, a player shown 12 props he has not seen, drawn only from the hard classes and the plainly soft ones (car body, sheet metal, glass, windscreen, board, partition), names each hard or soft right at least 10 times in 12 (first value).
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: insert-after
ANCHOR: ### CS-37 Cover, hard and soft, taken as a man takes it
TEXT:
Superseded on 3 Dec 2026: COVER-PENETRATION-2026-12.md section 6 (cover by material class) replaces this part, and EDITS-GUNFIGHT.md as amended by REVIEW-GUNFIGHT-COVER-2026-12.md carries that text, not this one. The text below is kept as the record of 2 Dec and is not carried into the blueprint.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: Checked 2 Dec 2026 by a script that applied every block in this order to a fresh copy of the zip: each anchor found exactly once when its turn came, tune.json still parses, no key appears twice, no em dash and no italics in any block.
TEXT:
Checked 2 Dec 2026 by a script that applied every block in this order to a fresh copy of the zip: each anchor found exactly once when its turn came, tune.json still parses, no key appears twice, no em dash and no italics in any block. Amended 3 Dec 2026 by REVIEW-GUNFIGHT-COVER-2026-12.md (CS-37 by material class from COVER-PENETRATION-2026-12.md, one shotgun round, a shotgun charge as one near miss, the 1981 robbery figure, source wording). The four soft-cover tune rows of 2 Dec are folded into one record row, gunfight.soft_cover_withdrawn, with status withdrawn, that nothing reads; the count of blocks is unchanged. The amended set must be run through the same script before it is applied.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: ## CS-37 Cover, hard and soft, taken as a man takes it (gunfight pass)
TEXT:
## CS-37 Cover, by what it is made of (gunfight pass; cover pass of 3 Dec 2026)
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - How it works: Cover is anything between a man and the line of a shot. Each prop and wall in the data carries a cover kind. Hard: brick, stone or concrete walls, a quay bollard, a crane leg, the front of a car over its engine and its wheels; it stops a revolver bullet and shotgun pellets. Soft: a car door or body panel, a wooden door, a market stall, a fence, a shop window, a dustbin; it hides a man but does not stop a shot: a revolver bullet goes through about 2 times in 3 (handgun rounds through police car doors at 15 ft: 41 of 60, Fogleman and others 2005), the harm one level lower on the far side (first value); shotgun pellets go through a car door or thin wood under 5 m and are stopped by it beyond 15 m (judgement, no source read). Taking it: a man shot at or shown a gun moves to the nearest cover that hides him from every gun he holds to be on him, if it is within 6 m (first value), hard before soft at equal distance; low cover (under 1.2 m) is used crouched. A man in cover is hidden by the sight map like any figure, and a shooter aims at where he last saw or heard him. Showing to shoot exposes only the zones that clear the edge: head and the shooting arm round a side, head and both arms over a top; so a shot at a man firing from cover hits his head, his arm (CS-31: he drops the gun) or the cover. The fixed aiming shoulder (his ruling of 24 Nov) binds everyone: leaning out from the right of cover shows the head and right arm, from the left more of the body. No snap-to-cover key (CS-29). Frank shares every line of this.
TEXT:
- How it works: Cover is anything between a man and the line of a shot. Each prop, wall and car zone in the data carries one of eleven material classes and, where the class has a band, its thickness (data/cover.json; COVER-PENETRATION-2026-12.md section 5). Hard classes stop every shot: masonry (brick, stone, concrete, breeze block, the quay edge, sacks of sand, earth or coal) and heavy metal (a car's engine end and wheels, a bollard, a crane leg, a container's corners and ends). Every other class hides a man but lets shots through by gun and thickness: a revolver bullet goes through a car door 3 times in 4 at full harm, through a board, a pane or a stud wall every time, through a container side 3 times in 10 two levels lower; the sawn-off's birdshot goes through thin cover as one mass within 3 m, through a thin board weakened from 3 to 5 m, and is stopped by board, car body and steel beyond 5 m. At any surface a line under 10 degrees glances off and nothing gets through; for glass and steel a line between 10 and 30 degrees halves the chance through and costs one more harm level; above 30 degrees the angle does not matter. Things in line are rolled in turn, nearest first, and the harm drops add; a shot past two levels lower stops. Glass and car bodywork bend the line a little (glass up to 2 degrees, a windscreen up to 5 degrees downward, bodywork up to 3). Whether a shot gets through and where a bent shot lands are the violent-end chances the chance rule allows, fixed to the save. Taking it: a man shot at or shown a gun moves to the nearest cover within 6 m (first value) that hides him from every gun he holds to be on him, hard before soft at equal distance, and at a car to its engine end and wheels before its doors. Every man reads a thing's class as Frank does, by its look (data). A man at press (CS-36) whose target is behind cover he can see is soft may fire through it at the place he last saw or heard him; at hold or below, and behind hard cover, he waits for him to show. Low cover (under 1.2 m) is used crouched. A man in cover is hidden by the sight map like any figure. Showing to shoot exposes only the zones that clear the edge: head and the shooting arm round a side, head and both arms over a top; so a shot at a man firing from cover hits his head, his arm (CS-31: he drops the gun) or the cover. The fixed aiming shoulder (his ruling of 24 Nov) binds everyone: leaning out from the right of cover shows the head and right arm, from the left more of the body. No snap-to-cover key (CS-29). What shows: hard cover chips, sparks or puffs dust and keeps no hole; soft cover is holed, throws splinters, glass or paint out of its far side, and its holes stay for the scene; each class has its own impact sound, a shot that gets through adds a punch-through sound on the far side, and a glance whines and streaks. No outline, icon or colour marks cover by default; an optional hard-cover outline sits with the aim aids (AX-05), off by default. Frank shares every line of this.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Standard: a man takes cover as a man does; soft cover is no safe place, both ways.
TEXT:
- Standard: cover works as its material does, and readably: hard cover stops every shot of the two guns, soft cover hides a man and does not save him, and a player can tell which is which by looking and listening before he trusts it.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Test: B (range lab): 200 steady revolver shots at a target behind a car door go through 68% within 5 points; 0 of 200 through a brick wall or a car's engine end; S: every prop in the props list carries a cover kind (hard, soft or none).
TEXT:
- Test: B (range lab, one of each of the eleven classes and a car): 200 revolver shots at 90 degrees into each class (packed at 20 cm and 45 cm deep, partition one wall and three) pass within 5 points of cover.json; 0 of 200 through masonry, heavy metal or the car's engine end; through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10; S: every prop in the props list carries a class (and a thickness where the class has a band); every shot's log line holds the class, angle, layers, through or stopped and harm left; no class number appears in code, only in cover.json; H: after the range lab's hard-and-soft drill, a player shown 12 props he has not seen, drawn only from the hard classes and the plainly soft ones (car body, sheet metal, glass, windscreen, board, partition), names each hard or soft right at least 10 times in 12 (first value).
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Source: Fogleman, Craigie and Stobbe, International Journal of Occupational Safety and Ergonomics 11(4), 2005, pp. 451 to 456 (read 2 Dec 2026, https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-b32303c9-f22c-4d5a-a905-3cd5de580d52/c/Fogleman.pdf; .22, 9 mm and .44 Magnum, not .38 Special, a modern car door: unverified for a 1990 British car); Officer.com on the engine and wheels as a car's cover (read 2 Dec 2026, a trade magazine, a direction only); CS-29; his ruling of 24 Nov (one shoulder). Changes CS-23's "anything solid ... blocks a shot", for him to overturn.
TEXT:
- Source: COVER-PENETRATION-2026-12.md (sources read 3 Dec 2026, links there): Fogleman, Craigie and Stobbe 2005 (41 of 60 handgun rounds through police car doors at 15 ft; calibre significant, angle not); Speer's Gold Dot barrier data (a .38 Special +P kept its depth behind two 20 gauge sheets, plywood, wallboard and laminated glass); Police magazine, "Lead vs. Steel" (engine, rims, window regulator, windscreen); McHale 2015 (birdshot through plywood at 3.0 and 4.6 m); Gun Tests 2015 and 2022; Kashuba and others (walls); Wyant 2018 and Diaczuk 2017 (glancing angles); Kunz 2012 (laminated side glass at 30 and 90 degrees). The .38 lead round-nose values are carried across by judgement; the container side (plate steel) row is judgement, unverified. CS-29; his ruling of 24 Nov (one shoulder). Changes CS-23's "anything solid ... blocks a shot", for him to overturn.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Status: designed; the soft-cover share sourced, the rest first values. Stage 1 lab, stage 3 town.
TEXT:
- Status: designed; the table partly sourced, partly judgement and first values, each marked in COVER-PENETRATION-2026-12.md. Stage 1 lab, stage 3 town. Hand-over: data/cover.json, a new file, written from COVER-PENETRATION-2026-12.md sections 5 and 7.1.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Standard: Guns rare and late (ruling 18 Nov end state A); AAA when used; a shot heard in three bands (CS-45; a revolver by day 60, 180 and 400 m); feel numbers to be measured. D3 answered yes (25 Nov): a gunshot can kill at any stage, by the body rule and CS-31's zones. Test: S: dial rules; hard cover stops a shot and soft cover is shot through about 2 in 3 (CS-37); feel numbers inside measured bands once researched
TEXT:
- Standard: Guns rare and late (ruling 18 Nov end state A); AAA when used; a shot heard in three bands (CS-45; a revolver by day 60, 180 and 400 m); feel numbers to be measured. D3 answered yes (25 Nov): a gunshot can kill at any stage, by the body rule and CS-31's zones. Test: S: dial rules; hard cover stops a shot and soft cover is shot through by its material class (CS-37, data/cover.json); feel numbers inside measured bands once researched
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: ### CS-37 Cover, hard and soft
TEXT:
### CS-37 Cover, by what it is made of
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - How it works: Every prop and wall carries a cover kind. Hard (brick, stone, concrete, a bollard, a car's engine end and wheels) stops a shot; soft (a car door or panel, a wooden door, a stall, a fence, a shop window, a dustbin) only hides: a revolver bullet goes through about 2 in 3, its harm a level lower; pellets go through under 5 m and are stopped beyond 15 m. A man shot at or shown a gun takes the nearest cover within 6 m that hides him from every gun he knows of, hard first; low cover crouched. Showing to shoot exposes only head and arm, so a shot at him hits those or the cover. One fixed shoulder for everyone: the right side of cover shows head and right arm, the left side more. No snap key. Frank shares every line.
TEXT:
- How it works: Every prop, wall and car zone carries one of eleven material classes and, where it matters, a thickness (data/cover.json). Masonry and heavy metal (brick, stone, concrete, a bollard, a car's engine end and wheels, a container's corners) stop every shot; every other class hides a man but lets shots through by gun and thickness: a revolver bullet through a car door 3 times in 4 at full harm, through a board, a pane or a stud wall every time, through a container side 3 times in 10 two levels lower; birdshot through thin cover only close. Under 10 degrees to any surface a shot glances off; glass and steel between 10 and 30 degrees halve the chance and cost a harm level. Layers add. A man shot at takes the nearest cover within 6 m that hides him from every gun he knows of, hard first, a car's engine end before its doors; low cover crouched; only at press does he fire through soft cover at where his target was. Showing to shoot exposes only head and arm. One fixed shoulder for everyone. Hits mark and sound by class, a shot through gives a punch-through sound on the far side, and nothing outlines cover by default. Frank shares every line.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Standard: soft cover is no safe place, both ways. Test: B: 200 shots through a car door pass 68% within 5 points, 0 through a wall or engine end; S: every prop carries a cover kind
TEXT:
- Standard: hard cover stops every shot; soft cover hides and does not save; a player can tell which by looking and listening. Test: B: 200 revolver shots into each class within 5 points of cover.json, 0 through masonry, heavy metal or an engine end, half the rate at 20 degrees, none at 5 degrees; S: every prop carries a class; H: 10 of 12 unseen props named hard or soft right after the drill
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Source: DECIDED by the gunfight pass 2 Dec 2026 (COMBAT-SYSTEM.md CS-37), for him to overturn; Fogleman and others 2005 (41 of 60 handgun rounds through police car doors at 15 ft; read 2 Dec 2026; not a .38 or a 1990 car, unverified for them); changes CS-23's "anything solid blocks a shot"
TEXT:
- Source: DECIDED by the gunfight pass 2 Dec 2026 and the cover pass 3 Dec 2026 (COMBAT-SYSTEM.md CS-37; COVER-PENETRATION-2026-12.md), for him to overturn; Fogleman and others 2005, Speer, Police magazine, McHale 2015, Gun Tests 2015 and 2022, Wyant 2018, Diaczuk 2017 (all read 3 Dec 2026); the .38 lead round-nose and container steel values judgement; changes CS-23's "anything solid blocks a shot"
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Status: decided. Coverage row: CS-37 (new). Law 2, with law 5. Rules: G13, G12, G19. Stage 1 lab, stage 3 town.
TEXT:
- Status: decided. Coverage row: CS-37 (new). Law 2, with law 5. Rules: G13, G12, G19. Stage 1 lab, stage 3 town. Hand-over: data/cover.json.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR:     - Hard and soft cover: a wall, a car's engine end, a car door and a stall, shot at from 8 m (CS-37).
TEXT:
    - Hard and soft cover: one of each of the eleven material classes and a car, shot at with the revolver from 8 m and with the sawn-off from 2 m and 6 m, Frank watching what comes out the back (CS-37; COVER-PENETRATION-2026-12.md section 8).
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR:    "key": "gunfight.soft_cover_pass.revolver",
TEXT:
   "key": "cover.glance_below_deg",
   "value": 10,
   "unit": "deg",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Wyant 2018 (5 to 9 degrees); Diaczuk 2017 (9 mm glanced at 10, through at 20)",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.shallow_below_deg",
   "value": 30,
   "unit": "deg",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Kunz 2012 (30 against 90 degrees); Fogleman 2005 (45 against 90 not significant)",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.shallow_through_times",
   "value": 0.5,
   "unit": "ratio",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.shallow_harm_extra",
   "value": 1,
   "unit": "level",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.max_harm_drop",
   "value": 2,
   "unit": "level",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working",
   "note": "A shot whose drops add past this stops in that layer."
  },
  {
   "key": "cover.first_pane_harm_drop",
   "value": 1,
   "unit": "level",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Police magazine (first shot shatters, second unhindered)",
   "basis": "game",
   "chosen": false,
   "status": "working",
   "note": "Judgement: no test of toughened glass read; Kunz 2012 (laminated side glass) as direction only."
  },
  {
   "key": "cover.deflect_glass_deg",
   "value": 2,
   "unit": "deg",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.deflect_windscreen_deg",
   "value": 5,
   "unit": "deg",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Police magazine (bends downward)",
   "basis": "game",
   "chosen": false,
   "status": "working",
   "note": "Downward. JFI 2013 abstract (plus or minus 5 degrees) unverified."
  },
  {
   "key": "cover.deflect_car_body_deg",
   "value": 3,
   "unit": "deg",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.board_max_cm",
   "value": 5,
   "unit": "cm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.heavy_timber_max_cm",
   "value": 15,
   "unit": "cm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Gun Tests 2015 (lead round-nose through 6 in of pine)",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.sheet_max_mm",
   "value": 1.2,
   "unit": "mm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Fogleman 2005 (car door skins 20 gauge)",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.plate_max_mm",
   "value": 4,
   "unit": "mm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working",
   "note": "Heavy metal from 5 mm."
  },
  {
   "key": "cover.packed_step_cm",
   "value": 30,
   "unit": "cm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.partition_full_walls",
   "value": 2,
   "unit": "count",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Gun Tests 2015 (about six walls for a lead round-nose)",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.birdshot_massed_m",
   "value": 3,
   "unit": "m",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; McHale 2015 (one hole through 22 mm plywood at 3.0 m)",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.birdshot_board_stop_m",
   "value": 5,
   "unit": "m",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; McHale 2015 (No. 7.5 and No. 8 stopped by 22 mm at 4.6 m)",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.birdshot_glass_stop_m",
   "value": 10,
   "unit": "m",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.bird_massed_board_max_cm",
   "value": 2.5,
   "unit": "cm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; McHale 2015",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.bird_near_board_max_cm",
   "value": 1.5,
   "unit": "cm",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; McHale 2015",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "cover.ricochet_followed",
   "value": false,
   "unit": "flag",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2 (shortfall 9)",
   "basis": "game",
   "chosen": false
  },
  {
   "key": "cover.hard_outline_default",
   "value": false,
   "unit": "flag",
   "group": "cover",
   "src": "COVER-PENETRATION-2026-12.md 7.2; AX-05",
   "basis": "game",
   "chosen": false
  },
  {
   "key": "gun.sawn_off.one_hole_m",
   "value": 1,
   "unit": "m",
   "group": "gun",
   "src": "COVER-PENETRATION-2026-12.md 7.2; Forensic Science International 2021 abstract",
   "basis": "real",
   "chosen": false,
   "status": "working"
  },
  {
   "key": "gun.sawn_off.spread_cm_per_m",
   "value": 4,
   "unit": "cm per m",
   "group": "gun",
   "src": "COVER-PENETRATION-2026-12.md 7.2",
   "basis": "game",
   "chosen": false,
   "status": "working",
   "note": "First value; replace when sawn-off pattern sizes are read (COVER-PENETRATION-2026-12.md shortfall 5)."
  },
  {
   "key": "gunfight.soft_cover_withdrawn",
   "value": null,
   "unit": "none",
   "group": "gunfight",
   "src": "REVIEW-GUNFIGHT-COVER-2026-12.md (3 Dec 2026); COVER-PENETRATION-2026-12.md",
   "basis": "none",
   "chosen": false,
   "status": "withdrawn",
   "note": "The four soft-cover rows of 2 Dec, withdrawn before use and kept below only as the record; nothing reads them. CS-37 reads data/cover.json and the cover rows.",
   "rows": [
  {
   "key": "gunfight.soft_cover_pass.revolver",
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR:    "key": "gunfight.dash_rise_s",
TEXT:
   "record_end": true
  }
   ]
  },
  {
   "key": "gunfight.dash_rise_s",
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR:   "Gunfight pass 2 Dec 2026 (GUNFIGHT-RULES-2026-12.md): the gun.sound, gun.heard, gunfight, gun.sway, gun.near_ring and police.armed rows added as first values (status working) for the range lab and stage 3; gun.kills_only_at_war, gun.shot_reach_day_m and gun.shot_reach_cap_m superseded. Hand-overs: sounds.json to read the band keys; verbs.json to add reload and the four gun orders. Firearm feel rows stay owed from footage.",
TEXT:
  "Gunfight pass 2 Dec 2026 (GUNFIGHT-RULES-2026-12.md): the gun.sound, gun.heard, gunfight, gun.sway, gun.near_ring and police.armed rows added as first values (status working) for the range lab and stage 3; gun.kills_only_at_war, gun.shot_reach_day_m and gun.shot_reach_cap_m superseded. Cover pass 3 Dec 2026 (COVER-PENETRATION-2026-12.md 7.2): the cover rows, gun.sawn_off.one_hole_m and gun.sawn_off.spread_cm_per_m added; the four soft-cover rows of 2 Dec withdrawn before use (kept as the record in gunfight.soft_cover_withdrawn). Hand-overs: data/cover.json, a new file, from COVER-PENETRATION-2026-12.md sections 5 and 7.1; sounds.json to read the band keys; verbs.json to add reload and the four gun orders. Firearm feel rows stay owed from footage.",
=== END

### MF4. The 1981 armed-robbery figure is from the wrong table

Reason: GUNFIGHT-RULES and CS-42 give "54 of 1,317 in 1981" for England and Wales. In the Hansard answer of 24 Jan 1983, that is the Metropolitan Police District row. The England and Wales row for 1981 is 103 of 1,893. The conclusion stands: 227 of 4,125 over the three years is 5.5%, about 1 in 20.

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: - Hansard, HC Deb 24 January 1983 vol 35 c264W, https://api.parliament.uk/historic-hansard/written_answers/1983/jan/24/armed-robberies-statistics (table as returned by the search) : robberies with firearms where the weapon was fired: 47 of 1,083 in 1979, 77 of 1,149 in 1980, 54 of 1,317 in 1981. About one in twenty: in a British armed robbery of the time the gun was nearly always shown, seldom fired.
TEXT:
- Hansard, HC Deb 24 January 1983 vol 35 c264W, https://api.parliament.uk/historic-hansard/written_answers/1983/jan/24/armed-robberies-statistics (England and Wales table, checked at source 3 Dec 2026) : robberies with firearms where the weapon was fired: 47 of 1,083 in 1979, 77 of 1,149 in 1980, 103 of 1,893 in 1981 (54 of 1,317 is the same year's Metropolitan Police District row); 227 of 4,125 over the three years, 5.5%. About one in twenty: in a British armed robbery of the time the gun was nearly always shown, seldom fired.
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: - Most hold-ups end with no shot: in England and Wales the gun was fired in about 1 in 20 robberies with firearms (47 of 1,083 in 1979, 77 of 1,149 in 1980, 54 of 1,317 in 1981; Hansard 24 Jan 1983). The rules reach that by temper: a shown gun mostly folds people.
TEXT:
- Most hold-ups end with no shot: in England and Wales the gun was fired in about 1 in 20 robberies with firearms (47 of 1,083 in 1979, 77 of 1,149 in 1980, 103 of 1,893 in 1981; Hansard 24 Jan 1983). The rules reach that by temper: a shown gun mostly folds people.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - How it works: A man with no gun raised and a gun pointed at him from within 8 m (first value) yields (hands up, a weapon dropped) unless his will stays at hold or above; at nerve 0.8 or more he may call the bluff by temper (CS-10). A hold-up stays CS-10's threat at menace 1.0 (simulator: at the start a revolver shown folds 68% of lone men, 12% of two together). An armed man who gives up drops his gun where he stands (a thing on the ground, CS-08) and puts his hands up. A man who yielded may go for the gun again when the gun on him turns away or its holder is busy, at grudge 0.6 or more and nerve 0.5 or more (first values), a deed the watchers see. A man under 0.15 runs by the way no gun covers; a man shot in the leg cannot (CS-31) and yields or crawls. Frank's yield is answered by the other side's temper and purpose (CS-14); Frank cannot die (CS-15). Most hold-ups end with no shot: in England and Wales the gun was fired in about 1 robbery with firearms in 20 (47 of 1,083 in 1979, 77 of 1,149 in 1980, 54 of 1,317 in 1981), and the rules reach that by temper, not by a cap.
TEXT:
- How it works: A man with no gun raised and a gun pointed at him from within 8 m (first value) yields (hands up, a weapon dropped) unless his will stays at hold or above; at nerve 0.8 or more he may call the bluff by temper (CS-10). A hold-up stays CS-10's threat at menace 1.0 (simulator: at the start a revolver shown folds 68% of lone men, 12% of two together). An armed man who gives up drops his gun where he stands (a thing on the ground, CS-08) and puts his hands up. A man who yielded may go for the gun again when the gun on him turns away or its holder is busy, at grudge 0.6 or more and nerve 0.5 or more (first values), a deed the watchers see. A man under 0.15 runs by the way no gun covers; a man shot in the leg cannot (CS-31) and yields or crawls. Frank's yield is answered by the other side's temper and purpose (CS-14); Frank cannot die (CS-15). Most hold-ups end with no shot: in England and Wales the gun was fired in about 1 robbery with firearms in 20 (47 of 1,083 in 1979, 77 of 1,149 in 1980, 103 of 1,893 in 1981), and the rules reach that by temper, not by a cap.
=== END

### MF5. Four claims the sources do not make

Reason: each of these goes into the blueprint or data as a sourced fact.

- Kubala and Warnick rate the .45 pistol second least dangerous (index 27), after the XM645 flechette (23), not least.
- Carr and Doleac give 12.4% for Washington DC only, with no share for Oakland.
- Fogleman found calibre significant (odds against the .22: 9 mm 6.3, .44 Magnum 42.5). GUNFIGHT-RULES says "whatever the angle or calibre".
- Kunz 2012 tested laminated side glass, but COVER-PENETRATION uses it as the basis for toughened side windows and for cover.first_pane_harm_drop.

The fixes correct the wording. Where no source remains for a number, it is marked as judgement.

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: 3. Pinning by fear rests on 1970s US Army research about rifle and machine-gun rounds passing soldiers in the field (Kubala and Warnick 1979, a review). It is not about pistols in a street. In that data the pistol was the least frightening weapon tested.
TEXT:
3. Pinning by fear rests on 1970s US Army research about rifle and machine-gun rounds passing soldiers in the field (Kubala and Warnick 1979, a review). It is not about pistols in a street. In that data the .45 pistol was the second least frightening weapon tested, after a flechette round.
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: - Carr and Doleac, "The geography, incidence, and underreporting of gun violence: new evidence using ShotSpotter data", Brookings, April 2016, https://www.brookings.edu/wp-content/uploads/2016/07/Carr_Doleac_gunfire_underreporting.pdf (abstract as returned) : in Washington DC and Oakland only 12% of gunfire incidents brought a 911 call to report gunshots. Present-day American cities, used only as a direction: most heard shots are never reported.
TEXT:
- Carr and Doleac, "The geography, incidence, and underreporting of gun violence: new evidence using ShotSpotter data", Brookings, April 2016, https://www.brookings.edu/wp-content/uploads/2016/07/Carr_Doleac_gunfire_underreporting.pdf (abstract as returned) : in Washington DC only 12.4% of gunfire incidents brought a 911 call to report shots (9.3% to 18.0% by police district); the paper gives no such share for Oakland (checked at source 3 Dec 2026). A present-day American city, used only as a direction: most heard shots are never reported.
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: - Kubala and Warnick, "A further look at the prediction of weapons effectiveness in suppressive fire", US Army Research Institute TR-79-A19, May 1979, https://apps.dtic.mil/sti/pdfs/ADA071116.pdf (read to about 100,000 of 112,678 characters) : suppression is temporary (p. 1-2); one model sets a minimum of about 3.6 s, lengthened about 0.6 s for each further close round (p. 1-4); most models use 10 to 60 s, called best guesses (p. 1-4); for the M60 a miss at 6 m gave a 0.5 chance of suppression and under 1 m was needed for 0.9 (p. 2-9); the loudness of passing rounds was the main thing that made them feel dangerous (p. 2-3); the .45 pistol rated lowest on perceived danger of the weapons tested (p. 2-4).
TEXT:
- Kubala and Warnick, "A further look at the prediction of weapons effectiveness in suppressive fire", US Army Research Institute TR-79-A19, May 1979, https://apps.dtic.mil/sti/pdfs/ADA071116.pdf (read to about 100,000 of 112,678 characters) : suppression is temporary (p. 1-2); one model sets a minimum of about 3.6 s, lengthened about 0.6 s for each further close round (p. 1-4); most models use 10 to 60 s, called best guesses (p. 1-4); for the M60 a miss at 6 m gave a 0.5 chance of suppression and under 1 m was needed for 0.9 (p. 2-9); the loudness of passing rounds was the main thing that made them feel dangerous (p. 2-3); the .45 pistol rated second lowest on perceived danger (index 27, above only the XM645 flechette at 23; p. 2-4, Table 2-3).
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: - Fogleman, Craigie and Stobbe, "An investigation of the effectiveness of police cruiser doors as protection from handgun attack", International Journal of Occupational Safety and Ergonomics 11(4), 2005, pp. 451 to 456, https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-b32303c9-f22c-4d5a-a905-3cd5de580d52/c/Fogleman.pdf : 41 of 60 rounds (68%) from .22, 9 mm and .44 Magnum went through the doors at 15 ft at 45 and 90 degrees, whatever the angle or calibre.
TEXT:
- Fogleman, Craigie and Stobbe, "An investigation of the effectiveness of police cruiser doors as protection from handgun attack", International Journal of Occupational Safety and Ergonomics 11(4), 2005, pp. 451 to 456, https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-b32303c9-f22c-4d5a-a905-3cd5de580d52/c/Fogleman.pdf : 41 of 60 rounds (68%) from .22, 9 mm and .44 Magnum went through the doors at 15 ft at 45 and 90 degrees; calibre mattered (odds against the .22: 9 mm 6.3, .44 Magnum 42.5, both significant) and the angle did not (90 against 45 degrees, odds 3.1, not significant).
=== END

=== EDIT
FILE: GUNFIGHT-RULES-2026-12.md
ACTION: replace
ANCHOR: The reach of the rule in play: Carr and Doleac found only 12% of gunfire incidents in two American cities brought a call to report shots. The Hook in 1990 has few guns, so a gunshot is shocking, and the report term decides it person by person; the test below checks the shape, not a target rate.
TEXT:
The reach of the rule in play: Carr and Doleac found only 12% of gunfire incidents in Washington DC brought a call to report shots. The Hook in 1990 has few guns, so a gunshot is shocking, and the report term decides it person by person; the test below checks the shape, not a target rate.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Source: Kubala and Warnick, US Army Research Institute TR-79-A19, May 1979, pp. 1-2 to 1-4 and 2-3 to 2-9 (read 2 Dec 2026 to about 100,000 of 112,678 characters, https://apps.dtic.mil/sti/pdfs/ADA071116.pdf): suppression temporary; about 3.6 s plus 0.6 s a further close round; misses under 1 m needed for 0.9 suppression by an M60, 0.5 at 6 m; loudness the main driver; the .45 pistol rated least dangerous. Rifles and machine guns in the field, not pistols in a street: the distances are set tighter here by judgement.
TEXT:
- Source: Kubala and Warnick, US Army Research Institute TR-79-A19, May 1979, pp. 1-2 to 1-4 and 2-3 to 2-9 (read 2 Dec 2026 to about 100,000 of 112,678 characters, https://apps.dtic.mil/sti/pdfs/ADA071116.pdf): suppression temporary; about 3.6 s plus 0.6 s a further close round; misses under 1 m needed for 0.9 suppression by an M60, 0.5 at 6 m; loudness the main driver; the .45 pistol rated second least dangerous, after a flechette. Rifles and machine guns in the field, not pistols in a street: the distances are set tighter here by judgement.
=== END

=== EDIT
FILE: EDITS-GUNFIGHT.md
ACTION: replace
ANCHOR: - Source: The Indy Channel, "Was that a gunshot or fireworks?", 4 May 2017 (read 2 Dec 2026, https://www.theindychannel.com/news/call-6-investigators/was-that-a-gunshot-or-fireworks); SoundThinking blog, "Is there more to ShotSpotter than meets the ear?", Brigid Menoni, undated, a vendor (read 2 Dec 2026, https://soundthinking.com/blog/is-there-more-to-shotspotter-than-meets-the-ear); McFadden, Frontiers in Psychology 12, 2021 (read 2 Dec 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC8637832); Meinke and others, International Journal of Audiology 53 suppl. 2, 2014 (peak levels at the ear: .38 Special from a revolver 164.7 dB, 12-bore 155.2 to 161.5 dB; read 2 Dec 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC4659434); Carr and Doleac, Brookings, April 2016 (12% of gunfire incidents brought a call to report shots, two American cities; read 2 Dec 2026, https://www.brookings.edu/wp-content/uploads/2016/07/Carr_Doleac_gunfire_underreporting.pdf); Hungerford report para 45 (gunfire not at first surprising where it was usual) and para 48 (calls up to 40 minutes after); Hansard, HC Deb 9 December 1994 vol 251 cc380-1W (the 1990 national noise study: 10% over 65 dB by day, under 1% at night; read 2 Dec 2026, https://api.parliament.uk/historic-hansard/written_answers/1994/dec/09/noise-policy). Unverified: the 20 dB town gap, the 1.4 sawn-off factor, the near and middle edges.
TEXT:
- Source: The Indy Channel, "Was that a gunshot or fireworks?", 4 May 2017 (read 2 Dec 2026, https://www.theindychannel.com/news/call-6-investigators/was-that-a-gunshot-or-fireworks); SoundThinking blog, "Is there more to ShotSpotter than meets the ear?", Brigid Menoni, undated, a vendor (read 2 Dec 2026, https://soundthinking.com/blog/is-there-more-to-shotspotter-than-meets-the-ear); McFadden, Frontiers in Psychology 12, 2021 (read 2 Dec 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC8637832); Meinke and others, International Journal of Audiology 53 suppl. 2, 2014 (peak levels at the ear: .38 Special from a revolver 164.7 dB, 12-bore 155.2 to 161.5 dB; read 2 Dec 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC4659434); Carr and Doleac, Brookings, April 2016 (12.4% of gunfire incidents brought a call to report shots, Washington DC only; read 2 Dec 2026, https://www.brookings.edu/wp-content/uploads/2016/07/Carr_Doleac_gunfire_underreporting.pdf); Hungerford report para 45 (gunfire not at first surprising where it was usual) and para 48 (calls up to 40 minutes after); Hansard, HC Deb 9 December 1994 vol 251 cc380-1W (the 1990 national noise study: 10% over 65 dB by day, under 1% at night; read 2 Dec 2026, https://api.parliament.uk/historic-hansard/written_answers/1994/dec/09/noise-policy). Unverified: the 20 dB town gap, the 1.4 sawn-off factor, the near and middle edges.
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: - Toughened side and rear windows. Almost always shatter on the first shot, and the second goes through unhindered (Police magazine); the first loses substantial energy, more at a shallow angle (Kunz 2012, 9 mm). Some 1990 cars may still have toughened windscreens, which behave the same way (unverified: data per car).
TEXT:
- Toughened side and rear windows. Almost always shatter on the first shot, and the second goes through unhindered (Police magazine). No test of toughened glass was read: Kunz 2012 found substantial energy loss through a laminated side window, more at 30 degrees than at 90 (9 mm), so the first-pane loss for toughened glass here is judgement. Some 1990 cars may still have toughened windscreens, which behave the same way (unverified: data per car).
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: | glass | car side and rear windows, toughened windscreens, shop and house windows, door panes | any | 1.0; first shot through a whole pane -1, then full | 1.0, -1 | -1 / -1 / -2 to 10 m, stop beyond | yes | Kunz 2012; Police magazine; judgement for plate glass |
TEXT:
| glass | car side and rear windows, toughened windscreens, shop and house windows, door panes | any | 1.0; first shot through a whole pane -1, then full | 1.0, -1 | -1 / -1 / -2 to 10 m, stop beyond | yes | Police magazine; judgement (Kunz 2012 tested laminated side glass, used as direction only) |
=== END

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: | cover.first_pane_harm_drop | 1 | level | Kunz 2012; Police magazine (first shot shatters, second unhindered) |
TEXT:
| cover.first_pane_harm_drop | 1 | level | judgement; Police magazine (first shot shatters, second unhindered); Kunz 2012 (laminated side glass) as direction |
=== END

### MF6. A bar counter breaks the no-alcohol ruling

Reason: the heavy_timber row lists a "solid bar counter". A bar means drink. A shop counter keeps the thing and loses the drink.

=== EDIT
FILE: COVER-PENETRATION-2026-12.md
ACTION: replace
ANCHOR: | heavy_timber | posts, beams, sleepers, stacked pallets, solid bar counter | 5 to 15 cm | 0.5, -2 | 0 | stop / stop / stop | no | Gun Tests 2015 (6 in of pine); first values |
TEXT:
| heavy_timber | posts, beams, sleepers, stacked pallets, solid shop counter | 5 to 15 cm | 0.5, -2 | 0 | stop / stop / stop | no | Gun Tests 2015 (6 in of pine); first values |
=== END

## Should-fixes

1. Sway: tune row gun.sway_steady_deg should say the 1.0 degree is one standard deviation per axis. The fitted leg case (41% against the simulator's 47%) is already 6 points off, so CS-46's own test ("within 5 points, else retune") fails on the first run, and CS-46 says "within 6 points" while its test says 5. Either fit the legs or run the leg case at 10 points until footage comes.
2. Walls and sound: BLUEPRINT-01 1.4.3 (EDITS, the line that replaces it) still says walls and shut doors cut a sound "to a quarter". CS-45 and FOUNDATION B.4 (as WI-P09 quotes it) give about 0.15. Use one value.
3. Shout reach: CS-40 says 35 m by day and 1.4.3 says 40 m. Quote the tune row noise.reach_day_m.shout in both.
4. Indoors example (GUNFIGHT-RULES 4.2): by the stated factors, a shot in a shut room is heard as a gunshot to 9 m outside, a bang that may be a shot to 27 m and a far bang to 60 m. The text gives only the last. "A closed window halves again" should say halves what.
5. The sawn-off factor of 1.4: the blog cited gives shotguns two and a half to five times a handgun's reach (up to 5 miles against 1 to 2), while Meinke has the revolver louder at the ear. The sources pull both ways; say so, and keep 1.4 as judgement.
6. gun.sound.far_day_m.revolver is marked basis "real", but it rests on the unverified 20 dB town gap. Mark it "game".
7. Glance edge: Diaczuk's 9 mm glanced at 10 degrees, and the rule glances only under 10. Write "10 degrees or under", or cite only Wyant's 5 to 9.
8. One home for each cover number: band edges and deflections appear both as cover.json fields and as tune rows, while the S test says class numbers live only in cover.json. Put per-class numbers in cover.json and keep only global rules (angles, the two-level stop, birdshot distances) in tune.json.
9. Timber over 15 cm is listed under heavy_metal, so a thick beam would clang and spark. Give heavy_timber a third band (over 15 cm, stops all) with its own wood sound.
10. Band edges: say whether "to 30 cm" includes 30 cm. The worked fish box is exactly 30 cm.
11. "Massed" means two things: CS-23's one mass of shot on a body under 5 m, and the cover table's massed charge within 3 m (one hole at 1 m). Name them apart.
12. Car body revolver 0.75 and windscreen 0.8 are labelled as from Fogleman, Police magazine and Speer. Fogleman's per-calibre counts are not in its text, and Speer's bonded bullet kept full depth through laminated glass, so both values are judgement. Label them so.
13. Section 3's Speer entry: the steel spacing (3 in) and the glass angles (45 and 15 degrees) are the FBI protocol's, not on the poster. Say so.
14. FM 3-06.11: the 7.62 mm goes through a pane at 45 degrees, but the 5.56 mm is stopped by it. The plate glass line in 4.2 should say both.
15. Kashuba's buckshot against 19 mm stucco: the text says the pellets stopped in the insulation, and the summary table says they reached the drywall. Note both.
16. Shortfall 2 says the container row "must be checked in the range lab". The range lab checks the game against the table, not steel against bullets. See P3.
17. Container side 1.6 to 2.0 mm: the seller's page gives 1.6 to 1.8 mm. The 2.0 mm is the unverified builder's specification; label it so.
18. CS-36 test: give the lone man's full temper and what faces him (for example one revolver pointed at him from 10 m, grudge 0.3, no friends). Otherwise his band, and so the result, is not fixed.
19. CS-42 test and the simulator line say "at the start of the game", but guns reach the town only at stage 3. Write "with start-of-game temper values, in the range lab's hold-up drill".
20. CS-44 test "the constable stops in cover at his near band's edge": a single seeded shot is over before he moves. Say what he holds (the call names a gun) and where he stops (the first cover with a line to the place).
21. "Hard before soft at equal distance" (CS-37) needs a margin to be testable (first value: hard chosen if it is no more than 1 m further).
22. Bullet holes as shafts of lamplight (section 8): build them as lit decals, not one real light per hole. The cost of real lights grows with every shot.
23. 2.13's Fired wording counts "a middle-band bang later told true". CS-45 also turns a far bang into a remembered shot when someone tells the hearer. Say whether a far hearing told true moves the dial (recommend: no).

## Points for the owner

- P1 (ruling): one round for the sawn-off. Birdshot, a game cartridge, matches CS-23's wounds and the simulator, and was the likeliest cartridge for a 1990 sawn-off. SG is far deadlier at range, and Police magazine calls buckshot a poor penetrator of sheet metal, which cuts against the SG car-door values anyway. Recommendation: birdshot, as MF1 sets it.
- P2 (scope): CS-36 to CS-44 is a full squad AI (cover, flanking, orders, counted shots, hunts, police containment) for guns that are rare and late. Recommendation: build CS-36, CS-37, CS-39, CS-42, CS-44, CS-45 and CS-46 in the range lab first. Hold flanking, crew orders and the hunt (CS-38, CS-40, CS-41) until the lab shows the core is fun, and cut them if it already is.
- P3 (money): the container-side (plate steel) row has no real figure. No game test can supply one. The paid route is the BS EN 1522 and 1523 standards or a test house, which costs money and would still not test 1.6 mm weathering steel. Recommendation: spend nothing. Accept the judgement, make one more free try for the NPSA "Protection Against Bullets" guide, and keep the row marked unverified.
- P4 (ruling): the optional hard-cover outline is a marker. Recommendation: allow it as an assist, off by default, like the optional aim dot.
- P5 (ruling): ricochets are not followed (a glancing shot stops at the surface). Recommendation: keep that choice. It is cheaper and fairer, and the glance still shows and sounds.
- P6 (ruling): CS-37 overturns CS-23's "anything solid blocks a shot". Recommendation: accept, with the learning set-up in COVER-PENETRATION section 8 (the first gunfight among both kinds of cover, a wall and a wooden gate).

## What was checked

### Sources

| Source | As used | What it says | Verdict |
|---|---|---|---|
| Indiana State Police test (The Indy Channel, 2017) | handgun heard 2 miles; sound carries furthest when ground is cool | .45 and AR-15 heard two miles off; cooler ground overnight carries furthest; 741 calls | supports |
| SoundThinking blog | handgun 1 to 2 miles | handgun 1 to 2 miles, shotgun and rifle up to 5 | supports; pulls against 1.4 (should-fix 5) |
| Carr and Doleac 2016 | 12%, two cities | 12.4%, Washington DC only | does not support "two cities" (MF5) |
| McFadden 2021 | 64 of 190; 25% reversals; 86% and 93%; first sound dominates | as used; reflections carry only their own origin | supports |
| Meinke 2014 | .38 164.7 dB; 12-bore 155.2 to 161.5 dB | as used (a 125 gr .38 from a .357 revolver) | supports |
| Hansard 9 Dec 1994 (noise) | 10% over 65 dB by day, under 1% at night | as used, 1,000 dwellings | supports |
| RAND 2008 | 18%, 30%, 37% and 23%, 11.1 and 4.7 shots | as used | supports |
| Kubala and Warnick 1979 | 3.6 s plus 0.6 s; 10 to 60 s; 6 m 0.5, under 1 m 0.9; loudness; .45 least dangerous | all as used except the .45, which is second least (index 27) after a flechette (23) | partly (MF5) |
| Fogleman 2005 | 41 of 60, 15 ft, 45 and 90 degrees; odds 6.3 and 42.5; angle odds 3.1 not significant; .44 never stopped at 90; debris | as used; calibre significant | supports, except "whatever the calibre" (MF5) |
| Hansard 14 Oct 1991 | 1990: 7,411 officers, 2,874 operations, 3 occasions | as used | supports |
| Hansard 2 Mar 1987 | three forces; locked boxes; drawn twice and twelve times | as used (1986 figures) | supports |
| Hansard 21 Mar 1994 | 31 forces with armed response vehicles | as used | supports |
| Hansard 10 Nov 2000 | 3,939 in 1990, air weapons included | as used | supports |
| Hansard 24 Jan 1983 | 47 of 1,083; 77 of 1,149; 54 of 1,317 | England and Wales 1981 is 103 of 1,893; 54 of 1,317 is the Metropolitan row | wrong table (MF4) |
| Hungerford report | 12.40, about 12.55, about 13.20, 34 miles, paras 45, 48, 63, 70 | as used | supports; 2.5 times is a rounding of about 2.7, fair as a first value |
| Speer Gold Dot poster | .38 +P 135 gr: 11, 12, 10, 12 (.357 in), 11 in, 131.0 gr | as used | supports; spacing and angles are the FBI protocol's (should-fix 13) |
| Bailey and Ilyas 2003 | 10.24 g, 271 J; 58 m/s for a 113 gr | as used; speed not given (230 m/s worked from it, correct) | supports |
| Kunz 2012 (abstract) | side window, 30 and 90 degrees, energy lost, aim impaired at 30 | as used, but the glass was laminated | used for toughened glass (MF5) |
| Diaczuk 2017 | glanced at 5 and 10, through at 20 | as used | supports (should-fix 7) |
| Wyant 2018 | 5 to 9 degrees | as used | supports |
| Forensic Science International 2021 (abstract) | one hole at 1 m or less; distance and choke over barrel length | as used | supports |
| Carcamo 2017 | range and pellet size, barrel negligible | as used (No. 5 shot); no pattern sizes | supports |
| Industeel | 2.3 mm Mars 500 for FB3 and NIJ II, 3.0 mm FB4 | as used | supports |
| FM 3-06.11 ch. 7 | 45 rounds, 3/8 in door one round, books 18 to 24 in, pine 13 in, sand 5 in, car both sides, pane at 45 | as used; the pane stops a 5.56 mm | supports; incomplete on glass (should-fix 14) |
| Police magazine, Lead vs. Steel | engine, rims, regulator, quarters, tailgates, windscreen, 00 buck at 7 yards, "moderately effective" | as used; also says buckshot was a substandard penetrator of sheet metal | supports; omission noted (P1) |
| Gun Tests 2015 | 707 ft/s, 6 in wallboard and pine; brick; No. 7 2 in; buckshot 12 in | as used | supports |
| Gun Tests 2022 | 799 ft/s, over 42 in; 699 ft/s, 36 in; no round-nose | as used | supports |
| McHale 2015 | 18 in cylinder; 22 mm plywood at 3.0 and 4.6 m; two 12.7 mm sheets; gelatin 4.75 and 4 in | as used | supports |
| USCCA | 10 of 10 through; 5.5 to 17.5 in against 12 to 15 in | as used | supports |
| Kashuba and others | 25 m, straight and 45 degrees; brick and block; buckshot 4 of 12 | as used; the source contradicts itself on where the 4 stopped | supports (should-fix 15) |
| Budget Shipping Containers | 1.6 to 2.0 mm | 1.6 to 1.8 mm | 2.0 mm unsupported here (should-fix 17) |
| EA, Battlefield V Q and A | penetration by weapon class; feedback after the fact | as used | supports |

Not opened (already marked unverified or direction only in the files): Officer.com, the JFI 2013 abstract, Waghmare 2004, the Sherman and Parrish table, the modders' pages, the SG retail listings.

### Arithmetic and units

All of the following hold:

- The 8 dB halving law: 22 dB gives 0.149 and 20 dB gives 0.177, so 1.6 to 3.2 km becomes 283 to 566 m.
- The band edges: 180 m is 9.2 dB and 60 m is 21.9 dB above the 400 m edge. 4 dB is a factor of 1.41, and the sawn-off edges (85, 250, 560 m) and the night table follow from it.
- The sway fit, at 1.0 degree per axis: torso at 8 m 79.8%, arm at 3 m 61.0%, one leg at 8 m 40.9%.
- The SG ball: 3.52 g, about 246 J. The .357 Magnum: 943 J, 3.48 times the .38's 271 J. The .38 itself works out at 230 m/s.
- The path through a sheet: 2.0, 2.9 and 5.8 times the thickness at 30, 20 and 10 degrees.
- 4 cm a metre gives about 0.4 m at 10 m. McHale's 10 ft is 3.05 m and 15 ft is 4.57 m.
- Three near misses in 2 s give 4.8 s of fear.
- The robbery rates: 4.3%, 6.7% and 5.4% (corrected 1981).
- Both worked cases in COVER-PENETRATION section 5 follow the table (MF1 rewrites them for one round).

Off: the indoors example (should-fix 4), the leg sway case against its own test (should-fix 1), and walls at "a quarter" against 0.15 (should-fix 2).

### Consistency, rulings and testability

What passes:

- The armed men's rules read only temper, sight and sound.
- Frank never dies.
- One fixed shoulder applies to everyone.
- There is no crosshair.
- Guns stay out of the town until stage 3, and the drills sit in the range lab.
- No children, no gambling and no real brand appear in anything the game shows. Real makes appear only in the research and in the measuring notes.
- The tune keys match the rules text.

What fails is listed above: one round (MF1), per-pellet near misses (MF2), the old CS-37 in EDITS with two clashes inside the new one (MF3), the bar counter (MF6), and the tests named in should-fixes 1, 18, 19, 20 and 21.

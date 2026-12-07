# REVIEW-13c: fresh review of BLUEPRINT-EDITS-13c.md

Verdict: FAIL, 8 must-fixes.

Reviewed 1 Dec 2026 by a fresh reviewer who did not see the work written. Read in full against the zip: the two Saltline notes, light-weather.json, COMBAT-SYSTEM.md, the verb book, BUILD-METHOD.md, DESIGN-QUEUE.md, canon.md, RULINGS.md, CATALOGUE.md and the three chapters as they were. All 12 edit blocks were applied by script to a copy of the zip: every anchor is a whole line found once, and all apply cleanly. The 8 must-fix blocks below were then applied the same way on top, and also apply cleanly.

## The five checks in brief

1. Values trace. Nearly every number checks out against its stated source: the wet rows, ladder, ripples, mirror, rain, occlusion, shadows, presets, dynamic resolution and air from the code note; wet_street_table, exposure_pin, colour_grade, lamp, rain levels, puddles and grip from light-weather.json; every fight, stealth, gun and threat figure from COMBAT-SYSTEM; every pad button from the verb book. The arithmetic holds (bloom 0.091 and 0.117, darkening 0.28 and 0.43, 2345 by 982, 1400 by 590). Estimates are always called estimates and every status says unmeasured. The failures are in use, not tracing: two LEDGER data values are put into the note's formulas on the wrong scale (M1), and two LEDGER data entries are departed from without saying so, against 5.12's own rule that LEDGER data wins (M2, M3).
2. Canon and rulings. Grey base, no moving sun, the sky a photograph, pools with darkness between, guns in the town only at stage 3, third person, the 86 degree camera and the content rule all hold. One break: a warm split tone added to the grade in bright spells, against colour_grade's "no film warmth added" (M3). Smaller points in should-fixes 4 and 5.
3. Format and tests. Every new part has how it works, standard and test, source, status and coverage row. Not runnable as written: the driving yard's standard names "the driving gate's rules", which no source defines (M4); the three bot comparisons use 200 runs against a 5-point tolerance, where chance alone gives a 5-point gap up to about one time in six (M5 to M7); and the fight ring compares against simulator figures that include fights stopped by bystanders and police, who are not in the ring (M5).
4. Lab coverage. Every drill row 14 lists is present, with Reset, the notes box, the Labs menu on the title screen, PlayStation prompts in Chrome and Edge, and publishing early in stage 1. One drill contradicts the rule it says it runs on (M8).
5. The ten open points are answered at the end. None needs his decision; one new point does (should-fix 15).

## Must-fixes

Apply these after BLUEPRINT-EDITS-13c.md: several anchors are lines that file adds. Paths keep the zip's top folder, as the edits file does.

### M1. 5.12.2: chromatic aberration and grain on the wrong scale

colour_grade's chromatic aberration (0.04) and grain (0.18, 0.24, 0.30) are numbers shared with Unreal's grade. Put into the note's formulas, whose own values are 0.0013 and 0.02, they give about thirty times the fringe and nine to fifteen times the grain, against the data file's own "subtle, never a filter look". Step 1 already maps bloom this way; these two need the same treatment.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: replace
ANCHOR:   7. Chromatic aberration: colour_grade's 0.04 (LEDGER data), radial with the radius squared as the note does it.
TEXT:
  7. Chromatic aberration: radial, with the radius squared, as the note does it, at the note's 0.0013 (note value). colour_grade's 0.04 (LEDGER data) is on another scale, being a number shared with Unreal's grade, and put into the note's formula it would give about thirty times the note's fringe. So 0.04 maps to 0.0013, and the mapping is logged (chosen 13c).
=== END

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: replace
ANCHOR:   8. The final pass: FXAA (thresholds 0.0312 and 0.10), an unsharp mask of 0.3 eased off on edges, and dither of plus or minus 1/255 (note values). Grain intensity by state (0.18, 0.24, 0.30) and its 24 fps animation come from colour_grade (LEDGER data), lighter in highlights and in black as the note does it. The stretch to the screen is 5.12.7's spatial upscaler.
TEXT:
  8. The final pass: FXAA (thresholds 0.0312 and 0.10), an unsharp mask of 0.3 eased off on edges, and dither of plus or minus 1/255 (note values). Grain follows colour_grade's intensity by state (0.18, 0.24, 0.30) and its 24 fps animation (LEDGER data), mapped as bloom is in step 1: the file's numbers are on another scale from the note's grain of 0.02, and used as they stand they would give nine to fifteen times the note's grain, against the file's own "subtle, never a filter look". So day maps to the note's 0.02 (note value), and dusk and night keep the file's ratios, 0.027 and 0.033 (chosen 13c). Grain is lighter in highlights and in black as the note does it. The stretch to the screen is 5.12.7's spatial upscaler.
=== END

### M2. 5.12.2: two silent departures from colour_grade

5.12's intro says LEDGER data wins where it gives the same quantity. The tone map replaces colour_grade.tonemapper_filmic without naming it, and the chain's order departs from colour_grade.order (open point 2) without the part saying so. Both departures are defensible; neither may be silent.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: insert-after
ANCHOR:   4. Tone map: a fixed blend of ACES (Hill fit, input x 1.3) and AgX, at 0.25 AgX (note values). AgX's look power and saturation are held at 1.0. The note's punchy 1.18 and 1.22 are left out: saturation belongs to the grade alone.
TEXT:
     - Two departures from colour_grade, logged until the file agrees or he overturns them (chosen 13c). First, the file's tonemapper_filmic (slope 0.88, toe 0.55, shoulder 0.26, black clip 0, white clip 0.04; LEDGER data) stays Unreal's tone map. Its own note calls it Unreal's default filmic values, recalled and unverified, so the browser uses the blend above in its place, and the Unreal phase matches its tone map to the browser's three finish pictures, so that one grade is shared by its result (5.4.3). Second, colour_grade.order puts bloom after the tone map; this chain blooms first, in high range, as Saltline does, since bloom on tone-mapped values would weigh lamps and signs by their display level, not their brightness. The file's owner moves bloom ahead of the tone map.
=== END

### M3. 5.12.2: the bright spell's warm split tone breaks colour_grade's mood line

The edit quotes colour_grade's mood line ("no film warmth added") and then turns the warm highlight tone on at full in bright spells. A warm highlight split tone is grade warmth of exactly that kind; under his ruling of 24 Nov, measured values and the Hook sheet win on colour. The warmth of low sun belongs in the sun's colour, which light-weather.json does not yet give.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-05-looks-sound.md
ACTION: replace
ANCHOR:      - Bright spell: on at full, warming the low sun on wet brick.
TEXT:
     - Bright spell: off, as on the grey day. The warmth of low sun on wet brick comes from the sun's own colour, never from the grade (colour_grade's mood line: no film warmth added; measured values and the Hook sheet win on colour, 24 Nov). light-weather.json bright_spell gives no sun colour, so the note's low sun, (1, 0.72, 0.42), is its first value (note value), judged against the Hook sheet, logged, and added to bright_spell by the file's owner.
=== END

### M4. 6.11.3: the driving yard has no standard a checker can run

"The driving gate's rules" are named in BUILD-METHOD B2 but written nowhere in the sources, and the test is "lab drills" plus his notes. The replacement keeps his rulings as the standard and adds tests from sources already in the edits (the grip rule, 8.11.2's fixed step).

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: replace
ANCHOR: - Standard: the driving gate's rules (BUILD-METHOD B2). Test: lab drills; H: he drives each drill and writes notes.
TEXT:
- Standard: his rulings of 17 and 18 Nov above; grip follows the one wetness value; every drill plays whole by pad alone and gives the same result from the same start and input. The driving gate's rules named in BUILD-METHOD B2 are written in no source; item 14 names them by part id from the blueprint's driving parts, and until then this standard holds. Test: S: in each wet and dry drill, the logged grip equals 1 - 0.31 x wetness within 0.01, at wetness 0.4 and 1.0. S: each drill replayed from one seed with one recorded input at 30, 60 and 144 frames a second ends in the same place and state (8.11.2; the cab at 120 steps a second). B: every drill completed on a stubbed pad. H: he drives each drill and writes notes.
=== END

### M5. 6.11.4: the fight ring's comparison cannot match, and 200 runs are too few

CS-11's careful 2 on 1 is won 29%, lost 39% and stopped by a bystander or the police 32%. The ring has neither, so its won share will run high and log a false finding every time. And at 200 runs a 5-point gap comes by chance alone up to about one time in six; at the simulator's own 2,000, under one time in five hundred.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: replace
ANCHOR: - Standard: CS-03's feel and FIT-P18 (a skilled player wins a fair two on one about one time in four; a masher under one in ten). Test: B: a careful and a wild bot each play each drill 200 times. Where a drill holds the simulator's scene, the results are set beside results.json's: for example, a careful Frank wins 2 on 1 about 29% and 2 on 2 with Ron 73% (CS-11), and a careful choke from behind takes the man out 87% (CS-13). A gap of more than 5 points (chosen 13c) is logged as a finding. H: "did you see the blow coming?" (CS-03).
TEXT:
- Standard: CS-03's feel and FIT-P18 (a skilled player wins a fair two on one about one time in four; a masher under one in ten). Test: B: a careful bot and a masher bot (the two player styles CS-11 measures) each play each drill 2,000 times against each opponent temper, the simulator's own count (at 200 runs a 5-point gap comes by chance alone up to about one time in six). Where a drill holds the simulator's scene, the results are set beside results.json's, counting only fights decided between the men in the ring, since the ring has no bystanders or police: CS-11's careful 2 on 1 (won 29%, lost 39%, stopped by a bystander or the police 32%) becomes won about 43% of decided fights, and the masher's 0% stays 0%. CS-11 gives 2 on 2 with Ron only as won 73%; that row is compared once its stopped share is read from results.json. The takedown drill is set in CS-13's scene (an unlit street, wet cobbles), where a careful choke takes the man out 87%. A gap of more than 5 points (chosen 13c) is logged as a finding. H: "did you see the blow coming?" (CS-03).
=== END

### M6. 6.11.5: the stealth comparison needs the simulator's run count and the noisy-floor scene

Same sampling fault as M5. The comparison also leaves out CS-12's metal deck figure, the one scene that tests the noisy-floor drill, and drops the wet cobbles on which CS-12's doorway and street figures were run.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: replace
ANCHOR: - Standard: CS-12's: in the dark, crouched, it mostly works; under a lamp or by day it mostly does not; a loud surface is felt. Test: B: a careful bot plays each scene 200 times. Its out share is set beside CS-12's (careful, dark doorway 99.6%; unlit street 86%; under a lamp 19%; by day 7%). A gap of more than 5 points (chosen 13c) is a finding. H: he plays and writes notes.
TEXT:
- Standard: CS-12's: in the dark, crouched, it mostly works; under a lamp or by day it mostly does not; a loud surface is felt. Test: B: a careful bot plays each scene 2,000 times, the simulator's own count (at 200 runs a 5-point gap comes by chance alone up to about one time in six). Its out share is set beside CS-12's careful figures: a dark doorway on wet cobbles 99.6%; an unlit street on wet cobbles 86%; under a lamp 19%; by day 7%; a metal deck in the dark 25% (the noisy-floor drill). A gap of more than 5 points (chosen 13c) is a finding. H: he plays and writes notes.
=== END

### M7. 6.11.6: the gun range would retune sway on noise

At 200 shots a case, CS-23's leg and body shares (47% and 44%) miss by more than 5 points by chance alone about one time in six, and this test then retunes the sway rows. At 2,000 the chance is under one in five hundred.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: replace
ANCHOR: - Standard: AAA when used, with feel numbers measured (CS-23, RT-10); the zone effects as CS-31. Test: B: a bot fires 200 steady aimed shots in each of CS-23's cases. Its hit shares sit within 5 points of the simulator's (chosen 13c), or the sway rows are retuned and logged. S: every feel row carries its source label. H: he shoots each drill and writes notes.
TEXT:
- Standard: AAA when used, with feel numbers measured (CS-23, RT-10); the zone effects as CS-31. Test: B: a bot fires 2,000 steady aimed shots in each of CS-23's cases, the simulator's own count (at 200 shots a 5-point gap comes by chance alone up to about one time in six, and the sway rows would be retuned on noise). Its hit shares sit within 5 points of the simulator's (chosen 13c), or the sway rows are retuned and logged. S: every feel row carries its source label. H: he shoots each drill and writes notes.
=== END

### M8. 6.11.6: "armed men who take cover" against CS-23's rule

Row 14 names the drill "armed men who take cover"; the same part then quotes CS-23: men without guns take cover, men with guns shoot from where they stand. Read alone, the drill asks for a cover rule for gunmen that exists nowhere, which 6.11.1 calls a fault (a rule written only for a lab). The drill must run CS-23 as it stands. If he wants gunmen to take cover, that is a change to CS-23 and RT-10, not to the range.

=== EDIT
FILE: ledger-13c-inputs/production/lane/blueprint/BLUEPRINT-06-interface.md
ACTION: replace
ANCHOR:     - Armed men who take cover.
TEXT:
    - Armed men who take cover, by CS-36 and CS-37 (gunfight pass of 2 Dec, cover by material of 3 Dec): when shot at, men without guns (a knife, a bat or nothing) run or take cover, and men with guns take cover hard before soft and show to shoot as their band allows; hard cover stops a shot and soft cover only hides. The drill holds both kinds; no cover rule is written for the range alone (6.11.1).
=== END

## Should-fixes

1. Units, generally (5.12 intro). M1 is one case of a wider point: exposure_pin (4.0 and 0.4), the sky gains, fog_density and the vignette bases in light-weather.json came from Unreal's look file. Add one line to 5.12's "How values are marked": a LEDGER data value born in Unreal is mapped into the browser by one logged conversion, set at build against the photographs, keeping the ratios between states. The vignette's day 0.3 and the note's 0.3 may be equal by chance of scale; check this the same way.
2. 5.12.8, never fog, made testable. light-weather.json already has the cap: elevation_keys fog_max_opacity (0.10 by day to 0.45 at night) plus each weather's fog_max_opacity_add. Use it as the ceiling on the air's opacity, and add S: in the grey-day view, the air's opacity at the hill's distance never exceeds fog_max_opacity plus the weather's add. That turns "the hill built, not hazed" from a reviewer's eye into a number.
3. 5.12.2 and 5.12.8, the night floor's home. light-weather.json says the home of the 0.05 floor is tune.json light.night_floor and to read it from there. Cite tune.json, so the fact has one owner.
4. 5.12.5, labels. "Nothing is from after 1992" uses the live-talk line of 29 Sep; a sign on the street in October 1990 shows nothing dated or designed after that month. Add: pubs may stand as named buildings, boarded or serving food, and nothing on a sign shows or names drink (canon); fly-posters follow 3 Oct (an invented local campaign, never real parties or people).
5. 5.12.5 against 5.12.9 item 12, lettering. 5.12.5 draws labels "with real fonts"; 5.12.9 says LEDGER's text is AX-01's one plain face. AX-01 governs interface text only. Reword item 12: Saltline's modern display faces are left out; interface text is AX-01's one plain face; lettering in the world uses period faces from dated photographs, from fonts on the licence allowlist.
6. 5.12.5, test the reflectances. How it works checks the baked colours against 5.3.2's measured values, but no test does. Add S: at wetness 1, baked wet asphalt albedo sits in 0.07 to 0.08 and wet flags in 0.13 to 0.22.
7. 5.12.1, "Indoors the patch is off." As written, Frank's coat dries the moment he steps into a shop. Make it the room's own materials only: people, clothes and cars carry their wetness in and dry at a rate (a chosen first value).
8. 5.12.2, the bright spell and the indoor range. Adaptation can fall to 0.6 when the view turns toward a low sun, so "the shaded street keeps the grey day's level" is not assured: add S: in the bright-spell view, the shaded street's mean is at least 0.8 of the grey day's at the same hour (a first value), or soften the claim. Also log in DECISIONS that the 29 Oct pin is read as the street's exposure, so the indoor range of 0.6 to 2.0 stands as chosen, for him to overturn.
9. 5.12.7, what passes. 8.11.1 reads its frame rows on High. Say that the rows pass on High with no preset step-down during the run, with time below scale 1.0 logged. And the mirror draws the street a second time, so the bench logs draw calls with the mirror on against 8.11.1's 1,000 in the busiest view.
10. 5.12.7, upscaler licence. Porting AMD's FSR 1 code (MIT) needs it on the licence allowlist; otherwise write an own edge-adaptive upscale and sharpen. Say which.
11. 5.12.7, the 21.5 ms trigger. The reason given (keep it because 8.11.1 asks a 16.7 ms median) holds on a 60 Hz display, where missed frames come in whole 33.3 ms steps and a 21.5 ms mean still has a 16.7 ms median. On a faster display a scene can sit at 17 to 21 ms with no drop. Log his monitor's refresh rate at the bench and set the trigger against the median there.
12. Format. 5.12.2 splits Standard and Test into two bullets and puts Switches outside How it works; the chapter writes "- Standard: ... Test: ..." as one bullet. 5.12.9's test ("the look code is read against this list") is a reading, not a check: add S: a script finds none of the named parts (lens dirt texture, anamorphic streak, flare ghosts, procedural cloud deck, thunder, a weapon camera) in the look code.
13. 6.11.1, the reset test. Two runs on one seed match only on the same input. Add "with the same recorded input on a stubbed pad".
14. 6.11.5, the foot tail. Take its first values from the verb book's follow row: the target looks back every 20 to 40 s, and doubt shows first.
15. The labs in builds others play: his to decide (scope). The edits put Labs on the title screen with no word on the friends' build or the release. Recommendation: show Labs in his builds and on the published labs page, and hide it from the friends' build and the release unless he rules it in, because the gun range puts a gun in a player's hands before stage 3 and outside the town's rarity (his rulings, CS-23).
16. CATALOGUE. "The look row above" reads as the bullet above, not the homes table. Add a homes row: the browser look, home BLUEPRINT-05 5.12 with its numbers in the data files it names; the Unreal look stays production/specs/unreal-look.json.
17. 5.12.3, small. "A 5 cm ramp" is the note's gloss on its table; the code reads smoothstep(0, 0.035, depth) in mask units. Say "the note's ramp (0 to 0.035 of the mask)".

## The ten open points

1. Fog. Answered by the sources; not his. His pick of 25 Nov 20:19 struck a fog clause in the stealth rule and left three weathers, no fog (CS-12; RULINGS 5 Oct line). LEDGER's data already holds air depth (fog_density, fog_max_opacity, each weather's mist), and the 3 Oct bar itself names mist on the hill. So 5.12.8's reading is right: no fog weather, no fog state, and air depth only within the data's values. Make it testable with fog_max_opacity as the cap (should-fix 2), and use no "fog" wording in anything he sees.
2. Grade order. The data file is wrong, not 5.12.2. Bloom belongs in linear high range before the tone map; Unreal blooms before its tone map too. The file's owner moves "bloom" ahead of "tonemap" in colour_grade.order (exposure is a plain multiply, so before or after exposure_pin gives the same picture apart from the clamp and the first level's brightness weighting). Until then 5.12.2 logs the difference (M2).
3. New ids. Add the 15 rows (5.12.1 to 5.12.9 and 6.11.1 to 6.11.6) to COVERAGE, STAGES.csv and COVERAGE-1.csv, and the BLUEPRINT.md index, in the same batch as these edits, all as stage 1, with 6.11.6 noting guns in the town at stage 3. The count of 464 stage 1 rows in DESIGN-QUEUE item 14 and BUILD-METHOD 4.1 then becomes 479 if all 15 are stage 1 rows; update both. Not his; and 13c is not done without it, since item 14's coverage table counts STAGES.csv.
4. Which data file. Item 14's to name, as the edits say, but list them in OWED-DATA.md now so item 14 cannot miss them. Recommendation, keeping one owner a fact and the 19 swept files (24 Nov): the wet rows, macro rows and the awning box defaults in light-weather.json under weather, beside wet_street_table; presets and dynamic resolution in tune.json, the one tuning table, which already holds the camera rows and light.night_floor; lab drills and their feel rows in tune.json under one labs key with their source labels; gun feel rows on the weapon rows (CS-06).
5. The bright spell's sky. Owed data, not his: no money is needed. Add it to OWED-DATA.md. Source a CC0 sky photograph of low sun through breaking cloud (Poly Haven's skies are CC0, and Poly Haven is already in use under 1 Oct), judged against the Hook sheet. If none passes before the build, the bright spell uses the grey day's photograph with the sun as a light, logged as a gap in stage 1's report.
6. The gun range's gaps. Design values are right under item 14, marked "design value". Better: run SIM/combat_sim.py for a revolver at 15 m and a target crossing at walking and running pace before the build, so the first values have one source. Using RT-10 as COMBAT-SYSTEM quotes it is sound for the range: CS-23 carries the parts the range needs (who takes cover, who shoots, arm and leg shots, feel numbers to be measured).
7. The chosen 13c values. Not his: they differ only in detail, which the 30 Oct rule lets the work decide. Each takes a DECISIONS.md line and, since he will see the result, one line in the hourly row for him to overturn. On the main ones: the 5-point tolerances stand once the runs are 2,000 (M5 to M7); 8 lamps (60 m in the air, 30 m in the rain) is only a cap, since Quay Street has two columns about 34 m apart, and the bench measures the lamp loop; the 0.3 m awning edge is fine; the 80 m box gives texels of about 2 cm at 4,096 and 4 cm at 2,048, and covers the 48 m street.
8. Night shadows. No source settles it, and it is a method detail, not his. Recommendation: the night fill casts no shadow map, because it is the town sky's 0.4 lux from above with no source the eye could place, so the directional map is skipped at night and its 1 to 2.5 ms saved. In a lamp's pool, give Frank one spot shadow from the nearest lit lamp within about 10 m (a 1,024 map, a first value), kept only if the bench finds the time inside 8.11.1. Occlusion fades on lit pixels, so without it Frank stands shadowless in the pool.
9. The tick. This is the fresh reviewer's pass. Tick 13c once the 8 must-fixes are applied and open point 3's rows are in; the should-fixes need not hold it.
10. File paths. Right as written. Strip ledger-13c-inputs/ when applying from the repository root. The blocks in this review use the same prefix and must be applied after BLUEPRINT-EDITS-13c.md.

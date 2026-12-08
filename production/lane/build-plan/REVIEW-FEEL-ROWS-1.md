PASS WITH FIXES

# Fresh review of FEEL-ROWS-1

8 December 2026. One reviewer who had not seen the work (Claude Opus 5.5, a separate headless claude -p session, read-only tools), given the brief, the two row files from wip, tune.json before and after, and the job's diff. Its text follows unchanged from its second line.


All 13 changed or new rows match ROWS-FISTS.md and ROWS-GUNS.md for value, band, games, date, "lead" or "each a lead", and "design value". The basis and chosen fields fit each case: basis "game" for footage values, and basis "none" with chosen true for fight.heavy_lands_s and gun.empty_click_cue_s. No row was dropped. The diff adds 9 rows (5 fight, 4 gun), which accounts for 1018 rising to 1027. Every changed row keeps its fields. The rows footage did not reach keep their values, and their src notes give the file's reasons. The jab, heavy and gun text changes match the rows and cite their sources. STAGE-1-PROMPT.md states none of these numbers, so nothing was missed there. One judgement does not hold: the 1.3.2 and CS-03 readability band. Below is why, with two smaller fixes.

## Must-fix

1. BLUEPRINT-01-hands.md lines 295 and 296, COMBAT-SYSTEM.md line 69 (CS-03), FEEL-TARGETS-MELEE-2026-11-18.md line 3 (header), and the 1.3.2 and CS-03 changelog lines. These replace "every incoming blow readable 0.45 to 0.80 s" with 0.4 to 0.7 s. That is not safe, for four reasons:
   - What fight.warning_before_blow_s measures is an on-screen icon: Sleeping Dogs' red outline and Kingdom Come II's green shield. The text says the blow is read "in the other man's shoulders, feet and breath, never an icon". An icon is quicker to notice than a body, so an icon's timing cannot set a floor for reading a body.
   - The only body reading in the same file, fight.windup_readable_s, gives 0.3 s (a lead). That is below the new 0.4 floor. Read as body readability, the footage contradicts the new band.
   - The floor drops to 0.4 on the strength of Sleeping Dogs' 0.43, two of whose three warnings come from a pre-release build. The ceiling drops to 0.7 even though Kingdom Come II's runs reach 0.8. The old band covers both games' readings (0.43 to 0.8) almost exactly, so the footage supports it rather than replacing it.
   - The tuning file now holds two answers to one question. fight.warning_before_blow_s says 0.4 to 0.7, while fightx.tell_real_seconds_at_least (0.45) and fightx.tell_real_seconds_at_most (0.8) stay unchanged, and so does SIM/combat_sim.py line 301. The new row's own note admits this. A builder reading 1.3.2 gets one band and the prototype's rows give another.

   C5's 0.45 floor rests on human reaction time (about 0.3 to 0.45 s plus input delay), which this footage does not touch. Smallest fix: put back "0.45 to 0.80 s" in 1.3.2 (both lines) and CS-03, and add "(footage pass of 7 Dec 2026: on-screen warnings 0.43 to 0.8 s in Sleeping Dogs and Kingdom Come II agree; the draw-back alone about 0.3 s, a lead)". In the FEEL-TARGETS header, say C5 is supported, not replaced. Correct the changelog line to match. Keep the row, but change its note to "supports C5's 0.45 to 0.80; does not set the body band". Note also that a jab whose movement starts 0.22 s before contact cannot be read 0.4 s ahead from that movement. Either band leaves a jab's readable lead time open, and that belongs in BLUEPRINT-11's gaps.

2. BLUEPRINT-01-hands.md line 42 (the CS-46 copy) and COMBAT-SYSTEM.md CS-46 disagree. The COMBAT-SYSTEM version lists the sawn-off's reload (0.9 s, the lab choosing within 0.9 to 2.1) among the footage results. The BLUEPRINT-01 version leaves it out, and its "still owed" list says nothing on the sawn-off's break and load. Smallest fix: add the same clause to the BLUEPRINT-01 copy.

3. tune.json, fight.attackers_swing_at_once_max and fight.swings_apart_s src. Both say "found no measurable value", then give one. The file calls these "leads only: keep". For swings_apart_s that lead (about 1.0 s) is far from 0.4. Smallest fix: write "one game, a lead only (...); value kept" in place of "found no measurable value".

## Lesser points

- Unit changes, "number" to "s" or "per s", on gun.aim_return_s, gun.rate_of_fire_per_s, gun.reload_s and gun.empty_click_cue_s. These go beyond the brief, but they correct placeholder units on rows that had no value. "per s" is already used elsewhere in the file. Not a fault; worth one line in the job record.
- working_value on the three revolver rows now just repeats value. That is harmless, but if the build only reads working_value for owed rows, it could be dropped.
- fight.jab_lands_s note starts "Prototype 0.3. Old value 0.3", which says the same thing twice. Its src also leaves out "±1 frame (25 to 42 ms) each" and "GTA V's 0.16 is under the old band". Both would help the lab.
- BLUEPRINT-05 line 71 says "a jab lands about 0.22 s after the press". The footage times movement start to contact, and C1 adds up to 0.1 s before that. The wording was already there before this job, but an animator may now aim at 0.22 s from the press. Suggest "after the blow starts".
- GUNFIGHT-RULES shortfall 1 now opens "No feel number is measured" and then lists footage leads. Suggest "No feel number is measured from life; since 7 Dec...".
- GUNFIGHT-RULES 5.3: the rate of fire row's measure is "aimed shots a second at a man at 8 m", but the footage's 2.0 is the fastest checked cadence, which may be capped by the player's pace. Worth a word in that cell.
- gun.reload_s sits at the top of its own band (2.7 in 2.3 to 2.7). That follows the file, but the note's "likely longer" means the lab may want headroom above 2.7.
- gun.reload_sawn_off_s keeps 0.9 at the floor of 0.9 to 2.1 while its note leans to the long reading. That is true to the file, and the lab should know it.
- CENSUS.md rows M017 and M037 still give the old jab and readability figures. They read as a record and are fine to leave, though M037 could gain a "see tune.json" pointer.
- The BLUEPRINT-11 gap line and the BLUEPRINT-STATUS count (760) are correct and true to the file.

# FEEL-ROWS-1: the PC's measured fight and gun rows in tune.json (8 Dec 2026)

The PC measured fist fights and guns from footage on 7 Dec (order item n07-3, advisor 430) and wrote two row files: production/research/feel-footage-2026-12/ROWS-FISTS.md and ROWS-GUNS.md on branch wip, each with a fresh review passed with fixes. This job applied them to production/lane/blueprint/data/tune.json on lane-2026-11, brought the design text to the new values, sent the unbuilt fist moves to the gaps, and had one fresh reviewer check every changed row. Brief: production/lane/advisor/jobs/FEEL-ROWS-1.md.

## Shortfalls first

1. Most new values are leads: one game, or two games each a lead. They are first values (status working) for the stage 1 fight and range labs to tune by play, not settled numbers. gun.reload_s sits at the top of its band (2.7 in 2.3 to 2.7) while its note says a real loose-round reload is likely longer, and gun.reload_sawn_off_s sits at the floor (0.9 in 0.9 to 2.1) while its note leans to the long reading: both true to the row file, and the lab should know.
2. The combat simulator (production/lane/blueprint/combat/SIM/combat_sim.py) still gives the jab a wind-up of 0.32 s, above the new band (0.16 to 0.27), and CS-03's test says the simulator's wind-ups match the sheet. Changing it would move results.json, which B5's finish compares against, so it is left for the advisor.
3. A jab whose movement starts about 0.22 s before contact cannot be read 0.45 s ahead from that movement alone. What a jab gives away before it moves is now a gap (BLUEPRINT-11).
4. B8 (the player's gun) does not list data/tune.json among its reads. The revolver values reach it through GUNFIGHT-RULES-2026-12.md's section 5.3 table (updated here) and the blueprint text. For the prompt's owner.
5. The revolver's reload is a full reload from empty; the per-round split the design wants is not read.

## Rows, old to new

Fists (source: feel-footage-2026-12/ROWS-FISTS.md, 7 Dec 2026):

| Row | Old | New | Basis |
|---|---|---|---|
| fight.jab_lands_s | 0.3, band 0.25 to 0.40, real (1.3.1 C2) | 0.22, band 0.16 to 0.27, game, working | Four games (RDR2, Sleeping Dogs, GTA V, The Last of Us Part II); if the lab finds it unreadable, readability wins |
| fight.heavy_lands_s | 0.7, band 0.63 to 0.85, real, not chosen | 0.7, band kept, basis none, chosen, working | Design value, footage does not support it (no slow heavy blow in any game read); a held charge is a lead |
| fight.reel_after_string_s | none | 0.9, band 0.85 to 1.0 | The Last of Us Part II and RDR2 (coarse); two games |
| fight.warning_before_blow_s | none | 0.55, band 0.4 to 0.7 | Sleeping Dogs and Kingdom Come II on-screen warnings; two games; supports 1.3.2's body band of 0.45 to 0.80 s and does not set it |
| fight.windup_readable_s | none | 0.3 | Lead: Kingdom Come II, one blow |
| fight.blow_to_ground_s | none | 0.6, band 0.4 to 0.8 | Lead: GTA V (two falls and a pistol-whip) |
| fight.down_to_standing_s | none | 1.5, band 1.2 to 1.9 | Lead: RDR2, with GTA V showing both rising and staying down |
| fight.hitstop_jab_s, hitstop_heavy_s, hitstop_swing_s | 0.04, 0.09, 0.1 | unchanged | Footage found no measurable value (no whole-screen hold of two frames in Sleeping Dogs or Kingdom Come II); noted in src |
| fight.attackers_swing_at_once_max, fight.swings_apart_s | 2, 0.4 | unchanged | No measurable value from two games; Sleeping Dogs gives leads only (one at a time; about 1.0 s between men); noted in src |
| fight.blow_starts_within_s | 0.1 | unchanged | Input to movement not visible from outside; noted in src |

Guns (source: feel-footage-2026-12/ROWS-GUNS.md, 7 Dec 2026):

| Row | Old | New | Basis |
|---|---|---|---|
| gun.draw_s | 1.5, real (weapons spec), working | 1.5 kept | RDR2's quick draw (0.13 to 0.16 s, a lead) is an open holster with aim help and does not fit a coat; recorded in src |
| gun.rate_of_fire_per_s | owed (working value 1.5) | 2.0 a second, game, working | For the revolver: GTA V and RDR Online, each a lead |
| gun.reload_s | owed (working value 3) | 2.7, band 2.3 to 2.7, game, working | For the revolver from empty: GTA V and RDR2, each a lead; no speed-loader in 1990, so the round-by-round end |
| gun.empty_click_cue_s | owed (working value 0.3) | 0.3, basis none, chosen, working | Design value, none found |
| gun.aim_return_s | owed (working value 0.5) | 0.1, game, working | Lead: GTA V, one game |
| gun.reload_sawn_off_s | none | 0.9, band 0.9 to 2.1 | Lead: GTA IV, two readings that disagree; the lab chooses within the band |
| gun.sawn_off_second_barrel_s | none | 0.4 | Lead, a floor: RDR Online and GTA IV measure different things |
| gun.shotgun_body_hit_to_ground_s | none | 0.45, band 0.35 to 0.5 | GTA IV and GTA V, each a lead (one hit each) |
| gun.shotgun_stagger_s | none | 0.3 | Lead: GTA V once, cause not read |
| gun.aim_time_s, recoil_deg, leg_shot_stops_runner_s, arm_shot_disarms_chance, hit_chance_by_distance, hit_chance_moving_modifier | owed | still owed | Footage found no measurable value (no button seen, no reticle, no clear limb hit, a hit chance cannot be seen); noted in src |

Shape: no row dropped (1,018 rows before, 1,027 after); every existing field kept. Beyond the brief: on the four owed gun rows that now hold a value, the placeholder unit "number" became "s" (or "per s" for the rate, a unit the file already uses); status owed became working, and working_value now equals the value, the old working value kept in the note. One line added to the file's open points for the pass.

## Text changes

- BLUEPRINT-01 1.3.1: the jab to about 0.22 s (0.16 to 0.27) in how it works and the standard; the heavy marked a design value; a footage pass line listing the fist rows.
- BLUEPRINT-01 1.3.2 and COMBAT-SYSTEM.md CS-03: the readable band stays 0.45 to 0.80 s, now noted as supported by the footage (on-screen warnings of 0.43 to 0.8 s; the draw-back alone about 0.3 s, a lead).
- BLUEPRINT-01 1.3.10: a footage pass line listing the gun rows and what stays owed.
- BLUEPRINT-01 CS-46 and COMBAT-SYSTEM.md CS-46: the footage values (the revolver's three and the sawn-off's break and load) before what is still owed.
- BLUEPRINT-05 5.2.2: the jab to about 0.22 s (0.16 to 0.27), timed from the blow's start (within 0.1 s of the press) in place of "after the press"; the heavy a design value.
- BLUEPRINT-06 6.11.4: the jab to about 0.22 s (0.16 to 0.27); the heavy a design value. 6.11.6: the feel numbers line gains the revolver's values and the kept draw.
- combat/COMBAT-SYSTEM.md CS-03: the jab and the heavy as above.
- combat/GUNFIGHT-RULES-2026-12.md: shortfall 1 ("no feel number is measured from life") and section 5.3 note the pass; the 5.3 table's draw, aim return, rate of fire, reload and click cue cells carry the new or kept values beside their old ones.
- BLUEPRINT-11: two gap lines, the two moves ROWS-FISTS.md names as not designed (hitting a man while he gets up; holding a blow back to bait the counter) and a jab's readable lead time; BLUEPRINT-STATUS.json gaps 759 to 761.
- production/research/lane/FEEL-TARGETS-MELEE-2026-11-18.md: a header line naming the sheet's rows the pass replaced (C2 jab), supported (C5 wind-up readable), kept (C2 heavy, as a design value), gave a lead (C7 getting up) and left (C1, C3, C8).
- BLUEPRINT-CHANGELOG.md: one line per change above.
- Not changed: the STAGE-1-PROMPT step blocks state none of these numbers. Records of past audits and reviews (reality-check, checklist-check, census-work, look/BLUEPRINT-EDITS-13c, combat/CENSUS.md) keep the old jab band as history. 5.2.2's "starts to get up after 1.5 to 3.0 s" and 1.3.7's "down 2 to 5 s" are time down before rising, a different measure from fight.down_to_standing_s (the rise itself).

## Checks

Run before the changes and again after the review's fixes, the same each time:
- data/tools/validate_data.py: 356 passed, 0 failed.
- tools/lane/build/cover_check.py and order_check.py from stage-1-phase0, in a scratch tree with its harness/whitelist.json and base-list.json, pointed at this branch's production/lane, canon.md and RULINGS.md, as launch.sh runs them: COVER CHECK 641 lines, 60 steps, shares 100.0, 0 failures; ORDER CHECK 641 lines over 60 steps, 0 failures.
- The content gate (content-gate.py) over the added text in production/lane/blueprint, production/research/lane, production/lane/build-plan, production/lane/advisor and DECISIONS.md: 0 hits, no dashes, no italics. Scanned as whole lines, three touched lines hit on words they already held before this job (twice in the reload wording of CS-46, once in canon's own content clause in 5.2.2); none is added text.

## Review

Fresh reviewer: Claude Opus 5.5, a separate headless session that had not seen the work, read-only tools (production/lane/build-plan/REVIEW-FEEL-ROWS-1.md). Verdict: PASS WITH FIXES. All 13 changed or new rows matched the two row files for value, band, games, date and their lead or design-value marks; no row dropped; three must-fixes, ten lesser points.

Applied, each once:
- Must-fix 1: the job had taken fight.warning_before_blow_s (0.4 to 0.7) as replacing 1.3.2's body band. The reviewer showed it measures on-screen icons, that the one body reading (0.3 s) sits under its floor, and that the old band covers both games' readings (0.43 to 0.8). 1.3.2 (both lines) and CS-03 keep 0.45 to 0.80 s with a footage note; the melee sheet's header says C5 is supported, not replaced; the row's note says it supports and does not set the body band; the changelog follows; a jab's readable lead time went to the gaps.
- Must-fix 2: BLUEPRINT-01's CS-46 copy gained the sawn-off's break and load, as COMBAT-SYSTEM's CS-46 has it.
- Must-fix 3: fight.attackers_swing_at_once_max and fight.swings_apart_s now say no measurable value from two games, Sleeping Dogs giving a lead only, value kept, so the src no longer reads as "no value" and then gives one.

Lesser points taken: the jab note's repeat removed and the plus or minus 1 frame and GTA V's 0.16 added; 5.2.2 timed from the blow's start; GUNFIGHT-RULES shortfall 1 says "from life"; the 5.3 rate cell says the 2.0 is the fastest checked cadence, which may be capped by the player's pace; the unit change recorded above; the two band-edge points in shortfall 1. Not taken: dropping working_value from the filled rows (the brief keeps each row's fields); a pointer in CENSUS.md (a record).

## Paths a bring-up into stage-1-build must carry

Before B4 (the fight core) opens; B4 reads data/tune.json and builds 1.3.1 to 1.3.4, 5.2.2 and COMBAT-SYSTEM.md. Each file whole from lane-2026-11 at this job's last commit. Every one of them was identical on stage-1-build (c4a12782c, 8 Dec 08:22) to lane-2026-11 before this job, so taking them whole loses no build-side change.

- production/lane/blueprint/data/tune.json
- production/lane/blueprint/BLUEPRINT-01-hands.md
- production/lane/blueprint/BLUEPRINT-05-looks-sound.md
- production/lane/blueprint/BLUEPRINT-06-interface.md
- production/lane/blueprint/combat/COMBAT-SYSTEM.md
- production/lane/blueprint/combat/GUNFIGHT-RULES-2026-12.md (B8 reads it)
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md, BLUEPRINT-CHANGELOG.md, BLUEPRINT-STATUS.json (records)
- production/research/lane/FEEL-TARGETS-MELEE-2026-11-18.md (a record; its header line only)
- production/lane/build-plan/FEEL-ROWS-1.md and REVIEW-FEEL-ROWS-1.md (records; nothing reads them)

After the bring-up: rerun validate_data.py, cover_check.py and order_check.py on stage-1-build's tree. If the build has already copied tune rows into its own code, those copies take the rows above.

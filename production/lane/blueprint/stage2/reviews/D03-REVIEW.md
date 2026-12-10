# D03 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

D03 Working vehicles review (production/lane/blueprint/stage2/D03-working-vehicles.md, checked against /Users/jafar.sabadia/ledger-review/.wt-s2). I edited nothing.

Most citations check out: the gap line, the part and line numbers in BLUEPRINT-01, -02, -04 and -12, the vehicles.json and police.json fields, the ONE-SHOT and NEW-STORIES lines, the MAFIA-DE, REFERENCE-MECHANICS, TRAFFIC-COST and NOTE citations, and the "no vehicle material" finding on S2's research. Spelling and punctuation are clean: no em dashes, italics or bold labels. These need work:

1. MUST-FIX, How it works rule 13. The draft says patrol_panda_two stands in next day, but vehicles.json gives patrol_panda_two "only_from_dial_state": "war" and a War post (police.json patrol_car.count agrees). Either name a data change to that field or drop straight to the beat on foot.

2. MUST-FIX, How it works rule 5. It puts the patrol car on a call in stage 2. BLUEPRINT-04 line 261 (C5-06) stages the brigade and ambulance in stage 2 and a police car on a call in stage 3 (2.6.6). N08 (NEW-STORIES line 181), where a patrol car comes to the constable's last point, needs it in stage 2. Flag the clash for the advisor instead of settling it silently.

3. MUST-FIX, Story choice 2. The ambulance time is not open. DECISIONS.md line 545 (20 Nov, A22) sets "about ten game minutes". CS-28 (BLUEPRINT-01 line 521) also says 10 to 15 minutes, like N07, and was missed. Recast it as a correction to N07 and CS-28 under his decision, not a story choice.

4. MUST-FIX, How it works rule 2 and For him 1. Two problems with the patrol car look:
   - The draft "replaces" the data's livery while also asking him to rule on it. Rule 2, the Data need and the Police livery standard all assume the ruling's outcome. Keep the data's look until he rules.
   - The source does not fit the car. asset-plan 2-VEHICLES.md line 105 puts the POLICE roof box on small hatchback pandas, with light bars on saloons, but the patrol car is harwick_thorne, a saloon.
   Also note that BLUEPRINT-04 4.5.2 (prior research) and PRIOR-RESEARCH-INDEX.md line 365 say "a white stripe", which disagrees with the asset plan's amber or red stripe.

5. MUST-FIX, Shortfalls 5. 2-VEHICLES.md line 354 (Decisions item 2) names the police force, bus operator, ambulance service and dairy. It does not name the fish merchant, and no brigade either. Correct the list.

6. MUST-FIX, How it works rule 12. CAST.md line 499 lists "the lorry driver, the milk-float driver" as roles, and line 33 of CAST-CHANGES.md (A4) does too, so they are not crowd people. Treat them as roles, or list the clash as a story choice.

7. MUST-FIX, How it works rule 1 ("these, and no others"). Story vehicles are missing from the roster:
   - Danny's van (CAST.md line 26, scene 6)
   - the watchman's small grey van (CAST.md line 385)
   - the hearse (CAST.md line 489)
   Either limit "no others" to S10 to S24 and N07 to N15, or list these as a story choice.

8. MUST-FIX, How it works rule 9. "(canon: the patrol is no faster...)" is wrong: canon.md has no such line. The source is 1.5.4 (BLUEPRINT-01 line 861) and 2.6.7 (BLUEPRINT-02 line 539).

9. MUST-FIX, How it works rule 8. Two decisions are taken here rather than raised:
   - Taking the fire engine. The 1.2.10 follow-up (BLUEPRINT-01 line 222) lists the vehicles that can be taken, and the fire engine is not among them.
   - Driving off with a patient aboard counted as G17 holding. That is a tone call.
   List both as choices for the advisor or for him.

10. MUST-FIX, Standard. Some claims have no test: the fallbacks (rule 13, law 7), the handling figures (rule 9), the dock truck as a use-key thing (rule 10) and the patrol crew leaving the car (rule 7). Add pass-or-fail lines, or mark them for the driving study.

11. SHOULD, How it works rule 4. Cite the 1.2.5 follow-up (BLUEPRINT-01 line 167) as well. It is the line that makes any vehicle strike a G19 row capped at serious, which covers the lorry.

12. SHOULD, How it works rule 1 table. "3 at War" covers patrol_armed_car, which is a harwick_wensum estate, not harwick_thorne. Give it its own row.

13. SHOULD, Rules by id:
   - G14 is doors, locks, hiding places and set routes. Sight blocking is G12 (FOUNDATION B.4), which the draft leaves out; add it.
   - The R19 line adds a hired-van floor that no rule in How it works uses. Move it into How it works or cut it.

14. SHOULD, Sources read. 1.5.1 starts at BLUEPRINT-01 line 831, not 826. Add DECISIONS.md line 545, CS-28 line 521, CAST.md lines 26, 385 and 499, and G18 (BLUEPRINT-12 line 266) for the brigade's timing.

15. SHOULD, Story choice 5. breakdown.01 (happenings.json line 352) is at mickeys_yard, 08:00 to 10:00, with "a van driver". Say that this overlaps the delivery round, which ends at 09:15, so the reason for the recommendation is clear.

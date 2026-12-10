# D05 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

D05 review (production/lane/blueprint/stage2/D05-masks.md, checked in /Users/jafar.sabadia/ledger-review/.wt-s2). No files were edited.

Most citations check out. These match their sources: the gap line (BLUEPRINT-11 line 1205), 1.4.4 (line 782), CS-12 (line 773), 1.6.10 (line 1022), 1.6.15 (line 1079), the seat line (line 221), the ruling (RULINGS.md line 11, 25 Nov), G11's two item 10b follow-ups (lines 144 and 145), the tune key (tune.json line 10575), key.hands, the places rows, the story line numbers, N08 (line 170), RDR2.md lines 83 to 87, M2.83, B100 and B101, X087, M157, M366, s.52 in the S2 file, and decision 16. House style is clean: no em dashes, no italics, no bold, British spelling.

1. MUST-FIX. "How it works" rule 5 and the second Standard line: the light threshold contradicts itself. BLUEPRINT-02 2.2.3 (line 163) puts a lamp at exactly 0.7, so "under 0.7" leaves the lamp out, yet the draft and its test count the lamp as hidden. Fix: say "at 0.7 or less" in rule 5, the Standard and the Data line hides_face_below_light.

2. MUST-FIX. "The part" and rule 1 miss GV-02 (BLUEPRINT-02, the shedding part, about line 419). GV-02, like 1.4.4 and the tune key, names "a cap and scarf at night" as the way to shed the face, and says a cap or scarf is a mark by day. The draft leaves the flat cap out of the face covers. Fix: add GV-02 to the gathered lines, and either let a flat cap pulled down with a scarf count or say why not. Also note that GV-02 reads this as a shed against later matches.

3. MUST-FIX. Rule 4 misses CS-32 (BLUEPRINT-01 line 544). CS-32 already names the ship's chandler as a seller who remembers a buyer by the witness rules, under ruling advisor 378, and 1.6.15's marking line cites "CS-32's seller rule". Fix: build rule 4 on CS-32 and cite it in "Rules by id".

4. MUST-FIX. Story choice 1 is built on a wrong fact. The chandler is already named: George Cammidge, 67, in data/people/george_cammidge.json lines 4 and 73 (and cast.json line 888). Being in people data makes him level 1 under FOUNDATION B.6 (line 375), not level 2. Fix: drop the choice or restate it around Cammidge.

5. MUST-FIX. Story choice 3 claims the men who beat Frank are "known by face, which is what those cards turn on". Neither S17 (ONE-SHOT line 333) nor any card says this. Who the two men are is still S3's open choice 14 (STAGE2-MUST-HAPPEN-DRAFT.md lines 190 and 208). Fix: tie the choice to S3's choice 14 and drop the claim.

6. MUST-FIX. Rule 5 and the third Standard line overstate the voice rule. G11 (1) (BLUEPRINT-12 line 143) names a man by voice only for a narrow list of people (kin, household, crew, workmate, or someone who has spoken with him face to face on three game days), and only at "thinks so". Knowing Frank under 2.2.2's four triggers is not enough: a fare knows him but not necessarily his voice. Fix: use G11 (1)'s list and rung in both places.

7. MUST-FIX. Rule 8 and the "Found" Standard misread their sources. MEM-02 (BLUEPRINT-01 line 787) says "while he wears it", not "wears or carries". RT2-16 (BLUEPRINT-02 line 765) is a patrol matching two marks it sees within 18 m, not a thing found in a search. Fix: either label "carries" as an extension of MEM-02, or route a found balaclava through LH-06's evidence counts (line 696) and R11. Rewrite the test to match.

8. SHOULD. Rule 6 lets a constable challenge a balaclava "on cause", while shortfall 3 says no 1990 law on masks was read. Mark the cause first value and unconfirmed against 1990 stop powers.

9. SHOULD. Story choice 2 should cite the settled fact that Bonfire Night is an adults' display on the quay (DECISIONS.md line 543; BLUEPRINT-07 line 595).

10. SHOULD. Rule 11 says hold-ups are stage 3. STAGES.csv row 1.6.15 (line 173) has them light from stage 1, by ruling allowed from hour one, so masked hold-ups can occur in stage 2. Say so.

11. SHOULD. Data section, four gaps:
- The face and neck slots are new values for the wearables table's slot column (FOUNDATION lines 160 to 173); name them as new.
- The coat verb has "deed": "none" in verbs.json (line 900), but rule 6 makes putting a cover on an act that is seen; name that change.
- The offcuts need a new trace-kinds row.
- The proposed tune keys "cover.*" clash with the existing data/cover.json (cover from gunfire, CS-37); rename them, for example face_cover.*, and use a flag rather than the 1.01 light value.

12. SHOULD. Several rules have no Standard line: rule 3 (cutting eye holes), rule 7 (never at the wheel), rule 6's walk-away below nerve 0.3, the scarf-and-hat give-away by day, and the market and second-hand sellers. Add tests or mark them untested.

13. SHOULD. "Reference game method" leaves out REFERENCE-MECHANICS item 32 (line 613), which the draft lists as read and which says a scarf or pulled-down hat is the period answer. It also skips the chaos rerun C1-greedy.md line 52, where Frank already buys a balaclava at the chandler's. Cite both as support.

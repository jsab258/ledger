# D02 The police station: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or the owner (he, below) says so.

The gap it closes: BLUEPRINT-11-conflicts-and-gaps.md line 640 (4.3.7: the station is not placed on the G1 road plan and has no interior description). STAGE2-READINESS-1 gap 6 (line 122, on branch pc2/stage2-readiness) lists it, with his decision 14 as the brief: a front counter, one interview room, one cell.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. No source in the repository says what a small provincial police station looked like inside in 1990. production/research/british-policing-1988-1992/SUMMARY.md line 121 and DELIVERY.md lines 266 to 268 say nothing was found. Every size and fitting below is a first value, unconfirmed.
2. PACE s.36 (who may act as custody officer when no sergeant is on duty) was not read. Rule 8 assumes an officer on duty may act; unconfirmed.
3. The custody reviews (s.40), the 24 and 36 hour limits (ss.41, 42) and the warrant route (ss.43, 44) are S2's reading of the Act as enacted (CUSTODY-DURATIONS-1990.md answer 1), not re-read here.
4. map.json's frozen plots were not opened; the north edge's position is read from places.json (edge_north at x 160, y 400; rank_north at 157.2, 385).
5. Scene 14's file (production/lane/story/paper/scenes/14-the-night-between.md line 15) still has the painted interview room and Ron in the next cell; the story round of December (production/lane/story/STORY-ROUND-2026-12.md line 55) and spine S37 replace it with the hatch and the front counter. This file follows the story round.
6. STAGE2-READINESS-1 is not in this checkout; read from branch pc2/stage2-readiness by git show.
7. Today's data does not let Frank walk in: places.json police_station (line 2728) is "reached only by custody, an ambulance or a fare out of the edge", and its hours note says custody is not walked; the S3 draft (STAGE2-MUST-HAPPEN-DRAFT.md line 31) says the station "is not walked to", and its line 52 moves S10's statement off the counter. Walking in as the public is story choice 8.

## The part

Extends 4.3.7 The police station (BLUEPRINT-04 line 200, status outside) and 2.6.4's system-pass line on the station as a place (BLUEPRINT-02 line 501). It proposes no new part id. It gives 4.3.7 a placement, an interior within decision 14, the people who keep it by the hour, the sounds between its rooms, and the acts Frank has there.

Stories it serves:
- S11 Statement, arrest and the officer at the spot (ONE-SHOT-PROMPT.md line 234): the custody, the counter, the release.
- S10 The witness's walk (line 216): the S3 draft (line 52) now has the statement taken off the counter, "seen leaving by the road to the station" or the constable at her door; the set serves it only if story choice 8 lets people walk in.
- S24 DS Ellis and her four stages (line 436): her desk and the case files behind the counter.
- N11 The interview (NEW-STORIES.md line 230): the room, the counter's four lines.
- N10 Holding a man overnight (line 211): a released man "seen walking to the station".
- N08 The constable's kit and the tunic (line 170): a man in the tunic at the counter.
- Stage 3 reads the same set: S36 to S38 (the night between), LH-06 and LH-11.

## How it works

1. Placement. The station stays off the G1 road plan, in the Exchange, where places.json already puts it (police_station, line 2711, kind off_map, via edge_north). It is reached through the north soft edge (4.1.4): Frank walks or drives to the top of the north road and picks the station by its landmark, or is taken there in custody. The out-and-back delay is 4.1.4's 30 game minutes each way (60 real seconds). The frozen map does not change (story choice 1).
2. The set. Entering loads the station as one small set in its own local frame, not on a plot: a new plotless frame rule, since rooms.json's frames (lines 26 to 29) are each tied to a plot (Needs). It has two approaches and five rooms; decision 14's "nothing more" is read as no further rooms (story choice 2):
   - the front steps: seven stone steps under a blue lamp (scene 14 line 19), lit all night;
   - the front office (public): about 6 by 4 m; the front counter with a lifting flap, a bench for about four, a wall clock with a loud second hand, a notice board (first values);
   - the charge area behind the counter: about 4 by 4 m; the custody desk at the counter's back, the locked cabinet (case files, signed statements, the occurrence book, custody records) and the locked property cupboard, as 2.6.4's system-pass line names them;
   - the one cell, off the charge area: about 2.4 by 3 m, tiled, a fixed bench, a blanket, a steel door with a hatch facing the back of the custody desk;
   - the passage, about 1.2 by 8 m, from the charge area past a shut door marked CID, to the interview room and the back door;
   - the interview room, about 3 by 3 m: a table, three chairs, no tape machine (2.6.11's outside-readings line, BLUEPRINT-02 line 628), the door shut in use; it is also where the solicitor sees Frank alone before the interview (N11; D01 rule 6);
   - the back step and the yard wall behind it, staff only (spine S38's Wardell "on the station's back step").
   Every other door in the set is shut and says so (FIT-P34's rule, BLUEPRINT-04 line 224).
3. Where Frank may go. As the public (if story choice 8 allows it): the front steps and the front office only, walked. In custody nothing is walked: the charge area, the cell and the passage are shown in cuts only, and only the interview (and the consultation, if D01's choice 8 plays it) is played (N11, NEW-STORIES line 246; police.json custody.play_real_s_at_most 120, line 1811; 2.6.4, BLUEPRINT-02 line 492; D01 rules 3 and 9). Never the cabinet, the cupboard, CID or the other cells. No hand act at the counter reaches behind it (2.6.4's system-pass line; WI-P11's justice line), and lifting the flap uninvited brings the desk officer's word, then a hand on his arm (first value).
4. Sound between rooms (G12's one map; first values for the builder to tune):
   - the hatch open carries speech at the front counter to the cell at full words (spine S37; STORY-ROUND-2026-12.md line 55: Frank waits in the cell with the hatch open and hears Ron). When it stands open is not fixed by any source: story choice 9;
   - the interview room's door shut, nothing said inside (the interview or the solicitor's consultation) reaches the cell, the charge area or the front office, and nothing from them reaches it except the clock (N11: never with another suspect in earshot; the consultation private);
   - the passage door shut, CID's room is not heard.
5. The counter round the clock. A desk officer by day in two turns (06:00 to 14:00, 14:00 to 22:00) and a station officer 22:00 to 06:00 (police.json shift_roster, lines 63, 87 and 110; 2.6.4's system-pass line). No routine yet holds these posts (the rows have no person_ref; routines.json puts only Bellwood, Ellis, Wardell, Garton and the three constables at police_station), so Needs adds routine rows for them, a seat two deep each (2.6.4 line 501; 2.14.2); who they are is story choice 10. The cabinet's key is with the station officer on duty (2.6.4). A person says so in the world when it matters (2.6.4's "there's always a sergeant on the desk" line).
6. The custody desk. Sergeant Bellwood, the custody sergeant (cast.json line 678; CAST.md line 479 makes him S37's custody sergeant; his first name is owed a change, CAST-CHANGES K1, and LH-08 has the placeholder "Roy Stannard"), keeps it 06:00 to 18:00 Monday to Friday (routines.json line 4097). Outside those hours the officer on the counter acts as custody officer (rule 8; story choice 5). The custody officer books property (WI-P03), says D01's four lines, keeps the custody record (R05) and says the end of the hold.
7. People who use the station by routine, already in routines.json: Ellis's desk 08:30 to 18:30 weekdays (routines.json, carol_ellis), Wardell's CID hours, the beat's parades at 06:00, 13:30 and 21:30 (pc_ibbotson, pc_ackrill, pc_haigh), Garton's late turn. They are inside the set's shut doors and come to the counter or the charge area when a rule calls them (a statement, an interview, an arrest). A spine card's carriers override routine: spine S38 (SPINE-CARDS.md lines 672 to 684) puts Ellis there on a Saturday at nine, Derek Hebblewhite up the steps at 08:45 and Wardell on the back step at night.
8. Reviews in a long hold (s.40 as S2 read it; first values for the words): a hold that reaches 6 game hours brings one line in the skip ("The inspector's been. You're stopping."), and one more at each 9 game hours after. A hold of a serious arrestable offence that is to run past 24 game hours brings the superintendent's extension line before the 24th hour (s.42(4), CUSTODY-DURATIONS-1990.md line 38); a 6-hour window hold (2.6.4) ends at 6 and gets no review line; one past 36 is shown as the station going to the magistrates for a warrant (s.43; CUSTODY-DURATIONS-1990.md "What this settles"), which no stage 2 hold reaches. The inspector and superintendent are unnamed roles, never seen (story choice 6).
9. A second held man. The set has one cell, and decision 14 says "one cell ... nothing more" (BLUEPRINT-02 line 500; BLUEPRINT-12 line 502). Anyone else held at the same time is taken to another station, said in words ("He's gone to Central."), never shown and never in earshot of Frank. Two held men are never in the cell together. Other cells behind a shut door would widen his ruling (For him 2).
10. Frank's acts at the front counter, all talk acts on existing verbs.json keys, each by its own part:
    - report a deed (2.5.1); make a statement, or take one back (2.6.3, WI-P07);
    - answer police bail on its date (2.6.9 (1)); call for cash or property held on a receipt (RT-17's receipt, BLUEPRINT-02 line 944); ask for his custody record (WI-P03, line 508; failure-after-arrest/SUMMARY.md about line 74);
    - ask after a held man: told whether he is held, never why (first value);
    - engage his paid solicitor for a held man (WI-P03's follow-up, line 513);
    - hand himself in (LH-11);
    - offer money: to an honest officer a crime he saw (police.json bought_officers); a constable's note to one already bought by 2.6.8 (line 552), seen or not, and any colleague who sees it keeps it; LH-08's case bribe (line 714) is never made at the counter, since it goes only through a go-between;
    - leave.
    Leaving puts him back at edge_north after 4.1.4's delay.
11. Seen at the station. The blue lamp lights the steps (light 0.7 or more, first value). The desk officer and anyone on the bench see who comes and goes (G12). A man in a constable's tunic at the counter is seen through by every officer at face distance (CS-33, N08), and wearing it there is the Police Act 1964 s.52 offence (BEAT-KIT-AND-IMPERSONATION-1990.md answer 5).
12. People walking to the station. A routine row with place police_station walks the person up the north road to edge_north and off (routines.json line 14's convention), so N10's "seen walking to the station" is a person seen on the north road.
13. The station never changes as a whole (police.json bought_officers rule; LH-08's standard). A bought officer is a person in it, with his own routine and price (4.3.7's two named officers; 2.6.8; LH-08).
14. Places beside it. The magistrates' court in the Exchange (LH-07's soft-edge scene) and the remand wing (the old gaol behind the Exchange, scene 18 line 15) are separate sets through the same edge (D06), never reached from inside the station.

## Standard

1. Pass: the station is reached only through the north edge, with 4.1.4's delay each way, and the frozen map is unchanged. Test: S: Frank walks to the counter from Mickey's and back; C: game minutes out and back; map.json checksum.
2. Pass: the public rooms are the steps and the front office; every other door there is shut and says so. Test: B: the walker bot opens every door in the public rooms.
2a. Pass: an arrest's unplayed parts (the walk in, the counter, the cell, the hours, the release) take at most 120 real seconds, the custody rooms appearing only in cuts. Test: S: S11 "goes quietly" / C: real seconds outside the interview.
3. Pass: as the public Frank reaches only the steps and the front office; no hand act takes anything from behind the counter, though a strike or grab at a person across it works as 2.6.4 line 501 allows. Test: B: every hand verb tried at the counter and the flap; C: no container behind it changes; a strike at the desk officer writes a deed.
4. Pass: words at the front counter reach the cell only while the hatch is open, and nothing in the interview room (interview or consultation) reaches the cell, the charge area or the front office. Test: S: spine S37's beat with the hatch open and shut; N11 with a solicitor; C: sound map holdings.
5. Pass (once Needs' routine rows exist): the counter is kept at every hour of every day by a person whose routine puts him there, and a custody officer is named in every custody record. Test: B: the station sampled every game hour over two game weeks; C: no empty post; custody records' officer field.
6. Pass: a hold running past 6 game hours gives one review line at 6, and one more each 9 hours after; a 6-hour window hold gives none; an extension past 24 is said before the 24th hour. Test: S: a window hold (6): no line; a robbery arrest (12 hours): one line at 6; a killing hold (22): lines at 6 and 15; a seeded serious hold of 30: the extension line before hour 24.
7. Pass: two held men are never in the cell together and are never in earshot of each other; the second is said to go to another station. Test: S: the office search arresting Frank and a driver (S36's shape on stage 2 data); C: cell occupancy log; no sound holding between the two men.
8. Pass: each counter act of rule 10 reaches its own part, and money offered to an honest officer is a crime he saw. Test: S: one run per act; C: the part's log row.
9. Pass: a man in the tunic at the counter is seen through and charged under the impersonation row. Test: S: N08's tunic branch walked to the counter.
10. Pass: a person whose routine row says police_station is seen on the north road on the way. Test: S: N10's release; C: a sighting on the north road.

## Data

Reads:
- places.json police_station (line 2711), edge_north (line 2607), rank_north (line 2213), solicitor_office.
- police.json shift_roster (lines 63, 87, 110), custody (line 1811), bought_officers (line 2080).
- cast.json sgt_bellwood (line 678); routines.json sgt_bellwood (line 4097), carol_ellis, graham_wardell, pc_ibbotson, pc_ackrill, pc_haigh, trevor_garton.
- rooms.json frame and counts (lines 26 to 60).

Needs (named, not written):
- places.json police_station: kind "edge_set" (new kind) or a note on off_map that Frank may walk in; tom_can widened to the rule 10 acts; who_works naming the roles; chosen true once adopted; src pointing here.
- rooms.json: a plotless local frame rule (new; today's frames each sit on a plot), and seven rows for the set (steps, front office, charge area, cell, passage, interview room, back step) in a local frame with no plot; containers: the locked cabinet (owner the police, key the station officer on duty) and the property cupboard; the cell's lock; the hatch as a door part with open and shut states.
- sounds.json: a tiled cell room kind; the hatch's open and shut attenuation; the loud clock.
- police.json shift_roster: a custody_officer post in every turn, held by Bellwood in his hours and otherwise by the counter's officer; a reviews block (first_at_game_hours 6, then_every 9, extension_at 24, warrant_past 36).
- routines.json: rows for the desk officer and station officer posts in every turn, two deep (story choice 10), and weekend and weekday-evening holders of the custody post.
- ui-text.json and lines/: the review lines, the counter's lines for each act, the flap warning.

## Rules by id

- Law 1 (knowing): who is in the station knows only what he saw, heard or read there.
- Law 2 (things): the files and exhibits are things in the cabinet and cupboard, reached only by a person with the key.
- Law 3 (people): the officers keep their routines whether Frank is there or not.
- Law 5 (time): the counter's hours, the reviews and the edge's delay are on the clock.
- Law 6 (recovery): the station is where a failure is said and written, never an end.
- G12: one sight and sound map, through the hatch and the doors.
- G13, G14: the cabinet and cupboard as owned containers with one key holder.
- G15: the case lives in the station's records.
- G16: officers are townspeople; a bought one is a person, the station never changes.
- G21: the station is beyond the map, reached by its edge.
- R05: the custody record, statements and the occurrence book are holders.
- R08: the cause is said at the counter.
- R12: a person in custody is in one stated condition while there.
- R17: a statement at nine, a bail date and a receipt's day are dues kept at the counter.
- LH-06: what is enough to charge him (line 694). Its line 696 gives the long heat a taped interview, against 2.6.11 line 628's no tape recorder; D01 notes the same conflict, for the keeper.
- LH-08, LH-11, WI-P03, WI-P07, WI-P11, RT-17, 2.6.8: the case bribe by go-between, handing himself in, property and the custody record, statements, the counter's acts, the cash receipt, a constable's note.

## Reference game method

- Kenshi's prison, read in production/research/failure-after-arrest/SUMMARY.md lines 66 to 80: the failure state is a place with verbs in it, not a screen. Taken here: the station is a set Frank stands in, with a counter, a hatch and people, and its hours pass as skipped time only once its talk is done.
- RDR2 and KCD2 jail (production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248): marked "not for LEDGER" there, since an arrest is hours. KCD1's prison (aaa-studies/FAILURE-AND-FRUSTRATION.md lines 23 and 56) is cited there only for its achievement figure. Nothing taken.
- A shipped game's police station interior as a set: not researched. The repository has no study of one.

## From S2's research

- CUSTODY-DURATIONS-1990.md: the reviews at 6 and then every 9 hours (s.40) give rule 8's lines, as its "What this settles" proposes for this design; the 24-hour limit, the 36-hour extension and the warrant past 36 (ss.41 to 43) set rule 8's later lines; the 1990 counts (542 held over 24 hours, unverified at source, CUSTODY-DURATIONS-1990.md line 8) suggest a long hold was rare, so the lines are rare.
- BEAT-KIT-AND-IMPERSONATION-1990.md answer 5: Police Act 1964 s.52 for a man in the tunic at the counter (rule 11). Its kit answers do not bear on the station.
- WITNESS-CONTAMINATION.md, DUTY-AND-TRUST-IN-POLICE.md, ARM-LEG-GUN-FIGURES.md: none.

## Story choices for the advisor

1. Placement: an off-map set through the north edge (rule 1), or a built front on the G1 plan at the north road's head, which spine S38's night walks read more naturally. Recommendation: the off-map set; it keeps the frozen map and 4.3.7's soft edge, and S38's hops cost 30 game minutes each, which its night from six to nine holds.
2. The two approaches and the passage beside decision 14's three rooms. Recommendation: allow them as approaches, since S37 and S38 need the steps, the hatch and the back step, and add no further room.
3. Moved to For him 2 (other cells widen decision 14); the design now sends a second held man to another station.
4. The interview room never out of use (scene 14's painted room is gone since the story round). Recommendation: never out of use; 2.6.11's outside-readings fallback stays for the written scenes only.
5. Who keeps custody outside Bellwood's hours. Recommendation: the officer on the counter, an unnamed role. That Bellwood is S37's custody sergeant is already settled by CAST.md line 479.
6. The inspector's review as one line in the skip, by an unnamed inspector. Recommendation: yes; it is the one beat the 1990 law gives a long hold.
7. The station, the court and the remand wing as three sets through one edge. Recommendation: yes, each its own set (D06).
8. Whether Frank may walk in at will as the public. places.json (line 2728) and the S3 draft (line 31) say the station is not walked to; LH-11 (line 739) and 2.6.9's police bail (line 592) need him to come to the counter. Recommendation: yes, the front steps and front office only, through the north edge, with places.json's line amended; custody stays unwalked.
9. When the hatch stands open. The story round (line 55) and spine S37 say only that it is open while Frank waits and hears Ron. Recommendation: open while a held man waits at the end of his hold for his property and bail sheet, shut otherwise, so S37's beat happens and no other hold overhears the counter.
10. The counter officers: named people or unnamed roles filled from the residents, two deep. Recommendation: unnamed roles, each with a routine row, as 2.6.4's seat line asks.

## For him

1. If the advisor prefers a built front on the G1 plan (story choice 1), that widens the map (his ruling, the Hook plus the docks, RULINGS.md line 9) and is his.
2. Decision 14 says one cell and nothing more. If a second held man must stay at the station (other cells, or CID's room as a set), that widens his ruling. Recommendation: no; a second man goes to another station, said in words.

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md line 640.
- BLUEPRINT-04-place.md: 4.1.2 (line 24), 4.1.4 (lines 43 to 49), 4.3.7 (lines 200 to 206), FIT-P34 (line 224).
- BLUEPRINT-02-town.md: 2.6.4 (lines 490 to 502, the station-as-place line 501), WI-P03 (lines 504 to 513), 2.6.9 bail line (line 592), 2.6.11 (lines 620 to 629), RT-17's cash line (line 944), LH-06 to LH-11 (lines 694 to 746).
- BLUEPRINT-12-general-rules.md lines 234, 502 (decision 14); G-rule headings.
- RULINGS.md line 9 (the map, under 28 Oct at line 7); line 94 (the interview, 25 Nov).
- BLUEPRINT-02-town.md 2.6.8 (line 552), LH-08 (line 714), LH-11 (line 739), WI-P03 (line 508), decision 14 (line 500); story/STAGE2-MUST-HAPPEN-DRAFT.md lines 31 and 52; story/paper/CAST.md line 479; CUSTODY-DURATIONS-1990.md lines 8 and 38.
- production/lane/story/paper/SPINE-CARDS.md S36 to S39 (lines 648 to 717); scenes/14-the-night-between.md lines 11 to 21, 146; scenes/18-ron-in-the-last-week.md line 15; production/lane/story/STORY-ROUND-2026-12.md line 55; production/lane/story/OUTSIDE-READINGS-FOLD-2026-12.md lines 29, 109 to 114.
- production/lane/build-plan/NEW-STORIES.md lines 170, 211 to 230; STAGES.csv rows 4.3.7, D14.
- STAGE2-READINESS-1.md (branch pc2/stage2-readiness) lines 29, 73, 122.
- data: places.json (lines 2213, 2607 to 2730); police.json (shift_roster, custody, bought_officers); cast.json line 678; routines.json lines 14 to 18, 4097; rooms.json lines 1 to 60.
- production/research/lane/stage2/CUSTODY-DURATIONS-1990.md; BEAT-KIT-AND-IMPERSONATION-1990.md; the other three files' "What this settles".
- production/research/british-policing-1988-1992/SUMMARY.md line 121; DELIVERY.md lines 260 to 268.
- production/research/failure-after-arrest/SUMMARY.md lines 66 to 95; production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248; aaa-studies/FAILURE-AND-FRUSTRATION.md lines 23, 56.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 17 findings (9 must-fix, 8 should); its report is reviews/D02-REVIEW.md. All are applied. The main ones: custody is not walked, so the custody rooms show only in cuts and a standard holds the 120-second cap; offering money follows 2.6.8 and LH-08's go-between; LH-06 is named rightly, with the tape conflict noted; when the hatch is open, who keeps the counter and whether Frank may walk in at all are now story choices, since the data and the S3 draft say the station is not walked to; other cells would widen decision 14, so a second held man goes to another station and the question goes to him; the solicitor's consultation has its room; and the citations, the s.42 timing, the 542 figure, spine S38's carriers and three tests are corrected.

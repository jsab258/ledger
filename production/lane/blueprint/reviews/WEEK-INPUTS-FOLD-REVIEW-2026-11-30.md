# Week inputs fold (queue item 3): fresh review, 30 November 2026

Fresh reviewer (Opus 5.5, unseen). Checked `git diff 7e0fd570 HEAD` against Q03, the advisor's three inputs, canon and RULINGS on wip (6280faea), JAFAR-DECISIONS, CONTRADICTIONS, CHECK3-EXPERIENCE, STAGES.csv, UNREAL-NEEDS and the chapters.

## Verdict

Fail, 8 must-fixes. Most work is sound; the failures are leftovers the settlements reach and data that no longer agrees with the text, plus one passage out of order.

## Must-fixes

1. BLUEPRINT-06, 6.2 (top): the claim-builder line was split. Its second half, " It is the same builder as 3.6.6's act menu (Ledger v2 L5.4), one builder, not two; ... Law 8. Rules: G24, G29. Stage 1 ...", now sits under the "Ledger as an object" bullet, so that bullet names two laws and two stages (law 2, stage 2, then law 8, stage 1). Fix: move the half back to the end of the claim-builder bullet, so the Ledger-object bullet ends at "Stage 2 (searches and arrests take it, J2, R11)."

2. 2.6.9 and C-335 (X-4): How it works still says "there is no court scene and no prison for any lesser charge; a killing charge alone has the magistrates' scenes and remand (LH-07)", which contradicts the new line "a Customs charge follows the court rule: magistrates, remand eight days at a time". The C-335 line under 2.6.9 ("Until designed, the part stands; the need is a gap") and BLUEPRINT-11's C-335 ("Settled for now: the part stands until the design proof designs the story's need (listed as a gap)") are marked closed but still say open. Fix: How it works reads "a killing charge (LH-07) and a Customs charge (X-4) have the magistrates' scenes and remand"; strike the "until designed / settled for now" sentences from both C-335 lines.

3. Friendship (2d) leftovers. 3.1.4's "Story (24 Nov)" line still says "How the fixed rule below reads that friendship, which names only Alison or Danby, is a gap." BLUEPRINT-11's C-346 entry is not closed ("Settled for now: the part stands"), though chapter 03 says it is. BLUEPRINT-11's gap line "3.1.4: ... the fixed ending rule names only Alison or Danby for friendship. How the rule reads Ron and Sheila is not placed." still stands. Fix: answer all three with "closed 30 Nov: canon's four friends by one rule (3.2.5, RT2-04; decisions 7 and 8; CONTRADICTIONS 2d)".

4. First hour (his decision 15) leftovers. Decision 15 replaces Q12's stamps with the story lane's timing: "the debt book on Tuesday morning" and "no 60 s without a choice or control". Still standing:
   - 7.1 How it works: "the debt book at 4:30, the first choice and deed (Darren's 22 pounds: front him, take what he offers, or strike it out)". In the story lane, the debt book reaches Frank on Tuesday morning (S04) and Darren's £22 is collected Tuesday to Thursday (S05). So 7.1 now puts the debt book both at 4:30 and on Tuesday morning.
   - 4.3.2: "Sheila shows it at about minute 4:30 of the first hour, with the fare book, the locked inner door and the debt book."
   - 5.8.2: "no stretch passes 3.5 min without control" (the bar is now 60 s without a choice or control).
   - CLK-01: "play minute 7:00 reads about 21:10 and 11:30 about 00:40". These are the old ask and landing stamps; the ask is now at about minute 28 to 31.
   Fix: 7.1 drops the debt book and Darren from the first hour and names the story lane's first choice and deed within 20 minutes; cut 4.3.2's minute and debt book; change 5.8.2 to the 60 s bar; mark CLK-01's readings as the old stamps, to be recomputed on decision 15's timing (a gap).

5. E-3 ("never for good") leftovers. RT2-06 still reads "From any failed state but a revoked licence the way back is the same". data/letters-and-print.json still has the suspension letter's "A second such stop will lead to the licence being revoked." and a whole `letter_licence_revoked` letter, with src "RT2-18 (a second such stop revokes the licence for good)". Fix: RT2-06 reads "From any failed state, a suspended licence included, ..."; the letter says a second stop suspends the licence a fortnight longer with a fine; the revoked letter becomes an extension-and-fine letter with src "RT2-18 (CONTRADICTIONS E-3)".

6. 4a (Saturday 10 November) data leftovers. In timetables.json the day entry for 1990-11-05 still lists `bonfire_night_bonfire` and `bonfire_night_display`, and the 1990-11-10 day entry does not list them. Only the event records moved, so the calendar says two different dates. places.json `bonfire_ground` ("Mon 5 Nov, 18:30 to 22:00"; "dated evening of Monday 5 November") and `fireworks_quay` ("Mon 5 Nov"; "evening of Monday 5 November") also still say Monday, and so do crowd.json's two bonfire crowd events ("days": "5 Nov 1990"; src "Mon 5 Nov"). The validator does not catch this. Fix: move both events into the 1990-11-10 day entry and change every one of these strings to Saturday 10 November.

7. X-1 (one tin) data: rooms.json still builds a second tin in the flat. Its lines read "a tin under the floorboards by the bed (Tom's own stash)", "RULINGS 4.3.2 (tin under the floorboards)" and "Both are built (office tin = night money; flat tin = Tom's own stash)". 4.3.2 now says "the one tin is at the office". Fix: make it a loose floorboard (a hiding place, G14) with no tin, and write Frank for Tom in those notes.

8. Quay Street lamps (the queue row): foundation/FOUNDATION.md's lamp table still reads "Quay Street | 4 | about 12.5 m, alternating sides | ... the data is stale", and light-weather.json's `gap_note` still reasons from "mid-gap between lamps 10 m apart". Fix: the table row reads 2 columns, about 34 m apart, corrected 30 Nov; the gap note is recomputed or marked as the old layout, with the mid-gap now about 17 m.

## Should-fixes

- combat/RULINGS-TO-REVISIT.md R6 ("His design stands in COMBAT-SYSTEM.md") and combat/SUMMARY.md still keep the bill, though CS-15 now says it answers R6. Mark R6 answered.
- coverage.json and PARTS-TREE.json: 4.8 still "never sunshine".
- BLUEPRINT-11's 7.1 and 2.4.4 gap lines, tune.json's "play minute 11:30" note, 2.8.1's source "ONE-SHOT-PROMPT 4 (5:30)": note decision 15 replaces them.
- night_between.json: the bond condition sits inside the "let it stand" option, while the other two options still assume Ron walked in. Put the condition on the step's entry: with no bond, the line falls on Frank and there is no choice to make.
- 3.6.8 says talk "on the move" offers suggested lines only, which covers walking too. RT2-20's added sentence speaks only of a moving car. Say which is meant for walking talk.
- 1.3.9's X-34 line calls S01 to S09 "the first week's fights"; they are the first hour and evening.
- 9.5: "offline as well as online" and "a style that cannot reach its endings by pad fails the stage" go a little past the pad ruling. Mark them as the worker's choice.
- 3.2.5's opening still names only Alison or Danby before "four friends".
- The GTA VI ids GV1 to GV9 sit beside the existing parts GV-01 to GV-06 (GV7 is written inside GV-01). Rename them (for example GTA-1 to GTA-9) so the two are not confused.
- GV7 "a van taken or hired": name the place a van is hired from on the map, or drop "hired" (no new places, decision 19). GV4's "dock office" should name the harbour office (3 Dock Road), not the Widow's dock office.

## Checked and sound

- Hospital (CONTRADICTIONS 5 wording, stitches kept, R14, C-352, X-34 in 1.3.9, CS-15, 7.11) and fog (CS-12, 2.2.3, 4.1.1, R21, M358; fog_density kept) are done.
- The look ruling (RULINGS on wip, 5 Oct as amended 30 Nov) is in 2.1.4, 4.8, 5.3.3, 5.4.1, 5.4.2: same wetness value, the sun held fixed (7 Oct), nights within 1 Oct's pools, figures marked chosen; the three finish views are noted for item 14; advisor 411 is recorded and matches the premortem's option (a).
- Pad: 3.6.6 and 6.7 carry the ruling; 9.5 and the three finish lines carry the pad run; the freeze is in 3.6.8 (3.6.7 is the AI notice, so 3.6.8 is right), 6.7, 7.11; X-35 matches its source. Speech is in 3.6.8 and 5.6; C13 was already deferred.
- 1a, 1b, 2a, 2b, 2c, 2e, 4b, 4c and item 7's lines 1 to 3, 5 to 9 and 12 to 17 carry the settled meaning (canon on wip already holds items 12 to 14). 2.7.12 is untouched; no content rule or police ruling is broken.
- GTA VI's nine: each has a part, a pass, a law and rules, and a decision 16 judgement; the stages match STAGES.csv and the bands match UNREAL-NEEDS; one box in the cab boot, no minigames, no real programme, adults only, no GTA VI story.
- validate_data.py: 338 passed, 0 failed; check_map.py: 187 passed, 0 failed. Quay Street's columns stand 34 m apart (y 11.5, 45.5), 91 in all.
- Style: sound.

## Re-check (f7e12c5c, 30 Nov)

Read `git diff 10ec3c83 f7e12c5c` at the source and ran both checks again: validate_data.py 338 passed, 0 failed; check_map.py 187 passed, 0 failed, the same 2 old warnings.

Settled, with the meaning right:
- 1: the claim-builder line in 6.2 is whole again, and the Ledger-object line ends at its own law and stage.
- 2: 2.6.9 gives the magistrates and remand to the killing and Customs charges, and both C-335 notes now read as closed history.
- 3 (partly): 3.1.4's story line and the gap line are answered, and C-346 carries "closed 30 Nov".
- 4: the debt book and Darren are out of 7.1's first hour. 4.3.2 puts the debt book on Tuesday morning, 5.8.2 has the 60 s bar, and CLK-01 withdraws 7:00 and 11:30 and points to the stage 1 lint (BUILD-PLAN section 2, line 4, which exists).
- 5: RT2-06 and both licence letters now say a fortnight longer and a fine. `letter_licence_revoked` keeps its id, with its body and source changed.
- 6: timetables.json puts both events in the 1990-11-10 day entry and takes them out of 1990-11-05. places.json and crowd.json say Saturday 10 November. No display-day "5 Nov" is left in the data.
- 7: rooms.json's flat item is a `loose_floorboard` with `prompt.floorboard` (defined in the prompts list), and its container is a `hiding_place`. Its notes say one tin, at the office, and "Tom" is gone from them. `prompt.tin` still serves the other tins.
- 8: FOUNDATION's table reads 2 columns about 34 m apart, and the gap note is marked as written for the old layout.
- Should-fixes taken: R6 answered, walking talk made clear, GV4 names the Harbour Board's office, GV7 says "borrowed", and 9.5's additions now cite their bases.

Still open (must-fix):
- A. New fault, data/jobs/night_between.json. The step's verb says that with no bond, or with Ron dead, "only the first two ways are open". Those two ways are "sign first ... (Ron walks ...)" and "the brief ... argues Ron out as a messenger, or DC Wardell loses the statement"; both assume Ron walked in and made a statement. The arrest step still says "through the wall, Ron has offered a statement" whatever the bond. So with no bond the data offers ways that rescue Ron, where decision 12 says the line falls on Frank himself, with no stand-in. Fix: make Ron's statement in the arrest step depend on the bond. Give the no-bond case its own plain outcome: Frank is charged on the line himself, with the consequences of "sign first" (bail to the end, the licence suspended a fortnight, a post lost) and no Ron. Name any brief or bribe left open there as one against Frank's own charge, or offer none. Apply the same change in jobs_src.py.
- B. Leftover, BLUEPRINT-11 C-346. The entry is marked "closed 30 Nov" but still ends "Settled for now: the part stands until the design proof designs the story's need (listed as a gap)". This is the same two-voices fault fixed in C-335. Fix: reword that sentence as closed history, as C-335 now reads.

New should-fix: the extension letter's `{fine}` has no amount set anywhere (RT2-18 says only "a fine"). Note it as an open point for the economy pass (item 4b).

Final verdict: fail, 2 must-fixes open (A and B). Both are small. Once they are made as described, the item passes without another full review.

## Second re-check (working tree, 30 Nov)

- A, settled. In night_between.json and jobs_src.py, which agree word for word, Ron's statement in the arrest step now depends on the bond. The before_nine verb gives the no-bond or Ron-dead case its own outcome: no statement, no stand-in, no choice at nine, and the line falls on Frank himself (charged, on bail to the end, the licence suspended a fortnight, a post lost), as decision 12 says. All three keys are marked "bond holds", so the three-key build rule holds.
- B, settled. C-346's last sentence now reads as closed history, as C-335 does.
- Checks: night_between.json parses; validate_data.py 338 passed, 0 failed; check_map.py 187 passed, 0 failed; check_wave2.py reports no fails.
- Nothing new is broken. One nit, not a must-fix: the step's spoken line ("Saying's nowt, boss ...") is Ron's, so the bond case is the only one where it can play.

Final verdict: pass.

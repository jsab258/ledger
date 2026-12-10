# D01 The arrest interview: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gap it closes: BLUEPRINT-11-conflicts-and-gaps.md line 1222 (2.6.11: the solicitor's advice, alibis checked against witnesses and a crewman's confession have no designed steps). It also answers the clash STAGE2-READINESS-1 names in its N11 row (line 54, "gap 4"): 2.6.4's "under 2 real minutes" against the played interview of RULINGS 25 November (RULINGS.md line 94). STAGE2-READINESS-1 gap 6 (line 122) lists this design first.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. PACE Codes C and E as they stood in 1990 were not read. The caution's period words are 2.6.11's (BLUEPRINT-02 line 626, from a Statewatch note). Whether an officer told the solicitor what the case held before the interview, and in how much detail, is unconfirmed.
2. Legal privilege and the solicitor's conduct rule (he would not put forward an account he knew to be false) are stated here as game rules; the 1990 sources for both are unread, unconfirmed.
3. NEW-STORIES.md line 252 rests N11 on "CS-30's alibi line": CS-30 (BLUEPRINT-01 line 529) says "an alibi is a claim by another person". The alibi steps below rest on it, with 2.6.11's weighing line (BLUEPRINT-02 line 626), LH-03's alibi line (line 669) and WI-P07's "a case asks again" line (line 488).
4. LH-06 (BLUEPRINT-02 line 696) says the long heat's interview is taped; 2.6.11's outside-readings line (line 628) gives the station no tape recorder. This file follows 2.6.11, the later line; the conflict is for the keeper.
5. STAGE2-READINESS-1 is not in this checkout. It was read from branch pc2/stage2-readiness by git show (lines 54, 73, 122).
6. First values, all marked below: the interviewer's line, the question and exchange caps, the solicitor's waits, the advice table, the reading pace for the timing bot, the owning-up hours where no row exists, the provocation step down and the alibi giver's lie threshold.
7. No player has played an interview. TALK-AS-PLAY.md line 16 says no source gives the length of an exchange for its four games, so every real-time figure here is a guess for the first build to measure; TALK-11 (line 80) sets the pace measure the timing bot follows.

## The part

Extends 2.6.11 The arrest interview (BLUEPRINT-02 line 620, status ruled). It proposes no new part id. It adds the designed steps 2.6.11 lacks, and amends three neighbours:
- 2.6.4 Custody as hours (line 490) and 7.9 Failure without reload (BLUEPRINT-07 line 217): their 2-minute bar becomes a bar on unplayed time, with the interview capped by exchanges (rule 9).
- WI-P03 (BLUEPRINT-02 line 504): the solicitor's advice gets its table (rule 6).
- police.json custody (data line 1811): new fields (Data).

Stories it serves:
- S11 Statement, arrest and the officer at the spot (ONE-SHOT-PROMPT.md line 234; re-derived in production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md line 60, whose line 74 leaves the interview to N11 and to this job).
- N11 The interview (production/lane/build-plan/NEW-STORIES.md line 230): all five branches.
- S24 DS Ellis and her four stages (ONE-SHOT-PROMPT.md line 436): a signed admission or a caught lie is a signed record that lifts her stage (RT-13's justice line, BLUEPRINT-02 line 640).
- N14 The cause is said (NEW-STORIES.md line 293): the custody sergeant and the interviewer say why, in the records' terms.
- N15 The talker, by pad alone (line 306): every interview act is reachable from suggested lines.
- Later stages read the same machine: LH-06 and LH-11 (stage 3), and the night between's statement under caution (spine S37, S38).

## How it works

1. Every arrest of Frank that reaches the station plays one interview, in the station's one interview room (his decision 14, BLUEPRINT-12 line 502; D02's room), or, when the room is out of use (painted), elsewhere in the custody area, never the public front office (2.6.11's readings line, BLUEPRINT-02 line 628). Handing himself in (LH-11, line 741) goes straight to it with a solicitor. No other suspect is in earshot (N11's Must happen, NEW-STORIES line 241); present are the interviewer, a second officer if the post allows, and his solicitor if he asked for one, who sits in (WI-P03's follow-up, line 513).
2. Who interviews (first value): RULINGS.md line 94 and 2.6.11 (line 622) name Ellis, or a constable for lesser deeds. A deed of 0.5 or more on 2.5.2's seriousness scale (BLUEPRINT-02 line 363: damage 0.3, assault 0.5, wounding 0.7) is Ellis's on her hours (08:30 to 18:30 weekdays, police.json line 116). Out of her hours she comes out for a body or a detective's crime (police.json ellis.comes_for); any other deed of 0.5 or more arrested out of CID's hours is interviewed by the station's night sergeant inside the row's hours, so no hold runs past its row or past 24 hours waiting for CID (first value). Whether DC Wardell stands in for Ellis is story choice 2. A deed under 0.5 is interviewed by the arresting officer.
3. At the counter, before the cell (unplayed, inside the 2-minute bar): the custody sergeant says four things in plain words. Why he is held, in the terms the case's records hold (R08; RT-13's cause line). That a solicitor is free and he may see one privately at any time (PACE s.58 as 2.6.11 reads it). That one person may be told where he is (PACE s.56, WI-P03). The caution in its period words (2.6.11). Property is booked by WI-P03 and RT-17's one cash rule.
4. The counter offers three suggested lines and no more: ask for the solicitor now; have someone told (a person Frank knows by name, who then holds where he is, law 1); neither. Typed lines read as one of these or as nothing (R20).
5. The solicitor's wait (first values): the duty solicitor comes 2 game hours after the ask by day (08:00 to 18:00) and 3 at night; Frank's paid solicitor (WI-P03) comes in the same time. A paid solicitor needs clean money (his decision 3, helper/JAFAR-DECISIONS-28-29-NOV.md line 9: the solicitor is a purchase with paper; law 4). The wait is said in words ("Your solicitor's on his way. Couple of hours.") and passes as custody hours. Asked during the interview, the officer suspends it with the time said, and it resumes after the consultation.
6. The consultation (played standing talk, at most 4 exchanges, first value; N11, line 246, has only the interview played, so a played consultation is story choice 8). In the interview room, door shut, nobody else. The solicitor first says what the officer has disclosed: the kinds of record the case holds (a signed statement, a find, an officer's own sighting), never a witness's name before her statement is put (RT-13's cause line; first value: kinds, not contents). He then asks what happened. Frank's answer is a telling the solicitor holds under privilege: he never tells the police (R02, a game rule), and tells others only as WI-P03's broken-confidence line allows. His advice is one line from this table (first values), read from the records he was told and what Frank told him:
   - (a) Frank says he did it, and the case holds two or more distinct seers or a linked find for it: "Own up. It'll go easier." Owning up lowers the hours (rule 10) and, where the row allows, brings a caution.
   - (b) Frank says he did it, and the case holds one seer and no find: "Say nothing. Let them prove it."
   - (c) Frank says he did not, and names where he was and someone who can say so: "Tell them where you were, and who with."
   - (d) Frank says he did not, with nobody to back it: "Tell them you weren't there. Then say nothing."
   - (e) Frank says the other man started it: "Tell them that. If anybody saw it, it helps."
   - (f) Frank tells him nothing: "Then say nothing, and we'll see what they've got."
   He never advises an account Frank has told him is false (a game rule). Frank may ignore the advice; nothing reads whether he followed it. The paid and duty solicitors give the same advice and come in the same time; they differ only by WI-P03's one stated way (line 506), which has two parts: the hours of any holding a quarter shorter, and one weak witness at a committal counting at half.
7. The interview (played standing talk). The clock is frozen save RT2-20's 15 game seconds an exchange (BLUEPRINT-07 line 317). The officer writes; no tape. The order is fixed, so two runs from one save match (law 5):
   - (i) Opening: the time, who is present, the caution again (one exchange).
   - (ii) Where he was at the deed's time, from the deed's slots in its records.
   - (iii) Each signed record put to him by kind, one per question ("We've a signed statement from someone who saw you at the grocer's window at ten past eleven"); a witness is named only when her statement is put (RT-13).
   - (iv) Each linked find put to him by kind.
   - (v) Each unsigned lead steers one question and is never stated as fact ("Were you on the quay that night?"), per 2.6.11.
   - (vi) The trade, where 2.6.9's follow-up line (BLUEPRINT-02 line 596) offers it (stage 3; not offered in stage 2).
   - (vii) Closing: "Is there anything you want to tell me?"
   One cap counts every exchange of every kind (the opening, each question, each caught-lie put-back, each suspension, the summary and the closing): at most 10 (first value). Questions fill what the opening, the closing and any put-backs leave; records not reached are put in one summary line before the closing.
8. Frank's acts. Each line is one act (R20), mapped to verbs.json's talk keys with no new key: silence (talk-refuse; written "made no reply"), the solicitor (talk-ask; suspends; open throughout, since PACE s.58 consultation is at any time, 2.6.11 lines 622 and 626), a denial or a claim of where, when and with whom (talk-claim), blame of another (talk-claim), an admission (talk-claim with Frank as actor), money offered (talk-offer: a crime an honest officer saw, police.json bought_officers line), a threat (talk-threaten: a deed that joins the case). Leaving is not offered. The suggested lines always include "No comment.", the solicitor line while open, a denial, one true account built from Frank's own holdings of that hour, and one false account built from a place and a person in his Ledger's day (RULINGS 25 November: each act reachable from suggested lines; law 8).
9. The real-time bar (first values). The unplayed parts of an arrest (the walk to the car, the counter, the skipped hours, the release at the counter) stay under 2 real minutes, as 2.6.4 and police.json custody.play_real_s_at_most say. The interview is capped at 10 exchanges and the consultation at 4. A timing bot picking suggested lines at 12 real seconds an exchange (first value; TALK-11's pace measure) finishes the interview in at most 2 real minutes and the consultation in under 1, so a whole arrest with a solicitor stays under 5 real minutes. All silence takes under 90 real seconds. This is a recommendation (story choice 1), and the S3 draft agrees: its line 74 hands the gap to this job, and its story choice 3 (line 77) recommends the same split.
10. The hours. The custody row's hours (police.json custody.rows) are the whole hold; the waits and the 15-second exchanges pass inside them. A wait that would end after the row's hours extends the hold to the solicitor's arrival plus the interview (first value), never past 24 game hours without a charge for a deed under the serious line (PACE s.41, CUSTODY-DURATIONS-1990.md answer 1). Owning up takes the owned-up row where one exists (damage: 2 hours); where none exists, three quarters of the row's hours (first value), so owning up always costs fewer hours (N11). Each further deed joined to the case adds custody.one_case_adds_game_hours (2). The order is: the row (or the owned-up row), plus joined deeds, then the paid solicitor's quarter off, then any wait extension.
11. Weighing. Each claim is weighed by 2.6.11's count (caught, supported, disputed, standing; BLUEPRINT-02 line 626). A caught claim is put to him at once, naming the record's kind ("That's not what we've got, Frank."), and joins the case (RT-13) as a lie found out (B.3).
12. The end, read after the interview from the case's records only (2.6.9; LH-06 for a killing), said at the counter and written in the Ledger:
    - An admission supported or standing: a caution where the row's ends allow it (police.json: damage first offence, refused stop); otherwise charged.
    - Silence, or a claim caught, with the founding record standing: charged on that record alone (N11: "the end follows what the statement alone holds"). Silence adds nothing against him.
    - A claim disputed, or a standing claim naming a person not yet asked: police bail pending inquiries (2.6.9's justice line (1)); the case reads again when a new piece comes (WI-P07's follow-up, line 488).
    - A claim supported: the matter is lowered by 2.6.4's rows (2.6.11, line 626); released without charge with the no-further-action letter by 2.6.9 (3) where nothing is left standing (an extension of 2.6.11, first value).
    - Provocation supported (a signed record holds the other man swung first): the matter is lowered one row (first value: a wounding read as an assault, 8 hours to 6, the assault's 6 being police.json's chosen value that CUSTODY-DURATIONS-1990.md line 62 leaves to the advisor).
    - A caution in the last 28 days means a charge, not a second caution (2.6.9's follow-up on the record that follows him, GS188); a charged man is bailed to court by 2.6.9's follow-up (1).
13. The alibi check. A claim naming a person writes that person on to_ask (2.6.10's line, BLUEPRINT-02 line 612); the knock is the next weekday at his routine place. The officer's ask carries the claim's content ("He says he was with you at the caff till eleven. Was he?"), so the person holds that Frank named him. He answers by R02 from his holdings and temper:
    - he was with Frank: he backs it and signs, a signed record for Frank's side, one more seer by R03;
    - he was not, and his regard for or fear of Frank outweighs his law dial (2.14; the weights are the people pass's, first values owed): he backs it falsely and signs, a false signed statement of his own (2.5.2), which he holds as a deed;
    - he was not, and will not lie: he signs that he was not; Frank's claim is caught, put to him if still held, otherwise held by the case and put at the next contact.
    The person tells Frank he was asked by 2.4.1's disclosure rule (N11: "They asked me where you were"). A paid alibi counts for Frank until the case holds the payment (LH-09's follow-up, line 728).
14. A coached alibi. If Frank reached the alibi giver before the officer and told him the hour, the telling is a deed the giver holds. A giver who was with Frank but unsure of the hour takes Frank's hour as his own when his own confidence in it is under 0.5 (first value; 2.3.2's follow-up, as WITNESS-CONTAMINATION.md supports second hand). A giver who was not there still knows he was not; rule 13 decides. If the case later holds the coaching (a seen telling, or one told to an officer), it is a deed against justice (2.5.2) and his backing counts nothing, and the interference adds one point to the count, as LH-09's follow-up (line 728) reads a paid witness.
15. Blaming another. "Lee swung first" or "It was him" is a claim weighed by rule 11. The man named goes on to_ask. When the claim is about an encounter the two men shared, the ask carries its content, so he holds that Frank said it (first value; this reconciles N11's "a man he named hears of it and says so to his face" with 2.6.11's "holds that the police asked about him, not who named him", which stays the rule when the claim is about a deed he was not part of). He says so to Frank's face at their next meeting by his temper (G01, G10).
16. A crewman's confession. Any man of Frank's held (a driver, a crewman, a friend) sits the same interview unplayed, resolved by the next game morning. His line at each question follows, in order: his loyalty, already lowered by BLUEPRINT-02 line 1525's rule if neither solicitor nor household money came; silence while his nerve holds (2.11.2) and no trade is offered; the trade weighed by 2.6.9's follow-up line (never taken by Mickey's people against one of their own, RULINGS.md line 103); owning Frank's deed only if Frank asked him to (1.7.2's ask) or his regard for Frank is at the top of its range (first value 0.9), weighed by 2.6.11's admission line (BLUEPRINT-02 line 629); naming Frank as a statement only if he saw the deed, otherwise a lead (line 1520). Frank learns of it only through the man (disclosure rule, may lie, R02), his solicitor (only what the man asks to be passed, WI-P03), Pauline's radio within the game hour for a driver's arrest (BLUEPRINT-02 line 1520), or a charge put to him in his own interview by its record's kind. Loyalty falls by line 1525's rule only after the man's first interview has passed unmet. No interview of another man is played or overheard.
17. The interview record. The officer's written record (R05) is read to Frank at the end and he is asked to sign it (period practice, unconfirmed). Signing an admission makes it a signed record (LH-06's admission, 2.6.11). Refusing to sign is noted and costs nothing (law 6).
18. The officer's lines are held to the records by the claim check (R20; 2.6.11's standard): no line states a fact no signed record or find holds; asked what she has, she says that and no more (N11).

## Standard

1. Pass: every arrest of Frank that reaches the station plays one interview, in the interview room or, when it is out of use, elsewhere in the custody area, with no other suspect in earshot and his solicitor present if asked for. Test: S: N11's five branches from "S08 after", and one with the room painted; C: the sound map log shows no held suspect within hearing; the room used.
2. Pass: the interviewer never states a fact no signed record or find holds. Test: C: the claim check over every interviewer line in the five N11 runs and S11's three.
3. Pass: silence is open at every question, writes only "made no reply", and changes no weighing. Test: S: N11 branch 1; C: the case table before and after the interview is identical, save the "made no reply" lines.
4. Pass: the counter says the four things before the cell, in the period caution's words. Test: S: S11 "goes quietly"; C: the four lines logged in order.
5. Pass: the solicitor comes after the stated wait, sees Frank alone, and gives exactly one advice line, the one the table's row selects. Test: S: six seeded saves, one per row (a) to (f); C: advice line id against the table.
6. Pass: the solicitor never repeats to the police what Frank told him. Test: C: no police holding has an origin in a consultation.
7. Pass: the unplayed parts of an arrest stay under 120 real seconds; the interview takes at most 10 exchanges of every kind and the consultation at most 4; all silence takes under 90 real seconds. Test: S: the timing bot at 12 s an exchange over S11 and N11, and an all-silence run; C: real seconds and exchanges by phase.
8. Pass: the custody row's hours are the whole hold, except where a wait extends it by rule 10, and owning up always costs fewer hours. Test: S: S11 window quiet (6) and owned (2); N11 owned against N11 silent; C: the hold's hours against the rows.
9. Pass: an alibi naming a person brings a knock the next weekday, the person answers by rule 13, and tells Frank he was asked. Test: S: N11 branch 3 with Darren truly there, Darren absent and loyal, Darren absent and unwilling; C: Darren's signed record and his line to Frank.
10. Pass: a coached alibi giver unsure of the hour takes Frank's hour; a giver who was not there does not become sure he was. Test: S: two seeded saves; C: the giver's hour slot and its origin.
11. Pass: the man Frank blames for a shared encounter says so to his face; a man blamed for a deed he was not part of learns only that the police asked. Test: S: N11 branch 4 (Lee); a second save blaming a stranger; C: Lee's holding that Frank named him and his line; the stranger's holding that the police asked, with no namer.
12. Pass: a held crewman's interview resolves by the next morning by rule 16's order, and Frank learns of it only by its three routes. Test: S: a seeded arrest of a driver with and without the solicitor sent; C: the order of checks logged; no Frank holding without a route.
13. Pass: the same save and the same lines give the same interview and the same end. Test: S: every run above twice (law 5).

## Data

Reads:
- police.json custody (line 1811): rows, never_twice_for_one_deed, duty_solicitor_free, play_real_s_at_most, one_case_adds_game_hours; shift_roster cid (line 116); ellis.comes_for; bought_officers (line 2080).
- cast.json sgt_bellwood (line 678); routines.json sgt_bellwood (line 4097), carol_ellis, graham_wardell.
- verbs.json talk keys (talk-ask, talk-claim, talk-refuse, talk-offer, talk-threaten); no new key.

Needs (named, not written):
- police.json custody.interview: interviewer_cid_line 0.5; max_exchanges 10 (every kind counted); consult_max_exchanges 4; timing_bot_real_s_per_exchange 12; owned_up_share_of_row 0.75; provocation_rows_down 1.
- police.json custody.solicitor_wait_game_hours: day 2, night 3 (duty and paid alike).
- police.json custody: play_real_s_at_most relabelled as unplayed time, with a note pointing here.
- An advice table (six rows, the line id per row) in police.json or lines/.
- lines/: the counter's four lines, the suspend and resume lines, the record-put lines by kind, the six advice lines, the caught-lie line, the outcome lines, the alibi giver's three answers and his line to Frank.
- cast.json: a duty solicitor role and, if story choice 4 says so, a named paid solicitor.

## Rules by id

- Law 1 (knowing): the officer knows only the records; the alibi giver and the man blamed learn only by the ask.
- Law 5 (time): fixed question order, 15 game seconds an exchange, the hours as rows.
- Law 6 (recovery): every end is a named outcome said at the counter and kept in the Ledger.
- Law 8 (the player): every act reachable from suggested lines.
- G01: what Frank says of others travels by the talk rules.
- G03: every claim weighed against the records the hearer holds.
- G04: a paid alibi and the solicitor's retainer are obligation rows.
- G10: a crewman acts by the same rules as Frank.
- G15: the case ladder moves only on signed records.
- G16: officers are townspeople; a bought one may talk.
- R02: every telling is the teller's choice (the solicitor, the alibi giver, the crewman).
- R03: independent seers count once in the weighing.
- R05: the interview record and each signed statement are holders.
- R08: the cause is said at the counter and in the first question.
- R17: the knock the next weekday is a due.
- R20: every line is read as at most one act; the claim check holds the officer.
- LH-03, LH-06, LH-09: the alibi line, the admission's points, the paid witness.
- RT-13, RT-17, WI-P03, WI-P07: the case table, the cash rule, the solicitor, a case asking again.

## Reference game method

- L.A. Noire's interrogations, read in production/research/lane/aaa-studies/notes/talk.md section (b) and TALK-AS-PLAY.md lines 9 to 10 and 58 to 62: questioning felt more intense than the action, but players were punished by labels that did not say what the hero would say, and by weak links between evidence and the claim it breaks. Taken here: every suggested line is the exact text Frank says (TALK-01, TALK-AS-PLAY line 70), and every record put to him names its kind, so the player sees why a lie was caught.
- Disco Elysium (same notes, section (a)): a line costs something and its answer shows at once. Taken here: a caught lie is put to him in the next line, never at the end.
- Kenshi, read in production/research/failure-after-arrest/SUMMARY.md lines 66 to 80: failure as a place with verbs. That note names the shape this design uses: a scene with a clock, a person to talk to and one real decision.
- RDR2 and KCD2 jail (production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248, M2.63) are marked "not for LEDGER" there; Skyrim's free escape is the negative example (failure-after-arrest SUMMARY lines 92 to 95).
- How long a played interview should run: not researched. The repository has no exchange counts or lengths for any game (TALK-AS-PLAY.md line 16).

## From S2's research

- CUSTODY-DURATIONS-1990.md: the 24-hour limit (s.41) caps rule 10's extension; HORS 104's means by offence (via the 29 September note) sit close to the rows the interview lives inside (damage charged 5.9 against 6; violence charged 8.2 against 8); the reviews at 6 and 9 hours belong to the station (D02).
- WITNESS-CONTAMINATION.md answers 1 and 3 to 4: people take on a known co-witness's details, often without knowing (second hand, Mojtahedi 2020). Rule 14 uses it for a coached alibi.
- BEAT-KIT-AND-IMPERSONATION-1990.md, DUTY-AND-TRUST-IN-POLICE.md and ARM-LEG-GUN-FIGURES.md: none applies.

## Story choices for the advisor

1. The real-time bar: the 2 minutes as unplayed time with the interview capped by exchanges (rule 9), or the 2 minutes holding the interview too, as S3's draft has it (then about 5 exchanges at most). Recommendation: the split; his ruling of 25 November asks for a played interview and is later than 2.6.4's bar.
2. Who interviews: a constable under 0.5, CID at 0.5 or more (rule 2), and whether DC Wardell stands in when Ellis is away (RULINGS.md line 94 names only Ellis or a constable). Recommendation: as written, with Wardell as her stand-in; it gives S11's window a constable and N11's fight Ellis whether it is booked a wounding or an assault (0.5 either way), which is the S3 draft's choice 4 (line 78) and the assault hours CUSTODY-DURATIONS-1990.md line 62 leaves to the advisor.
3. What the solicitor is told before the interview: the kinds of record only, or their contents. Recommendation: kinds only; it keeps the reveal in the room.
4. The solicitors as people: the duty solicitor is a role with no name (CAST.md line 480). The only named solicitor in the cast is Geoffrey Agar (CAST.md lines 155 to 158), head of the old-money machine, whose office cannot act for Frank without a story turn. So the paid solicitor is either a new invented minor at the solicitor's office in Copper Row (places.json solicitor_office), not of Agar's firm, or Agar's office itself as a story beat. Recommendation: a new minor, not Agar's; the cast row is the advisor's.
5. Settled, not a choice: a signed admission counts as LH-06's admission (2.6.11's follow-up, BLUEPRINT-02 line 629). Silence costs nothing but the hours.
6. A false account offered as a suggested line. Recommendation: yes, one, built from his own Ledger day, since his pad ruling makes every act reachable.
7. Lee hearing that Frank blamed him (rule 15). Recommendation: the ask carries a shared encounter's claim; the narrower 2.6.11 rule stays for deeds the man was not part of.
8. A played consultation (rule 6). N11 (line 246) has the interview as the only part played. Recommendation: play the consultation at up to 4 exchanges, since the advice is the player's one chance to read the case before the room; or, the narrower choice, say the advice at the counter unplayed in one line.

## For him

None. His ruling of 25 November (a short played interview) and his decision 14 (one interview room) settle the questions this file raises; the rest are design and story choices within them.

## Sources read

- RULINGS.md line 94 (the interview, 25 Nov), line 103 (Mickey's people), line 113 (a way back).
- production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4".
- STAGE2-READINESS-1.md (branch pc2/stage2-readiness) lines 54, 73, 113 to 128.
- BLUEPRINT-11-conflicts-and-gaps.md line 1222.
- BLUEPRINT-02-town.md: 2.6.3 (line 465), WI-P07 (lines 478 to 488), 2.6.4 (lines 490 to 502), WI-P03 (lines 504 to 513), 2.6.5 (line 515), 2.6.9 (lines 577 to 600), 2.6.10's to-ask line (line 612), 2.6.11 (lines 620 to 629), RT-13 (lines 631 to 640), LH-03's alibi line (line 669), LH-06 to LH-11 (lines 694 to 746), the held man's expectations (lines 1520, 1525).
- BLUEPRINT-07-shape.md: 7.9 (line 217), RT-18 (line 306), RT2-20 (lines 314 to 317). BLUEPRINT-03-story.md line 600. BLUEPRINT-05-looks-sound.md line 373.
- BLUEPRINT-12-general-rules.md lines 234 and 502 (decision 14); rule headings G01 to G32.
- BLUEPRINT-01-hands.md line 529 (CS-30's alibi line).
- BLUEPRINT-02-town.md 2.5.2's seriousness scale (line 363), WI-P03's difference (line 506) and follow-up (line 513), LH-11 (line 741); helper/JAFAR-DECISIONS-28-29-NOV.md line 9 (decision 3); story/paper/CAST.md lines 155 to 158, 480; research/lane/aaa-studies/TALK-AS-PLAY.md line 80 (TALK-11); research/lane/stage2/CUSTODY-DURATIONS-1990.md line 62.
- questions/angles/RULES-R01-R23.md, headings R01 to R23. foundation/FOUNDATION.md section A.1 (laws 1 to 8).
- production/lane/ONE-SHOT-PROMPT.md lines 234 to 249 (S11), 436 (S24).
- production/lane/build-plan/NEW-STORIES.md lines 5 to 27, 230 to 253 (N11).
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md lines 60 to 80 (S11 at 60, line 74, choices 3 and 4 at 77 and 78), 354 to 378.
- production/lane/build-plan/STAGES.csv rows 2.6.4, 2.6.11, WI-P03, D14.
- data: police.json (custody, shift_roster, bought_officers); cast.json line 678; routines.json line 4097; verbs.json talk keys.
- production/research/lane/stage2/CUSTODY-DURATIONS-1990.md (answers 1 to 5, "What this settles"); WITNESS-CONTAMINATION.md (answers 1 to 4); the other three files' "What this settles".
- production/research/lane/aaa-studies/TALK-AS-PLAY.md lines 5 to 16, 58 to 70; notes/talk.md sections (a) and (b).
- production/research/failure-after-arrest/SUMMARY.md lines 55 to 95. production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 17 findings (11 must-fix, 6 should); its report is reviews/D01-REVIEW.md. All are applied. The main ones: CS-30 does hold the alibi line, so that shortfall is gone; the S3 draft agrees with this design's split of the 2-minute bar; a signed admission is already settled by 2.6.11's follow-up; the solicitor sits in and the line stays open throughout; the paid solicitor no longer comes sooner, WI-P03's two-part difference and the clean-money gate are stated, and LH-11's solicitor is added; out-of-hours interviews no longer wait for CID past the row, and Wardell is a story choice; one exchange cap counts every kind; the played consultation is a story choice; the paid solicitor choice names Agar; and the assault hours, GS188, the bail route, LH-09's point, Pauline's radio and four tests are added.

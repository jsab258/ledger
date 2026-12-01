# Fresh review: stage 1's lines (job w1)

Reviewer: a fresh Opus 5.5 session, 1 December 2026, on lane-2026-11 (commits 9c4e58f7 and 8e4200c9). No web. Judged from the data files, the scenes and canon on origin/wip, not from the evidence file's claims.

## Verdict: FAIL

Six must-fixes. All are small and cheap: two kept fare lines that break stage 1, four groups of conditions that let a line say something the scenes say did not happen, and wrong counts in the evidence file. The writing itself is good. The content rule held everywhere I read. Once the must-fixes are done, a quick re-check should pass it.

What I read: all 215 stage 1 records in story.json, all 623 in the own files, all 162 lines of the 27 rides, and every third line of shared-street.json (240 of 720). That is about 1,240 lines, word for word. I also grepped all 1,720 for the content rule, the naming rule, American words and dashes. Both checks pass: screen_stage1.py (1,720 screened, 0 fails, 0 warnings) and validate_data.py (338 of 338).

## Must-fixes

1. **Naming rule, fares.json, susan_coverdale.1, fare.ride: "It was only a remark, Mr Nowak."** This is a stage 1 ride, so nobody may use his name here. The evidence file flags it in section 5 but leaves it in the data. Fix: "It was only a remark." The screen missed it because its Nowak/Frank check skips fares.json and only warns (see should-fix 6).

2. **Story time, fares.json, bill_huxtable.1, fare.ride: "Your day driver pays at the gate now, same as the rest..."** Kevin paying at the gate happens in week two, but this line rides in Monday to Wednesday. The evidence file flags it and leaves it in. Fix: make it the gate's custom in general, for example "Every car through that gate pays Mrs Jensen's man in the hut. Yours'll be asked." The follow-up line "You did not hear that from me." can stay as it is.

3. **After-deed lines with no deed: gordon_leckenby.s1.after_deed.02 ("I held her for your fare...") and pc_ibbotson.s1.after_deed.01 ("I'm told a cab reversed down the tenfoot...").** Neither carries a "deed" condition, so either can play after any deed at all. That includes a game where Frank took the walk to the chapel yard: Gordon never held the rope and the car never went down the tenfoot (scene 01). Brenda, Dennis and Lee already carry "deed": "drive" on their matching lines. Fix: add "deed": "drive" to both.

4. **The kept envelope shares a deed with the returned envelope.** These lines all say the constable kept the envelope a week:
   - s1.route.pc_haigh.01, .02 and .03
   - s1.route.sheila_dunn.01
   - s1.fail_forward.sheila_dunn.01
   - s1.fail_forward.ron_kirby.01

   They carry "deed": "search". That is also the deed on the path HEADERS L03 sets, where Haigh finds the carbon, says it is no offence and hands it back (s1.l03.pc_haigh.04). After that path, the next morning can play Haigh at the counter saying it is in his pocketbook for a week, which contradicts what the player has just seen. Fix: give all six (and s1.l03.pc_haigh.06) their own deed word, for example "seized", set only when the constable keeps it.

5. **Karen's telling, gated too widely: sylvia_rennison.s1.after_deed.01 ("Miss Grummitt saw you at the landing. Mickey's hours, she said.") and brenda_laverack.s1.after_deed.04 ("Out at ten, Mrs Rennison says...").** Scene 03: "In the coat she holds a shape and tells nobody. In the suit she tells Sylvia Rennison." Both lines carry only "deed": "carry", so they play after a carry in the coat too. Their own "for" notes say "in the suit". Fix: a deed word for a carry in the suit (for example "carry_seen"), or the appearance condition the engine uses for the suit.

6. **The evidence file's counts do not match the data.** The total of 1,698 is right: 1,558 stage 1 records in the line files plus 140 new fare lines (162 in the 27 rides, 22 kept unchanged from the earlier fares.json, which I checked). The breakdown is wrong in three places:
   - Section 2 says the own files hold "643 lines (608 own, 35 debt)". They hold 623 (588 own, 35 debt).
   - Section 2 says story.json holds "195 story lines". It holds 215, because Pauline's 20 on-air lines (story.pauline_air) were written in her own draft but merged into story.json.
   - The table's rows add up to 1,726, not the 1,698 in its total row. Pauline's 20 on-air lines are counted twice, once in the 608 own and once in the 73 story beats. The beats row says 73, but 65 beats were written (the count 15, claims 5, failures 11, first sayings 8, Ada's window 6, on the air 20).

   Fix: correct section 2 and the table so each row matches the files.

## Should-fixes

1. **Dry-weather lines with no weather condition.** The format only offers "rain", so these can play in the rain. Stage 1 is October and the Monday night is wet (scene 02). Either add a dry condition or reword them:
   - shopkeeper.everyday.s1.01, dock_worker.everyday.s1.01 and .03
   - pensioner.greet-regard-neutral.s1.01, pensioner.everyday.s1.02
   - office_worker.everyday.s1.01, driver.everyday.s1.01, laundry_worker.everyday.s1.01, tradesman.everyday.s1.01, casual_worker.everyday.s1.01
   - night_shift.everyday.s1.01 and .02, anyone.everyday.s1.01, kevin_needham.s1.everyday.04

2. **Lines that hold only from a day, or only on one path, are gated by their "for" note alone.** Examples:
   - sylvia_rennison.s1.gossip.01 and .02
   - karen_grummitt.s1.gossip.04, brenda_laverack.s1.gossip.03
   - terry_hodgson.s1.gossip.01, kevin_needham.s1.gossip.01, norman_dent.s1.gossip.02
   - grace_rinaldi.s1.ask.02

   On Monday afternoon, for instance, Sylvia can say the lodger is back with his hand strapped. The evidence file names this in section 4, but it is a shortfall on the scale of the top list and belongs there. The recommended state condition is the right fix.

3. **karen_grummitt.s1.gossip.03 ("Mrs Jensen's van meets the last boat. Brannigan drives.")** In week one the only van at the last boat is the one the old firm's man speaks to (scene 03). This line invites the player to read it as the Widow's. Hold it until the Widow's van is in play (scene 10's weeks), or reword it so it does not point at the landing at night.

4. **s1.key_fact.grace_rinaldi.02 ("...since I could reach the urn").** It points at Grace as a child. The rule is no children in dialogue, so it is cheaper to reword: "I've told men everything twice for thirty years."

5. **Long beat lines.** The brief says nothing over 20 words unless it is a scene line. The screen lets story lines run to 45, and the evidence file does not say so. These six could be cut down or split:
   - s1.the_count.sheila_dunn.01 (38 words) and .03 (36)
   - s1.fail_forward.sheila_dunn.02 (42), .01 (34) and .03 (31)
   - s1.fail_forward.ron_kirby.04 (32)

6. **The screen.** Make "Nowak" and "Frank" a hard fail in every stage 1 line, fares included. Must-fix 1 got through because the check skips fares and only warns.

7. **Kept fare lines with their own faults:**
   - malcolm_ruddock.1 gives the contract to the Harbour Office, where the frame gives it to Tharratt (flagged in section 5; reconcile).
   - bill_huxtable.1 writes "Mornin'" twice, and the brief allows no phonetic spelling: use "Morning".

8. **Small voice points:**
   - casual_worker.know.comment.s1.02 ends "Seriously.", which reads modern; drop the word.
   - s1.key_fact.ada_vane.01 ("Ask me, promise me, lie to me, love...") reads like a menu of talk choices; reword it in the world.
   - Many of the shared .04 lines open "Mickey's." across all ten kinds; vary a few so the street does not sound like one person.

9. **A source conflict for the keeper's list, missing from section 5.** In scene 02, Ron answers "I'd carry it. They'd not take it." Yet on route card 3's go-between path the old firm's man does take it: s1.l03.old_firm_man.02 and s1.route.old_firm_man.01 to .03. That path is designed (03-story-routes), so the writers are not at fault, but the conflict should be recorded.

10. **Evidence file, section 3.** It says four of the reader's ten strongest lines were LEDGER's. READER-VERDICT.json with key.json shows six (sheet numbers 22, 40, 42, 59, 2 and 30). The claim is too low, not too high, but it should match. The other figures recompute exactly: 3.7 against 3.1, and every by-kind average.

11. **Evidence file, the top.** Besides item 2 above, the two kept fare lines that break stage 1 (must-fixes 1 and 2) should be stated as shortfalls at the top, not left in section 5's list of source disagreements.

## What held

- **Content rule, judged against canon's text on origin/wip:**
  - No alcohol or drinking, and no gambling of any kind. "The Mariner's boarded" and the snooker hall stand only as places; the snooker hall is a canon place.
  - No children: "lad" is always an adult (Dennis's yard lad, men on the pen), and grown sons and daughters only where cards give them.
  - No slurs and no sexual content. Brenda's "Twenty year younger, love, and your fish would be free" is seaside-postcard and allowed.
  - Drugs never named. Swearing light and of the period.
- **The debt book is right in every line that touches it:** Darren £22, Wayne £30, Lee £15, Julie £9 (two pound a Friday for four Fridays and the odd pound), Dennis £80, £156 in all, rent £18 on Friday.
- **Naming rule:** held in every own, street and story line. Nobody says Tom or Frankie. "The new owner" is used behind his back, and "Mickey's" or "boss" to his face.
- **Scene facts match closely.** Examples:
  - Julie's nine "in the book till Friday" with Ron in the car.
  - Gordon's stern rope; the 9.20; Pauline's "nineteen year".
  - The torch stopping on the cold-store road fare: Sylvia's "twenty to ten", Terry's van at ten past ten, Norman's empty van.
  - "Forty-one doors" and "By Christmas"; Ron at the wall.
  - The half line with R.K. and the £2.80 cover fare.
  - Sheila's day book columns; the tin paying three weeks' rent.
  - The man from the landing at Grace's corner table.
  - June as Mickey's estranged daughter at Regent House; Danny's nine years in car two; Karen at 25 ("since before I was born").
- **Voice:** British throughout, with no American words found. The satire stays dry, never GTA-style. Set side by side, the people are clearly different:
  - Brenda is loud and in on everything, Grace looks after people and is firm, Rita prices everything.
  - Kevin talks, Terry says almost nothing, Pauline is crisp on the air.
  - Dawn apologises, Sylvia corrects, Dennis laughs before he answers.

  Own and street lines are short. No key names, buttons or menus appear in anyone's mouth.
- **Data is well formed:**
  - Every "who" resolves to a people file or a listed kind.
  - Every situation is listed in line-situations.json, and its counts match the data exactly.
  - Tokens match the {...} in each text, and word counts are right.
  - "once" values are sensible: game for scene lines, day for own lines and Pauline's air, week for the street and window ways.
  - Ids are unique across all line files, and each of the 120 TO WRITE records carries its status line and six lines.
- **The evidence file's top is honest about what is unwritten** (the Ledger texts, the letters, Frank's decision lines, said-to-face, the later rungs), and it names its reader check's soft baseline.

## Re-check (1 December 2026, working tree, not yet committed)

Verdict: FAIL, two must-fixes still open. Both come from the dry-weather should-fix, and both take a minute to put right. All six original must-fixes are answered in the data.

Both checks pass again: screen_stage1.py (1,720 screened, 0 fails) and validate_data.py (338 of 338). Neither check reads weather values, so neither catches the two faults below.

The six must-fixes, checked from the files:
1. susan_coverdale.1 now says "It was only a remark. I make a good many." screen_stage1.py now fails any Nowak or Frank in own, street and fare lines. Closed.
2. bill_huxtable.1 now says "Mrs Jensen's man takes a fiver off every van at the gate hut. Cabs'll be next, you watch." Kevin is not yet paying. Closed.
3. gordon_leckenby.s1.after_deed.02 and pc_ibbotson.s1.after_deed.01 carry "deed": "drive". Closed.
4. All seven kept-envelope lines carry "deed": "seized": s1.route.pc_haigh.01 to .03, s1.route.sheila_dunn.01, s1.fail_forward.sheila_dunn.01, s1.fail_forward.ron_kirby.01 and s1.l03.pc_haigh.06. Closed.
5. sylvia_rennison.s1.after_deed.01 and brenda_laverack.s1.after_deed.04 carry "deed": "carry_seen". Closed.
6. The evidence file now matches the data:
   - The table's rows add up to 1,698 (40, 65, 110, 35, 588, 720 and 140).
   - Section 2 says 623 lines in the own files and 215 in story.json.
   - The strongest-lines count is six.
   - The one-path and day gating is now in the shortfalls at the top.

   Closed.

Still open, must-fix:
- **"dry" is not a weather the game knows.** The 14 lines given "weather": ["dry"] name a weather that does not exist. The profiles in light-weather.json are dry_overcast, drizzle and rain, and the older lines' conditions use those ids. As written, these lines either never play or fail at load. Fix: "weather": ["dry_overcast"] on all 14:
  - shopkeeper.everyday.s1.01, dock_worker.everyday.s1.01 and .03
  - pensioner.greet-regard-neutral.s1.01, pensioner.everyday.s1.02
  - office_worker.everyday.s1.01, driver.everyday.s1.01, laundry_worker.everyday.s1.01, tradesman.everyday.s1.01
  - night_shift.everyday.s1.02, casual_worker.everyday.s1.01, anyone.everyday.s1.01
  - kevin_needham.s1.everyday.04, karen_grummitt.s1.in_rain.01 (see the next point for Karen's line)
- **karen_grummitt.s1.in_rain.01 lost its rain condition.** This line is "Dry on the other side. I sell the tickets, I'd know.", situation in_rain. Its condition was changed from rain to dry, so now it would play only in dry weather, which is the opposite of what it means. It was never one of the dry lines: it is said in the rain about the far bank. Fix: put back "weather": ["rain"] (and "drizzle" too, as the older rain lines have).

Still open, should-fix (nothing else blocks):
- bill_huxtable.1 still writes "Mornin'" twice; the brief allows no phonetic spelling.
- Grace's new key_fact.02 line ("since my father put me on the urn") reads as a young woman rather than a child. Acceptable.
- Karen's van line now names no owner. Closed.
- Stage 1's 29 rain lines carry "rain" only. The older lines also play in "drizzle". Consider adding drizzle where the line fits it.
- The other should-fixes from the first pass not mentioned in the request stay as written above: the long beat lines, Ruddock's contract, "Seriously.", Ada's menu-like line, the "Mickey's." openers and the go-between conflict.

## Second re-check (1 December 2026, working tree)

Verdict: PASS. Both open items are fixed in the data:
- The 13 dry lines now carry "weather": ["dry_overcast"].
- Karen's in_rain line carries "rain" again.
- No stage 1 line uses any weather outside rain and dry_overcast (30 rain, 13 dry_overcast).
- screen_stage1.py now fails any stage 1 weather other than rain, drizzle or dry_overcast.

Both checks pass: the screen screened 1,720 lines with 0 fails, and the data checks passed 338 of 338. The should-fixes listed above stay open; none of them blocks.

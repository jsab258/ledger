# D09 Courting's steps by her dials: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the courting item of STAGE2-READINESS-1 gap 6, "courting's steps beyond first values (G06 proposed)" (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122; its N13 row, line 56). The gap line is BLUEPRINT-11 line 1223: her dials' thresholds for each step of courting were set on 30 Nov as first values by the system pass (item 4, courting). G06 is still "proposed" (BLUEPRINT-12 G06, Status line). The ruling it serves is his of 25 Nov: romance a can-you by the people rules, women only, each by her dials (unattached, temper, regard, what she knows of him), nothing explicit, lightly scripted (RULINGS.md line 85). Canon: Alison Sedman is the love interest and Philip Danby a friend, never a love interest (canon.md lines 93 to 94); no sexual content.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: BLIND-REVIEW-2026-11-28.md itself. The courting v2 draft (helper/design-drafts-v2/DESIGN-DRAFT-COURTING-v2-2026-11-28.md) was read at line 52 (C4.3, lateness) and line 123 (the law dial) after the fresh review.
2. STAGE2-READINESS-1 is not on this branch; it was read from origin/pc2/stage2-readiness by git show (read only).
3. The regard arithmetic in rule 2 rests on three lines read on this branch: G26's depth audit item (4) (BLUEPRINT-12 line 383, "by 0.05 x (trusted + generous - cruel - feared labels) x the strength"), the weekly return (temper/TEMPER-MODEL.md line 62) and the kindness plateau (FOUNDATION B.3 rule 3, line 254). It was worked on paper, not run in temper_sim.
4. Unconfirmed: whether an appointment kept (2b.12's obligation of kind appointment) writes label row L07, "a promise kept" (data/label-table.json). The arithmetic is shown both ways.
5. Every number this file adds is a first value: the walking-out line, the fright threshold and the law line. None is measured.
6. DS Ellis's draws and cannot-abides do not exist in data (people/carol_ellis.json has temper and regard only), so rule 5 is read from her dials alone.
7. Reviewed by a fresh helper; see The fresh review at the end.

## The part

- What it is: the step table for courting (what she must hold, and where her regard must stand, before she says yes to each step), and the three temper readings that decide an outing's failed terms. It replaces 3.2.8 point 3's single line ("her regard is 0.5 or more" for every step) with one line per step, and gives numbers to point 5's "lateness that her temper minds" and "a fright or a shame there, by her temper".
- Part ids: no new part. It extends 3.2.8 Courting by the dials (BLUEPRINT-03 line 269, points 3 and 5 at lines 278 and 280) and G06 (BLUEPRINT-12 line 68). It reads 3.2.7 (a call, line 258) and 3.2.5 (the friendship read, line 240) and changes neither.
- What is already designed and stays: the three states and two side states (point 1), who may be asked (point 2), asking by suggested line (point 4), outings as appointments on the map (point 5), being seen (point 6), presents (point 7), cooling and amends (point 8), what ends it (point 9), after an ending (point 10), letters, help, Ellis, the sign and a rival's former partner (points 11 to 15), and courting between any two (the measure's point 16, line 292), which reads "the same lines": with this design it takes the new lines (her start value for outings, 0.38 to walk out) in place of its "feeling 0.5 or more".
- What is missing for stage 2, found here: (a) one regard line for every step, so the first yes and walking out ask the same; (b) no threshold for lateness, fright or shame; (c) G06's own text says what she learns of his business "is weighed by her law dial" (BLUEPRINT-12 line 70), and 3.2.8 reads her law dial only at point 12 (as courting v2 line 123 does), never at the steps; (d) the 0.5 line is out of reach in N13's span without a present (rule 2), which works against point 3's "Nothing is bought".
- Stories served: build story S22 Calling on people (production/lane/ONE-SHOT-PROMPT.md line 406) and N13 Courting Alison (production/lane/build-plan/NEW-STORIES.md line 269). STAGES.csv places 3.2.8 (row 318), G06 (row 677) and his decision 31, Ellis courtable (row 563, "D31"), in stage 2. N17 (stage 3) reads the states this leaves.

## How it works

1. The step table (first values; replaces 3.2.8 point 3's "her regard is 0.5 or more"):

| Step he asks | Draws she holds met (of her three) | Cannot-abide held unforgiven | Her regard to Frank | Also |
|---|---|---|---|---|
| An outing, with no courting row yet (her yes makes keeping company) | two | none | at or above her start value (her data's regard at build: Alison 0.3) | she is unattached and can name him (2.2.2) |
| A later outing, keeping company | not read again | none | at or above her start value | she is not cooling |
| To walk out | two | none; and the law condition met (rule 4) | 0.38 or more | three outings that went well since keeping company began (point 1, unchanged) |
| Again, after an ending (point 10) | two | none; the mark that ended it forgiven (B.3 rule 5) | at or above her start value | once only, from the start |

Her list decides, never the player's intent. Regard drifts back to her start each week whatever he does (TEMPER-MODEL.md line 62), so time alone heals a regard loss; what blocks a step is a held mark not forgiven (B.3 rule 5), the cannot-abide column, not the regard figure.

2. Why these lines (worked for Alison, people/alison_sedman.json: regard 0.3, grudge 0.3). G07 moves her regard only for deeds done to her or to someone she has a tie to, by 0.05 times the labels times the strength she holds the deed at; the same label row counts once in four game weeks (the plateau); and her regard drifts back to her start by 0.05 x (1 - 0.3) = 0.035 a game week. Calls, true answers and Frank's own confidences move no regard at all: they make draws and the trusted word (B.3), not goodwill. The deeds open to Frank toward her in N13's game week and a half are: a promise kept to her (L07, +0.05, if a kept appointment counts: shortfall 4); a small kindness such as a lift or a tea (L16, +0.05); a confidence of hers kept (L09, +0.05); a present worth a day or more of her money (L15, +0.10).
   - The drift over N13's game week and a half is 0.035 x 1.5 = 0.0525, used in every case below.
   - Under 3.2.8's flat 0.5: all four rows inside the span, the present included, give 0.3 + 0.25 - 0.0525 = 0.4975, still under 0.5. The present becomes the lever and even it fails, against point 3's "Nothing is bought" and the kindness-coins warning 3.2.8 cites.
   - Under rule 1: the first outing needs no gift and no favour, only two draws and no unforgiven mark. Walking out needs 0.38 (first value): L07, L16 and L09 give 0.3 + 0.15 - 0.0525 = 0.3975, with no present. A present alone gives 0.3 + 0.10 - 0.0525 = 0.3475 and lifts nothing. If a kept appointment does not write L07, walking out needs the present or a second week of kindness (a new L16 row is the same row, so no): the advisor's choice 7.
3. Her temper at an outing (point 5's failed terms, first values):
   - Lateness. As 2b.12 rule 4 (BLUEPRINT-06 line 111) reads it, by courting v2's C4.3 (line 52): more than a quarter of an hour past the agreed hour is one failed term, for every woman; arriving with the marks of a fight (the injury record of 1.3.11 showing) is one failed term too. A note or message with a reason that reaches her before the hour (R06, a carried message) releases the appointment by 2b.12 rule 5 (BLUEPRINT-06 line 112); this design extends that release to keep the outing on, at the later hour, matching N13's "a note sent ahead through Pauline keeps it". A reason later found a lie is a lie found out (G03).
   - Fright. A deed in her sight at the outing at 0.5 or more on 2.5.2's seriousness scale (an assault or worse), or a threat in words in her hearing, is one failed term when 2.5.2's own fear term for her, 0.35 x menace x (1 - nerve) (BLUEPRINT-02 line 363; menace 0.3 + 0.5 x her feared value of him, G26 (3)), reaches 0.035 (first value; Alison, nerve 0.8, at menace 0.5). Point 9's ending by fear stays as written: a threat she holds as made to her because of him, or violence whose menace reaches her nerve.
   - Shame. Being party to a public scene at the outing (label row L14: three or more first-hand watchers not party to it, or a shout) is one failed term. For Alison it is also on her cannot-abide list (point 3's first values), so it also blocks her next step until forgiven.
   - A place her data dislikes and talk with no true claim of his stay as point 5 has them. None failed, it goes well; one, plain; two or more, badly (point 5, unchanged).
4. The law condition (G06: what she learns of his business "is weighed by her law dial"). A deed of Frank's she holds at "thinks so" or surer (2.3.2), whose seriousness on 2.5.2's scale is at or above 1.2 - her law (first value), blocks the walking-out step only. It is a separate condition, not a cannot-abide: it does not lift by forgiveness (B.3 rule 5). It does not block an outing, the friendship read (3.2.5) or a call. Alison (law 0.6): 0.6 and up, so a wounding, a robbery or a hold-up (0.7) blocks walking out, a fist fight (assault, 0.5) does not. A killing she holds as fact already ends it (point 9). It lifts only when she no longer holds the deed at that strength (a told holding she comes to doubt, G03); amends to her cannot answer a deed done to someone else. Choice 6.
5. Ellis reads the same table (point 13, unchanged). people/carol_ellis.json: regard 0.2, law 1.0. Rule 4 gives her a line of 0.2, so she will not walk out with him while she holds any crime of his above a splash; she may keep company. She cannot be asked at all until her draws and cannot-abides are written (point 2: "whose data carries her lists"). Courting her writes nothing off her case (RT-13).
6. N13's branches, read through the table (NEW-STORIES line 269):
   - Asked at the very first call: refused in her words, door open. On her fare (spine S08) Frank turns her question aside and names no place (canon); a turn-aside is no claim, so it is neither her draw "a straight answer" nor a lie.
   - The ask at step 1 (to walk the basin) comes before the walk, and her yes to that outing is what begins keeping company (3.2.8 point 1). So the two draws must already be held at step 1, from week one: a promise kept (the warehouse-row ride he agreed to and made, spine S08 on S21's Thursday) and help given to someone with less (any he gave in her sight on the warehouse row, or that she holds by telling). The basin walk on time and the true, costly thing said then add a second promise kept and a straight answer toward walking out. If he gave neither in week one, N13's order cannot be met: she refuses kindly and the door stays open (story choice 9).
   - Seen at the chapel hall by two who know them: a company deed (point 6). Whether that makes street talk at once, as N13's "seen together twice" has it, or needs point 6's three sightings in two game weeks, is story choice 10.
   - The lie about the envelope night, heard from Darren: a lie found out (L10) on her draw "a straight answer" ends it unless owned in time (point 9); owned before she hears it, it is an amends and only cools (point 8).
   - An hour late without word: past a quarter of an hour, one failed term, a plain outing; she says what she minded. With Pauline's note ahead, none.
   - Asked for more than walking out: answered in her words; nothing exists past walking out (point 4).
   - The pictures in town: off the map, she names a place on it (G21).
   - Danby: no courting line is ever offered with a man (point 2).
7. What the player sees: no bar, heart or number (law 8). Every refusal and every cooling says its cause in her words, from what she holds (R08, the cause is said): not yet knowing him, the lateness, the scene, the lie. Frank's Ledger keeps where they stand in the street's words (3.2.8, "Nothing is shown as a number").
8. The friendship read is untouched: an outing stays a call (3.2.7 (1)), the courting state is never one of 3.2.5's five terms, and Alison is read by those terms courted or not.

## Standard

- Pass: asked for an outing while she holds fewer than two draws, she refuses in her own words and the next ask is offered. Test: S: N13 from "S21 Thursday", asked at the first call; C: the refusal line names her cause.
- Pass: with two draws held, no cannot-abide and regard at her start, the first outing is agreed, with no present and no favour given to her. Test: S: N13 step 1 by the pad alone, from a save where week one gave the two draws; C: no L15 or L16 deed done to Alison in the save before the yes.
- Pass: a present alone never lifts a step. Test: S: from the keeping-company save, three presents from Peart's and no other deed, then the ask to walk out; C: refused, regard under 0.38.
- Pass: walking out is reachable in N13's span without a present. Test: S: N13's honest line (a promise kept, a lift, her confidence kept, three good outings) by game day 11 of the story, with her confidence scripted (she tells Frank a thing on the basin walk and later learns he kept it, writing L09; N13 has no such step); C: "N13 walking out" reached, regard 0.3975 or more, no L15 deed held by her.
- Pass: lateness past a quarter of an hour, or arriving with fight marks, is one failed term; a reason that reached her first removes the lateness. Test: S: third outing an hour late, from the same save with Pauline's note, and once on time with a bruise showing; C: plain, well, plain.
- Pass: an assault in her sight at an outing is one failed term when her fear term reaches 0.035. Test: S: Frank strikes a man at the basin with her watching, menace seeded at 0.5 and at 0.3; C: plain, then well.
- Pass: a public scene at an outing is one failed term and blocks her next step until forgiven. Test: S: a shout at the chapel hall; C: the outing plain; the next ask refused; after amends and two quiet weeks, the ask open.
- Pass: Ellis's law line blocks walking out for any crime above 0.2 she holds. Test: C: a rules check with her lists seeded (stage 3, N17), a lift held at "thinks so"; the walking-out ask refused.
- Pass: a wounding of Frank's held by Alison at "thinks so" blocks walking out and nothing else. Test: S: walking-out ask after she is told of a wounding; then a call and an outing; C: the ask refused, the call and the outing open.
- Pass: Ellis with no lists cannot be asked. Test: C: no courting line is offered in any talk with carol_ellis while her lists are empty.
- Pass: Danby is never offered a courting line. Test: S: N13 step 5, the Danby branch; C: the act menu with Danby has no courting act.

## Data

- people/alison_sedman.json: new fields draws (three), cannot_abide (two), places_liked, places_disliked, present_likes (3.2.8's data line, point 3's first values). Regard 0.3, grudge 0.3, nerve 0.8 and law 0.6 are read as they stand.
- people/carol_ellis.json: the same five fields, empty today; owed by the story lane (choice 2).
- ties.json: rows have no kind today (its "format" line); B.2's kind field, with kind courting, is needed (FOUNDATION C.2 owes the kinds).
- obligations.json: the walking-out promise is kind promise, due weekly (B.8; point 1).
- label-table.json: an open point to add, whether a kept appointment writes L07.
- tune.json: new keys, named not written: courting.walk_out_regard (0.38), courting.walk_out_good_outings (3), courting.late_minutes (15, C4.3), courting.fright_fear_min (0.035), courting.law_line (1.2). The 0.5 line in 3.2.8 point 3 goes, and point 16 reads the new keys.
- map.json: the outing places exist (quay_caff, qs_copper_kettle, d_chapel_hall, lm_basin and basin_ring, the allotments); routines.json gives Alison's Tuesday and Thursday mornings.

## Rules by id

- Law 3 (people): each woman reads Frank by her own dials and list; the table is her reading.
- Law 1 (knowing): she weighs only deeds she holds, at the strength she holds them; the law term reads "thinks so" or surer.
- Law 5 (time): the weekly drift, the patience minutes and the walking-out promise's weekly due.
- Law 8 (the player): every ask is a suggested line when it fits; nothing on screen shows where she stands.
- G06: courting by her dials, women only; this file gives its thresholds.
- G07 and G26 (4): regard moves only by deeds done to her or a tie, with the plateau and the drift; rule 2 is these read through.
- G26 and FOUNDATION B.3: the labels, the trusted word, menace (G26 (3)) and forgiveness (rule 5).
- G03: a lie found out, and a reason sent ahead later found false.
- G04 and 2b.12: outings and their windows are appointments; a note ahead releases or stretches one.
- G21: a place off the map is answered with one on it.
- G08: the courting tie row's kind.
- R06: a note through Pauline is a carried thing.
- R08: every refusal and cooling says its cause.
- R17 (absorbed in law 5): the weekly call or outing is a due.
- His decisions of 28 and 29 Nov 7, 8, 11 and 16 (JAFAR-DECISIONS-28-29-NOV.md); his decisions of 25 Nov 9, 19, 20 and 31 (BLUEPRINT-12 decisions table, lines 497, 507, 508, 519).

## Reference game method

- GTA V's "spend time with a friend" (M3.28) and "pestering annoys people" (M3.29), and Sleeping Dogs' dates "with a pass mark, soon after getting her number" (M3.35): production/research/lane/REFERENCE-MECHANICS-2026-11-20.md lines 323, 324 and 330. They give the shape 3.2.7 already took (a short call, a cost for calling too soon). They give no thresholds.
- The project's own July draft made romance "loyalty thresholds plus two authored beats" (game-design/cast-noor-draft.md, as production/lane/blueprint/prior-research/game-design.md line 46 indexes it). That is a threshold on one goodwill figure, which rule 1 keeps but lowers, adding draws and a law term.
- The fuller table (GTA IV's hidden like with a line near 60% after a first date, San Andreas's tastes and lateness, Persona 5 Royal's hours, Stardew's visible hearts, KCD2's quest-tied romances, and the GDC 2022 kindness-coins warning) is in production/lane/helper/DEPTH-RESEARCH-COURTING-2026-11-28.md lines 38 to 56, outside the three folders the brief names. It is cited here only as 3.2.8 already cites it. What rule 1 takes from it: a line on a hidden value decides a step (GTA IV), late arrival fails a date (San Andreas), and gifts must not buy the step (the warning). What it refuses: Stardew's hearts on screen (law 8).
- Thresholds per step by a dial: not researched beyond these.

## From S2's research

None applies directly. production/research/lane/stage2/DUTY-AND-TRUST-IN-POLICE.md ("What this settles") says story people's law dials stay their casting sheets' values, so rule 4 reads Alison's 0.6 and Ellis's 1.0 as the data holds them.

## Story choices for the advisor

1. Story S22 against N13 (job S3's choice 20, production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md line 304; section 3, line 376). S3 recommends that the friendship rule must not count a courting step as a friend's visit, or the reverse. 3.2.7's system pass line (1) says a courting outing is a call, and 3.2.5's read counts Alison by the same five terms courted or not (his decision 8). Recommendation: keep 3.2.7 as written; run story S22 with Danby or with Alison not courted, and test courting in N13; strike the last sentence of S3's choice 20.
2. Ellis "courtable" in a side card: not so. SIDE-CARDS.md has D01 to D25 and no D31, and no card mentions courting. D31 is STAGES.csv row 563, his decision 31 placed in stage 2 through story S24; she is courtable by his answer of 25 Nov (BLUEPRINT-12 decisions table row 31, line 519; G06's "His decisions" line, line 74, advisors 390, 391, 393). The design treats her as any woman: courtable by the table once her lists exist (rule 5). Recommendation: the story lane writes her three draws and two cannot-abides in stage 2's data ("shape now, content later", build-plan/work/PARTS-B.md line 206); courting her is tested only in N17 (stage 3); side card D07, A ride for the sergeant, plays as written, with no courting line.
3. Her mother. N13 says "her mother's view reaches her"; no mother of Alison's is in CAST.md or the people files, and her ties are Ada (0.7), Darren, Sheila, Ron, Brenda Laverack and Sylvia Rennison (ties.json). Recommendation: Ada carries the street's view to her, by the telling rules; no new person.
4. N13's "the next call is cooler" after an hour late. Under 3.2.8 one failed term is a plain outing, not cooling. Recommendation: read it as her words at the next call, not the cooler door or the cooling state.
5. Alison's lists are first values from the system pass (his decision 11: the story lane to confirm or replace). Recommendation: confirm "a straight answer to a question she asked" as a draw, since her first question (S08) can never be answered by canon, and the draw then has to come later.
6. The law term (rule 4): a criminal Frank she holds at "thinks so" past her law line can keep company with her but not walk out. Recommendation: adopt, at walking out only, since his ruling names "what she knows of him" among her dials and G06 names the law dial.
7. The lines: keeping company at her start value, walking out at 0.38, replacing 0.5 for both (and for point 16). Recommendation: adopt for the style bots to tune; and settle shortfall 4 (does a kept appointment write L07?) as yes, since an agreed hour kept is a word kept.
8. No fallback carrier for courting. Recommendation: none needed: courting is play Frank chooses, not a beat, so law 7's two-deep fallback does not apply; if Alison is dead or gone, there is no courting in N13 and spine S08's fallback (Danby) carries the friendship only.
9. N13's order: her yes at step 1 needs two draws held from week one (the warehouse-row ride kept, help to someone with less). Recommendation: keep the table, and add to N13's Start that week one gave both; the branch where he gave neither is "asked too soon".
10. Street talk from the chapel hall: N13 says "seen together twice"; 3.2.8 point 6 needs three sightings in two game weeks. Recommendation: point 6 stands; N13's line reads "seen together, and seen again", with the chapel hall the third sighting after the basin and the caff.

## For him

None. His ruling of 25 Nov names her dials (temper among them) and G06 names the law dial; every choice above sits inside it.

## Sources read

- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 426, 427, 447, 1223.
- production/lane/blueprint/BLUEPRINT-03-story.md 3.2.5 (line 240), 3.2.7 (line 258), 3.2.8 (lines 269 to 292).
- production/lane/blueprint/BLUEPRINT-12-general-rules.md G06 (line 68), G07 (line 79), G26's depth line (line 383), decisions table rows 9, 20, 31 (lines 497, 508, 519).
- production/lane/blueprint/foundation/FOUNDATION.md A.1, B.2 (line 208), B.3 (line 242, rules 3 and 5).
- production/lane/blueprint/BLUEPRINT-06-interface.md 2b.12 (lines 108 to 118).
- production/lane/blueprint/temper/TEMPER-MODEL.md lines 62 and 68; BLUEPRINT-02 2.5.2 (line 363); BLUEPRINT-06 2b.12 rule 4 (line 111); BLUEPRINT-12 decisions row 19 (line 507) and G06's decisions line (74); helper/design-drafts-v2/DESIGN-DRAFT-COURTING-v2-2026-11-28.md lines 52 and 123.
- production/lane/blueprint/system-passes/adopt/08-courting.md sections 1 and 2.
- production/lane/blueprint/data: people/alison_sedman.json, people/carol_ellis.json, ties.json (format and Alison's rows), label-table.json, verbs.json (talk-ask), map.json (place ids), obligations.json (keys).
- RULINGS.md line 85; canon.md lines 81 and 93 to 94.
- production/lane/build-plan/NEW-STORIES.md N13 (line 269); STAGES.csv rows 318, 563, 677; work/PARTS-B.md line 206.
- production/lane/ONE-SHOT-PROMPT.md S22 (line 406).
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md story S22 (lines 292 to 305) and section 3 (lines 371 and 376).
- production/lane/story/paper/CAST.md Alison Sedman (line 250); SPINE-CARDS.md S08 (line 138); SIDE-CARDS.md (all cards and the ties table, lines 360 to 399).
- production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, lines 40, 56, 82, 122 (by git show).
- production/research/lane/REFERENCE-MECHANICS-2026-11-20.md lines 323, 324, 330; production/lane/blueprint/prior-research/game-design.md line 46; production/lane/helper/DEPTH-RESEARCH-COURTING-2026-11-28.md lines 38 to 56.
- production/research/lane/stage2/DUTY-AND-TRUST-IN-POLICE.md ("What this settles").

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 16 findings (9 must-fix, 7 should); its report is reviews/D09-REVIEW.md. All are applied. The main ones: her yes at N13's step 1 now rests on two draws from week one, with the order clash a story choice; one drift figure (0.0525) runs in every case, so the walking-out line is 0.38 and the honest line passes at 0.3975; a regard loss heals with time, so steps are blocked by an unforgiven mark instead; lateness follows C4.3's quarter of an hour and its fight-marks term; point 16 takes the new lines; the S3 choice is 20 and the Ellis citation is decision row 31 and G06's line; "seen together twice" against point 6 is a story choice; Standard 2 counts only deeds to Alison; fright uses 2.5.2's fear term; the law term is a separate condition; and tests for fright, shame and Ellis are added.

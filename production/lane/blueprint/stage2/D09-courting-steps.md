# D09 Courting's steps by her dials: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the courting item of STAGE2-READINESS-1 gap 6, "courting's steps beyond first values (G06 proposed)" (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122; its N13 row, line 56). The gap line is BLUEPRINT-11 line 1223: her dials' thresholds for each step of courting were set on 30 Nov as first values by the system pass (item 4, courting). G06 is still "proposed" (BLUEPRINT-12 G06, Status line). The ruling it serves is his of 25 Nov: romance a can-you by the people rules, women only, each by her dials (unattached, temper, regard, what she knows of him), nothing explicit, lightly scripted (RULINGS.md line 85). Canon: Alison Sedman is the love interest and Philip Danby a friend, never a love interest (canon.md lines 93 to 94); no sexual content.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: the courting v2 draft (DESIGN-DRAFT-COURTING-v2-2026-11-28.md) and BLIND-REVIEW-2026-11-28.md themselves. They are read only as 3.2.8's system pass line and system-passes/adopt/08-courting.md give them.
2. STAGE2-READINESS-1 is not on this branch; it was read from origin/pc2/stage2-readiness by git show (read only).
3. The regard arithmetic in rule 2 rests on three lines read on this branch: G07's regard step (BLUEPRINT-12 line 383, "by 0.05 x (trusted + generous - cruel - feared labels) x the strength"), the weekly return (temper/TEMPER-MODEL.md line 62) and the kindness plateau (FOUNDATION B.3 rule 3, line 254). It was worked on paper, not run in temper_sim.
4. Unconfirmed: whether an appointment kept (2b.12's obligation of kind appointment) writes label row L07, "a promise kept" (data/label-table.json). The arithmetic is shown both ways.
5. Every number this file adds is a first value: the two regard lines, the patience minutes, the fright margin and the law line. None is measured.
6. DS Ellis's draws and cannot-abides do not exist in data (people/carol_ellis.json has temper and regard only), so rule 5 is read from her dials alone.
7. Not yet reviewed by a fresh helper against its sources (the job asks for one).

## The part

- What it is: the step table for courting (what she must hold, and where her regard must stand, before she says yes to each step), and the three temper readings that decide an outing's failed terms. It replaces 3.2.8 point 3's single line ("her regard is 0.5 or more" for every step) with one line per step, and gives numbers to point 5's "lateness that her temper minds" and "a fright or a shame there, by her temper".
- Part ids: no new part. It extends 3.2.8 Courting by the dials (BLUEPRINT-03 line 269, points 3 and 5 at lines 278 and 280) and G06 (BLUEPRINT-12 line 68). It reads 3.2.7 (a call, line 258) and 3.2.5 (the friendship read, line 240) and changes neither.
- What is already designed and stays: the three states and two side states (point 1), who may be asked (point 2), asking by suggested line (point 4), outings as appointments on the map (point 5), being seen (point 6), presents (point 7), cooling and amends (point 8), what ends it (point 9), after an ending (point 10), letters, help, Ellis, the sign and a rival's former partner (points 11 to 15), and courting between any two (the measure's point 16, line 292).
- What is missing for stage 2, found here: (a) one regard line for every step, so the first yes and walking out ask the same; (b) no threshold for lateness, fright or shame; (c) G06's own text says what she learns of his business "is weighed by her law dial" (BLUEPRINT-12 line 70), and 3.2.8 has no law term; (d) the 0.5 line is out of reach in N13's span without a present (rule 2), which works against point 3's "Nothing is bought".
- Stories served: build story S22 Calling on people (production/lane/ONE-SHOT-PROMPT.md line 406) and N13 Courting Alison (production/lane/build-plan/NEW-STORIES.md line 269). STAGES.csv places 3.2.8 (row 318), G06 (row 677) and his decision 31, Ellis courtable (row 563, "D31"), in stage 2. N17 (stage 3) reads the states this leaves.

## How it works

1. The step table (first values; replaces 3.2.8 point 3's "her regard is 0.5 or more"):

| Step he asks | Draws she holds met (of her three) | Cannot-abide held unforgiven | Her regard to Frank | Also |
|---|---|---|---|---|
| An outing, with no courting row yet (her yes makes keeping company) | two | none | at or above her start value (her data's regard at build: Alison 0.3) | she is unattached and can name him (2.2.2) |
| A later outing, keeping company | not read again | none | at or above her start value | she is not cooling |
| To walk out | two | none, the law term included (rule 4) | 0.4 or more | three outings that went well since keeping company began (point 1, unchanged) |
| Again, after an ending (point 10) | two | none; the mark that ended it forgiven (B.3 rule 5) | at or above her start value | once only, from the start |

Her list decides, never the player's intent. "At or above her start value" means she holds no net grievance: any deed that has cost him regard with her and not been made up blocks the step.

2. Why these lines (worked for Alison, people/alison_sedman.json: regard 0.3, grudge 0.3). G07 moves her regard only for deeds done to her or to someone she has a tie to, by 0.05 times the labels times the strength she holds the deed at; the same label row counts once in four game weeks (the plateau); and her regard drifts back to her start by 0.05 x (1 - 0.3) = 0.035 a game week. Calls, true answers and Frank's own confidences move no regard at all: they make draws and the trusted word (B.3), not goodwill. The deeds open to Frank toward her in N13's game week and a half are: a promise kept to her (L07, +0.05, if a kept appointment counts: shortfall 4); a small kindness such as a lift or a tea (L16, +0.05); a confidence of hers kept (L09, +0.05); a present worth a day or more of her money (L15, +0.10).
   - Under 3.2.8's flat 0.5: she needs +0.2 net plus the drift, so four of the four rows inside the span, the present included (0.3 + 0.25 - 0.05 = 0.50). The present becomes the lever, against point 3's "Nothing is bought" and the kindness-coins warning 3.2.8 cites.
   - Under rule 1: the first outing needs no gift and no favour, only two draws and no grievance. Walking out needs 0.4: L07, L16 and L09 give 0.45 less a week's drift, 0.415, with no present. A present alone gives 0.3 + 0.10 - 0.035 = 0.365 and lifts nothing. If a kept appointment does not write L07, walking out needs the present or a second week of kindness (a new L16 row is the same row, so no): the advisor's choice 7.
3. Her temper at an outing (point 5's failed terms, first values):
   - Lateness. Her patience is 60 x (1 - grudge) game minutes past the agreed hour (Alison: 42 minutes). Arriving later than that, still inside the window, is one failed term. A note or message with a reason that reaches her before the hour (R06, a carried message; 2b.12 rule 5, BLUEPRINT-06 line 112) stretches her patience to the whole window; a reason later found a lie is a lie found out (G03).
   - Fright. A deed in her sight at the outing at 0.5 or more on 2.5.2's seriousness scale (an assault or worse), or a threat in words in her hearing, is one failed term when its doer's menace (0.3 + 0.5 x her feared value of him, G26 (3), BLUEPRINT-12 line 383) reaches her nerve less 0.3 (Alison, nerve 0.8: menace 0.5). Point 9's ending by fear stays as written: a threat she holds as made to her because of him, or violence whose menace reaches her nerve.
   - Shame. Being party to a public scene at the outing (label row L14: three or more first-hand watchers not party to it, or a shout) is one failed term. For Alison it is also on her cannot-abide list (point 3's first values), so it also blocks her next step until forgiven.
   - A place her data dislikes and talk with no true claim of his stay as point 5 has them. None failed, it goes well; one, plain; two or more, badly (point 5, unchanged).
4. The law term (G06: what she learns of his business "is weighed by her law dial"). A deed of Frank's she holds at "thinks so" or surer (2.3.2), whose seriousness on 2.5.2's scale is at or above 1.2 - her law (first value), is a third thing she cannot abide at the walking-out step only. It does not block an outing, the friendship read (3.2.5) or a call. Alison (law 0.6): 0.6 and up, so a wounding, a robbery or a hold-up (0.7) blocks walking out, a fist fight (assault, 0.5) does not. A killing she holds as fact already ends it (point 9). It lifts only when she no longer holds the deed at that strength (a told holding she comes to doubt, G03); amends to her cannot answer a deed done to someone else. Choice 6.
5. Ellis reads the same table (point 13, unchanged). people/carol_ellis.json: regard 0.2, law 1.0. Rule 4 gives her a line of 0.2, so she will not walk out with him while she holds any crime of his above a splash; she may keep company. She cannot be asked at all until her draws and cannot-abides are written (point 2: "whose data carries her lists"). Courting her writes nothing off her case (RT-13).
6. N13's branches, read through the table (NEW-STORIES line 269):
   - Asked at the very first call: refused in her words, door open. On her fare (spine S08) Frank turns her question aside and names no place (canon); a turn-aside is no claim, so it is neither her draw "a straight answer" nor a lie.
   - After the basin walk on time and one true, costly thing said: she holds two draws (a promise kept, a straight answer) if he gave them; her regard is at her start; she says yes, and keeping company begins.
   - Seen at the chapel hall by two who know them: a company deed (point 6); Ada or Sheila says it by the ordinary telling rules.
   - The lie about the envelope night, heard from Darren: a lie found out (L10) on her draw "a straight answer" ends it unless owned in time (point 9); owned before she hears it, it is an amends and only cools (point 8).
   - An hour late without word: lateness past 42 minutes, one failed term, a plain outing; she says what she minded. With Pauline's note ahead, none.
   - Asked for more than walking out: answered in her words; nothing exists past walking out (point 4).
   - The pictures in town: off the map, she names a place on it (G21).
   - Danby: no courting line is ever offered with a man (point 2).
7. What the player sees: no bar, heart or number (law 8). Every refusal and every cooling says its cause in her words, from what she holds (R08, the cause is said): not yet knowing him, the lateness, the scene, the lie. Frank's Ledger keeps where they stand in the street's words (3.2.8, "Nothing is shown as a number").
8. The friendship read is untouched: an outing stays a call (3.2.7 (1)), the courting state is never one of 3.2.5's five terms, and Alison is read by those terms courted or not.

## Standard

- Pass: asked for an outing while she holds fewer than two draws, she refuses in her own words and the next ask is offered. Test: S: N13 from "S21 Thursday", asked at the first call; C: the refusal line names her cause.
- Pass: with two draws held, no cannot-abide and regard at her start, the first outing is agreed, with no present and no favour given. Test: S: N13 steps 1 and 2 by the pad alone; C: no L15 or L16 deed in the save before the yes.
- Pass: a present alone never lifts a step. Test: S: from the keeping-company save, three presents from Peart's and no other deed, then the ask to walk out; C: refused, regard under 0.4.
- Pass: walking out is reachable in N13's span without a present. Test: S: N13's honest line (a promise kept, a lift, her confidence kept, three good outings) by game day 11 of the story; C: "N13 walking out" reached, no L15 deed held by her.
- Pass: lateness past 60 x (1 - grudge) minutes is one failed term; a reason that reached her first removes it. Test: S: third outing an hour late, from the same save with Pauline's note; C: the first plain, the second well.
- Pass: a wounding of Frank's held by Alison at "thinks so" blocks walking out and nothing else. Test: S: walking-out ask after she is told of a wounding; then a call and an outing; C: the ask refused, the call and the outing open.
- Pass: Ellis with no lists cannot be asked. Test: C: no courting line is offered in any talk with carol_ellis while her lists are empty.
- Pass: Danby is never offered a courting line. Test: S: N13 branch 5; C: the act menu with Danby has no courting act.

## Data

- people/alison_sedman.json: new fields draws (three), cannot_abide (two), places_liked, places_disliked, present_likes (3.2.8's data line, point 3's first values). Regard 0.3, grudge 0.3, nerve 0.8 and law 0.6 are read as they stand. No patience field: it is read from grudge.
- people/carol_ellis.json: the same five fields, empty today; owed by the story lane (choice 2).
- ties.json: rows have no kind today (its "format" line); B.2's kind field, with kind courting, is needed (FOUNDATION C.2 owes the kinds).
- obligations.json: the walking-out promise is kind promise, due weekly (B.8; point 1).
- label-table.json: an open point to add, whether a kept appointment writes L07.
- tune.json: new keys, named not written: courting.walk_out_regard (0.4), courting.walk_out_good_outings (3), courting.patience_minutes (60, times 1 - grudge), courting.fright_margin (0.3), courting.law_line (1.2). The 0.5 line in 3.2.8 point 3 goes.
- map.json: the outing places exist (quay_caff, qs_copper_kettle, d_chapel_hall, lm_basin and basin_ring, the allotments); routines.json gives Alison's Tuesday and Thursday mornings.

## Rules by id

- Law 3 (people): each woman reads Frank by her own dials and list; the table is her reading.
- Law 1 (knowing): she weighs only deeds she holds, at the strength she holds them; the law term reads "thinks so" or surer.
- Law 5 (time): the weekly drift, the patience minutes and the walking-out promise's weekly due.
- Law 8 (the player): every ask is a suggested line when it fits; nothing on screen shows where she stands.
- G06: courting by her dials, women only; this file gives its thresholds.
- G07: regard moves only by deeds done to her or a tie, with the plateau and the drift; rule 2 is G07 read through.
- G26 and FOUNDATION B.3: the labels, the trusted word, menace (G26 (3)) and forgiveness (rule 5).
- G03: a lie found out, and a reason sent ahead later found false.
- G04 and 2b.12: outings and their windows are appointments; a note ahead releases or stretches one.
- G21: a place off the map is answered with one on it.
- G08: the courting tie row's kind.
- R06: a note through Pauline is a carried thing.
- R08: every refusal and cooling says its cause.
- R17 (absorbed in law 5): the weekly call or outing is a due.
- His decisions 7, 8, 9, 11, 16, 19, 20 and 31 (JAFAR-DECISIONS-28-29-NOV.md; BLUEPRINT-12 decisions table rows 9, 19, 20, 31).

## Reference game method

- GTA V's "spend time with a friend" (M3.28) and "pestering annoys people" (M3.29), and Sleeping Dogs' dates "with a pass mark, soon after getting her number" (M3.35): production/research/lane/REFERENCE-MECHANICS-2026-11-20.md lines 323, 324 and 330. They give the shape 3.2.7 already took (a short call, a cost for calling too soon). They give no thresholds.
- The project's own July draft made romance "loyalty thresholds plus two authored beats" (game-design/cast-noor-draft.md, as production/lane/blueprint/prior-research/game-design.md line 46 indexes it). That is a threshold on one goodwill figure, which rule 1 keeps but lowers, adding draws and a law term.
- The fuller table (GTA IV's hidden like with a line near 60% after a first date, San Andreas's tastes and lateness, Persona 5 Royal's hours, Stardew's visible hearts, KCD2's quest-tied romances, and the GDC 2022 kindness-coins warning) is in production/lane/helper/DEPTH-RESEARCH-COURTING-2026-11-28.md lines 38 to 56, outside the three folders the brief names. It is cited here only as 3.2.8 already cites it. What rule 1 takes from it: a line on a hidden value decides a step (GTA IV), late arrival fails a date (San Andreas), and gifts must not buy the step (the warning). What it refuses: Stardew's hearts on screen (law 8).
- Thresholds per step by a dial: not researched beyond these.

## From S2's research

None applies directly. production/research/lane/stage2/DUTY-AND-TRUST-IN-POLICE.md ("What this settles") says story people's law dials stay their casting sheets' values, so rule 4 reads Alison's 0.6 and Ellis's 1.0 as the data holds them.

## Story choices for the advisor

1. Story S22 against N13 (job S3's choice 16, production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md line 303). S3 recommends that the friendship rule must not count a courting step as a friend's visit, or the reverse. 3.2.7's system pass line (1) says a courting outing is a call, and 3.2.5's read counts Alison by the same five terms courted or not (his decision 8). Recommendation: keep 3.2.7 as written; run story S22 with Danby or with Alison not courted, and test courting in N13; strike the last sentence of S3's choice 16.
2. Ellis "courtable" in a side card: not so. SIDE-CARDS.md has D01 to D25 and no D31, and no card mentions courting. D31 is STAGES.csv row 563, his decision 31 placed in stage 2 through story S24; she is courtable by his answer of 25 Nov (BLUEPRINT-12 decisions table row 31; RULINGS.md line 114). The design treats her as any woman: courtable by the table once her lists exist (rule 5). Recommendation: the story lane writes her three draws and two cannot-abides in stage 2's data ("shape now, content later", build-plan/work/PARTS-B.md line 206); courting her is tested only in N17 (stage 3); side card D07, A ride for the sergeant, plays as written, with no courting line.
3. Her mother. N13 says "her mother's view reaches her"; no mother of Alison's is in CAST.md or the people files, and her ties are Ada (0.7), Darren, Sheila, Ron, Brenda Laverack and Sylvia Rennison (ties.json). Recommendation: Ada carries the street's view to her, by the telling rules; no new person.
4. N13's "the next call is cooler" after an hour late. Under 3.2.8 one failed term is a plain outing, not cooling. Recommendation: read it as her words at the next call, not the cooler door or the cooling state.
5. Alison's lists are first values from the system pass (his decision 11: the story lane to confirm or replace). Recommendation: confirm "a straight answer to a question she asked" as a draw, since her first question (S08) can never be answered by canon, and the draw then has to come later.
6. The law term (rule 4): a criminal Frank she holds at "thinks so" past her law line can keep company with her but not walk out. Recommendation: adopt, at walking out only, since his ruling names "what she knows of him" among her dials and G06 names the law dial.
7. The lines: keeping company at her start value, walking out at 0.4, replacing 0.5 for both. Recommendation: adopt for the style bots to tune; and settle shortfall 4 (does a kept appointment write L07?) as yes, since an agreed hour kept is a word kept.
8. No fallback carrier for courting. Recommendation: none needed: courting is play Frank chooses, not a beat, so law 7's two-deep fallback does not apply; if Alison is dead or gone, there is no courting in N13 and spine S08's fallback (Danby) carries the friendship only.

## For him

None. His ruling of 25 Nov names her dials (temper among them) and G06 names the law dial; every choice above sits inside it.

## Sources read

- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 426, 427, 447, 1223.
- production/lane/blueprint/BLUEPRINT-03-story.md 3.2.5 (line 240), 3.2.7 (line 258), 3.2.8 (lines 269 to 292).
- production/lane/blueprint/BLUEPRINT-12-general-rules.md G06 (line 68), G07 (line 79), G26's depth line (line 383), decisions table rows 9, 20, 31 (lines 497, 508, 519).
- production/lane/blueprint/foundation/FOUNDATION.md A.1, B.2 (line 208), B.3 (line 242, rules 3 and 5).
- production/lane/blueprint/BLUEPRINT-06-interface.md 2b.12 (lines 108 to 118).
- production/lane/blueprint/temper/TEMPER-MODEL.md lines 62 and 68.
- production/lane/blueprint/system-passes/adopt/08-courting.md sections 1 and 2.
- production/lane/blueprint/data: people/alison_sedman.json, people/carol_ellis.json, ties.json (format and Alison's rows), label-table.json, verbs.json (talk-ask), map.json (place ids), obligations.json (keys).
- RULINGS.md lines 85 and 114; canon.md lines 81 and 93 to 94.
- production/lane/build-plan/NEW-STORIES.md N13 (line 269); STAGES.csv rows 318, 563, 677; work/PARTS-B.md line 206.
- production/lane/ONE-SHOT-PROMPT.md S22 (line 406).
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md story S22 (lines 292 to 305) and section 3 (line 371).
- production/lane/story/paper/CAST.md Alison Sedman (line 250); SPINE-CARDS.md S08 (line 138); SIDE-CARDS.md (all cards and the ties table, lines 360 to 399).
- production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, lines 40, 56, 82, 122 (by git show).
- production/research/lane/REFERENCE-MECHANICS-2026-11-20.md lines 323, 324, 330; production/lane/blueprint/prior-research/game-design.md line 46; production/lane/helper/DEPTH-RESEARCH-COURTING-2026-11-28.md lines 38 to 56.
- production/research/lane/stage2/DUTY-AND-TRUST-IN-POLICE.md ("What this settles").

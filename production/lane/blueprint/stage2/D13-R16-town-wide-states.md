# D13 R16 Town-wide states state their effects: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the R16 item of STAGE2-READINESS-1 gap 6 (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122; systems row line 86, "listed open in BLUEPRINT-STATUS.json `rulings_to_revisit_open`"; Unreal need "expensive", line 111 and gap 11, line 127). It touches these BLUEPRINT-11 gap lines: 537 (2.1.6: the display's and the chapel service's hour and place, the club's and the paper's names: closed by data, rule 9 aside), 16 (C-000e, 15 to 25 a frame at the market and the match: carried) and 538 (FIT-G9's bands wait on 1990 figures: not closed here).

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: G12 and G23 in full (only G12's power cut follow-up, BLUEPRINT-12 line 161); GD-02; vehicles.json's traffic bands; sounds.json; map.json; crowd.json beyond its modifiers, its parade zone and its events; the paper's issue texts in letters-and-print.json.
2. Not researched: how a 1990 football Saturday or market day changed police strength, telephone use or bus routes in a northern port town. Every police, phone and route effect below that is not already in data is a first value, unconfirmed.
3. Stage 2's span is Wednesday night of week one to the end of week two (BUILD-PLAN.md line 101): 17 to 28 October 1990 on the calendar at the top of SPINE-CARDS.md (week 1 opens Monday 15 October). Dated inside it: Thursdays 18 and 25 October (market); Saturday 20 October (away, Thornwick Town) and Saturday 27 October (home, Fenby Albion) (timetables.json match.fixtures); Sundays 21 and 28 October; and on 28 October the end of British Summer Time at 02:00, the hour 01:00 to 02:00 played twice (light-weather.json clock_rule, line 52). The display Saturday (10 November), Remembrance Sunday (11 November) and the lights (decision 23) fall outside it. A power cut is never town-wide (BLUEPRINT-12 line 161).
4. Four data conflicts found; rule 9 lists them. One bears on a story: story S23's Saturday is 20 October, an away fixture, on which timetables.json gives the street no crowd (story choice 1).
5. Outside stage 2, found on the way: the 2.1.6 follow-ups GS260 (bangers, 2 to 11 November) and GS270 (Remembrance Sunday as a gathering) are marked "Stage 2" though dated in week 4; and timetables.json events holds a poll tax march at the Exchange on Saturday 10 November, while foundation/RANKING.md line 112 counts a march among things "not canon's (X-10)". Both are for job S5 and the advisor (story choice 6).
6. Not yet reviewed by a fresh helper against its sources (the job asks for one).

## The part

- What it is: for each dated or weekly state the town keeps, one row saying what it does to routes, crowds, light and sound, police strength, phones and radio, and the deadlines and routines of those it touches (R16's six fields, RULES-R01-R23.md line 97), plus its dressing (STAGES.csv line 719's Unreal column).
- Proposed id: no new rule and no new part. R16 is merged into 2.1.6 The town's calendar (BLUEPRINT-02 line 95, status ruled) as its effects table. Two records already say so: RANKING line 112 finds R16 "holds only as a clause stating effects for the dated states that already exist", and RULINGS.md line 116 rules "no town-wide events but canon's, effects stated". STAGES.csv keeps its R16 row (line 719) pointing at 2.1.6, so its Unreal line is not lost.
- It extends: 2.1.6 (the calendar), FIT-G9 (crowd counts by hour and place, BLUEPRINT-02 after 2.1.6), 2.1.2 (the crowd's clock windows), G23 (routines with real ends) and G12's power cut follow-up.
- Stage 2 stories it serves: S23 (Thursday's quiet shops, Saturday at three and five, Sunday's shut shops and busy chapel; STAGES.csv line 186 gives 2.1.6's stage 2 touch to S23); S24 (the week-two run, which reaches the home Saturday of 27 October); S18 and S15 (crowds as cover, a tail among people); S10 and S11 (a weekend report); S21 (a Thursday); N11 (an alibi at the match); N13 (the Sunday walk); N14 (fewer fares, said with their cause); N15 (the talker's week).

## How it works

1. A state is a row: its id; when (a weekday or a date, and a window); its scope (zones, roads, places); and seven fields: routes, crowds, light and sound, police strength, phones and radio, deadlines and routines, dressing. Each field holds an effect that names the data key carrying it, or the word "none". A builder never fills a blank by guess.
2. Only the states canon and his rulings name: Thursday's market, Saturday's match (home or away), Sunday, the display Saturday, Remembrance Sunday, the lights, and Christmas Day after the end (2.1.6; DECISIONS.md line 543; BLUEPRINT-12 decisions table row 23). No new state may be added (RULINGS line 116; BUILD-PLAN line 133, "no new events, X-10"). The end of summer time on 28 October is already light data and is listed only so the table is whole. A power cut stays G12's: one building's board or one street's feeder.
3. A state works only through what exists. Routines move named people; crowd.json's factors and events set the unnamed; timetables.json sets traffic, the post, the ferry and the bells; police.json's roster sets strength; fares.json sets the price of a fare. R16 adds no mechanism, only rows and a check. People know the day as anyone does (2.1.6's weekday hook in talk).
4. The stage 2 rows.
   - Thursday market (18 and 25 October; 08:00 to 16:00; timetables.json market; places.json copper_row_market and market_stalls_quay).
     - Routes: four trestles and a barrow on the quay road's north pavement, x 64 to 96 (timetables.json market.stalls_on_the_hook); walkers pass on the kerb side; road traffic none (first value).
     - Crowds: Quay Street's shop-zone daytime bands times 0.667 from 09:00 to 17:30 (crowd.json thursday_market); the pitches 8 to 15 a frame, 15 to 25 from 11:00 to 14:00 (ev_market_pitches and its peak).
     - Light and sound: a market bed at the pitches (first value; the sound side's).
     - Police strength: none (first value).
     - Phones and radio: none; the fare people whose Thursday rows go to Copper Row ride as fares.json says.
     - Deadlines and routines: Tracey Scarth and Ahmed Rashid at the pitches from 07:30 (routines.json); the shops open, with fewer customers; this is S23's "quiet".
     - Dressing: the trestles and the barrow.
   - Saturday, home match (27 October; Hookside Rovers against Fenby Albion, 15:00, Ropewalk Park off the map; timetables.json match).
     - Routes: supporters walk out by the ginnel and North Road from 14:15 and are back 17:00 to 17:30 (match.home); traffic times 1.5 on the quay road and North Road 14:30 to 15:00 and 17:00 to 17:30 (traffic_rhythm.match_bump).
     - Crowds: Quay Street doubled 14:30 to 15:00 and 17:00 to 17:30, capped at 25 a frame and 30 a stretch; North Road walkers 3 to 8 a frame (ev_match_walk_north).
     - Light and sound: a crowd bed in the two windows; the result chalked on the caff's board by 17:30 and read in the next hourly bulletin (first value).
     - Police strength: the Hook's weekend day beat is walked by a constable from town (routines.json rota, line 18); on a home Saturday he is at the ground 13:30 to 18:00 and the beat is not walked, while the patrol car keeps its loop and answers every report (first value, unconfirmed; story choice 2).
     - Phones and radio: none to fares (fares.json has no match rides).
     - Deadlines and routines: named match-goers away 14:15 to 17:30 (rule 6).
     - Dressing: red and white hooped scarves on match-goers (match.colours; an invented club, crowd.json content rule).
   - Saturday, away match (20 October; at Thornwick Town).
     - Routes: a few supporters leave on the coach from the ferry rank at 12:30 (match.away); traffic none (rule 9 fix c).
     - Crowds: none (street_multiplier 1.0).
     - Light and sound: the result on the caff's board by 17:30 (match.away) and in the bulletin (first value).
     - Police strength, phones and radio: none.
     - Deadlines and routines: those on the coach away from 12:30 until 20:00 (first value).
     - Dressing: scarves at the coach only.
   - Sunday (21 and 28 October).
     - Routes: traffic half a weekday's, first bus 09:00 (traffic_rhythm.day_factor); one ferry boat, four crossings (ferry.sun); no post (services.post.sunday).
     - Crowds: shop zones times 0.35 (crowd.json sunday); the chapel's crowds at its services (ev_chapel_sun_am and ev_chapel_sun_pm).
     - Light and sound: bells 10:15 to 10:25 and 17:45 to 17:55 (sound_timetable.chapel_bells); the street quieter by its crowd factor.
     - Police strength: as the roster: CID off (police.json shift_roster.cid.off_duty), custody by the night sergeant in town, the beat by the constable from town (routines.json rota); nothing more.
     - Phones and radio: a fare costs a quarter more (fares.json pay).
     - Deadlines and routines: shops shut except the Sunday-trading list (timetables.json sunday_trading); no court, so a man charged and kept on a Saturday waits for Monday (CUSTODY-DURATIONS-1990.md answer 5); Sheila at the counter 10:00 to 13:00 for the read-back (routines.json firm_shifts; S23's question).
     - Dressing: shutters down (G23).
     - 28 October only: summer time ends at 02:00; the hour 01:00 to 02:00 is played twice and routines hold by the clock (light-weather.json line 7776).
5. Crowds as cover read the same bands by the rules already written: among three people a watcher's glance takes about 0.7 s, not 0.35 s (story S18, ONE-SHOT-PROMPT line 356); market and match crowds fold into a crowd version held by a few kept faces (R07, RANKING). So the home Saturday is both cover and more eyes.
6. Who is not where. A named person whose routine takes him to the market or the match is away from his window, counter or door for its window, holds that he was there, and says so when asked. He is a witness to nothing on the Hook in that window and an alibi checked by N11's rule. First value: at least six named men carry a home-match row (story choice 3).
7. The check. A data lint run before a week is built, beside R15's card-pool lint (BLUEPRINT-12 line 129): every state row has its seven fields; every date lies inside timetables.json calendar_span; no state is outside rule 2's list; every effect names a key that exists; crowd, traffic and routines agree on each state's windows and days.
8. What the browser carries and what waits for Unreal, plainly.
   - The browser build carries every effect as data and behaviour a test can count: crowd counts by band and event, named people moved by routines, traffic factors, the beat roster, bells and the ferry horn as timed sound events, the fare price, shops shut as a door state, the trestles as four placeholder props, shutters as a state, the result as a line on the board and the radio. It is judged by counts, records and lines, never by look.
   - Left to Unreal (STAGES.csv line 719, "expensive"; build-plan/work/UNREAL-NEEDS.md lines 30 and 108, waiting on the crowd work, the light states and the sound rows SND-12 and SND-13): the crowd's bodies, faces and clothes at 15 to 25 a frame inside the people budget; reacting crowds; the market's dressed goods; scarves in the club's colours on real garments; shutters drawn as animation; crowd sound as wide beds (BLUEPRINT-11 line 925); and, in stage 3, the bonfire, the fireworks' light on wet streets and the lights strung and lit.
   - RULINGS (25 Nov) says "nothing browser-only": the rules are the same in both; only the look waits.
9. Data conflicts the check catches today, each with its fix (story choice 4):
   - (a) crowd.json's ev_match_1500, ev_match_1700 and ev_match_walk_north fire every Saturday ("days": "Saturday"), while timetables.json gives away Saturdays a multiplier of 1.0. Fix: a "fixture": "home" field on the three events.
   - (b) crowd.json saturday_match.windows are 15:00 to 15:30 and 17:00 to 17:30; timetables.json reads G9 as the half hours before kick-off and after the whistle (match.home.going 14:30 to 15:00). Fix: one reading, 14:30 to 15:00 and 17:00 to 17:30, since at 15:00 the supporters are at the ground.
   - (c) traffic_rhythm.match_bump applies to "home and away match Saturdays"; away supporters leave by coach at 12:30. Fix: home only.
   - (d) Sunday morning worship: most Sunday chapel rows in routines.json start at 09:30 and crowd.json's ev_chapel_sun_am is labelled 09:30 (09:00 to 10:30); timetables.json's bells and 2.1.6's detail (the owner's pick of 2 December) ring for a 10:30 service. Fix: one time.
10. Outside stage 2, rows owed in their own stage: the display Saturday, 10 November (bonfire 18:30 to 22:00 behind Basin Top, display 19:30 to 20:00 on the quay; timetables.json special_days and open points); Remembrance Sunday, 11 November (service 10:30, ten game minutes' silence from 11:00; 2.1.6 detail); the lights (stage 3); Christmas Day after the end. The Quay Street gas-main closure of 4 November (timetables.json events, road_closed 08:00 to 18:00) is a dated event, not a state, and is the model for a routes field.

## Standard

1. Pass: on Thursday 18 October, Quay Street's shop-zone counts sampled each game hour from 09:00 to 17:30 fall inside 0.667 of each band in dry weather, and the pitches hold their event counts from 08:00 to 16:00. Test: S: story S23's Thursday, seeded / C: hourly counts against crowd.json.
2. Pass: on Saturday 27 October, Quay Street's counts double in 14:30 to 15:00 and 17:00 to 17:30, capped at 25 a frame; North Road carries walkers; traffic on the quay road and North Road is 1.5 times the band in the same windows. Test: S: S24's week-two run to that Saturday / C: counts and cars per game hour.
3. Pass: on Saturday 20 October no match crowd event fires, the coach leaves the rank at 12:30, and the result is on the caff's board by 17:30. Test: S: story S23's Saturday / C: no ev_match event in the log.
4. Pass: on Sunday 21 October only places on the Sunday-trading list are open; bells ring at 10:15 and 17:45 and on no weekday; no post comes; traffic is half Wednesday's; a fare costs a quarter more. Test: S: story S23's Sunday / C: door states, sound events, post log, cars per hour, fare prices.
5. Pass (first value): on 27 October from 13:30 to 18:00 the Hook's day beat is not walked, and a deed reported then brings the patrol car. Test: S: a window broken at 15:10 with a witness who reports / C: the responder is the car crew.
6. Pass: a named man with a home-match row is away from his place 14:15 to 17:30 on 27 October, holds that he was at the match, and says so when asked where he was at 15:30. Test: S: Frank asks him on the Monday / C: his holding and his line.
7. Pass: on 28 October the clock reads 01:00 twice, the night beat walks both hours, and no routine row is skipped or done twice. Test: S: Saturday night into Sunday morning / C: the clock log and the beat's route log.
8. Pass: the same save played to the same Thursday twice gives the same counts and the same people at the pitches. Test: S: two runs / C: equal logs (law 5).
9. Pass: the lint finds rule 9's four conflicts on today's data, and none once they are fixed. Test: C: the lint run before and after.
10. Pass: no light-out event spans more than one building's board or one street's feeder. Test: C: G12 follow-up's own test (BLUEPRINT-12 line 161).

## Data

- Reads: timetables.json (market, match, special_days, traffic_rhythm, services, sound_timetable, weekly, calendar_span, events, sunday_trading); crowd.json (weather_and_day_modifiers, events); places.json (market_stalls_quay, copper_row_market, ropewalk_park, chapel); routines.json (rules.rota, rules.firm_shifts, Thursday and Sunday rows); police.json (shift_roster); light-weather.json (clock_rule); fares.json (pay); letters-and-print.json (calendar, the club's brand).
- Needs, named not written: a "states" block in timetables.json, one row per state with rule 1's seven fields, each naming its key; a "fixture" field on crowd.json's three match events; crowd.json saturday_match.windows set to the timetables reading; traffic_rhythm.match_bump limited to home Saturdays; home-match rows in routines.json for the named match-goers; a home-match note on police.json's shift_roster (first value); one Sunday morning service time across routines.json, crowd.json and timetables.json.
- No new file.

## Rules by id

- Law 5 (Time): R16 sits under it (FOUNDATION.md line 46); dated states come from the clock and one seed.
- Law 3 (People): states move people only through their own routines (G23).
- Law 1 (Knowing): people learn the day and the result as anyone does; nobody holds what the state did unless he saw or was told.
- Law 2 (Things): trestles, shutters and scarves are things with places.
- G12: crowds and noise as cover; the power cut's scope.
- G23: routines with real ends; props by date.
- G30: the calendar-fixed days stay fixed in a second run (RANKING line 112).
- R07: market and match crowds fold into a crowd version with a few kept faces.
- R15: a routine against a beat, and its data check, the model for rule 7.
- R17, R18: due times; the same save gives the same world.
- 2.1.2, 2.1.6, FIT-G9, FIT-G10, GD-02: the parts whose figures the rows read.

## Reference game method

- GTA V: traffic by day of the week, heavier at weekends (production/research/lane/REFERENCE-MECHANICS-2026-11-20.md M2.34, line 219, marked partly covered, weekday and weekend missing); traffic_rhythm now covers it. Scheduled world details at set hours (M2.37, line 222).
- Sleeping Dogs: street markets and vendors (M4.29, line 388), covered there by shops keeping hours.
- The Legend of Zelda: Majora's Mask: a fixed three-day cycle, chosen to make the game's data compact (production/research/game-clock/NOTE-2026-09-30.md line 37). The same idea as a dated table read by the clock.
- KCD1 and KCD2: people keep their routines when the player is away (game-clock NOTE line 24).
- How a shipped game states a dated day's effect on police strength, telephones or deadlines: not researched.

## From S2's research

- CUSTODY-DURATIONS-1990.md, answer 5: weekend arrests waited for Monday's court. This fills Sunday's deadlines field.
- BEAT-KIT-AND-IMPERSONATION-1990.md: none (the kit does not change by the day).
- ARM-LEG-GUN-FIGURES.md, WITNESS-CONTAMINATION.md, DUTY-AND-TRUST-IN-POLICE.md: none.

## Story choices for the advisor

1. Story S23's Saturday is 20 October, an away fixture, so "Saturday the street fills at three and five for the match" (ONE-SHOT-PROMPT line 427; STAGE2-MUST-HAPPEN-DRAFT.md line 314) cannot pass on the data. Options: (a) S23's line reads the away Saturday (the coach at 12:30, the result on the board by 17:30), and the home fill is proved in S24's week-two run on 27 October; (b) the fixtures move so 20 October is home, which changes the paper's printed results. Recommendation: (a).
2. Police on a home Saturday: the Hook's weekend beat constable at the ground from 13:30 to 18:00, a quiet window a player can learn. Recommendation: adopt as a first value and mark it for research before stage 3.
3. Who goes to the home match. Recommendation: the story lane picks at least six named men with free Saturday afternoons (none of the firm on shift), so the match empties windows and gives alibis.
4. Rule 9's four data fixes. Recommendation: windows 14:30 to 15:00 and 17:00 to 17:30; match crowds and the traffic bump on home Saturdays only; the Sunday morning service at 10:30, moving routines.json and crowd.json to the bells of the owner's pick of 2 December.
5. Adopt, merge or leave R16. Recommendation: merge into 2.1.6 as its effects table; keep STAGES.csv's R16 row as a pointer for its Unreal line.
6. Outside stage 2 (for job S5): GS260 and GS270 marked stage 2 while dated in week 4, and the printed poll tax march of 10 November against X-10. Recommendation: relabel GS260 and GS270 stage 3; the advisor reads the march under RULINGS line 116 (an off-map event in print, felt on the Hook only by who leaves) before stage 3's rows are written.

## For him

None. His rulings (RULINGS line 116; X-10) settle what states exist; the rest is within them.

## Sources read

- production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"; the brief S4-BRIEF.md.
- production/lane/build-plan/STAGE2-READINESS-1.md (branch pc2/stage2-readiness), lines 86, 111, 122, 127.
- production/lane/blueprint/questions/angles/RULES-R01-R23.md lines 89 to 99 (R15, R16).
- production/lane/blueprint/BLUEPRINT-02-town.md 2.1.6 (line 95) with its details and follow-ups, FIT-G9, FIT-G10; BLUEPRINT-12-general-rules.md lines 129, 150, 161, decisions table row 23 (line 511).
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 16, 213, 537, 538, 925.
- production/lane/blueprint/foundation/FOUNDATION.md A.1, A.3 (line 46); RANKING.md lines 27, 98, 112.
- production/lane/blueprint/BLUEPRINT-STATUS.json lines 30 to 36, 420 to 430.
- production/lane/build-plan/BUILD-PLAN.md lines 101, 133; STAGES.csv lines 186, 719; work/UNREAL-NEEDS.md lines 20 to 40, 105 to 108; NEW-STORIES.md N11, N13, N14.
- production/lane/ONE-SHOT-PROMPT.md S10 to S24 (lines 214 to 445), S18 and S23 in full.
- production/lane/story/STAGE2-MUST-HAPPEN-DRAFT.md story S23 (lines 306 to 329); story/paper/SPINE-CARDS.md calendar paragraph (line 28), S09 and S10.
- production/lane/blueprint/data: timetables.json (open points, market, match, special_days, traffic_rhythm, services, sound_timetable, weekly, events), crowd.json (open points, modifiers, match, market and chapel events), routines.json (rules; market and Sunday rows, by script), places.json (open points, place rows), police.json (shift_roster), light-weather.json (clock_rule), fares.json (pay), letters-and-print.json (calendar, paper).
- production/research/lane/stage2/*.md (all five; the custody and beat-kit files in full).
- production/research/lane/REFERENCE-MECHANICS-2026-11-20.md lines 219, 222, 388; production/research/game-clock/NOTE-2026-09-30.md lines 24, 37.
- RULINGS.md line 116; DECISIONS.md line 543; canon.md (searched).

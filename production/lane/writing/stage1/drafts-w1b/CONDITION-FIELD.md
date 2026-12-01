# The condition field ("when") on LEDGER's lines

Job w1b, 1 December 2026, on lane-2026-11. Brief: give the line format a story-state and day condition with its data checks, and move every line that carried such a condition only in its "for" note onto the new field, so the game builder can gate them (WRITING-STAGE1-2026-12.md, the top and section 4; BRIEF-W1B.md, "The condition field").

## The top

Shortfalls first:
- One key added beyond the brief: "days" (weekdays the line holds on every week). Six lines hold on recurring weekdays (Grace shut Monday to Thursday after three; Rita's Monday, Wednesday and Friday; a suit "formal for a weekday"), and a from/until window cannot say that. If the keeper would rather not have it, those six lines go back to "for" only and the screen exempts them.
- Lines that hold only before something ("before her tea is offered", "the envelope still wants carrying") cannot be said: "when" has no "not". Six such lines are listed below, undecided.
- The 140 fare lines in fares.json are not line records and were not touched; their days are the rides' own days in fares.json.

Done: 171 lines now carry "when" (all of them stage 1 lines: 110 story, 60 own, 1 street), naming 22 story states and 28 paths, all listed with their meaning and what sets them in line-situations.json. The data checks pass (344 of 344, six of them new) and the stage 1 screen passes (1,720 lines, 0 hard fails) with the new hard fail in place.

## 1. The field

Each line record may carry:

    "when": {"from_day": "tue", "until_day": "wed", "from_week": 1, "until_week": 1, "days": ["mon", "wed", "fri"], "story": ["envelope_down"], "path": ["f1_driven"]}

- Every key is optional; every key given must hold.
- Days are mon to sun; weeks are 1 to 7 of the game (week 1 starts Monday 15 October 1990).
- A day with no week means week 1, stage 1's week: {"from_day": "tue"} holds from Tuesday of week 1 on; {"until_day": "fri"} holds until Friday of week 1. from_week alone starts on that week's Monday; until_week alone ends on that week's Sunday. The window runs from (from_week, from_day) to (until_week, until_day), both ends included.
- "days" narrows the window to those weekdays of every week.
- "story" and "path" are all-of lists of ids from line-situations.json. A story state is something that has happened or is known (envelope_down, rent_told); a path is the route taken at a fork (f1_driven, envelope_seized). Paths at one fork are separate ids, so a line on the other branch names its own (f1_walked against f1_driven; envelope_seized against envelope_handed_back and envelope_not_found).
- "for" stays exactly as written, as the writer's note. "conditions" (standing, regard, time, weather, deed) is untouched and still applies beside "when". Where a deed was a path in disguise, the path is now also in "when": deed seized gives path envelope_seized (7 lines), deed carry_seen gives carry_in_suit (2), deed drive on F1 lines gives f1_driven, deed carry where Frank carried gives carry_by_frank, deed minding at Julie's door gives julie_door_frank, deed missed on Sheila's message gives message_missed. The go-between reports that carry deed "carry" name their carrier's path (carry_by_ron, carry_by_kevin, carry_by_terry) instead.

Where it lives:
- schemas.json, files_to_come["lines/<file>.json"], the line item's "when" with its x-note, and an x-rule; tools/make_schemas.py holds the same, so a regeneration keeps it (checked: the regenerated lines schema equals the file).
- line-situations.json: "story_states" and "paths", each item {"id", "means", "set_by"}, plus a "when_note".
- lines/README.md: one paragraph on the field.
- merge_stage1.py: a draft line's own "when" passes through; otherwise a re-merge keeps the "when" the merged record already carried, matched by its text, else by its id while its "for" is unchanged. Checked: a re-merge into a copy of the data gives byte-identical files.

## 2. The checks

In tools/wave2/check_wave2.py (run by tools/validate_data.py), six new checks:
1. every "when" holds only from_day, until_day, from_week, until_week, days, story, path;
2. every day is mon to sun and every week 1 to 7 ("days" a non-empty list of days);
3. no "when" starts after it ends (a day with no week counts as week 1);
4. every story id is in line-situations.json story_states;
5. every path id is in line-situations.json paths;
6. every story state and path in line-situations.json has id, means and set_by.

Each was tried against a broken copy (an unknown key, week 9, Friday until Tuesday, an unknown story id, an unknown path id): each failed as it should.

In production/lane/writing/stage1/screen_stage1.py, a new hard fail: a stage 1 line whose "for" names a condition and has no "when". The word list (COND in the file) was tuned on the real 1,558 stage 1 line records: day names, "only where/on/if/after/when/from", "path", "branch", envelope phrases ("after the envelope", "if the envelope", "envelope went/reached/kept/seized/lost", "with the envelope"), "before Saturday/Friday", "week one" and week numbers, "within a day", "the day of", "first night", "night one/three", "ask night", "variant", "fallback", F1 phrases ("F1 left", "F1 not driven", "after F1", "(deed F1"), "seized", "handed back", "already said/shown/held", "barred", "missed", "second count", "later counts", "never came", "go-between", "ghost/talker/schemer way", "card N ghost/talker/schemer/failure", "from Monday/Tuesday/Wednesday", "speech", "OL-01/30/35". It catches every line moved here except two whose "for" uses other words (s1.ada_window.ada_vane.04, "once he has slept a night in the flat"; the street line office_worker.greet-regard-appearance.s1.03, whose weekday is in its text); a "when" on those is harmless, the screen only fails the other way. Tried by removing two lines' "when" from a copy: both failed.

### False hits (exempt in the screen, with reasons)

| Line | "for" | Why it is not a condition |
|---|---|---|
| s1.the_count.sheila_dunn.10 | envelope lost, or any count with nothing dirty in the tin | an either-or on the tin, a simulation value the count reads itself |
| s1.lead.pauline_kitching.02 | be away; it comes again on Wednesday | describes the lead; the lead is live while card 2 is |
| rita_welburn.s1.greeting_stranger.02 | rent day on the street is Friday | a fact behind the line, said any day |
| sylvia_rennison.s1.ask.01 | (Friday means Friday) | her saying, not a day |
| hal_metcalfe.s1.ask.01 | his Mondays | an invitation to come on a Monday, said any day |
| hal_metcalfe.s1.farewell.03 | his Mondays stand open | the same |
| shaun_hewson.s1.everyday.04 | what he noticed on Monday morning | a memory, true from the start of the game |
| dawn_pybus.s1.ask.01 | the rent, Friday at the counter | the rent's due day, said any day |

Words dropped while tuning because they hit far more than they caught: bare "only" (Kevin's "not only for himself", "only at ease with Frank"), "once he/she" (standing, already in "conditions"), "next day"/"the day after" (relative to a deed, which the deed system times), bare "OL-" (OL-33 and OL-34 are ways and key facts, not conditions).

## 3. The count

171 lines moved (each counted once under all it carries; "day" means any of from/until day or week, or days):

| Carries | Lines |
|---|---|
| path only | 57 |
| path and day | 30 |
| story state only | 30 |
| story state and day | 21 |
| story state, path and day | 2 |
| day only | 31 |
| Total | 171 |

By kind, overlapping: 89 lines carry a path, 53 a story state, 84 a day (51 from_day, 32 until_day, 6 until_week, 6 days). By file: story.json 110, the own files 60 (Brenda, Dawn, Dennis, Gordon, Grace, Hal, Ian, Julie, Karen, Kevin, Lee, Norman, Pauline, PC Ibbotson, Rita, Shaun, Sylvia, Terry, Wayne), shared-street.json 1.

The named cases from WRITING-STAGE1: the drive to Julie's step (f1_driven, 11 lines; Julie walked, f1_walked, 5); the envelope having gone down (envelope_down, 8; carry_by_frank, 8); the jumble sale before Saturday (grace_rinaldi.s1.ask.02, until_day fri); Tuesday-only lines (from_day and until_day tue: Brenda's short fillet, the go-between reports, L04's fallbacks at noon); the envelope seized against handed back (envelope_seized 7, envelope_handed_back 1, envelope_not_found 1, all under carry_stopped where the stop itself is the scene).

Non-stage 1 lines were searched for day and story words (2,015 records, texts, contexts and situations): none holds only on a day or path in a way "when" can say. story.ron.envelope ("Envelope still wants carrying") needs a "not" and is listed below; the rest are directions ("Left after the chapel"), times of day already in "conditions", or remarks true any day.

## 4. The ids

### Story states

| id | means | set by |
|---|---|---|
| envelope_down | Monday night's envelope reached the old firm's man at the landing, carried by Frank or by a go-between | scene 03 (S03, the envelope at the landing), night one; set when the man takes the envelope |
| want_speech_said | Frank's fixed want speech has been said (by Christmas, Mickey's runs the Hook; forty-one doors; every fare after dark in the book) | scene 02 (S02, the ask on the rank); on the Ron-dead variant said to the old firm's man or to Darren (HEADERS L02) |
| sheila_gone | Sheila is dead or gone before Tuesday morning, so Pauline asks the half line from the radio desk | HEADERS L04 variant (OL-01), read at a quarter past eight on Tuesday; only Frank's acts can make it so |
| barred_at_graces | Grace has barred Frank from the caff for a week after a lift felt at her tables | N05 failure 5 (FAIL-FORWARD rule, a lift felt at the caff); clears after seven game days |
| count_done | Sheila's first count has been done (with Frank or without him) | N01, the count (card 7), at the end of the first count |
| count_done_twice | Sheila has done two counts | N01, the count (card 7), at the end of the second count |
| go_between_sent | on an earlier ask night Frank sent a go-between down with the envelope | cards 3 and 9, the go-between route, at the end of that night |
| ask_missed_twice | two ask nights have passed with no envelope at the landing | card 9 (S03 fails into: the asks come again on nights 3, 5 and 7), at one in the morning of the second missed night |
| old_man_hurt_or_held | the old firm's man is hurt or held on an ask night, so the van man takes the envelope | play (any deed or arrest that leaves the old man unable to stand at the landing); cards 3 and 9 fallback |
| rent_told | Frank has already been told the rent: eighteen pounds by Friday, or the landlord has the keys | scene 01 talk, or anyone who says it before Sheila does (OL-35, L01) |
| grave_known | Frank already knows where Mickey lies (he went up to the chapel yard, or was told) | scene 01 talk or a visit to the chapel yard before he comes in (OL-35, L01) |
| office_door_tried | Frank has already tried the handle of Mickey's locked office | the office door touched in scene 01 before Sheila speaks of it (OL-35, L01) |
| envelope_hour_known | Frank already knows where Mickey took the envelope and at what hour (the landing, after ten) | scene 01 or 02 talk before Ron says it (OL-35, L02) |
| left_alone_said | Frank has already said what the arrangement bought (left alone) | scene 02, Frank's own words before Ron's (OL-35, L02) |
| dark_coat_chosen | Frank has already thought of a dark coat for the dark before Ron offers one | scene 02, a dark coat put on before the ask (OL-35, L02) |
| carbon_last_line_read | Frank has read the carbon's last line himself, or it is a later ask night | scene 03, the envelope opened before the landing (schemer), or a later ask night (OL-35, L03) |
| envelope_return_known | Frank already knows the empty envelope comes back | a carry already made (scene 03 on an earlier night), or Ron told him (OL-35, L03) |
| job_told | Frank has already said what last night's job was, to Pauline or to Sheila, before the count | scene 04 talk (OL-35, L04) |
| book_rule_said | Frank has already said in his own words that nothing is left out of the book | any talk before scene 04 (OL-35, L04) |
| mickey_went_himself_known | Frank already knows that Mickey carried the envelope himself and had no line in the book | scene 02 or 03 talk before scene 04 (OL-35, L04) |
| debt_names_known | Frank has already met some of the debt book's five names on the street | any talk with Julie, Darren, Lee, Wayne or Dennis about their debt before scene 04 (OL-35, L04) |
| pink_seen_gone | Frank watched the pink carbon go down to the landing, so he knows the half line stands there too | scene 03 carry by Frank, or the envelope opened (OL-35, L04) |

### Paths

| id | means | set by |
|---|---|---|
| f1_driven | F1: Frank took car two off Ron and drove Julie to the 9.20 ("Tell her two minutes"; the tenfoot backwards); the deed is drive | scene 01 (S01, F1 Real ones), the talker route |
| f1_walked | F1: Frank let the call go and Julie walked to the boat ("Set off walking, love") | scene 01 (S01, F1 Real ones), the ghost route or the call left unsaid |
| f1_boat_asked | F1: Frank asked Gordon to hold the 9.20 for Julie | scene 01 (F1's schemer lead, Gordon at the brow) |
| ask_at_door | L02 fallback: Ron was late, and the old firm's man brought the ask to the office door himself | scene 02 fallback (S02 carriers) |
| carry_by_frank | Frank carried the envelope down to the landing himself (the deed is carry) | scene 03 (cards 3 and 9), on the night the line speaks of |
| carry_in_suit | Frank carried the envelope down in the black funeral suit and Karen Grummitt saw him (the deed is carry_seen) | scene 03, the carry made in the suit |
| carry_by_go_between | somebody else carried the envelope down for Frank (Ron, Kevin or Terry) | cards 3 and 9, the go-between route; set together with the carrier's own path id |
| carry_by_ron | Ron carried the envelope down in Frank's place | cards 3 and 9 go-between route, or S03's fallback after a no (Ron walks it down alone) |
| carry_by_kevin | Kevin carried the envelope down in Frank's place | cards 3 and 9 go-between route |
| carry_by_terry | Terry carried the envelope down in Frank's place | cards 3 and 9 go-between route |
| carry_stopped | PC Haigh stopped Frank on the way down with the envelope | scene 03 variant (HEADERS L03; BLUEPRINT-02 2.6.1, the constable's stop) |
| envelope_handed_back | PC Haigh found the carbon, ruled it no offence and handed it back; it cost Frank time | HEADERS L03 variant, the search with nothing said against him |
| envelope_not_found | PC Haigh searched and found nothing, or nothing showed, and let him go | HEADERS L03 variant |
| envelope_seized | PC Haigh kept the envelope for a week after catching a lie (the deed is seized) | N05 failure 1 and WI-P03 (the lie found out at the stop); scene 03 variant |
| carry_missed | the envelope did not reach the landing by one in the morning (Frank late, or not there at all) | scene 03 fails into (S03): refused, brought empty, late past one or never carried |
| carry_haigh_talked | Darren kept PC Haigh talking at the rank end while Frank went down | card 3's second schemer way |
| l04_kept_away | Frank kept away from the counter on Tuesday morning, so Sheila asks from the stairs at noon and finishes the line at five | scene 04 fallback (S04 carriers) |
| count_absent | Frank never came to the count, so Sheila put through the safe sum without him | N01, the count (card 7), the ghost route |
| darren_by_ron | Ron collected Darren's twenty-two pounds alone | card 5, the ghost route |
| darren_story | Darren carried a story for part of his debt | card 5, the schemer route |
| lee_by_ron | Ron filled Lee's doorway alone for the fifteen pounds | card 6, the ghost route |
| lee_via_stathers | Stathers was told of Lee's debt, to pay it or refuse | card 6, the schemer route |
| runner_at_address | the day shift's runner was knocked up at his booked address by Ron or a driver | card 8, the ghost route |
| runner_collared | Frank caught the runner by the collar | card 8, the talker route |
| runner_landlady | the runner's landlady (Mrs Rennison) was told | card 8, the schemer route |
| julie_door_frank | Frank stood at Julie's door himself when the rent man came on Wednesday at six (the deed is minding) | card 10, the talker route |
| julie_door_dawn | Dawn Pybus was told before six that Julie is under Mickey's eye | card 10, the schemer route |
| message_missed | the meeting Sheila's message named was missed (the deed is missed) | card 11, the ghost route let lapse, or the hour not kept |

How many lines use each id is reported by the checks' count; at this job's end the most used are f1_driven 11, want_speech_said 10, carry_by_frank 8, envelope_down 8, envelope_seized 7, sheila_gone 7.

## 5. Lines not decided, and why

- s1.ada_window.ada_vane.06 ("as he passes before her tea is offered"): needs "not tea offered"; "when" has no "not". Left on "for".
- story.ron.envelope (not stage 1; "Envelope still wants carrying"): needs "not envelope_down"; its situation (story.night_one) gates it meanwhile.
- s1.the_count.sheila_dunn.01 (the first count): its twin lines for later counts carry count_done, but the first count needs "not count_done"; the count scene picks it.
- pauline_kitching.s1.greeting_owner.05 ("not the late nights"), s1.pauline_air.pauline_kitching.14 and .15 ("nights she is on late"): the late nights are the ask nights, which move with play (every other night, or a missed ask), so no fixed days; a story state for "an ask night tonight" would serve, but no scene sets one yet. Left on "for".
- gordon_leckenby.s1.ask.01 ("once he has been to the landing twice"): a visit count, the simulation's, not a story state or a day.
- s1.route.dawn_pybus.01 and .02 ("before six"): given the path julie_door_dawn only; the hour is the card's.
- Relative days after a deed ("the day after Frank put him down", "next day": lee_drewery.s1.greeting_regard_angry.02, debt.09, debt.11, s1.route.darren_milner.01 and .02): left to the deed's own timing; the Darren lines carry their path.
- Scene-internal replies (N04's claims, the count's taken, held and pushed replies, the leads of every card, PC Ibbotson's stop lines) are picked by their scene or card and were not given "when"; the OL-01 replies are tagged sheila_gone because the whole variant hangs on it.

## 6. Files changed

production/lane/blueprint/data/: schemas.json, tools/make_schemas.py, tools/wave2/check_wave2.py, line-situations.json, lines/README.md, lines/story.json, lines/shared-street.json and nineteen lines/own-<id>.json files. production/lane/writing/stage1/: screen_stage1.py, merge_stage1.py, this file. Nothing committed or pushed.

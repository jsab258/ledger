# The radio's words and music briefs (draft)

ACCT2-NIGHT-1 job A, with ACCT2-NIGHT-2 job E's national headlines and fixes, 2026-12-08T16:47+01:00. A readable copy of RADIO-DRAFT.json, made from it by build/pc/radio_draft.py. Nothing here is voiced: the station's two voices are new and are cast only on his yes.

## Notes

- Written by ACCT2-NIGHT-1 job A on his work Mac, 8 to 9 December 2026, from stage-1-build's data (production/lane/blueprint/data) by build/pc/radio_draft.py, which checks every stated fact against that data and refuses to write if one disagrees. A draft for the advisor, never a brief his PC acts on until the advisor moves it into BRIEF.json.
- Shape: each item has BRIEF.json's fields (id, kind, speaker, words or music, length_s, path). When and how an item plays is in the top-level 'play' map, keyed by id, so the items keep that shape.
- Nothing here is to be voiced yet: the station's two voices (radio_presenter, radio_newsreader) are new and are cast only on his yes (blueprint 5.6.1, BUILD-METHOD 4.13). Until then each spoken item plays silence for its length and its text stands as the brief.
- The station's name, 'Lodestar Radio' on 102.6 FM, was decided by the advisor on 8 Dec 16:45 (point 1); earlier it was only proposed. sounds.json radio.stage_1.station.name is null and says the name is minted on the brand list (letters-and-print.json) and run through canon-gate. A web search on 8 Dec 2026 found no UK station of that name (to be confirmed by the advisor). It appears only in the idents, two links and the closedown; changing STATION and DIAL in the script and running it again changes every item.
- The programme grid and its three named presenters in sounds.json belong to Cutter FM, the pirate station that comes later, so this draft names no presenter and gives the programmes plain names (breakfast, dinner time dedications, teatime, late, Saturday, Sunday morning). The grid's hours are kept.
- Dedications: timetables.json radio_lines.dedications wants named adults 'flagged for the air' and at least 6 lines a kind; no person in data/people has such a flag, so these 10 name nobody and stay colour only. Named dedications wait for the flag.
- News: only fixed items of the Pilot's issues; none marked story_check, none of the optional items about the lead. Left out because the data disagrees with itself: issue_02_d (market days, which timetables.json says lose to Thursday), issue_10_e (the Washeteria's last wash at 10.30 pm, against places.json's 16:30 from 16 Nov), issue_14_d (Rovers away at Northwold on 1 Dec, against timetables.json's home game), and issue_08_d (it hints at who was paid for the glass). Film titles at the Tivoli are not said (no title check was possible). National headlines (second run): the advisor decided on 8 Dec 16:45 (point 3) that bulletins may carry a few real 1990 national headlines, dated to the game's own days. Six are added, two for each of Monday 15, Tuesday 16 and Wednesday 17 October 1990, each from Hansard or the Nobel Committee's press release; their sources, links and dates read are in build/pc/RADIO-NATIONAL-SOURCES.md, never in the words, and the script refuses to write if a headline's id, words, link or day disagrees with that file. timetables.json radio_lines still says 'no real news' and wants changing in the radio fold.
- Weather: always right (light-weather.json weather.radio_forecast). Today is 5 next-six-hours cases times 3 rest-of-day cases (15), tomorrow 3 cases times with or without a bright spell (6), each picked from the seeded draw itself, never from the day type alone, so no piece can be wrong. The sea area keeps timetables.json's four table rows (the bright spell has its own row), figures said as words, so the test that compares the sea line with its row should compare the words with the figures spelt out.
- Ferry pieces are made from timetables.json ferry by the script (BUILD-METHOD 4.13: never typed); the Sunday line is checked to equal ferry.sun.
- Adverts name only businesses places.json holds and the Tivoli (minted). Left out: the two pawnbrokers, Metcalfe's, the second-hand shop, the snooker hall, Agar's agents, Iveson's yard and the dock firms, each because it carries a story or crime use in the data, and all tobacco. The Washeteria's advert stops on 15 Nov and the Tivoli's on 28 Nov.
- Music: 11 period instrumentals (5.7.1: 10 to 12) and 2 jingle beds. Eight are tunes sounds.json already holds; three are new (Basin Top Shuffle, Weighhouse Lane, Tannery Row), titled after places canon and the data already hold, with no act: their titles need the brand check, and an act only if the advisor wants one. The data's act for Blue Hour Waltz, 'The Hallam Trio', is not said on air: Radio Hallam was a real local station, so the name should be looked at.
- Music file size: BUILD-METHOD 4.13 refuses any file over 500 KB. A WAV of 16-bit mono at 24 kHz holds only about 10 seconds in 500 KB, so the briefs ask for loops of 45 to 75 s as Ogg Vorbis, mono, about 48 kbit/s (about 270 to 450 KB). The advisor accepted Ogg Vorbis on 8 Dec 16:45 (point 4), and every music brief now names it as its file format; README's WAV rule covers voices only.
- Length of spoken items: pc_brief.py's rule (2.5 words a second, plus or minus 30%).

## Idents (5)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| ident.01 | presenter | Lodestar Radio. For the Hook, the quay and the whole of Meridian. | 3.3 to 6.3 | when between items, any live programme |
| ident.02 | presenter | You're with Lodestar Radio, one oh two point six. | 2.5 to 4.7 | when between items, any live programme |
| ident.03 | presenter | Lodestar Radio. Meridian's own station. | 1.4 to 2.6 | when between tunes on tape programmes, over jingle.bed.01 |
| ident.04 | presenter | Lodestar Radio. Keeping the town company, wet or dry. | 2.5 to 4.7 | when between items, any live programme |
| ident.05 | newsreader | Lodestar Radio news, on the hour. | 1.6 to 3.2 | when opens every bulletin, over jingle.bed.02 |

## Presenter links (36)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| link.breakfast.open | presenter | Good morning, Meridian. The breakfast show, the dock shift's on, and the kettle's on too. | 4.1 to 7.8 | when programme_open; programme breakfast; hours 06:00 |
| link.breakfast.wet | presenter | Morning. If you're out on the quay, keep your collar up. It's that sort of morning. | 4.4 to 8.4 | when filler; programme breakfast; weather_now drizzle, rain |
| link.breakfast.dry | presenter | Morning. Grey but dry on the Hook, which for October is a result. | 3.6 to 6.8 | when filler; programme breakfast; weather_now dry_overcast; dates 1990-10-15, 1990-10-31 |
| link.breakfast.post | presenter | The postman's on Quay Street, so if you're waiting on a letter, it's on its way. | 4.4 to 8.4 | when filler; programme breakfast; days mon-sat; hours 07:30-09:00 |
| link.breakfast.pilot | presenter | The Pilot's out this morning. Twenty-five pence at Peart's on Quay Street. | 3.3 to 6.3 | when filler; programme breakfast; days tue,fri; hours 06:30-09:00 |
| link.breakfast.bins | presenter | Bin day on the Hook. If yours isn't out, the lorry won't wait. | 3.6 to 6.8 | when filler; programme breakfast; days wed; hours 06:00-08:30 |
| link.breakfast.close | presenter | That's breakfast done. Stay with us, there's music all morning. | 2.8 to 5.2 | when programme_close; programme breakfast; hours 08:55 |
| link.dinner.open | presenter | Dinner time on Lodestar Radio. Ring the studio if you've someone to send a tune to. | 4.4 to 8.4 | when programme_open; programme dinner_dedications; hours 12:00 |
| link.dinner.close | presenter | That's dinner time over. Back to work, those of you who've got it. | 3.6 to 6.8 | when programme_close; programme dinner_dedications; hours 13:55 |
| link.teatime.open | presenter | The teatime show, and the lamps are coming on along the quay. For anyone on their way home. | 5.0 to 9.4 | when programme_open; programme teatime; hours 16:30 |
| link.teatime.market | presenter | Market day at Copper Row tomorrow, eight till four. The Quay's own stalls are out by Rinaldi's. | 4.7 to 8.9 | when filler; programme teatime; days wed |
| link.teatime.rinaldis | presenter | Rinaldi's on the quay is open till ten tonight, if you've not had your tea. | 4.1 to 7.8 | when filler; programme teatime; days fri,sat |
| link.teatime.bins | presenter | Bins out tonight on the Hook. The lorry's round first thing. | 3.0 to 5.8 | when filler; programme teatime; days tue |
| link.teatime.close | presenter | That's teatime. Stay with us for the evening. | 2.2 to 4.2 | when programme_close; programme teatime; hours 19:25 |
| link.late.open | presenter | Good evening. The late show, the quiet hours, and the line's open if you want a word. | 4.7 to 8.9 | when programme_open; programme late; hours 19:30 |
| link.late.door | presenter | If you're in, stay in. If you're out, mind the steps by the basin. They're slippery tonight. | 4.7 to 8.9 | when filler; programme late; weather_now drizzle, rain |
| link.late.chips | presenter | Dobson's on Back Parade is frying till half past eleven, if you're passing. | 3.6 to 6.8 | when filler; programme late; days mon-thu; hours 19:30-23:00 |
| link.late.chips_late | presenter | Dobson's on Back Parade is frying till half past twelve tonight. | 3.0 to 5.8 | when filler; programme late; days fri,sat; hours 19:30-00:00 |
| link.late.caller | presenter | Caller, you're on the air. Go ahead. | 1.9 to 3.7 | when phone_in; programme late |
| link.late.caller_gone | presenter | We've lost the caller. Never mind. Here's a tune instead. | 2.8 to 5.2 | when phone_in_end; programme late |
| link.late.last | presenter | Last tune of the night, then we're away. | 2.2 to 4.2 | when programme_close; programme late; hours 00:50 |
| link.closedown | presenter | That's Lodestar Radio closing down for the night. Back at six. Good night, Meridian. | 3.9 to 7.3 | when closedown; programme late; hours 01:00 |
| link.saturday.coach | presenter | Hookside Rovers are away today. The supporters' coach leaves the ferry rank at half past twelve. | 4.4 to 8.4 | when filler; programme saturday; match away; hours 10:00-12:25 |
| link.saturday.home | presenter | Hookside Rovers at home today at Ropewalk Park. Kick-off three o'clock. | 3.0 to 5.8 | when filler; programme saturday; match home; hours 10:00-14:45 |
| link.sunday.quiet | presenter | A quiet Sunday on the Hook. The newsagent's open till twelve, and the chapel bell rings before ten. | 5.0 to 9.4 | when filler; programme sunday_morning; days sun; hours 10:00-11:30; not_dates 1990-11-11 |
| link.tune.lamp_light_walk | presenter | That was Lamp Light Walk, from the Leadlights. | 2.2 to 4.2 | when after tune_lamp_light_walk |
| link.tune.quay_gate_shuffle | presenter | The Tallow Boys there, with Quay Gate Shuffle. Something to get you moving. | 3.6 to 6.8 | when after tune_quay_gate_shuffle |
| link.tune.ropewalk_rain | presenter | Ropewalk Rain, from Dana and the Ropewalk. A slow one for a wet day. | 3.9 to 7.3 | when after tune_ropewalk_rain |
| link.tune.quay_dance | presenter | That was Hessian Bay, and Quay Dance. Turn it up if you're on your own. | 4.1 to 7.8 | when after tune_quay_dance |
| link.tune.fog_signal | presenter | Fog Signal, from Quiet Ferris. | 1.4 to 2.6 | when after tune_fog_signal |
| link.tune.slow_kettle | presenter | The Pale Ringers there, with Slow Kettle. Nice and easy. | 2.8 to 5.2 | when after tune_slow_kettle |
| link.tune.heavy_bag_boogie | presenter | Heavy Bag Boogie, the Tallow Boys again. That one'll wake the quay. | 3.3 to 6.3 | when after tune_heavy_bag_boogie |
| link.tune.blue_hour_waltz | presenter | Blue Hour Waltz there. One for the late hours. | 2.5 to 4.7 | when after tune_blue_hour_waltz |
| link.tune.basin_top | presenter | That was Basin Top Shuffle. | 1.4 to 2.6 | when after tune_basin_top_shuffle |
| link.tune.weighhouse | presenter | Weighhouse Lane there. Something for the afternoon. | 1.9 to 3.7 | when after tune_weighhouse_lane |
| link.tune.tannery_row | presenter | Tannery Row, and a bit of a lift for the evening. | 3.0 to 5.8 | when after tune_tannery_row |

## Dedications (10)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| ded.shift.01 | presenter | This one goes out to the early shift on the fish dock. You know who you are. | 4.7 to 8.9 | when dedication; programme dinner_dedications; kind for_the_shift; pick at most 4 a programme, by the day's seed |
| ded.shift.02 | presenter | For the night shift at the cold stores, from someone who says you're never home. | 4.1 to 7.8 | when dedication; programme dinner_dedications; kind for_the_shift; pick at most 4 a programme, by the day's seed |
| ded.shift.03 | presenter | To everybody on the quay labouring in the wet today. This one's for you. | 3.9 to 7.3 | when dedication; programme dinner_dedications; kind for_the_shift; pick at most 4 a programme, by the day's seed |
| ded.birthday.01 | presenter | Many happy returns to a lady on Chapel Lane, who says she's not saying which one. | 4.4 to 8.4 | when dedication; programme dinner_dedications; kind birthday; pick at most 4 a programme, by the day's seed |
| ded.birthday.02 | presenter | A birthday on North Road today, and the card's in the post, apparently. | 3.6 to 6.8 | when dedication; programme dinner_dedications; kind birthday; pick at most 4 a programme, by the day's seed |
| ded.anniversary.01 | presenter | Congratulations to a couple on Back Parade. Forty years, and still talking. | 3.3 to 6.3 | when dedication; programme dinner_dedications; kind anniversary; pick at most 4 a programme, by the day's seed |
| ded.thanks.01 | presenter | A thank you to the driver who brought a gentleman home from the ferry in the rain. He didn't get your name. | 6.1 to 11.5 | when dedication; programme dinner_dedications; kind thanks; pick at most 4 a programme, by the day's seed |
| ded.thanks.02 | presenter | Thanks to whoever handed a purse in at Peart's. It's back with its owner. | 3.9 to 7.3 | when dedication; programme dinner_dedications; kind thanks; pick at most 4 a programme, by the day's seed |
| ded.get_well.01 | presenter | Get well soon to a regular at the Copper Kettle, from the ladies at the window table. | 4.7 to 8.9 | when dedication; programme dinner_dedications; kind get_well; pick at most 4 a programme, by the day's seed |
| ded.get_well.02 | presenter | A get well soon to a gentleman in the Infirmary, from his neighbours on Quay Street. | 4.4 to 8.4 | when dedication; programme dinner_dedications; kind get_well; pick at most 4 a programme, by the day's seed |

## News (53)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| news.open | newsreader | The news. Here on the Hook and around Meridian. | 2.5 to 4.7 | when after ident.05, every bulletin |
| news.none | newsreader | A quiet day for news in Meridian. | 1.9 to 3.7 | when a bulletin with no item in its window |
| news.weather_next | newsreader | And now the weather. | 1.1 to 2.1 | when after the last news item |
| news.close | newsreader | That's the news. More on the hour. | 1.9 to 3.7 | when closes every bulletin, after the ferry times |
| news.berths_notice | newsreader | The Harbour Board says berths three and four on the Hook quay will close to shipping from Monday the fifth of November, while the quay wall is repaired. | 7.8 to 14.6 | when hourly bulletin; from 1990-10-15; until 1990-11-04; source issue_01_a |
| news.jumble_sale | newsreader | The chapel roof fund holds a jumble sale at the chapel hall on Saturday the twentieth of October. Doors open at two, and admission is twenty pence. | 7.5 to 14.1 | when hourly bulletin; from 1990-10-15; until 1990-10-20; source issue_01_b |
| news.window_appeal | newsreader | Police are asking for witnesses after a shop window on Quay Street was smashed late on Friday the twelfth of October. The incident room is on nine six oh, six four oh. | 8.9 to 16.7 | when hourly bulletin; from 1990-10-15; until 1990-10-21; source issue_01_c |
| news.tivoli_thriller | newsreader | A new thriller opens at the Tivoli on Thursday. Performances at a quarter past five and at eight. All seats two pounds eighty, pensioners one pound fifty. | 7.5 to 14.1 | when hourly bulletin; from 1990-10-15; until 1990-10-17; source issue_01_d |
| news.rovers_13oct | newsreader | Football. Hookside Rovers drew one all with Easterby United at Ropewalk Park on Saturday, the equaliser three minutes from time. | 5.6 to 10.4 | when hourly bulletin; from 1990-10-15; until 1990-10-19; source issue_01_e |
| news.docker_fined | newsreader | A man who gave his name as a docker has been fined forty pounds by Meridian magistrates, for driving without due care on the Dock Road. | 7.2 to 13.6 | when hourly bulletin; from 1990-10-18; until 1990-10-23; source issue_02_b |
| news.harbour_vacancy | newsreader | The Harbour Board wants a quay labourer. Applications in writing, giving age and experience, to the Secretary, by Friday the sixteenth of November. | 6.4 to 12.0 | when hourly bulletin; from 1990-10-19; until 1990-11-16; source issue_02_c |
| news.rovers_20oct | newsreader | Saturday's football: Hookside Rovers lost two nil away at Thornwick Town. | 3.0 to 5.8 | when hourly bulletin; from 1990-10-20@17:00; until 1990-10-26; source fixture 1990-10-20 |
| news.van_stolen | newsreader | A van was stolen from the quay in the early hours of Saturday the twentieth of October. Police ask anyone with information to ring nine six oh, six four oh. | 8.3 to 15.6 | when hourly bulletin; from 1990-10-20@08:00; until 1990-10-28; source issue_04_b |
| news.poll_tax_meeting | newsreader | Meridian Against the Poll Tax holds a public meeting at the chapel hall on Thursday the twenty-fifth of October, at half past seven. Everyone is welcome. | 7.2 to 13.6 | when hourly bulletin; from 1990-10-22; until 1990-10-25; source issue_03_a |
| news.ferry_winter | newsreader | The Meridian Ferry's winter service runs half-hourly until half past five, with the last crossing from the Hook at eleven, Monday to Saturday. | 6.4 to 12.0 | when hourly bulletin; from 1990-10-22; until 1990-12-02; source issue_03_d |
| news.planning_notice | newsreader | A planning notice is up for seven Quay Street, to turn the empty shop into an estate agent's office. Comments to the Planning Officer by Friday the ninth of November. | 8.3 to 15.6 | when hourly bulletin; from 1990-10-22; until 1990-11-09; source issue_04_e |
| news.pybus_retires | newsreader | Mr Walter Pybus, who delivered the Pilot on the Hook for thirty years, has retired. | 4.1 to 7.8 | when hourly bulletin; from 1990-10-26; until 1990-10-31; source issue_04_d |
| news.advice_evening | newsreader | There's a free advice evening at the chapel hall on Tuesday the thirtieth of October at seven, for anyone who has had a poll tax summons. | 7.2 to 13.6 | when hourly bulletin; from 1990-10-26; until 1990-10-30; source issue_04_a |
| news.rovers_27oct | newsreader | Saturday's football: Hookside Rovers beat Fenby Albion two nil at Ropewalk Park. | 3.3 to 6.3 | when hourly bulletin; from 1990-10-27@17:00; until 1990-11-02; source fixture 1990-10-27 |
| news.meeting_heard | newsreader | About ninety people were at the chapel hall on Thursday the twenty-fifth for the meeting against the poll tax. They agreed to march on Saturday the tenth of November, from the Exchange at eleven. | 9.5 to 17.7 | when hourly bulletin; from 1990-10-26; until 1990-11-02; source issue_05_a |
| news.assault_appeal | newsreader | A man was assaulted near the quay on Sunday the twenty-eighth of October, between ten and eleven at night. Police ask anyone who saw anything to ring nine six oh, six four oh. | 9.2 to 17.2 | when hourly bulletin; from 1990-10-29; until 1990-11-04; source issue_05_b |
| news.gas_main | newsreader | Quay Street will be closed to traffic on Sunday the fourth of November, from eight till six, for gas main work. People on foot may pass. Householders should move cars off by Saturday night. | 9.5 to 17.7 | when hourly bulletin; from 1990-10-29; until 1990-11-03; source issue_05_c |
| news.caff_back_room | newsreader | Rinaldi's on the quay is opening its back room for the Harbour Board's staff on Friday dinner times. Tea stays at thirty pence. | 6.4 to 12.0 | when hourly bulletin; from 1990-10-30; until 1990-11-05; source issue_05_e |
| news.wrestling | newsreader | Professional wrestling at the Drill Hall tonight at half past seven. Ringside four pounds, unreserved two pounds fifty, tickets at the door. | 6.1 to 11.5 | when hourly bulletin; from 1990-11-02; until 1990-11-02@19:00; source issue_06_a |
| news.cigarettes_seized | newsreader | Customs officers at the dock gate have seized three thousand cigarettes from a van. The driver was released pending inquiries. | 5.6 to 10.4 | when hourly bulletin; from 1990-10-31@13:00; until 1990-11-06; source issue_06_d |
| news.march_signed | newsreader | Meridian Against the Poll Tax says two hundred people have signed up for the march on the tenth of November. | 5.6 to 10.4 | when hourly bulletin; from 1990-11-02; until 1990-11-09; source issue_06_e |
| news.rovers_3nov | newsreader | Saturday's football: Hookside Rovers lost three one away at Saltmarsh Athletic. | 3.0 to 5.8 | when hourly bulletin; from 1990-11-03@17:00; until 1990-11-09; source fixture 1990-11-03 |
| news.berths_closed | newsreader | Berths three and four on the Hook quay closed to shipping on Monday, as announced. The Harbour Board says the repairs will take until the New Year. | 7.5 to 14.1 | when hourly bulletin; from 1990-11-05; until 1990-11-12; source issue_07_a |
| news.gas_main_done | newsreader | Quay Street's gas main was renewed on Sunday, and the street reopened on time at six. | 4.4 to 8.4 | when hourly bulletin; from 1990-11-05; until 1990-11-09; source issue_07_c |
| news.holts_truck | newsreader | Holt's garage on Cold Store Road has a new recovery truck, and says it will pull anything off the quay road, day or night. | 6.7 to 12.5 | when hourly bulletin; from 1990-11-06; until 1990-11-16; source issue_07_d |
| news.march_tomorrow | newsreader | The march against the poll tax is tomorrow. Marchers assemble at the Exchange at eleven. | 4.1 to 7.8 | when hourly bulletin; from 1990-11-09; until 1990-11-09; source issue_08_a |
| news.march_today | newsreader | The march against the poll tax assembles at the Exchange at eleven this morning. | 3.9 to 7.3 | when hourly bulletin; from 1990-11-10; until 1990-11-10@10:59; source issue_08_a |
| news.dobsons_fryer | newsreader | Dobson's chip shop on Back Parade has a new fryer, Mr Dobson says. The shop stays shut on Sundays as ever. | 5.8 to 11.0 | when hourly bulletin; from 1990-11-09; until 1990-11-15; source issue_08_b |
| news.rovers_10nov | newsreader | Saturday's football: Hookside Rovers beat Northwold Rangers three one at Ropewalk Park. | 3.3 to 6.3 | when hourly bulletin; from 1990-11-10@17:00; until 1990-11-16; source fixture 1990-11-10 |
| news.march_done | newsreader | Marchers against the poll tax walked from the Exchange to the town hall on Saturday. Police counted eight hundred, the organisers fifteen hundred. There was no trouble. | 7.5 to 14.1 | when hourly bulletin; from 1990-11-12; until 1990-11-16; source issue_09_a |
| news.boxing_night | newsreader | A boxing night at the boxing club on The Quay, on Friday the sixteenth of November. Ten bouts, the first at half past seven. Ringside three pounds. | 7.5 to 14.1 | when hourly bulletin; from 1990-11-12; until 1990-11-16@19:00; source issue_09_b |
| news.old_time_dance | newsreader | The old-time dance is back at the chapel hall on Saturday the seventeenth of November, half past seven till eleven, with live music. Admission one pound fifty. | 7.5 to 14.1 | when hourly bulletin; from 1990-11-12; until 1990-11-17@19:00; source issue_09_c |
| news.rovers_17nov | newsreader | Saturday's football: Hookside Rovers lost one nil away at Fenby Albion. | 3.0 to 5.8 | when hourly bulletin; from 1990-11-17@17:00; until 1990-11-23; source fixture 1990-11-17 |
| news.ferry_unchanged | newsreader | The Meridian Ferry says its winter timetable is unchanged. The last crossing leaves the Hook at eleven. | 4.7 to 8.9 | when hourly bulletin; from 1990-11-20; until 1990-11-26; source issue_11_b |
| news.grocer_offer | newsreader | Hook Stores on Quay Street has eggs at eighty-five pence a dozen this week, and tinned pears two for sixty-nine pence. | 5.8 to 11.0 | when hourly bulletin; from 1990-11-20; until 1990-11-24; source issue_11_d |
| news.chapel_cups | newsreader | Mrs Winifred Duggleby, who cleans the chapel, has given the chapel hall a new set of cups. | 4.7 to 8.9 | when hourly bulletin; from 1990-11-20; until 1990-11-23; source issue_11_e |
| news.labourers_taken | newsreader | The Harbour Board has taken on two men as quay labourers, and says the wall repairs are on time. | 5.3 to 9.9 | when hourly bulletin; from 1990-11-23; until 1990-11-29; source issue_12_a |
| news.rovers_24nov | newsreader | Saturday's football: Hookside Rovers won two nil away at Easterby United. | 3.0 to 5.8 | when hourly bulletin; from 1990-11-24@17:00; until 1990-11-30; source fixture 1990-11-24 |
| news.last_meeting | newsreader | Meridian Against the Poll Tax holds its last meeting of the year at the chapel hall on Thursday. | 5.0 to 9.4 | when hourly bulletin; from 1990-11-26; until 1990-11-29; source issue_12_d |
| news.dobsons_price | newsreader | Fish and chips at Dobson's on Back Parade go up five pence, to one pound sixty-five. Mr Dobson says he's sorry for it. | 6.4 to 12.0 | when hourly bulletin; from 1990-11-27; until 1990-12-02; source issue_13_b |
| news.boxing_best | newsreader | The Hook's boxing club says its night on the sixteenth was its best attended for six years. | 4.7 to 8.9 | when hourly bulletin; from 1990-11-27; until 1990-12-02; source issue_13_c |
| news.tivoli_new | newsreader | The Tivoli's new programme runs until Wednesday the fifth of December. All seats two pounds eighty. | 4.4 to 8.4 | when hourly bulletin; from 1990-11-29; until 1990-12-02; source issue_14_c |
| news.nat.1990-10-15.nobel_peace | newsreader | The Soviet president, Mikhail Gorbachev, has been awarded this year's Nobel Peace Prize. The Norwegian Nobel Committee made the announcement in Oslo on Monday. | 6.7 to 12.5 | when hourly bulletin, after the local items; from 1990-10-15@16:00; until 1990-10-16; source build/pc/RADIO-NATIONAL-SOURCES.md |
| news.nat.1990-10-15.erm_statement | newsreader | The Chancellor, John Major, told the Commons on Monday that joining the European exchange rate mechanism will help bring inflation down. He said there will be no further cut in interest rates until it is safe to make one. | 10.9 to 20.3 | when hourly bulletin, after the local items; from 1990-10-15@16:00; until 1990-10-16; source build/pc/RADIO-NATIONAL-SOURCES.md |
| news.nat.1990-10-16.gulf_brigade | newsreader | The Prime Minister told MPs on Tuesday that a full armoured brigade is on its way to the Gulf: about eleven thousand people in all, with its support staff. | 8.1 to 15.1 | when hourly bulletin, after the local items; from 1990-10-16@16:00; until 1990-10-17; source build/pc/RADIO-NATIONAL-SOURCES.md |
| news.nat.1990-10-16.new_member | newsreader | Edward O'Hara took his seat in the Commons on Tuesday, as the new Member for Knowsley South. | 4.7 to 8.9 | when hourly bulletin, after the local items; from 1990-10-16@16:00; until 1990-10-17; source build/pc/RADIO-NATIONAL-SOURCES.md |
| news.nat.1990-10-17.cammell_laird | newsreader | The proposed sale of the Cammell Laird shipyard at Birkenhead was announced on Wednesday. The town's MP, Frank Field, told the Commons two thousand jobs are at stake. | 7.8 to 14.6 | when hourly bulletin, after the local items; from 1990-10-17@16:00; until 1990-10-18; source build/pc/RADIO-NATIONAL-SOURCES.md |
| news.nat.1990-10-17.by_elections | newsreader | The Commons moved on Wednesday to hold by-elections in Bootle and in Bradford North, after the deaths of both their MPs. | 5.8 to 11.0 | when hourly bulletin, after the local items; from 1990-10-17@16:00; until 1990-10-18; source build/pc/RADIO-NATIONAL-SOURCES.md |

## Weather (30)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| wx.now.dry_overcast | newsreader | On the Hook now, grey and dry. | 1.9 to 3.7 | now dry_overcast |
| wx.now.drizzle | newsreader | On the Hook now, a fine drizzle. | 1.9 to 3.7 | now drizzle |
| wx.now.rain | newsreader | On the Hook now, it's raining. | 1.6 to 3.2 | now rain |
| wx.now.bright | newsreader | On the Hook now, the sun's out, low and bright. | 2.8 to 5.2 | now bright_spell |
| wx.sea.intro | newsreader | For the boats. | 1.0 to 1.6 | when before the sea line, morning and evening bulletins |
| wx.today.same.dry | newsreader | It stays as it is for the next few hours, and then dry for the rest of the day. | 5.3 to 9.9 | next_six_hours same; rest_of_day_holds dry; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.same.drizzle | newsreader | It stays as it is for the next few hours, and after that, drizzle at times, but no proper rain. | 5.6 to 10.4 | next_six_hours same; rest_of_day_holds drizzle; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.same.rain | newsreader | It stays as it is for the next few hours, and after that, rain at times before the day's out. | 5.6 to 10.4 | next_six_hours same; rest_of_day_holds rain; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_drizzle.dry | newsreader | Drizzle coming on in the next few hours, and then dry for the rest of the day. | 4.7 to 8.9 | next_six_hours to_drizzle; rest_of_day_holds dry; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_drizzle.drizzle | newsreader | Drizzle coming on in the next few hours, and after that, drizzle at times, but no proper rain. | 5.0 to 9.4 | next_six_hours to_drizzle; rest_of_day_holds drizzle; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_drizzle.rain | newsreader | Drizzle coming on in the next few hours, and after that, rain at times before the day's out. | 5.0 to 9.4 | next_six_hours to_drizzle; rest_of_day_holds rain; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_rain.dry | newsreader | Rain coming in over the next few hours, and then dry for the rest of the day. | 4.7 to 8.9 | next_six_hours to_rain; rest_of_day_holds dry; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_rain.drizzle | newsreader | Rain coming in over the next few hours, and after that, drizzle at times, but no proper rain. | 5.0 to 9.4 | next_six_hours to_rain; rest_of_day_holds drizzle; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_rain.rain | newsreader | Rain coming in over the next few hours, and after that, rain at times before the day's out. | 5.0 to 9.4 | next_six_hours to_rain; rest_of_day_holds rain; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_dry.dry | newsreader | Drying up in the next few hours, though it stays grey, and then dry for the rest of the day. | 5.6 to 10.4 | next_six_hours to_dry; rest_of_day_holds dry; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_dry.drizzle | newsreader | Drying up in the next few hours, though it stays grey, and after that, drizzle at times, but no proper rain. | 5.8 to 11.0 | next_six_hours to_dry; rest_of_day_holds drizzle; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.to_dry.rain | newsreader | Drying up in the next few hours, though it stays grey, and after that, rain at times before the day's out. | 5.8 to 11.0 | next_six_hours to_dry; rest_of_day_holds rain; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.bright.dry | newsreader | A bright spell to come in the next few hours, low sun and glare on the wet, and then dry for the rest of the day. | 7.2 to 13.6 | next_six_hours bright; rest_of_day_holds dry; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.bright.drizzle | newsreader | A bright spell to come in the next few hours, low sun and glare on the wet, and after that, drizzle at times, but no proper rain. | 7.5 to 14.1 | next_six_hours bright; rest_of_day_holds drizzle; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.today.bright.rain | newsreader | A bright spell to come in the next few hours, low sun and glare on the wet, and after that, rain at times before the day's out. | 7.5 to 14.1 | next_six_hours bright; rest_of_day_holds rain; pick from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them |
| wx.tomorrow.dry | newsreader | Tomorrow, grey and dry all day. | 1.6 to 3.2 | tomorrow_holds dry_overcast; bright_spell False; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.tomorrow.dry_bright | newsreader | Tomorrow, dry, with a sunny interval around the middle of the day. | 3.3 to 6.3 | tomorrow_holds dry_overcast; bright_spell True; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.tomorrow.drizzle | newsreader | Tomorrow, grey, with drizzle at times, but no proper rain. | 2.8 to 5.2 | tomorrow_holds dry_overcast, drizzle; bright_spell False; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.tomorrow.drizzle_bright | newsreader | Tomorrow, drizzle at times, and a bright spell when it clears. | 3.0 to 5.8 | tomorrow_holds dry_overcast, drizzle; bright_spell True; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.tomorrow.rain | newsreader | Tomorrow, a wet day, with rain at times. | 2.2 to 4.2 | tomorrow_holds rain; bright_spell False; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.tomorrow.rain_bright | newsreader | Tomorrow, rain at times, with a bright spell after it. | 2.8 to 5.2 | tomorrow_holds rain; bright_spell True; pick from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens |
| wx.sea.dry_overcast | newsreader | Approaches: south-westerly three or 4. Sea slight. Visibility good. Overcast, dry. | 3.0 to 5.8 | when morning and evening bulletins; profile dry_overcast; check the table row of timetables.json radio_lines.sea_forecast, figures said as words |
| wx.sea.drizzle | newsreader | Approaches: westerly 4. Sea moderate. Visibility moderate in drizzle. | 2.5 to 4.7 | when morning and evening bulletins; profile drizzle; check the table row of timetables.json radio_lines.sea_forecast, figures said as words |
| wx.sea.rain | newsreader | Approaches: westerly five or 6. Sea rough. Visibility poor in rain. | 3.0 to 5.8 | when morning and evening bulletins; profile rain; check the table row of timetables.json radio_lines.sea_forecast, figures said as words |
| wx.sea.bright_spell | newsreader | Approaches: south-westerly 3. Sea slight. Visibility good. Sunny intervals. | 2.5 to 4.7 | when morning and evening bulletins; profile bright_spell; check the table row of timetables.json radio_lines.sea_forecast, figures said as words |

## Ferry times (61)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| ferry.next.0645 | newsreader | The next ferry leaves the Hook at a quarter to seven. | 3.0 to 5.8 | when in the hourly bulletin, when 06:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0715 | newsreader | The next ferry leaves the Hook at a quarter past seven. | 3.0 to 5.8 | when in the hourly bulletin, when 07:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0745 | newsreader | The next ferry leaves the Hook at a quarter to eight. | 3.0 to 5.8 | when in the hourly bulletin, when 07:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0815 | newsreader | The next ferry leaves the Hook at a quarter past eight. | 3.0 to 5.8 | when in the hourly bulletin, when 08:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0845 | newsreader | The next ferry leaves the Hook at a quarter to nine. | 3.0 to 5.8 | when in the hourly bulletin, when 08:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0915 | newsreader | The next ferry leaves the Hook at a quarter past nine. | 3.0 to 5.8 | when in the hourly bulletin, when 09:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.0945 | newsreader | The next ferry leaves the Hook at a quarter to ten. | 3.0 to 5.8 | when in the hourly bulletin, when 09:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1015 | newsreader | The next ferry leaves the Hook at a quarter past ten. | 3.0 to 5.8 | when in the hourly bulletin, when 10:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1045 | newsreader | The next ferry leaves the Hook at a quarter to eleven. | 3.0 to 5.8 | when in the hourly bulletin, when 10:45 is the next departure by the clock and the weekday; days mon-sat,sun |
| ferry.next.1115 | newsreader | The next ferry leaves the Hook at a quarter past eleven. | 3.0 to 5.8 | when in the hourly bulletin, when 11:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1145 | newsreader | The next ferry leaves the Hook at a quarter to twelve. | 3.0 to 5.8 | when in the hourly bulletin, when 11:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1215 | newsreader | The next ferry leaves the Hook at a quarter past twelve. | 3.0 to 5.8 | when in the hourly bulletin, when 12:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1245 | newsreader | The next ferry leaves the Hook at a quarter to one. | 3.0 to 5.8 | when in the hourly bulletin, when 12:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1315 | newsreader | The next ferry leaves the Hook at a quarter past one. | 3.0 to 5.8 | when in the hourly bulletin, when 13:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1345 | newsreader | The next ferry leaves the Hook at a quarter to two. | 3.0 to 5.8 | when in the hourly bulletin, when 13:45 is the next departure by the clock and the weekday; days mon-sat,sun |
| ferry.next.1415 | newsreader | The next ferry leaves the Hook at a quarter past two. | 3.0 to 5.8 | when in the hourly bulletin, when 14:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1445 | newsreader | The next ferry leaves the Hook at a quarter to three. | 3.0 to 5.8 | when in the hourly bulletin, when 14:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1515 | newsreader | The next ferry leaves the Hook at a quarter past three. | 3.0 to 5.8 | when in the hourly bulletin, when 15:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1545 | newsreader | The next ferry leaves the Hook at a quarter to four. | 3.0 to 5.8 | when in the hourly bulletin, when 15:45 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1615 | newsreader | The next ferry leaves the Hook at a quarter past four. | 3.0 to 5.8 | when in the hourly bulletin, when 16:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1645 | newsreader | The next ferry leaves the Hook at a quarter to five. | 3.0 to 5.8 | when in the hourly bulletin, when 16:45 is the next departure by the clock and the weekday; days mon-sat,sun |
| ferry.next.1715 | newsreader | The next ferry leaves the Hook at a quarter past five. | 3.0 to 5.8 | when in the hourly bulletin, when 17:15 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1800 | newsreader | The next ferry leaves the Hook at six o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 18:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1900 | newsreader | The next ferry leaves the Hook at seven o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 19:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.1945 | newsreader | The next ferry leaves the Hook at a quarter to eight. | 3.0 to 5.8 | when in the hourly bulletin, when 19:45 is the next departure by the clock and the weekday; days sun |
| ferry.next.2000 | newsreader | The next ferry leaves the Hook at eight o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 20:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.2100 | newsreader | The next ferry leaves the Hook at nine o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 21:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.2200 | newsreader | The next ferry leaves the Hook at ten o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 22:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.next.2300 | newsreader | The next ferry leaves the Hook at eleven o'clock. | 2.5 to 4.7 | when in the hourly bulletin, when 23:00 is the next departure by the clock and the weekday; days mon-sat |
| ferry.after.0715.0745 | newsreader | The boats after that: a quarter past seven, then a quarter to eight. | 3.6 to 6.8 | when after ferry.next.0645; days mon-sat |
| ferry.after.0745.0815 | newsreader | The boats after that: a quarter to eight, then a quarter past eight. | 3.6 to 6.8 | when after ferry.next.0715; days mon-sat |
| ferry.after.0815.0845 | newsreader | The boats after that: a quarter past eight, then a quarter to nine. | 3.6 to 6.8 | when after ferry.next.0745; days mon-sat |
| ferry.after.0845.0915 | newsreader | The boats after that: a quarter to nine, then a quarter past nine. | 3.6 to 6.8 | when after ferry.next.0815; days mon-sat |
| ferry.after.0915.0945 | newsreader | The boats after that: a quarter past nine, then a quarter to ten. | 3.6 to 6.8 | when after ferry.next.0845; days mon-sat |
| ferry.after.0945.1015 | newsreader | The boats after that: a quarter to ten, then a quarter past ten. | 3.6 to 6.8 | when after ferry.next.0915; days mon-sat |
| ferry.after.1015.1045 | newsreader | The boats after that: a quarter past ten, then a quarter to eleven. | 3.6 to 6.8 | when after ferry.next.0945; days mon-sat |
| ferry.after.1045.1115 | newsreader | The boats after that: a quarter to eleven, then a quarter past eleven. | 3.6 to 6.8 | when after ferry.next.1015; days mon-sat |
| ferry.after.1115.1145 | newsreader | The boats after that: a quarter past eleven, then a quarter to twelve. | 3.6 to 6.8 | when after ferry.next.1045; days mon-sat |
| ferry.after.1145.1215 | newsreader | The boats after that: a quarter to twelve, then a quarter past twelve. | 3.6 to 6.8 | when after ferry.next.1115; days mon-sat |
| ferry.after.1215.1245 | newsreader | The boats after that: a quarter past twelve, then a quarter to one. | 3.6 to 6.8 | when after ferry.next.1145; days mon-sat |
| ferry.after.1245.1315 | newsreader | The boats after that: a quarter to one, then a quarter past one. | 3.6 to 6.8 | when after ferry.next.1215; days mon-sat |
| ferry.after.1315.1345 | newsreader | The boats after that: a quarter past one, then a quarter to two. | 3.6 to 6.8 | when after ferry.next.1245; days mon-sat |
| ferry.after.1345.1415 | newsreader | The boats after that: a quarter to two, then a quarter past two. | 3.6 to 6.8 | when after ferry.next.1315; days mon-sat |
| ferry.after.1415.1445 | newsreader | The boats after that: a quarter past two, then a quarter to three. | 3.6 to 6.8 | when after ferry.next.1345; days mon-sat |
| ferry.after.1445.1515 | newsreader | The boats after that: a quarter to three, then a quarter past three. | 3.6 to 6.8 | when after ferry.next.1415; days mon-sat |
| ferry.after.1515.1545 | newsreader | The boats after that: a quarter past three, then a quarter to four. | 3.6 to 6.8 | when after ferry.next.1445; days mon-sat |
| ferry.after.1545.1615 | newsreader | The boats after that: a quarter to four, then a quarter past four. | 3.6 to 6.8 | when after ferry.next.1515; days mon-sat |
| ferry.after.1615.1645 | newsreader | The boats after that: a quarter past four, then a quarter to five. | 3.6 to 6.8 | when after ferry.next.1545; days mon-sat |
| ferry.after.1645.1715 | newsreader | The boats after that: a quarter to five, then a quarter past five. | 3.6 to 6.8 | when after ferry.next.1615; days mon-sat |
| ferry.after.1715.1800 | newsreader | The boats after that: a quarter past five, then six o'clock. | 3.0 to 5.8 | when after ferry.next.1645; days mon-sat |
| ferry.after.1800.1900 | newsreader | The boats after that: six o'clock, then seven o'clock. | 2.5 to 4.7 | when after ferry.next.1715; days mon-sat |
| ferry.after.1900.2000 | newsreader | The boats after that: seven o'clock, then eight o'clock. | 2.5 to 4.7 | when after ferry.next.1800; days mon-sat |
| ferry.after.2000.2100 | newsreader | The boats after that: eight o'clock, then nine o'clock. | 2.5 to 4.7 | when after ferry.next.1900; days mon-sat |
| ferry.after.2100.2200 | newsreader | The boats after that: nine o'clock, then ten o'clock. | 2.5 to 4.7 | when after ferry.next.2000; days mon-sat |
| ferry.after.2200.2300 | newsreader | The boats after that: ten o'clock, then eleven o'clock. | 2.5 to 4.7 | when after ferry.next.2100; days mon-sat |
| ferry.after.1345.1645 | newsreader | The boats after that: a quarter to two, then a quarter to five. | 3.6 to 6.8 | when after ferry.next.1045; days sun |
| ferry.after.1645.1945 | newsreader | The boats after that: a quarter to five, then a quarter to eight. | 3.6 to 6.8 | when after ferry.next.1345; days sun |
| ferry.last_tonight | newsreader | The last ferry tonight leaves the Hook at eleven. | 2.5 to 4.7 | when evening bulletins, Monday to Saturday; days mon-sat |
| ferry.gone.weekday | newsreader | That was the last boat tonight. The first one tomorrow is at a quarter to seven. | 4.4 to 8.4 | when after the last sailing, when tomorrow is Monday to Saturday; days sun-fri |
| ferry.gone.sunday | newsreader | That was the last boat tonight. Tomorrow's Sunday, and the first one is at a quarter to eleven. | 5.0 to 9.4 | when after the last sailing on a Saturday; days sat |
| ferry.sunday | newsreader | Sundays, four crossings: a quarter to eleven, a quarter to two, a quarter to five and a quarter to eight. | 5.6 to 10.4 | when once in the dedications programme; Saturday and Sunday bulletins; check equals ferry.sun (timetables.json) |

## Adverts (15)

| id | speaker | words | seconds | plays |
|---|---|---|---|---|
| ad.mickeys | newsreader | Need a car? Mickey's minicabs, at the bottom of Quay Street. Ring nine six oh, four one eight, day or night. | 5.8 to 11.0 | when between items, at most one an hour (first value); place mickeys; rule never while the place is shut all that day |
| ad.laveracks | presenter | Laverack's, the fishmonger on Quay Street. Fresh fish daily, shellfish and smoked fish. Closed Wednesday afternoons. | 4.4 to 8.4 | hours_said Wednesday early closing; when between items, at most one an hour (first value); place laveracks; rule never while the place is shut all that day |
| ad.hook_stores | newsreader | Hook Stores, the family grocer on Quay Street. High class provisions, open till half past five, and till one on a Monday. | 6.1 to 11.5 | when between items, at most one an hour (first value); place grocer; rule never while the place is shut all that day |
| ad.chandlery | presenter | Rope, paint, charts and twine. The ship chandler on Quay Street. Closed Tuesday afternoons. | 3.9 to 7.3 | when between items, at most one an hour (first value); place chandlery; rule never while the place is shut all that day |
| ad.ironmonger | newsreader | Tools and hardware, paints and paraffin, and keys cut while you wait. The ironmonger's on Quay Street. | 4.7 to 8.9 | when between items, at most one an hour (first value); place ironmonger; rule never while the place is shut all that day |
| ad.copper_kettle | presenter | Breakfasts, lunches and teas at the Copper Kettle on Quay Street. A pot of tea, thirty pence. | 4.7 to 8.9 | when between items, at most one an hour (first value); place tea_room; rule never while the place is shut all that day |
| ad.rinaldis | newsreader | Rinaldi's on the quay. Breakfast one pound eighty, dinner two pounds fifty, from six in the morning. | 4.7 to 8.9 | when between items, at most one an hour (first value); place caff; rule never while the place is shut all that day |
| ad.washeteria | presenter | The Washeteria on Quay Street. Service washes and dry cleaning, eight till eleven, every day of the week. | 5.0 to 9.4 | until 1990-11-15; when between items, at most one an hour (first value); place launderette; rule never while the place is shut all that day |
| ad.holts | newsreader | Holt's garage, Cold Store Road. Repairs, servicing and recovery. | 2.5 to 4.7 | when between items, at most one an hour (first value); place garage; rule never while the place is shut all that day |
| ad.car_lot | presenter | Used cars at the top of North Road. Come and look. Terms arranged. | 3.6 to 6.8 | when between items, at most one an hour (first value); place car_lot; rule never while the place is shut all that day |
| ad.dobsons | newsreader | Fish and chips at Dobson's, Back Parade. Dinner times and evenings, Monday to Saturday. | 3.9 to 7.3 | when between items, at most one an hour (first value); place chip_shop; rule never while the place is shut all that day |
| ad.barber | presenter | Gents' hairdressing on Chapel Lane. A haircut, four pounds. Closed Wednesday afternoons. | 3.3 to 6.3 | when between items, at most one an hour (first value); place barber; rule never while the place is shut all that day |
| ad.pilot | newsreader | The Meridian Pilot. Tuesdays and Fridays, twenty-five pence, at Peart's on Quay Street. | 3.6 to 6.8 | when between items, at most one an hour (first value); place newsagent; rule never while the place is shut all that day |
| ad.tivoli | presenter | At the Tivoli this week, shows at a quarter past five and at eight. All seats two pounds eighty, pensioners one pound fifty. | 6.4 to 12.0 | until 1990-11-28; when between items, at most one an hour (first value); place tivoli; rule never while the place is shut all that day |
| ad.regent_house | newsreader | Regent House on the Hook. Clean rooms, vacancies now. | 2.5 to 4.7 | when between items, at most one an hour (first value); place boarding_house; rule never while the place is shut all that day |

## Music briefs (13)

### tune_lamp_light_walk: Lamp Light Walk

- Act: The Leadlights
- Period: British guitar pop of 1987 to 1990, jangly and a little sad
- Tempo: 122 bpm, A major, 4/4
- Instruments: two clean electric guitars, one arpeggiated, one strummed; electric four-string low guitar; live drum kit, light snare
- Feel: a walk home under streetlights; bright chords, wistful lead
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_lamp_light_walk.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_quay_gate_shuffle: Quay Gate Shuffle

- Act: The Tallow Boys
- Period: late-1980s British indie pop with a shuffle beat
- Tempo: 138 bpm, C major, 4/4
- Instruments: acoustic guitar strummed hard; clean electric guitar; upright-sounding low strings, plucked; brushed snare and kick
- Feel: bouncy, brisk, a slight swing (0.15)
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_quay_gate_shuffle.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_ropewalk_rain: Ropewalk Rain

- Act: Dana and the Ropewalk
- Period: late-1980s British piano ballad, instrumental
- Tempo: 66 bpm, D minor, 4/4
- Instruments: felt piano; soft synth pad; fretless four-string low guitar; a single soft kick
- Feel: slow, rain on a window, restrained
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_ropewalk_rain.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_quay_dance: Quay Dance

- Act: Hessian Bay
- Period: British acid house of 1988 to 1990
- Tempo: 120 bpm, E minor, 4/4
- Instruments: drum machine kick on every beat; open hi-hat on the off-beat; handclap; squelching resonant low synth line (the acid sound); square-wave lead stab; string pad
- Feel: four to the floor, hypnotic, no vocal samples
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_quay_dance.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_fog_signal: Fog Signal

- Act: Quiet Ferris
- Period: British synth-pop of the mid to late 1980s
- Tempo: 108 bpm, F sharp minor, 4/4
- Instruments: analogue polysynth pad; square-wave lead; sequenced low synth line; drum machine with gated snare
- Feel: cool, steady, a foghorn-like low pad note
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_fog_signal.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_slow_kettle: Slow Kettle

- Act: The Pale Ringers
- Period: British reggae-influenced pop of the 1980s, one-drop groove
- Tempo: 76 bpm, A dorian, 4/4
- Instruments: off-beat guitar skank; round electric low-string line; organ bubble; one-drop drums with rimshot
- Feel: lilting, warm, unhurried
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_slow_kettle.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_heavy_bag_boogie: Heavy Bag Boogie

- Act: The Tallow Boys
- Period: British blues-boogie rock, late 1980s
- Tempo: 132 bpm, E mixolydian, 4/4
- Instruments: overdriven electric guitar, power chords; boogie low line on four-string guitar; rock drum kit; honky-tonk piano
- Feel: hard, driving, for the boxing club's radio
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_heavy_bag_boogie.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_blue_hour_waltz: Blue Hour Waltz

- Act: (the data's act, see notes)
- Period: a soft jazz piano trio waltz, as on an older record
- Tempo: 132 bpm, B flat major, 3/4
- Instruments: piano; upright double-size string instrument, plucked; brushes on snare and ride
- Feel: late, soft, slightly melancholy
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_blue_hour_waltz.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_basin_top_shuffle: Basin Top Shuffle

- Act: none yet (new tune)
- Period: British indie dance of 1989 and 1990, a loose shuffling breakbeat
- Tempo: 98 bpm, G minor, 4/4
- Instruments: shuffling live breakbeat with tambourine; wah-wah guitar; Hammond-style organ; melodic four-string low guitar
- Feel: loose, hazy, swaggering; no vocal and no sampled drum break from any record
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_basin_top_shuffle.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_weighhouse_lane: Weighhouse Lane

- Act: none yet (new tune)
- Period: British soul-pop of the late 1980s, instrumental
- Tempo: 96 bpm, E flat major, 4/4
- Instruments: electric piano; funk low line on four-string guitar, no slap; muted rhythm guitar; drum machine with live hi-hat; soft saxophone lead
- Feel: smooth, daytime, easy
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_weighhouse_lane.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### tune_tannery_row: Tannery Row

- Act: none yet (new tune)
- Period: British guitar rock ballad of the late 1980s, instrumental
- Tempo: 84 bpm, D major, 4/4
- Instruments: chorused clean electric guitar; sustained lead guitar; synth strings; electric four-string low guitar; big-room drums
- Feel: a slow build to a soaring last minute; evening
- Length: 45.0 to 75.0 s, loops cleanly; media/pc/radio/music/radio.tune_tannery_row.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### jingle.bed.01: station ident bed

- Act: none yet (new tune)
- Period: British local radio jingles of the late 1980s
- Tempo: 120 bpm, D major, 4/4
- Instruments: bright synth brass stab; low synth line; drum machine fill; a rising four-note motif (D, F sharp, A, D, as sounds.json jingle_tide_theme)
- Feel: upbeat, ends on a held chord for a spoken ident; no sung words
- Length: 5.0 to 8.0 s; media/pc/radio/music/radio.jingle.bed.01.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).

### jingle.bed.02: news bed

- Act: none yet (new tune)
- Period: British local radio news themes of the late 1980s
- Tempo: 110 bpm, A minor, 4/4
- Instruments: pulsing synth; low tom hits; short brass sting at the end
- Feel: urgent but short, room for 'news, on the hour' over it; no words
- Length: 6.0 to 9.0 s; media/pc/radio/music/radio.jingle.bed.02.ogg
- File format: Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)
- Rules: no vocals, no lyrics; no real song, band, melody, sample or sound-alike of a named artist; no reverb, no radio filter: the game adds the small-speaker filter (SND-23).


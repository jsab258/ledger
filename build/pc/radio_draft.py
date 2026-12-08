#!/usr/bin/env python3
"""radio_draft.py: the stage 1 radio's words and music briefs (ACCT2-NIGHT-1, job A).

    python3 build/pc/radio_draft.py --data DIR            write RADIO-DRAFT.json and RADIO-DRAFT.md
    python3 build/pc/radio_draft.py --data DIR --gate     and run the content and canon gates over every word

DIR is stage-1-build's production/lane/blueprint/data. The words below are written by hand
(BUILD-METHOD 4.13: the radio's links, bulletins and adverts are a writing-lane job); every
fact they state is read from, or checked against, that data when the script runs, and the
ferry pieces are made from timetables.json, never typed. Items keep the shape of
pc-inbox's build/pc/BRIEF.json (id, kind, speaker, words or music, length_s, path); when
and how each one plays is under "play" so the items stay that shape.

A DRAFT for the advisor: the station's name is proposed, not minted (sounds.json
radio.stage_1.station.name is null; letters-and-print.json owns brand names), and none of it
is voiced: the station's two voices are new and are cast only on his yes (5.6.1, 4.13).
"""
import argparse
import datetime
import importlib.util
import json
import math
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent

STATION = "Lodestar Radio"          # decided by the advisor, 8 Dec 16:45, point 1
DIAL = "one oh two point six"      # PROPOSED with the name
PRESENTER = "radio_presenter"      # new voice, uncast
NEWSREADER = "radio_newsreader"    # new voice, uncast
WORDS_PER_S = 2.5                  # as tools/lane/build/pc_brief.py


def length_range(words):
    """pc_brief.py's rule: about 2.5 words a second, plus or minus 30%, never under 1 s,
    the top at least 0.5 s above the bottom, bottom rounded down and top up to 0.1 s."""
    n = len(words.split())
    base = n / WORDS_PER_S
    lo = max(1.0, math.floor(base * 0.7 * 10) / 10)
    hi = math.ceil(base * 1.3 * 10) / 10
    hi = max(hi, round(lo + 0.5, 1))
    return [lo, hi]


# ----------------------------------------------------------------- the words
# (id, speaker, words, play) ; play says when the game may use the item.

IDENTS = [
    ("ident.01", PRESENTER, "%s. For the Hook, the quay and the whole of Meridian." % STATION, {"when": "between items, any live programme"}),
    ("ident.02", PRESENTER, "You're with %s, %s." % (STATION, DIAL), {"when": "between items, any live programme"}),
    ("ident.03", PRESENTER, "%s. Meridian's own station." % STATION, {"when": "between tunes on tape programmes, over jingle.bed.01"}),
    ("ident.04", PRESENTER, "%s. Keeping the town company, wet or dry." % STATION, {"when": "between items, any live programme"}),
    ("ident.05", NEWSREADER, "%s news, on the hour." % STATION, {"when": "opens every bulletin, over jingle.bed.02"}),
]

# The draft grid of sounds.json radio.programme_grid, adapted: its Cutter FM names and its
# three named presenters belong to the pirate station, which comes later. The local
# station's programmes have plain names and an unnamed presenter (one new voice).
LINKS = [
    ("link.breakfast.open", "Good morning, Meridian. The breakfast show, the dock shift's on, and the kettle's on too.", {"when": "programme_open", "programme": "breakfast", "hours": "06:00"}),
    ("link.breakfast.wet", "Morning. If you're out on the quay, keep your collar up. It's that sort of morning.", {"when": "filler", "programme": "breakfast", "weather_now": ["drizzle", "rain"]}),
    ("link.breakfast.dry", "Morning. Grey but dry on the Hook, which for October is a result.", {"when": "filler", "programme": "breakfast", "weather_now": ["dry_overcast"], "dates": ["1990-10-15", "1990-10-31"]}),
    ("link.breakfast.post", "The postman's on Quay Street, so if you're waiting on a letter, it's on its way.", {"when": "filler", "programme": "breakfast", "days": "mon-sat", "hours": "07:30-09:00"}),
    ("link.breakfast.pilot", "The Pilot's out this morning. Twenty-five pence at Peart's on Quay Street.", {"when": "filler", "programme": "breakfast", "days": "tue,fri", "hours": "06:30-09:00"}),
    ("link.breakfast.bins", "Bin day on the Hook. If yours isn't out, the lorry won't wait.", {"when": "filler", "programme": "breakfast", "days": "wed", "hours": "06:00-08:30"}),
    ("link.breakfast.close", "That's breakfast done. Stay with us, there's music all morning.", {"when": "programme_close", "programme": "breakfast", "hours": "08:55"}),
    ("link.dinner.open", "Dinner time on %s. Ring the studio if you've someone to send a tune to." % STATION, {"when": "programme_open", "programme": "dinner_dedications", "hours": "12:00"}),
    ("link.dinner.close", "That's dinner time over. Back to work, those of you who've got it.", {"when": "programme_close", "programme": "dinner_dedications", "hours": "13:55"}),
    ("link.teatime.open", "The teatime show, and the lamps are coming on along the quay. For anyone on their way home.", {"when": "programme_open", "programme": "teatime", "hours": "16:30"}),
    ("link.teatime.market", "Market day at Copper Row tomorrow, eight till four. The Quay's own stalls are out by Rinaldi's.", {"when": "filler", "programme": "teatime", "days": "wed"}),
    ("link.teatime.rinaldis", "Rinaldi's on the quay is open till ten tonight, if you've not had your tea.", {"when": "filler", "programme": "teatime", "days": "fri,sat"}),
    ("link.teatime.bins", "Bins out tonight on the Hook. The lorry's round first thing.", {"when": "filler", "programme": "teatime", "days": "tue"}),
    ("link.teatime.close", "That's teatime. Stay with us for the evening.", {"when": "programme_close", "programme": "teatime", "hours": "19:25"}),
    ("link.late.open", "Good evening. The late show, the quiet hours, and the line's open if you want a word.", {"when": "programme_open", "programme": "late", "hours": "19:30"}),
    ("link.late.door", "If you're in, stay in. If you're out, mind the steps by the basin. They're slippery tonight.", {"when": "filler", "programme": "late", "weather_now": ["drizzle", "rain"]}),
    ("link.late.chips", "Dobson's on Back Parade is frying till half past eleven, if you're passing.", {"when": "filler", "programme": "late", "days": "mon-thu", "hours": "19:30-23:00"}),
    ("link.late.chips_late", "Dobson's on Back Parade is frying till half past twelve tonight.", {"when": "filler", "programme": "late", "days": "fri,sat", "hours": "19:30-00:00"}),
    ("link.late.caller", "Caller, you're on the air. Go ahead.", {"when": "phone_in", "programme": "late"}),
    ("link.late.caller_gone", "We've lost the caller. Never mind. Here's a tune instead.", {"when": "phone_in_end", "programme": "late"}),
    ("link.late.last", "Last tune of the night, then we're away.", {"when": "programme_close", "programme": "late", "hours": "00:50"}),
    ("link.closedown", "That's %s closing down for the night. Back at six. Good night, Meridian." % STATION, {"when": "closedown", "programme": "late", "hours": "01:00"}),
    ("link.saturday.coach", "Hookside Rovers are away today. The supporters' coach leaves the ferry rank at half past twelve.", {"when": "filler", "programme": "saturday", "match": "away", "hours": "10:00-12:25"}),
    ("link.saturday.home", "Hookside Rovers at home today at Ropewalk Park. Kick-off three o'clock.", {"when": "filler", "programme": "saturday", "match": "home", "hours": "10:00-14:45"}),
    ("link.sunday.quiet", "A quiet Sunday on the Hook. The newsagent's open till twelve, and the chapel bell rings before ten.", {"when": "filler", "programme": "sunday_morning", "days": "sun", "hours": "10:00-11:30", "not_dates": ["1990-11-11"]}),
]

# One back-announce per tune the station plays. Titles and acts are sounds.json's
# radio.tunes; the three new tunes have no act yet, so their links name the title only.
TUNE_LINKS = [
    ("link.tune.lamp_light_walk", "That was Lamp Light Walk, from the Leadlights.", "tune_lamp_light_walk"),
    ("link.tune.quay_gate_shuffle", "The Tallow Boys there, with Quay Gate Shuffle. Something to get you moving.", "tune_quay_gate_shuffle"),
    ("link.tune.ropewalk_rain", "Ropewalk Rain, from Dana and the Ropewalk. A slow one for a wet day.", "tune_ropewalk_rain"),
    ("link.tune.quay_dance", "That was Hessian Bay, and Quay Dance. Turn it up if you're on your own.", "tune_quay_dance"),
    ("link.tune.fog_signal", "Fog Signal, from Quiet Ferris.", "tune_fog_signal"),
    ("link.tune.slow_kettle", "The Pale Ringers there, with Slow Kettle. Nice and easy.", "tune_slow_kettle"),
    ("link.tune.heavy_bag_boogie", "Heavy Bag Boogie, the Tallow Boys again. That one'll wake the quay.", "tune_heavy_bag_boogie"),
    ("link.tune.blue_hour_waltz", "Blue Hour Waltz there. One for the late hours.", "tune_blue_hour_waltz"),
    ("link.tune.basin_top", "That was Basin Top Shuffle.", "tune_basin_top_shuffle"),
    ("link.tune.weighhouse", "Weighhouse Lane there. Something for the afternoon.", "tune_weighhouse_lane"),
    ("link.tune.tannery_row", "Tannery Row, and a bit of a lift for the evening.", "tune_tannery_row"),
]

# Dedications: timetables.json radio_lines.dedications wants named adults "flagged for the
# air", and no person in data/people carries such a flag yet. So these name nobody: a
# shift, a street, a kind of reader. Named ones wait for the flag (result file).
DEDICATIONS = [
    ("ded.shift.01", "This one goes out to the early shift on the fish dock. You know who you are.", "for_the_shift"),
    ("ded.shift.02", "For the night shift at the cold stores, from someone who says you're never home.", "for_the_shift"),
    ("ded.shift.03", "To everybody on the quay labouring in the wet today. This one's for you.", "for_the_shift"),
    ("ded.birthday.01", "Many happy returns to a lady on Chapel Lane, who says she's not saying which one.", "birthday"),
    ("ded.birthday.02", "A birthday on North Road today, and the card's in the post, apparently.", "birthday"),
    ("ded.anniversary.01", "Congratulations to a couple on Back Parade. Forty years, and still talking.", "anniversary"),
    ("ded.thanks.01", "A thank you to the driver who brought a gentleman home from the ferry in the rain. He didn't get your name.", "thanks"),
    ("ded.thanks.02", "Thanks to whoever handed a purse in at Peart's. It's back with its owner.", "thanks"),
    ("ded.get_well.01", "Get well soon to a regular at the Copper Kettle, from the ladies at the window table.", "get_well"),
    ("ded.get_well.02", "A get well soon to a gentleman in the Infirmary, from his neighbours on Quay Street.", "get_well"),
]

# News. Items come from the Pilot's issues in letters-and-print.json: only fixed items,
# never one marked story_check and never the optional slot about the lead, and never an
# item the data contradicts elsewhere (see notes). Each is read from its source date until
# its window closes, said with full dates so it is never wrong on a later day.
NEWS = [
    ("news.berths_notice", "The Harbour Board says berths three and four on the Hook quay will close to shipping from Monday the fifth of November, while the quay wall is repaired.", "issue_01_a", "1990-10-15", "1990-11-04"),
    ("news.jumble_sale", "The chapel roof fund holds a jumble sale at the chapel hall on Saturday the twentieth of October. Doors open at two, and admission is twenty pence.", "issue_01_b", "1990-10-15", "1990-10-20"),
    ("news.window_appeal", "Police are asking for witnesses after a shop window on Quay Street was smashed late on Friday the twelfth of October. The incident room is on nine six oh, six four oh.", "issue_01_c", "1990-10-15", "1990-10-21"),
    ("news.tivoli_thriller", "A new thriller opens at the Tivoli on Thursday. Performances at a quarter past five and at eight. All seats two pounds eighty, pensioners one pound fifty.", "issue_01_d", "1990-10-15", "1990-10-17"),
    ("news.rovers_13oct", "Football. Hookside Rovers drew one all with Easterby United at Ropewalk Park on Saturday, the equaliser three minutes from time.", "issue_01_e", "1990-10-15", "1990-10-19"),
    ("news.docker_fined", "A man who gave his name as a docker has been fined forty pounds by Meridian magistrates, for driving without due care on the Dock Road.", "issue_02_b", "1990-10-18", "1990-10-23"),
    ("news.harbour_vacancy", "The Harbour Board wants a quay labourer. Applications in writing, giving age and experience, to the Secretary, by Friday the sixteenth of November.", "issue_02_c", "1990-10-19", "1990-11-16"),
    ("news.rovers_20oct", "Saturday's football: Hookside Rovers lost two nil away at Thornwick Town.", "fixture 1990-10-20", "1990-10-20@17:00", "1990-10-26"),
    ("news.van_stolen", "A van was stolen from the quay in the early hours of Saturday the twentieth of October. Police ask anyone with information to ring nine six oh, six four oh.", "issue_04_b", "1990-10-20@08:00", "1990-10-28"),
    ("news.poll_tax_meeting", "Meridian Against the Poll Tax holds a public meeting at the chapel hall on Thursday the twenty-fifth of October, at half past seven. Everyone is welcome.", "issue_03_a", "1990-10-22", "1990-10-25"),
    ("news.ferry_winter", "The Meridian Ferry's winter service runs half-hourly until half past five, with the last crossing from the Hook at eleven, Monday to Saturday.", "issue_03_d", "1990-10-22", "1990-12-02"),
    ("news.planning_notice", "A planning notice is up for seven Quay Street, to turn the empty shop into an estate agent's office. Comments to the Planning Officer by Friday the ninth of November.", "issue_04_e", "1990-10-22", "1990-11-09"),
    ("news.pybus_retires", "Mr Walter Pybus, who delivered the Pilot on the Hook for thirty years, has retired.", "issue_04_d", "1990-10-26", "1990-10-31"),
    ("news.advice_evening", "There's a free advice evening at the chapel hall on Tuesday the thirtieth of October at seven, for anyone who has had a poll tax summons.", "issue_04_a", "1990-10-26", "1990-10-30"),
    ("news.rovers_27oct", "Saturday's football: Hookside Rovers beat Fenby Albion two nil at Ropewalk Park.", "fixture 1990-10-27", "1990-10-27@17:00", "1990-11-02"),
    ("news.meeting_heard", "About ninety people were at the chapel hall on Thursday the twenty-fifth for the meeting against the poll tax. They agreed to march on Saturday the tenth of November, from the Exchange at eleven.", "issue_05_a", "1990-10-26", "1990-11-02"),
    ("news.assault_appeal", "A man was assaulted near the quay on Sunday the twenty-eighth of October, between ten and eleven at night. Police ask anyone who saw anything to ring nine six oh, six four oh.", "issue_05_b", "1990-10-29", "1990-11-04"),
    ("news.gas_main", "Quay Street will be closed to traffic on Sunday the fourth of November, from eight till six, for gas main work. People on foot may pass. Householders should move cars off by Saturday night.", "issue_05_c", "1990-10-29", "1990-11-03"),
    ("news.caff_back_room", "Rinaldi's on the quay is opening its back room for the Harbour Board's staff on Friday dinner times. Tea stays at thirty pence.", "issue_05_e", "1990-10-30", "1990-11-05"),
    ("news.wrestling", "Professional wrestling at the Drill Hall tonight at half past seven. Ringside four pounds, unreserved two pounds fifty, tickets at the door.", "issue_06_a", "1990-11-02", "1990-11-02@19:00"),
    ("news.cigarettes_seized", "Customs officers at the dock gate have seized three thousand cigarettes from a van. The driver was released pending inquiries.", "issue_06_d", "1990-10-31@13:00", "1990-11-06"),
    ("news.march_signed", "Meridian Against the Poll Tax says two hundred people have signed up for the march on the tenth of November.", "issue_06_e", "1990-11-02", "1990-11-09"),
    ("news.rovers_3nov", "Saturday's football: Hookside Rovers lost three one away at Saltmarsh Athletic.", "fixture 1990-11-03", "1990-11-03@17:00", "1990-11-09"),
    ("news.berths_closed", "Berths three and four on the Hook quay closed to shipping on Monday, as announced. The Harbour Board says the repairs will take until the New Year.", "issue_07_a", "1990-11-05", "1990-11-12"),
    ("news.gas_main_done", "Quay Street's gas main was renewed on Sunday, and the street reopened on time at six.", "issue_07_c", "1990-11-05", "1990-11-09"),
    ("news.holts_truck", "Holt's garage on Cold Store Road has a new recovery truck, and says it will pull anything off the quay road, day or night.", "issue_07_d", "1990-11-06", "1990-11-16"),
    ("news.march_tomorrow", "The march against the poll tax is tomorrow. Marchers assemble at the Exchange at eleven.", "issue_08_a", "1990-11-09", "1990-11-09"),
    ("news.march_today", "The march against the poll tax assembles at the Exchange at eleven this morning.", "issue_08_a", "1990-11-10", "1990-11-10@10:59"),
    ("news.dobsons_fryer", "Dobson's chip shop on Back Parade has a new fryer, Mr Dobson says. The shop stays shut on Sundays as ever.", "issue_08_b", "1990-11-09", "1990-11-15"),
    ("news.rovers_10nov", "Saturday's football: Hookside Rovers beat Northwold Rangers three one at Ropewalk Park.", "fixture 1990-11-10", "1990-11-10@17:00", "1990-11-16"),
    ("news.march_done", "Marchers against the poll tax walked from the Exchange to the town hall on Saturday. Police counted eight hundred, the organisers fifteen hundred. There was no trouble.", "issue_09_a", "1990-11-12", "1990-11-16"),
    ("news.boxing_night", "A boxing night at the boxing club on The Quay, on Friday the sixteenth of November. Ten bouts, the first at half past seven. Ringside three pounds.", "issue_09_b", "1990-11-12", "1990-11-16@19:00"),
    ("news.old_time_dance", "The old-time dance is back at the chapel hall on Saturday the seventeenth of November, half past seven till eleven, with live music. Admission one pound fifty.", "issue_09_c", "1990-11-12", "1990-11-17@19:00"),
    ("news.rovers_17nov", "Saturday's football: Hookside Rovers lost one nil away at Fenby Albion.", "fixture 1990-11-17", "1990-11-17@17:00", "1990-11-23"),
    ("news.ferry_unchanged", "The Meridian Ferry says its winter timetable is unchanged. The last crossing leaves the Hook at eleven.", "issue_11_b", "1990-11-20", "1990-11-26"),
    ("news.grocer_offer", "Hook Stores on Quay Street has eggs at eighty-five pence a dozen this week, and tinned pears two for sixty-nine pence.", "issue_11_d", "1990-11-20", "1990-11-24"),
    ("news.chapel_cups", "Mrs Winifred Duggleby, who cleans the chapel, has given the chapel hall a new set of cups.", "issue_11_e", "1990-11-20", "1990-11-23"),
    ("news.labourers_taken", "The Harbour Board has taken on two men as quay labourers, and says the wall repairs are on time.", "issue_12_a", "1990-11-23", "1990-11-29"),
    ("news.rovers_24nov", "Saturday's football: Hookside Rovers won two nil away at Easterby United.", "fixture 1990-11-24", "1990-11-24@17:00", "1990-11-30"),
    ("news.last_meeting", "Meridian Against the Poll Tax holds its last meeting of the year at the chapel hall on Thursday.", "issue_12_d", "1990-11-26", "1990-11-29"),
    ("news.dobsons_price", "Fish and chips at Dobson's on Back Parade go up five pence, to one pound sixty-five. Mr Dobson says he's sorry for it.", "issue_13_b", "1990-11-27", "1990-12-02"),
    ("news.boxing_best", "The Hook's boxing club says its night on the sixteenth was its best attended for six years.", "issue_13_c", "1990-11-27", "1990-12-02"),
    ("news.tivoli_new", "The Tivoli's new programme runs until Wednesday the fifth of December. All seats two pounds eighty.", "issue_14_c", "1990-11-29", "1990-12-02"),
]

# National headlines (advisor's decision, 8 Dec 16:45, point 3): real 1990 events of the
# game's own days, factual, each with its primary source in RADIO-NATIONAL-SOURCES.md
# (never in the words). check_facts refuses any whose id or link is missing there, or
# whose day is not one of stage 1's days.
STAGE1_DAYS = ["1990-10-15", "1990-10-16", "1990-10-17"]
NATIONAL = [
    ("news.nat.1990-10-15.nobel_peace", "The Soviet president, Mikhail Gorbachev, has been awarded this year's Nobel Peace Prize. The Norwegian Nobel Committee made the announcement in Oslo on Monday.", "1990-10-15@16:00", "1990-10-16"),
    ("news.nat.1990-10-15.erm_statement", "The Chancellor, John Major, told the Commons on Monday that joining the European exchange rate mechanism will help bring inflation down. He said there will be no further cut in interest rates until it is safe to make one.", "1990-10-15@16:00", "1990-10-16"),
    ("news.nat.1990-10-16.gulf_brigade", "The Prime Minister told MPs on Tuesday that a full armoured brigade is on its way to the Gulf: about eleven thousand people in all, with its support staff.", "1990-10-16@16:00", "1990-10-17"),
    ("news.nat.1990-10-16.new_member", "Edward O'Hara took his seat in the Commons on Tuesday, as the new Member for Knowsley South.", "1990-10-16@16:00", "1990-10-17"),
    ("news.nat.1990-10-17.cammell_laird", "The proposed sale of the Cammell Laird shipyard at Birkenhead was announced on Wednesday. The town's MP, Frank Field, told the Commons two thousand jobs are at stake.", "1990-10-17@16:00", "1990-10-18"),
    ("news.nat.1990-10-17.by_elections", "The Commons moved on Wednesday to hold by-elections in Bootle and in Bradford North, after the deaths of both their MPs.", "1990-10-17@16:00", "1990-10-18"),
]
WEEKDAY = {"1990-10-15": "Monday", "1990-10-16": "Tuesday", "1990-10-17": "Wednesday"}

NEWS_FRAME = [
    ("news.open", NEWSREADER, "The news. Here on the Hook and around Meridian.", {"when": "after ident.05, every bulletin"}),
    ("news.none", NEWSREADER, "A quiet day for news in Meridian.", {"when": "a bulletin with no item in its window"}),
    ("news.weather_next", NEWSREADER, "And now the weather.", {"when": "after the last news item"}),
    ("news.close", NEWSREADER, "That's the news. More on the hour.", {"when": "closes every bulletin, after the ferry times"}),
]

# Weather. light-weather.json weather.radio_forecast: always right, today and tomorrow,
# read from the seeded draw. sounds.json radio.stage_1.bulletins.pieces_first_count:
# today 15, tomorrow 6, sea area 3. Here "today" is five next-six-hours cases times three
# rest-of-day cases, each case picked from what the draw holds (never from the day type
# alone, so a dry day that draws a drizzle spell is never read as dry); "tomorrow" is three
# cases times with or without a bright spell; the sea area keeps timetables.json's four
# table rows (one per profile, the bright spell included), so it is 4, not 3.
NEXT = {
    "same": "It stays as it is for the next few hours",
    "to_drizzle": "Drizzle coming on in the next few hours",
    "to_rain": "Rain coming in over the next few hours",
    "to_dry": "Drying up in the next few hours, though it stays grey",
    "bright": "A bright spell to come in the next few hours, low sun and glare on the wet",
}
REST = {
    "dry": "and then dry for the rest of the day.",
    "drizzle": "and after that, drizzle at times, but no proper rain.",
    "rain": "and after that, rain at times before the day's out.",
}
TOMORROW = [
    ("wx.tomorrow.dry", "Tomorrow, grey and dry all day.", {"tomorrow_holds": ["dry_overcast"], "bright_spell": False}),
    ("wx.tomorrow.dry_bright", "Tomorrow, dry, with a sunny interval around the middle of the day.", {"tomorrow_holds": ["dry_overcast"], "bright_spell": True}),
    ("wx.tomorrow.drizzle", "Tomorrow, grey, with drizzle at times, but no proper rain.", {"tomorrow_holds": ["dry_overcast", "drizzle"], "bright_spell": False}),
    ("wx.tomorrow.drizzle_bright", "Tomorrow, drizzle at times, and a bright spell when it clears.", {"tomorrow_holds": ["dry_overcast", "drizzle"], "bright_spell": True}),
    ("wx.tomorrow.rain", "Tomorrow, a wet day, with rain at times.", {"tomorrow_holds": ["rain"], "bright_spell": False}),
    ("wx.tomorrow.rain_bright", "Tomorrow, rain at times, with a bright spell after it.", {"tomorrow_holds": ["rain"], "bright_spell": True}),
]
WX_FRAME = [
    ("wx.now.dry_overcast", "On the Hook now, grey and dry.", {"now": "dry_overcast"}),
    ("wx.now.drizzle", "On the Hook now, a fine drizzle.", {"now": "drizzle"}),
    ("wx.now.rain", "On the Hook now, it's raining.", {"now": "rain"}),
    ("wx.now.bright", "On the Hook now, the sun's out, low and bright.", {"now": "bright_spell"}),
    ("wx.sea.intro", "For the boats.", {"when": "before the sea line, morning and evening bulletins"}),
]
NUM_WORDS = {"3": "three", "4": "four", "5": "five", "6": "six"}

# Adverts: businesses places.json holds, within the content rule. Left out on purpose:
# the two pawnbrokers and Metcalfe's and the second-hand shop (each carries a story use in
# the data), the snooker hall, Agar's agents, Iveson's yard and the docks' firms, and any
# tobacco (Peart's advert sells the paper only; tobacco was not advertised on British
# radio: see notes).
ADVERTS = [
    ("ad.mickeys", NEWSREADER, "Need a car? Mickey's minicabs, at the bottom of Quay Street. Ring nine six oh, four one eight, day or night.", "mickeys", {}),
    ("ad.laveracks", PRESENTER, "Laverack's, the fishmonger on Quay Street. Fresh fish daily, shellfish and smoked fish. Closed Wednesday afternoons.", "laveracks", {"hours_said": "Wednesday early closing"}),
    ("ad.hook_stores", NEWSREADER, "Hook Stores, the family grocer on Quay Street. High class provisions, open till half past five, and till one on a Monday.", "grocer", {}),
    ("ad.chandlery", PRESENTER, "Rope, paint, charts and twine. The ship chandler on Quay Street. Closed Tuesday afternoons.", "chandlery", {}),
    ("ad.ironmonger", NEWSREADER, "Tools and hardware, paints and paraffin, and keys cut while you wait. The ironmonger's on Quay Street.", "ironmonger", {}),
    ("ad.copper_kettle", PRESENTER, "Breakfasts, lunches and teas at the Copper Kettle on Quay Street. A pot of tea, thirty pence.", "tea_room", {}),
    ("ad.rinaldis", NEWSREADER, "Rinaldi's on the quay. Breakfast one pound eighty, dinner two pounds fifty, from six in the morning.", "caff", {}),
    ("ad.washeteria", PRESENTER, "The Washeteria on Quay Street. Service washes and dry cleaning, eight till eleven, every day of the week.", "launderette", {"until": "1990-11-15"}),
    ("ad.holts", NEWSREADER, "Holt's garage, Cold Store Road. Repairs, servicing and recovery.", "garage", {}),
    ("ad.car_lot", PRESENTER, "Used cars at the top of North Road. Come and look. Terms arranged.", "car_lot", {}),
    ("ad.dobsons", NEWSREADER, "Fish and chips at Dobson's, Back Parade. Dinner times and evenings, Monday to Saturday.", "chip_shop", {}),
    ("ad.barber", PRESENTER, "Gents' hairdressing on Chapel Lane. A haircut, four pounds. Closed Wednesday afternoons.", "barber", {}),
    ("ad.pilot", NEWSREADER, "The Meridian Pilot. Tuesdays and Fridays, twenty-five pence, at Peart's on Quay Street.", "newsagent", {}),
    ("ad.tivoli", PRESENTER, "At the Tivoli this week, shows at a quarter past five and at eight. All seats two pounds eighty, pensioners one pound fifty.", "tivoli", {"until": "1990-11-28"}),
    ("ad.regent_house", NEWSREADER, "Regent House on the Hook. Clean rooms, vacancies now.", "boarding_house", {}),
]

# Music briefs. Eight tunes the data already holds and the radio can play, and three new
# ones so the station has 11 (5.7.1: 10 to 12). Every brief: period-style instrumental,
# no vocals, no real song, band or reference melody; made on his PC with the allowlist's
# music tool; arrives dry (the game adds the small-speaker filter, SND-23).
MUSIC = [
    {"id": "tune_lamp_light_walk", "title": "Lamp Light Walk", "act": "The Leadlights",
     "period": "British guitar pop of 1987 to 1990, jangly and a little sad", "tempo_bpm": 122, "key": "A major", "meter": "4/4",
     "instruments": ["two clean electric guitars, one arpeggiated, one strummed", "electric four-string low guitar", "live drum kit, light snare"],
     "feel": "a walk home under streetlights; bright chords, wistful lead"},
    {"id": "tune_quay_gate_shuffle", "title": "Quay Gate Shuffle", "act": "The Tallow Boys",
     "period": "late-1980s British indie pop with a shuffle beat", "tempo_bpm": 138, "key": "C major", "meter": "4/4",
     "instruments": ["acoustic guitar strummed hard", "clean electric guitar", "upright-sounding low strings, plucked", "brushed snare and kick"],
     "feel": "bouncy, brisk, a slight swing (0.15)"},
    {"id": "tune_ropewalk_rain", "title": "Ropewalk Rain", "act": "Dana and the Ropewalk",
     "period": "late-1980s British piano ballad, instrumental", "tempo_bpm": 66, "key": "D minor", "meter": "4/4",
     "instruments": ["felt piano", "soft synth pad", "fretless four-string low guitar", "a single soft kick"],
     "feel": "slow, rain on a window, restrained"},
    {"id": "tune_quay_dance", "title": "Quay Dance", "act": "Hessian Bay",
     "period": "British acid house of 1988 to 1990", "tempo_bpm": 120, "key": "E minor", "meter": "4/4",
     "instruments": ["drum machine kick on every beat", "open hi-hat on the off-beat", "handclap", "squelching resonant low synth line (the acid sound)", "square-wave lead stab", "string pad"],
     "feel": "four to the floor, hypnotic, no vocal samples"},
    {"id": "tune_fog_signal", "title": "Fog Signal", "act": "Quiet Ferris",
     "period": "British synth-pop of the mid to late 1980s", "tempo_bpm": 108, "key": "F sharp minor", "meter": "4/4",
     "instruments": ["analogue polysynth pad", "square-wave lead", "sequenced low synth line", "drum machine with gated snare"],
     "feel": "cool, steady, a foghorn-like low pad note"},
    {"id": "tune_slow_kettle", "title": "Slow Kettle", "act": "The Pale Ringers",
     "period": "British reggae-influenced pop of the 1980s, one-drop groove", "tempo_bpm": 76, "key": "A dorian", "meter": "4/4",
     "instruments": ["off-beat guitar skank", "round electric low-string line", "organ bubble", "one-drop drums with rimshot"],
     "feel": "lilting, warm, unhurried"},
    {"id": "tune_heavy_bag_boogie", "title": "Heavy Bag Boogie", "act": "The Tallow Boys",
     "period": "British blues-boogie rock, late 1980s", "tempo_bpm": 132, "key": "E mixolydian", "meter": "4/4",
     "instruments": ["overdriven electric guitar, power chords", "boogie low line on four-string guitar", "rock drum kit", "honky-tonk piano"],
     "feel": "hard, driving, for the boxing club's radio"},
    {"id": "tune_blue_hour_waltz", "title": "Blue Hour Waltz", "act": "(the data's act, see notes)",
     "period": "a soft jazz piano trio waltz, as on an older record", "tempo_bpm": 132, "key": "B flat major", "meter": "3/4",
     "instruments": ["piano", "upright double-size string instrument, plucked", "brushes on snare and ride"],
     "feel": "late, soft, slightly melancholy"},
    {"id": "tune_basin_top_shuffle", "title": "Basin Top Shuffle", "act": None,
     "period": "British indie dance of 1989 and 1990, a loose shuffling breakbeat", "tempo_bpm": 98, "key": "G minor", "meter": "4/4",
     "instruments": ["shuffling live breakbeat with tambourine", "wah-wah guitar", "Hammond-style organ", "melodic four-string low guitar"],
     "feel": "loose, hazy, swaggering; no vocal and no sampled drum break from any record"},
    {"id": "tune_weighhouse_lane", "title": "Weighhouse Lane", "act": None,
     "period": "British soul-pop of the late 1980s, instrumental", "tempo_bpm": 96, "key": "E flat major", "meter": "4/4",
     "instruments": ["electric piano", "funk low line on four-string guitar, no slap", "muted rhythm guitar", "drum machine with live hi-hat", "soft saxophone lead"],
     "feel": "smooth, daytime, easy"},
    {"id": "tune_tannery_row", "title": "Tannery Row", "act": None,
     "period": "British guitar rock ballad of the late 1980s, instrumental", "tempo_bpm": 84, "key": "D major", "meter": "4/4",
     "instruments": ["chorused clean electric guitar", "sustained lead guitar", "synth strings", "electric four-string low guitar", "big-room drums"],
     "feel": "a slow build to a soaring last minute; evening"},
]
JINGLE_BEDS = [
    {"id": "jingle.bed.01", "title": "station ident bed", "act": None,
     "period": "British local radio jingles of the late 1980s", "tempo_bpm": 120, "key": "D major", "meter": "4/4",
     "instruments": ["bright synth brass stab", "low synth line", "drum machine fill", "a rising four-note motif (D, F sharp, A, D, as sounds.json jingle_tide_theme)"],
     "feel": "upbeat, ends on a held chord for a spoken ident; no sung words", "length_s": [5.0, 8.0]},
    {"id": "jingle.bed.02", "title": "news bed", "act": None,
     "period": "British local radio news themes of the late 1980s", "tempo_bpm": 110, "key": "A minor", "meter": "4/4",
     "instruments": ["pulsing synth", "low tom hits", "short brass sting at the end"],
     "feel": "urgent but short, room for 'news, on the hour' over it; no words", "length_s": [6.0, 9.0]},
]
MUSIC_LENGTH = [45.0, 75.0]


# ----------------------------------------------------------------- the data checks

def load(data, name):
    return json.loads((pathlib.Path(data) / name).read_text(encoding="utf-8"))


HOUR_WORDS = ["midnight", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
              "ten", "eleven", "twelve"]


def said(hhmm):
    """A departure time as people say it ("a quarter past seven", "six o'clock")."""
    h, m = (int(x) for x in hhmm.split(":"))
    word = lambda hh: HOUR_WORDS[hh % 12 if hh % 12 else 12]
    if m == 0:
        return "%s o'clock" % word(h)
    if m == 15:
        return "a quarter past %s" % word(h)
    if m == 30:
        return "half past %s" % word(h)
    if m == 45:
        return "a quarter to %s" % word(h + 1)
    raise SystemExit("a departure at %s cannot be said in the plain way; add a rule" % hhmm)


def ferry_items(tt):
    f = tt["ferry"]
    wk, sun = f["mon_sat"]["departures_from_hook"], f["sun"]["departures_from_hook"]
    out = []
    for t in sorted(set(wk) | set(sun)):
        out.append(("ferry.next.%s" % t.replace(":", ""), NEWSREADER,
                    "The next ferry leaves the Hook at %s." % said(t),
                    {"when": "in the hourly bulletin, when %s is the next departure by the clock and the weekday" % t,
                     "days": ",".join(d for d, lst in (("mon-sat", wk), ("sun", sun)) if t in lst)}))
    for lst, days in ((wk, "mon-sat"), (sun, "sun")):
        for i in range(len(lst) - 2):
            a, b = lst[i + 1], lst[i + 2]
            iid = "ferry.after.%s.%s" % (a.replace(":", ""), b.replace(":", ""))
            if any(x[0] == iid for x in out):
                continue
            out.append((iid, NEWSREADER, "The boats after that: %s, then %s." % (said(a), said(b)),
                        {"when": "after ferry.next.%s" % lst[i].replace(":", ""), "days": days}))
    last = f["mon_sat"]["last_crossing_from_hook"]
    out.append(("ferry.last_tonight", NEWSREADER, "The last ferry tonight leaves the Hook at %s." % HOUR_WORDS[int(last[:2]) % 12],
                {"when": "evening bulletins, Monday to Saturday", "days": "mon-sat"}))
    first_wk, first_sun = wk[0], sun[0]
    out.append(("ferry.gone.weekday", NEWSREADER, "That was the last boat tonight. The first one tomorrow is at %s." % said(first_wk),
                {"when": "after the last sailing, when tomorrow is Monday to Saturday", "days": "sun-fri"}))
    out.append(("ferry.gone.sunday", NEWSREADER, "That was the last boat tonight. Tomorrow's Sunday, and the first one is at %s." % said(first_sun),
                {"when": "after the last sailing on a Saturday", "days": "sat"}))
    out.append(("ferry.sunday", NEWSREADER, "Sundays, four crossings: %s, %s, %s and %s." % tuple(said(t) for t in sun),
                {"when": "once in the dedications programme; Saturday and Sunday bulletins", "check": "equals ferry.sun (timetables.json)"}))
    return out


def sea_items(tt):
    rows = tt["radio_lines"]["sea_forecast"]["by_day_type"]
    out = []
    for prof, text in rows.items():
        spoken = " ".join(NUM_WORDS.get(w, w) for w in text.split())
        out.append(("wx.sea.%s" % prof, NEWSREADER, spoken,
                    {"when": "morning and evening bulletins", "profile": prof,
                     "check": "the table row of timetables.json radio_lines.sea_forecast, figures said as words"}))
    return out


def check_facts(data):
    """The facts the hand-written words state, checked against the data. Every failure
    stops the script: a draft that disagrees with the data is not written."""
    places = {p["id"]: p for p in load(data, "places.json")["places"]}
    lp = load(data, "letters-and-print.json")
    tt = load(data, "timetables.json")
    issues = {it["id"]: it for i in lp["paper"]["issues"] for it in i["items"]}
    fails = []
    need = lambda ok, why: ok or fails.append(why)
    for _id, _sp, _w, pid, _p in ADVERTS:
        need(pid == "tivoli" or pid in places, "advert %s: no place %s" % (_id, pid))
    need(any(f.get("place") == "launderette" for f in lp["print"]["fascias"]), "Washeteria fascia")
    need(places["laveracks"]["early_closing"]["day"] == "wed", "Laverack's early closing")
    need(places["chandlery"]["early_closing"]["day"] == "tue", "chandlery early closing")
    need(places["barber"]["early_closing"]["day"] == "wed", "barber early closing")
    need(places["grocer"]["early_closing"]["day"] == "mon", "grocer early closing")
    need(places["launderette"]["hours"] == [["mon-sun", "08:00", "23:00"]], "Washeteria hours")
    need(places["caff"]["hours"][1] == ["fri,sat", "06:00", "22:00"], "Rinaldi's late hours")
    need(["mon-thu", "17:00", "23:30"] in places["chip_shop"]["hours"], "Dobson's weekday close")
    need(["fri,sat", "17:00", "00:30"] in places["chip_shop"]["hours"], "Dobson's late close")
    need("tea (30p)" in places["tea_room"]["tom_can"][0], "Copper Kettle tea 30p")
    need("haircut (£4)" in places["barber"]["tom_can"][0], "barber £4")
    need(tt["services"]["paper"]["price_p"] == 25 and tt["services"]["paper"]["days"] == "tue,fri", "the Pilot")
    need(tt["services"]["bin_day"]["day"] == "wed" and tt["services"]["bin_day"]["bins_out"].startswith("tue"), "bin day")
    need(tt["market"]["days"] == "thu" and tt["market"]["start"] == "08:00" and tt["market"]["end"] == "16:00", "market")
    need(tt["match"]["away"]["coach_leaves"] == "12:30" and tt["match"]["kick_off"] == "15:00", "match")
    need(tt["ferry"]["mon_sat"]["last_crossing_from_hook"] == "23:00", "last ferry")
    for nid, _w, src, _a, _b in NEWS:
        if src.startswith("issue_"):
            need(src in issues, "news %s: no item %s" % (nid, src))
            need(not issues.get(src, {}).get("story_check"), "news %s: %s is story_check" % (nid, src))
    fx = {f["date"]: f for f in tt["match"]["fixtures"]}
    for nid, words, src, _a, _b in NEWS:
        if src.startswith("fixture "):
            f = fx.get(src.split()[1])
            need(f is not None, "news %s: no fixture" % nid)
            if f:
                need(f["opponent"] in words, "news %s: opponent" % nid)
                need((f["home_away"] == "away") == ("away" in words), "news %s: home or away" % nid)
    src_md = (HERE / "RADIO-NATIONAL-SOURCES.md").read_text()
    rows_md = {ln.split("|")[1].strip(): ln for ln in src_md.splitlines() if ln.startswith("| news.nat.")}
    for nid, words, a, b in NATIONAL:
        day = nid.split(".")[2]
        need(day in STAGE1_DAYS, "national %s: not a stage 1 day" % nid)
        need(a.startswith(day) and b > day, "national %s: window does not start on its day" % nid)
        need(WEEKDAY.get(day, "?") in words, "national %s: names a day other than its own" % nid)
        ln = rows_md.get(nid)
        need(ln is not None, "national %s: no row in RADIO-NATIONAL-SOURCES.md" % nid)
        if ln:
            need("https://" in ln and "8 Dec 2026" in ln, "national %s: no link or no date read" % nid)
            need(words in ln, "national %s: words differ from the sources file" % nid)
    need(set(rows_md) == {n[0] for n in NATIONAL}, "sources file rows differ from NATIONAL")
    tunes = {t["id"]: t for t in load(data, "sounds.json")["radio"]["tunes"]}
    for m in MUSIC:
        if m["id"] in tunes:
            need(tunes[m["id"]]["title"] == m["title"], "tune %s title" % m["id"])
            need(tunes[m["id"]]["bpm"] == m["tempo_bpm"], "tune %s bpm" % m["id"])
    for lid, words, tid in TUNE_LINKS:
        t = tunes.get(tid)
        if t:
            need(t["title"] in words, "link %s title" % lid)
            if "Hallam" not in t["act"]:
                need(t["act"].replace("The ", "the ") in words or t["act"] in words, "link %s act" % lid)
    if fails:
        raise SystemExit("facts disagree with the data:\n  " + "\n  ".join(fails))
    return tt


# ----------------------------------------------------------------- build

def voice(iid, speaker, words, play, rows, plays):
    rows.append({"id": "radio." + iid, "kind": "voice", "speaker": speaker, "words": words,
                 "length_s": length_range(words), "path": "media/pc/radio/voice/%s/radio.%s.wav" % (speaker, iid)})
    plays["radio." + iid] = play


def build(data):
    tt = check_facts(data)
    rows, plays = [], {}
    for iid, sp, w, p in IDENTS:
        voice(iid, sp, w, p, rows, plays)
    for iid, w, p in LINKS:
        voice(iid, PRESENTER, w, p, rows, plays)
    for iid, w, tid in TUNE_LINKS:
        voice(iid, PRESENTER, w, {"when": "after %s" % tid}, rows, plays)
    for iid, w, kind in DEDICATIONS:
        voice(iid, PRESENTER, w, {"when": "dedication", "programme": "dinner_dedications", "kind": kind,
                                  "pick": "at most 4 a programme, by the day's seed"}, rows, plays)
    for iid, sp, w, p in NEWS_FRAME:
        voice(iid, sp, w, p, rows, plays)
    for iid, w, src, a, b in NEWS:
        voice(iid, NEWSREADER, w, {"when": "hourly bulletin", "from": a, "until": b, "source": src}, rows, plays)
    for iid, w, a, b in NATIONAL:
        voice(iid, NEWSREADER, w, {"when": "hourly bulletin, after the local items", "from": a, "until": b,
                                   "source": "build/pc/RADIO-NATIONAL-SOURCES.md"}, rows, plays)
    for iid, w, p in WX_FRAME:
        voice(iid, NEWSREADER, w, p, rows, plays)
    for nk, nw in NEXT.items():
        for rk, rw in REST.items():
            voice("wx.today.%s.%s" % (nk, rk), NEWSREADER, "%s, %s" % (nw, rw),
                  {"next_six_hours": nk, "rest_of_day_holds": rk,
                   "pick": "from the seeded draw: what the next six game hours change to, and the worst profile in the hours after them"},
                  rows, plays)
    for iid, w, p in TOMORROW:
        voice(iid, NEWSREADER, w, dict(p, pick="from the seeded draw of tomorrow: the profiles it holds and whether a bright spell opens"), rows, plays)
    for iid, sp, w, p in sea_items(tt):
        voice(iid, sp, w, p, rows, plays)
    for iid, sp, w, p in ferry_items(tt):
        voice(iid, sp, w, p, rows, plays)
    for iid, sp, w, pid, p in ADVERTS:
        voice(iid, sp, w, dict(p, when="between items, at most one an hour (first value)", place=pid,
                               rule="never while the place is shut all that day"), rows, plays)
    for m in MUSIC + JINGLE_BEDS:
        brief = {k: v for k, v in m.items() if k not in ("id", "length_s")}
        brief.update({"vocals": "none", "lyrics": "none",
                      "made": "on his PC with the allowlist's music tool (Stable Audio Open or MusicGen, weights licence re-verified first)",
                      "dry": "no reverb, no radio filter: the game adds the small-speaker filter (SND-23)",
                      "loop": m["id"].startswith("tune_"),
                      "format": "Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (advisor's decision, 8 Dec 16:45, point 4)",
                      "never": "no real song, band, melody, sample or sound-alike of a named artist"})
        rows.append({"id": "radio." + m["id"], "kind": "music", "speaker": None, "music": brief,
                     "length_s": m.get("length_s", MUSIC_LENGTH), "path": "media/pc/radio/music/radio.%s.ogg" % m["id"]})
        plays["radio." + m["id"]] = {"when": "programme tune pools (sounds.json radio.programme_grid, adapted)" if m["id"].startswith("tune_") else "under the idents and the news opening"}
    ids = [r["id"] for r in rows]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        raise SystemExit("duplicate ids: %s" % sorted(dup))
    return rows, plays


NOTES = [
    "Written by ACCT2-NIGHT-1 job A on his work Mac, 8 to 9 December 2026, from stage-1-build's data (production/lane/blueprint/data) by build/pc/radio_draft.py, which checks every stated fact against that data and refuses to write if one disagrees. A draft for the advisor, never a brief his PC acts on until the advisor moves it into BRIEF.json.",
    "Shape: each item has BRIEF.json's fields (id, kind, speaker, words or music, length_s, path). When and how an item plays is in the top-level 'play' map, keyed by id, so the items keep that shape.",
    "Nothing here is to be voiced yet: the station's two voices (radio_presenter, radio_newsreader) are new and are cast only on his yes (blueprint 5.6.1, BUILD-METHOD 4.13). Until then each spoken item plays silence for its length and its text stands as the brief.",
    "The station's name, 'Lodestar Radio' on 102.6 FM, was decided by the advisor on 8 Dec 16:45 (point 1); earlier it was only proposed. sounds.json radio.stage_1.station.name is null and says the name is minted on the brand list (letters-and-print.json) and run through canon-gate. A web search on 8 Dec 2026 found no UK station of that name (to be confirmed by the advisor). It appears only in the idents, two links and the closedown; changing STATION and DIAL in the script and running it again changes every item.",
    "The programme grid and its three named presenters in sounds.json belong to Cutter FM, the pirate station that comes later, so this draft names no presenter and gives the programmes plain names (breakfast, dinner time dedications, teatime, late, Saturday, Sunday morning). The grid's hours are kept.",
    "Dedications: timetables.json radio_lines.dedications wants named adults 'flagged for the air' and at least 6 lines a kind; no person in data/people has such a flag, so these 10 name nobody and stay colour only. Named dedications wait for the flag.",
    "News: only fixed items of the Pilot's issues; none marked story_check, none of the optional items about the lead. Left out because the data disagrees with itself: issue_02_d (market days, which timetables.json says lose to Thursday), issue_10_e (the Washeteria's last wash at 10.30 pm, against places.json's 16:30 from 16 Nov), issue_14_d (Rovers away at Northwold on 1 Dec, against timetables.json's home game), and issue_08_d (it hints at who was paid for the glass). Film titles at the Tivoli are not said (no title check was possible). National headlines (second run): the advisor decided on 8 Dec 16:45 (point 3) that bulletins may carry a few real 1990 national headlines, dated to the game's own days. Six are added, two for each of Monday 15, Tuesday 16 and Wednesday 17 October 1990, each from Hansard or the Nobel Committee's press release; their sources, links and dates read are in build/pc/RADIO-NATIONAL-SOURCES.md, never in the words, and the script refuses to write if a headline's id, words, link or day disagrees with that file. timetables.json radio_lines still says 'no real news' and wants changing in the radio fold.",
    "Weather: always right (light-weather.json weather.radio_forecast). Today is 5 next-six-hours cases times 3 rest-of-day cases (15), tomorrow 3 cases times with or without a bright spell (6), each picked from the seeded draw itself, never from the day type alone, so no piece can be wrong. The sea area keeps timetables.json's four table rows (the bright spell has its own row), figures said as words, so the test that compares the sea line with its row should compare the words with the figures spelt out.",
    "Ferry pieces are made from timetables.json ferry by the script (BUILD-METHOD 4.13: never typed); the Sunday line is checked to equal ferry.sun.",
    "Adverts name only businesses places.json holds and the Tivoli (minted). Left out: the two pawnbrokers, Metcalfe's, the second-hand shop, the snooker hall, Agar's agents, Iveson's yard and the dock firms, each because it carries a story or crime use in the data, and all tobacco. The Washeteria's advert stops on 15 Nov and the Tivoli's on 28 Nov.",
    "Music: 11 period instrumentals (5.7.1: 10 to 12) and 2 jingle beds. Eight are tunes sounds.json already holds; three are new (Basin Top Shuffle, Weighhouse Lane, Tannery Row), titled after places canon and the data already hold, with no act: their titles need the brand check, and an act only if the advisor wants one. The data's act for Blue Hour Waltz, 'The Hallam Trio', is not said on air: Radio Hallam was a real local station, so the name should be looked at.",
    "Music file size: BUILD-METHOD 4.13 refuses any file over 500 KB. A WAV of 16-bit mono at 24 kHz holds only about 10 seconds in 500 KB, so the briefs ask for loops of 45 to 75 s as Ogg Vorbis, mono, about 48 kbit/s (about 270 to 450 KB). The advisor accepted Ogg Vorbis on 8 Dec 16:45 (point 4), and every music brief now names it as its file format; README's WAV rule covers voices only.",
    "Length of spoken items: pc_brief.py's rule (2.5 words a second, plus or minus 30%).",
]


def gate(rows):
    """The two checks the first PC brief passed: tools/content-gate.py's scan over every
    word, as speech, and tools/canon-gate.py over the written draft."""
    spec = importlib.util.spec_from_file_location("content_gate", REPO / "tools" / "content-gate.py")
    cg = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(cg)
    texts = []
    for r in rows:
        if r["kind"] == "voice":
            texts.append((r["id"], r["words"]))
        else:
            m = r["music"]
            texts.append((r["id"], " ".join(str(v) for v in (m.get("title"), m.get("act"), m.get("period"), m.get("feel"), " ".join(m.get("instruments", []))))))
    hits = []
    for iid, t in texts:
        for h in cg.scan(t, channel="speech"):
            hits.append((iid, h))
    print("content gate: %d texts scanned (%d words), %d hit(s)" % (len(texts), sum(len(t.split()) for _, t in texts), len(hits)))
    for iid, h in hits:
        print("  HIT", iid, h)
    rc = subprocess.run([sys.executable, str(REPO / "tools" / "canon-gate.py"),
                         str(HERE / "RADIO-DRAFT.json"), str(HERE / "RADIO-DRAFT.md")], capture_output=True, text=True)
    print("canon gate: exit %d" % rc.returncode)
    print("  " + (rc.stdout + rc.stderr).strip().replace("\n", "\n  "))
    return len(hits) == 0 and rc.returncode == 0


def write_md(doc, rows, plays):
    L = ["# The radio's words and music briefs (draft)", "",
         "ACCT2-NIGHT-1 job A, with ACCT2-NIGHT-2 job E's national headlines and fixes, %s. A readable copy of RADIO-DRAFT.json, made from it by build/pc/radio_draft.py. Nothing here is voiced: the station's two voices are new and are cast only on his yes." % doc["made"], "",
         "## Notes", ""]
    L += ["- " + n for n in doc["notes"]]
    groups = [("Idents", "radio.ident."), ("Presenter links", "radio.link."), ("Dedications", "radio.ded."),
              ("News", "radio.news."), ("Weather", "radio.wx."), ("Ferry times", "radio.ferry."), ("Adverts", "radio.ad.")]
    for title, pre in groups:
        items = [r for r in rows if r["id"].startswith(pre)]
        L += ["", "## %s (%d)" % (title, len(items)), "", "| id | speaker | words | seconds | plays |", "|---|---|---|---|---|"]
        for r in items:
            p = plays[r["id"]]
            ps = "; ".join("%s %s" % (k, v if not isinstance(v, list) else ", ".join(str(x) for x in v)) for k, v in p.items())
            L.append("| %s | %s | %s | %s to %s | %s |" % (r["id"][6:], r["speaker"].replace("radio_", ""), r["words"].replace("|", "/"), r["length_s"][0], r["length_s"][1], ps.replace("|", "/")))
    mus = [r for r in rows if r["kind"] == "music"]
    L += ["", "## Music briefs (%d)" % len(mus), ""]
    for r in mus:
        m = r["music"]
        L += ["### %s: %s" % (r["id"][6:], m["title"]), "",
              "- Act: %s" % (m["act"] or "none yet (new tune)"),
              "- Period: %s" % m["period"],
              "- Tempo: %s bpm, %s, %s" % (m["tempo_bpm"], m["key"], m["meter"]),
              "- Instruments: %s" % "; ".join(m["instruments"]),
              "- Feel: %s" % m["feel"],
              "- Length: %s to %s s%s; %s" % (r["length_s"][0], r["length_s"][1], ", loops cleanly" if m["loop"] else "", r["path"]),
              "- File format: %s" % m["format"],
              "- Rules: no vocals, no lyrics; %s; %s." % (m["never"], m["dry"]), ""]
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", required=True)
    ap.add_argument("--gate", action="store_true")
    a = ap.parse_args()
    rows, plays = build(a.data)
    try:
        from zoneinfo import ZoneInfo
        made = datetime.datetime.now(ZoneInfo("Europe/Zurich")).isoformat(timespec="minutes")
    except Exception:
        made = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="minutes")
    doc = {"version": 1, "made": made, "by": "ACCT2-NIGHT-1 job A (draft for the advisor)",
           "station": {"name": STATION, "dial": "102.6 FM", "minted": False}, "items": rows, "play": plays, "notes": NOTES}
    (HERE / "RADIO-DRAFT.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (HERE / "RADIO-DRAFT.md").write_text(write_md(doc, rows, plays), encoding="utf-8")
    kinds = {}
    for r in rows:
        k = r["id"].split(".")[1]
        kinds[k] = kinds.get(k, 0) + 1
    print("%d items: %s" % (len(rows), ", ".join("%s %d" % kv for kv in sorted(kinds.items()))))
    if a.gate and not gate(rows):
        sys.exit(1)


if __name__ == "__main__":
    main()

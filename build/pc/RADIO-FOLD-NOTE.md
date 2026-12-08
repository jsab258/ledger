# The radio fold: what was done, and the data line still to change

Written 8 December 2026 by the second account's fifth run (ACCT2-NIGHT-4, job K), on branch pc2/radio-fold, cut from origin/pc-inbox at 6c467cdfe. For the advisor to move to pc-inbox; nothing here is pushed there.

## What was folded

- build/pc/BRIEF.json is version 2: the 343 voice lines of version 1 unchanged (checked item by item), and the 223 radio items of pc2/radio-writing's build/pc/RADIO-DRAFT.json (made 8 Dec 16:47, after job E's national headlines, blues-boogie rock and Ogg Vorbis), 566 items in all. The fold is made by build/pc/radio_fold.py, never by hand (BUILD-METHOD 4.13), under the advisor's decisions of 8 Dec 16:45 (DECISIONS.md, lane-2026-11):
  - the station's 210 spoken items, in its two new voices, each marked "owed": "his casting": silent until his yes;
  - the 13 music items as Ogg Vorbis, their paths .ogg and their briefs naming the format (decision 4); none says "pub rock" (decision 5);
  - the national headline radio.news.nat.1990-10-17.cammell_laird no longer names the MP, whose first name is the game's lead's: it says "Birkenhead's MP told the Commons two thousand jobs are at stake." Its length is worked again by pc_brief.py's rule (7.0 to 13.0 seconds).
- build/pc/RADIO-PLAY.json: the draft's "play" map (when each item plays) and the station, keyed by id. It is for the game, not the PC.
- build/pc/README.md: what version 2 adds, the owed mark, and music as Ogg Vorbis.

## The data line that still says the radio carries no real news

On stage-1-build (2b0984cb5), production/lane/blueprint/data/timetables.json, line 2213, radio_lines.rules[1]:

The rule first names the canon content rule, then ends "; no real news". (Its other words are not quoted here: the content gate counts them anywhere.)

The advisor's decision 3 of 8 Dec 16:45, under his canon line of 8 Dec (real public figures in news headlines and bulletins only), lets bulletins carry a few real 1990 national headlines. The line's last clause needs changing under the lease, for example to "; real news only in bulletins' national headlines, factual and dated to the game's own days (canon, 8 Dec)". The wording is the advisor's.

Near it, and also behind the decisions, for the same change:
- line 2212, radio_lines.rules[0]: "the stage 1 station has no name yet (sounds.json radio.stage_1.station.name null)", while decision 1 names it Lodestar Radio, 102.6 FM;
- production/lane/blueprint/data/sounds.json, radio.stage_1.station.name, still null.
Not changed and not needed: timetables.json line 2121, talk.rules[2] ("no real person, event or news"), which governs what people say in talk, not the radio; content-words.json's two rules on live speech (lines 796 and 897), which the prepared bulletins are not.

## Checks

- build/pc/radio_fold.py check: 223 radio items, 0 faults. It was shown to catch five planted faults: a station voice not marked owed, a music file as WAV, the old headline back, "pub rock" back, and a cast voice (one of Ron's lines) marked owed.
- The content gate over every item (voice words on the speech channel, music briefs on the text channel): 566 items, 0 hits.
- The canon gate over BRIEF.json, RADIO-PLAY.json and radio_fold.py: clean (7,944 lines). One variable name in the script read as a brand at first and was renamed.

## For the advisor

- pc2/radio-writing's build/pc/radio_draft.py still writes the headline with the MP's name. If the draft is ever made again from it, the fold's check refuses the old words, but the script should take the change too.
- The real names the bulletins carry (the Soviet president, the Chancellor, the new Member for Knowsley South) stand under his canon line of 8 Dec; their sources are in pc2/radio-writing's RADIO-NATIONAL-SOURCES.md.
- The draft's open points carry over unchanged in its notes: the three new tune titles and the Blue Hour Waltz act need the brand check; named dedications wait for a flag in data/people.

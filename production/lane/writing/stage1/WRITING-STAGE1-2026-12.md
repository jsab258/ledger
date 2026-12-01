# The writing lane, stage 1's lines

Job w1, 1 December 2026, Swiss time, on lane-2026-11. Brief: the advisor's job text of 1 December (his pick of 30 Nov 23:03: each stage's lines written as soon as its story is settled, alongside building). Lines and their data only; no blueprint chapter touched.

## The top

Shortfalls first:
- Not written in this job: the Ledger's texts for stage 1's beats and the letters of the first three days (section 4). The allowance neared the 80% line, so the job stopped writing there. Both exist in the data from the prototype, but the Ledger's job and Day book lines still describe the prototype's first night ("The Monday bag ... Metcalfe's"), not the story lane's envelope at the landing, and the letters were not checked against the scenes.
- Also still owed: Frank's suggested lines for stage 1's decisions (3.6.5, the story.decisions bank: a yes, a no and a line that keeps talking for every decision); a named witness's remark per kind of deed (story.said_to_face) beyond the after_deed lines each person now has; the later rungs' own lines for the twenty people written here (282 lines, stages 2 and 3).
- The reader check's comparison set was paraphrased from memory by one model, so its baseline is soft (section 3).
- Lines that hold only from a certain day or on one path (the drive to Julie's step, the envelope having gone down, the jumble sale before Saturday, Tuesday-only lines) carry that only in their "for": the line format has no story-state or day condition, so the builder must gate them from "for" until the format gains one (section 4).

Done: 1,698 new lines in the line data, each in the speaker's voice from the people files, CAST.md and the casting sheets, written by Fable 5.2 at max effort for every named speaker and key scene and by Opus 5.5 for the street's shared lines; all pass the game's content gate and this job's screen; the data checks pass (338 of 338).

## 1. The count (before and after)

Stage 1 is Monday 15 October 1990 from ten past nine to Wednesday night: S01 to S09 and N01 to N06 (BUILD-PLAN section 2), the key scenes L01 to L04 (scenes 05 and 06 are Thursday and week two, see the disagreements). Counts by kind:

| Kind | Speakers | Owed before | Written now | Still owed |
|---|---|---|---|---|
| Key scenes L01 to L04, scripted | Frank, Sheila, Pauline, Ron, Darren, Julie, Gordon, Shaun, Kevin, the old firm's man | 0 (115 speech lines already written: 52 in the Frank-written scene 01, 18, 12, 33) | 0 | 0 |
| Key scenes, owed variants (OL-01, OL-30, OL-35, L02 to L04 fallbacks and variants) | Sheila, Pauline, Ron, PC Haigh, the old firm's man, Darren | about 36 | 40 | 0 |
| The first evening's story beats (the count N01, claims N02 and N04, failures N05, first sayings of "the new owner", Ada's window, Pauline on the air) | Sheila, Ron, Pauline, Ada, Grace, Darren and six others | about 65 | 65 (45 beats and Pauline's 20 on the air) | 0 |
| OL-32 routes (leads and the lines-and-scenes list), OL-33 window and doorway ways, OL-34 key facts | 22 speakers and kind:anyone | about 100 | 110 | 0 |
| OL-31 debt lines | Lee, Wayne, Julie, Dennis | 32 | 35 | 0 |
| Own street lines, stage 1's rungs (stranger and owner) | 20 first-week people: 36 each for the nine with 60 owed, 24 each for the eleven with 30 owed | 588 | 588 | 282 for later rungs |
| Own lines already written before this job | Ron 86, Darren 93, June 102, Father Walsh 103 | 0 | 0 | 0 |
| The street's shared lines (the 120 TO WRITE records, six each) | ten speaker kinds | 720 | 720 | 0 |
| The 27 fares' talk (six lines a ride) | 27 fare people | 140 (22 kept) | 140 | 0 |
| Ledger texts for stage 1's beats | Frank's book | not counted (prototype words stand) | 0 | to re-word (section 4) |
| Letters and notes of days 1 to 3 | Mickey, June, Pauline, Sheila, Ron, Agar | not counted (35 letters exist) | 0 | to check against the scenes |
| Total | | about 1,673 | 1,698 (623 own files, 215 story, 720 street, 140 fares) | 282 plus section 4 |

The 27 fares: the first rides offered Monday to Wednesday (24 by their days in fares.json), plus Wayne Harrison's Tuesday tail, Margaret Lofthouse's Monday parcel and Aidan Keogh's night call: 27, the same number as the oneshot-cars branch's written fares (BUILD-PLAN line 81).

Where the counts disagreed:
- BUILD-PLAN line 81 names "the story lane's scenes 01 to 06" for stage 1, but scene 05 is the Thursday and scene 06 week two; stage 1's span (Monday to Wednesday) holds 01 to 04. Lines here cover 01 to 04.
- BUILD-PLAN's span says "the ferry on Monday evening"; the lane's scene 01 and D15 put the ferry at ten past nine Monday morning, with the ask at twenty to ten that night. The lines follow the scenes.
- lines/README says 1,800 own lines over 51 people; the files' notes give 60 for the twelve most seen and 30 for the rest (FIT-L01). Stage 1's share is counted here as about 60% of each (36 or 24), the rungs stage 1 reaches; the rest is owed.
- Sheila, Ada, Alison and Danny keep shared lines by rule (3.6.3); Sheila's and Ada's stage 1 words are written as story lines (the count, the window), not own files.
- The writers' reports name further source disagreements that no line depends on (section 5).

## 2. What was written where

All in production/lane/blueprint/data/, merged by production/lane/writing/stage1/merge_stage1.py from the drafts in production/lane/writing/stage1/drafts/ (kept, so a later pass can see each line's "for"). Every merged record carries "stage1": true, its source, its words, its tokens and its conditions (standing, regard, time, deed).
- lines/own-<id>.json for Pauline Kitching, Kevin Needham, Terry Hodgson, Lee Drewery, Wayne Harrison, Julie Kettlewell, Dennis Iveson, Brenda Laverack, Rita Welburn, Grace Rinaldi, Hal Metcalfe, Sylvia Rennison, PC Ibbotson, Norman Dent, Mark Billany, Gordon Leckenby, Shaun Hewson, Karen Grummitt, Dawn Pybus, Ian Megginson: 623 lines (588 own, 35 debt; Pauline's 20 on-air lines went to story.json). Each file's TO WRITE marker now says what later rungs still owe.
- lines/story.json: 215 story lines (40 scene variants, 45 first-evening beats, Pauline's 20 on the air, 110 routes, help and key-fact lines) in situations story.L01 to story.L04, story.the_count, story.claim, story.fail_forward, story.name_said, story.ada_window, story.pauline_air, story.lead, story.route, story.window_way, story.self_way, story.key_fact.
- lines/shared-street.json: each of the 120 TO WRITE records now carries a status line and is followed by its six lines (720).
- fares.json: the 27 rides' lines in order (line_slots: fare.in, fare.ride, fare.ride, fare.pay, fare.out, fare.after); the kept prototype words stand.
- line-situations.json: the new situations (ask, refuse, gossip, debt, the story situations) with their line counts.
- Checks: production/lane/writing/stage1/screen_stage1.py (the content gate's patterns, Tom and Frankie, dashes, children, American words, gambling words, length caps, duplicates) and tools/validate_data.py.

## 3. The blind reader check

Method (as the story judge does it): 30 of the new lines drawn at random (seed 20261201; 10 own, 6 street, 6 fares, 8 story; reader-check/ledger-sample.json) were mixed with 30 lines from admired shipped games (Red Dead Redemption 2, Disco Elysium, The Witcher 3, Kingdom Come: Deliverance II, Pentiment, Sleeping Dogs, Yakuza 0, Kentucky Route Zero, Firewatch), disguised by the judge's recipe into the same port town by a separate Opus session that never saw the tested lines (reader-check/admired-set.json; paraphrased from memory, so "in the manner of" its game rather than a citation). A fresh Sonnet 5.5 reader saw only the shuffled, unlabelled sheet (reader-check/BLIND-SHEET.md) and scored each line 1 to 5 (reader-check/READER-VERDICT.json; key.json holds the key).

Result: LEDGER's lines averaged 3.7, the comparison 3.1. By kind, LEDGER against the comparison: named townspeople 4.2 against 3.6; passers-by 3.0 against 2.67; fares 3.83 against 2.83; story lines 3.5 against 3.0. One of the reader's ten weakest was LEDGER's (a driver's "You want to watch yourself on these roads, mate", 2); six of the ten strongest were LEDGER's (among them Ron on standing beside Frank next time with Lee, Gordon's fret on the far bank, Sylvia's "Nobody goes up to Miss Suddaby", Neville Kaye's marine paint, Sheila's "make it look earned" and Pauline's "I only do cars"). The reader's pattern: weak lines are generic filler and lines that explain; strong ones carry a named person, a trade detail or local knowledge.

Rewritten once: the twelve LEDGER lines scored 3 or under (reader-check/weak-ledger.json): six named lines by Fable (reader-check/rewrites-named.json: Darren, the old firm's man, Sheila, Ada, Dorothy Kirkup, Keith Garbutt) and five passers-by by Opus, plus the night watchman's line of the same shape as the weak shopkeeper's. The window line's {landmark} is a template filled in play, kept. Caveat: the comparison set is one model's memory of the kind, so the margin is a screen, not proof; the story judge's own rule (a real line-for-line shelf) would be the stronger test.

## 4. Still owed, and why

- The Ledger's texts for stage 1's beats (ledger-texts.json: job_steps, day_book, open_items) re-worded from the prototype's first night to the lane's scenes: F1 the call, the ask on the rank, the envelope at the landing, the line in the book, the debt book's five names, the count; and the letters and notes of days 1 to 3 (letters-and-print.json: note_june, note_pauline_slip, note_sheila_tin, note_ron, letter_mickey_will, letter_agar_first) checked against scenes 01 to 04. Not done: the allowance neared 80%. Next job's first item.
- Frank's suggested lines for stage 1's decisions (3.6.5; N02's acts by pad: an offer with its sum, a rumour, a promise, a claim, a lie, a threat and a bluff) and the story.said_to_face bank by deed kind.
- The 282 own lines for rungs nowak, frank and portsman (stages 2 and 3).
- Lines that hold on one path only carry the path in their "for", because the line format has no story-state condition (the drive to Julie's step, the envelope having gone down, week-bound lines such as the jumble sale): the builder gates them from "for", or the format gains a state condition (recommended, a data-shape change for the keeper).
- Duplicate pairs to choose between: Sheila on the envelope the police keep, and the old firm's man to a go-between, each written once in story.fail_forward and once in story.route.

## 5. Source disagreements the writers met (no line depends on them)

Last boat twenty to eleven (scene 03) against 23:00 (timetables.json) and the sailing chalked 9.20 against 09:15; Pauline nineteen years on the radio (scenes) against eleven (card); Kevin and Terry's years; Dawn Pybus as D.P. (CAST, scene 01) against Mr Askew and "Pybus not used" (timetables, letters); one of Danny's men lodges at Regent House, not Danny (people file, CAST, D20); Wayne Harrison Rita's hand (CAST) against his own pawn on North Road (places.json); Rinaldi's shut at three against "the caff at six" (S09); the constable keeping the carbon a week (N05, WI-P03, the job data) against handing it back at the cost of time (HEADERS L03), both written; Lee at the fish dock (card) against the pen (routine, scene 08); Susan Coverdale's kept fare line says "Mr Nowak" against stage 1's rung; Bill Huxtable's kept fare line has Kevin already paying at the gate (a week-two event); Ruddock's kept line gives the contract to the Harbour Office where the frame gives it to Tharratt; Alison Sedman's fare by day (fares.json) against Thursday night (S08); the burned warehouse No. 4 (cards) against 5 Basin Top (places.json); the tin as dirty money (decision 5) against fare money in the tin (scenes 04, 09). These go to the keeper's list; the kept fare lines that break stage 1's rung (Susan, Bill) are flagged for the story lane.

## 6. Files stage 1's prompt should point to

production/lane/blueprint/data/lines/ (story.json, shared-street.json, the own-<id>.json files), fares.json, line-situations.json; production/lane/story/paper/scenes/01 to 04 with the Frank-written 01 and HEADERS.md; this file; production/lane/writing/stage1/screen_stage1.py as the line screen.

## 7. The fresh review

A fresh Opus 5.5 reviewer (REVIEW.md) read about 1,240 of the lines word for word and searched all 1,720. First verdict FAIL with six must-fixes: Susan Coverdale's kept fare line said "Mr Nowak" (reworded; the screen now fails a name in fares too); Bill Huxtable's kept line had Kevin paying at the gate in week one (reworded); two after-deed lines lacked their deed (now "drive"); the seven lines where the constable keeps the envelope shared the "search" deed with the path where he hands it back (now "seized"); the two lines of Karen telling Sylvia played after a carry in the coat (now "carry_seen", the suit only); and this file's breakdown was wrong (corrected above). Re-check: FAIL on two faults the dry-weather should-fix brought in (an unknown weather value; Karen's rain line flipped); both mended, and the screen now checks weather values. Second re-check: PASS. Should-fixes taken: dry lines carry dry_overcast, Grace's urn line no longer points at her as a child, Karen's van line no longer names the Widow's van, the strongest-line count, the gating shortfall moved to the top. Should-fixes left open: six story-beat lines over 20 words (kept, as scene speech); the remaining notes in REVIEW.md.

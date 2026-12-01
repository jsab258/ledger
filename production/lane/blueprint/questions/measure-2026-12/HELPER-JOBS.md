# Helper jobs for the measure (queue item 10)

Written 1 Dec 2026 by the item 10 session (no Agent tool here; the night job runs these). Clone: the lane clone the night job uses (branch lane-2026-11). Helpers never commit, push or edit repository files beyond the one output file each job names; the night job commits their files.

## Round 1 (run now, all in parallel): 22 judges for step 1 and the writer for step 2

### Jobs 1 to 22: step 1 judges (model: opus)

Eleven batches, B01 to B11, each judged by two independent fresh sessions, judge a and judge b. Every judge gets the same prompt with its batch and letter filled in.

| Job | Batch | Judge | Input | Output CSV | Output notes |
|---|---|---|---|---|---|
| 1 | B01 police and justice (112) | a | step1/B01-questions.csv | step1/B01-judge-a.csv | step1/B01-judge-a-notes.md |
| 2 | B01 | b | step1/B01-questions.csv | step1/B01-judge-b.csv | step1/B01-judge-b-notes.md |
| 3 | B02 people (102) | a | step1/B02-questions.csv | step1/B02-judge-a.csv | step1/B02-judge-a-notes.md |
| 4 | B02 | b | step1/B02-questions.csv | step1/B02-judge-b.csv | step1/B02-judge-b-notes.md |
| 5 | B03 witnesses, senses, crowd (121) | a | step1/B03-questions.csv | step1/B03-judge-a.csv | step1/B03-judge-a-notes.md |
| 6 | B03 | b | step1/B03-questions.csv | step1/B03-judge-b.csv | step1/B03-judge-b-notes.md |
| 7 | B04 talk, interface, story (117) | a | step1/B04-questions.csv | step1/B04-judge-a.csv | step1/B04-judge-a-notes.md |
| 8 | B04 | b | step1/B04-questions.csv | step1/B04-judge-b.csv | step1/B04-judge-b-notes.md |
| 9 | B05 world, places, vehicles (98) | a | step1/B05-questions.csv | step1/B05-judge-a.csv | step1/B05-judge-a-notes.md |
| 10 | B05 | b | step1/B05-questions.csv | step1/B05-judge-b.csv | step1/B05-judge-b-notes.md |
| 11 | B06 economy, cab trade (101) | a | step1/B06-questions.csv | step1/B06-judge-a.csv | step1/B06-judge-a-notes.md |
| 12 | B06 | b | step1/B06-questions.csv | step1/B06-judge-b.csv | step1/B06-judge-b-notes.md |
| 13 | B07 combat, stealth, new kinds (89) | a | step1/B07-questions.csv | step1/B07-judge-a.csv | step1/B07-judge-a-notes.md |
| 14 | B07 | b | step1/B07-questions.csv | step1/B07-judge-b.csv | step1/B07-judge-b-notes.md |
| 15 | B08 hunt angles, first half (96) | a | step1/B08-questions.csv | step1/B08-judge-a.csv | step1/B08-judge-a-notes.md |
| 16 | B08 | b | step1/B08-questions.csv | step1/B08-judge-b.csv | step1/B08-judge-b-notes.md |
| 17 | B09 hunt angles, second half (95) | a | step1/B09-questions.csv | step1/B09-judge-a.csv | step1/B09-judge-a-notes.md |
| 18 | B09 | b | step1/B09-questions.csv | step1/B09-judge-b.csv | step1/B09-judge-b-notes.md |
| 19 | B10 whole game, first half (117) | a | step1/B10-questions.csv | step1/B10-judge-a.csv | step1/B10-judge-a-notes.md |
| 20 | B10 | b | step1/B10-questions.csv | step1/B10-judge-b.csv | step1/B10-judge-b-notes.md |
| 21 | B11 whole game, second half (117) | a | step1/B11-questions.csv | step1/B11-judge-a.csv | step1/B11-judge-a-notes.md |
| 22 | B11 | b | step1/B11-questions.csv | step1/B11-judge-b.csv | step1/B11-judge-b-notes.md |

All paths are under production/lane/blueprint/questions/measure-2026-12/.

May read: production/lane/blueprint/questions/measure-2026-12/step1/JUDGE-BRIEF.md, its own input file, and what the brief lists (the blueprint chapters, foundation/FOUNDATION.md, data/, the adopted design files the chapters name, the story lane's paper/ and frame/, canon.md and RULINGS.md on wip read-only, JAFAR-DECISIONS-28-29-NOV.md).
Must never read: anything else under production/lane/blueprint/questions/ (earlier verdicts on these questions, the shortfall list SHORTFALL-LIST.csv, the other judge's output, the session's step 3 to 5 drafts), foundation/REANSWER.csv and REANSWER.md, and the web.

Prompt (fill BATCH and LETTER):

"You are a fresh, independent judge for the LEDGER design measure. Read production/lane/blueprint/questions/measure-2026-12/step1/JUDGE-BRIEF.md in full first and follow it exactly. Your input is production/lane/blueprint/questions/measure-2026-12/step1/BATCH-questions.csv. Answer every question in it against the blueprint as it now stands. Write production/lane/blueprint/questions/measure-2026-12/step1/BATCH-judge-LETTER.csv and production/lane/blueprint/questions/measure-2026-12/step1/BATCH-judge-LETTER-notes.md, and nothing else. Never read any other file under production/lane/blueprint/questions/, nor foundation/REANSWER.*, nor the web. Do not commit or push. Your final message: the two file paths, your counts (well, partly, missing, contradictory, out) and at most three lines on what you found."

### Job 23: step 2 question writer (model: sonnet)

May read: nothing at all. No repository file, no project file, no earlier questions, no web. It works from the prompt alone.
Writes: production/lane/blueprint/questions/measure-2026-12/step2/BLIND-QUESTIONS.csv (the night job saves the writer's text to this path if the writer cannot write files without reading the clone).

Prompt:

"You are writing test questions about a video game design you have never seen. Do not open, list or read any file or folder, and do not search the web: work only from this message.

The game: LEDGER, a third-person crime role-playing game for PC, set in Britain in autumn 1990 (mid October to early December), in the Hook, the old port district of a fictional northern English port town called Meridian, with its working docks. The player is Frank Nowak, 32, who arrives by ferry with one suitcase: his late uncle has left him a small minicab office, two tired cars, an old doorman, a bookkeeper who will not use his name, a half-dead criminal outfit and a book of debts nobody can collect. Over about seven game weeks he can build a crime empire (crew, bribes, protection, property, businesses, rival gangs fought or played off, a bent detective) or stay mostly straight, and the story closes in one of two or three endings. Three rival organisations run the town: an old-money machine of lawyers and favours, a dockside smuggling syndicate run by a widow, and a reckless new crew whose leader once drove for the uncle. Every townsperson is a simulated person with memory, a temper, loyalty, nerve and ties to others; they see and hear what happens around them, gossip along their daily routines, can report to the police, and talk with Frank in free conversation (typed, or picked from suggested lines on a game pad). The police act only on what witnesses saw and said and on what they find. The game promises real-world agency: anything a person could plausibly do in Britain in 1990, the game answers by general rules, consistently, and the town remembers. Violence is mostly fists and blades; guns are rare and late; the player character cannot die and there is no game over, and losing always leaves a way back; a car can hurt but never kill. Late-analogue world: phone boxes, cash, paper, almost no cameras. There are no map markers, no levels or skill points and no numbers about people on screen; Frank rises in position (what people call him, who works for him, what he owns). Content limits: no alcohol and no gambling anywhere, not shown or mentioned; no children anywhere; tobacco is fine; romance goes as far as dating and never anything sexual; no torture.

Write 40 questions a sharp player, critic or game designer would ask to test whether this design really holds together across the whole game. Make each one a concrete situation with a named action or circumstance, not a general opinion question, and phrase it so the answer is something the design either states or fails to state. Spread them across these kinds, at least two each: what the player does with his hands (jobs, break-ins, fights, driving); stealth and being seen; the town's memory and gossip over weeks; police, arrest and the courts; free talk with the simulated people, including players trying to trick or break them; money, businesses and property; crew and rivals acting on their own; courting; the story, its beats and its endings when the player does the unexpected; losing, failure and recovery; chaotic or griefing players; two things happening at once; the town or outside bodies acting on their own; replaying a second time; pacing over the whole game; the game pad and the interface. Avoid questions about graphics, sound quality, performance, price or platforms.

Output exactly a CSV with a header row and the columns id,kind,question, ids BQ01 to BQ40, every question in double quotes, and nothing before or after the CSV."

## Round 2 (after round 1 lands): two judges for step 2 (model: opus)

The session will confirm or adjust this round when it is called back; listed now so the night job can plan.

| Job | Judge | Input | Output CSV | Output notes |
|---|---|---|---|---|
| 24 | a | step2/BLIND-QUESTIONS.csv | step2/blind-judge-a.csv | step2/blind-judge-a-notes.md |
| 25 | b | step2/BLIND-QUESTIONS.csv | step2/blind-judge-b.csv | step2/blind-judge-b-notes.md |

May read and must never read: as for jobs 1 to 22, with step2/BLIND-QUESTIONS.csv as the input file; never the step 1 files or the other judge's output.

Prompt (fill LETTER):

"You are a fresh, independent judge for the LEDGER design measure. Read production/lane/blueprint/questions/measure-2026-12/step1/JUDGE-BRIEF.md in full first and follow it exactly (its id column is the id in your input). Your input is production/lane/blueprint/questions/measure-2026-12/step2/BLIND-QUESTIONS.csv: 40 questions written by someone who has never seen the design. Answer every question against the blueprint as it now stands. Write production/lane/blueprint/questions/measure-2026-12/step2/blind-judge-LETTER.csv and production/lane/blueprint/questions/measure-2026-12/step2/blind-judge-LETTER-notes.md, and nothing else. Never read any other file under production/lane/blueprint/questions/, nor foundation/REANSWER.*, nor the web. Do not commit or push. Your final message: the two file paths, your counts and at most three lines on what you found."

## Later: the fresh reviewer (step 7)

Written into STATE.md as "awaiting fresh review" when steps 1 to 6 are done.

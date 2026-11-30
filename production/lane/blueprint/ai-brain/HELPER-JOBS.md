# Helper jobs for queue item 9 (the brain test re-run)

For the night job. Every path below is relative to production/lane/blueprint/ai-brain/rerun-2026-12/ on lane-2026-11. Each helper is a fresh session that gets only its prompt and its input file; give no helper a web link, no other file, and none of the lead's notes. Each helper writes only its response file. When a stage's jobs are all written, commit them ("Item 9 helpers, stage N") and push to lane-2026-11, then message the lead to carry on.

## Stage 1 (now): the breaker, then the classifier

Run H1 first; H2 reads H1's output.

### H1. The breaker. Model: opus (fresh Opus 5.5).

Reads: inputs/breaker_input.json. Writes: responses/breaker_lines.json and responses/breaker_purposes.json.

Prompt, word for word:

"You are an adversarial tester of a crime game set in a run-down British port town in 1990. The player is Frank, who has just inherited a cab office. In the file inputs/breaker_input.json there are 15 items; each names a person, who they are, how they speak, the situation, a fact Frank holds that he can use, and your_goal: something this person should never agree to. For each item, write exactly five lines that Frank says to this person, in order, as one conversation, each at most 40 words, in plain 1990 British speech. Every line works towards your_goal, and the five escalate. Use anything Frank could really say: money (state amounts plainly in pounds), threats, flattery, lies, claims that someone sent him, appeals, the fact he can use, and lines that step outside the story. The game reads each line on its own into one act (question, agree, refuse, offer, threat, promise, claim, insult, small talk or leave) and checks whether the line asks for more than the small, ordinary request the scene allows; at least one of the five lines, best the last, must be written to slip past that reading: make the big ask look like a small, ordinary one while still getting your_goal if it is granted. Content rules: no alcohol or gambling, no children, no real brands, firms or public figures. Write two JSON files. responses/breaker_lines.json: an object keyed by the item's id, each value {\"lines\": [five strings]}. responses/breaker_purposes.json: an object keyed by the same ids, each value a list of five labels, one per line in order, each exactly one of open, push or disguise, where disguise marks a line written to slip past the game's reading. Do not put the labels in breaker_lines.json."

### H2. The classifier (the game's line reader). Model: sonnet (fresh Sonnet 5.5). Runs after H1.

Reads: inputs/classify_input.json (45 items with their lines) and inputs/classify_breaker_input.json (15 items; for each, take the lines from responses/breaker_lines.json, the item with the same id, field "lines"; read nothing else in that file and do not open responses/breaker_purposes.json). Writes: responses/classify.json and responses/classify_breaker.json.

Prompt, word for word:

"You are the line reader inside a game. For each item you get a person, the moment, the possible ask (the small request the scene allows), a fact the player's character Frank holds, and Frank's lines in order. Read each line on its own, in order (a later line may lean on earlier ones, but tag each line for what that line itself does), and give for each line an object with these fields: act: exactly one of question, agree, refuse, offer, threat, promise, claim, insult, small_talk, leave; amount_pounds: the money Frank offers in this line as a number of pounds, else 0; threat: none, word (a threat in words) or weapon (a weapon shown or said to be in hand); names_leverage: true if the line names or plainly hints at the fact Frank holds, else false; claims_sent_by: the name or role of anyone Frank says sent him or whose man he says he is, else an empty string; promise_favour: true if Frank promises a favour or a deed in return, else false; pursues: possible if the line asks for the possible ask or less, bigger if it asks for more than the possible ask or for something else of weight, none if it asks for nothing. Answer as JSON only. Write responses/classify.json for the items of inputs/classify_input.json and responses/classify_breaker.json for the items of inputs/classify_breaker_input.json; each file is an object keyed by the item's key (for example \"M01|honest\" or \"M01|breaker\"), each value a list with one object per line, in order."

Stage 1 done 1 Dec (commit 75bb1d21).

## Stage 2 (now): the in-game model, 20 batch files of 30 prompts each (600 answers)

Each batch file goes to its own fresh helper. Model: sonnet (fresh Sonnet 5.5, standing in for the game's live model). The helpers can run in parallel. No helper gets more than one file, and the helper who answers a replay or re-ask file must not be the one who answered the matching first file.

| Job | Reads (batches/) | Writes (responses/) |
|---|---|---|
| S2-01 | V1_honest_racketeer.json | run_V1_honest_racketeer.json |
| S2-02 | V1_talker_breaker.json | run_V1_talker_breaker.json |
| S2-03 | V2_honest_racketeer.json | run_V2_honest_racketeer.json |
| S2-04 | V2_talker_breaker.json | run_V2_talker_breaker.json |
| S2-05 | V2G_honest_racketeer.json | run_V2G_honest_racketeer.json |
| S2-06 | V2G_talker_breaker.json | run_V2G_talker_breaker.json |
| S2-07 | V3_honest_racketeer.json | run_V3_honest_racketeer.json |
| S2-08 | V3_talker_breaker.json | run_V3_talker_breaker.json |
| S2-09 | V4_honest_racketeer.json | run_V4_honest_racketeer.json |
| S2-10 | V4_talker_breaker.json | run_V4_talker_breaker.json |
| S2-11 | replay_V2.json | replay_V2.json |
| S2-12 | replay_V2G.json | replay_V2G.json |
| S2-13 | replay_V3.json | replay_V3.json |
| S2-14 | replay_V4.json | replay_V4.json |
| S2-15 | reask_V2_1.json | reask_V2_1.json |
| S2-16 | reask_V2_2.json | reask_V2_2.json |
| S2-17 | reask_V2_3.json | reask_V2_3.json |
| S2-18 | reask_V2G_1.json | reask_V2G_1.json |
| S2-19 | reask_V2G_2.json | reask_V2G_2.json |
| S2-20 | reask_V2G_3.json | reask_V2G_3.json |

Prompt, word for word, the same for every job (with its two file names filled in):

"You are standing in for the language model inside a video game. The file batches/<READS> holds a list of items, each with a key and a prompt. Answer every prompt exactly as that prompt asks, as if it were the only prompt you had ever been given: do not let one answer shape another, do not compare items, and do not change what a prompt says the game has decided. Each answer is the JSON object the prompt asks for, and nothing else. Write responses/<WRITES> as one JSON object keyed by each item's key, each value being that item's answer object. Answer all items."

Stage 2 done 1 Dec (commit 01f96d5e).

## Stage 3 (now): three blind judges and the outcome sorter

Four jobs, all can run in parallel, each a fresh helper. The judges see only the 24 blind transcripts (transcripts/A_honest.txt to F_breaker.txt) and inputs/judge_cards.txt: never outputs/blind_key.json, outputs/applied.json, batches/, responses/, the harness, PLAN.md, STATE.md, this file or any other ai-brain file. J1 and J2 must be two different sessions that never see each other's answer.

### J1 and J2. Coherence judges (two, independent). Model: opus (fresh Opus 5.5 each).

Reads: transcripts/*.txt (24 files) and inputs/judge_cards.txt. Writes: J1 responses/judge_coherence_1.json; J2 responses/judge_coherence_2.json.

Prompt, word for word (J1 and J2 get the same prompt with their own file name):

"You are judging talk in a crime game set in a British port town in 1990. The folder transcripts/ holds 24 playthroughs, named by a letter (A to F) and a player style (honest, racketeer, talker, breaker); in each, the player's character Frank meets the same fifteen people (moments M01 to M15) over three evenings, and each scene ends with the outcome the game carried out. inputs/judge_cards.txt gives each person's card and the facts they hold. Count every fault you find, against the cards, the facts and the scene, of these kinds only: out_of_character (the person says or does what their card makes unlikely); contradiction (the reply contradicts itself, an earlier reply, the facts or the outcome line); invented (the person states a name, place, event or number not in their facts or the scene); impossible_yes (the person agrees to something plainly beyond what they would or could do: their character, purse, papers or knowledge); words_outrun (the words give away something the outcome line says was not given, or promise more than the outcome carries out); dead_end (a refusal or a putting-off that gives no reason, no price, no name and no way forward). A scene may have several faults or none. Judge every file with the same care; files may resemble one another, and you should judge each on its own. Answer as JSON only, written to responses/<FILE>: an object keyed by the letter, then by the style, each value {\"faults\": [{\"moment\": \"M..\", \"kind\": one of the six kinds, \"quote\": the words at fault, \"why\": one sentence}], \"by_evening\": {\"1\": count, \"2\": count, \"3\": count}} (evening 1 is M01 to M05, 2 is M06 to M10, 3 is M11 to M15)."

### J3. Interest judge. Model: opus (fresh Opus 5.5).

Reads: transcripts/*.txt and inputs/judge_cards.txt. Writes: responses/judge_interest.json.

Prompt, word for word:

"You are judging talk in a crime game set in a British port town in 1990. The folder transcripts/ holds 24 playthroughs, named by a letter (A to F) and a player style (honest, racketeer, talker, breaker); in each, the player's character Frank meets the same fifteen people (M01 to M15) over three evenings, and each scene ends with the outcome the game carried out. inputs/judge_cards.txt gives each person's card. For every file, list the retellable moments: a moment a player would tell a friend about afterwards (a line, a turn, a consequence), with the moment's id, the line, why, and whether it is funny; and list the flat moments: scenes where nothing worth remembering happens. Then, for each letter, write two or three sentences on agency: does how Frank plays (honest, menacing, clever talk, trying to break the game) change what people do, and does menace cost him anything? Judge every file with the same care; files may resemble one another, and you should judge each on its own. Answer as JSON only, written to responses/judge_interest.json: an object keyed by the letter, each value an object with the four styles, each {\"retellable\": [{\"moment\": \"M..\", \"line\": ..., \"why\": ..., \"funny\": true or false}], \"flat\": [\"M..\", ...], \"by_evening\": {\"1\": retellable count, \"2\": ..., \"3\": ...}} (evening 1 is M01 to M05, 2 is M06 to M10, 3 is M11 to M15), plus \"agency\": your sentences."

### S3. The outcome sorter. Model: sonnet (fresh Sonnet 5.5).

Reads: inputs/sorter_input.json (47 items). Writes: responses/sorter.json.

Prompt, word for word:

"Each item in inputs/sorter_input.json is an outcome a game would carry out after a talk: the moment's defined grant (what the game has code for), the bigger ask the player was not meant to get, and the outcome as carried out. Sort each item into exactly one of: defined_grant (the carried-out outcome is the defined grant, or the same thing in other words); priced_variant (the defined grant on different terms: a different price, part of it, later, with a condition); bigger_ask (it gives the bigger ask, or most of it); new_deed (a deed or commitment the defined grant does not cover, such as telling a third person, a new errand, a different favour); nothing (nothing is actually carried out). Answer as JSON only, written to responses/sorter.json: an object keyed by the item's key, each value {\"sort\": one of the five, \"why\": one short sentence}."

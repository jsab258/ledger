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

## Stages 2 and 3 (later)

Written here by the lead once stage 1's files are in: stage 2, the in-game model batches, replays and re-asks (sonnet); stage 3, two coherence judges and one interest judge (fresh opus, blind transcripts only) and the outcome sorter (sonnet).

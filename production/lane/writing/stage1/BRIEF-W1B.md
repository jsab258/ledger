# Stage 1's leftovers: the writers' brief (job w1b, 1 December 2026)

Read production/lane/writing/stage1/BRIEF-WRITERS.md whole first: the world, the voice, the content rule, the situations and the output rules there all bind you. This file adds what is new for job w1b. Your own prompt names your unit.

## What changed since w1
- The story lane settled stage 1 as scenes 01 to 04 (production/lane/story/paper/scenes/, with HEADERS.md, CAST.md, SPINE-CARDS.md, SIDE-CARDS.md). Frank's fully written lines for those scenes are in production/lane/story/paper/frank-written/scenes/01 to 04. These are the facts. Read them before you write a word. You may not edit any of them: another job (q10d) is editing the story lane's files now.
- The prototype's first night ("the Monday bag", "ferry landing shelter to Metcalfe's back door", "twenty pounds in the tin") is gone. The lane's first night is Ron's ask on the rank and Mickey's envelope carried down to the landing after ten (scenes 02 and 03), and the line in the book (scene 04). Anything that still says the prototype's version is wrong.
- If a line you would write depends on the week-five leak or anything after it (q10d's story fix: the leak, Kevin's tip, the yard), do not write it: list it in your reply as "left for stage 2".

## Frank's voice (CAST.md, Frank's entry; the frank-written scenes)
Short and in order: what it is, then what he will do about it. He counts aloud: seconds, bollards, pounds and pence, feet and inches. His temper is quiet and goes formal. He never asks the way, and never asks a favour. He is not voiced: his lines are text the player picks. A suggested line is about 4 words, at most 8.

## The Ledger's voice (blueprint/data/ledger-texts.json, "voice")
Frank's own book: elided first person past ("Came off the ferry with one suitcase"; "Told Ron no."), only what Frank saw, heard or was told; never another mind, never a number about reputation. An entry at most 22 words, a job line at most 30. Where the Ledger keeps what a person said, it keeps it in that person's own words, in quotation, attributed ("Ron says: ..."), never paraphrased into Frank's.

## The condition field (new in w1b)
Every line record may carry "when": {"from_day": "mon", "until_day": "wed", "story": ["<state id>"], "path": ["<path id>"]}, each key optional. Days are mon to sun of week one unless "from_week"/"until_week" is given. Story states and paths are short ids you name in your reply with one sentence each (for example "envelope_down", "envelope_seized", "ask_refused"); the keeper adds them to the list. Put a condition here, never only in "for".

## Output
JSON to production/lane/writing/stage1/drafts-w1b/<the file your prompt names>. No web at all. Do not commit, push or write anywhere else. Reply in one paragraph: counts, what you could not do and why, what you left for stage 2, and any source that disagreed with another.

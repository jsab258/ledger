# Live talk

The evening is complete without a model: every answer has a written line. A model may later give fresher words where nothing is decided. It never decides anything.

## The order of things

1. He says something. The rules read it (`rules/hear.js`), decide what it does, and put out a `say` with a written line, as always.
2. Look at the `beat` of that line. If one of its parts is on the list `free` in `data/words/live.json` (a question, small talk, not following him), a model may say it instead. Every other line is said as written: they carry what the rules have just decided.
3. `liveBrief(state, D, who, words)` in `rules/live.js` gives two texts, `brief` and `says`. Send the first as the instruction and the second as what he said.
4. Give what comes back to `gate(state, D, who, text)` in `rules/gate.js`. It answers `{ ok, why, what }`.
5. If it is ok, say it, in the same mouth and under no line name, so that nobody looks for a recording. If it is not, or if it has taken longer than a person would, say the written line.

Do not ask the model twice. One try, then the written line. He will not notice the second, and he will notice the wait.

## What the model is told

Who the person is and how they speak. What they hold this minute, and from whom. What is settled and may not be talked away. What they would say of the others if asked. What they have just said. A few of their own lines for the sound. And that there is nothing else. `node check/live.mjs ada "morning after, Ada saw" "Did you ring them?"` prints one. It is 650 to 1,100 words.

## What the gate does

It looks for claims by their words and asks the same questions the written lines ask: does he hold this, does he hold who did it, was he told this hour, this sum, this name. A sentence that tells of something must stand for the most part in one thing he may say. It catches 39 false answers in 40 that it had not seen. It also throws out one true answer in four, which costs only the freshness.

It cannot tell a joke from a claim, and it does not judge whether an answer is any good. Nobody has yet put a model behind it. The first thing to do when somebody does: keep the first two hundred answers with what the gate said, and read them.

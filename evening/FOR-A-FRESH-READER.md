# For a fresh reader

The brief asks for somebody who has never seen this to play it every two hours, and for somebody else to read all the words aloud. The session that built it could not start helpers. Two people sent by the coordinator have played it, three evenings each, as it stood at half past five on the first day; what they ran into is mended and nobody new has played it since. Nobody but the builder has done the second task. Both are written out here. Give each to a new helper who has read nothing else in this folder. Do not tell them what the evening is meant to prove.

## Task 1. Play it, then answer one question

You are going to play one evening of a game that has no pictures yet. You are Frank Nowak. It is a Wednesday in October 1990, five in the afternoon, in an English port. Nothing else is explained to you. If something is not clear, that is worth knowing, so do not go looking for the answer in the files.

In a browser: open `evening/play.html`. Or in a terminal, from the `evening` folder:

    node check/hand.mjs 4102

`4102` is the number of the evening. Any number will do; take one nobody has used. It prints what happens and a numbered list. Type a number, or type words of your own to say them. It ends by itself after about sixty to a hundred answers.

Do what you like. Do not try to be thorough. Do not open the lists under "for whoever is testing". Do not read the source.

When it has ended, close it, and answer from memory in your own words:

**What happened tonight, and why?**

Ten sentences at most. Then, on separate lines:

1. Every name you remember, and what that person did.
2. The moment you were most lost.
3. The line you would have said that was not on the list.
4. Anything a person said that they could not have known.

Whoever set you the task reads it for two things. Did you name a person? Did you name something later that came from something earlier? If either is missing, the evening is not clear enough, and it is the evening's fault.

Type at least twenty sentences of your own in each evening, as you would say them. Note each one that got an answer to something you had not said.

Play three evenings if you have the time, one of them trying to get away with something, one of them trying to be decent. Answer after each, before you begin the next.

## Task 2. Read the voices aloud

    node check/aloud.mjs ada

prints everything Ada Vane can say, in the order it can come up, with nothing in between. The others are sheila, peart, pauline, rita, darren, ron, jason, haigh, danny and brenda.

Read every line aloud. Mark a line when

- you stumble, or run out of breath in the wrong place;
- it could have come out of one of the other ten just as well;
- it explains how something works, or says a feeling a person would keep to themselves;
- it ends on a little saying that rounds it off;
- it sounds written.

Then have the names taken off:

    node check/aloud.mjs --blind 40

gives forty lines from anybody, numbered, no names. Write down who is speaking. `node check/aloud.mjs --blind 40 --who` gives the answers. Under thirty right means the voices are too close, and the ones you mixed up are the pair to work on.

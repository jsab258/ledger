# Can this evening have a next day?

`evening/` is a scratch copy of the rules of one finished evening in a crime game (a British port town, Wednesday 17 October 1990). Read `evening/BRIEF.md`, `evening/after/LIFT.md`, then the code you need. Nothing here is the game; you may change everything in `evening/`, but not outside it.

**The question.** The same record, carried over midnight, runs a Thursday evening with the same eleven people: they remember Wednesday, what was owed is owed, what was broken is mended or boarded, and two matters come to a head because of what the player did on Wednesday. What does that cost, what breaks, and what has to be made new?

**Do it, small and raw, no polish, at most 40 minutes:**
1. A way to begin a second evening from the whole state of the first (`next(E)` or whatever fits). What must be carried, what must be forgotten, which fixed hours and once-only marks stand in the way: count them.
2. Put in: his purse with one sum due on Friday at four; two of his men who can leave; an entry that names the entries that caused it.
3. A small general rule file (about a hundred lines, no person named in it) that lets the owner of the window, or whoever saw it, push the matter on Thursday by temper (names a price and an hour; calls him out before others; goes to the constable; wants it made good), and one head at a set hour with at least four answers for the player, one of them a move of his own (lie, lean on him, sell something he knows). Words may be stand-ins in square brackets.
4. Run it: 60 random pairs of evenings by the existing players, and the same with the window left whole. Is the first evening still the same to the letter (`node after/lift/same.mjs` against `after/lift/same-before.txt`)? Does Thursday differ because of Wednesday, and only where it should? Does anybody say on Thursday what he said on Wednesday, stand in two places, know what he cannot?

**Write `evening/after/DAY.md`, at most 700 words, plain English:** what it cost (lines changed and new, minutes), what broke and why, what is written by hand for one evening only (timetables, scenes, once-only lines) with counts, how much of a Thursday happens by itself and how much is empty without new words, and your honest judgement: carry this evening on as the body of the whole game, or take its rules into a new frame, and what each would cost in relation to what you measured. If something was not done, say so. Print one Thursday whole into `evening/after/day.txt`.

Start no helpers. Do not run the full `all.mjs` (25 minutes); `same.mjs` is the guard. Read nothing outside this folder. Final message: the judgement in five sentences with the numbers.

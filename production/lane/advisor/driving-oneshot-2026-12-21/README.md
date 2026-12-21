# Driving, A to Z: his playtest of 21 Dec and the one-shot it led to

His words, 22:04, after five minutes in the Driving yard: "I dont like it at all", ten faults, "how any of this passed the AI playtester is beyond me", and the idea of one run that watches GTA VI, measures, sets our target, builds, plays, measures and fixes.

## The ten, checked in the code and by drv_probe.mjs (the yard's own car, flat ground, stage-1-build e33334a06)

1. Hands not on the wheel: true. He plays one stock driving loop, seated with the car; nothing ties the hands to the wheel or the wheel to the steering.
2. Whips left and right: true. Full stick turns it 68 degrees a second at 10 mph, 74 at 15 and 64 at 20, with 0.8 to 1.0 g sideways.
3. Rolls for ages: true. Off the gas from 30 mph: 225 m and 39 s to a stop; from 15 mph: 61 m and 24 s.
4. The car's look: his eye; code-made body.
5. Wheels do not turn: true. src/render/sync.js: "The drawn cab is one rigid piece, wheels and body together".
6. Too fast: true. 49.8 mph after 100 m, against our own sheet's 40 to 46; 0 to 60 in 11.2 s against 13 to 17.
7. L3: built as a toggle because the verb book says so (data/verbs.json key.run). His word now: sprint only while held.
8. Animations: his eye; stock clips.
9. The box: true. src/render/sync.js hides it once picked up and nothing is drawn in his hands.
10. Walks through things: true. The tester's new sweep finds the end of the yard's low concrete wall and an open yard gate he can stand inside; the box is swept too.

## Why the tester let it through

- Its report on the yard (19 Dec, 5e6597ead00f) said NOT YET, with four faults, none of these ten.
- The judge that looks at pictures was off for that run (--no-model). The one picture meant to show the whole cab from the side has no cab in it.
- It timed the steering's response but never how hard the car turns, and marked it "no reference yet". It never timed the car slowing down off the gas.
- It checks the game against the book, so a wrong line in the book (L3) passes.
- In the Astra trial of 21 Dec both judges reported the driver seated behind the wheel with his hands in the air (clip 05, the 17 Dec build) and too far back (clip 15, B3b's build). The advisor left both out of the list given to him.

## The run

PROMPT.txt (a /goal, 3,912 characters). His idea with these changes: film measured against film by one tool; targets fixed before building; GTA VI sets weight, response, animation and camera while the period sets speed and consequences; his ten faults are the first rows; a second measurer works blind; the result is kept separate enough to move into our game. After the Night Landing, so that Frank's export is reused and the graphics card is not shared.

His word of 21 Dec 22:16: "Driving first". It starts before the Night Landing.

His word of 22:26: "you are putting way to much weight on those 10 specific things. the point is, I spent 5 min playtesting and found this stuff, I expected a properly done AI playtester to find this kind of stuff". The prompt changed with it: the ten are examples, not the list; every hour a fresh player who knows nothing of them plays by pad and film and says what is wrong. Ultracode (his question of 22:29): left off. It adds workflows of many parallel agents on top of the effort level; this run is one scene on one graphics card, and in Auto mode the prompts a workflow writes for its agents do not count as his permission, so their downloads could be blocked with nobody there (code.claude.com/docs/en/workflows, read 21 Dec). The prompt is saved as BRIEF.md, not CLAUDE.md, since helpers load a CLAUDE.md and the hourly player must not know what was wrong.

# Why the AI players keep missing what he feels in five minutes (22 December 2026, 22:20)

His question, 22:14: "this points to an issue w AI playtester design in general, you are just proposing a fix for testing specific issues. What else can we do?"

Checked: all 14 reports in C:\Users\Jafar\driving\plays against his eight faults.

| His fault | AI players who reported it | What became of it |
|---|---|---|
| Turns too wide | 3, 4, 8, 9 (grade 1), 10, 11, 12, 13 | Kept: "Stays, because the rows A1 to A6 fix it" (NOTES.md). The brief said "Never bend a target": the advisor's own line |
| Slows down in a turn | 10 (grade 1, worst fault) | Brake lights removed, the slowing kept |
| Body looks bad | 1, 3, 4, 14 and others | Worked on, left as "known" |
| Animations | nearly all | Worked on, left as "known" |
| Front wheels point the wrong way | none | row A12 "met" by numbers |
| Jerks left and right | none | not seen |
| Running glitchy | none as a glitch (2, 3, 5, 10 call the sprint ugly; 11 praises it) | not seen |
| Stick back turns him round | none | not seen |

So two different failures: half were reported and overruled or left; half can only be felt in the hand or seen in motion, and these players type 1 to 20 seconds of stick, the game stands still in between, and they look at stills (player 11: "I judged movement from stills and rows of frames, never from running film").

Same picture on 21 December in the yard: he found ten, two players together 2.5 (harness/playtest/proof/SCORING-2026-12-22.md).

What we already had: AI-PLAYTESTING-METHODS-2026-11-20.md (player types, planted faults), EXPERIENCE-BOTS-v2 (a clumsy player with human delays, drawn places and road), harness/playtest (measures, replay), HB-engine-agents-playtest.md of 30 Nov (WorldAuditBench: agents find 6.6 to 42.3% of planted oddities in 3D worlds, people 83.4%; NitroGen, trained on real pad play, never tried).

## Proposed to him
1. An exam before any tester counts: both builds he played, 18 faults, tester told nothing. The next play is a fresh exam.
2. Hands apart from head: a small fast program steers and corrects like a thumb, with delay and noise; the AI decides where to go and watches running film.
3. Two general laws checked by machine in every second of play: nothing changes that the player did not ask for; what is drawn agrees with what happens.
4. The builder may not close a complaint. An independent judge does, and when several players say the same, the target is what gives way.
5. He plays five minutes early in a long run, not at the end, with one button that marks "this bothers me" and keeps the seconds before it.
Order: 1 to 3 by a helper on his go.

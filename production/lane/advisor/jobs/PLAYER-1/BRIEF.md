# PLAYER-1: a proper AI player for every lab (for a builder session; the advisor only judges the result)

Why: his words of 21 Dec 22:26, "I expected a properly done AI playtester to find this kind of stuff", and of 23:03, "You're supposed to be my advisor xhat, not builder". A checklist finds what somebody already thought of. He picks up the pad, plays five minutes and says what is wrong.

What exists: production/lane/playtest/player.mjs, a chair that lets a fresh session play a built lab by pad, a few seconds at a time, and see pictures of its own play. Two fresh players used it on build d3e10c0d4e6c, told nothing (REPORT-A.md, REPORT-B.md): each about 30 minutes and 380,000 tokens for five minutes of play. Against his ten finds: 5 and 4.5, together 6 (SCORING.md). Bar: 6 alone, 8 together. Both found much that he had not listed: stuck on the spot after a wreck, off the edge of the world, invisible walls, contradictory crash boxes over an unmarked car, out on the passenger side, drills complete for nothing.

To do:
1. True speed. The game moves its people by the time since its last drawn frame, 0.05 s at most (src/main.js loop), so pictures taken three times a second show legs at a sixth of their speed. Everything said about frozen poses and sliding feet, by these two players and in the trial of 21 Dec, is suspect until filmed right. true-speed-attempt.patch (a frame clock of the tool's own, the frames in between not drawn) gives black pictures: finish it or find another way, and prove it by comparing his foot's path with a run drawn at every third step.
2. Enough pictures for motion: a car's wheels cannot be seen turning at three a second.
3. Coverage: each player lists what a player could try here before it plays, and leaves nothing on that list untried (neither picked up the box).
4. The measures beside the player, not in its place: turning, rolling on, speed, compared with the reference games' own numbers.
5. The proof: two fresh players on the same build, told nothing, against his ten and against whatever he finds next in a lab they have played first. 6 alone, 8 together, or it is not done. Say the misses plainly.
6. Then the rule: no lab goes green, and none goes to him, before two such players have played it and their real faults are fixed.

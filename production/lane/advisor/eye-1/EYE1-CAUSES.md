# CAUSES.md: which few causes make most of the faults

Counted from FAULTS.md: 282 places, 14 of them meant (hands in pockets, people who sit or lean, the foot against the wall) and left out. Causes 1 and 3 I looked up in touch1's code, the others are read off from where the faults sit. **No mend was tried, so every cost is a guess.** Its only basis: touch1 took 960 working minutes by its own clock and 4.01 points, about 0.004 points a minute.

In the order of mending:

| | cause | faults | how I know | mend | cost, guessed |
|---|---|---|---|---|---|
| 1 | **The same hand for everybody, and its fingers never move** | 75 places (28 %), 18 movements, 3175 s in all | Measured: five left hands (talk, up both, collar, door) and five right hands (up both, give, car, door) are one pose within 1.5 degrees; 15 of 24 left thumbs and 13 of 24 right ones stand in one of three poses. Code: `REST` in `..\touch1\tools\wear.py:133`, used by 20 files | Resting hands from the glove recordings, another for each person, left unlike right, and a small slow movement of the fingers where the hand holds nothing. Lies over the finished data. Hands that grip need their grip made again | 0.1 to 0.2 points, grips 0.2 more |
| 2 | **Single joints jerk; one piece comes twice** | 22 places (8 %), 11 movements, 11 s in all; 14 of the 19 jerks sit in hands | Read off | Smooth the joint over a tenth of a second, also over the finished data. `paper`: another piece of the recording for 39.7-40.9 s | under 0.1 |
| 3 | **Feet are held where the first posture happens to have them, not on the floor** | 65 places (24 %), 14 movements, 1136 s in all | Code: `soles()` in `..\touch1\tools\still.py:33` pins heel and ball to the place they have in the starting posture and never asks for the floor. Seven movements call it (collar, folded, getup, pockets, tea, up, wall); the faults sit in 14, so it is not the only reason | Lay the sole on the floor first, then pin it; a step has to lift the heel as real steps of its length do (limits in `work\limits.pkl`). Legs and hips have to be solved again | 0.3 to 0.5 |
| 4 | **The hand goes to its place and nobody asks what elbow, wrist and shoulder do** | 49 places (18 %), 15 movements, 889 s in all | Read off | Limits for wrist and elbow in the solver, from the recordings. In the same solve as 3 | 0.3 to 0.5 with 3 already done |
| 5 | **Nobody asks whether a hand is inside something** | 29 places (11 %), 16 movements, 429 s in all | Read off | Push the hand out to the surface in the same solve; then LOOK.md before any film | 0.1 |
| 6 | **Trunk and weight** | 28 places (10 %), 14 movements, 233 s in all | Read off. The eye saw nothing wrong in 11 of the 12 places with a still chest | Last. That an eye saw nothing is praise and does not count: look again when the rest is mended | not guessed |

Causes 1 and 3 make 52 % of all places. 1 and 2 need no new solve, so they come first. 3 before 4 and 5: when the feet and hips move, the arms have to be solved again anyway.

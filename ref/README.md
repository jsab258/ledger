# ref

- `read.py`: `pair('18_05')` gives both people of a pair, `single('115_01')` one person: every joint in the room, metres, 60 pictures a second, y up, floor at 0. `python ref/read.py` lists all of it (LIST.json).
- `pairs/`: 48 recordings of two real people made together: one room, one clock, both bodies. By the hand 18_03 18_04, by the elbow 18_05 18_06, by the arm 18_07, hands shaken 18_01 18_02, a thing handed over 22_13, a hand on the shoulder 22_04 to 22_07, pulled up from the seat 22_01 22_02, somebody runs into somebody 22_12, things thrown and caught 22_22 to 22_24, 33_01, threat 22_20, stare 22_18 22_19, quarrel 18_10, talk 18_08 18_09, sitting down together 18_12, scramble for a seat 18_13 18_14, arms linked 20_02 20_03, arm wrestling 22_17.
- `singles/`: 124 recordings of one person: sit, get up, pick up (bent back, bent knees), carry, push, pull, drag, climb, ladder, tools, boxes, ropes, coat on, telephone, write, sweep, wash a window, search the ground, creep, limp, lie down and get up, point, wave, box, kick, throw, handshake without a partner, pay without a partner, despair, fear, argument.
- Weak in all of them: no fingers, no eyes, no things; hands, toes and heads are guesses of the recording suit; hands that met in the room pass each other here by 6 to 28 cm; feet slide by centimetres; a person is 15 to 20 cm taller than the highest joint. Long ones are cut at 20 seconds. Look at each before you believe it.
- `hands/`: our own solver of last night (28 December): it brings two hands exactly to one thing. METHOD.md says how, NOTES.md what it learned, REAL.md what was measured on films of real people (who looks when, who waits how long). The code is to be read, it hangs on another skeleton and on files that are not here. What it lacked is in the order: whole bodies.
- `asks.b64`: closed. Only the helper of the exam opens it.
- `three.module.min.js`, `three.core.min.js` (0.180.0, MIT, THREE-LICENSE.txt).

Source of the recordings: "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." Free also in a sold game; never sold on by itself, not even converted.

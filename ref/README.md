# ref: the ruler. Nothing in here ever plays in the result.

- `*.npz`, `read.py`, `LIST.json`: 71 recordings of 33 real people, 60 pictures a second, metres, y up, floor at 0. `python ref/read.py` lists them with speed; `read('35_01')['pos']` gives every joint in the room. Long ones are cut at 20 seconds. The figures end at the upper joint of the head: a person is about 15 to 20 cm taller than the highest joint.
  Slow 07_04 08_04 37_01 91_10; ordinary 02_01 05_01 06_01 07_01 08_01 12_01 16_15 35_01 35_28 38_01 39_01 43_01 45_01 46_01 49_01 55_04 69_01 82_11; brisk 07_12 08_01 39_01 82_12; jog and run 09_01 09_05 16_35 35_17; stops 16_33 16_34 16_57 16_08 82_14; from standing 82_08; turns 16_17 16_19 69_20 69_24 69_28 69_31 83_36; round and back 36_02 39_11 47_01; on the spot 69_13 69_16 69_18; steps and stairs 13_35 14_21 83_25 83_27 83_28 83_35; looking round, standing 77_01 77_02.
  Weak: hands and toes are guesses of the recording suit, feet slide by some centimetres, some knees (16, 35) never go quite straight. A few of the oldest are stiff: look at each before you believe it.
  Source: "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." Never sold on, not even converted.
- `three.module.min.js`, `three.core.min.js` (0.180.0, MIT, THREE-LICENSE.txt).
- `NUMBERS.md`: what two others found who did the same, in our words.

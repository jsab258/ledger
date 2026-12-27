# Try: the light of a whole quarter for every hour in one table

Doubtful claim: "Prepared light works for one street, never for a whole town with 24 hours in it."

The method: for every half metre or metre of wall and ground work out beforehand how much light arrives from each of 31 pieces of sky, straight and thrown back three times. The sun standing in a piece of sky is one more light in that piece. While playing, the hour only says how bright each piece is. Pressed to 12 numbers a place, plus one for the street lamps.

## What was found here (27 December 2026, four cloud processors, no graphics card)

Our own quarter from `map.json`: 35,490 triangles, 166 houses, 91 lamps, 382,085 square metres of wall, roof and ground.

| | cells of 1 m | cells of 0.5 m |
|---|---|---|
| worked out in | **74 s**, the lamps 52 s more | 283 s, lamps not timed |
| on the disk, pressed | 9 MB | 30 MB |
| on the card, one picture stack | **93 MB, lamps included** | about 270 MB, lamps included (reckoned) |
| away from traced light at 3,000 places, 8 hours of the day: middle | 3.4 % | 3.5 % |
| 95 of 100 places within | 20.5 % | 17.5 % |
| on the finished picture, mean | 4.3 steps of 255 | 4.3 steps |

- **Read exactly as the card reads it** (cubes, blending, side by side): the same errors as on paper, no place without light.
- **Beside a fully traced picture** (every ray followed, `--view`): mean difference 2.6 steps of 255 at noon, 3.1 at nine, 3.8 with a low sun. By eye the same picture; the table shows faint blotches on pale walls.
- **It takes ONE of the sixteen pictures a surface may read in Chrome on Windows.** The table, its list and the lamps lie in one stack. That was the wall we had run into.
- The pressing is the weak spot, not the cells: 24 numbers halve the extra error. Call of Duty presses by groups; that would be the next step.

Seven quarters at 1 m: about 650 MB, or one after the other from disk.

## On his PC, one command

`LIGHT.bat --coarse` (cells of 1 m, first time about five minutes) or `LIGHT.bat` (0.5 m, longer, not tried to the end here). It works the light out, opens the quarter in Chrome with the hour running, and times the picture with the table and with one flat light instead, five places, four hours, at 3440 x 1440. Result in `work\RESULT.txt`.

Pass: the table costs at most 1.0 ms at its dearest place.

## Not shown

Windows, eaves, kerbs and everything small (the shape is plain). Rooms and doors. Lamps one by one (here all together). Light on people, who need it in free air and not at a wall. The milliseconds on a real card: on the stand-in the table added half to the whole picture, which says nothing.

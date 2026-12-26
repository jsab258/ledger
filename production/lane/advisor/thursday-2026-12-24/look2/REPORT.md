# look2: the street in its true size, and a whole day of light

**You can walk the street at any hour. Night is still the best of it (6.5 of 10), the hours of day lie between 5 and 6, and people seen close are the weakest (3.5).**
Start `PLAY.bat`. L1 and R1 held turn the hour back and on, R3 changes the weather. `day.mp4` is the film, `STILLS.jpg` the hours beside your pictures.

## What you named
| | now, in the eyes of three fresh judges |
|---|---|
| Shop fronts too narrow | no longer narrow for two of them; to the third the grey and the green front further up still look slightly tight. The shops are 6.0 m wide or more, the street 10 m from wall to wall, as in SOLVED.md. |
| Kerbs like beads | gone for two, mostly gone for the third, who still finds a faint dotted line far left at night |
| Fog at the car | **not fully solved.** The grain is gone for all three. All three still see a pale, milky patch on the bonnet at noon, one also a hard yellow patch at night. |
| Glowing hair | gone, all three. In the same place at the wall his hair is now dark, but it lies in thick flat strips. |

## How close each hour came (three fresh judges, strict; 10 = your picture or the photograph)
| | mark | what differs most |
|---|---|---|
| Night, 20:00 | **6.5** | no bright rim on the man, window light on the pavement too yellow |
| Grey noon, 12:30 | **5.5** | darker and heavier than yours, sky too blank |
| Low sun, 16:20 | **5.7** | sun too large, no rays, patchy light on the left wall |
| Dawn, 7:36 | **5.2** | sky too dim against the houses; the photograph is nearly white |
| The cab, close | **4.8** | glass and driver grainy, bonnet dull |
| The man at the wall, close | **3.5** | hands, skin, clumped hair |

Dusk has a photograph beside it in `STILLS.jpg`, but was not among the six stills, so it has no mark.
**Would pass in a big game of today** (two or all of the three): pavement, kerb, brick close by, sky at night, puddles at noon and at night. **Would not:** roofs, house curtains, doors, road close to (cracks like embossing), puddles at dawn and low sun, cab, coat, skin, hair, the far houses.

One of the three still had a bright jagged line in Mickey's window; it was mended before the other two looked. Three judges before them, on slightly older stills, gave nearly the same marks. The stills are from before the clouds travelled and the haze got its softer edge.

## The film
2:00 minutes, 2560 x 1440. One fresh judge watched the version before last; I mended what they named: clouds that stood still (in the game too) and haze that went dark at one stroke. Two passers-by I only moved out of the way. A second fresh judge then looked at the final pictures, in seven minutes, so by samples: **the light glides from hour to hour, no jump but the four intended cuts, no boiling or shimmer where they looked, clouds at a believable pace.**
- Would pass: **the day** (but for the lettering on the cab, which breaks into copies when it moves), **grey noon** (checked lightly).
- Nearly: **low sun** (at 1:43 a man walks so close to the cab that they touch), **dusk** (Mickey's reflection on the ground too bright and flat).
- Not: **dawn**, because of the smoker's hand close by at 1:12; the rest of it passes.

## Speed at 3440 x 1440
| | pictures a second | slowest picture |
|---|---|---|
| eight hours and weathers | 66 (20:00, grey) to 103 (16:20) | 34.8 ms |
| while the hour turns | 84 | 33.4 ms |
| `PLAY.bat`, walked by a simulated pad, not by a hand, hour and weather turned | 85 | 30.1 ms |

None over a twentieth of a second (50 ms). `PLAY.bat` was ready after 19 seconds. After any change to the shaders the first start takes far longer; this morning it was four and a half minutes.

## Weak, worst first
1. **People.** They are our evening's own figures. Hair, hands and coats need new models; light alone does not save them.
2. **The cab**: simple body, no visible beams.
3. **The far end and the quay**: plain houses with blank gables, bare paving.
4. **By day the street is too clean**: little soot, damp and wear on brick, paint and doors.
5. **Dawn** is too dim.
6. **Passers-by near you**: one man's eyes shine under the lamps until his finer face is swapped in, and thighs can show through a coat. In the film I kept them out of the way; in the game it can still happen.

## Departures from the order
- The six stills show four hours, not six: each street view has a picture to be measured against, and the two close ones are at 12:30 and 20:00.
- The first minute gives the hours of changing light more time; every hour passes once.
- In the film of the day, lamps and shop lights fade out; in the game they switch as usual.
- Stills and film are drawn with 14 to 20 looks for each picture. The game has one and steadies it over time, so it is a little rougher.

For the game: light, ground, air and sky each in a file of its own (`app/src`), all numbers in `app/look.json`; the hour, date and weather go in, everything else follows. The rest is in `NOTES.md`, sources in `CREDITS.md`.

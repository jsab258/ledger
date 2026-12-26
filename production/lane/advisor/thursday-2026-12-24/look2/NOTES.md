# NOTES (look2) - started 25 Dec 2026, 23:03; ends 13:00 on the 26th or at 5 points
- 23:06 app, tools copied from ..\look. light-weather.json: ..\old\evening\data.
- 23:20 All code read. PLAN. Street: walls x -5/+5, road 6.0, pavements 2.0, shops 6.0 m each, bend moved 8.8 m further so nothing is left out. Bricks were 58 mm a course (uv*1.3), measured 82.5: put right.
- PLAN LIGHT. sky.js: sun place (date, hour, 53.75 N), air scattering worked out on the processor into a small sky picture; the same picture lights everything. light.js: a table of how light from each of ~31 pieces of sky arrives in the street (bake once: direct 1/3 m, bounced 1/2 m); the hour only changes the 31 weights, the card mixes them into the one volume all materials read (tGI, turned: z along the texture). Sun itself: shade map inside the lamps' atlas (ground has no texture place left). Lamps, rooms: two tables of their own, each with its switch. All in units already exposed, so half floats are enough.
- Up the street = compass 229: then the sun of sun.jpg (10 degrees high, 3.5 right of the axis) is 24 October, 16:18 summer time.

## Window turns (message from the advisor session, 25 Dec 23:25)
No window (hidden Chrome counts too) while ..\status.json shows mend or outside3 as "runs". Otherwise ..\WINDOW.txt and exam\WINDOW.txt are read and respected (younger than 40 min = taken). My own mark is look2\WINDOW.txt: the brief forbids writing outside this folder, and another session cannot lift that. 40 min at most in one go. exam first 01:00-05:00, look2 before and after. The owner's own window comes before all. tools/turn.mjs take|free|look does this.

## Where the day stands (23:32)
Code complete, not yet seen on the card: sky.js, daylight.js (table of 31 sky pieces mixed on the card), day.js (conductor), rain.js, dayfilm.js, street.js in true sizes, light.js with the sun, hair with shade, smooth car mist, game with L1/R1/R3.
Checks that need no window: `node tools/glsl.mjs` (all shaders through the reference compiler), `node tools/dry.mjs` (whole page against a make-believe card), `node tools/cpu.mjs tmp/x.png 640 24 night:12.5:grey` (rough traced picture), `gaps`, `holes app/lib/three-mesh-bvh.js`, `doubles`.
A window comes only through `bash tools/when.sh <script>` in the background. First script: tmp/run1.sh (bake, 15 stills, speed).
George Street, Hedon at dawn (ref/dawnb1.jpg) is the measure for dawn, ref/blue2.jpg for dusk (Commons, free licences, ref/list.txt; measure only).
01:05: unlit rooms have wallpaper, ceiling, floor, a piece of furniture, curtains (street.js hollow); haberdasher shelves; lamp a moved to z -28.3 (it stood before a door). Left dark terrace is brown by day (was violet), Mickey's front blue. dry.mjs "bake&rays=8" also plays the game with a made-up pad: walk, L1, R1, R3 work.

## 26 December, 01:33 to 01:58: first pictures from the card
- First bake 68 s for the day, stills, speed at 3440x1440: 68 to 91 pictures/s at nine settings, slowest 36 ms (before the later changes; to be measured again).
- Night was black at first: a division 0/0 in the tint of the grey sky when the sun is deep below the edge. Mended in sky.js.
- Bricks close to looked like rubble: a noise bent the joints by up to 11 mm. Now 2.5 mm.
- Sky burnt white by day: it is now bent softly by the eye (day.sky.soft); only the disc burns out.
- White hairline beside window frames: a true gap (bevel of the frame), the reveal now runs 3 cm deeper. Black corner at the quay paved.
- Window: tools/guard.mjs ends OUR browser by its own number when a visible game window opens or the time is up. Order since 01:55 (advisor): mend2, exam, look2, pictures.

## 02:16, second round
- Two fresh helpers judged kind by kind (day pictures, close-ups). Of the four faults named: narrow fronts, beaded kerb, glowing hair gone; cloud on the bonnet gone, some grain left there (car light in the mist now has three times the looks).
- Mended after them: one family of brick with pale mortar, slates with courses, frames off-white, thin tile joints, gable closed to the slates, wet sheets on the road, softer puddle rims, no lightning line on glass (road in the window mirrors), no step in the mist at the edge of the world, sky bends softly, far shore no flat card, coat with nap and grain, car glass mirrors.
- Speed at 3440x1440 after that: 68 to 93 pictures/s at eight settings, 82 while the hour turns, slowest single picture 34.5 ms (tmp/speed_0216.txt).
- Long runs of the window belong in the background: a foreground command cut at ten minutes leaves the mark standing.

## 02:29, waiting
- Measured against his pictures: by day our darkest 1 % stood at 38 (his 6), the middle was right. Now day.eye.contrast steepens the film by day about its middle grey; night keeps its curve. Night road was too dark in the middle (16 against 100 to 133): ground.wideRoad .10.
- Both films run through at one picture in 60 (tmp/out/t1). Round eight (tmp/run8.sh) waits for the window; the waiter was stopped once more by the harness for low memory (4.4 GB free, mend2 and others at work), started again; it asks once a minute and begins only above 5 GB.
- Still to do: look at round eight, two fresh judges, pad test through PLAY.bat, films (tools/dayfilm.mjs, then tools/mp4.sh), tmp/stills.py, REPORT.md, final judges.

03:30: round eight still waits: mend2 has held the window, on and off, since 02:24. The waiter now looks every 10 s and leaves 25 s to those before us.

## 07:50, round eight (07:45)
- Two numbers of the film curve were swapped (gain and exponent), all hours came out far too dark. Put right; foreseen: darkest 1 % 38 -> 21, 5 % 49 -> 32, middle unchanged, night untouched.
- Good in round eight: Frank's fair hair under the lamp and in low sun has shade, no glow. Fish vary, lie on ice.
- Film picture at 1920x1080 with 12 looks: 1.4 s. 3600 pictures: about 80 minutes of window. Plan: round nine (stills) -> two judges -> mend -> films from about 09:30 at the latest -> STILLS, REPORT, last judges by 12:30.
- 08:55: round nine (08:50) is good: film curve right. Road by grey noon too dark (96 of 167) -> road stone .027 -> .035, sky in the wet x3; halo of the low sun .07 -> .045. Setts: wrong sign in the dome of each stone (saddle, looked woven); to be put right after the speed run.
- The "fair hair" of his picture 1 is the man at the wall under the lamp; his hair is dark brown. His own view at 20:00 goes into the next round.

## 10:05, look frozen for the films
- 08:52-09:01 speed: 66 to 95 pictures a second at eight hours, 83 while the hour turns, slowest 34.9 ms. Pad test through PLAY.bat: R1, L1, R3 work; 82.7 a second, worst single picture 44.0 ms, none over 50. (First start after a change 268 s: shaders. Start PLAY.bat once after the last change.)
- Two fresh judges on round nine: four named faults gone. Passing: pavement, kerb, tiles, night road, office window, wall near by. Failing: sun as a white hole, puddles like paper, man a black cut-out without contact, dawn too dim and violet, setts (sign), headlamps without beam, car, skin, hair in clumps, far end.
- Mended for round ten (10:01, seen by me only): sun small, puddles take the seen sky (mirror x3 only for rough wet), feet and car darken the ground (FEET in ground.js), film samples bent before adding (no stair steps), twilight less red and brighter, clouds not swirled, haze paler, setts domed, step at the pavement's end closed, car lamps 95 -> 150.
- Then only setts flatter and grey sky .265 -> .32; films start 10:04 with 10 looks each, every third picture first (safe even if the window is lost), the rest after.

## 10:30, first whole film
- 3600 pictures in 18 minutes (0.4 s each at 1920x1080 with 10 looks, not 1.4). day.mp4 stands (348 MB). mend3 wants the window after us: mark stays up (tmp/HOLD), free at 12:45 at the latest. Two fresh helpers judge film and six stills (tmp/judge3).
- Two hard steps in the first minute were shop lights going out (54.7 s, 56.7 s): in the day film they now fade over half an hour of the clock; in the game as before (2.4 s).

## 10:40, second film
- Film judge (first film): people, cab glass, dawn pavement judder every third picture: the film had been drawn in two passes (every third first) and people were a hair elsewhere in each. Lesson: draw a film in one go, one after the other. Also: road grain boils in the fixed view (now the looks fall alike in every picture of the first minute), slates and a wall snap at 38.4 and 40.7 s (grazing sun now fades in, light.js), lights go out in one picture (now fade in the day film).
- Still judge: night 7, noon 6, dawn 5.5, low sun 5.5, cab close 5, man close 4 of 10. Changed on it: twilight sky brighter and bluer, ground brighter by day, sun on the left wall 1.4 x, glare less, coat 2.5 x, car paint .16 rough, head lamps and room bulbs weaker by day.
- Look frozen 10:40. Stills again, then the film 2560x1440, 14 looks, in one go to tmp/out/day2.
- Final judge B (six final stills): n7 5.5, n12 5.5, n16 5.5, n20 6, h20 3.5, c12 4.5. Pass: near wall, pavement, kerb. New: gutter setts under Mickey's reflection twist to zigzags; wavy bright line across Mickey's glass; ghost driver; milky windscreen; hands. Four old faults: gone, except the cab's bonnet at night (hard-edged yellow patch, no grain).
- Final judges A, B, C (of 10): n20 6.5 6 6.5; n12 6 5.5 6; n16 6 5.5 5.5; n7 5.5 5.5 5.5; c12 4.5 4.5 4.5; h20 4.5 3.5 3.5. After them mended: probes no longer get the brightened sky (wavy line, milky glass), setts nearly flat, head lamps by day.
- 10:52: the strong head lamp streak in every still of grey noon (all judges named it) was a fault of the still tool only: setHour() lit the head lamps by the hour before. Film and game never had it. Lesson: when one picture shows what the film does not, look at the tool first.
- 11:42: the bright jagged line in Mickey's window was NOT gone after the first mend (I had looked only at grey noon, where it never shows). Cause: glare of head lamps and low sun on the wet road, drawn into the small mirror pictures (uFrame.w 2) from their own place. Glare there now 0; seen gone at 7:36, 16:18, 20:00. Lesson: look at a mended place at every hour it was named.
- Corrected stills, judge D: n7 5, n12 6, n16 5.5, n20 6.5, h20 3.5, c12 5 (line still in them).
- Final stills (11:42, clean window), judge E: n7 5, n12 5, n16 5.5, n20 6.5, h20 3.5, c12 4.5. Passes: night and dawn sky, wall mid-distance, Mickey's window, pavement, kerb (faint dotted line far left at night), puddles noon/night. Bonnet: no grain, but milky patch at noon, hard yellow patch at night.
- 11:47 Final stills, judge F: n7 5.5, n12 5.5, n16 6, n20 6.5, h20 3.5, c12 5 (E and F saw exactly the final stills, D the same with the line in Mickey's window).
- Film judge (version of 11:39): no judder, no boiling, low sun passes, noon nearly. Named: clouds never travel (true: uDrift was computed and never handed to the sky, in the game too: mended, look.json day.sky.cloudSpeed); haze goes dark in 3 pictures behind the roof (soft edge now, day.air.shaftSoft); passer-by "man" at dusk with glowing eyes, face swapped near, walks through the walker (film: moved; the fault itself lives in the evening's people); thighs through the coat (film: moved). Lesson: a still never shows that something does NOT move.

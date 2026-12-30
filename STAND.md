# STAND - the yard at night

30 December 2026, 17:38, the ten hours are used up. Everything asked for stands; the list of what is missing is at the end.

## What stands

- `index.html` is the yard (the older walking demo is `walk.html`, unchanged). Plays at once with keyboard and mouse or a pad.
- `yard/sim/` the game without a picture, 60 steps a second, the same run from the same seed: `map.js` the yard, `geom.js` walls,
  sight and ways, `game.js` your hands and all sounds, `man.js` the watchman, `lines.js` what he calls.
- `yard/view/` the picture: `stage.js` the dressed yard (`plain.js` the old boxes, address `?plain`), `surfaces.js` brick to coal worked out
  in numbers, `heap.js` and `dress.js` the things, `night.js` ground, sky, water, beam, `clothes.js` the two men, `cut.js` walls that
  are left out when they stand before the room he is in, `people.js`, `pose.js` and `run.js` what their bodies do, `show.js` camera and
  calls, `sound.js` and `noises.js` all sounds, `app.js` keys, pad, words, `plan.js` the plan of the last try.
- `yard/sound/` his voice, some 750 lines (`play/voice/` makes it).
- `play/` tools, below. `doc/` the papers of the older walking work.

- `films/bold-hour8.mp4` a bold run (version of 15:24) and `films/keys-hour9.mp4` a thief of keys, seen once, lost twice, away over the coal (16:30). Both older than the last mend. The other films are of the walking work.

## Commands (in this folder)

    python3 -m http.server                       then open http://localhost:8000/
    node play/bare.mjs                           the five hearts, each alone: yes or NO for every claim
    node play/measure.mjs 50 --from 1000         300 runs by six kinds of player and all measures (half a minute)
    node play/measure.mjs 20 --level 2           a harder night, after being caught twice;  --stern 2  after two nights won
    node play/odd.mjs                            the odd corners: locked doors, broken panes, the telephone, wild hands, a voice for every line
    node play/tricks.mjs cheek 40                what a cheeky player tries: is there a sure trick?   ways 8: every pair of ways in every manner
    node play/ways.mjs 8                         every way in and out forced: is one of them too good?
    node play/twoways.mjs                        from every place two ways out?
    node play/page.mjs                           the real page with real keys and a pad made of numbers
    node play/one.mjs bold 23 out.run            one run by program, told step by step
    node play/hand.mjs help                      play by hand from a command line, with pictures
    node play/film.mjs out.run out.mp4 0 40 --sheet 20 --cols 4      a film and a sheet of pictures of a run
    node play/_endcard.mjs PREFIX                the card after a won night, and the first picture of the next
    node play/pack.mjs FOLDER                    the page alone, as it goes onto the private page
    node play/_scene.mjs SCENE.mjs out.jpg       a scene set up by hand;  play/_look.mjs, play/_cam.mjs  the yard from fixed places

## Measures (wanted in brackets)

300 nights, 50 of each kind, seeds from 54000, last version (17:22):

| | away 25-75 | caught | of those seen, away >= 40 | near misses a minute >= 1 |
|---|---|---|---|---|
| careful | 44 | 26 | 30 | 1.35 |
| bold | 58 | 30 | 54 | 1.44 |
| fast | 64 | 30 | 63 | 1.48 |
| clumsy | 28 | 60 | 18 | 1.28 |
| thief of keys | 44 | 38 | 36 | 1.26 |
| stones only | 42 | 38 | 37 | 1.47 |
| **all** | **47** | **37** | **41** | **1.38** |

These 300 are the nights the last values were tuned on. **300 others, never looked at before** (seeds from 71000): 46 away (each kind 40 to 50), of those seen **39**, near misses 1.35,
the middle 225 s, 57 of 100 between one and a half and six minutes. Both together: 46 away, of those seen 40, which is exactly on the line and no more.

No single way above four of ten successes, both lots together: in at most 26, into the office key 37, window 35, force 21, open door 8; out at most 33. (In the second lot alone the key was 44.)
Length: one in ten under 75 s, the middle 224 s, the longest 480 s; **56 of 100 runs lie between one and a half and six minutes** (the middle does, not every run).

After being put out once, twice 38, 25 of 100 get away (60 nights each, last version). After winning two nights, with the tin in the lorry, 50 (60 nights).
Tricks, 40 nights each: three sure tricks of the third breaker, 60 nights each with perfect hands: coal, back window, drawer, out 80 (was 96); show yourself, over the low wall, in by the shed 67 (was 98); the same over the coal 12 (was 99). With clumsy hands the first wins 40, the second 28 of 100.
There is no graphics card in the workshop, so 60 pictures a second are reckoned (180 strokes a picture at most), not seen.

## Changed since hour 6

- The first critic told to break the yard found a sure recipe (97 of 100 nights) and five holes. The recipe now wins about 41; the holes are mended.
- The second (hour 8) found two more: his key from the nail (95 of 100) and the far side of the van's roof after two wins (96). Now the key hangs in other places, more often on his belt, and an empty nail makes him hang a padlock on the door; and he climbs after you to the far side. They win 65 and 0 (both counted before the last mend).
- The third (hour 8.9) found that haste alone won nearly every night, because after a chase he looked for you and never for his tin. Mended at 17:22: glass or his drawer and he runs there from whatever he does, the second time he stays by the tin, a forced drawer takes 6.5 s and springs back. To pay for it he is a little slower to be sure, his arm is shorter, he staggers longer, and you run faster with the tin (4.9 m/s).
- The drawer with the tin takes eight quiet seconds, or six and a half that wake the yard, or two to four with his key.
- He runs for your way out when you have the tin, doubts and turns back, comes by the office more often, boards a window he finds open, climbs onto the van after you, keeps his foot in a door.
- After two won nights the tin is in the lorry, the little gate is chained and he stands in the dark near by. Leave over the broken wall, and it is boarded up the next night.
- A night ends after eight minutes: it gets light and the first lorry comes.
- The card after a win says what he will have done by tomorrow. A slow hand shows how far it has got; any step lets go. The mark of a stone turns amber where he would hear it.
- Locked out of his office he runs round to the back window. He looks at whoever stands in the lane for two seconds, calls, and goes on. He never leaves the yard.
- In the picture: the lorry has a cover again (it was inside out), the lanterns hang on iron pins, the camera no longer cuts the houses open, his words on the plan stand clear of the lines.
- The roof goes off the house you are in; what hangs before the eye fades; his torch stays on his side of a shut door.

## What is still missing

- **A fourth fresh critic.** The last mends were tried by programs only. Whether there is again a sure trick, nobody fresh has said.
- 60 pictures a second on a real machine, a real pad on the private page, and a real hand.

## Mended in the last minutes (17:33)

- The van's roof: run from end to end up there and he climbed after you without end (355 times in 20 nights of four minutes, and got 6 of 20). Now, the second time, he stays up till he has you or has you down: 19 times, and he gets 15 of 20.
- The key can no longer be lifted off his belt through the office wall. The lorry's lock takes 7.5 s by force and is heard at 32 m.
- After that once more: `odd.mjs` and `bare.mjs` all right, the 300 nights from 71000 the same to the last figure, the three tricks 80, 67, 12.

## Next, if somebody goes on

1. **Real hands first.** Everything here was tried by programs and by helpers who played picture by picture. Watch one person play for five minutes: do they find crouching, the held button, the first way in? The first card is the only help they get.
2. **A pad on the private page.** The page asks for a click before it hears keys. Whether the browser hands a pad through to it could not be tried here.
3. **Length.** 55 of 100 runs last between one and a half and six minutes. The rest are shorter (caught early) or run on till it gets light. The lever is `MAN` in `yard/sim/man.js` and the first thirty seconds of his round.
4. **What repeats.** After ten nights one has seen the nailed window, the bar, the belt and the lorry. Next idea with the best return: a second habit of his that changes from night to night (a lorry that comes in, somebody at the gate, a night of rain).
5. **Small things left**: shutting a door while standing in its opening pushes one 30 cm through the leaf; the nights with the tin in the lorry were too easy (68 of 100 got away; with a longer and louder lock now 50; `cabLoud`, `cabQuick`, `cabSlow` in `game.js`); the back window is still the best way in

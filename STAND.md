# STAND - the yard at night

Hour 5.9 of 10. Everything has been made twice: the first draft, two critics on it, then all once more. Three new strangers are playing a
frozen copy by hand now. After them comes a critic whose only task is to break it.

## What stands

- `index.html` is the yard (the older walking demo is `walk.html`, unchanged). Plays at once with keyboard and mouse or a pad.
- `yard/sim/` the game without a picture, 60 steps a second, the same run from the same seed: `map.js` the yard, `geom.js` walls,
  sight and ways, `game.js` your hands and all sounds, `man.js` the watchman, `lines.js` what he calls.
- `yard/view/` the picture: `stage.js` the dressed yard (`plain.js` the old boxes, address `?plain`), `surfaces.js` brick to coal worked out
  in numbers, `heap.js` and `dress.js` the things, `night.js` ground, sky, water, beam, `clothes.js` the two men, `cut.js` walls that
  are left out when they stand before the room he is in, `people.js`, `pose.js` and `run.js` what their bodies do, `show.js` camera and
  calls, `sound.js` and `noises.js` all sounds, `app.js` keys, pad, words, `plan.js` the plan of the last try.
- `yard/sound/` his voice, some 720 lines (`play/voice/` makes it).
- `play/` tools, below. `doc/` the papers of the older walking work.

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
    node play/_scene.mjs SCENE.mjs out.jpg       a scene set up by hand;  play/_look.mjs, play/_cam.mjs  the yard from fixed places

## Measures (wanted in brackets)

| | 600 runs, hour 5.5 | 300 other runs, hour 5.8 |
|---|---|---|
| each kind of player gets away (25 to 75) | careful 70, bold 56, fast 50, clumsy 36, keys 53, stones 59 | 62, 52, 52, 36, 58, 66 |
| largest single way (not over 40) | in: coal 26. Office: window 37, key 36. Out: shed 27 | in: shed 33. Office: window 42 (over, by a little). Out: shed 25 |
| seen, and still away (40 or more) | 45 | 45 |
| a run lasts 90 to 360 s | 64 of 100; middle run of every kind 106 to 165 s | 59 of 100; 102 to 178 s |
| near miss a minute (1) | 1.20 | 1.21 |

After being caught once, twice, three times 41, 42, 42 of 100 get away; after winning one, two, three nights 39, 42, 44.
Tricks, 30 nights each: nothing a cheeky player tried wins more than 73 of 100 (going straight in, carefully, wins 67). Every pair of ways in every
manner: the best plan is over the coal and in at the window, about 80 of 100; since then coming down on the coal is heard further.
There is no graphics card in the workshop, so 60 pictures a second are reckoned (180 strokes a picture at most), not seen.

## Changed in the second pass

- Bodies run with their own strides, vault, climb, throw themselves, stagger. The camera stands behind him from the first picture and never in a wall.
- Light no longer comes through the joints of a wall. The yard has lamps with shadows, wet ground, coal, a crane and a town behind it.
- He puts signs together: two odd things within a minute and he knows somebody is in. He forgives once, when you leave the tin. From the
  second loss on he cuts off your way out and says so, and looks in more places. After two won nights he stands in the dark with a cigarette.
- Over the wall with the tin the night does not stop: he shouts, his light comes over the wall, and the plan of the try is drawn.
- Every line is spoken. The next night begins near the way in that was used last.
- New: a red telephone box in the lane. Ring his office: once is a wrong number, twice is not, the third time he lets it ring.

## Next

1. The strangers' reports; mend what they call unfair, dull or broken.
2. A critic who looks for tricks that always win and for places to get stuck.
3. Measure once more; the page, RULES-NEW.md, REPORT.md, doc/STRANGERS.md.

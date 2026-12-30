# STAND - the yard at night

Hour 2.8 of 10. The yard is no longer boxes: brick, wet gravel, a lorry, lamps, sky and quay, two dressed men, all worked out by code.
Two of three first strangers have played it (marks 7 and 8 of 10; both could say for every try why it ended and what they would try next).
What they called unfair or broken is mended or in work.

## What stands

- `index.html` is the yard (the older walking demo is `walk.html`, unchanged). Plays at once with keyboard and mouse or a pad.
- `yard/sim/` the game without a picture, 60 steps a second, the same run from the same seed: `map.js` the yard, `geom.js` walls,
  sight and ways, `game.js` your hands and all sounds, `man.js` the watchman, `lines.js` what he calls.
- `yard/view/` the picture: `stage.js` the dressed yard (`plain.js` the old boxes, address `?plain`), `surfaces.js` brick to coal worked out
  in numbers, `heap.js` and `dress.js` the things, `night.js` ground, sky, water, beam, `clothes.js` the two men, `cut.js` walls that
  are left out when they stand before the room he is in, `people.js` and `pose.js` what their bodies do, `show.js` camera and calls,
  `sound.js` and `noises.js` all sounds, `app.js` keys, pad, words, `plan.js` the plan of the last try.
- `yard/sound/` his voice (`play/voice/` makes it).
- `play/` tools, below. `doc/` the papers of the older walking work.

## Commands (in this folder)

    python3 -m http.server                       then open http://localhost:8000/
    node play/bare.mjs                           the five hearts, each alone: yes or NO for every claim
    node play/measure.mjs 50 --from 1000         300 runs by six kinds of player and all measures (half a minute)
    node play/ways.mjs 8                         every way in and out forced: is one of them too good?
    node play/twoways.mjs                        from every place two ways out?
    node play/one.mjs bold 23 out.run            one run by program, told step by step
    node play/hand.mjs help                      play by hand from a command line, with pictures
    node play/film.mjs out.run out.mp4 0 40 --sheet 20 --cols 4      a film and a sheet of pictures of a run
    node play/_look.mjs out.jpg a                the yard from fixed places;  play/_cam.mjs  through the player's own camera

## Measures, 300 runs, hour 2.6 (wanted in brackets)

| | |
|---|---|
| each kind of player gets away (25 to 75) | careful 54, bold 56, fast 36, clumsy 40, thief of keys 54, stones 50 |
| largest single way (under 40) | in: shed 25. Into the office: key 37, window 37. Out: shed 28 |
| seen, and still away (40 or more) | 41 |
| a run lasts 90 to 360 s | 67 of 100; the middle run of every kind is between 101 and 184 s |
| near miss a minute (1) | 1.23 |

## Changed after the strangers

He comes when something bangs again and again; a man in his full light is always seen; at arm's length he does not ask where you are; the tin on the
ground is fetched at once; he shouts and throws himself at you once when he is close and out of breath (step aside); his breath is
never the same length; lock his door behind you and he has to climb out of his own window; a stone through the front window; open doors
lie flat; after a night that went well he has lit and mended what you used.

## Next

1. Third stranger's report; what is still unfair goes first.
2. Frames a second, darkness, the edge of the picture as a sign of being in the light.
3. A critic, everything once more; then three new strangers; then a critic who looks for tricks.

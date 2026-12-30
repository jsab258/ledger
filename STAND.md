# STAND - the yard at night

Hour 1.6 of 10. Still plain boxes. The yard, the watchman, all hands and six players by program run; the balance is near its marks;
three strangers are playing the first round.

## What stands

- `index.html` is the yard (the older walking demo is `walk.html`, unchanged). Plays at once with keyboard and mouse or a pad.
- `yard/sim/` the game without a picture, 60 steps a second, the same run from the same seed: `map.js` the yard, `geom.js` walls,
  sight and ways, `game.js` your hands and all sounds, `man.js` the watchman, `lines.js` what he calls.
- `yard/view/` picture (`stage.js`), the two bodies (`people.js`, `pose.js` on top of the walker in `src/`), camera and calls
  (`show.js`), keys, pad, words, the plan of the last try (`app.js`, `plan.js`).
- `play/` tools, below. `doc/` the papers of the older walking work.

## Commands (in this folder)

    python3 -m http.server                       then open http://localhost:8000/
    node play/bare.mjs                           the five hearts, each alone: yes or NO for every claim
    node play/measure.mjs 50 --from 1000         300 runs by six kinds of player and all measures (half a minute)
    node play/ways.mjs 8                         every way in and out forced: is one of them too good?
    node play/one.mjs bold 23 out.run            one run by program, told step by step
    node play/hand.mjs help                      play by hand from a command line, with pictures
    node play/film.mjs out.run out.mp4 0 40 --sheet 20 --cols 4      a film and a sheet of pictures of a run

## Measures, 300 runs, hour 1.5 (wanted in brackets)

| | |
|---|---|
| each kind of player gets away (25 to 75) | careful 68, bold 56, fast 56, clumsy 32, thief of keys 44, stones 60 |
| largest single way (under 40) | in: gate 23. Into the office: window 46 (too much). Out: shed 35 |
| seen, and still away (40 or more) | 34 (too few) |
| a run lasts 90 to 360 s | 58 of 100 (too few) |
| near miss a minute (1) | 1.25 |

## Next

1. The strangers' first round: what they say goes in.
2. Window under 40, more runs longer than 90 s, more of those seen get away.
3. Then night, lamps, wet ground, sound and his voice.

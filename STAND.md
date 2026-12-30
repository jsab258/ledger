# STAND - the yard at night

Hour 4.3 of 10. Two critics are looking at the whole; meanwhile later chases have become different from the first: the big light over
the hut, and the fuse. The first round is done: three strangers, each eight tries or more, marks 7, 8 and 7 of 10. All three could say for every
try why it ended and what they would try next. What they called unfair, too easy or broken is mended (see below); the second round
comes after a critic has been at it.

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
    node play/odd.mjs                            the odd corners: locked doors, broken panes, wild hands, a voice for every line
    node play/measure.mjs 20 --level 2          a harder night, after being caught twice;  --stern 2  after two nights won
    node play/ways.mjs 8                         every way in and out forced: is one of them too good?
    node play/twoways.mjs                        from every place two ways out?
    node play/one.mjs bold 23 out.run            one run by program, told step by step
    node play/hand.mjs help                      play by hand from a command line, with pictures
    node play/film.mjs out.run out.mp4 0 40 --sheet 20 --cols 4      a film and a sheet of pictures of a run
    node play/_look.mjs out.jpg a                the yard from fixed places;  play/_cam.mjs  through the player's own camera

## Measures, 300 runs, hour 4.0 (wanted in brackets)

| | |
|---|---|
| each kind of player gets away (25 to 75) | careful 72, bold 58, fast 44, clumsy 32, thief of keys 48, stones 46 |
| largest single way (under 40) | in: tin fence 26. Into the office: window 43 (too much, by a little), key 31. Out: shed 26 |
| seen, and still away (40 or more) | 42 |
| a run lasts 90 to 360 s | 63 of 100; the middle run of every kind is between 93 and 197 s |
| near miss a minute (1) | 1.17 |
| nights after being caught once, twice, three times | 38, 38, 33 of 100 get away |
| nights after winning once, twice, three times | 44, 45, 39 of 100 |

## Changed after the strangers

- He comes when something bangs again and again; a man in his full light, or beside him under a lamp, is always seen; at arm's length he does
  not ask where you are; once he has seen a man nothing is "a cat" any more; the tin on the ground is fetched at once.
- He shouts and throws himself at you once when he is close and out of breath (step aside); his breath is never the same length.
- Lock his door behind you and he shouts, bangs, and climbs out of his own window: fifteen seconds and more.
- Only the drawer with the tin has a lock on it, and one can see it. The others open at once. No more luck, no more five long drawers.
- Every night begins at another corner outside, always near one way in. No more long walks round the wall.
- After a good night he has lit and mended what you used; after two he leaves the wireless off; some nights the key hangs on his belt.
- The button means what you look at, and its mark is the big one. A ring of sound turns to lamp colour where it reaches his ears.
- The camera never stands in a wall; a shadow leaves with its man; words on the plan of the last try do not lie on each other.

## New in this hour

- When he has lost a man for the second time he goes to the hut and throws the big light on: the middle of the yard white, long black
  shadows behind lorry, crates and sheds. After about half a minute the fuse goes, and every lamp with it. He knows that fuse, goes to the box in
  the office and mends it: twenty seconds of dark. The player may throw the lever too, or pull the fuse; he sees what was done.
- The torch burns less close by and reaches further; the lamp in the office no longer bleaches a dark coat.
- The page works out all its surfaces before the first picture, and a new night no longer makes it stop to think.

## Next

1. A critic of the whole, then everything once more: picture, sound, his ways, the ends.
2. Three new strangers on a fresh copy; then a critic who looks for tricks that always win and for places to get stuck.
3. The page, RULES-NEW.md, REPORT.md.

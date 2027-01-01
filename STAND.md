# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. Ten hours of work ended at about 09:50 UTC on 1 January. Then the owner gave three more hours and four things to do; they began at 10:00 UTC. The account's limit stopped the work from 11:26 to 11:51 UTC; that does not count. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (1 January, 13:06 UTC)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `body/` moves the bodies, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- **1. The picture while aiming: mended.** Frank is whole and solid behind his right shoulder, both hands on the gun, standing, crouched, leaning and with both guns. What stands between the eye and his back is left out of the picture, never he. How it works: JOIN.md, "The picture while he aims".
- **2. The nearly certain way out: mended.** At the shot Terry takes his cover at the gate post. The way won 79 of 80; on the last version it wins 109 of 160. In 141 of the 160 Terry stood at the post.
- **3. Patience in cover: not cured.** Both coming at the same moment from two sides did not help (96 fights with the same seeds: 76 in 100 without it, 77 storming together, 80 with the last dash together, 71 and 75 coming in together: chance). It was left out again. Why: in 40 of the 96 the first man is hit within two seconds of the first shot, and the other is still 24 metres off.
- **4. Hands and feet: made anew.** Hands with every joint (`view/handmesh.js`), grips closed round the real guns, shoes, turn-ups, feet that stay where they stand, a helper who kneels beside his friend, a hand flat on a wound.
- Seen by two critics and six strangers (`play/STRANGERS.md`). The sixth, kim, played eight fights and looked at twenty pictures of aiming for this order. What kim's second look showed was mended after kim had finished; no stranger has seen that.
- All 614 sentences have a voice. Every number that decides what a man does stands in `guns/guns.json`.
- Films, each under 5 MB, with sound, all made anew on the last version: `films/guns-range.mp4`, `films/guns-menace.mp4`, `films/guns-fight.mp4`, `films/guns-shot.mp4`.

## What stays wrong, worst first

1. **Patience wins too often.** Low behind the low wall, the gun hidden, then shooting the first man who comes round: 103 of 120 (`node play/cheap.mjs 48 --only ambush`). The search by chance finds the same thing in other corners: crouched beside the skip, the gun drawn late, 86 of 100.
2. **A wall close at his right elbow.** There is no room for the eye: it climbs over his hat, he stands low in the middle of the picture, still whole, and the wall fills up to half of it. In one of the twenty places the edge of the container also covers a hand of the man.
3. **Before he aims** his own head can hide a man, and up to four sentences can stand in the picture at once. Once Col called that he could not see Frank, three metres from the raised gun.
4. **Hands and feet, what stays:** feet drag a little when a run begins or ends; the left hand swings before the belly while he walks; the hands under a man who lies on his belly cannot be judged; as the gun comes up over the low wall one sees for a moment the end of a sleeve and no hand; the colours on Col's jacket meet in a jagged line.
5. **Light:** near the lamp of the shed Frank's hat and jumper turn pale. Beside one brick pier a thin red strip stands by itself.
6. **Not proven:** 60 pictures a second on a real graphics card, the sound in a human ear, the pad under a thumb.

## Next, if somebody goes on

1. A person with a real computer, a pad and ears: 60 pictures a second, the weight of the trigger, the bang, the echo and the voices.
2. Patience: six cures were tried and none was one (they get their eye in sooner; they do not cross his open field of fire; they walk the last metres with the gun on his place; they fire from there; from the second fight on they know he has a gun; both come at the same moment from two sides). What the counts point at: the first man is down too soon. So the thing to change is how the first man comes into the yard, not what the second one does.
3. The man with the bag has few sentences.

## Measured last

All on the last version, 1 January.

- 300 fights (12:36 UTC, seeds from 98600): careful 56, hasty 52, cover 42, rusher 60, threat 52, runner 58 in a hundred come out well; 43 in a hundred without a man badly hurt; 97 in a hundred last between 20 seconds and 3 minutes. An hour earlier, other seeds (98200): 60, 42, 44, 60, 60, 54; 42; 97.
- The way out that was nearly certain: 109 of 160.
- Thirty-five cheap tricks (12:19 UTC, 24 fights each). None wins always. Low behind the low wall with the gun hidden, then shooting: 103 of 120; the same with "Drop it!" instead: 89 of 120; behind the car with the gun hidden: 78 of 120; out of the gate at once: 76 of 120; the far corner 67 in a hundred; one shot at the sky, then careful: 67. All others 50 or less, and eleven of them 4 or less.
- Ways made up by chance (12:30 and 12:45 UTC, 65 ways, 419 fights): one stood for 30 fights, with 28 won. Counted again on fresh seeds it won 74 of 100. The best of the second search won 86 of 100 on fresh seeds. The best of many tries always looks better than it is; `--way` in `play/breaker.mjs` counts one again.
- Hit shares (2,000 shots a case): all ten within five points of RANGE.md.
- Slowest button: 0.033 s.
- The man at gunpoint: the soft one runs, the middling one gives up or runs, the hard one reaches for his own.
- Senseless hands (64 runs in all four scenes): nothing broke, nobody got stuck. No place in the yard is cut off or outside the world.
- Bodies (24 fights, 137,626 looks): a foot slides 33 times, drags 881 times, hangs in the air 40 times; hips too low 361 times.
- The page in its real loop (12:54 UTC): 28 questions, all answered yes: keys, mouse, pad, sound, voices, no error; 56 files, 7.29 MB; 127 draw calls, 202 thousand triangles, 77 textures; one step of the fight takes the processor 0.8 ms of the 16.7.
- What a whole picture costs the processor (13:05 UTC, 200 pictures a scene): range and fight 2.2 ms, the one shot 5.3 ms of the 16.7; 95 in 100 under 8.7; the worst of 600 took 17.0. What the graphics card needs is not in this.

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000 [--again]   300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/cheap.mjs 40 [--again]             thirty-five cheap tricks, how often each comes out well (--again: as from the second fight on)
node play/breaker.mjs 240 1                  makes up ways to play for 240 seconds and looks for one that always wins
node play/breaker.mjs --sure 24              the way that was nearly certain, counted again
node play/stuck.mjs 30 5 [fight]             walks at random: is any place cut off, too tight, or outside the world?
node play/shares.mjs                         hit shares against RANGE.md
node play/monkey.mjs 16                      senseless hands in all four scenes: does anything break or stick?
node play/keys.mjs 24                        senseless keys on the real page: is there always a way on?
node play/bodycheck.mjs 4                    does anybody sink, hang away from his feet, or slide?
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/films.mjs outdir [range,menace,fight,shot]     the four films, with sound (--fight run.gz --from 4 --to 34)
node play/aimsheet.mjs out.jpg all [--free]  the picture while aiming, in some thirty places (--free: while walking)
node play/closeup.mjs outdir aim,saw,help    hands and feet 400 pixels large, from three sides
node play/buttons.mjs                        how fast each button answers
node play/pace_guns.mjs                      what one picture costs the processor (not the graphics card)
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
node play/pack.mjs outdir                    what the page needs and nothing else, for the private page
```

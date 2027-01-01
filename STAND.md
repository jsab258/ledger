# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The account's limit broke the work off four times: 11:35 to 12:25, 13:31 to 17:02, 19:26 to 22:01 and 00:06 to 06:57 UTC. Those 13 h 48 min do not count. Ten hours of work end at about 09:50 UTC on 1 January. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (1 January, 09:55 UTC, about 10 h 4 min of work): the ten hours are over

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- Seen by two critics and five strangers (`play/STRANGERS.md`): five of five strangers could say why their last fight went as it did and what they would try next. The owner ordered round two to end with the two who were already playing.
- The last critic broke it (a slow walk with empty hands won 95 times in 100, a place to get wedged, the edge of the world, a loss of sound). All of it is mended, and the critic's tricks are counted with the others now.
- All 614 sentences have a voice. Every number that decides what a man does stands in `guns/guns.json`.
- `REPORT.md` (what is good, dull, not proven) and `JOIN.md` (how it joins the game) are written.
- Films, each under 5 MB, with sound: `films/guns-range.mp4`, `films/guns-menace.mp4` (two visits: one gives up, one draws), `films/guns-fight.mp4` (played by hand on the last version: 37 seconds, hit twice, both gave way), `films/guns-shot.mp4` (one shot, then up to the constable). The other three were made before the last critic's faults were mended.

## Next, if somebody goes on

0. First of all: one way to play is nearly certain. Low behind the white car, one shot when Terry is through the gate, then a run out of the gate: 79 of 80 got away (`node play/breaker.mjs --sure 24`). At the shot Terry dives for cover inside the yard and leaves the gate free; Col is still coming in by the quay. Found in the last ten minutes, not mended. To try: at the first shot Terry takes his cover at the gate post, where the way out stays in his sight. Then count all tricks again and let a fresh player try.
1. A person with a real computer, a pad and ears: 60 pictures a second, the weight of the trigger, the bang, the echo and the voices.
2. Patience is the strongest way to play: crouched behind the low wall, the gun hidden, shooting the first man who comes round. Five cures were tried on the last morning and none was one: they get their eye in sooner; they do not cross his open field of fire; they walk the last metres with the gun on his place; they fire from there; from the second fight on they know he has a gun. What is left to try: both come at the same moment, from two sides.
3. The man with the bag has few sentences.

## Measured last

- 300 fights (08:58 UTC, seeds from 96000): careful 42, hasty 46, cover 28, rusher 44, threat 50, runner 70 in a hundred come out well; 37 in a hundred without a man badly hurt; 99 in a hundred last between 20 seconds and 3 minutes, the longest under 3. Together with the two counts before (seeds from 92000 and 95000; only mended faults lie between them) 900 fights: 52, 45, 40, 51, 53, 66.
- The same as from the second fight on, when they may come sooner (09:00 UTC, seeds from 97000): 56, 46, 46, 50, 54, 64; 43 in a hundred; 91 in a hundred (the rest are runners who were gone in less than 20 seconds).
- Thirty-five cheap tricks (09:06 and 09:14 UTC, 24 fights each as the first and as a later fight). None wins always. Ducked behind the low wall with the gun hidden, then shooting: 83 (196 fights); the same with "Drop it!" instead: 79; out of the gate at once 72, behind the car 64, the far corner 61 (148 fights each); all others 75 and less. The critic's slow walks: 0 of 304.
- Hit shares (09:08 UTC, 2,000 shots a case): all ten within five points of RANGE.md.
- Slowest button (08:51 UTC): 0.033 s.
- The man at gunpoint (09:08 UTC, 40 visits each): the soft one runs, the middling one gives up or runs, the hard one reaches for his own as soon as one looks away.
- The closing words were asked for 3,759 times, at any moment in all four scenes (09:02 UTC): they never fell over.
- Do they keep to what we say of them (08:55 UTC, 54 fights)? No shot at a man who is down or has given up; nobody with empty hands shot at before he was told to show them.
- Senseless hands (09:15 UTC, 64 runs in all four scenes): nothing broke, nobody got stuck.
- Bodies (09:14 UTC, 51,045 looks): a foot a hand deep in the ground 9 times, in the air 5 times, sliding 46 times.
- The page in its real loop (08:50 UTC): all keys, mouse, pad, sound and 614 voices answer; 54 files, 7.2 MB, 112 draw calls, 164 thousand triangles; one step of the game 0.5 to 0.9 ms.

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
node play/breaker.mjs --sure 24              the nearly certain way, as it stands
node play/stuck.mjs 30 5 [fight]             walks at random: is any place cut off, too tight, or outside the world?
node play/shares.mjs                         hit shares against RANGE.md
node play/monkey.mjs 16                      senseless hands in all four scenes: does anything break or stick?
node play/keys.mjs 24                        senseless keys on the real page: is there always a way on?
node play/bodycheck.mjs 4                    does anybody sink, hang away from his feet, or slide?
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/films.mjs outdir [range,menace,fight,shot]     the four films, with sound (--fight run.gz --from 4 --to 34)
node play/buttons.mjs                        how fast each button answers
node play/pace_guns.mjs                      what one picture costs the processor (not the graphics card)
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
node play/pack.mjs outdir                    what the page needs and nothing else, for the private page
```

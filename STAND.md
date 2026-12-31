# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The session broke off twice: 11:35 to 12:25 and 13:31 to 17:02 UTC. Those 4 h 22 min are not work and do not count. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (17:05 UTC, 7 h 02 min after the start, about 2 h 40 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes every sound by code. All numbers are in `guns/guns.json`.
- The first draft is done and was seen by a fresh critic (twelve faults) and a first stranger (eight fights by hand, could say why). The second draft is half written:
  - done: a gun raised on a man near by makes him hold still, and there is time to speak; raised hands end the count; no man shoots into his own cover; every shout is checked once more in the moment it is due; a man who will not give up says why; who helps his friend does not take up his gun again unless Frank shoots; a man at the gate hears one run up to it; the street wakes at the first shot, somebody rings the police, the siren comes in two steps; the page at the end is told from facts (what the bullet came through, what gave one away); Frank's own head and shoulder no longer stand before what he aims at; the page at the end fits every window.
  - next: the bodies (gun fixed in the palm, left hand on the sawn-off, kick through shoulder and trunk, a hit that is seen, slower falls), then the street, Len, cars and glass, the new sentences' voices.

## Measured on the first draft (to be done again)

- 300 fights: careful 50, hasty 62, cover 64, rusher 48, threat 50, runner 74 in a hundred come out well; middle lengths 23 to 48 s; 34 in a hundred without a man badly hurt.
- Hit shares: ten, all within five points of RANGE.md. Slowest button 0.033 s. One step of the game 0.5 ms. Page 5.7 MB.

## After that

Two rounds of three strangers each, a breaker who looks for a trick, films with sound, the papers, the private page.

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/shares.mjs                         hit shares against RANGE.md
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

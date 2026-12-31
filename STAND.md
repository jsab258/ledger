# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC; the session broke off from 11:35 to 12:25 UTC (50 minutes that do not count). This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (13:10 UTC, 3 h 07 min after the start, about 2 h 17 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes every sound by code. All numbers are in `guns/guns.json`.
- Both guns: draw 1.5 s, raise, kick, return, loading round by round, the click when empty. No crosshair: the eye stands on the gun's own sights.
- The fight: Terry and Col come, talk, take cover, shout what is true, count shots, flank, fall back, help each other, give up, flee. At the end the page tells in sentences and on a plan why it went as it did.
- Len at gunpoint: gives up, runs or draws, by his nerve and by what he remembers.
- The one shot: people freeze, run, ring from the box; windows light up; a constable without a gun comes and keeps people back.
- Sound: every shot goes out to the walls around and comes back from them (`guns/sound/echo.js`), checked against the plan of the yard: within 10 ms in four places (`play/echoproof.mjs`).
- New since 12:50: the yard is dressed (brick, tin, cars, terrace, coaster, dusk sky, wet ground, lamps). `?plain` in the address shows the plain boxes it was tried with.

## Measured

- 300 fights, seeds from 2000: comes out well: careful 50, hasty 62, cover 64, rusher 48, threat 50, runner 74 in a hundred; middle lengths 23 to 48 s; between 20 s and 3 min 93 in a hundred; without a man badly hurt 34 in a hundred.
- Hit shares: ten, all within five points of RANGE.md. Slowest button 0.033 s. One step of the game 0.5 ms. Page 5.7 MB.

## Next

The first draft is with a fresh critic, and a first stranger is playing. Then: their worst faults, everything once more, two rounds of three strangers each, a breaker, films with sound, the papers, the private page.

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/shares.mjs                         hit shares against RANGE.md
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The session broke off twice: 11:35 to 12:25 and 13:31 to 17:02 UTC. Those 4 h 22 min are not work and do not count. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (17:33 UTC, 7 h 30 min after the start, about 3 h 8 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- The first draft was seen by a fresh critic (twelve faults) and a first stranger (eight fights by hand, could say why). The second draft is written; it still has to be looked at and tried by strangers:
  - a gun raised on a man near by makes him hold still; raised hands end the count; no man shoots into his own cover; every shout is checked once more when it is due; a man who is refused hears the reason; the end page tells causes only from what happened;
  - bodies: the gun stays in the palm, left hand on the sawn-off, a kick through shoulder and trunk, hits that shove, bend and drop, slower falls;
  - the fight begins with a motor that comes up the street, passes the gate and stops; two men get out; those who flee get in and drive off. Who walks off while they talk is called back once, then they come after him;
  - the street: front doors open, people turn at different moments, the constable speaks to Frank, an armed police car ends the scene after about a minute;
  - Len's sentences follow what he is doing; he can be made to turn round;
  - cars rock when hit, dents and broken glass can be seen from where one stands; loading is seen close, with the round between his fingers.
- All 542 sentences have a voice.

## Next

1. Look at it all at true speed; cheap tricks by program (`play/cheap.mjs`); a gun trick that wins nearly always must go.
2. Round one: three strangers, eight fights each. Mend. Round two: three more, and a breaker.
3. Films with sound, CREDITS.md, JOIN.md, REPORT.md, the private page.

## Measured last (seeds from 6000, 17:19 UTC, before the longer opening)

- 300 fights: careful 66, hasty 60, cover 48, rusher 56, threat 64, runner 68 in a hundred come out well; 39 in a hundred without a man badly hurt; hits: ten shares, all within five points of RANGE.md (17:17).
- Slowest button 0.033 s (12:25, to be done again). One step of the game 0.5 to 0.7 ms. Page 5.7 MB.

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/cheap.mjs 40                       thirteen cheap tricks, how often each comes out well
node play/shares.mjs                         hit shares against RANGE.md
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

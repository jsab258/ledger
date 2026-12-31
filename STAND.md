# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The session broke off twice: 11:35 to 12:25 and 13:31 to 17:02 UTC. Those 4 h 22 min are not work and do not count. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (19:00 UTC, 8 h 57 min after the start, about 4 h 35 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- The first draft was seen by a fresh critic (twelve faults) and a first stranger (eight fights by hand, could say why). The second draft answers all twelve in the code; strangers have not tried it yet.
- What is new since then:
  - the gate is chained: one man breaks it open (two blows heard first), the other comes round by the quay door 2.4 seconds later, with his gun up;
  - they get their eye in on whoever stays on one spot, and shout it; they turn round when they hear steps behind them; they run after whoever breaks out; they keep out of reach of a sawn-off they have seen;
  - a man whose friend cannot see Frank gives in much sooner, and calls for that friend;
  - a hit in the side can make a man drop his gun; fewer wounds are deadly;
  - whoever has hit Frank stops for a breath. If Frank has no gun up he is told to give in before a second shot. Hurt and empty-handed in the street, he may be let go;
  - a running man brakes, goes into a walk or into a crouch with his feet under him (`play/bodycheck.mjs` looks for bodies that sink, hang or slide).
- All 552 sentences have a voice.

## Next

1. Round one: three strangers, eight fights each. Mend. Round two: three more, and a breaker.
2. Films with sound, JOIN.md, REPORT.md, the private page. (CREDITS.md is written.)

## Measured last

- 300 fights (18:59 UTC, seeds from 7000): careful 70, hasty 84, cover 50, rusher 40, threat 64, runner 44 in a hundred come out well; 44 in a hundred without a man badly hurt; 96 in a hundred last between 20 seconds and 3 minutes. Hasty is too high (limit 75): being mended.
- Fourteen cheap tricks (19:01 UTC, 24 fights each): sitting in the far corner 79, standing in the open and shooting 71, running out of the gate 58, waiting by the shed with the sawn-off 54, the quay door 46; all others under 30. The first is too good: being mended.
- Hit shares: ten, all within five points of RANGE.md (18:15 UTC, to be done again).
- Slowest button 0.033 s (12:25, to be done again). One step of the game 0.5 to 0.7 ms. Page 6.4 MB.

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/cheap.mjs 40                       fourteen cheap tricks, how often each comes out well
node play/shares.mjs                         hit shares against RANGE.md
node play/bodycheck.mjs 4                    does anybody sink, hang away from his feet, or slide?
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

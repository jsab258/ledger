# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The account's limit broke the work off four times: 11:35 to 12:25, 13:31 to 17:02, 19:26 to 22:01 and 00:06 to 06:57 UTC. Those 13 h 48 min do not count. Ten hours of work end at about 09:50 UTC on 1 January. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (1 January, 07:28 UTC, about 7 h 37 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- Seen by one critic and five strangers in two rounds (`play/STRANGERS.md`): five of five could say why their last fight went as it did and what they would try next. What they showed is mended; the list stands in that file. The owner ordered round two to end with the two who were already playing.
- All 611 sentences have a voice.

## Next

1. A fresh critic tries to break it: a trick that always wins, a way to get stuck.
2. Films with sound, REPORT.md, the private page.

## Measured last

- 300 fights (07:16 UTC, seeds from 70000): careful 42, hasty 36, cover 34, rusher 56, threat 52, runner 60 in a hundred come out well; 35 in a hundred without a man badly hurt; 99 in a hundred last between 20 seconds and 3 minutes. The same as from the second fight on, when they may come sooner (07:19 UTC, seeds from 71000): 64, 38, 40, 60, 58, 52; 38 in a hundred; 90 in a hundred (the rest are runners who were gone in less than 20 seconds).
- The strongest cheap tricks (07:20 UTC, 40 fights each): standing behind the car with the gun hidden 63, waiting ducked behind the low wall 60, behind the gate leaf and a shot in the first back 38, a word at it 33.
- Do they keep to what we say of them (07:24 UTC, 72 fights)? No shot at a man who is down or has given up; nobody with empty hands shot at before he was told to show them.
- Page 7.2 MB, 54 files, 112 draw calls, 164 thousand triangles; one step of the game 0.54 ms (07:25 UTC).
- Not counted again since the evening: hit shares (ten, all within five points of RANGE.md, 19:15 UTC), slowest button 0.033 s (19:17 UTC), senseless keys on the real page (22:21 UTC, 24 rounds, always a way on).

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/cheap.mjs 40                       twenty-eight cheap tricks, how often each comes out well
node play/shares.mjs                         hit shares against RANGE.md
node play/monkey.mjs 16                      senseless hands in all four scenes: does anything break or stick?
node play/keys.mjs 24                        senseless keys on the real page: is there always a way on?
node play/bodycheck.mjs 4                    does anybody sink, hang away from his feet, or slide?
node play/menace.mjs                         Len, by ways and nerves
node play/oneshot.mjs 3 walk out.gz          the one shot, played by a script
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The account's limit broke the work off four times: 11:35 to 12:25, 13:31 to 17:02, 19:26 to 22:01 and 00:06 to 06:57 UTC. Those 13 h 48 min do not count. Ten hours of work end at about 09:50 UTC on 1 January. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (1 January, 08:10 UTC, about 8 h 19 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- Seen by one critic and five strangers in two rounds (`play/STRANGERS.md`): five of five could say why their last fight went as it did and what they would try next. What they showed is mended; the list stands in that file. The owner ordered round two to end with the two who were already playing.
- All 611 sentences have a voice.
- Every number that decides what a man does stands in `guns/guns.json` now (`will`, `fright`, `held`, `plans`, `len` are new); moving them changed nothing, checked over 49 runs step by step.
- `REPORT.md` and `JOIN.md` are written; the critic's result is still missing in them.
- Films, each under 5 MB, with sound: `films/guns-fight.mp4` (played by hand), `films/guns-menace.mp4` (two visits: one gives up, one draws), `films/guns-shot.mp4` (one shot, then up to the constable). The range is being filmed.

## Next

1. A fresh critic is trying to break it since 07:28 UTC: a trick that always wins, a way to get stuck. Mend what is found; no new rule after 08:51 UTC.
2. Count everything once more, film of the range, the private page.

## Measured last

- 300 fights (07:27 UTC, seeds from 80000): careful 56, hasty 32, cover 38, rusher 38, threat 48, runner 56 in a hundred come out well; 38 in a hundred without a man badly hurt; 97 in a hundred last between 20 seconds and 3 minutes. The same as from the second fight on, when they may come sooner (07:19 UTC, seeds from 71000): 64, 38, 40, 60, 58, 52; 38 in a hundred; 90 in a hundred (the rest are runners who were gone in less than 20 seconds).
- The strongest cheap tricks (07:42 UTC, 24 fights each): waiting ducked behind the low wall 83 (with 40 fights before: 60), the far corner 71, running off 67, behind the car with the gun hidden 67, all others 63 and less.
- Hit shares (07:42 UTC, 2,000 shots a case): all ten within five points of RANGE.md.
- Slowest button (07:43 UTC): 0.033 s.
- The man at gunpoint (07:44 UTC, 40 visits each): the soft one runs, the middling one gives up or runs, the hard one reaches for his own as soon as one looks away.
- Senseless hands (08:04 UTC, 40 runs in all four scenes): nothing broke, nobody got stuck.
- Do they keep to what we say of them (07:24 UTC, 72 fights)? No shot at a man who is down or has given up; nobody with empty hands shot at before he was told to show them.
- Page 7.2 MB, 54 files, 112 draw calls, 164 thousand triangles; one step of the game 0.54 ms (07:25 UTC).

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
node play/films.mjs outdir [range,menace,fight,shot]     the four films, with sound (--fight run.gz --from 4 --to 34)
node play/buttons.mjs                        how fast each button answers
node play/pagetest.mjs                       the page in its real loop: keys, mouse, pad, sound
node play/echoproof.mjs outdir               the echo against the walls of the plan
GUNS_PLAY=dir node play/hand.mjs --as NAME start      play by hand, in words (menu 3, look left 60, aim, squeeze ...)
```

# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. The account's limit broke the work off three times: 11:35 to 12:25, 13:31 to 17:02 and 19:26 to 22:01 UTC. Those 6 h 57 min do not count. Ten hours of work end at about 03:00 UTC on 1 January. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (23:40 UTC, 13 h 37 min after the start, about 6 h 40 min of work)

- `index.html` is the guns page: four things to do, one key each (1 range, 2 a man at gunpoint, 3 the fight, 4 the one shot). Keyboard, mouse and pad. All its code is in `guns/`: `sim/` runs without a picture, `view/` draws, `sound/` makes the sounds, `guns.json` holds the numbers.
- The first draft was seen by a fresh critic (twelve faults) and a first stranger. The second and third drafts were played by three fresh strangers (round one, `play/STRANGERS.md`: all three could say why their last fight went as it did and what they would try next). What they showed is mended; the list stands in that file. The newest:
  - nobody shoots at a man who stands still with empty hands: one walks up and takes hold of him;
  - a gun behind a wall is not known; whoever ducks and hides his hands makes them careful;
  - whoever is still in the street stays behind the gate post until his friend is firing (before that, waiting behind the low wall won 95 times in 100);
  - a man on his own calls to Frank, not to a friend who is gone;
  - dust flies larger further off, so that one sees where a shot went; the gun is drawn back from a near wall.
- All 606 sentences have a voice.

## Next

1. Round two is running since 23:38 UTC: two more strangers, then a third, and a critic told to break it.
2. Films with sound, REPORT.md, the private page.

## Measured last

- 300 fights (23:35 UTC, seeds from 30000): careful 60, hasty 44, cover 38, rusher 48, threat 42, runner 44 in a hundred come out well; 36 in a hundred without a man badly hurt; 99 in a hundred last between 20 seconds and 3 minutes.
- Twenty-six cheap tricks (23:24 to 23:33 UTC, 20 to 30 fights each): the best are waiting ducked behind the low wall 73, sitting in the far corner 70, the gun on the quay door from the open yard 65, standing behind the car with the gun hidden 63; all others 60 or less. None is endless (longest 107 s).
- Senseless hands (23:36 UTC, 24 runs): nothing broke, nobody got stuck.
- Page 7.1 MB, 54 files, 112 draw calls, 164 thousand triangles; one step of the game 0.56 ms (23:31 UTC).
- Not counted again since the evening: hit shares (ten, all within five points of RANGE.md, 19:15 UTC), slowest button 0.033 s (19:17 UTC), senseless keys on the real page (22:21 UTC, 24 rounds, always a way on).

## Commands

```
python3 -m http.server 8000                  then open http://localhost:8000/   (?plain for boxes)
node play/fights.mjs 50 --from 2000          300 fights by six kinds of player, with a table (3 min)
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/retell.mjs run.gz [--from DIR]     tell a saved run as a list, with the page's words (--from: with the code it was played on)
node play/film.mjs run.gz out.mp4 0 20 --q calls      film it, with sentences (--view own|over|m0|m1, --sheet 20)
node play/cheap.mjs 40                       twenty-six cheap tricks, how often each comes out well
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

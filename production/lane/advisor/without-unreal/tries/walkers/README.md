# Try: sixty people who walk by themselves, without Unreal

Doubtful claim: "Good walking for twenty near and sixty in view needs Unreal's motion matching."

Motion matching means: a few minutes of a recorded person are cut into moments; ten times a second the program looks for the moment that fits best to where he wants to go and how he moves now, and changes over softly. Unreal has it built in (PoseSearch). Here it is written in plain JavaScript, about 60,000 characters in nine files, no library.

## What was found here (27 December 2026)

Recording: five minutes of one man walking, from JLPM (MIT, José Luis Ponton, commit 35fc8ee). The store made of it: 5.8 MB, 18,120 moments and their mirror images, made in 1.5 seconds. The routes run on the pavements of our own quarter (`map.json`).

**Do the feet stay?** 40 minutes of walking on our pavements, 40 people:

| | foot slides while it stands, middle | 95 of 100 under | over 3 cm |
|---|---|---|---|
| the recording itself | 1.22 cm | 3.17 cm | 5.5 % |
| matched, feet not held | 3.25 cm | 10.90 cm | 63.6 % |
| **matched, feet held** | **0.53 cm** | **0.88 cm** | **1.4 %** |

- Movement as smooth as the recording: greatest change of speed in any joint, 99 of 100 under 51 m/s2, the recording 55.
- He keeps to his line within 1.6 cm (middle) and 3.7 cm (95 of 100), at 0.97 of the wished speed.

**Does he answer the stick?** Walk at 1.4 m a second, 60 tries each, middle value: from standing 0.73 s, stopping 0.90 s, a right angle 0.55 s, turning back 1.32 s. That is a real person's time; for the player's own man it is too slow in a fight, where he needs shorter recordings or a pushed start.

**What does it cost?** One thread, 2.1 GHz server processor:

| | middle | 99 of 100 pictures under |
|---|---|---|
| 20 near with held feet + 40 farther | **0.63 ms** | 1.14 ms |
| 20 near + 99 farther (the whole town) | 1.32 ms | 2.34 ms |
| 60, without the trick of boxes (every moment looked at) | 13.85 ms | 26.43 ms |

A search looks at 133 of 36,240 moments. An Unreal developer names 0.50 ms for ONE person in the engine (notes B); here sixty cost about that.

**Do they step round each other?** Added at 19:58 UTC (`dodge.mjs`, the rule of `../step-round`): the line a man walks to is shifted sideways early, no body is pushed. One pavement, 2 m wide, 60 m long, both ways, four minutes; "touch" means the middles of two bodies nearer than 45 cm:

| | of 100 meetings closer than 1 m, how many touch | stuck over 3 s | foot slides, middle | the rule costs |
|---|---|---|---|---|
| 20 people, as before | 48 | 0 | 0.52 cm | none |
| **20 people, stepping aside** | **2** | 0 | 0.51 cm | 0.005 ms |
| 40 people, stepping aside | 4 | 0 | 0.52 cm | 0.02 ms |
| 60 people, stepping aside | 5 | 0 | 0.53 cm | 0.05 ms |

So it is much better and **not passed**: some still walk through each other. A second rule, which tries thirteen places across the pavement, was worse (6 to 12 of 100) and is not kept. To compare, add `?through` to the address of the page. Measure again: `node measure.mjs work/store.bin ../../../../blueprint/data/map.json meet`.

## How to see it

`WALK.bat` (Windows, one command, nothing is installed): fetches the recording, makes the store, opens Chrome. One wooden man is steered by pad or WASD, 59 others walk the pavements. Pass, for his eye: no sliding foot, no jerk at a change of direction, and he says of the steered man "he goes where I want". Measure again: `node measure.mjs work/store.bin ../../../../blueprint/data/map.json`.

## Not shown

- Kerbs, stairs, slopes; people who turn a shoulder, walk in pairs or stand and talk; running (the recording holds few runs); carrying, sitting, talking with the hands.
- Our own people: these are wooden figures. Laying the movement onto other bodies is the next step.
- **Sixty people with ONE man's walk are recognised at once.** 100STYLE (CC BY 4.0) has a hundred manners; each needs about 5 MB and the same code.
- Two people who touch. No recording outside Unreal or inside it gives that ready-made (notes B, "touch").

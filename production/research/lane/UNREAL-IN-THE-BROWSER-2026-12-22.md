# What from Unreal the browser prototype can use, and the ways forward (22 Dec 2026, 12:45)

His words of 12:18: "metahumans in the browser prototype? That huge. Worth buulding the full prototype w metahumans. What else from unreal can we use? Animations? Kimodo/motionbeicks? Full UE? Textures? After this is done I want you to reassess the possibilities, the capabilities we have and suggest alternstives on how we can proceed."

## What is proven on his PC (C:\Users\Jafar\driving, read 22 Dec 11:41 and 12:18)
- MetaHumans in three.js 0.187.0: Frank (MH_TomL1) and six of his cast, about 30,000 triangles and 5 to 9 MB each (Frank 19 MB), 83 joints shared by all; sixteen walkers on the street at 60 frames a second at 1920 x 1080 on the RX 6700 (98.0 to 98.7% of frames in time even in crashes). Faces have a jaw, eyes and a blink, no speech shapes yet.
- 33 MetaHumans have folders in ue\out; the export scripts and logs are there.
- Movement: Mixamo clips from his library fitted to the MetaHuman skeleton, plus some made by script. Stiff movement was in player 7's worst list; player 9 called the box work stiff and slow.
- Weight: the game's own files are about 570 MB as they lie (town 390, people 67, movement 52, cars 24, Frank 19, sound 15; some may be spare). An artifact page holds 256 MB, 32 MB a file, so it needs squeezing first. NOTES.md does not mention a page.

## What can come over
| What | Browser? | Source |
|---|---|---|
| MetaHuman faces, bodies, hair, and animation made with them | yes, any engine | metahuman.com/license; metahuman.com/ai-info ("MetaHuman characters and animation are not limited to Unreal Engine") |
| Megascans, 23,000+ scans, all free again by 12 Nov 2026 | yes; the Fab Standard License may be used in any engine or tool (Epic, March 2025) | cgchannel.com 2026/11; forums.unrealengine.com/t/2419561 |
| Kimodo (text and key poses to movement, offline) | yes, as files; ran on his RX 6700 on 30 Nov (14 s a clip); v1.2 of 15 Oct; one body only; never yet fitted to our skeleton | github.com/nv-tlabs/kimodo; commit 6280faea4 |
| MotionBricks (movement made live) | possible, early: two three.js ports, one a robot, one a human who walks, runs and stops; the model is 730 to 760 MB, no foot fixing, its own page names sliding | github.com/repalash/three-motionbricks; github.com/takahirox/three-motionbricks |
| Epic's own movement packs (Game Animation Sample) and Epic's garments | no, Unreal only | ledger-v2/research/license-allowlist.md lines 3 and 8 |
| Unreal's light, cloth and speech, worked out in Unreal and saved | yes, as baked results; needs a route each | this note's reading, not tried |
| Unreal itself in a browser | since 5.9 (10 Dec 2026), experimental: mobile renderer, no Nanite or virtual shadow maps, engine built from source, a 4 GB memory cap, a known crash past 2 GB | forums.unrealengine.com/t/2880274; neoteo.com; indietooling.com |
| Unreal 5.9 on the PC | full: Claude Code works in the editor and sees the viewport (Unreal MCP, experimental); Kimodo in Sequencer | unrealengine.com/news/unreal-engine-5-9-is-now-available |

The plugin's hair outside Unreal was open on 21 Dec (night-landing README). Nothing read today names hair either way beyond "MetaHumans can be used with any engine".

## The ways forward
A. The driving build becomes the game's body; LEDGER's systems (src/game, 123 files, plus money, police, talk, saving) move into it. Both use three.js 0.187.0; src/game does not import three.js. Replaced: our walking, driving, street and stock people. Risk: the join. Order: he plays, look run, movement run on the MetaHuman Frank with Kimodo clips, then the join run; the hourly build meanwhile only on what carries over.
B. Our game stays and takes pieces over one step at a time: people, car, street. Less risk a step, slower, mixed looks for weeks.
C. Unreal now. Everything of Epic's usable; the systems rewritten, slower rounds, no artifact page. His word of 09:03 today: not while the prototype is being made.
Recommended: A.

Cost: the allowance reading rose from 16% (22:13) to 38% (12:14) with the driving run and the hourly build running together; the build alone took about a point an hour the day before, so the driving run took roughly 8 to 10% of the week (an estimate).

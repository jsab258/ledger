# Do sixty people on a two-metre pavement get past each other?

27 December 2026, 19:47 to 19:52 UTC. Row 26 of GAPS.md. A sum without pictures: every person is a circle of 50 cm, the pavement is 60 m long and 2 m wide with a wall on both sides, half of the people walk each way, ten minutes at 60 pictures a second. It needs no graphics card, so it was run here (cloud processor, 2.1 GHz).

Pass, set before the run in GAPS.md: no two bodies overlap by 5 cm, nobody stuck for 3 seconds.

| Rule | People | a picture costs, ms | deepest overlap | stood still over 3 s | longest stand | speed kept | Pass |
|---|---|---|---|---|---|---|---|
| Detour crowd as it comes (`round.mjs`, recast-navigation 0.44.0, MIT) | 60 | 0.40 | 6 cm | 9 times | 4.4 s | 0.55 of 1.50 m/s | no |
| the same, everybody told to keep left | 60 | 0.40 | 4 cm | 11 times | 6.7 s | 0.57 of 1.50 | no |
| the same, keep left | 20 | 0.08 | 1 cm | 8 times | 11.8 s | 0.90 of 1.56 | no |
| our own rule, looking ahead only (`own.mjs 60 2 10 free`) | 60 | 0.01 | **29 cm** | 0 | 1.1 s | 1.37 of 1.49 | no |
| **our own rule, and two who touch are moved apart as Detour does** (`own.mjs`) | 60 | **0.02** | 0 cm | 0 | 1.8 s | **1.38 of 1.49** | **yes** |
| the same, nobody may turn or brake harder than 2 m/s² (`own.mjs 60 2 10 whole 2`) | 60 | 0.02 | 0 cm | 0 | 2.3 s | 1.35 of 1.49 | **yes** |
| the same | 20 | 0.003 | 0 cm | 0 | 0.3 s | 1.45 of 1.54 | **yes** |

**What it says.** The ready library is the wrong tool for a narrow pavement, at least with the settings we gave it (three tries, no long tuning): people brake for each other and lose more than a third of their speed. A rule of about thirty lines does it: everybody reckons when they would touch somebody and turns aside early. The formula is published (Karamouzas, Skinner and Guy, "Universal power law governing pedestrian interactions", 2014; the paper itself was not opened today, the formula is from memory and was tested only by this sum).

**Under real steps** (`../walkers`): much better than before, not passed; 2 to 5 of 100 close meetings still touch, because a walking man cannot shift his line as quickly as a circle.

**What it does not say.** Circles are not bodies: nobody turns a shoulder, no feet are laid on it, nobody walks in pairs, stands talking or steps off the kerb. Sixty on one such strip is denser than our streets will be. Whether it looks like people, only eyes can say.

    node round.mjs 60 2 10
    node own.mjs 60 2 10 whole 2

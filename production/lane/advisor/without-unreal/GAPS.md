# Gaps between our browser build and what Unreal 5.9 would give THIS game

27 December 2026. One row a gap. Judged by what a player of this game would notice.

**Marks.** `[12]` a source opened by us, listed at the end. `[12 S]` only a search summary, never proof by itself. `W` the maker's own number. `[M1]` measured by us on the owner's PC. `[T1]` tried here today, files in `tries`, a machine without a graphics card. `E` our estimate; how it was reached stands in the notes (`notes/A` to `F`). "ms" are thousandths of a second; one picture at 60 a second has 16.7. "His card" is the RX 6700. The PlayStation 5 is said to have the same number of units as his card [79 S]; its times are a hint at what such a card can do, no proof.

**Read this first**
- **Nothing found forces Unreal.** Fifty-eight gaps are listed. For about thirty of them Unreal has something ready on the first day (rows 1, 2, 5, 6, 8, 9, 11, 12, 13, 16, 20, 23, 26, 31, 32, 34, 35, 37, 41, 43, 45, 47 to 54, 57, 58). On paper that saves about a quarter of the work (WAYS.md), not the game.
- **Three are closed by nobody for us today and decide the game: people who touch (25), hair at a bearable price (29), sixty people at 60 pictures a second (21, 22).** Unreal hands us none of the three ready. For the processor it has a real head start, its own thread for drawing (45). By equal sums a wet night with sixty people stands at about 15 ms on the card in both (part 6), and nobody has shown it.
- **Two can only be closed outside a browser: AMD's enlarger (9) and traced rays (10).** The first one matters: a wet night with twenty people does not fit without it (sum in part 6).

## 1. Light and picture

| # | Gap | What he sees today | What Unreal gives | Best outside Unreal today | How we close it, and what the best would cost | Smallest test on his PC | How sure |
|---|---|---|---|---|---|---|---|
| 1 | Light of a whole town through 24 hours | One street right at every hour: 66 to 103 pictures a second, 84 while the hour turns, judges 5 to 6.5 of 10 [M1]. The other streets have no such light | Lumen: any hour, nothing to prepare. 2.6 of 13.3 ms in our own test at 1892 x 792 [M6]; Epic's budget at 1080p on consoles 8 ms for 30 a second, 4 for 60 [1]. Fortnite, Lumen High, enlarged: 95 a second at 1440p on an RX 6700 XT [2] | Light worked out beforehand, as shipped cities do at 60: Assassin's Creed Shadows' 60-picture mode [3]; Ghost of Tsushima relights 56,064 points in 0.12 ms on a PlayStation 4 [4]. Nearest live light for a browser: Shade, code opened, own terms, free under 50,000 dollars [5] | **Write it, in our renderer. Tried today: the whole quarter in ONE table, 93 MB on the card, worked out in about two minutes on four cloud processors, 2.6 to 3.8 steps of 255 away from a fully traced picture on average [T1]** (5 of 100 places more than a fifth off, faint blotches on pale walls; plain shapes without windows and rooms). The best possible is live traced light: 2.05 ms on a PlayStation 5 at 1440p in Doom: The Dark Ages [6], only with row 10 | `tries/light-town/LIGHT.bat`, 1 hour, no hands. Pass: the table costs at most 1.0 ms at 3440 x 1440. Then two streets and four rooms in the game, 10 hours | High on the method (six shipped games), middle on the milliseconds |
| 2 | Lamps, rooms and doors that change the light | Night street 6.5 of 10 [M1]; a lamp that is switched does not light the next room; no furnished room with a door has been tried | Any lamp live. MegaLights needs ray hardware: 5.5 ms at 1080p on a PlayStation 5 with 941 lamps [7] | Call of Duty: Modern Warfare 2019: 132 groups of lamps and doors all renewed in 1.47 ms on a PlayStation 4 at 60, nothing when nothing changes [8]. Slides, no code | Write it: one number for each of our 91 lamps, a small box for each of 64 rooms, about 0.25 ms when something changes E; against light through walls Tsushima's indoor mark [4]. The lamps are already in the table of [T1], all at once | The four rooms of row 1: lamps switched, doors opened. Pass: no wall glows from behind, under 0.3 ms, people take the new light at once | High that it works, middle on leaks |
| 3 | Shadows, near and far, sun and lamps | The slowest dusk picture took 55 ms in the quarter without people [M2] | In our test plain maps took 0.9 ms by day and 3.7 at night; virtual shadow maps made the card 0.2 ms quicker by day for 0.5 GB more memory, night not measured [M6]. Any movement of the sun clears all its stored pages [9] | Sundial, MIT, code opened: whole picture 2.56 ms against 2.96 with three plain maps, RTX 5060, 1600 x 900 W; the new three.js renderer only [10] | Write it: one still map of the quarter (134 MB), a sharp one near him, still maps for 91 lamps (52 MB): 0.5 to 0.9 ms by day, 0.8 to 1.5 at night E. The best, sharp to the leaf at any distance, needs Unreal or the new renderer; a brick town does not show it | Quay Street from dusk to night, 12 lamps, 8 people, a car; 6 hours. Pass: under 1.0 ms by day, 1.5 at night, no light through a body | High |
| 4 | Mirrors and wet ground | Puddles pass at noon and night, fail at dawn and low sun [M1] | Lumen mirrors; Epic: ray hardware "is the only way to achieve high quality mirror reflections" [1]. On his card the ray scene alone cost 3.6 ms more at 1280 x 720 [M6] | Trollvei 84, MIT, code opened: a second camera mirrored at the road, about 0.7 ms at 1080p on an Apple M4 Pro W [11]. Hitman 3 draws the room twice, no rays, 60 a second [80 S] | Write it: one mirrored picture for the flat street, 2 to 3 ms, only when wet E; stored pictures for window panes; a room mirror by drawing the room again. **Not at all: every passer-by in every pane at once** | One wet street at night, 8 people, 6 lamps, one room with a mirror; 5 hours. Pass: under 3.0 ms, 1.5 in the room; feet touch their reflections | High on the look, middle on the cost |
| 5 | Haze and car light in mist | Haze passes; a milky patch on the bonnet at noon [M1] | Volumetric fog: 1 ms on a PlayStation 4 at High, 3 on a GTX 970 at Epic [12]. Red Dead 2, own engine: 0.87 ms on a PlayStation 4 [13] | Shade's fog, code opened [5]; for our renderer three-good-godrays 0.12.2, may be sold [14] | Write it: 0.92 million cells in one flat picture, 0.3 to 0.6 ms E | Evening mist, 12 lamps, a car coming; 8 hours. Pass: under 0.8 ms, no grain or steps in the beam | High for haze, middle for car light |
| 6 | Smoke, steam, fire | Not built | Niagara and smoke volumes; no cost found. The mark: 007 First Light, own engine, true smoke 0.64 to 1.97 ms at 1080p on an RX 6700 XT [15] | three.js's newest code has smoke as a true volume, MIT, opened, new renderer only, no speed given [16] | Write it: flat pictures lit from six sides, nearly free until they fill the screen E. True volumes only in a program of our own or the new renderer, 1.8 to 5.5 ms on his card E | Chimney, kettle, burning bin; 4 hours. Pass: under 0.5 ms with a quarter of the picture in smoke, right at noon and under a lamp | Middle close by |
| 7 | Rain, wet and dry | Rain, wet stone and puddles are there [M1]; rain falls through awnings, streets dry at once | The same work in Unreal's materials. Tsushima stops rain under roofs with one height picture [4] | The same trick in three.js's own rain example, MIT, opened [16] | Write it: a height picture (8 MB, drawn once), one number a street for water. No cost E | Rain starts and stops at an awning; 4 hours. Pass: dry beneath, ten minutes to dry, kerb last | High |
| 8 | Clean edges: wires, railings, wet setts | Roofs and far houses fail with the judges [M1]; in our small test street wires break into dashes [T2] | TSR ready on the first day; with all finishing 3.3 ms of our frame [M6] | postprocessing 6.39.6, Zlib, opened: smooths edges, not over time [17]. FSR in row 9 | Write it: nothing thinner than one dot, it fades instead (free); four samples an edge, 1 to 2 ms E; smoothing over time 0.5 to 0.8 ms E. The best: AMD's enlarger at full size, row 9 | Railings, wires, setts by day and night; 6 hours. Pass: 12 of 16 fresh judges find no crawling in 20 seconds of film | Middle. **The weakest point of staying in a browser** |
| 9 | Enlarging the picture (FSR 4) | Eight people only at 1920 x 1080, enlarged simply [M3] | TSR, or AMD's plugin. AMD's table: FSR 4.1.2, RX 6700 XT, 1440p, performance: 2.460 ms [18] | AMD's own files, signed, DirectX 12 or Vulkan [18]. **A small street of ours (boxes, ordinary materials, not yet the game's own ground, skin and hair) draws without a browser, dot for dot the same, and AMD's program enlarged those pictures here with the older version 3.1.6; 4.1.2 asks for an AMD card [T2]** | **Only in a program of our own.** About 3.9 ms at 3440 x 1440 E, for a picture that costs a quarter to draw. Only AMD cards get FSR 4, others 3.1.6 [18] | `tries/own-program/FSR-TEST.bat`, 10 minutes. Pass: 4.1.2 is offered and takes at most 4.5 ms; above 6 it is no use | High that it is offered: AMD's pages now name the RX 6000 [99]. Middle on the time (AMD measured the bigger sister card, "with RCAS sharpening disabled and peak GPU clocks" [18]). The look on railings and rain: not seen by us |
| 10 | Traced rays | None | Hardware Lumen. AMD's cleaner for traced pictures needs an RX 9000 [18] | Doom's way, slides only [6]; AMD's Capsaicin, MIT, 1.9 to 3.1 ms at 1080p on an RX 6900 XT [19] | **Not at all in Chrome** (the code has no ray queries [20]); later in a program of our own. He would miss bounced light from cars and people | None before the way is chosen | High |
| 11 | Camera finish: dark room and bright street, glare, grain, HDR | Film curve fitted to photographs [M1]; no slow eye | One chain, ready. HDR "will not currently work" in a borderless window [21] | Backyard switched Unreal's own effects off and wrote a finish of its own [22] (no licence: read, not copied). Tsushima brightens by region: 0.25 ms on a PlayStation 4 [4] | Write it, two days, under 1 ms E. HDR only with the new renderer or our own program | The door between a dark room and noon; 3 hours. Pass: both readable, 12 of 16 judges prefer it, under 1.0 ms | High |
| 12 | Sky and clouds | Night sky passes; clouds travel since 26 December [M1] | Cloud volumes [23], no cost given | three-clouds 0.7.6, marked MIT: 60 a second at 4K on an RTX 4090 W [14] | Nothing to do now; ours holds | None | High |
| 13 | The harbour's water | Never judged; our water order still waits [M8] | A water system with waves [24], no cost given | three.js's ocean example for our renderer, MIT [16] | Write it: two moving wave pictures, the mirrored picture of row 4, an oil film, a wet line on the wall: 0.5 to 1 ms E | Quay edge at three hours of the day with one boat; 6 hours. Pass: under 1.0 ms, 12 of 16 judges find it real | Middle: nobody has looked yet |

## 2. The place

| # | Gap | What he sees today | What Unreal gives | Best outside Unreal today | How we close it, and what the best would cost | Smallest test on his PC | How sure |
|---|---|---|---|---|---|---|---|
| 14 | Fine shapes near and far | 868,000 wall triangles, 110 to 126 pictures a second without people [M2] | Nanite. On our own street alone 0.7 ms dearer, together with virtual shadows 0.4 ms cheaper, and 1.1 to 1.5 GB more memory [M6] | three.js r188's version, MIT, opened: new renderer only, refuses people and stored light pictures [16]. webgpu-virtual-mesh, Apache-2.0, opened: 1.27 ms on a Radeon 8060S at 1440 x 840 W [25] | **Not needed for a brick town.** Two or three plain levels for ships, cranes, roofs | The quarter's own numbers are the test | High |
| 15 | Surfaces close to | Near brick, kerb, pavement pass; road close to, roofs, doors, curtains fail [M1] | Scans at hand. In Backyard 82 per cent of the code makes things and their wear, and that code is Python and Blender; one painted ground map of 8192 x 4096 for 44 x 22 m [22] | Depth inside a flat wall: poppom, MIT by its package, opened, 0.6 to 0.8 ms for 2880 x 1864 on an Apple chip W [26]; a 93-line version offered to three.js, MIT, opened [16] | Write it: depth in brick, setts, kerb, tar within 12 m; wear where water runs and hands reach; one painted ground map a street. 0.5 to 1.0 ms, 60 MB E. The best, every brick a shape, is Nanite's price and a model of every wall | One wall and ground, four buttons; one day. Pass: under 1.0 ms, judges pick the new one in 9 of 10 pairs | High. **The work with the most to gain, equal in both ways** |
| 16 | Loading while he drives | Nothing: one quarter, loaded whole [M2] | World Partition; its own manual warns small places off it [27]. One user still had 1,230 ms of standstill, in a dense wood at 5120 x 1440 on an RTX 5080 [28] | Pieces fetched by need: webgpu-virtual-mesh, opened [25]. The mark: Spider-Man, over 20 m a second on a PlayStation 4 [81 S] | Write it, 1 to 2 weeks: walls and coarse light of all seven quarters stay in memory; rooms, signs and near people come at a quarter of a megabyte a picture; 4.5 GB in all E | The quarter seven times over, laps at 45 and 70 miles an hour; one day. Pass: one picture in a thousand over 25 ms, none over 33, under 5.5 GB | High for walls, middle for rooms |
| 17 | Memory over hours | Never measured | Our packaged build peaked at 6.6 GB of 10 [M10]; one user reports that its crowds keep the movement data of people who left (5.8, no answer yet) [29] | One Chrome page held about 8.3 GB on a 12 GB card [30]; JavaScript itself 4 GB, raw data outside that limit [20] | Rules: fixed stores refilled, never made anew; ceiling 5.5 GB; everything can be loaded again. 3 to 5 days | One night: four hours of driving by program. Pass: under 50 MB more an hour, under 6 GB, no slower at the end | High on the limits, middle for his card |
| 18 | The first start, and standstills | **268 seconds after any change of shaders**, 19 otherwise [M1]; by day one picture in 300 to 700 over 25 ms, at dusk one in 30 to 60 [M2] | "Less than a minute on medium spec CPUs" [31]; Gears of War: E-Day takes five to ten minutes on a Ryzen 9800X3D, but only seconds for Radeon owners who may load finished shaders [32]. The mark: Forza Horizon 6 in 4 seconds, shaders shipped ready [33]; Unreal can do it since 5.8.4 (`notes/C`, C5); buyers on Steam get it only by way of the Xbox app [32]. Our packaged build of 14 December: worst picture 23.5 ms, so no standstill [M10] | The same shaders through Vulkan instead of Microsoft's old compiler: 1,369 to 40 s on an RTX 3090 W [34], 154 to 20 s on an RTX 5070 Ti W [35]. Chrome keeps only 6 MB of finished shaders and drops them with each update, every two weeks [20] | Two start switches now; a browser core of our own with a fixed version for the sale; fewer shaders. The best, shaders shipped ready, only with an ANGLE or a renderer we build ourselves (`notes/F`, part 3) | Four starts with an empty store; 2 hours. Pass: first start under 40 s, second under 10, street at most 5 per cent slower | High on the cause, middle on AMD with Vulkan |
| 19 | Tools to build places | From a fault he names to its cure 23 to 85 minutes, 53 in the middle [M7] | An AI can drive the editor since 5.8, better in 5.9, "Experimental … use caution when shipping" [36]. One finished package took us 39.7 minutes [M7] | Rules, Blender without a window, three.js. The same AI tried one small game in Roblox, Unity and plain web code: the last "had the best AI performance by far", but "I had to essentially build a game engine" first; Unreal was not among them [37] | Write it: one command that builds a place, looks at it from twelve views, times it, lays the photograph beside it; 2 to 4 days | Ten changes to a shop front; half a day. Pass: middle value under 5 minutes | High that it does not decide; middle that ours is faster than 5.9 |
| 20 | Ready-made parts | Made by our scripts | Fab, now searchable by an AI [36] | "You can use Fab Standard licensed assets in any engine", an Epic employee [38]; Poly Haven and ambientCG, free of any condition. Nobody sorts by Britain 1990 | Take scans, never those marked NoAI | None | High |

## 3. People

| # | Gap | What he sees today | What Unreal gives | Best outside Unreal today | How we close it, and what the best would cost | Smallest test on his PC | How sure |
|---|---|---|---|---|---|---|---|
| 21 | Twenty near, sixty in view: the card | Eight near him at 58 to 60, drawn at 1920 x 1080 and enlarged, about 0.6 ms each [M3] | A MetaHuman 0.31 to 0.36 ms at 3.5 m on his card [M6]; Epic for its crowds: "you might allow 10 full-quality actors at close range but hundreds of instanced characters at a distance" [39]. The mark: Kingdom Come 2, 70 best people to 150 m at 60 [82 S] | Levels of detail with fixed places. InstancedMesh2, MIT, opened, for our renderer [40]; EnglandRPG, MIT, opened: full bodies only within 13 m, 768 MB [41] | Write it, 2 to 3 weeks: 4 in full, 16 middling, 40 simple: 5.6 ms at 1920 x 1080 enlarged, up to 13 at full size E. The best, all sixty in full: 36 ms, no 60 anywhere | Tomorrow's stress test at BOTH sizes, then an evening with the three levels. Pass: people at most 6 ms on the card | Middle |
| 22 | The same: the processor | Never timed apart. For comparison three.js needs 9.9 ms for 100 plain people and 44.8 for 500 on an Apple M5 Max [42] | Fortnite moves all 100 players this way on every machine [43]; a fixed allowance for movement, 1 to 2.5 ms [44] | null3d, MIT or Apache-2.0, opened: the same 500 in 1.3 ms, in a browser [42]. EnglandRPG: 110 people 3.8 to 5.6 ms on a Ryzen 9800X3D W [41] | Write it: one or two parts a person instead of six to ten, ready-made walks for the far forty. **Tried today with plain figures: 8.6 ms becomes 2.0 on a slow cloud processor [T4]**; and the whole drawing on a second thread, which works in Chrome too (`notes/F`, part 2) | `tries/crowd/CROWD.bat`, two minutes, plain figures; then the same evening as row 21 with real people. Pass: at most 3 ms | Middle. **The danger nobody had on the list** |
| 23 | Walking, starting, turning | The owner: "still weak in general" [M3] | Motion matching, ready since 5.4 [43]: 0.50 ms a person by one developer, for the whole of a person's movement [45]. Its clips are quoted "Allows usage with AI: No"; asked on 24 December, Epic has not answered [46] | The method in the open: hackbuild/motion-match, MIT, opened [47]; a clean five-minute recording, MIT [48] | **Written today in plain JavaScript, for walking on flat ground (row 49 for the rest): feet slide 0.53 cm (the recording itself 1.22), sixty people cost 0.63 ms [T3]** (choosing the steps only, so not comparable with Unreal's 0.50). To lay it on our people: 60 to 90 hours E | `tries/walkers/WALK.bat`, five minutes of his eyes. Pass: no sliding foot, "he goes where I want" | High on the method, middle on the look with our bodies |
| 24 | A hundred and nineteen ways to walk and stand | Everybody shares a few clips | One set; other manners are extra work there too | 100STYLE: one man in 100 manners, 18.8 hours, may be sold with a credit [49]. Mostly slow: 0.8 m a second, ours 1.6 | Take it, clean it: a day a manner less practice E | Ten manners on one pavement; 8 hours. Pass: 12 of 16 judges find no twins in 30 seconds | Middle |
| 25 | People who touch each other and things | Nothing solved | By file names shove, tackle and takedown, which fights need, and a bench [50]; the City Sample has a key for getting into a car [91], whether a movement goes with it is not said; no handing over, no holding; the tool that lines up two people is Experimental [51]. The mark: Red Dead 2, 300,000 movements recorded [83 S] | CMU: 53 takes of two people, 4.3 minutes, may be sold [52]; handcraft, MIT, 64 hand movements [53] | **Write it, touch by touch, the same work in both ways:** 25 hours for the frame, 4 to 8 a touch E. Nobody has it ready | One thing handed over; 12 hours. Pass: hand to thing under 1 cm, 12 of 16 judges find no fault at first look | Low on the hours. **The largest open gap** |
| 26 | People who step round each other | Not shown: the walkers of [T3] pass through each other | Two ready methods, one named Detour Crowd [54] | The same Detour library for JavaScript: recast-navigation 0.44.0, MIT [55] | Take it, or a rule of our own; under 0.3 ms E | Sixty on a 2 m pavement for ten minutes; 4 hours. Pass: no bodies overlap by 5 cm, nobody stuck for 3 seconds | High |
| 27 | Cloth on a moving person | Recorded folds, better than our earlier jacket every time; moving, still seen as made by computer every time [M5]. Live cloth: 25 ms where 3 are allowed | Chaos Cloth, "production ready" since 5.8 [51]. No shipped game with a figure found | NeDO-Web-Sim, Apache-2.0, opened: 2,100 to 2,900 points, 2 to 3 ms a step on an Apple M5, 3 to 5 steps a picture W [56] | Write it: recorded folds chosen by pose, 30 hours E. Live cloth for one person at most: 6 to 12 ms on his card E, too dear today | NeDO's own example; 3 hours. Pass: 2,000 points under 3 ms, else dropped | High for folds, low for live cloth |
| 28 | Skin, eyes, hands | Our own man, before our own MetaHuman with all 32 judges, in stills [M4]; close to a man in the street game 3.5 of 10 [M1] | MetaHuman: 24,000 points a head, 669 face shapes [57] | Our own man is the best we know in a browser. Meta's MHR, Apache-2.0: a body with 72 expressions [58] | Write on: the speaking head, hands, body. 26 MB a person [M4] | Ten seconds of film near him in three lights; 8 hours. Pass: 12 of 16 judges put him level with our MetaHuman or before | High in stills, middle in motion |
| 29 | Hair | 94,000 hairs, 10 ms when very near [M4] | 50,000 hairs a head [57]; one close head 9 to 13 ms on an RTX 5080 [59]. The mark, own engine: Indiana Jones, all human hair as single hairs, 1.95 ms on a PlayStation 5 at 1800p, 60 a second [60] | tuft-three, MIT, opened: 43,627 moving hairs, 120 a second at 1280 x 800 on an RTX 3080 Ti W; new renderer only [61] | Now: fewer, thicker hairs with distance, flat cards beyond, 40 hours, 5 to 6 ms very near E. **The best, about 2 ms for the dozen nearest, needs the new renderer or a program of our own**, 80 to 120 hours E | Eight people in four levels; 8 hours. Pass: nearest under 4 ms, all eight under 6 | High that his kind of card can, low that a browser will |
| 30 | Faces that speak and listen | Mouths by loudness [M7]; the live voice is silent in the browser (row 46) | Face from live sound works in the editor; in a finished game it needs own C++ [62] | callable-lipsync, Apache-2.0, opened, model included: 8 ms of one processor core for each 40 ms of speech W [63] | Take it, 20 to 30 hours, no card time | Ten lines said live; 8 hours. Pass: lips within 40 ms, closed on 90 per cent of p, b, m | High on terms, middle on the look |
| 31 | Falling, being hit, getting up | Getting up: "impressive", the owner [M3]; the fall itself is stiff | 18 clips for getting up and joints that hold a pose [50], under the same open AI question | Jolt for browsers 1.1.2, MIT, opened, with a sample of a body that holds its pose and can be pushed [64] | Take it, with clips from CMU | A shove from four sides; 10 hours. Pass: no joint past its limit, under 0.3 ms, walking within 1.5 s | High on the code, middle on the look |
| 32 | Staged scenes: camera, cuts, looks | Not built | Sequencer, a cutting table for scenes [65] | Nothing opened; not needed for an AI that writes a scene as a timed list | Write it: who, line, look, camera, in one list; 2 to 4 days E | A 40-second talk with two cuts; 6 hours. Pass: lips and looks within 40 ms, no jump of light | Middle |

## 4. The program round it

| # | Gap | What he sees today | What Unreal gives | Best outside Unreal today | How we close it, and what the best would cost | Smallest test on his PC | How sure |
|---|---|---|---|---|---|---|---|
| 33 | Loose things, breaking, dents | Our own car, the same to the last digit in two languages [M7]; crates and bins do not move | Chaos; 5.9 mends its "ghost collisions" [66] | Jolt, MIT, in Horizon Forbidden West and Death Stranding 2 [67]; 1,005 bodies in 1.4 ms, browser form, i9-12900H W [68] | Take it, 3 to 5 days, under 0.5 ms for 50 things E | Our car through a fish stall, 100 times; one day. Pass: under 1 ms, the town's record unchanged | High |
| 34 | Sound through walls, echo, engine | 97 sounds made, heard by nobody yet [M8]; walls do not dull a voice | MetaSounds, a built-in dulling of sounds behind walls [96], echo by recorded rooms [69]. Steam Audio's way round corners does not work in Unreal's own sound part [70] | Web Audio in every browser, and our own list of walls and doors. Overwatch did it this way [84 S] | Write it, 4 to 7 days: 0.2 ms for 24 sounds, a tenth of one processor core (measured here, `notes/D`, D6) | A 40-second film, quay to ginnel to shop; half a day. Pass: 25 decibels softer behind brick, his ears pick the right one | High |
| 35 | Delay from pad to picture, even pictures | Never measured | AMD's and NVIDIA's delay cutters as plugins [71]. The mark: Assassin's Creed Valhalla 62 to 68 ms at 60 [85 S] | Chrome can keep a shorter queue of pictures, off by default, one start switch [20] | Switches first. AMD's Anti-Lag 2 only in a program of our own | A pretended button press and one dot read from the screen, 500 times; 2 hours. Pass: under 70 ms, at most one picture behind a bare window | Low: nobody has published it |
| 36 | Pad with stiff triggers | Rumble only | Plugins of others [86 S] | Chrome reaches the DualSense through its device door; SDL3, free, shows the bytes [72] | Write it, 1 to 2 days | Cable and Bluetooth; 2 hours. Pass: the brake stiffens | High |
| 37 | Steam | A Chrome window: Valve says its overlay cannot work in a browser [73] | Ready | Electron with steamworks-ffi-node 0.13.0, MIT, opened [74]. Slow Roads, a three.js game, sells there: 95 per cent of over 1,000 reviews are good [87 S] | Take it, 3 to 5 days, 300 to 400 MB more to download E | Our evening build in Electron; half a day. Pass: overlay opens 20 of 20 times, 99 of 100 pictures at most 5 per cent slower | High |
| 38 | Crashes and a lost graphics card | After one loss our stored light stays black, a second within two minutes ends the game (tried here, `notes/D`, D2) | Epic receives no reports of finished games; a studio needs its own server [75]. What a finished Unreal game does after a lost card was not checked | Electron's crash catcher; sentry-native, MIT [77] | Take it and write "fill again", 3 to 5 days. Our town replays an evening to the digit; Unreal's replay does not | End the graphics part 20 times by program; half a day. Pass: picture back in 5 seconds, light and clothes right | High |
| 39 | Other people's PCs | Runs on one PC in the world | Used by thousands of games. One user's RX 9070 XT crashed 23 times in its editor in ten weeks [76] | Chrome works round 225 known driver faults, a list a program of our own would not have [20] | Used cards of three makers (500 to 800 dollars, the owner's decision); Steam Playtest is free [73]. On laptops with two chips one switch of Electron takes the strong one [106]; try one laptop | 200 strangers for two weeks, before the sale. Pass: under 1 crash in 20 hours of play | Middle |
| 40 | Saves | 1.4 MB, whole town with its memories [M7]; no gap | A save object, contents our own work [78] | Ours | Write twice, keep ten, check by sum; 1 day | Killed 200 times while saving. Pass: 200 load | High |
| 41 | Menus, papers, typed talk | Web pages, good | Own system, all to be made anew | Electron keeps ours as they are | Nothing in a browser core. In a program without a browser they can stay HTML in a see-through layer on top, as an open project does (MIT, `notes/F`, part 4) | Part of row 37 | High |
| 42 | The ground that moves under us | three.js fixed at 0.187 | 5.9 shows a second, new movement system as Experimental [36]; Unreal moves too | r188 of 21 December removed five of the picture effects of our renderer and puts new things only into the other one [16] | Freeze three.js 0.187 and write effects ourselves. Electron looks after its latest three versions, a new one every 8 weeks [106]: renew the core about twice a year, 1 to 2 days of testing each time E | None | High |
| 43 | Sixteen pictures a surface | Our ground has no place left for one more picture [M1] | No such limit | One stack for everything: the light table of [T1] takes ONE place | Write it: stacks | `LIGHT.bat` prints his number | High |
| 44 | Money, terms, proof | Free parts only | 5 per cent above one million dollars [88 S] | MetaHumans may leave Unreal; hair and clothes: a studio asked Epic on 24 November, no answer after a month [89] | Own hair, own clothes. **No town with people at 60 a second made by one person or an AI exists, in Unreal or outside; we found none** (`notes/E`) | None | High |

## 5. Named by the two critics; missing in the first version

| # | Gap | What he sees today | What Unreal gives | Best outside Unreal today | How we close it, and what the best would cost | Smallest test on his PC | How sure |
|---|---|---|---|---|---|---|---|
| 45 | The processor as a whole | Everything in one thread. In the empty quarter the page's reckoning already takes more than the card [M8], so over 4 of 8.5 ms; sixty people as built today add 8 to 13 [T4, E]. A busy street stutters, whatever the card does | "The entire renderer operates in its own thread" [98] | three.js's own example draws in a second thread, MIT, opened [16]. NativeScript Canvas records drawing orders for a second thread, Apache-2.0, opened [105]. The maker of Teryon Crisis, a strategy game in three.js on Steam: moving the simulation to its own thread was one of two things that helped most W [100] | Write it: people in three levels (row 22) and the whole drawing on a second thread, 1 to 2 weeks E. **Tried today in Chrome with sixty plain figures: the game's own thread falls from 15.4 to 6.0 ms, all of it its own work, longest wait 22 instead of 430 ms [T4].** Price: up to one picture more of delay | The stress test of 28 December with processor and card timed APART, at both sizes. Pass: the page's reckoning at most 10 ms with sixty in view, no picture over 33 | High on the cause, middle on the cure |
| 46 | Spoken live talk | The written answer comes; in the browser its voice is silent, the order waits [M8] | Our own work there too; it ran, 2.4 to 2.6 s to the first sound, most of it thinking and check [M8]. The older voice took 0.7 to 1.0 ms and 2.7 to 2.8 GB of the card [M6] | The voice is a program beside the game and serves any engine | Take ours over, 3 to 5 days E. If the voice needs the card, its memory comes on top of row 17's ceiling | Ten questions at night in a full street; 4 hours. Pass: first sound under 3 s in 9 of 10, no picture over 33 ms, card memory under 8.5 GB together | High that it works, middle on the price |
| 47 | Traffic, police, chases | Police rules measured over 947 chases: 54 of 100 caught, 94 s in the middle; nobody with a pad has driven against them [M9]. Other cars drive, stop and give way in the driving build, not yet in the quarter [M7] | City Sample: "Mass AI manages the behavior and visualization of traffic and crowds" [91], an American city | Yuka 0.7.8, MIT, opened: follow a road, pursue, avoid; last change January 2023 [101] | Move ours from the driving build into the quarter; 1 to 2 weeks, 0.3 ms for 20 cars E | Twenty cars and one police car behind him, ten minutes; 6 hours. Pass: none through another, none stuck for 10 s | High |
| 48 | Guns and fist fights | Not built: aim, grip, hit, the man who is hit | Lyra: "a weapon system compatible with any Pawn" [92]; the clips of row 25 | A shot is one straight line: three-mesh-bvh 0.10.1, MIT, opened [102]; the body gives way through Jolt (row 31). Warning from X-GAPS.md: one maker left three.js because of sliding feet and weapons that would not stay in the hand | Write it, 2 to 3 weeks E, under 0.2 ms | One pistol, six shots, one shove; 12 hours. Pass: grip under 0.5 cm from the palm, hit shown within two pictures, 12 of 16 judges find no fault | Middle |
| 49 | Running, steps, kerbs, slopes, over a wall | Our new walkers know flat ground and walking only [T3] | Its sample vaults and climbs ledges, legs fit uneven ground [93]; same open AI question [46] | CCDIKSolver in three.js, MIT, opened: puts a foot where it belongs [16]; fast starts and stops from Rocketbox, MIT (`notes/B`, B0). For climbing nothing free was found | Write it: foot on the known height of the ground, runs, two clips over a wall; 20 to 30 hours E | Stairs, kerb, slope, sprint and stop; 8 hours. Pass: 95 of 100 steps within 1 cm of the ground, no jumping knee | Middle |
| 50 | Marks that stay: bullet holes, tyres, blood | None; our ground has no free picture (row 43) | Decals, ready [94] | DecalGeometry in three.js, MIT, opened, for our renderer [16] | Take it: 64 marks in one drawing order, the oldest goes; 2 to 3 days, 0.1 to 0.3 ms E | Sixty holes, two skid marks, wet and dry; 3 hours. Pass: no flicker, at most two orders | High |
| 51 | Holding 60 when it gets heavy; weaker PCs | One fixed picture size, one PC | A picture size that follows a time budget, on PC with DirectX 12 and Vulkan; settings from Low to Epic [90] | The same idea for three.js: PerformanceMonitor in drei, MIT, opened [103]; it was the other thing that helped Teryon Crisis most [100] | Write it: size between half and full after the measured time, four steps of settings; 3 to 5 days E. Without AMD's enlarger every step shows | A chase in rain; 3 hours. Pass: no picture over 25 ms because of the card, 12 of 16 judges do not name the change | High |
| 52 | Pictures in between (frame generation) | None | AMD's plugin, the older kind for his card [99] | The same file of AMD, DirectX 12 and Vulkan [99] | **Only in a program of our own.** Smooths 50 real pictures into more, does not cure 33, adds delay E | None before row 9 has passed | Middle |
| 53 | The camera in narrow lanes and small rooms | Follows at 3.1 m [M10, line 77]; never tested in ginnels and rooms by program | Spring Arm, ready: shortens when something is in the way [95] | three-mesh-bvh against our own list of walls [102] | Write it: a ball swept from head to camera; 1 to 2 days E | Every ginnel and four rooms, walked by program; 2 hours. Pass: never in a wall, never in his back | High |
| 54 | Languages, size of subtitles, keys to change, screen reader | English only | Languages ready, screen reader Experimental; size of subtitles and changing keys not checked [97] | HTML can do all of it | Write it, 3 to 5 days E; stays if menus stay HTML (row 41) | One menu read aloud; 1 hour | High |
| 55 | For the builder: movement from a sentence or a film | Kimodo ran on his card on 30 November: 14 s a movement, 2.6 GB, one sentence in three had to be reworded, crouching and kneeling failed; never brought into the browser [M8, line 412] | 5.9: capture from one film (Beta), Kimodo in its cutting table (Experimental) [36] | Kimodo itself, code Apache-2.0, models under NVIDIA's open terms, trained on 700 hours of movement [104] | Take it: clips made outside the game, cleaned, laid on our man; one person at a time, knows no objects | One sentence, one clip on our man; 4 hours. Pass: better than our own clip for 12 of 16 judges | Middle |
| 56 | For the builder: why was this picture late? | Tools written anew for each test | 5.9 lets an AI read its timing tools (Experimental) [36] | Chrome gives the same as text; `tries/crowd` and `tries/first-start` use it | Write it: one command that names the cause of the ten slowest pictures; 1 to 2 days E | A known standstill built in on purpose; 1 hour. Pass: named rightly | High |
| 57 | People who use the place: doors, chairs, counters, the way through a house | Chairs never tried; one seated pose in the browser [M8, line 384] | Smart Objects: things in the place that a person reserves and uses [107] | The way: recast-navigation, MIT [55]. The movements: Rocketbox sits down and gets up at chair and table from three sides, MIT (`notes/B`, B0) | Write it: every door, chair and counter in the house plans gets a spot, a direction and a clip; 1 to 2 weeks E | One shop, five people, an hour of its day in ten minutes; 8 hours. Pass: nobody through a door leaf, a chair or another person | Middle |
| 58 | What stands behind a house is drawn all the same | Our renderer leaves out only what lies outside the picture (read in its code [16]); sixty people behind a terrace cost as much as sixty in front | Leaves out hidden things on its own [108] | The walls are known and the ray program of `tries/light-town` exists | Write it: work out once, for every few metres of street, which houses, rooms and stretches of pavement can be seen from there; 3 to 5 days E. Helps rows 3, 21, 22, 45 | Sixty people behind one terrace; 2 hours. Pass: they cost under 0.5 ms, nobody pops up at the corner | High |

## 6. The sum that decides: does a wet night with people fit?

**The card,** in ms at 3440 x 1440 on his card. No line is a pure card measurement; the 8.5 is the whole picture, the page's part being the larger one, so the left column is an upper limit.

| | Drawn at full size | Drawn at 1720 x 720 and enlarged |
|---|---|---|
| The quarter by day without people [M2] | at most 8.5 | about 3 E |
| Light, shadows, haze, mirror, finish for a wet night (rows 1 to 11) | 8.6 E | about 3.5 E |
| Sixty people in three levels (row 21) | up to 13 E | about 5 E |
| AMD's enlarger (row 9) | none | about 3.9 E |
| **Together, before hair close by, the harbour, cars and a voice on the card** | **up to 30: 33 a second** | **about 15.4** |

**The processor,** the game's own reckoning for one picture. How much of the quarter's 8.5 ms is reckoning was never timed; it is more than half [M8], so the lines give the least and the most.

| | As built today | Three levels of people | Three levels, drawing on a second thread |
|---|---|---|---|
| The quarter [M8] | 4.3 to 8.5 | 4.3 to 8.5 | on the other thread |
| Sixty people: bones and drawing orders (row 22) | 8 to 13 [T4, E] | 2 to 2.5 [T4, E] | on the other thread |
| Choosing their steps [T3] | 0.6 | 0.6 | 0.6 |
| Car, loose things, sound, town rules E | 1 | 1 | 1 |
| **Together, in the game's thread** | **14 to 23: does not hold 60** | **8 to 13** | **about 2, and 6 to 11 beside it** |

**Unreal, reckoned the same way,** drawn at 1892 x 792 and enlarged by its own method, starting from a measured street of 48 m with a few people and the voice on the card [M6]. Measured: High 8.3 ms on the card by day; with the best light and mirrors 11.0 by day and 12.6 at night; High at night was never measured. A MetaHuman near him took 0.31 to 0.36 ms (size of that picture not recorded).

| | By day | At night |
|---|---|---|
| Sixty people in three levels like ours, no voice on the card E | 10 to 13 | 14 to 15 on a dry night |
| Twenty full people and the voice E | about 15 | 16 to 19 |

Its processor was not reckoned; it has its own thread for drawing [98], and sixty people were never measured.

So on paper both ways stand at the edge of 60, and nobody has shown it. In ours AMD's enlarger must carry the card, and the three levels, better still the second thread, must carry the processor. If the card part fails, the choice is fewer people, a smaller window, 1920 x 1080 stretched as in the evening build, 30 a second, or the same scene in Unreal 5.9 before anything is decided (WAYS.md).

## 7. Backyard, the example to beat

Three quarters of its look are scans, arrangement, wear and a camera finish the author wrote; a fifth is light, which stands still there and could have been worked out beforehand; about a twentieth only Unreal has: shadows sharp to the leaf, live mirrors, clean edges (our judgement after opening the whole source [22]; part by part in `notes/E`). It has no people, no cars, no night, wants about 15 GB of card memory W and reaches 72 to 77 pictures a second at 2560 x 1440 on an RTX 5090 W. On his card: 13 to 18 a second at his size E, if the memory were there. The same thirty metres with the same scans in our renderer: 12 to 18 ms, 0.4 to 1 GB, 40 to 60 hours E; missing would be people in every pane and leaf-sharp far shadows.

## 8. No gap at all

The town's rules (119 people, seven weeks in two seconds [M7]), the car's sums, what people say, the story, animals, seasons, the map, teaching the player: the same work in any engine.

## 9. Sources

Opened on 27 December 2026 unless marked S. More of them, with commits and lines, at the end of each file in `notes`.

**Our own.** M1 `thursday-2026-12-24/look2/REPORT.md` and `NOTES.md`. M2 `thursday-2026-12-24/hook/NOTES.md`. M3 `after-play-2026-12-26/PLAY-NOTES.md`, `KNOWN.md`. M4 `human-1/FRESH-TEST.md`. M5 branch `exp/human-2`, `STAND.md`. M6 `production/research/pre-production/P1-RESULTS-2026-10-03.md`, `4-BUDGETS.md`, `notes/H3-performance.md`. M7 `production/research/lane/reassessment-2026-12` (`0-THE-WHOLE-GAME.md`, `1-PLAYERS-AGAINST-HIM.md`, T4). M8 `thursday-2026-12-24/SOLVED.md` (stress, livevoice, water). M9 `thursday-2026-12-24/chase/REPORT.md`. M10 `what-we-have/B-place-and-machine.md`, line 97. T1 `tries/light-town`. T2 `tries/own-program`. T3 `tries/walkers`. T4 `tries/crowd`.

1. dev.epicgames.com, Lumen Performance Guide; Lumen Technical Details.
2. computerbase.de, "Fortnite im Benchmark-Test", 19 April 2024.
3. advances.realtimerendering.com/s2025, "Raytracing the world of Assassin's Creed Shadows", August 2025.
4. advances.realtimerendering.com/s2021/jpatry_advances2021.pdf, Ghost of Tsushima, August 2021.
5. npm @woosh/meep-engine 3.113.0 (Shade), 26 December 2026.
6. advances.realtimerendering.com/s2025/content/SOUSA_SIGGRAPH_2025_Final.pdf, id Software, August 2025.
7. advances.realtimerendering.com/s2025/content/MegaLights_Stochastic_Direct_Lighting_2025.pdf, August 2025.
8. advances.realtimerendering.com/s2020/Sloan-Sig20_V20_crop.pptx, Activision, August 2020.
9. dev.epicgames.com, Virtual Shadow Maps.
10. github.com/increasinglyHuman/poqpoq-sundial, 124a4fde, 7 December 2026.
11. github.com/matthewthedude/rallybench, 1c97e5c, 27 December 2026, docs/probes.md.
12. dev.epicgames.com, Volumetric Fog.
13. advances.realtimerendering.com/s2019/slides_public_release.pptx, Rockstar, August 2019.
14. npm three-good-godrays 0.12.2; @takram/three-clouds 0.7.6.
15. advances.realtimerendering.com/s2026/content/AlexanderMueller_Smolder_Siggraph26.pdf, July 2026.
16. github.com/mrdoob/three.js: tags r187, r188 (ef8cc643, 21 December 2026), newest code 9f751867; pull request 36134.
17. npm postprocessing 6.39.6, 1 November 2026.
18. github.com/GPUOpen-LibrariesAndSDKs/FidelityFX-SDK v2.4.0, manuals inside, 28 October 2026.
19. arxiv.org/abs/2310.19855, AMD GI-1.0; github.com Capsaicin 914b9159.
20. Code of Chromium 162, Dawn, ANGLE, V8, main branches of 27 December 2026 (files and lines in `notes/C` C4 to C6 and `notes/D` D2, D4).
21. dev.epicgames.com, High Dynamic Range Display Output.
22. github.com/RezAIT00/backyard, 1a5aa20, 26 December 2026.
23. dev.epicgames.com, Volumetric Cloud Component.
24. dev.epicgames.com, Water System.
25. github.com/ericflo/webgpu-virtual-mesh, 563e2b0, 5 December 2026.
26. github.com/nwpointer/poppom, 6f586cb, 15 December 2026.
27. dev.epicgames.com, World Partition.
28. forums.unrealengine.com/t/2841748, 16 October 2026.
29. forums.unrealengine.com/t/2742508, 10 August 2026.
30. github.com/vegarringdal/webgl-mem, 6328852; discourse.threejs.org/t/74664.
31. dev.epicgames.com, PSO Precaching, 5.9.
32. computerbase.de, Gears of War: E-Day benchmark, 1 October 2026.
33. devblogs.microsoft.com/directx, Advanced Shader Delivery, 15 May and 21 October 2026.
34. github.com/kylegrover/glslop-studio, f551c96, docs/COMPILE-COST.md.
35. github.com/khk1997/VFX-Playground, 0243ec0.
36. dev.epicgames.com, Unreal Engine 5.9 Release Notes, 10 December 2026; Unreal MCP in Unreal Editor.
37. huggingface.co/blog/vibegame, 29 September 2025.
38. forums.unrealengine.com/t/2419561, 26 March 2025.
39. dev.epicgames.com, Create MetaHuman Crowds; MetaHuman Crowds in Unreal Engine.
40. github.com/agargaro/instanced-mesh, 56786de, 6 October 2026.
41. github.com/SamG-Coder/EnglandRPG, 2d4a622, 27 December 2026.
42. github.com/null3d-engine/null3d, de29dda, 26 December 2026, record of 4 November 2026.
43. dev.epicgames.com, Unreal Engine 5.4 Release Notes.
44. dev.epicgames.com, Animation Budget Allocator.
45. forums.unrealengine.com/t/2721152, 10 May 2026.
46. forums.unrealengine.com/t/2887463, 24 December 2026; github.com/TMHSDigital/Free-Game-Dev-Assets, 7731a93.
47. github.com/hackbuild/hackbuild-motion, 2984981.
48. github.com/JLPM22/MotionMatching, 35fc8ee.
49. huggingface.co/datasets/seu-zuxing/100STYLE-SOMA, 3 December 2026.
50. github.com/ThiagoUriel/GASP-Refactored, 4468c18 (file names only).
51. dev.epicgames.com, Unreal Engine 5.8 Release Notes.
52. github.com/una-dinosauria/cmu-mocap, 09a07f5.
53. github.com/kevintngo/handcraft, af2c578.
54. dev.epicgames.com, Using Avoidance With the Navigation System.
55. github.com/isaac-mason/recast-navigation-js, 8a2ece9, 30 October 2026; npm 0.44.0.
56. github.com/scottstts/NeDO-Web-Sim, c212dd2, 22 December 2026.
57. dev.epicgames.com, Platform and LOD Specifications for MetaHumans.
58. github.com/facebookresearch/MHR, f03a9bf.
59. Rim3D, pull request 421, docs/design/hair-physics.md, 20 November 2026.
60. advances.realtimerendering.com/s2025, "Strand-based hair and fur rendering in Indiana Jones and the Great Circle", August 2025.
61. github.com/britonbaker/tuft-three, 52da7d7, 26 December 2026.
62. dev.epicgames.com, Real-Time Animation for MetaHumans; forums.unrealengine.com/t/2680349.
63. github.com/callabledev/callable-lipsync, 08a9b3c, 12 December 2026.
64. github.com/jrouwe/JoltPhysics.js, 9ff0665, Examples/rig/powered_rig.html.
65. dev.epicgames.com, Sequencer Overview.
66. Source 36, line 4200 of our text copy.
67. github.com/jrouwe/JoltPhysics, 71ce8f5, Docs/ProjectsUsingJolt.md.
68. github.com/directivegames/physics-eval, ff3bb72, 7 December 2026.
69. dev.epicgames.com, audio pages (spatialization, convolution reverb).
70. github.com/ValveSoftware/steam-audio, b93101c, unreal/doc/guide.rst.
71. gpuopen.com/anti-lag-2, November 2026.
72. github.com/libsdl-org/SDL, 1f7849b, testcontroller.c; github.com/nondebug/dualsense, 0233835 (no licence, read only).
73. partner.steamgames.com/doc: features/overlay, features/playtest.
74. steamworks-ffi-node, 455a441, 21 December 2026.
75. dev.epicgames.com, Crash Reporting in Unreal Engine.
76. forums.unrealengine.com/t/2735270, 24 December 2026.
77. github.com/getsentry/sentry-native, 5a53da1; www.electronjs.org, crashReporter.
78. dev.epicgames.com, Saving and Loading Your Game.
79. S: data sheets, RX 6700 and PlayStation 5, 36 units each.
80. S: reports on Hitman 3, January 2021.
81. S: Marvel's Spider-Man, GDC 2019.
82. S: Kingdom Come: Deliverance 2, GDC talk of 10 March 2026; the slides refused us.
83. S: press on one interview with Rockstar.
84. S: Overwatch, GDC talk as reported by PC Gamer and Audiokinetic.
85. S: NX Gamer's measurements as reported.
86. S: DualSense plugins for Unreal up to 5.8.
87. S: Slow Roads on Steam since 23 September 2026, several reports.
88. S: Epic's terms; the page refused us.
89. forums.unrealengine.com/t/2872722, 24 November 2026.
90. dev.epicgames.com, Dynamic Resolution; Scalability Reference.
91. dev.epicgames.com, City Sample Project.
92. dev.epicgames.com, Lyra Sample Game.
93. dev.epicgames.com, Game Animation Sample Project.
94. dev.epicgames.com, Decal Actors; Decal Materials.
95. dev.epicgames.com, Using Spring Arm Components.
96. dev.epicgames.com, Sound Attenuation, part "Attenuation (Occlusion)".
97. dev.epicgames.com, Localization Overview; Supporting Screen Readers.
98. dev.epicgames.com, Threaded Rendering.
99. gpuopen.com: FSR Upscaling, FSR Frame Generation, FSR for Unreal Engine.
100. discourse.threejs.org/t/90249, the maker of Teryon Crisis.
101. github.com/Mugen87/yuka, 1059130, January 2023.
102. github.com/gkjohnson/three-mesh-bvh, 37ea8d7, 17 December 2026.
103. npm @react-three/drei 10.7.9, core/PerformanceMonitor.js.
104. github.com/nv-tlabs/kimodo, e1c219c, 15 October 2026.
105. github.com/NativeScript/canvas, bff6886, 27 December 2026.
106. www.electronjs.org: Electron Releases; Supported Command Line Switches.
107. dev.epicgames.com, Smart Objects.
108. dev.epicgames.com, Visibility and Occlusion Culling.

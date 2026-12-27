# E. The example to beat, and other people's code

Helper E, 27 December 2026, started 12:56:17 UTC, ended 13:16 UTC (stopped by a usage limit).
Grades: **[O]** opened by me; **[S]** only from a search summary; **[W]** the maker's own word or measurement; **[E]** my estimate, with the way I reached it; **[M]** measured by us earlier.
A speed stands with its machine. Where nobody has measured on an AMD card, it says so.

## The answer first

1. **Most of Backyard's look is not Unreal's.** Of twelve parts of its picture, seven have nothing to do with Unreal, plants are half and half, bounced light could have been prepared because its sun never moves, and only three are Unreal's own: shadows sharp to the leaf, live mirrors, clean edges. My judgement of the whole look: **about three quarters scans, arrangement, wear and camera finish; about a fifth light calculation; about a twentieth something only Unreal has** [E].
2. **On his card it is not a game.** It wants about 15 GB of free card memory [W], he has 10. If the memory were there, I reckon 18 to 24 pictures a second at 2560 x 1440 and 13 to 18 at his 3440 x 1440 [E, reckoned below].
3. **The same way of working exists without any engine and is almost four times as fast.** Trollvei 84, made by the same kind of AI model, also from its own film, with light prepared beforehand: **270 pictures a second at 2560 x 1440 in Chrome on an RTX 5090** [W, by a third party]; Backyard: 72 to 77 on the same card [W]. Another scene, so it is a hint and not a proof, but it is the strongest one I found.
4. **The same thirty metres with us:** about 12 to 18 thousandths of a second a picture at 3440 x 1440 on the RX 6700, 0.4 to 1 GB instead of 15, 40 to 60 working hours of a session [E]. Missing would be: people mirrored in every pane, leaf-sharp shadows far away, bounced light from moving things.
5. **An engine of one's own does not give a better picture.** EnglandRPG (198,000 lines of Rust in nine days) misses 60 a second even on an RTX 5080, by its own word. What it does give: 110 people for 4 to 6 ms of processor time.
6. **No other engine is worth moving to.** None has a day of stored light, none has FSR 4. If we ever need a program of our own, Wicked Engine is the ground I would stand on (E4).
7. **The honest counterweight.** The games he dreams of were made by 30 to several hundred people in four and a half to six years and more [S]. On the bigger sister of his card they run at **30 to 44 pictures a second at 2560 x 1440, calculated at half to two thirds of that size** [O].

**What speaks for Unreal, without wrapping:** nothing else I found lets an AI put up so beautiful an *empty* street so quickly; mirrors, leaf shadows, clean edges and loading are finished parts; and it is the only one of the two ways on which a whole town with people has ever shipped.

## E1. Backyard

github.com/RezAIT00/backyard, commit 1a5aa20, v1.0.0, 26 December 2026. I opened the whole source (1,458 files, about 39,600 lines, no models or pictures inside) and looked at its four pictures.

### 1. What Unreal gives there

- Two places to walk in: a house with garden and a piece of street, and a shop with a piece of Main Street. **One hour of one day. No people, no moving cars, no rain, no night, nothing to do** [O, README].
- 72 to 77 pictures a second at 2560 x 1440, best quality, on the only PC it has ever run on: RTX 5090, 64 GB [W]. 13 GB on disk. "About 15 GB of free memory" on the card.
- The card needs 11 ms a picture at 2560 x 1440 and 16.6 at 4K [O, ByPlayer.cpp:159].
- Switched on: Lumen light and mirrors with hardware rays, virtual shadow maps, Nanite also for leaves, TSR. **Prepared light is switched off in the settings (`r.AllowStaticLighting=False`).** No MegaLights, no path tracing [O, DefaultEngine.ini].
- "15 hours" stands only in the author's X post. The dated notes in the code run from 25 December 08:18 to 26 December 01:05, about 17 hours. **Not counted: the film it was built from**, made before by 20 AI helpers in 439 minutes for 332 dollars [O, agent-demos, backyard-pov].

### 2. The picture, part by part

| Part | How it was made there [O] | Where the look comes from | With us |
|---|---|---|---|
| Walls, wood, roofs | Scans (Megascans, Poly Haven, ambientCG), dirt added by own code, baked in Blender to pictures of 560 to 1,500 dots a metre | Scan and arrangement | The same files, allowed in any engine |
| Road and pavement | One map of 8192 x 4096 for 44 x 22 m, painted by a Python program: cracks, tar, patches of different age, gum, rust, oil, worn kerb. Kept as "distances to the edge", so a line stays sharp with the nose on it | Arrangement | The same |
| Shop fronts | Old paint in layers. Rule in the code: "Paint goes where water lies … and where hands go … not everywhere the same" | Arrangement | The same |
| Small clutter | Shelves of packets in invented brands, meters, pots, benches; some bought-free models (CC BY) | Arrangement | The same |
| Sun and sky | One sun that never moves; the sky is a picture out of the film | Arrangement | Better: ours runs through 24 hours |
| Haze | A height formula, fitted to the film | Arrangement | The same |
| Camera finish | **Own shader**: glare as in the eye, bright and dark evened out by region, tone curve, grain. Unreal's own bloom, vignette, grain, lens flare and motion blur all stand at 0 | The author | The same method; about a day |
| Plants | Own growing program, leaves cut out of scans as real shapes, about 27,000 blades of grass a square metre | Look: scan and arrangement. Drawing such masses: Unreal | Near ones yes; masses only in steps of detail |
| Bounced light | Lumen, live | Light calculation. With a standing sun anyone could prepare it | Light table (see A-light.md) |
| Shadows | Virtual shadow maps, sharp to the leaf at any distance | **Unreal** | Sharp near him, softer further away |
| Mirrors | Lumen; outdoors the full calculation runs only for mirrors | **Unreal** | Prepared pictures for the panes, one live mirror picture; people missing in the other panes |
| Clean edges | TSR at full size | **Unreal** | Weaker; AMD's FSR only in a program of our own |

**Where the author's work went**, counted in characters of code (5.55 million) [O, counted by me]: **about 82 % makes things** (shops 16 %, town 13 %, street 12 %, yard 10 %, plants 10 %, world 9 %, creek 6 %, house and rest 5 %), 12 % is Unreal's tools and the game's C++, **3.7 % is light**, 0.7 % sound, 0.5 % rules of the game.

**By card time it is the other way round:** most of the 11 ms goes into live light, shadows and mirrors, the parts that make a fifth of the look. The author measured what can be saved without anyone seeing it: finer light points cost 1.6 to 7.7 ms "and are invisible"; surface light instead of full calculation in the shop 25 down to 16 ms, "not to be told apart" [O].

**Limits of Nanite the author ran into** [O]: it cannot draw see-through parts; one pane of glass in an object makes the *whole* object fall back to a stand-in with 5 % of its triangles; thin stalks swell tenfold at a distance; petals melt into sheets; a doormat's fibres vanish from 1.5 m.

### 3. The best outside Unreal today: Trollvei 84

github.com/matthewthedude/rallybench, commit 1c97e5c, 27 December 2026, first release 22 December. Code MIT, pictures and models CC BY 4.0 (free on Steam, with a credit). Opened: README, docs/light, probes, sun, outside, the renderer.

What the code really does: one 1.6 km rally stage, wet autumn forest, 494,000 plants with every leaf as a shape in 3 to 5 steps of detail, own renderer in the browser's WebGPU, no engine. "Everything here was made by Claude Opus." It began as a film (5 seconds a picture in Blender), and the aim was "to lose as little of the film's picture as possible at 60 frames per second".

- **Light prepared in Blender with every tree in its place**, four bounces, twelve batches of one minute. 19 of 24 checked places lie within 0.15 stops of the film. Read back with a better formula than the usual one: error 11 % of the mean light instead of 24 %, dark sides 27 % off instead of 61 % (docs/light.md). **Our table should borrow this formula; it costs nothing in memory.**
- **Wet road:** one second camera, mirrored at the road, half size, plus a small all-round picture of which one side is redrawn each time. Both together about 0.7 ms at 1920 x 1080 on an Apple M4 Pro (docs/probes.md). That is what our harbour needs for rain at night.

| Machine | Size | Speed | By |
|---|---|---|---|
| RTX 5090, i9-14900K, Chrome 159, quality "ultra" | 2560 x 1440 | 270 a second (266 to 280) | Ignis' author [W] |
| the same | 3840 x 2160 | 167 a second; slowest 1 % 16.9 ms | the same [W] |
| RTX 4060 of a laptop, preset "high" | 1920 x 1080 | 8 to 10 ms a picture | the game's author [W] |
| AMD | – | **nobody has measured** | – |

Catch: a script started each picture as soon as the last was done, "so a frame here is not a frame on the screen". And a forest road with one or two cars is not a town with people. On the RX 6700 I reckon 55 to 70 a second at 2560 x 1440 "ultra" (270 divided by 3.5 to 4.6 and by 1.1) [E].

### 4. What a player of our game would notice

- **Standing in daylight before a shop:** almost nothing, if our surfaces, ground and camera finish are as good. They are not yet: our judges give 5 to 6.5 of 10 [M]. The gap is work on *things*, not on the engine.
- **Looking into a pane:** with us the street is mirrored, but not every passer-by. This is the one thing he could point at.
- **Walking:** fine edges (wires, railings, leaves) crawl more with us than with TSR. This is the weakest point of the browser way.
- **Under a tree:** far leaf shadows are soft with us. Our quarter has few trees.
- **What he would notice in Backyard after a minute:** nobody lives there.

### 5. The same thirty metres with us

| | Backyard | Ours [E unless marked] | How reached |
|---|---|---|---|
| Card memory | about 15 GB wanted [W]; pictures alone 7.7 GB [O, ByCommon.cpp:154] | 0.4 to 0.65 GB; up to 1 GB if every front gets its own pictures | 12 to 15 scans at 17 MB (2K) to 67 MB (4K) + ground map 134 MB |
| Light | none stored | 4 MB for one hour of the day; 0.1 MB if packed as our quarter is | 60 x 60 x 16 half-metre cells x 6 sides x 12 bytes; quarter: 27 MB for 248,000 m² [M] |
| Working out the light | live | about a minute | our look2 street: 68 s [M] |
| Triangles | one tree 5.2 million, beds 2.4 million (film figures) | 1 to 3 million in all, a near tree 0.1 to 0.3 million | Trollvei's steps of detail |
| One picture on the RX 6700, 3440 x 1440 | **57 to 75 ms = 13 to 18 a second** [E] | **12 to 18 ms = 55 to 83 a second** | see below |
| Work | about 17 hours on the clock, several AI helpers at once, the film before not counted | 40 to 60 session hours for the first 30 m | surfaces 10 to 15, ground 4 to 6, fronts and clutter 15 to 20, light and camera finish 6 to 8, judging 6 to 10 |

*Reckoning for Backyard:* 11 ms on the RTX 5090. In six games with live rays the RTX 5090 is 3.5 to 4.6 times as fast as an RX 6700 XT at 2560 x 1440 (Gears E-Day 3.5, Star Wars Outlaws 3.5, Outer Worlds 2 3.7, Silent Hill 2 3.8, F1 24 4.2, Dragon Age 4.6) [O, ComputerBase]. The RX 6700 is about 10 % slower than the XT [S]. So 42 to 56 ms at 2560 x 1440, and 1.34 times as many dots at 3440 x 1440. **Cross-check with our own PC (mended after a critic):** our own Unreal street, far simpler than Backyard, needs 26 ms at top settings and full 3440 x 1440 [M]; Backyard has many times the shapes and leaves, so 57 to 75 ms is not out of the way. With the game's own lower settings perhaps 30 a second; nobody has measured it.

*Reckoning for ours:* look2 needs 9.7 to 15 ms at 3440 x 1440 on his card [M]; plus 1 to 2 ms for clutter, 1 to 2 for one tree and a live mirror. The upper end misses 60, so the first test must measure and not hope.

**How we close each gap:** surfaces, ground, fronts, clutter, haze, camera finish: write it ourselves by the same method. **The author's code has no licence at all** (only the body model's Apache text lies in it), so read it, do not copy it. Bounced light: ours. Mirrors: write it, 1 to 2 days. Clean edges: only in a program of our own (FSR 4). Leaf-sharp far shadows: not at all, and not needed in a harbour.

### 6. What cost most of the hours, what failed, what to copy

The repository has no list of hours by topic. From the dated notes and the amount of code [O]:

- **Most work: things and their wear** (82 % of the code). Bark and wood came out as "grey clay", stone too dark, doors too narrow for the walker.
- **The last evening went into jerks, memory and starting, not into beauty.** Loading pictures while walking gave 4 to 5 jerks of 50 to 79 ms on 201 m; with everything loaded beforehand one. The card hung at the first picture in about one start in five until a "soft start" was built; 5 of 33 starts hung when the card was full, 0 of 40 when the game was alone.
- **The camera finish was silently missing** for hours; nobody noticed until a comparison in numbers.
- **The helpers fought over one PC:** games killed for lack of memory, a queue that locked itself, Blender blocking a lane for 40 minutes, a full disk.

Copy the method, not the engine:

1. **Target picture first.** A slow, perfect film of the place; then the game is measured against it region by region, in numbers of light and colour. Trollvei 84 and EnglandRPG do the same. Three independent projects, one method.
2. **"My picture between two real ones, same height"**: his way of judging, built in as a tool.
3. **Cheaper settings are tested blind.** If nobody can tell, the cheaper one stays.
4. **The painted ground map** and **wear by place**: where water runs, where hands reach.
5. **An own camera finish** instead of the engine's.
6. **A fault finder for shapes** that runs before any engine starts, and **a walking robot** that writes down the slowest pictures.
7. **One queue for the PC** that books memory, and "quiet" tickets for measuring.

### 7. Smallest test on his PC

- **A, free, 30 minutes:** play Trollvei 84 in Chrome, quality "ultra", at his window size, with the picture counter on. It gives the first AMD figure anywhere for prepared light at film quality. *Pass: 60 a second at 2560 x 1440.*
- **B, 8 hours:** our shop street with a painted ground map, one front with wear by place, and our own camera finish. *Pass: his eye, or 12 of 16 judges, put it level with Backyard's shop picture (docs/pictures/store_front.jpg) or before it.* If yes, C.
- **C, 40 to 60 hours:** the whole thirty metres. *Pass: the same judges, no picture over 25 ms on a walk, 60 a second at 3440 x 1440.*

### 8. How sure

Very sure: what is switched on, what the author made, the memory (read in the files). Fairly sure: Backyard's speed on his card (six games, one direction). A judgement: three quarters, a fifth, a twentieth. Unsure until built: our 12 to 18 ms.

**A second Unreal work by the same author:** New York, 27 November 2026, 756 minutes, everything by code: 2,284 buildings, 2,120 people on foot, 66 to 97 pictures a second at 2560 x 1440 on the RTX 5090, 25 in the heaviest effect. **It ran in the editor only and could not be packaged.** People hold up from about 4 m on [O, agent-demos, new-york-unreal]. The same author's browser games took 48 minutes (Standing Rain) and 1 h 49 (Hollowmere) with the same AI model: the speed of building comes from the AI, not from Unreal.

## E2. EnglandRPG: an engine of one's own

github.com/SamG-Coder/EnglandRPG, MIT, commit 2d4a622, 27 December 2026. Opened: README and the pages on York, light, memory, more people, handover, photo comparison, film walk.

**What Unreal gives instead:** everything this project wrote itself in its first weeks. Best shipped neighbour: The Outer Worlds 2, 35.8 a second on an RX 6700 XT at 2560 x 1440 [O].

**What it is:** 1,329 commits in nine days (19 to 27 December); 198,208 lines of Rust, 157,581 of Python, 10,549 of shaders [O, counted]. It leans on earlier tools of the same author, who speaks of "weeks for the engine before" [W]. Every picture is made by rays; an ordinary drawing part does not exist. It needs an NVIDIA card. "Tested only on RTX 5080."

| Scene (RTX 5080, Ryzen 9800X3D, 2560 x 1440 with DLSS) [W] | Card | Processor |
|---|---|---|
| York, 110 bodies in the street, 26 December | 20.2 to 25.8 ms in the middle, slowest 5 % 23.6 to 27.2 | **3.8 to 5.6 ms** |
| York, eight places, 27 December | 19.1 ms, memory 9.6 brought down to 7.4 GB | – |
| Village fight, handover | 18.8 ms, slowest 1 % 26.2 | 4.5 ms |

"A steady 60 rendered frames a second at 2560 × 1440 is not reached" (handover.md). Tracing is about half of the card's time.

**Works:** day and night, clothes, sword fights with weight, daily rounds, law with witnesses, trade, a horse, saving. **Missing by its own word:** the first story scene; no picture approved by its owner yet; words are read, not spoken; women have no bodies yet; in the village one man fights at a time; people have no movements at work, at meals or in bed.

**What would it cost on the RX 6700 with prepared light?** As it is: 50 to 90 ms, if it started, and it does not (19 to 25 ms x 2.4 to 3.4 between RTX 5080 and RX 6700 XT in the games of E5, x 1.1) [E]. With prepared light one cannot simply halve that: the ray part *is* the drawing part. An ordinary one would have to be written first and would then cost what ours costs, 10 to 15 ms at 3440 x 1440. **So nothing is won in the picture. Won would be:** processor time (110 people in perhaps 6 to 9 ms on his Ryzen 5600X [E: about 1.6 times slower in games], against 10 to 13 ms for 60 in three.js by helper C), FSR 4, and loading without the browser. **Lost would be:** everything that already runs, for two to three months.

**A player would notice** the difference only with more than about forty people near him.

**Worth taking (MIT, may be sold):**
- **Memory rule for people:** the full form of a person is fetched at 13 m and dropped at 16 m, within a fixed 768 MB; until it has arrived the light form stays, so "nobody is ever missing" (residency.md). It took 2.1 GB off the card in one day.
- **Detail rule:** nothing finer than a third of a dot on the screen.
- **Photo comparison:** cuts our picture and a photograph into squares and lists where they differ in light, colour and busyness; finds colour settings in two or three rounds (tools/photo).
- **690 citizens share 110 bodies**, exchanged only unseen or beyond 130 m. We have 119 named people and sixty in view: the same trick fits.

**Smallest test:** put its photo comparison on our shop street and one real photograph (3 hours). *Pass: its five worst squares are the ones the judges name.* **How sure:** very sure about its state, since it writes down its own faults; the RX 6700 figures are estimates.

## E3. Other people's three.js and WebGPU work

| Project, date | Code? Terms | What was measured, on what | What it closes for us |
|---|---|---|---|
| **Trollvei 84**, 27 Dec | Yes, MIT + CC BY | see E1 | **Way of working, light formula, wet road** |
| **Ignis**, 23 Dec (new) | Yes, BSD-3-Clause, may be sold; no ready download | RTX 5090: as fast as Chrome. Server with 8 threads: 3 to 7 times less stutter while loading. **"Never tried on an AMD or Intel card"**; FSR 3.1.6 "in progress" [O] | The road from page to Windows program |
| **Threedog Native**, 20 Dec | Yes, MIT | Direct3D 12 under three.js 0.187. 10,000 objects 86 to 101 ms of processor time on a Ryzen 7 H 260 [W]. No AMD card | Has AMD's FSR 3 in its code, the only one that does. Our own WebGL shaders would not run in it |
| **ThreeRT**, 27 Dec | Yes, MIT | Night street at 1280 x 720 on one Mac: 15.5 ms, against 15.9 for well-tuned ordinary WebGL [W]. No AMD figure | Nothing yet: needs the new renderer, no sound on Windows |
| **MegaBrowser**, 23 Dec | Yes, MPL 2.0, first trial version | nothing usable; heavy ghost trails reported on X | Nothing |
| **Shade** as a renderer | Closed; free under 50,000 dollars | see A-light.md (RTX 4090 only) | Nothing for our WebGL page |
| **Komorebi**, 23 Dec (new) | Yes, MIT | 92 ms at 1920 x 1080 on a graphics chip inside a processor [W] | WebGL 2 like ours: a stored "how much sky does this place see", live mirror picture, film finish. Worth two hours of reading |
| **Strada**, 15 Dec | Yes, MIT | no speeds given | A 24 km road in one file; little for a town |
| **Montpellier**, 27 Dec (new) | Method free, city data not for sale | 50 to 60 a second, RTX 2070 Super [W] | Shows that a whole city's shape is not the problem |
| **GARÚA** | **No code, no page found** | only claims on X: 38 square km, 45,593 buildings, about 20 hours | An idea: a program walks a body through every door; one helper builds, another checks |
| **BLITZWRECK** | **No code found** | 100 a second at 2560 x 1440 on an RTX 5090, X only | Nothing to take |
| **Far World** | **Nothing found** under the author's name | – | – |

**Three small things from Ignis we can use at once** [O, docs/SPEED.md, STORES.md]:
1. The card's driver treats programs **by file name**: the same browser made 101 pictures a second named chrome.exe and 110 as ignis.exe (NVIDIA L40S). On AMD untested. Try it with our window: ten minutes.
2. Compile shaders at low priority on at most six threads: that is where its three to seven times less stutter came from, on a processor with 8 threads. His has 12.
3. **Keep every saved game twice.** Browsers throw away damaged stores without a word.

**What a player would notice:** nothing of the technology, only whether the game starts from an icon, whether the first minute jerks, and whether his saved game is there tomorrow.

**Best way for us:** none of these hosts replaces our own fixed browser window today. Ignis is the one to watch: right idea, right terms, but building it takes 100 GB of disk and several hours, and AMD is untouched. **Smallest test:** when its first ready download appears, start Trollvei 84 in it on the RX 6700 (1 hour). *Pass: it starts, and is not slower than Chrome.*

**How sure:** sure for everything with code; for GARÚA, BLITZWRECK and Far World I have the makers' posts only, so they count as claims.

## E4. Other engines a Windows program of our own could stand on

"Last month" = commits and people since 27 November 2026, counted from the repositories today [O]. "Not seen" = not found in its files or manual by me; no proof that it does not exist.

| Engine | Terms | Alive? (last month) | People with skin and hair | Light over a day | FSR | Loading while walking | What an AI session can do without an editor |
|---|---|---|---|---|---|---|---|
| **Wicked** | MIT | 68 by 7, last on 27 Dec; mostly one man | Human skeleton, transfer of movements, strand hair from Jolt | Live points and patches with rays, baked maps; no stored day | 1 and 2 | Yes | Much: small C++ code, builds with cmake, Lua scripts |
| **O3DE** | Apache-2.0 or MIT | 69 by 21 | **The most complete: skin and eye materials, strand hair, matching of movements** | Live points; no stored day | not seen | Yes | Little by little: huge build, tools want the editor (Python inside) |
| **Godot 4.8** (10 Dec), 4.9 in work | MIT | 187 by 42 | Skin that scatters light, hair shine; no strand hair | Baked maps, live light; no stored day | 1 and 2.2 | **New in 4.8: pictures in steps, off by default** | Most: runs without a window, scenes are text |
| **Stride** | MIT | **984 by 25** | Skin and hair shading | Points; no stored day | not seen | Yes | New command line, C# |
| **Flax** | own terms, 4 % above 250,000 dollars a quarter [S] | 194 by 8 | not seen | Live points | not seen | Yes | Some, C# and C++ |
| **Bevy** / wgpu | MIT or Apache-2.0 | 262 by 93 / 126 by 43 | Moving bodies; no skin or hair | Sky by hour, rays (Solari) | none; DLSS only | Little | Everything is code, but everything is still to be written |
| **Filament** | Apache-2.0 | 55 by 13 | Approximated skin, cloth | Prepared picture of the surroundings | 1 | No | Good as a drawing part; no Direct3D |
| **Diligent** | Apache-2.0 | 28 by 3 | – | – | samples | – | A drawing layer with samples |
| **NVRHI / Donut** (NVIDIA) | MIT | none; last 12 and 23 Nov | NVIDIA's skin and hair sample needs a Radeon RX **7000** or newer: not his card | – | DLSS | – | A good, small start for Direct3D 12 |
| **The Forge** | Apache-2.0 | 1 commit; moved to codeberg.org | – | "not provided" | – | "not provided" | Too little is public |
| **bgfx, sokol, SDL (SDL_GPU)** | free | 44, 176, 439 | – | – | – | – | Thin layers: all still to be written |
| **AMD Cauldron** | – | dead since August 2022 | – | – | – | – | AMD's living part is its FSR package 2.4.0 of 28 October 2026 |

**What Unreal has here that none of them has:** all of it together, finished, with people from MetaHuman, and proven in shipped towns. **What none has, Unreal included in the form we need:** stored light over a full day with lamps and doors. That stays our own work everywhere.

**Recommendation: do not move. Stay on three.js in a fixed browser core of our own.**
*Reason:* the two things this game needs most, a day of stored light and near people that hold up, we have already and nobody else sells them. A move would cost two to three months and bring nothing that a player sees; not even FSR 4, which none of the twelve has.

**If a program of our own becomes necessary**, because sixty people eat the processor or because FSR 4 is wanted (2.46 ms on an RX 6700 XT at 2560 x 1440 by AMD's own table, see X-GAPS.md): **stand on Wicked Engine.** It speaks Direct3D 12, is small enough for a session to read whole, already hands FSR 2 the same inputs FSR 4 wants, and may be sold without a fee. Take skin, eyes, hair and matching of movements from O3DE; its terms allow it. Risk: one man carries it. Our things (shapes, light table, people, town logic) move over; the drawing code does not.

**A player would notice** sharper wires and leaves (FSR 4) and more people near him; nothing else.
**Smallest test, only if one of the two needs has been measured first:** two days, our quarter's walls and sixty of our people in Wicked on his PC. *Pass: sixty people under 6 ms of processor time and the same street under 10 ms on the card at 3440 x 1440.*
**How sure:** sure about terms and life; fairly sure about features (read from files and manuals, nothing was started).

## E5. The honest counterweight: the games he dreams of

All measured by ComputerBase at 2560 x 1440 at or near top settings, average pictures a second [O, exact values read from the pages]. The RX 6700 XT is the bigger sister of his card, about 10 % faster [S].

| Game | Calculated size | RTX 5090 | RTX 5080 | RX 7800 XT | **RX 6700 XT** (slowest 1 %) | Who made it, how long |
|---|---|---|---|---|---|---|
| **Mafia: The Old Country** (Aug 2025) | half; old Radeons 58 % (TSR) | 97 | 70 | 51 | **31** (29) | Hangar 13; gave up its own engine for Unreal to spend the time on the game [S]; team size not found |
| **Gears of War: E-Day** (6 Oct 2026) | half | 130 | 101 | 61 | **37** (34) | The Coalition and People Can Fly, over five years, rumoured 400 million dollars and more [S] |
| **Silent Hill f** (Sep 2025) | two thirds | 134 | 104 | 46 | **30** (25) | NeoBards; team size not found |
| **The Outer Worlds 2** (Oct 2025) | two thirds | 108 | 90 | 54 | **36** (31), with rays 25 | Obsidian; team size not found |
| **Hellblade II** (May 2024) | two thirds | 124 | – | – | **44** | Ninja Theory, about 80 people, announced December 2019 [S] |
| **Clair Obscur** (Apr 2025) | – | – | – | – | not found; its makers recommend an RX 6800 XT [S] | **About 30 people** and many outside firms, six years, under 10 million dollars, four programmers [S] |

- **At his 3440 x 1440 a third more dots are to be drawn: about 22 to 32 a second in these games** [E]. ComputerBase says that Mafia wants 12 GB of card memory for its best detail at 3440 x 1440 and Gears already at 2560 x 1440.
- **At lower settings they do reach 60**, and lose what he loves them for: in Mafia "High" is much faster but bushes disappear and things look flat; "Medium" spoils it [O].
- **Gears builds its shaders for five to ten minutes at the first start on a Ryzen 9800X3D** [O]. Our 268 seconds [M] are not a disease of the browser.
- **People's movement is criticised in several of these tests**, with hundreds of makers behind them.
- Marathon does not belong here: it runs on Bungie's own engine [S]. For inZOI I found neither team size nor a test I could open.

**One person or an AI, in Unreal, last months** [O unless marked]

| Work | Time | What exists | Speed |
|---|---|---|---|
| Backyard, 26 Dec | 15 to 17 hours + 7 for the film | two empty places | 72 to 77, RTX 5090 only |
| New York, 27 Nov | 12.6 hours | a city to fly through, editor only | 66 to 97, RTX 5090 |
| The Path of Life, 24 Dec | not stated | a four-minute walk, UE 5.9 | none stated |
| Dust & Thunder, Nov | 4 days, one person + AI | 500 m of false fronts, 875 MB, 8 GB card advised | none stated |
| Lights, Cows, Action!, Nov | 4 days | a small jam game | none stated |
| Zombie town in Japan [W, X-GAPS.md] | 71 hours | a town at night | none stated |

**No one-person or AI game with a town, people and night at 60 a second exists on either side.** Not in Unreal, not in the browser. He would be the first in both.

**What this says for one man who does not program, with AI doing the work**

1. **Unreal does not take away the work that fills his game.** In Backyard 82 % of the code makes things, and that code is Python and Blender. The same work is due with us.
2. **On his card Unreal's best face is a 30-pictures-a-second face.** For 60 he would have to run it at reduced settings and an enlarged small picture. We measured this ourselves: High and enlarged 8.3 ms, top settings at full size 26 ms [M].
3. **AI works well in both.** In Unreal it meets more surprises between editor and finished game: "What works in the editor may not exist in the packaged game" (The Path of Life); New York could not be packaged at all. Three.js shows a session the finished thing at once.
4. **AI does not feel that something is wrong:** "The AI measured a lot, but it did not notice when something felt wrong" (The Path of Life). His eye remains the bottleneck in both, so the way that shows him more finished pictures a week wins.
5. **What stays true for Unreal:** a studio of 30 people made a masterpiece with it, with four programmers, because light, people and tools were there. If he wanted a small, slow, beautiful game for strong cards, Unreal would be the better answer. For a living town at 60 on his PC it is not proven by anyone I found.

**A player would notice:** in the big games better faces, better movement, better mirrors than ours; in ours twice the pictures a second.
**Smallest test (1 hour, free if he owns one of these games):** stand in a street of Mafia or Clair Obscur at settings that hold 60 at 3440 x 1440, take three pictures and lay ours between them. *It tells him the true mark to beat on his own PC*, not the one from a film shot on an RTX 5090.
**How sure:** very sure about speeds; team sizes are search summaries and may be off.

## Gaps we did not name

1. **The mark itself is wrong if it comes from an RTX 5090.** Judge against Unreal games *at the settings his card holds at 60*.
2. **A painted ground map per street.** Repeating asphalt is the first thing that gives a street away; all of Backyard's street pictures live from it.
3. **An own camera finish** (glare, evening out bright and dark, tone, grain). One day of work and more visible than any new light.
4. **A target film of our own street**, slow and perfect, to measure against by region. Three projects independently found this to be the way.
5. **A better formula for reading our light table** (Trollvei): half the error for free.
6. **A live mirror for the wet road at night**, about 1 ms.
7. **Starting safely:** a card that hangs at the first picture in one start of five would be a one-star game on Steam. Backyard found this only by starting it dozens of times. We should start ours a hundred times by program.
8. **Memory of the card when other programs are open.** His PC has a browser and more running; the pass line must be measured so.
9. **One queue for his PC** with memory booking, before several sessions build at once.
10. **Saved games twice**, and never only in the browser's own store.

## What I could not open

- codeberg.org (The Forge's new home): refused. X posts: only through earlier search texts, so all BLITZWRECK, GARÚA and Far World figures are claims.
- Backyard's X post with the "15 hours", and its models and pictures (they are not in the source; I did not load the 13 GB game).
- Digital Foundry, Eurogamer, TechPowerUp, YouTube, Steam's shop pages: closed to me, so no test of a plain RX 6700 and no pictures-in-motion comparison.
- Team sizes of Hangar 13, NeoBards, Obsidian and Krafton: not found.
- Nothing foreign was started. All speeds are other people's measurements or reckoned.

## Sources

| Link | Date | Grade | What it proves |
|---|---|---|---|
| github.com/RezAIT00/backyard at 1a5aa20: README, unreal/Backyard/Config/DefaultEngine.ini, Source/Backyard/ByPlayer.cpp:159 and :275, ByCommon.cpp:154, ue_light.py, ue_post.py, scal.py, paint.py, hmats.py, export_area.py, docs/CREDITS.md | 26 Dec 2026 | O | All about Backyard; no licence for its code |
| github.com/RezAIT00/agent-demos at e10f51f: prompts/backyard-pov, new-york-unreal, hollowmere, standing-rain | Nov to Dec 2026 | O | The film behind it, New York, hours and costs |
| github.com/matthewthedude/rallybench at 1c97e5c: README, docs/light.md, probes.md, sun.md, outside.md | 27 Dec 2026 | O, W | Prepared light at film quality without an engine; laptop speed |
| github.com/seyoon-han/ignis at 44829e2: README lines 294 to 321, docs/SPEED.md, docs/STORES.md; discourse.threejs.org/t/99652 | 23 to 27 Dec 2026 | O, W | Trollvei on the RTX 5090; packaging; nothing tried on AMD |
| github.com/SamG-Coder/EnglandRPG at 2d4a622: README, docs/engineering/york.md, residency.md, docs/production/handover.md, tools/photo, tools/film | 27 Dec 2026 | O, W | Own engine: size, speed, faults |
| github.com/meshy-dev/ThreeRT at a1a03e4 | 27 Dec 2026 | O, W | Needs WebGPU, silent on Windows |
| github.com/penstic123-code/Threedog.js-Game-Engine at 4cc8ab0; discourse.threejs.org/t/99303 | 17 to 20 Dec 2026 | O, W | Direct3D 12 host with FSR 3, processor time |
| github.com/vibegameengine/megabrowser at 4d8d92e | 23 Dec 2026 | O | Trial version, MPL 2.0 |
| github.com/Leonxlnx/komorebi, github.com/Leonxlnx/Strada at 49c6e86 | 23 and 15 Dec 2026 | O (README) | WebGL 2 works with their own renderer |
| discourse.threejs.org/t/99850 (Montpellier) | 27 Dec 2026 | O, W | City from open data, speed on an RTX 2070 Super |
| github.com: turanszkij/WickedEngine f6e2196, o3de/o3de c72d584, godotengine/godot 1d0a6fe (CHANGELOG.md, BaseMaterial3D.xml, Viewport.xml), stride3d/stride 5dc2732, FlaxEngine/FlaxEngine 9967750, bevyengine/bevy 257d66e, gfx-rs/wgpu a0c9d51, google/filament e617d5e, DiligentGraphics 934e33d, ConfettiFX/The-Forge 8c36842, NVIDIA-RTX/NVRHI 648f745, Donut 6feeeb6, RTXCR README, bkaradzic/bgfx 9c4e632, floooh/sokol 62c0c4b, libsdl-org/SDL 1f7849b, GPUOpen Cauldron b92d559, FidelityFX-SDK 7539ae8 | up to 27 Dec 2026 | O | Terms, life, features of E4 |
| computerbase.de: mafia-the-old-country-benchmark-test.93833 (seite-2) | 12 Aug 2025 | O | Mafia on all cards, settings, memory |
| computerbase.de: gears-of-war-e-day-benchmark-test.99535 (seite-2 to -6) | 1 Oct 2026 | O | Gears on all cards, first start, memory |
| computerbase.de: silent-hill-f-benchmark-test.94412 (seite-2) | 24 Sep 2025 | O | Silent Hill f |
| computerbase.de: the-outer-worlds-2-benchmark-test.94713 (seite-2, -3) | 23 Oct 2025 | O | The Outer Worlds 2, with and without rays |
| computerbase.de: nvidia-geforce-rtx-5090-test.91081 (seite-3 to -5) | 23 Jan 2025 | O | Hellblade II, Silent Hill 2, Outlaws, F1 24, Dragon Age: ratios between the cards |
| forums.unrealengine.com/t/2887067, /2855017, /2856669, /2746708 | Aug to 24 Dec 2026 | O, W | One-person and AI games in Unreal, and what surprised them |
| Search summaries: Clair Obscur's team, Gears' budget, Hellblade II's team, Hangar 13's change of engine, Marathon's engine, Flax's royalty, RX 6700 against XT | seen 27 Dec 2026 | S | Only orders of size |

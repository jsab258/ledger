# A. Light: can a whole quarter have a full day of light without Unreal?

Helper A, 27 December 2026, started 12:22:51 UTC, ended 12:53:13 UTC.
Grades: **[O]** opened by me; **[S]** only from a search summary; **[W]** the maker's own measurement; **[E]** my estimate; **[M]** measured by us earlier (rules file, look2 notes).
Yardstick: the RX 6700 and the PlayStation 5 share the graphics family and the number of units, 36 [S]. What a PlayStation 5 does at 60 pictures a second is fair evidence for his PC. A PlayStation 4 has about a sixth of the power.

## The answer first

**Yes. The method exists outside Unreal, it has shipped in whole cities and at 60 pictures a second, and memory and time are known.** It is the family our own light table belongs to: work out beforehand how light travels, store it, and at play time only say how strong sun, sky and each lamp are.

| Who shipped it | What is stored | Memory | Time on the card | The same for our 0.248 square km |
|---|---|---|---|---|
| Assassin's Creed Syndicate (2015): Victorian London [O, slide 5] | finished light at 9 hours of the day, a point every metre | 9 GB for 6 square km, 3 days to work out | not stated | **372 MB on disk, 41 MB for each hour, 3 hours on Ubisoft's machines** |
| Assassin's Creed Unity (2014): Paris [O, same] | 4 hours, a point every half metre | 15 GB for 4 square km, 4 days | not stated | 930 MB, 6 hours |
| Assassin's Creed Shadows (2025): its 60-picture mode on PlayStation 5 and Xbox Series X [O, slides 5 and 7] | 33 states (11 hours, seasons), a point every 0.5 to 2 m, fine only where needed | 10 GB for 256 square km, 5 days | not stated | about 10 MB, but most of that map is country |
| Ghost of Tsushima (2020), PlayStation 4 [O, slides 23 to 50] | how much sky each point sees, and its bounce; hour and weather stay free | not stated | **56,064 points relit in 0.12 ms; a place with houses, 5,000 points, 0.06 ms; the sky itself 0.06 ms** | see below. **It has no bounced light from lamps** (its own list of limits, slide 60) |
| **Call of Duty: Modern Warfare (2019), 60 a second on PlayStation 4** [O, slides 91 to 127] | finished light, plus one stored share for every group of lamps that can be switched or shot out, and for every door, its strength being how far it stands open | not stated; working out takes 3.3 to 6.7 times as long as without | **132 groups all renewed in one picture 1.47 ms; "most of the time nothing changes, so it's free"** | we have 91 lamps and 64 rooms: by arithmetic about 0.25 ms on his card, and only when a lamp or door changes |
| The Division (2016): Manhattan, streets and rooms by one method, sun and lamps live [method O through an engineer of another studio, numbers S] | how light goes from about 56 patches to each point, points about 4 m apart; rooms and streets in separate volumes against leaks | 1.07 GB, 1,156,021 points, 3,932 blocks of 64 m | not found | **16.5 MB, 17,800 points, 6 minutes** |

**Honest reading.** The moving sun is proven by Tsushima and three Assassin's Creeds, switchable lamps and doors by Call of Duty, both together only by The Division. Our plan joins the first two; each half has a measured price on a machine six times weaker than his.

**Our plan for our size** (sum under A1): half-metre cells near the player, 2 m for the rest, a small box for each of 91 lamps and 64 rooms: **about 140 MB on the card, about 0.35 GB a quarter on disk before packing, 0.5 to 1 ms a picture [E]**. The time rests on Tsushima's figure: our 1.94 million cells would take a PlayStation 4 4.3 ms, his card 0.7 ms, for one complete renewal; spread over ten pictures 0.07 ms. The rest is reading. Our look2 street already does it on his card: 66 to 103 pictures a second, 84 while the hour is turning [M].

**What does not work:** our present table simply made bigger. Every cell of the quarter with 31 pieces of sky is 3.9 GB at one byte a number, 7.8 GB at two. If memory is ever short, Call of Duty packs this kind of light 44 to 1 (1.5 GB to 37 MB, about one byte a cell, read back with plain texture reads) [O, slides of 2021, 76].

**Live light at 60 also exists outside Unreal**, but only with ray hardware and so never in a browser: Doom: The Dark Ages, 60 a second on every machine, **2.05 ms on a PlayStation 5 at 1440p, 2.11 ms on the small Xbox Series S at 900p**, cleaning included, and the slides name no learned cleaner [O, slide 30]. His card has that hardware. It is the strongest reason to look again at "no traced light on the RX 6700" IF we ever build a program of our own.

**For light alone nothing forces Unreal.** Hardest for us: edges that stay still while he walks (A5), and car light in mist (A4).

**Where Unreal stays ahead:** nothing to work out beforehand; people, cars and moved furniture throw bounced light too. **Where it is not ahead on this PC:** 60 a second at its top settings (at High and enlarged it can hold 60, see A1), a picture without trails, a mirror with people in it.

## What three.js r188 (21 December) offers for our town

Read in the code at tag r188 (ef8cc643) [O]. Our build uses the old WebGLRenderer; "new" is the WebGPURenderer; the parts do not cross over. **No file states a cost in milliseconds for any of them.**

| Part | Needs | Cells and memory | Sun over 24 h | Missing for 620 x 400 m |
|---|---|---|---|---|
| **LightProbeGridVoxelBaker** (new in r188) | New renderer; draw passes, no compute; its WebGL 2 fallback I did not see proven | boxes at least 0.31 m for 620 m. 0.5 m: 104 MB, 207 more if anything glows; 1 m: 14 MB; the boxes again in main memory | **Yes.** `startBake()` reads sun and sky again without rebuilding the boxes, `step()` does a slice a picture | **No lamps** (one sun, sky, glowing surfaces). Walls thinner than a box swell. The 2 m grid (372,000 points, 21 MB) must be cut in two, with a seam |
| LightProbeGrid | New renderer | 56 bytes a point | by taking 6 tiny pictures a point again | one grid lights a pixel, no blending, no wall test: light leaks through 20 to 30 cm walls |
| LightProbeGridWebGL | **our renderer** | the same | yes, a few points a picture | the same leaks; one texture place a grid, so 64 rooms are impossible; half an hour to an hour for the quarter at 2 m [E] |
| VXGIVolume | WebGPU only | at most 256 boxes on the longest side: **2.4 m for the town**, 0.25 m for a 64 m street; 130 to 180 MB [my sum] | yes, live, lamps too | useless for a town, possible for one street |
| SSGINode | New renderer | the picture; 24, 32 or 96 samples a pixel | yes | knows only the screen: light goes when its lamp leaves the picture |
| SSRNode | New renderer | the picture | yes | the same |
| TAAUNode | New renderer | older pictures | - | smooths and enlarges; MSAA must be off |
| VolumetricLightingModel | both | a box, marched per pixel | **ignores the sun** (skips lights without a distance; the hall example fakes the sun with a far spot lamp) | no haze for a town |
| CSMShadowNode | New renderer (ours has CSM.js) | 3 maps | yes | no fade between maps unless switched on |
| webgpu_generator_city | New renderer | 270 x 180 x 200 m, 23,328 points every 7.5 m, boxes of 2 m | **Yes: slider 6 to 18 h, full new light in 9 pictures** | the best public proof that a town can follow the sun live; too coarse for doorways, no lamps |
| webgl_lightprobes_sponza | our renderer | one hall, 23 x 13 x 10 m | yes, sun sliders | one hall |
| webgpu_vxgi_sponza | WebGPU only | one hall | yes | one hall |
| webgpu_demo_hall | New renderer | three grids | no, fixed | one hall |
| webgpu_baking_lightprobes | New renderer | a 3 m room, 4,096 points, boxes of 4.7 cm, 512 rays | by baking again | a room |
| webgpu_baking_lightmap (LightMapper) | WebGPU only | light painted on surfaces, up to 4096 x 4096, second unwrap of every model | no | one finished light an hour; no lamps on and off |

**Judgement.** r188 is the first three.js in which a town's bounced light follows a moving sun, but without lamps, without rooms, in the renderer we do not use. The town at 2 m in half-metre boxes needs 143 million rays; at the city example's one million a picture that is 143 pictures, 2.4 seconds, 1 to 2 ms each on his card [E]. Our own table is the better base. The box tracer is worth copying as a TOOL: it could work the table out in minutes; our present way needs 68 s a street [M], about 3 hours a quarter [E].

---

## A1. Bounced light over a whole town through 24 hours

**1. Unreal gives.** Lumen: any lamp, any hour, no preparation. Epic: 8 ms at 1080p for 30 pictures a second (Epic), 4 ms for 60 (High) on consoles; Medium ("Lumen Lite") is for the Switch 2 and medium PCs, with screen reflections only [O, performance guide]. Ours: 2.6 ms of a 13.3 ms Epic frame drawn at only 1892 x 792 [M]. Limits by Epic: walls under 10 cm leak, without ray hardware the light scene ends at 200 m (800 at most), moving bodies are poorly covered [O, technical details]. 5.9 brings about 10 per cent on one kind of reflection and no new cost figure [O, release notes]. Two users show dark or bright trails behind moving things in 5.7.4 and 5.8.2 [O, Epic's forum].
**Unreal CAN hold 60 on nearly his card**, at High and enlarged: *Fortnite* with Lumen, RX 6700 XT, a Ryzen 9 7950X3D: 95 pictures a second at 1440p (slowest 1 per cent 82), 68 (60) at 4K drawn at 1080p; that is about 70 on his card at his size [E]. With everything at the top not even an RTX 4080 held 80 [O, ComputerBase, 19 April 2024].
Bar from other shipped games, PlayStation 5: *Assassin's Creed Shadows* at 60 with STORED light; its traced light costs 7.1 + 1.2 ms at 1440p, traced at a quarter of the pixels, and is kept for 30 pictures a second [O, slides 7, 132, 133]. *Doom: The Dark Ages* at 60 with traced light, 2.05 ms [O]. *Kingdom Come 2* at 60, 1080p enlarged, live light through boxes, no ray hardware [S].

**2. Best outside Unreal today.**
- **Shade, in @woosh/meep-engine 3.113.0** (npm, 26 December 2026) [O: `GPUScreenProbeGI.js`, `ProbeClipmapSettings.js`, `CHANGELOG.md`, licence; about 33,000 lines of light code, read in part]. The nearest thing to Lumen in a browser, and real code: rays from points on the screen, first through the depth picture, then through distance boxes (12.5 cm nearest, 896 m reach), then rings of points in the world (1 m nearest, 512 m reach); at most 131,072 rays a picture. Nothing baked, no ray hardware, sun and lamps live. WebGPU only. On an **AMD RDNA 2 unit inside a processor** (2 units against our 36), 1920 x 1080: 2.7 + 2.2 + 0.8 ms for the rays [W]; for his card at our size 1 to 3 ms [E]. It also has a baked form: 324,674 points, 20 MB, 267 s to work out on an RTX 4090, about 0.1 ms to read on the maker's machine [O, forum posts 146 and 151, W]. **Terms: proprietary.** Free while the project has raised and earned less than 50,000 US dollars each; above that one payment a project; a game may ship it; the source may be read, not passed on.
- **three-advanced-techniques 0.3.0** (Marco Fugaro, MIT, 5a1645b0, 14 December 2026) [O: `PrecomputedRadiosity.js`, 1,332 lines]. The Division's idea for single models: how light passes between up to 32,768 patches is stored once, then any lamp bounces live; a picture in which nothing changes costs nothing. WebGPU only, per model, no speed given. May be sold.
- **Our own table** (look2) [M]. Proven for one street, never for two.
- Put aside after reading. *Brixelizer GI* 1.0.1 (AMD, MIT, own program): **neither its docs folder nor AMD's page holds a cost table** [O]; about 270 MB by its constants [E]; learns light only from the last picture. *surface-cascades* (Bevy, MIT or Apache, 5b119e92, 26 December): 46 ms of light for its city at 1280 x 800 on an Apple M5 [O, W]. *Flax* (99677504, 22 December): true Lumen-like code without ray hardware, own engine, 4 per cent above 250,000 dollars a quarter [O code, S terms]. *Godot 4.9 dev* (1d0a6fe9): SDFGI and VoxelGI, no HDDGI [O]. *AMD's own light, GI-1.0 (Capsaicin, MIT)*: ray hardware; 1.9 to 3.1 ms at 1080p on an RX 6900 XT, twice his card; Lumen without ray hardware took 2.6 ms there [O, paper, table 1 and figure 21]. *Bevy Solari*, *O3DE* grids: ray hardware too. *Wicked Engine* (MIT): boxes, probes, surfels, no speeds given [O]. *Filament*: no live bounced light found. *speedball-gi 0.8.0*: refuses our renderer [O]. *EnglandRPG* (own engine, Rust and Vulkan, MIT, 2d4a622, 27 December; York with 110 people): every light path is traced; 19 ms a picture on an RTX 5080, drawn at 1707 x 960 and enlarged, 7.4 to 8.4 GB on the card, NVIDIA only [O: `docs/engineering/residency.md`, `transport.md`, W]. By its design page even what the camera sees is found with rays, so without them no renderer is left to put stored light into: nothing to take for his card.

**3. What a player would notice.** One street that looks right, and a next one that is flat, too dark or glowing. At night, lamps that do not colour the wall beside them look stuck on.

**4. How we close it: write it, on our renderer.** Two to three weeks of sessions [E].
- *Town, 2 m cells, always there*: 310 x 200 x 6 = 372,000 cells x 60 bytes = 22 MB.
- *Fine, half a metre, 128 x 128 x 12 m round the player, moving with him*: 1.57 million cells = 94 MB. On disk only cells near surfaces: about 0.35 GB a quarter [E].
- *The 60 bytes*: 9 numbers for which part of the sky the cell sees (Tsushima's way) in place of 31 pieces, 3 for the sky's bounce, 48 for the sun's bounce in colour at 16 places of the sun, blended (the Assassin's Creed way, which ships with 9 to 11 hours). With the main direction of each bounce as well: 108 bytes, 230 MB in all.
- *Lamps, Call of Duty's way*: each of the 91 gets its own box of bounced light, 16 x 16 x 8 m at half a metre = 49 kB, worked out once in a neutral colour, with ONE number for its strength. All 4.5 MB. When one changes, its share is added into ONE lamp layer of the table (8 MB more), so a pixel makes one read however many lamps there are; no change, no cost. When a lamp goes on, people must take the new light at once, not slowly: their slide 128 warns that a slow blend is "very distracting".
- *Rooms*: 4 x 5 x 2.6 m at a third of a metre in today's form, 134 kB; 64 rooms 8.6 MB. Window and door are their suns; the door's strength is how far it stands open, as in Call of Duty.
- *Leaks, solved by Tsushima for thin-walled houses* [O, slides 51 and 52]: every point is marked indoors or outdoors, every surface carries a number from 0 to 1 that says which kind it reads; a doorway blends. Cones, planes and small shadow maps had all failed them.
- **Memory together about 140 MB** of 10 GB (22 + 94 + 4.5 + 8 + 8.6; about 210 MB with today's 31 pieces and a window of only 96 m).
- **Time [E]**: 6 reads a pixel, 12 where the fine and the coarse table meet; 12 for all 4.95 million pixels is 0.7 ms at a quarter of the card's rated speed; plus 0.07 ms for renewal. Together 0.5 to 1 ms. (Far Cry 3, 2012, the ancestor of The Division's way: reading in under half a millisecond [S, machine not named in the summary].)
- *Not covered*: people, cars and moved furniture throw no bounced light; shade under them hides it (n8ao, A5). A headlamp's bounce: one weak lamp where the beam lands.
- *The best possible, even slow*: Shade's live way, 1 to 3 ms, with a change to WebGPU; two to three months if we write our own. Or id's way in a program of our own, about 2.8 ms at our size [2.05 ms x 1.34 more pixels].

**5. Smallest test on his PC.** Two neighbouring streets and four rooms, walked at 7, 12, 18 and 22 h, lamps switching. 8 to 10 hours of a session. Pass: under 250 MB; under 1.0 ms; no step above 2 per cent brightness where the streets meet; no wall glowing from behind; the pair worked out in under 10 minutes.

**6. How sure.** High that the method carries seven quarters: six shipped games, three of them whole cities. Middle on our milliseconds until measured in WebGL. A leak or seam we cannot remove would change my mind, or a wish for walls that fall.

**7. Not named.**
- WebGL gives one surface 16 textures and our ground has none left [M]. Town, lamps and rooms must share ONE atlas, or this fails for a reason that has nothing to do with light.
- Every change to a building means working its street out again, so the tool must be fast and run by itself.
- Each new switch in a material adds to the 268 s first start. Lamps and rooms must be numbers in a table, never shader variants.

---

## A2. Shadows sharp near and far, sun and many lamps

**1. Unreal gives.** Virtual shadow maps, 16,384 dots a level; MegaLights, hundreds of shadowed lamps at a steady price. Ours: shadows 0.9 ms by day, **3.7 ms at night**; with Nanite 1.1 to 1.5 GB more memory [M]. MegaLights **needs ray hardware** [O, Epic's page] and costs **5.5 ms on a PlayStation 5 at 1080p** with 941 lamps in view, light and shadow together [O, slides]; at our 2.4 times as many pixels about 13 ms [E]. Epic itself advises virtual shadow maps, not MegaLights, for a strong sun [O].
Bar: *Gears of War: E-Day* (6 October 2026, Unreal with MegaLights), Xbox Series X, 60 a second, drawn at about **936p** and enlarged; hundreds of shadowed lamps where there were three [S].

**2. Best outside Unreal today.**
- **Sundial** (MIT, 124a4fde, 7 December 2026) [O: README, limits, bench table]. A true paged sun shadow for three.js: finest dot 7.8 mm, 64 MB plus 64 MB for what stands still. Whole picture at 1600 x 900 on an RTX 5060, village: no shadow 1.08 ms, three plain maps 2.96, Sundial 2.56 [W]. WebGPU only, sun only, no AMD figure.
- **Shade's virtual shadow map** [O: `playground/vsm/README.md`]. Whole picture 0.78 to 1.08 ms against 1.27 to 1.31 with three plain maps, RTX 4090, 1600 x 900 [W]. Any turn of the sun throws every page away. Terms as in A1.
- **three.js** has no virtual shadow map, neither in r188 nor in today's newest code [O]. For our renderer: `CSM.js`, and `shadow.autoUpdate = false`, which keeps a map until we ask for a new one [O].

**3. What a player would notice.** Stair steps or crawling edges on the pavement at his feet; at night, lamps shining through people and cars.

**4. How we close it: write it, on our renderer.** One to two weeks.
- *Sun, town*: one still map of the whole quarter, 8192 x 8192 = 7.6 cm a dot, 134 MB; two for a soft change, 268 MB. Drawn again in 16 tiles, one a picture. Were a game day 48 minutes long, the shadow edge of a 10 m house would move 4 cm a second, so a new map every 2 seconds is enough.
- *Sun, near*: 2048 dots over 20 m, 1 cm a dot, every picture, with people and cars.
- *Lamps*: 91 still maps of 512 x 512 in one atlas, 52 MB, drawn once; people and cars go only into the nearest 4 to 8.
- *Time [E]*: day 0.5 to 0.9 ms, night 0.8 to 1.5 ms on the card. **The real price is the processor**: 8 lamps x 20 people is 160 more draws a picture from JavaScript.

**5. Smallest test.** Quay Street from dusk to night, 12 lamps, 8 people, one car. 6 hours. Pass: under 1.0 ms by day and 1.5 by night on the card, under 1 ms on the processor; no crawling edge while the sun moves; no light through a body.

**6. How sure.** High. Many moving lamps (ten cars at night) would change it: then only the two nearest cars throw shadows.

**7. Not named.** A moving sun is the enemy of every stored shadow, Unreal's too: "Any light movement or rotation will invalidate all cached pages for that light" [O, Epic's page]. Move it in small steps, never a little every picture.

---

## A3. Mirrors and wet ground

**1. Unreal gives.** Lumen reflections. Epic: "Hardware Ray Tracing is the only way to achieve high quality mirror reflections"; moving bodies cost extra there and are thinly covered without it; at Medium there are only screen reflections [O]. The ray scene cost us +3.6 ms at 1280 x 720 before one mirror was drawn [M]. **So Unreal does not give this game a real mirror with people for free either.**
Bar: *Hitman 3*, Xbox Series X at native 4K and 60, PlayStation 5 at 1800p and 60, mirrors that show everybody by drawing the room a second time, no rays [S]. *Red Dead Redemption 2* mixes the same trick with screen reflections and stored pictures for its water [O, slide 71]. *Spider-Man 2*, PlayStation 5, 60 at 1008p to 1440p with traced reflections [S].

**2. Best outside Unreal today.**
- **Drawing the scene again from behind the mirror**: three.js `Reflector.js`, made for our renderer [O]. Exact, with people, no grain. look2 already has small mirrored pictures for puddles and a shop window [M].
- **three-advanced-techniques `SSRNode.js`** (MIT, 1,820 lines) [O]. The best screen reflections I found: finds the hit in one step on flat things, still when the camera is still, streaks on wet ground, no seam at a puddle's rim. WebGPU only, no speed given.
- **Shade SSR** [O: changelog]: 6.9 ms on the AMD unit inside a processor at 1258 x 622 [W].

**3. What a player would notice.** Wet ground is the harbour's face at night. Lamps must stand in it as long streaks and people must be in it. A mirror without the hero is laughed at.

**4. How we close it: write it with what we have.** One to two weeks.
- *Street*: our streets are flat, so ONE mirrored picture at half size serves every puddle; blur it with roughness and distance. 2 to 3 ms, only when wet [E: our quarter draws in 8 to 9 ms at full size; a quarter of the pixels, fewer things].
- *Shop windows, car paint*: a stored picture of each stretch of street, bent to its walls and lit by the hour (Tsushima keeps 235 and relights one a picture, up to 128 in use [O, slide 61]); the mirrored picture where it fits.
- *Room mirror*: draw the room again, only inside the frame of the mirror; about 0.6 ms a near person [M] plus the room.
- Nothing is lost past the edge of the screen, which is where screen reflections and cheap Lumen fail.

**5. Smallest test.** One wet street at night, 8 people, 6 lamps; one room with a mirror. 5 hours. Pass: under 3.0 ms added in the street, 1.5 in the room; feet touch their reflections; nothing vanishes when the camera turns.

**6. How sure.** High on the look, middle on the cost. Sloping streets would change it: every slope is a mirror of its own.

**7. Not named.** r188 has removed `SSRPass`, the only screen reflections for our renderer [O: commit 89e7b95].

---

## A4. Rain, haze, smoke, fire, wet and dry

**1. Unreal gives.** Volumetric fog that takes sun, lamps and Lumen: 1 ms on a PlayStation 4 at High, 3 ms on a GTX 970 at Epic, off at Low and Medium [O, Epic's page]. Niagara for rain and sparks; heterogeneous volumes for thick smoke (no cost found).
Bar, all with their own engines: *Red Dead Redemption 2*, PlayStation 4: haze box 160 x 88 x 64 cells, up to 160 m, 0.87 ms; the march behind it for clouds and far fog 1.5 ms [O, slides on volumes and 57]. *Ghost of Tsushima*, PlayStation 4: haze with many lamps 0.5 ms [O, slide 103]. ***007 First Light* (2026), thick lit smoke and fire: 0.64, 0.78 and 1.97 ms in three scenes on an RX 6700 XT at 1080p** [O, slide 107], the closest published figure to his card in this whole study; at our size about 1.8 to 5.5 ms on his card [E].

**2. Best outside Unreal today.**
- **Shade's fog** [O: `playground/volumetrics_froxel/README.md`, changelog]. A box of cells before the camera, lit by the sun, by 130 lamps with shadows in its test page, and by bounced light. Sun and lamp part 0.05 ms on an RTX 4090 at 1898 x 926; bounced light 0.94 ms on the AMD unit inside a processor [W]. WebGPU, terms as in A1.
- **three.js, today's newest code, not in r188: `VolumetricParticles`** [O: `VolumetricParticlesPassNode.js`]. Smoke and fire as one true volume made of particles, shadowed for the main lamp and in part for the next four. New renderer only, no speed given. `webgpu_volume_fire`: a fire worked out in 2 million cells, WebGPU only [O].
- **For our renderer**: three-good-godrays 0.12.2 (free to sell; beams through the shadow map; three below 0.188) [O]. @takram/three-clouds 0.7.6 with three-atmosphere 0.19.1 (marked MIT, no licence file in the package): real clouds, 60 a second at 4K Ultra on an RTX 4090, 92 to 95 at High on an M3 Max [O, W]; no AMD figure.

**3. What a player would notice.** Without haze the harbour is a cut-out and a lamp in mist looks dead. Rain that falls through an awning, or a street dry the second the rain stops, is seen at once.

**4. How we close it: write it.** Two weeks.
- *Haze and car light*: 160 x 90 x 64 = 0.92 million cells, 15 MB with last picture's, laid out in one flat picture so it costs ONE texture place. It reads the light table and the shadow maps we have. Red Dead's 0.87 ms is 0.15 ms on his card by arithmetic; without compute I say 0.3 to 0.6 ms [E].
- *Chimney smoke, breath, steam*: flat pictures lit from six sides, the usual trade way [S]; they take the hour's sun and any lamp. Nearly free until they fill the screen.
- *Fire*: a film loop with the same six sides, one flickering lamp and its box from A1.
- *Rain*: look2 has rain, wet stone and puddles [M]. Add one height picture from above (2048 x 2048, 8 MB, drawn once): it stops rain, wetness and drops under every roof. three's rain example and Tsushima do exactly this [O].
- *Wet and dry*: one number a street for water, one a material for thirst; wet is darker and smoother, joints and kerb dry last. No cost on the card.
- *Best possible, even slow*: 007's way, true smoke volumes; compute, so WebGPU or an own program.

**5. Smallest test.** Evening mist, 12 lamps, a car coming towards us, one chimney, rain starting and stopping. 8 hours. Pass: under 0.8 ms for haze; no grain and no steps in the beam; dry under the awning; 10 minutes to dry, kerb last.

**6. How sure.** High for haze and rain, middle for smoke close by. Car light in mist is where we have failed so far: look2's bonnet still shows a milky patch at noon [M].

**7. Not named.** Dark evening mist shows steps of colour on an 8-bit picture: a grain of noise at the very end removes them.

---

## A5. Brightness, film curve, bloom, depth, motion blur, clean edges

**1. Unreal gives.** All in one chain that works on the first day; enlarging and finishing 3.3 ms of our Epic frame [M]. TSR keeps wires steadier than anything we have; its price is softness and smears behind moving things [S]. Lumen does not work with forward drawing [O], so Lumen and four samples an edge exclude each other.
Bar: *Gran Turismo 7*, PlayStation 5, 60 a second; its film curve is published as source code [O: link and port in Shade's `chunk_tonemap_gt7_sdr_reference.js`; its licence not opened]. *Ghost of Tsushima*: dim rooms up to ten stops darker than the street, both readable, by brightening parts of the picture; 0.25 ms on a PlayStation 4 at 1080p [O].

**2. Best outside Unreal today.**
- **postprocessing 6.39.6** (1 November 2026, Zlib, may be sold) [O: class list, licence]. For our renderer: SMAA, FXAA, good bloom, depth blur, film curves, colour tables, brightness that adapts. **No smoothing over time, no motion blur.** Needs three from 0.168 to below 0.188.
- **n8ao 2.1.2** (17 December 2026, CC0) [O: README]. Contact shade for our renderer, now with a small learned cleaner; the one thing the light table cannot give, shade under people and cars. No AMD figure.
- **three.js r188**: smoothing over time, enlarging, motion blur, screen bloom: new renderer only [O]. *realism-effects*, once the way for ours, is dead since May 2023 [O].

**3. What a player would notice.** Crawling telephone wires, railings and wet setts at every step he takes. Nothing else in this list is seen as often.

**4. How we close it: write it on our renderer.** One to two weeks. Cure the cause first, then smooth.
- *Wires, railings, aerials*: never drawn thinner than one pixel; when they should be thinner they fade instead. A few lines in the vertex shader, no cost. The most useful single trick here.
- *Setts*: put the roughness of the small bumps into the smaller copies of the roughness picture. three.js widens roughness only for the shape's own normal, not for the picture of bumps [O: `lights_physical_fragment.glsl.js`, first lines]. No cost.
- *Four samples an edge (MSAA)*: possible because our renderer lights while it draws. 238 MB at our size, 1 to 2 ms [E].
- *Smoothing over time*: shake the camera, keep the last picture, move it by the motion of every point. 0.5 to 0.8 ms [E]. three's `VelocityShader.js` is still there for us but **uses this picture's bones for the last picture too** [O], so arms and legs get wrong motion and smear. We must keep the last bones.
- *Brightness*: our film curve is already fitted to the owner's photographs [M]; add slow eye adaptation and Tsushima's local brightening for a room with an open door. Bloom: take it. Depth blur: talk scenes only. Motion blur: weak, off by default.
- Together about 1.5 to 2.5 ms, against 3.3 in our Unreal frame.

**5. Smallest test.** Walk past railings, wires and wet setts by day and by night, 20 seconds of film each with and without. 6 hours. Pass: under 2.0 ms; three fresh judges see no crawl; no ghost behind a waving arm.

**6. How sure.** High for wires and setts, middle for the smoothing over time: here Unreal's years show most. If the enlarger topic finds a good one, it replaces this step.

**7. Not named.**
- **three.js is taking our renderer's tools away.** r188 removed `GTAOPass`, `SAOPass`, `SSAOPass`, `SSRPass`, `TAARenderPass` and the drawing of `LightProbe` [O: commits 54db591, 89e7b95, 341caf6, ac80d9e]; postprocessing and three-good-godrays do not accept r188 today. **Freeze three at 0.187** and keep our own copies; for a game sold in 2027 that is no loss.
- The new renderer would bring Sundial, good screen reflections, smoothing and smoke at once, but every shader of ours (ground, skin, hair, sky) must be written again, and nobody has published its speed on an AMD card like his. No light gap here forces it.

---

## Order and sum

1. Town table with lamps and rooms (A1): everything else reads it. 2. Wires and setts (A5): two days, seen at every step. 3. Still town shadow and lamp atlas (A2). 4. Haze (A4), mirrored street (A3), smoothing over time (A5).

On his card at full size [E]: wet night, worst case, light 1.0 + shadows 1.5 + haze 0.6 + mirror 3.0 + finish 2.5 = **8.6 ms**. Dry day 1.0 + 0.9 + 0.4 + 2.5 = **4.8 ms**.

**With people it does not fit at full size.** The quarter without people already takes 8 to 9 ms, a near person 0.6 [M]. Wet night: 8.5 + 8.6 = 17 ms before the first person, against 16.7. Drawn at 1920 x 1080 and enlarged, as our people test was, quarter and light together shrink to about 9 ms on a wet night and 7 on a dry day [E: four fifths of the cost follows the pixels; a little is counted twice]. That leaves room for about 12 near people in the rain and 16 on a dry day, not twenty. So the enlarger is a must for us, as it is for Unreal (13.3 ms drawn at 1892 x 792, without a crowd [M]). If something has to go, the mirrored street goes first: 3 ms, replaced by the stored picture and lamps as streaks. The processor's share is not in these sums.

## What I could not open or find

The Division's own slides (both hosts refused): its milliseconds are missing and its numbers stay [S]. Digital Foundry and Marco Fugaro's article. No speed on a desktop AMD card of the RX 6000 class for Shade, Sundial, any r188 part, n8ao, the clouds or any stored light in a browser. The only such figures in the whole topic: 007's smoke (RX 6700 XT), AMD's own light (RX 6900 XT) and Fortnite (RX 6700 XT).

## Sources

| Source | Date | Grade | What it proves |
|---|---|---|---|
| advances.realtimerendering.com/s2020/Sloan-Sig20_V20_crop.pptx (Activision, "Precomputed Lighting Advances in Call of Duty: Modern Warfare") | Aug 2020 | O | switchable lamps and doors in stored light, 132 groups in 1.47 ms on a PlayStation 4, in a 60-a-second game |
| advances.realtimerendering.com/s2021/jpatry_advances2021.pdf (Sucker Punch) | Aug 2021 | O | Tsushima: what is stored, 0.06 and 0.12 ms on a PlayStation 4, the indoor mask against leaks, no bounce from lamps, haze 0.5 ms, 235 relit reflections |
| advances.realtimerendering.com/s2025, "Raytracing the world of Assassin's Creed Shadows" (PDF) | Aug 2025 | O | memory and working-out time of stored light in four games; which modes use it; traced light 7.12 + 1.24 ms on a PlayStation 5 |
| github.com/insomniacgames/insomniacgames.github.io, 12d225f, 0x00/bsprentall/GI - The Division.html | May 2017 | O | The Division's method as read by an engine programmer of Insomniac; Insomniac itself uses denser light worked out beforehand |
| The Division, GDC 2016, and Far Cry 3, GDC 2012 (Nikolay Stefanov), search summaries | 2012, 2016 | S | 1.07 GB, 1,156,021 points, 3,932 blocks, 5 to 6 s a block; reading under half a millisecond |
| advances.realtimerendering.com/s2021, Silvennoinen (Activision), slides 2 and 76 | Aug 2021 | O | the same kind of light packed 44 to 1; 60 a second demanded on all machines |
| advances.realtimerendering.com/s2025/content/SOUSA_SIGGRAPH_2025_Final.pdf (id Software) | Aug 2025 | O | live light with ray hardware 2.05 ms at 1440p on a PlayStation 5, 60 a second |
| advances.realtimerendering.com/s2025/content/MegaLights_Stochastic_Direct_Lighting_2025.pdf (Epic) | Aug 2025 | O | MegaLights 5.51 ms at 1080p on a PlayStation 5, 941 lamps |
| advances.realtimerendering.com/s2019/slides_public_release.pptx (Fabian Bauer, Rockstar) | Aug 2019 | O | Red Dead 2: haze cells 160 x 88 x 64 and their milliseconds on a PlayStation 4; mix of reflections |
| advances.realtimerendering.com/s2026/content/AlexanderMueller_Smolder_Siggraph26.pdf | Jul 2026 | O | true smoke on an RX 6700 XT: 0.64 to 1.97 ms at 1080p |
| dev.epicgames.com: Lumen Performance Guide; Lumen Technical Details; MegaLights; Virtual Shadow Maps; Volumetric Fog; 5.9 Release Notes | read 27 Dec 2026 | O | budgets 8 and 4 ms, limits without ray hardware, sun clears every shadow page, fog costs, 5.9 changes |
| forums.unrealengine.com, thread 2717636 on Lumen trails | 2026 | O, W | two users, 5.7.4 and 5.8.2 |
| computerbase.de, "Fortnite im Benchmark-Test" | 19 Apr 2024 | O | Lumen at High on an RX 6700 XT: 95 at 1440p, 68 at 4K, both enlarged |
| arxiv.org/abs/2310.19855 (AMD, GI-1.0) | Oct 2023 | O | 1.9 to 3.1 ms at 1080p on an RX 6900 XT with ray hardware |
| github.com/mrdoob/three.js, tags r187, r188 (ef8cc643), newest 9f751867 | Oct to 27 Dec 2026 | O | the table of r188 parts; what was removed; the wrong bones in VelocityShader; VolumetricParticles |
| npm @woosh/meep-engine 3.113.0 (Shade) | 26 Dec 2026 | O, speeds W | live light, fog, shadows in WebGPU; AMD figures of a small unit; proprietary terms |
| discourse.threejs.org/t/66969, posts 146 and 151 | Feb 2026 | O, W | stored light: 324,674 points in 20 MB, 267 s on an RTX 4090 |
| github.com/marcofugaro/three-advanced-techniques, 5a1645b0 | 14 Dec 2026 | O | light carried between patches live; best screen reflections; MIT |
| github.com/SamG-Coder/EnglandRPG, 2d4a622 | 27 Dec 2026 | O, speeds W | a town with every light path traced: 19 ms on an RTX 5080; NVIDIA only; MIT |
| github.com/increasinglyHuman/poqpoq-sundial, 124a4fde | 7 Dec 2026 | O, speeds W | paged sun shadow for three.js; WebGPU only; MIT |
| github.com/aevyrie, surface-cascades, 5b119e92 | 26 Dec 2026 | O, speeds W | 46 ms of light for a city on an Apple M5 |
| GPUOpen FidelityFX SDK 1.1.4 (docs/techniques/brixelizer-gi.md) and gpuopen.com/manuals/fidelityfx_sdk/techniques/brixelizer-gi | May 2025, read 27 Dec 2026 | O | how it works, MIT, no cost table |
| github.com: godotengine/godot 1d0a6fe9; FlaxEngine 99677504; turanszkij/WickedEngine f6e2196b; Capsaicin 914b9159; bevy 257d66e4; o3de c72d584e; filament e617d5e7 | Nov to Dec 2026 | O (Godot and Flax: code; the others: file and feature lists) | what other free engines have and lack |
| npm postprocessing 6.39.6; n8ao 2.1.2; three-good-godrays 0.12.2; @takram/three-clouds 0.7.6, three-atmosphere 0.19.1; realism-effects 1.1.2; speedball-gi 0.8.0 | May 2023 to Dec 2026 | O, speeds W | what exists for our renderer, its terms, and that two of them refuse r188 |
| CryEngine manual on SVOGI; reports on Kingdom Come 2 on consoles | 2015 to 2025 | S | live light through boxes without ray hardware; 60 a second on a PlayStation 5 |
| Reports on Gears of War: E-Day, Hitman 3, Spider-Man 2 | Jan 2021 to Oct 2026 | S | 936p at 60 with MegaLights; mirrors without rays at 60; traced reflections at 60 |
| Unity's page on six-way smoke; Flax terms; RX 6700 against PlayStation 5 | 2026 | S | trade method for smoke; royalty; same 36 units |

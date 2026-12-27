# C. Many people, fine detail, loading, memory, standstills (helper C)

Started Sun Dec 27 12:39:15 UTC 2026. EARLY SAVE; parts marked "open" are still being filled.

Grades: [O] opened by me; [S] only a search summary; [W] the maker's word; [est] my own estimate, with the way I reached it.

## C1. Crowds: twenty near him, sixty in view

**1. Unreal gives**
- The two new plugins of 5.9 do not decide anything for us. "Mass Characters" (Experimental) is about *replicated*, that is multiplayer, characters: a few most important people are full Pawns, the rest are Mass entities drawn as instanced skinned meshes. "Mass Animation and Movement" (Experimental) brings layered animation and blend spaces to those instanced people. Neither has a number beside it. [O release notes 5.9, ue59.txt l.104-110 and 125-141; O forum 2852864, 9 Nov 2026]
- The tool that would matter is MetaHuman Crowds, also Experimental ("use caution when shipping"). What it does to people is the honest part: strands become hair cards, no hair movement, the finest levels are thrown away, people far off get no correctives. The main control is the greatest number of people per level: "you might allow 10 full-quality actors at close range but hundreds of instanced characters at a distance". [O two documentation pages]
- Epic's own animation programmer (1 May 2026): skeletal meshes "wasn't really designed to run at this kind of scale (ie. 100+ mesh components on screen)"; the City Sample ran about 8 full people and drew the rest as vertex-animated still meshes. [O forum 2728166]
- Speeds by users: 30 MetaHumans in one hall, UE 5.8, RTX 4070: 13.0 ms by day at Epic settings (resolution not given); before the repair the sun's shadows alone took 11.4 of 23.9 ms. [O forum 2880242, 10 Dec 2026]. No AMD figure exists except our own: 0.31 to 0.36 ms for one MetaHuman at 3.5 m, 0.63 ms for three.
- Known faults of the crowd path: animation tracks never freed, so card memory grows with every wave of people (5.8, forum 2742508); people frozen in the reference pose (2743519); a crash in 5.9 (2856855); white untextured heads (2745480). [O]
- **The bar, shipped:** Kingdom Come: Deliverance 2, not Unreal. Kuttenberg holds about 1,400 people at 60 pictures a second on PC; the best level is given to **70 visible people up to 150 m**, a middle one to 400 people or 600 m, the rest exists only as numbers. The first game had 600 people at 30 pictures. [S: talk of Petr Smrcek, GDC 10 March 2026; the slides were refused to me]. Assassin's Creed Unity: about 10,000 on screen, of which only 40 think fully and 120 have the good model. [S]

**2. Best outside Unreal today**
- **three.js pull request 35693** (Sturrock, head 8fa0413, 17 Dec 2026, MIT). Opened: MeshletDrawingPipeline.js of the branch and its example. Bones go to the card once a picture into one shared buffer; every pass pulls and skins the vertices itself; people are culled as whole figures; one level of detail for the whole figure; morph targets and the previous pose (for motion vectors) work. NOT in r188 and not in dev on 27 December. r188 itself still refuses people in this path (`object.isSkinnedMesh === true ... return false`, l.670). WebGPU renderer only. The example copies SIX models up to 1,024 times; poses are still worked out by the processor. The 29.3 to 7.0 ms figure is only the author's X post, machine not named. [O code, S number]
- **null3d** (de29dda, 26 Dec 2026, MIT or Apache-2.0; Rust and WASM on workers). Opened: README, the benchmark tables and five decision records. 500 walking figures with shadows: 1.32 ms of processor time against **44.83 ms for three.js** on the same MacBook Pro, Chrome 156. That is the important number: three.js loses its time with people on the PROCESSOR, about 0.09 ms a person. Its own tests say skinning in the vertex shader of each pass beats skinning once in compute (compute saved at most 4.3 per cent). Far people get a new pose only every second or fourth picture. Graphic style, simple figures; no AMD desktop figure. [O]
- **Actors** by ArndRosemeier (225c6ed, 25 Dec 2026, MIT; bodies from MakeHuman/MPFB2, CC0; 64 hairstyles, some CC-BY, so names must be credited). About 1,000 body and face sliders, for three.js. It is no crowd renderer, but a free source of many DIFFERENT middle and far people. [O README]
- Nobody, anywhere I could look, shows sixty different, well-made people in a browser at 60 pictures a second. The nearest are copies of a handful.

**3. What a player would notice**
Today twenty people near him cost about 12 ms on top of the street: the harbour either stays half empty or falls to 40 to 45 pictures a second exactly when something happens there.

**4. How we close it: write it; no new engine needed**

What the numbers say [est, from our own 0.6 ms and screen size at 3440 x 1440 with a 45 degree view]:

| Distance | Person on screen | People at once | Triangles each | Cost each | Together |
|---|---|---|---|---|---|
| to 6 m | 520 to 1,000 pixels tall | 4 | 40,000 to 60,000 and real hair | 0.6 ms (measured) | 2.4 ms |
| 6 to 20 m | 155 to 520 | 16 | 10,000, hair cards | 0.12 to 0.15 | 2.2 ms |
| 20 to 150 m | 20 to 155 | 40 | 1,500 to 3,000, then a picture card | 0.02 to 0.03 | 1.0 ms |
| **Sum** | | 60 | | | **5.6 ms** instead of 12 (near) + about 6 (far) |

- The cut that brings most is levels of detail with a fixed number per level: it takes the near group from 12 to about 4.6 ms. Second: shadows from the next coarser level (a person is drawn three to five times per picture: colour with motion, two to three shadow slices, sometimes depth). Third: the processor. By null3d's figure 60 people cost three.js about 5 ms on a fast Mac, so rather 7 on the Ryzen; new poses only every second picture (middle) or fourth (far) and one or two draws a person instead of six bring that under 2 ms.
- Memory [est, BC7 with mip levels: 2048 square 5.6 MB, 1024 1.4 MB, 512 0.35 MB]: at most 8 near people loaded at 26 to 48 MB (our own measured range) = 200 to 380 MB; middle, 6 pictures at 1024 = 8 MB, 25 people = 210 MB; far, 3 pictures at 512 = 1 MB, all 119 = 125 MB; shapes for all 119 in middle and far 45 MB. **About 600 to 750 MB**, against 4.8 GB if all 119 stood ready at full quality. So the near version of a person must be fetched when he comes within about 20 m.
- Work: a chain of levels per person made in Blender (batch script), a ruler that hands out the levels, half-rate poses, merged parts: about two to three weeks for AI sessions, most of it checking that nobody sees the change of level.

**5. Smallest test on his PC**: the stress test of 28 December gives the first line. Then one evening (4 hours): the same twenty near people, 4 at full, 16 at a 10,000-triangle level with coarse shadows; 40 more at 2,000. Pass: people together at most 6 ms on the card and 3 ms on the processor at 3440 x 1440, slowest picture under 25 ms.

**6. How sure**: high that levels are the biggest cut; middle on the 0.12 to 0.15 ms of a middle person (would change with the stress test: if 0.6 ms is mostly hair or shading, the middle level is cheaper still; if it is mostly processor time, half-rate poses come first).

**7. Gaps not named**: (a) sixty people also need sixty different WAYS of walking and standing; copies of one walk are what gives browser crowds away. (b) The change of level on a face at 6 m is visible if hair changes from strands to cards; it must be hidden by a slow cross-fade. (c) three.js picks levels per object by distance only; nothing hands out a fixed number of best places.

## C2. Fine detail near and far (what Nanite is for)

**1. Unreal gives**
- Nanite: any number of triangles, the shape chosen cluster by cluster. 5.9 makes culling faster and the compute shading exports 5 to 20 per cent faster; the rest is repairs. [O release notes 5.9, l.4011-4066]
- For OUR street it lost: +0.7 ms, and with virtual shadows 1.1 to 1.5 GB more memory (our own measurement). A brick house is flat; its detail sits in the surface, not in the outline.

**2. Best outside Unreal today**
- **three.js r188 MeshletDrawingPipeline** (ef8cc643, 21 Dec 2026, MIT). Opened: MeshletDrawingPipeline.js (6,719 lines), MeshletGeometryUtils.js, VisibilityBufferDrawingPipeline.js. What it really does: groups of 64 triangles made by meshoptimizer, six fixed levels, a true seamless hierarchy (DAG) only when asked for; compute shaders cull objects and groups (edge of the picture, back side, hidden behind others in two passes; shadow passes are not culled for "hidden"); then the ORDINARY hardware rasterizer draws, one indirect draw per material. WebGPU only, marked experimental. **Nothing is streamed**: all levels lie in memory. It refuses: transparent, displaced, flat-shaded, vertex-coloured, clipped materials, mirrored objects, people, and **any picture on a second UV channel, so no baked light pictures**. The sister file with the visibility buffer does draw triangles of up to 8 pixels by compute (32-bit atomics), but switches that off as soon as motion vectors are written, which every temporal upscaler needs. [O]
- **webgpu-virtual-mesh** by ericflo (563e2b0, 5 Dec 2026, Apache-2.0). Opened: README, licence, list of files. 107 million triangles fetched piece by piece from plain files into a 36 to 56 MB store on the card. The only figure on an AMD card I found: Radeon 8060S (RDNA 3.5, Linux), 1440 x 840: 1.27 ms standing, 1.6 to 2.2 ms flying, no picture over 40 ms. [O README = W for the numbers]
- **nvpro vk_lod_clusters** (5da505b, 4 Dec 2026, Apache-2.0): the same for a Vulkan program of our own, with streaming from memory to card and mesh shaders, built on meshoptimizer's clusterlod.h; the ray part is NVIDIA only. [O README]
- Speed of three.js's version: null3d's test, a desert with 1.74 billion triangles at 1920 x 1080 on a MacBook Pro: 2.45 ms walking, 7.4 ms with shadows. [O]

**3. What a player would notice**
Nothing at the houses' outlines: 868,000 wall triangles for the whole quarter run at 110 pictures a second already. He notices the SURFACE: flat brick when he stands against the wall, the same stain on every house, tar and kerbs without depth.

**4. How we close it**: geometry: not at all, there is no gap for a brick town. Surface: write it (open, being filled).

**5. Smallest test on his PC**: open.

**6. How sure**: high for the outline (our own measurement in Unreal says the same); the surface part is open.

**7. Gaps not named**: open.

## C3. Loading while he drives

**1. Unreal gives**
- World Partition cuts the map into cells; standard cell 128 m, standard loading distance 256 m. By its own manual, "adding World Partition to small levels where level streaming is not needed may add additional performance costs". One quarter of 620 x 400 m is about two loading distances wide. [O documentation page]
- Fast Geometry Streaming (with CD Projekt Red, shown in the Witcher 4 demonstration): still marked experimental. I found no figure in milliseconds for it. [O page of the plugin settings; S]
- Shipped bar: open.

**2. Best outside Unreal today** (open, being filled)
- three.js r188, WebGLRenderer: a picture stack (texture array) can be filled ONE LAYER AT A TIME (`layerUpdates`, WebGLTextures.js l.1130-1146, 1256-1270); a single large picture goes up in one piece, only plain data pictures can be sent row by row (`updateRanges`, l.877-966). `initTexture` sends a picture ahead of its first use. [O]

**3. What a player would notice**: today nothing, since the one quarter is loaded whole. With seven quarters and no plan: a start of minutes or a jerk at every border.

**4. How we close it**: write it; less than it sounds [est]. Walls of seven quarters: 6.1 million triangles, about 332 MB at today's packing: they can all stay in memory. The light by the coarse table 29 MB a quarter, about 200 MB for seven (helper A's figure). Only wall and ground pictures, rooms and the near versions of people need fetching.

**5 to 7**: open.

## C4. Memory over hours

**1. Unreal gives**: open.

**2. Outside: what one Chrome page may hold** (Chromium 162 and V8 main, opened 27 Dec 2026)
- JavaScript objects: 4 GB at most (V8 packs all pointers into one 4 GB cage, `kPtrComprCageReservationSize = 1 << 32`, v8-internal.h l.167; with 8 GB of memory or more the old generation may grow to the full amount, heap.cc l.350-368).
- Raw data (ArrayBuffer, typed arrays) lies OUTSIDE that cage: one buffer up to 32 GB less one byte (v8-internal.h l.286), all together within 1 TB of address space (l.249).
- WebAssembly: 4 GB with ordinary memory, 16 GB with memory64 (wasm-limits.h l.25-47).
- The whole page process and the graphics process: Windows lets each use up to 1 TB (sandbox_win.cc l.1124-1138). So the PC's 32 GB are the limit, not Chrome.
- Graphics memory: open.

**3 to 7**: open.

## C5. Standstills when something is seen for the first time

**1. Unreal gives**
- PSO precaching compiles while loading. Its own manual: "less than a minute on medium spec CPUs" with an empty driver store; what is not ready is not drawn, or drawn in the default material; only more than 20 ms counts as a standstill; its own example shows one of **117 ms** from a miss. Slate, deferred lights and volumetric fog are only partly covered. 5.9 is still repairing misses. [O documentation page; O ue59.txt l.3362, 4142, 4147]
- Advanced Shader Delivery (Microsoft, 21 Oct 2026): ready-made shaders come with the download. Works on Radeon RDNA 1 to 4, so on the RX 6700, with driver 26.6.1 and Windows 11 24H2; Unreal from 5.8.4. Today only for games from the Microsoft Store and Xbox app; Steam "will soon". Call of Duty MW4: first start "a few seconds, compared to several minutes". It needs DirectX 12 pipelines, so it helps neither Chrome nor a Vulkan program. [O]

**2. Outside: why our first start takes 268 s, and what helps**
- **Chrome keeps only 6 MB of finished shaders.** `kDefaultMaxProgramCacheMemoryBytes = 6 * 1024 * 1024` (gpu/config/gpu_preferences.h l.26), used for the store on disk and in memory alike. There is a switch: `--gpu-disk-cache-size-kb` (gpu_switches.cc l.41-44, "Default value is 6MB") and `--gpu-program-cache-size-kb`. We start Chrome ourselves, so we may set both. If our shaders do not fit into 6 MB, part of the 268 s comes back after every visit to another WebGL page or even at every start. [O]
- Why so slow at all: on Windows Chrome turns every WebGL shader into Direct3D 11 and compiles it with Microsoft's OLD compiler (FXC) at its second-highest level, trying again in other ways when that fails (ANGLE Renderer11.cpp l.3155-3180, HLSLCompiler.cpp l.225-300). [O]

**3. What a player would notice**: more than four minutes of waiting at the very first start, and again after every update that touches a shader.

**4 to 7**: open.

## C6. State of WebGPU in Chrome, December 2026, for a Windows desktop with an RX 6700

| Feature | State | Source |
|---|---|---|
| Subgroups | shipped since 134; size control since 151-152 | [O] |
| 16-bit floats | shipped (120) | [O] |
| 64-bit atomics | shipped in 157-160 as `atomic-vec2u-min-max`: only min and max, only on buffers, no return value; enough for a visibility buffer | [O] |
| Immediates (small fast constants per draw) | shipped, 149-150 | [O] |
| Timestamp queries | shipped (121) between passes; inside a pass only behind a switch | [O] |
| Bindless pictures | behind a switch, "early experimentation on Android, Linux, and Windows" (155-156) | [O] |
| Multi-draw indirect | behind a switch since 131 | [O] |
| Mesh shaders | does not exist in Dawn's list of features | [O] |
| Ray queries | does not exist in Dawn's list of features | [O] |
| HTML in canvas | chromestatus: in development, milestone 157; three.js r188 HTMLTexture follows it | [O] |

WebGPURenderer against WebGLRenderer: open.

## Sources (being completed)

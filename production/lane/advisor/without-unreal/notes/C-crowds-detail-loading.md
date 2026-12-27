# C. Many people, fine detail, loading, memory, standstills (helper C)

Started Sun Dec 27 12:39:15 UTC 2026. Finished: see the last line.

Grades: [O] opened by me; [S] only a search summary; [W] the maker's word; [est] my own estimate, with the way I reached it. "Card" is the graphics card. Our own measured figures come from the helper rules. Nearly every outside speed was measured on an Apple or NVIDIA machine; where an AMD figure exists I say so.

**Answer for these six topics: nothing here needs Unreal.** Together about six to eleven weeks of AI sessions [est, sum of the table]. Three things a page in Chrome cannot give at all: shaders ready-made at the first start, mesh shaders, traced rays; a program of our own could.

**What changes the picture**
1. The 268 seconds of our first start come almost certainly from Microsoft's old shader compiler, which Chrome uses on Windows. The same shaders through Vulkan started 8 and 34 times faster in two other projects' measurements, both on NVIDIA cards. A two-hour test with two switches shows whether that holds here.
2. Chrome keeps only 6 MB of finished shaders and throws them away with each of its updates, now every two weeks. So the released game must carry its own fixed browser core; it can never stand on the player's Chrome.
3. For crowds the processor is the greater danger, not the card: three.js needs 9.9 ms for 100 simple people and 44.8 ms for 500 on an Apple M5 Max, a faster processor than ours. Levels of detail with fixed places cure the card; fewer meshes a person and ready-made walks cure the processor. I found nobody who draws sixty people in full; Unreal's own example is ten. Beware: our 0.6 ms a person was measured at 1920 x 1080 and enlarged; at full size it may be up to 1.4.
4. three.js's new WebGPU renderer is still slower than the old one we use, for people 2.6 times. Stay with WebGL.
5. Fine geometry (Nanite) is no gap for a brick town. The surface close to is: depth in the joints, wear in the right places, no repeats.
6. All seven quarters' walls, light and shared pictures fit in memory at once. Only rooms, signs and near people need fetching: a quarter of a megabyte a picture at driving speed.

| | Is there a gap? | Closed by | Work | Cost while playing |
|---|---|---|---|---|
| C1 Crowds | yes, the largest here | writing it | 2 to 3 weeks | card 5.6 ms at 1920 x 1080 enlarged, up to 13 at full size; processor 2.5 ms; 0.6 to 0.75 GB [est] |
| C2 Fine shapes | no | nothing | none | none |
| C2 Surface close to | yes | writing it, small | 1 to 2 weeks | 0.4 to 1.0 ms, 60 MB [est] |
| C3 Loading | not yet; with seven quarters yes | writing it | 1 to 2 weeks | under 1.5 ms, 4.5 GB in all [est] |
| C4 Memory over hours | unknown until tested | rules, one night's test | 3 to 5 days | none |
| C5 First-time standstills | yes, 268 s | launcher switches now, own fixed core for release | half a day, then 2 to 4 days, then 1 to 2 weeks | none |
| C6 WebGPU | no reason to change | staying | none | none |

## C1. Crowds: twenty near him, sixty in view

**1. Unreal gives**
- The two new plugins of 5.9 decide nothing for us. "Mass Characters" (Experimental) is about *replicated*, that is multiplayer, characters: a few most important people are full Pawns, the rest are Mass entities drawn as instanced skinned meshes. "Mass Animation and Movement" (Experimental) brings layered animation and blend spaces to those instanced people. Neither has a number beside it. [O release notes 5.9, ue59.txt l.104-110, 125-141; O forum 2852864, 9 Nov 2026]
- The tool that matters is MetaHuman Crowds, also Experimental ("use caution when shipping"). What it does to people: strands become hair cards, no hair movement, the finest levels are thrown away, people far off get no correctives. Its main control is the greatest number of people per level: "you might allow 10 full-quality actors at close range but hundreds of instanced characters at a distance". [O two documentation pages]
- Epic's own table of levels for a MetaHuman (vertices) [O]: level 0: head 24,000, body 30,500, hair 50,000 strands or 30,000 card vertices, 669 face shapes. Level 2: 6,000 + 3,350 + 10,000, no face shapes. Level 3: 2,500 + 1,507 + 3,000. Level 5: 560 + 1,507 + 500. Hair moves only on levels 0 to 2.
- Epic's animation programmer (1 May 2026): skeletal meshes were not "designed to run at this kind of scale (ie. 100+ mesh components on screen)"; the City Sample ran about 8 full people, the rest were still meshes moved by their vertices. [O forum 2728166]
- Nanite for people exists (one draw call a mesh, movement from ready-made banks), but the same manual says "Deformation with Morph Targets is not supported with Nanite", so it is for bodies far off, not for faces that talk. No numbers there. [O Nanite page 5.9]
- The Animation Budget Allocator gives people's movement a fixed allowance on the processor (its manual's examples: 1 to 2.5 ms) and moves the less important ones only every few pictures. That idea is free for us to copy. [O documentation page 5.9]
- Speed by users: 30 MetaHumans in one hall, UE 5.8, RTX 4070: 13.0 ms by day at Epic settings (resolution not given); before the repair the sun's shadows alone took 11.4 of 23.9 ms. [O forum 2880242, 10 Dec 2026]. No AMD figure exists except our own: 0.31 to 0.36 ms for one MetaHuman at 3.5 m, 0.63 ms for three.
- Known faults of that path: card memory grows with every wave of people (5.8, forum 2742508); people frozen in the reference pose (2743519); a crash in 5.9 (2856855); white untextured heads (2745480). [O]
- **The bar, shipped: Kingdom Come: Deliverance 2** (not Unreal). About 1,400 people in Kuttenberg at 60 pictures a second; the best level of thinking and moving goes to **70 visible people up to 150 m**, a middle one to 400 people or 600 m, the rest are only numbers. How many triangles each has is not in what I could read. [S talk of Petr Smrcek, GDC 10 March 2026; slides refused]. The maker recommends an RX 6700 XT with a Ryzen 5 7600X for 1440p at 60. [S]. Assassin's Creed Unity: about 10,000 on screen, only 40 think fully, 120 have the good model. [S]

**2. Best outside Unreal today**
- **three.js pull request 35693** (Sturrock, head 8fa0413, 17 Dec 2026, MIT). Opened: MeshletDrawingPipeline.js of the branch, its example. Bones go to the card once a picture into one shared buffer; every pass pulls and skins the vertices itself; people are culled as whole figures; one level of detail for the whole figure; morph targets and the previous pose (motion vectors) work. NOT in r188 and not in dev on 27 December; r188 still refuses people in this path (`object.isSkinnedMesh === true ... return false`, l.670). WebGPU renderer only. The example copies SIX models up to 1,024 times; poses are still worked out by the processor. 29.3 to 7.0 ms is only the author's X post, machine not named. [O code, S number]
- **null3d** (de29dda, 26 Dec 2026, MIT or Apache-2.0; Rust and WASM on workers). Opened: README, benchmark notes, five decision records, the raw record of 4 Nov 2026. 500 copies of one knight, each at its own pace (10 meshes, 4,957 vertices, 41 bones each) with shadows, processor time a picture, MacBook Pro M5 Max, Chrome 156: null3d 1.3 ms, **three.js WebGL 44.8 ms, three.js WebGPU 118.4 ms**. With 100 people 9.9 ms, with 25 people 3.4 ms (three.js WebGL, 4 Oct). [O; "WebGL" is the renderer we use, "WebGPU" the new one]. So three.js loses its time with people on the PROCESSOR, and null3d shows that this lies in the engine's own code, not in the browser. null3d's own tests also say: skinning in each pass's vertex shader beats skinning once in compute (4.3 per cent at most to gain), and people beyond 24 m get a new pose every second picture. Simple figures; no AMD desktop figure.
- **InstancedMesh2** (three.ez, 56786de, 6 Oct 2026, MIT): for our WebGLRenderer; many copies of one body, each with its own pose, own levels, separate coarser shadow level, and fewer bones worked out for far people. Good for the far forty if they share a few bodies. three.js's own BatchedMesh takes no skeletons (r188, no mention of skin in it), and r188's two savings for people (bones up once a picture, #35965; shared shader builds, #35981) are in the WebGPU renderer only. [O skinning page, README, code]
- Also: **BANG PAWS** (forum, 17 Dec 2026, three.js), the same illness cured: ten animals of 88 meshes each were 90 per cent of all draw calls; one skinned mesh per material took a picture from 1,330 to 600 calls; one plain stand-in per animal for the sun's shadow took shadow calls from 660 to 24; building animals before the match instead of in it took 21 to 31 late pictures to none. [O = the maker's word]. **Actors** by ArndRosemeier (225c6ed, 25 Dec 2026, MIT; bodies from MakeHuman, CC0; 64 hairstyles, some CC-BY with names to credit): about 1,000 body and face sliders, a free source of many DIFFERENT middle and far people. [O README]
- Nobody I could find shows sixty different, well-made people in a browser at 60 pictures a second. The nearest are copies of a handful.

**3. What a player would notice**
Twenty people near him cost about 12 ms on top of the street, even drawn at 1920 x 1080 and enlarged, so the harbour either stays half empty or falls to about 40 to 45 pictures a second just when something happens. Sixty people as we draw them today would also fill the processor's whole time.

**4. How we close it: write it; no other engine needed**

The best that is possible: all sixty in full. At 0.6 ms each that is 36 ms and with the street about 20 pictures a second; I found no engine that does it on such a card, and Unreal's own example stops at ten. So the best at 60 is this ladder:

The graphics card [est, from our own 0.6 ms, Epic's level table and the size on the screen, 45 degree view]. **The 0.6 ms were measured at 1920 x 1080 and enlarged. At the full 3440 x 1440 there are 2.4 times as many pixels: if all of a person's cost were pixels, every figure in this table would be 2.4 times higher, 13 ms in all; the truth lies between.**

| Distance | Height on screen | At once | Vertices each | Card, each | Together |
|---|---|---|---|---|---|
| to 6 m | 520 to 1,000 pixels | 4 | 30,000 to 50,000, real hair | 0.6 ms (measured) | 2.4 ms |
| 6 to 20 m | 155 to 520 | 16 | 7,000 to 10,000, hair cards | 0.12 to 0.15 | 2.2 ms |
| 20 to 150 m | 20 to 155 | 40 | 1,500 to 2,600 | 0.02 to 0.03 | 1.0 ms |
| **Sum** | | 60 | | | **about 5.6 ms**, instead of 12 for the near ones alone |

- **The cut that brings most on the card: levels of detail with a fixed number of places per level** (12 to 4.6 ms for the near twenty). Then shadows from the next coarser level or a plain stand-in (each person is drawn 3 to 5 times a picture: colour with motion, two to three shadow slices, sometimes depth).
- Vertices are not the trouble: about 380,000 for all sixty, 1.3 million with shadows and motion, roughly 0.5 ms [est]. Skin, hair and the number of draw calls are.
- **The larger danger is the processor.** null3d's figures give 60 plain three.js people about 6.4 ms on an M5 Max; one core of the Ryzen 5 5600X is roughly half as fast, so 10 to 13 ms of our 16.7 [est]. Cure: one or two meshes a person instead of six to ten; new poses for the middle group every second picture; for the far forty no sums at all: their walks lie ready as small pictures of bones (a two-second clip of 60 bones is about 86 kB) which the card reads by itself. Target under 2.5 ms.
- Memory [est, BC7 with small versions: 2048 square 5.6 MB, 1024 1.4 MB, 512 0.35 MB]: 8 near people loaded at 26 to 48 MB (our measured range) = 200 to 380 MB; 25 middle ones with six 1024 pictures = 210 MB; all 119 far with three 512 pictures = 125 MB; shapes of all 119 in both lower levels 45 MB. **About 600 to 750 MB**, against 4.8 GB if all 119 stood ready in full. (Our seven people of 22 December weigh only 5 to 9 MB each; with such people it is about 450 MB.) The full version of a person is therefore fetched when he comes within about 20 m.
- Not needed: picture cards for far people. r188's new Impostor bakes views of a STILL thing (16 x 4 views) and works in the WebGPU renderer only; a walking person would need about a hundred pictures. For sixty people, not six thousand, a small body of 1,500 vertices is cheaper and looks better. Also not needed: skinning in compute (null3d's test above).
- Work: a script that makes the levels in Blender, the ruler that hands out the places, slower poses, merged parts: two to three weeks for AI sessions, most of it checking that nobody sees the change of level.

**5. Smallest test on his PC**: the stress test of 28 December gives the first line; it must print processor and card time apart. Then one evening (4 hours): 4 people in full, 16 at 10,000 vertices with coarse shadows, 40 at 2,000 with ready-made walks, the middle ones at full and at half pace. Measure at 1920 x 1080 enlarged AND at full 3440 x 1440. Pass: people together at most 6 ms on the card and 3 ms on the processor, slowest picture under 25 ms, at the size the game will be drawn at; the other size tells us what full sharpness would cost.

**6. How sure**: high that levels and fewer meshes are the biggest cuts (three sources and Epic say the same); middle on 0.12 to 0.15 ms for a middle person and on the 10 to 13 ms of processor time; low on the cost at full size. Both change with tomorrow's stress test.

**7. Gaps not named**: (a) sixty people need many different ways of walking and standing; copies of one walk give browser crowds away sooner than faces. (b) The change from real hair to hair cards at 6 m shows; it needs a slow cross-fade. (c) A person must never be built while playing: 350 ms for one animal on a fast Mac (BANG PAWS).

## C2. Fine detail near and far (what Nanite is for)

**1. Unreal gives**
- Nanite: any number of triangles, the shape chosen cluster by cluster. 5.9 makes its culling faster and the compute shading exports 5 to 20 per cent faster; it repairs tessellation (holes at extreme settings, faults on wide wave sizes). [O release notes 5.9, l.4011-4066]
- For OUR street it lost: +0.7 ms, and with virtual shadows 1.1 to 1.5 GB more memory (our own measurement on the RX 6700). A brick house is flat; its detail sits in the surface, not in the outline.
- **The bar, shipped:** Crimson Desert for walls and paving that stand out of the surface by a shader, not by triangles [S: two makers of three.js copies name it as their model]; Kingdom Come: Deliverance 2 for plaster, timber and mud close to (our own picture reference). I could open no frame time of either for this one effect.

**2. Best outside Unreal today**

*Geometry (the Nanite part)*
- **three.js r188 MeshletDrawingPipeline** (ef8cc643, 21 Dec 2026, MIT). Opened: MeshletDrawingPipeline.js (6,719 lines), MeshletGeometryUtils.js, VisibilityBufferDrawingPipeline.js. What it really does: groups of 64 triangles made by meshoptimizer, six fixed levels, a seamless hierarchy (DAG) only when asked for; compute shaders cull objects and groups (outside the picture, back side, hidden behind others in two steps; shadow passes are not culled for "hidden"); then the ORDINARY hardware rasterizer draws, one indirect draw per material. WebGPU only, "experimental". **Nothing is streamed**: all levels lie in memory. It refuses transparent, displaced, flat-shaded, vertex-coloured and clipped materials, mirrored objects, people, and **any picture on a second UV channel, so no baked light pictures** (l.333-371, 668-719). The visibility buffer file does draw triangles of up to 8 pixels by compute with 32-bit atomics, but switches that off once motion vectors are written, which every temporal upscaler needs. [O]
- **webgpu-virtual-mesh** by ericflo (563e2b0, 5 Dec 2026, Apache-2.0). Opened: README, licence, dag-residency.ts, multi-stream.ts, decode-pool.ts (first parts): 107 million triangles fetched piece by piece from plain files by workers into a 36 to 56 MB store on the card, sorted by how many pixels each missing piece is wrong. The only figure on an AMD card I found: Radeon 8060S (RDNA 3.5, Linux), 1440 x 840: 1.27 ms on the card standing, 1.6 to 2.2 ms flying; in flight no picture over 40 ms, but one in twenty took 34 ms or more. [O code; numbers are the maker's word]
- **nvpro vk_lod_clusters** (5da505b, 4 Dec 2026, Apache-2.0): the same for a Vulkan program of our own, streaming from memory to card, mesh shaders, built on meshoptimizer's clusterlod.h (67a14bf, 12 Dec 2026, MIT); its ray part is NVIDIA only. [O README, header]
- Speed of three.js's version, r187, MacBook Pro M5 Max, 1920 x 1080, a desert of 1.74 billion triangles: 2.5 ms a picture walking, 6.0 from above, 7.4 walking with one sun shadow. With three.js's sliced sun shadows it drew only the sky. The visibility buffer needed 355 to 395 ms a picture in two scenes and gave none at all in a third. [O null3d, decision D-322 with runs of 4 Nov 2026, record of 4 Dec 2026]. No AMD figure.
- Read and put aside: **Bevy's meshlet renderer** (Rust, main of 27 Dec 2026) runs only on Vulkan and Metal and needs 64-bit atomics on pictures, so never in Chrome; its own first lines warn of "much greater base overhead", "slower" and "more memory" with small amounts of geometry [O bevy_pbr/src/meshlet/mod.rs l.78-98], which is what we measured with Nanite. **Shade** (Alex Goldring): "not going open-source anytime soon", nothing to take [O forum 66969]. pushmatrix's shadow tiles: not opened.

*Surface (what we lack)*
- **poppom** (nwpointer, 6f586cb, 15 Dec 2026; MIT by its package.json, no licence file of its own): depth inside a flat wall, worked out per pixel with a cone map baked beforehand, correct covering, own shadow in the joints, real outline on boxes and cylinders. **0.6 to 0.8 ms for a full picture of 2880 x 1864**, about our number of pixels, on an unnamed Apple chip (the size is that of a 15-inch MacBook Air's screen, so probably a small chip, weaker than the RX 6700 [est]). WebGPU renderer only. [O README = the maker's word]
- **three.js pull request 36134** (Ben Houston, head 36ed432, 23 Dec 2026, MIT; not yet taken in): parallaxOcclusionMapping, 93 lines, opened: 8 to 32 steps through a height picture, five halving steps; gives back the shifted picture place and how deep it lies. The outline and the depth buffer stay flat unless we add that ourselves. Its sister with outlines: SkyeShark's threejs-silhouette-pom (b4937ab, 25 Jul 2026, MIT). [O code of the first, README of the second]
- r188 carries MaterialXHextile.js, which lays a picture in turned hexagons so that no repeat shows, and DecalGeometry.js for stains and posters. [O file list; not measured]

**3. What a player would notice**
Nothing at the outlines: 868,000 wall triangles for the whole quarter already run at 110 pictures a second. He notices the SURFACE when he stands at a wall: flat brick, the same stain on every house, kerbs and tar without depth.

**4. How we close it**
The best that is possible is every brick as real shape (Nanite, or webgpu-virtual-mesh's way): on our card 0.7 ms dearer, with its shadows over 1 GB more memory, and it needs a model of every wall. Depth per pixel gives nearly the same picture at arm's length for less.
- *Geometry: not at all.* There is no gap for a brick town. Two or three plain levels for ships, cranes and roofs do it. Taking three.js's fine path today would cost us our light pictures and force the other renderer (see C6).
- *Surface: write it, small.* In this order: (1) height picture and per-pixel depth for the four things he stands close to: brick, setts, kerb, tar, only within about 12 m, own shadow only from the sun or the nearest lamp; (2) wear by place, not by picture: dirt under sills, soot at the top, damp at the foot, drips under pipes, from the height above ground and the distance to an edge, stored in the walls' corners; (3) one-off decals: repairs, posters, oil, chewing gum; (4) turned tiles against repeats. The 93 lines of pull request 36134 can be rewritten in our WebGL shader language in a day; poppom's cone map is the faster second step.
- Pictures must be sharp enough: at 1.5 m one pixel on his screen covers 0.86 mm of wall, so about 1,100 dots a metre near him; 512 a metre is enough from 3.5 m on. A 2048 picture then covers at most 1.8 m of wall and repeats five times along a house front: that is why (2) to (4) matter as much as (1). [own sum: 3440 x 1440, 45 degrees]
- Cost on the RX 6700 [est]: 0.5 to 1.0 ms when a wall fills the picture (poppom's figure with room to spare), under 0.4 ms in an ordinary street view because of the 12 m limit. Memory: one height picture a material, 1.4 to 2.8 MB each, under 60 MB for twenty.
- Work: one to two weeks, with ten good scanned sets (ambientCG or Poly Haven, both CC0; Megascans allowed).

**5. Smallest test on his PC** (one day): one wall with brick, setts, kerb and tar at the present place, four buttons: today, with depth, with depth and wear, with all. Pass: under 1.0 ms with the wall filling the picture at 3440 x 1440, no swimming edges while walking past, and fresh judges picking the new wall in at least 9 of 10 pairs at 1.5 m.

**6. How sure**: high for the outline (our own Unreal test says the same); high that depth and wear are what is missing; middle on the milliseconds (no AMD figure for this effect). A harbour full of ropes, nets and rigging would change my mind on geometry; that would ask for levels, not for Nanite.

**7. Gaps not named**: (a) depth by shader ends at the corner of a house, where the eye looks first; the corner needs real quoins or a true outline. (b) Fine joints shimmer in motion without a temporal filter, so this rides on the antialiasing question. (c) Every material with depth is one more shader variant (C5): build it as one shader with a switch in a table.

## C3. Loading while he drives

**1. Unreal gives**
- World Partition cuts the map into cells: standard cell 128 m, standard loading distance 256 m; when a cell is late the engine may hold the game ("Block on Slow Streaming", off by default). By its own manual, "adding World Partition to small levels where level streaming is not needed may add additional performance costs". One quarter of 620 x 400 m is about two loading distances wide. [O documentation page]
- Fast Geometry Streaming (made with CD Projekt Red [S], first in 5.6, a plugin that hands eligible still things straight to the renderer [O World Partition page]): Epic's own hitch guide gives, for one project it does not name, adding to the world 132.3 to 23.3 ms, removing 133.6 to 28.2 ms, loading 14.0 to 4.6 ms. [S: the guide opened only as an empty shell]. Still marked experimental when I last found it stated (5.6 to 5.8) [S]. No shipped game with it found; the Witcher 4 demonstration ran at 60 on a PlayStation 5 [S], a demonstration, not a game.
- It can still go badly: 5.8.2 on an RTX 5080 at 5120 x 1440, driving back and forth over cell borders: waits of 1,230 and 231 ms while a light buffer was made anew. [O forum 2841748, 16 Oct 2026]
- **The bar, shipped:** Marvel's Spider-Man, a whole Manhattan fetched from a slow disk while swinging at over 20 m a second, on a PlayStation 4 at 30 pictures [S]. That is our driving speed (45 miles an hour = 20 m a second) on a card with about a sixth of the RX 6700's computing power [est, makers' data sheets from memory].

**2. Best outside Unreal today**
- **three.js r188, WebGLRenderer** (ours; ef8cc643). Opened WebGLTextures.js, WebGLRenderer.js, KTX2Loader.js. A stack of pictures (texture array) can be filled ONE LAYER AT A TIME, packed BC7 too (`layerUpdates`, l.1130-1146, 1256-1270). Everything else goes up whole in one go; only plain data pictures can go row by row (`updateRanges`, l.877-966). `initTexture` sends a picture before its first use; `compileAsync` does the same for shaders. **A trap:** ready BC7 files packed with Zstandard are unpacked on the MAIN thread (`createRawTexture`, l.504, 1112-1170), only Basis files in workers; a large picture stops the game for several milliseconds. We must unpack in a worker of our own.
- **webgpu-virtual-mesh** (563e2b0, 5 Dec 2026, Apache-2.0): pieces fetched by workers with range requests from one big file, the most wrong piece first, requests given up when he has turned away. One trick to take: Chrome lets only one request at a time through per address, so each piece gets its own ending (`?r=start-end`). Numbers under C2. [O]
- **null3d's city** (de29dda, 26 Dec 2026): 19,173 objects, 3.85 million triangles in 35.5 MB of files, pictures 133 MB as BC7; the nearest things first, up to 3,000 rows created a picture. [O benchmark notes]
- Chrome 144 made uploads through WebGPU up to twice as fast. [O Google's page]

**3. What a player would notice**
Today nothing: the one quarter is loaded whole. With seven quarters and no plan: a start of a minute or more, or a jerk at every border.

**4. How we close it: write it; it is much smaller than it sounds** [my sums]

The best that is possible is no loading at all: everything of all seven quarters in memory from the start. On paper that is 6.4 GB, just at the edge of what one page can hold on a 10 GB card (C4). The table shows what may stay and what must be fetched.

| What | One quarter | Seven | Fetched while driving? |
|---|---|---|---|
| Walls, ground (868,000 triangles, 47.5 MB, measured) | 47.5 MB | 332 MB, 6.1 million triangles | no, always there |
| Light, coarse table (helper A) | 22 MB | 154 MB | no |
| Light, fine window round him, 128 m (helper A) | 94 MB | 94 MB | in thin slices |
| Shared wall and ground pictures: 60 materials of three 2048 pictures, BC7 | 1.0 GB | 1.0 GB | no |
| Signs, fronts, one-off pictures | about 170 MB | 1.2 GB | yes |
| Rooms, about 64 | about 320 MB | 2.2 GB | yes |
| People (C1) | 0.7 GB | 0.7 GB | near versions only |
| Pictures the engine draws into, shadows | 0.7 GB | 0.7 GB | no |
| **Together** | **about 3.1 GB** | **6.4 GB all at once; about 4.5 GB with the next two quarters only** | |

- At 20 m a second he crosses a quarter in 31 seconds. The next quarter's own 490 MB in that time is 16 MB a second, or **a quarter of a megabyte a picture**. Nothing about that is hard for a solid-state disk or the card; the art is only never to do more than 1 to 2 MB in one picture. One full person of 40 MB then takes 27 pictures, half a second: ask for them at 30 m, not at 20; from a moving car people stay at the middle level.
- So: walls, coarse light and shared pictures of all seven quarters at the start (about 1.5 GB; 5 to 10 seconds from an NVMe disk [est]); rooms, one-off pictures and near people through one queue with a fixed allowance per picture (1.5 ms or 1.5 MB, whichever comes first), nearest and ahead of the car first.
- Files: BC7 made beforehand, so nothing to convert; stacks of 1024 pictures (1 MB for the largest step) instead of single 2048 ones (4.2 MB in one go); shapes in pieces of 1 to 2 MB, one street each. Shaders all the same for all quarters, compiled at the start.
- "Sparse" or virtual textures: not needed at this size. OPFS (Chrome's own file store): not needed, our files lie on his disk beside the small server; in the packed game they are read directly.
- Work: one to two weeks. Cost: under 1.5 ms in the pictures in which something arrives, none otherwise.

**5. Smallest test on his PC** (one day): the Hook quarter copied seven times beside itself with different signs, one lap at 45 miles an hour and one at 70. Print how many megabytes a picture go up before the picture count drops. Pass: at most one picture in a thousand over 25 ms, none over 33, card memory under 5.5 GB, nothing seen popping in nearer than 60 m.

**6. How sure**: high that the walls and the light of all seven fit; middle on rooms and signs (their sizes are my guess, nobody has furnished 64 rooms yet); low on how many megabytes a picture Chrome sends up without a jerk, because nobody has measured that on an AMD card. Changes my mind: rooms at more than 15 MB each of their own.

**7. Gaps not named**: (a) the town's people and cars in the quarters he is not in cost no pictures but processor time; our own rule run (seven weeks of 119 people in two seconds) says that is small. (b) Working out the light of seven quarters: at 68 s a street a job for the night before, never for the player. (c) A fast trip (train, taxi) moves him further than the queue can follow; it needs a cut or a ride of 5 seconds.

## C4. Memory over hours

**1. Unreal gives**
- No page limit; a pool of fixed size for pictures and the whole card. In return its own weight: our packaged build peaked at 6.6 GB of 10, Nanite with virtual shadows takes 1.1 to 1.5 GB more, and keeping all finished shaders in memory costs from hundreds of megabytes to gigabytes [O PSO page]. It leaks too: its crowds never free the movement data of people who leave (5.8). [O forum 2742508, 10 Aug 2026]
- **The bar, shipped:** I found no maker's figure for growth over hours. The plain bar is an evening of four hours without a restart.

**2. Outside: what one Chrome page may hold** (code of Chromium 162 and V8 of 27 Dec 2026)
- *Things made by JavaScript*: **4 GB** at most. All pointers live in one 4 GB cage (`kPtrComprCageReservationSize = 1 << 32`, v8-internal.h l.167), and from 8 GB of memory up a page may use it all (heap.cc l.353-368). Electron has the same limit. [O; O electronjs.org]
- *Raw data* (typed arrays, our tables and shapes): **outside** that cage; one piece up to 32 GB (v8-internal.h l.286), all together 1 TB of address space (l.249). WebAssembly 4 GB, with memory64 16 GB (wasm-limits.h l.25-47). [O]
- *The two processes* (page, graphics): Windows allows each up to 1 TB (sandbox_win.cc l.1124-1138), so his 32 GB are the real limit. [O]
- *Graphics memory, WebGL over Direct3D 11*: no fixed number in the code I read. One measurement: Chrome 131 on Windows with a 12 GB card (RTX 3500 Ada) held 89 bodies of 93.6 MB, **about 8.3 GB in one page**, then lost the device; with two pages open it stopped at 87 bodies in all, so the limit is the card's, not the page's. A chip with 16 GB of shared memory stopped at 2.8 GB. The same author got further with `--use-angle=vulkan`. [O webgl-mem 6328852, README and main.js, the megabytes are my sum; O forum 74664, 2 Dec 2024 to 13 Jun 2025]. By the same share a 10 GB card gives **6.5 to 7 GB** [est].
- *Graphics memory, WebGPU over Direct3D 12*: Dawn asks Windows for the present allowance, stays under 95 per cent of it and moves the longest unused things out (ResidencyManagerD3D12.cpp l.137-160, 206-230). Too much therefore does not end the game, it makes it jerk. [O]
- *When the graphics device is lost* (driver restart; Windows gives a stuck card two seconds [O Microsoft]): everything on the card is gone. three.js stops drawing and sets its state up anew when Chrome gives the device back (WebGLRenderer.js l.1128-1160); light tables, stacks and shapes come back only if we still hold them or read them from disk again. **Two losses within two minutes and Chrome refuses 3D to the page until the two minutes are over** (gpu_data_manager_impl_private.cc l.1635-1700), unless started with `--disable-domain-blocking-for-3d-apis`. [O]
- *Known leaks*: in three.js everything not given back by hand (`dispose`) stays. In WebGPU, Chrome gathers used command objects and clears them in one long stop. [O forum 95624, one maker's word]

**3. What a player would notice**
Nothing in the first hour. If anything grows by 10 MB a minute, a crash or a black picture after an evening of play.

**4. How we close it: rules of our own, no other engine**
- Fixed stores made at the start (people, pictures, light, rooms) that are refilled, never made anew. One ledger of what lies on the card, with a ceiling of 5.5 GB.
- Raw data in typed arrays, thrown away once it lies on the card and read from disk again after a loss. The JavaScript part then stays under 500 MB [est].
- A tested way back after a lost device: save, reload the stores, go on, in 10 to 20 seconds.
- A program of our own differs in four things: it can ask Windows for the allowance itself; no second process; no rule of two losses; no 4 GB cage for its own data. It must also handle the lost device itself. For our 4.5 GB none of these is needed.
- Work: three to five days, part of the loading work. Cost: none.

**5. Smallest test on his PC** (one night, no hands): the AI tester drives and walks a loop for four hours; every minute the script notes JavaScript memory, three.js's count of shapes and pictures, and Windows' figure for card memory; at the end it takes the device away twice (`WEBGL_lose_context`). Pass: after the first 20 minutes less than 50 MB more an hour, card under 6 GB, slowest picture of the last half hour not above the first by more than 5 ms, game back within 20 seconds.

**6. How sure**: high on the code's limits; middle on 6.5 to 7 GB for his card (one measurement, NVIDIA, Chrome 131, two years old). The night test settles it.

**7. Gaps not named**: (a) other programs of his (Unreal, Blender, the voice) take from the same 10 GB; with the live voice on the card about 1 to 2 GB less for the game [est]. (b) A Steam player with an 8 GB card has about 5.5 GB for a page.

## C5. Standstills when something is seen for the first time

**1. Unreal gives**
- PSO precaching compiles while loading. Its own manual (5.9): "less than a minute on medium spec CPUs" with an empty driver store; three quarters of the processor's threads, up to 2 GB per compiling thread; what is not ready is left out of the picture or drawn in the default material; only more than 20 ms counts as a standstill; its own example shows one of **117 ms** from a miss. Slate, deferred lights and volumetric fog are only partly covered, landscape cannot wait. 5.9 still repairs misses. [O documentation page; O ue59.txt l.3362, 4142, 4147]
- Advanced Shader Delivery (Microsoft, 21 Oct 2026): ready-made shaders come with the download. Works on Radeon RDNA 1 to 4, so on the RX 6700, with driver 26.6.1 and Windows 11 24H2; built into Unreal from 5.8.4. Today only for games from the Microsoft Store and the Xbox app; Steam "will soon" follow, and had not on 9 December [S]. **The bar, shipped:** Forza Horizon 6 loads the first time in 4 seconds instead of almost a minute and a half, measured on a Radeon RX 7600 with a Ryzen 7 5800. [O Microsoft, 15 May 2026]. Call of Duty MW4: "a few seconds, compared to several minutes". The ready-made shaders fit a driver version: under Microsoft's page players report that it stopped with each new AMD driver until new packages came. [O comments, players' word]. It needs DirectX 12 pipelines, so it helps neither Chrome nor a Vulkan program. [O]
- Shipped games on Unreal still stand still: Silent Hill f stopped for 300 ms on a Ryzen 7 9800X3D, the fastest games processor of its day [S: Digital Foundry through a search summary].
- Our own packaged Unreal build was no proof of smoothness either: 664 of 1,500 pictures late.

**2. Outside: why our first start takes 268 s, and what helps**
- **The cause is Microsoft's old compiler, not the browser as such.** On Windows Chrome turns each WebGL shader into Direct3D 11 and compiles it with FXC, trying again in other ways when that fails (ANGLE Renderer11.cpp l.3155-3180, HLSLCompiler.cpp l.225-300). FXC copies out every function at every place it is called and unrolls loops. [O]
- **The same shaders through Vulkan start 8 to 34 times faster.** Two projects measured it: the ten slowest shaders of a collection 1,369 s with Direct3D 11 against 40 s with Vulkan, up to the first drawn picture and with the driver's own store defeated (RTX 3090, 18 Nov 2026, glslop-studio f551c96, docs/COMPILE-COST.md, CC0); one large three.js shader in seven modes 154 s against 20 s, through OpenGL 46 s (RTX 5070 Ti, VFX-Playground 0243ec0, README, 14 Oct 2026). [O both, makers' word]. No AMD figure. The switch is `--use-angle=vulkan` (ui/gl/gl_switches.cc l.54, 94-102); Chrome's own settings page no longer offers it on Windows (about_flags.cc l.574-579), so it is unofficial there: fine for our own launcher, not a promise by Google. Two drawbacks, measured by the second project: the quiet compiling in the background is missing there, so each compile halts the picture (up to 0.39 s) and must happen behind a loading picture; and the picture is not dot for dot the same (about 1 per cent of the dots differed, faint stripes on one bright metal part).
- **Chrome keeps only 6 MB of finished shaders.** `kDefaultMaxProgramCacheMemoryBytes = 6 * 1024 * 1024` (gpu/config/gpu_preferences.h l.26), for the store on disk and in memory. Today our second start is quick, so our shaders still fit; with people, rooms, rain and seven quarters they will not, and then the wait returns at EVERY start. One single finished shader may fill at most an eighth of the store, 768 kB packed; a larger one is never kept (net/disk_cache/blockfile/backend_impl.cc l.978). Cure: the switch `--gpu-disk-cache-size-kb` (gpu/config/gpu_switches.cc l.41-44; it sets the store in memory too, gpu_data_manager_impl_private.cc l.1353), which our launcher may set. I found it nowhere in our repository; PLAY.bat itself lies only on his PC. [O]
- **Every Chrome update throws the store away, and Chrome updates every two weeks since September 2026.** The key of each finished shader holds a sum over the whole source of ANGLE ("applications will compile shader programs from scratch", src/angle_program_serialize_data_version.gni; MemoryProgramCache.cpp l.88-96); between 11 and 25 December 25 of its 90 changes touched that source. [O code, own count, O Chrome blog on the two-week cycle]. The WebGPU path does the same (Dawn Device.cpp l.403). So a player with the game in their own Chrome would sit through the 268 s about twice a month.
- **Shipping a filled store with the game does not work with a stock browser core.** Each stored shader carries the card's maker, model, board number and revision and is refused on any other (ANGLE ProgramExecutableD3D.cpp l.493-502, Renderer11.cpp l.2379-2390). A new AMD driver does not empty it: the driver's number is in neither check (MemoryProgramCache.cpp l.88-98). So every player pays the full first start once, on their own PC. [O code, not tried]
- `KHR_parallel_shader_compile` (three.js's `compileAsync`) does not shorten the wait on Direct3D 11, it only keeps the picture moving: 34 s of waiting, 0.54 s halted, in the second project's test. [O README]
- **Precompiled in a program of our own.** Dawn lets the program supply its own store (`dawn cache device descriptor` with load and store functions, dawn.json l.281-289) and keeps the driver's finished pipelines too, refusing them after a driver change (RenderPipelineD3D12.cpp l.475-502); ANGLE has the same (`EGL_ANGLE_program_cache_control`: "The cache may be warmed up on startup"). With Vulkan or DirectX 12 of our own, the slow half (to SPIR-V or DXIL) is done at our place once and shipped; only the driver's own short step stays with the player. [O]
- WebGPU in Chrome: Google's new translator is "up to 10 times faster" on Unity's shaders and uses the newer compiler DXC [O Chrome 136 page]; three.js after r188 compiles in slices of 8 ms with progress shown (dev, #36075). [O code]

**3. What a player would notice**: more than four minutes of waiting at the very first start, the same again after each update of the game or of the browser. For a game bought on Steam that is a refund.

**4. How we close it: ship our own fixed runtime, then cut the shaders**

The best that is possible: shaders finished at our place and shipped, first start in seconds. That needs a program of our own on Vulkan or DirectX 12 (or Unreal and the Microsoft Store today). The cheap way gets most of it:
1. Launcher switches now: larger store and Vulkan. Half a day. [est: 268 s falls to about 35 s, if our shaders gain the smaller of the two measured factors, 7.7]
2. For the release: a browser core of a FIXED version inside the game (Electron or the like), never the player's Chrome. Then the store stays valid until we ourselves update; the very first start stays, see 4. Two to four days for a first version.
3. Fewer shaders: variants as numbers in tables, not as new programs; no function with much code called from many places (one of 660 lines called seven times: 9.5 s; the same in a loop of seven: 0.8 s [O glslop-studio]); no nested fixed loops. One to two weeks.
4. A first-start screen that compiles everything, with a true bar, and says that it happens once.
Cost while playing: none. Memory: some tens of MB.

**5. Smallest test on his PC** (2 hours): empty profile folder each time, four starts: as today; with a store of 256 MB; with `--use-angle=vulkan`; with both; then the second start of each; then the street's pictures a second and slowest picture on Vulkan against today. Pass: first start under 40 s, second under 10 s, the street not slower by more than 5 per cent, no visible fault.

**6. How sure**: high on the path, on the 6 MB and on the update (all read in the code); that OUR 268 s are this compiler's time is my conclusion (the second start is quick, two others measured the same illness), nobody has timed it shader by shader; middle on Vulkan with an AMD driver (nobody measured it; speed in play may be worse than Direct3D 11). A failed test would send us to WebGPU or an own program sooner.

**7. Gaps not named**: (a) the Vulkan path also seems to hold more graphics memory (see C4). (b) A driver update by AMD leaves Chrome's store valid, but the driver's own short step comes again; not measured. (c) Nobody has counted how many programs our 268 s are made of; that list, with seconds each, is the first thing to print.

## C6. State of WebGPU in Chrome, December 2026, for a Windows desktop with an RX 6700

**1. Unreal gives**
All of the table below without asking, on DirectX 12: mesh shaders, ray queries, bindless pictures, many draws in one call, 64-bit atomics (Nanite stands on them), ready-made shaders. The bar, shipped: every big game on DirectX 12 or Vulkan. None ships on WebGPU that I found.

**2. Outside: what Chrome really has**

Sources: Google's page "What's new in WebGPU (Chrome 157-160)" of 15 Dec 2026 and the ones before it; chromestatus; the code of Chromium (162.0.8243.0) and Dawn of today. "Switch" means `--enable-unsafe-webgpu`, which our own launcher may set; a player's own Chrome will not have it. All rows [O], except where marked.

| Feature | State | What it would give us |
|---|---|---|
| Subgroups | **shipped**, 134; choosing the size, 152 | faster light and picture passes |
| 16-bit floats | **shipped**, 120 (needs shader model 6.2; the RX 6700 has it [not checked on his PC]) | the same |
| 64-bit atomics | **shipped in 157**, as `atomic-vec2u-min-max`: only min and max, only on buffers, no value given back | exactly what a visibility buffer needs, no more |
| Immediates (small quick constants per draw) | **shipped**, 150 | less processor time per object, once three.js uses them |
| Time stamps | **shipped**, 121, between passes; inside a pass behind the switch | our speed print-outs |
| BC7 pictures in 3D stacks | **shipped**, 139 | light tables packed |
| Bindless pictures | **behind the switch**, "early experimentation on Android, Linux, and Windows" (155-156 page); Dawn allows it on Direct3D 12 cards of binding tier 2 and up, 65,536 places | all wall pictures at once, no sorting |
| Multi-draw indirect | **behind the switch** since 131; Chrome's own guide still says "Core WebGPU has no multi-draw-indirect call" | thousands of parts in one call |
| Pictures per shader | 16 promised, up to 48 on request (Dawn, Constants.h l.75); WebGL on Windows: 16 | our picture stacks fit either way |
| Largest picture / stack / buffer | 16,384 square / 2,048 layers / 2 GB on Direct3D 12 (Constants.h l.47-54) | enough |
| `fragment_depth` (depth from a shader without losing speed) | **withdrawn again on all platforms**, shader errors on Windows (crbug 571186739) | would have helped C2 |
| Mesh shaders | **not there**: no such name in Dawn's list of features | needs a program of our own |
| Ray queries | **not there** | the same |
| HTML in canvas | **shipped in 157** by chromestatus (tested with websites from 148 to 150); three.js r188 HTMLTexture follows it | letters, papers and screens in the world with real text |

*Is three.js's WebGPU renderer still slower than its WebGL one? Yes, in r187, mostly two to three times on the processor.* The newest measurement I found, both renderers on one machine on one day: null3d's record of 4 Nov 2026, three.js 0.187.0, Chrome 156, MacBook Pro M5 Max, processor time a picture (middle value) [O bench/results/20261104-155425-bench.json]:

| Scene | WebGL | WebGPU |
|---|---|---|
| town, 5,000 still objects and 200 cars, shadows | 1.85 ms | 3.87 ms |
| 5,096 parts hanging on each other | 3.18 | 9.94 |
| 100,000 moving boxes | 3.17 | 3.82 |
| **500 people with shadows** | **44.8** | **118.4** |

- The old forum figure (29 May 2026, r183, Windows 11, RTX 4090 laptop, 4,000 meshes) was 4.5 against 9.7 ms, the first picture 32 against 167 ms. [O forum 91904]. So half a year changed little. No figure for an AMD card or a Ryzen exists.
- The same project says of its factory scene: "WebGLRenderer uses a quarter of WebGPURenderer's CPU time". And the new renderer is no faster when it draws through WebGL (498 fighters: 48.6 ms, through WebGPU 40.1). null3d's own engine does 500 people in 1.3 ms through WebGPU. So the slow part is three.js's own book-keeping per object, not WebGPU. [O D-121; record of 4 Dec 2026; the last sentence is my conclusion]
- r188 (21 Dec 2026) repairs a part: bones go up once a picture instead of once a pass (#35965, 0e9c583), fewer pipeline look-ups (#35944, ff444bf), shared shader builds (#35981). I found nobody who has measured r188 against WebGL yet. [O code]
- Standstills of WebGPU itself: Alex Goldring (21 Oct 2026) shows Chrome's clean-up of used command objects stopping their engine for several pictures, "sometimes hundreds of milliseconds", which they say no program can avoid. [O forum 95624, one maker's word, one machine]
- First start: 10,000 different materials took 2.1 s in WebGPU against 0.13 s in WebGL (issue of 16 June 2026). [O quoted in forum 95624]

**3. What a player would notice**
Nothing today. If we changed renderer now: fewer people at 60 pictures a second.

**4. How we close it: stay on WebGLRenderer for the town and the people; look again at each three.js version**
Three things would make us change: bindless and multi-draw indirect without a switch, a crowd of OURS faster in WebGPU, or the light of helper A's topic needing compute shaders. The best that is possible is a program of our own on Vulkan or DirectX 12: it gives mesh shaders, bindless, ray queries and ready-made shaders at once; Chrome gives none of the four without a switch, two of them not at all. Cost of staying: nothing. Cost of moving our street to three.js's WebGPU renderer: every shader of ours written anew in its own language, two to four weeks [est], and today a slower crowd.

**5. Smallest test on his PC** (2 hours, after tomorrow's stress test): the same twenty and sixty people in r188 with both renderers. Pass for changing: WebGPU at most 0.8 of WebGL's processor time and no picture over 25 ms in ten minutes.

**6. How sure**: high on the table (code and Google's own pages); high for r187 on a Mac, middle for our PC, open for r188.

**7. Gaps not named**: (a) Chrome changes every two weeks, and Google took `fragment_depth` back after shipping it, because of Windows. A game that must run in 2028 as it did in 2027 cannot stand on the player's browser. (b) three.js puts its new things (impostors, meshlets, depth in walls, clustered lights) only into the WebGPU renderer; staying on WebGL means writing such parts ourselves.

## Sources

Opened on 27 December 2026 unless marked [S]. "Proves" in one line.

**Unreal**
- Release notes 5.9 (dev.epicgames.com, saved as ue59.txt; 10 Dec 2026) [O]: Mass Characters and Mass Animation are Experimental and for multiplayer; Nanite and shader-cache repairs.
- MetaHuman Crowds in Unreal Engine; Create MetaHuman Crowds (dev.epicgames.com/documentation/metahuman/...) [O]: Experimental; cards for hair; "10 full-quality actors".
- Platform and LOD Specifications for MetaHumans (.../platform-support-and-lod-specifications-for-metahumans) [O]: the table of vertices, joints and hair per level.
- Forum threads 2728166 (1 May 2026), 2742508 (10 Aug), 2743519, 2745480, 2841748 (16 Oct), 2852864 (9 Nov), 2856855, 2880242 (10 Dec) at forums.unrealengine.com [O]: what the crowd path cannot do, leaks, streaming stalls, 30 MetaHumans on an RTX 4070.
- PSO Precaching for Unreal Engine 5.9 (documentation) [O]: under a minute, 20 ms rule, the 117 ms example.
- World Partition (documentation) [O]: 128 m cells, 256 m, not for small levels. Animation Budget Allocator (documentation) [O]: a fixed allowance for movement. Nanite Virtualized Geometry (documentation) [O]: people yes, face shapes no.
- Level Streaming Hitching Guide (community tutorial qpll) [S; the page came as an empty shell]: the Fast Geometry Streaming milliseconds.
- Advanced Shader Delivery (devblogs.microsoft.com/directx/advanced-shader-delivery-is-available-now-across-hardware, 21 Oct 2026) [O]: works on RDNA 1 to 4; not yet Steam. .../advanced-shader-delivery-expands-public-preview-with-amd (15 May 2026, changed 11 June) [O]: Forza Horizon 6, 4 s instead of 1.5 minutes on an RX 7600.

**Shipped games**
- Kingdom Come: Deliverance 2, talk at GDC, 10 March 2026 [S; slides refused, 403]: 1,400 people, 70 at the best level, 60 pictures.
- The recommended machine of the same game, RX 6700 XT for 1440p at 60 [S]. Silent Hill f, 300 ms [S].
- Assassin's Creed Unity, GDC 2015 [S]: 40 full minds, 120 good models. Marvel's Spider-Man, GDC 2019 [S]: over 20 m a second.

**three.js** (github.com/mrdoob/three.js; r187 = 7e89746, 30 Oct 2026; r188 = ef8cc643, 21 Dec 2026; dev = 9f75186, 27 Dec) [O code]
- MeshletDrawingPipeline.js, MeshletGeometryUtils.js, VisibilityBufferDrawingPipeline.js: what the fine path takes and refuses, no streaming.
- Pull requests 35693 (people in it, not merged), 36134 (depth in walls, not merged), 35965, 35981, 35944 (merged), 36075 (dev).
- WebGLTextures.js, WebGLRenderer.js, KTX2Loader.js: layer by layer, Zstandard on the main thread, lost device.
- Forum discourse.threejs.org: 91904 (29 May 2026) old renderer comparison; 95624 (21 Oct) clean-up stops in WebGPU; 99320 (17 Dec) ten animals; 74664 (2024-2025) card memory; 66969 Shade: closed source. [O]

**Other code**
- github.com/null3d-engine/null3d de29dda (26 Dec 2026; MIT or Apache-2.0) [O]: .dev/benchmarks.md, .dev/benchmark-results.md, bench/results/20261104-155425-bench.json, .dev/tested-devices/macbook-pro-chrome/20261204-211500-r187-compare-ramps.md, decisions D-10, D-20, D-93, D-121, D-161, D-322: both three.js renderers with 500 people; three.js's meshlets in the desert; the visibility buffer that holds no picture rate.
- github.com/ericflo/webgpu-virtual-mesh 563e2b0 (5 Dec 2026; Apache-2.0) [O]: streaming of fine detail, the one AMD figure.
- github.com/agargaro/instanced-mesh 56786de (6 Oct 2026; MIT) [O]: many copies with own poses in WebGL.
- github.com/ArndRosemeier/Actors 225c6ed (25 Dec 2026; MIT, bodies CC0) [O README].
- github.com/nvpro-samples/vk_lod_clusters 5da505b (4 Dec 2026; Apache-2.0), github.com/zeux/meshoptimizer 67a14bf (12 Dec 2026; MIT) [O README, clusterlod.h].
- github.com/bevyengine/bevy, main of 27 Dec 2026, crates/bevy_pbr/src/meshlet/mod.rs [O]: its limits and its own warning for small scenes.
- github.com/nwpointer/poppom 6f586cb (15 Dec 2026; MIT by package.json), github.com/SkyeShark/threejs-silhouette-pom b4937ab (25 Jul 2026; MIT) [O]: depth in walls and its price on an Apple chip.
- github.com/kylegrover/glslop-studio f551c96 (25 Dec 2026; CC0), docs/COMPILE-COST.md [O]: 1,369 s against 40 s on an RTX 3090, to the first drawn picture; rules for FXC.
- github.com/khk1997/VFX-Playground 0243ec0 (14 Oct 2026; no licence looked for, nothing taken) [O README, in Chinese]: 154 s against 20 s on an RTX 5070 Ti; what Vulkan changes in the picture.
- github.com/vegarringdal/webgl-mem 6328852 (6 Dec 2024) [O]: about 8.3 GB in one page on a 12 GB card.

**Chrome, ANGLE, Dawn, V8** (main branches of 27 Dec 2026, Chromium 162.0.8243.0) [O code]
- gpu/config/gpu_preferences.h and .cc, gpu/config/gpu_switches.cc, gpu/ipc/host/gpu_disk_cache.cc, net/disk_cache/disk_cache.cc, net/disk_cache/blockfile/backend_impl.cc: 6 MB store, its switch, one eighth for a single shader.
- angle: src/angle_program_serialize_data_version.gni, MemoryProgramCache.cpp, Renderer11.cpp, ProgramExecutableD3D.cpp, HLSLCompiler.cpp, gni/angle.gni: why every update empties the store and why it cannot be shipped; FXC; Vulkan is built in on Windows.
- chrome/browser/about_flags.cc, ui/gl/gl_switches.cc: Vulkan gone from the settings page, still a switch.
- dawn: Features.cpp, Limits.cpp, Constants.h, PhysicalDeviceD3D12.cpp, ResidencyManagerD3D12.cpp, RenderPipelineD3D12.cpp, Device.cpp, dawn.json: features, limits, memory, own store.
- v8: v8-internal.h, heap.cc, wasm-limits.h; chromium sandbox_win.cc, gpu_data_manager_impl_private.cc: memory limits, two-loss rule.
- developer.chrome.com: new-in-webgpu-157-160 (15 Dec 2026), 155-156, 153-154, 151-152, 149-150, 147-148, 144, 139, 136; Chrome's two-week release cycle (from Chrome 153, September 2026) [O].
- chromestatus.com features 5172548013916160 (HTML in canvas, 157), 4882016087703552 (64-bit atomics, 157), 5199437611794432 (immediates, 150) [O].
- learn.microsoft.com, timeout detection and recovery [O]: two seconds. electronjs.org, Electron and the V8 Memory Cage [O]: 4 GB.

**Not opened:** media.gdcvault.com (403), Epic's Level Streaming Hitching Guide and the release notes of 5.6 to 5.8 (empty shells), X posts, films, GitHub issue pages, issues.chromium.org.

Written to its end: Sun Dec 27 13:08:29 UTC 2026

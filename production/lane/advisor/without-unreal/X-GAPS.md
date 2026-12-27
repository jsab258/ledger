# What people on X show that closes a gap to Unreal 5.9 (read 26 December 2026, 13:01 to 13:20)

## Answer to ASK-X.md of 27 December, 12:25 UTC (written 15:23 Vienna)

- Pages 1 to 4: the owner allowed 18 sites for your session at 13:36 Vienna (gpuopen.com, dev.epicgames.com, discourse.threejs.org, techpowerup.com, techspot.com, computerbase.de, chromestatus.com, learn.microsoft.com and others). Try them yourself first; what still refuses, name here again in ASK-X.md. Digital Foundry and GameGPU are not on the list: search results only.
- X, 5 to 7: not looked up yet; the browser needs a choice of the owner first. Do not wait for it. Write "not answered" in GAPS.md for these three where nothing else covers them.

## What changes the picture

1. A three.js game already runs as a Windows program with ray traced light: BLITZWRECK (initcore) keeps its three.js code and adds a DirectX 12 renderer beside it. His own numbers: 100 pictures a second at 2560 x 1440, 250+ with invented in-between pictures, all on an RTX 5090. Not a radical rebuild: one hook in the scene pass, the rest is plumbing.
2. AMD's FSR 4.1.2 runs on RX 6000 cards under DirectX 12 AND, since 28 October, Vulkan (KNOWN.md still says DirectX 12 only). AMD lists 2.46 ms on an RX 6700 XT at 2560 x 1440. A browser cannot load it; a program of our own can. This is the strongest single reason for leaving the browser window without going to Unreal.
3. The ray tracing shown is NVIDIA work. The cleaning step it leans on (DLSS Ray Reconstruction) does not run on our card, and AMD's own version needs an RX 9000 (wccftech, link in table 8). No measurement on any AMD card was found. Do not plan on ray traced light for the RX 6700.
4. ThreeRT (MIT engine, three.js scenes in a native program, ray tracing, FSR) lists RX 6000 and Windows. But initcore measured about 15 pictures a second on an RTX 5090 with its first version (14 November); a second version came on 18 December, and a user reported on 19 December that the Windows build never finished loading. Test it, do not build on it yet.
5. Very fine geometry is no longer an Unreal monopoly: three.js itself took in a Nanite-like path (after our 0.187.0 or in it, sources differ). It helps dense solid things, less so leaves; people with bones are not in it yet.
6. Crowds: an open three.js change draws 1,024 moving people in 7.0 ms instead of 29.3 ms (author's figure, machine not named). Twenty near and sixty in view is far below what others show; the open question is our quality of person, not the number.
7. Light over a day without eight sets of pictures: Marco Fugaro works out beforehand how light travels, then changes the hour and switches each lamp live, 60 pictures a second on a MacBook. One room, still objects only, code not out. It fits our baked light trial better than any other find.
8. Faces: good MetaHuman skin in three.js is shown by several people. Hair is the weak spot even for the best of them, though one shows moving hair at 60 a second on an M1.
9. Still open everywhere: natural movement and two people touching. The one clear case of someone leaving three.js this week (to Unity) names sliding feet, a weapon that will not stay in the hand and the cloak. Leaving the browser fixes none of that for us.
10. Nobody was found who shipped a large three.js game on Steam and wrote about it. Judged by X alone: a Windows program of our own around our three.js code looks possible, light and enlarging are answerable, movement and proof on an AMD card are not answered.

## How to read the tables

Everything comes from posts, their replies and a few pages opened from search. "Film only" means I read text and saw that a film was attached; I did not watch or play anything. Nothing was run. Most GitHub links in the posts were refused by the reading service and not found by search, so "code opened" appears nowhere: where a link to code exists, it says "code linked, not opened". Pages read through the service came as summaries, some from stored copies. Speeds are the makers' own unless marked.

## 1. Crowds of moving people

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| AJSturrock, https://x.com/AJSturrock/status/2131851165814141438 ; summary by reactthreefiber, https://x.com/reactthreefiber/status/2132951360937066722 | A change offered to three.js itself (number 35693): people with bones drawn through the new fine-geometry path. 1,024 people, 29.3 ms down to 7.0 ms, with faces that move | 12 and 15 Dec | Author's benchmark, machine not named. Code linked, not opened | Sixty in view would be cheap if it is taken in and works with our MetaHumans. Watch the change; do not depend on it | Still open on 15 Dec: today bones skip the fine-geometry path and are drawn the ordinary way |
| AJSturrock, https://x.com/AJSturrock/status/2132201070193508571 | One million marching soldiers in a browser; full models near, pictures far away; the graphics card sorts and animates | 13 Dec | Film only; no speed or machine given | The recipe (near model, far picture, sorting on the card) is right for sixty in view, ours is small beside it | Asked about memory: "completely flat", all of it set aside at the start. All soldiers are alike; ours are 119 different people |
| Alex Goldring (SoftEngineer, engine "meep"), https://x.com/SoftEngineer/status/2132262029595431338 | Says his browser engine handles about 10,000 people with bones | 13 Dec | Claim in a reply, nothing shown | Direction only | None on this point |

News since the field research: numbers are solved by several people. Nobody shows sixty different, well dressed, near-quality people. Our own sixteen MetaHumans at 60 a second remain the best evidence for our case.

## 2. Light that bounces and changes over a town

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| Marco Fugaro, https://x.com/marco_fugaro/status/2130968685120483513 and article post https://x.com/marco_fugaro/status/2135718547955601702 | Light paths worked out beforehand in three.js; the hour of day and every lamp can still change, and the whole room answers | 10 and 23 Dec | Film; article with a breakdown of the frame linked, not opened (refused). 60 a second on his MacBook | Best match for a 24-hour day: could replace "six to eight pictures of the sky per street". Add it as a third way in the baked light trial | His own words: moving furniture means working it out again, some seconds; reflections are "cheap" probes with faults here and there; code "at some point". An interior, not a town |
| Alex Goldring, https://x.com/SoftEngineer/status/2131650817778438402 | The Bistro street scene with bounced light and 127 moving lights, "240 FPS", WebGPU | 12 Dec | Playable link, not opened; machine not named | A street at night with many lamps is possible in WebGPU | None read. From his forum thread (https://discourse.threejs.org/t/shade-webgpu-graphics/66969?page=7 , read as a stored copy): baking 363,722 light points took about 14 s on an RTX 4090. The engine's package page (stored copy) says all rights reserved, so read for method only until its terms are clear |
| oddjolt, https://x.com/oddjolt/status/2116616806995833109 | three.js r187 has its own light baker (Ben Houston); a game where moving a wall bakes the light again in about 0.8 s, "even on a phone" | 31 Oct | Playable on itch.io, not opened | We are on 0.187.0: baking may be possible without Blender, inside our own tool. Cheap to try | None read; the scene is small |
| Ben Houston, https://x.com/benhouston3d/status/2122411091439583724 | A plan and articles to bring three.js to the quality of recent big engines: probes, baking, reflections, enlarging over time | 16 Nov | Post and replies read; articles not opened | The parts arrive in three.js one by one through 2027; we need not write all of them | Cody Bennett is unhappy with the flood of machine-written changes in three.js. Houston himself: incremental loading and hiding what is covered are missing too |
| WrongNebula, https://x.com/WrongNebula/status/2125937329248551253 and https://x.com/WrongNebula/status/2123644701610045696 | Bounced light without baking, moving objects, mirrors, in plain WebGPU | 20 and 26 Nov | Demo linked, not opened | Only if measured by us | Makio64 tested another speed claim by the same account and calls the numbers "massively inflated" (https://x.com/makio64/status/2121867658060845472). Treat all its figures so |
| Dimillian, Afterlight, https://x.com/Dimillian/status/2133924355809976440 | A browser game with its own light code, ported to Unreal 5.9 in a morning, then the lessons carried back to the browser | 18 Dec | Text and prompt; no numbers | A working order for us: use Unreal once as a teacher for the picture, then improve our own renderer. Needs Unreal on the PC for a day | "Which is faster now?" was asked and not answered. One reply warns about copyright if the model reads Unreal's source |

Nothing found: a whole town with bounced light through 24 hours in a browser, measured. Radiance cascades: experiments and plans only, no game.

## 3. Very fine geometry, and loading a large place

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| Dan Greenheck, https://x.com/dangreenheck/status/2116283720806105244 , https://x.com/dangreenheck/status/2116794119867527369 , https://x.com/dangreenheck/status/2117159035170381951 | three.js itself took in a Nanite-like path (change 35191); a demo of one billion triangles at 150 a second; his forest 60 per cent faster | 30 Oct to 2 Nov | Makers' figures, machine not named; demo linked, not opened | Brick, stone, carts, boats and cars could be finer without hand-made steps. Try with one of our fronts | His own: "still a bit slow", forests are not ideal for it. Posts disagree whether it is in r187 or only in r188; check in our copy |
| Alex Goldring, https://x.com/SoftEngineer/status/2131950293139021826 | Epic's City Sample moved to a browser in about three days: 834,676 objects, bounced light, textures and geometry loaded as needed | 13 Dec | Playable link, not opened | The best proof that a city far bigger than our quarter can be loaded piece by piece on the web | He says: needs good hardware, about 1 GB before it starts, 89 GB on the server, some surfaces wrong. One user with an RTX 5080 could not get it right (Firefox, he guesses). No people or cars in it |
| ericflo, https://x.com/ericflo/status/2129085785773338991 | A Nanite-like engine in WebGPU, made with Gemini 4 Neon; Apache-2.0 according to reactthreefiber | 5 Dec, news 23 Dec | Code and demo linked, not opened | Open code to learn from | None read |
| apekshik, https://x.com/apekshik/status/2122041787984613476 | The same idea for three.js | 15 Nov | Code linked, not opened | As above | None read |
| Marco Fugaro against Adriaan, https://x.com/marco_fugaro/status/2136148404715548779 | An argument: Fugaro finds it works only on strong machines until browsers offer more | 24 Dec | Replies read | Our one target card is strong enough to try; do not promise it for weak PCs | Chrome has since brought one missing piece (64-bit atomics, https://x.com/miketuritzin/status/2133012182673842249 , 16 Dec) |
| Adriaan, https://x.com/Adriaaaaaaaaanz/status/2125939038691733874 | Asks how others load geometry fast; browser storage is "still quite slow" | 26 Nov | One man's words | In a program of our own files are read straight from disk | No answer came |

First sight of a thing: a three.js forum test (https://discourse.threejs.org/t/webgpurenderer-2x-slower-cpu-and-5-10x-slower-first-frame-than-webglrenderer-on-many-mesh-scenes-r183-same-on-both-backends/91904 ; r183, May, RTX 4090 laptop, 4,000 objects; read) has the newer WebGPU renderer at 9.7 ms of processor time against 4.5 ms for the old one, and 167 against 32 ms for the first picture. No maintainer answered there, and I found no later measurement. So moving to the new renderer for its features may cost us speed with many separate objects: measure before switching.

## 4. Shadows, mirrors, wet ground

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| pushmatrix (Shopify), https://x.com/pushmatrix/status/2128134410180448618 | A finished browser skating game with virtual shadow maps (only the shadow tiles the camera needs), "4K 120fps", under 20 MB; three months, hand-made models | 2 Dec | Released game; thread read, not played; machine not named | Sharp shadows near and far without Unreal, from a shipped game. The thread explains the method: worth reading whole | Drawn look, not realistic; ordinary cascades were too dear for phones |
| Alex Goldring, https://x.com/SoftEngineer/status/2133825785580388690 | Virtual shadow maps with fine geometry and lit haze | 18 Dec | Playable link, not opened | Same method in a realistic scene | None read |
| initcore, https://x.com/initcore/status/2134044806984933466 | A diner at night in the rain: neon on wet asphalt, ray traced | 18 Dec | Film only, RTX 5090 | Shows the goal for our wet night street | His hardest fault was flicker of neon, fire and wet asphalt. Relies on NVIDIA's cleaning step |
| Dan Greenheck, https://x.com/dangreenheck/status/2135278634814345317 | Manhattan with his own WebGPU renderer by Opus 5.6: traced reflections on walls and wet ground, baked light; 50 to 60 a second | 22 Dec | Film only, machine not named; engine to be opened later | Traced reflections in a plain browser page, by the same model we use. Follow for the code | "Can you walk into buildings?" "He wants it all!" So no rooms yet |

Nothing found: a good live mirror in a room, in the browser, with people in it.

## 5. Skin, hair, eyes

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| ptb_games (Pavel), https://x.com/ptb_games/status/2128087661349085476 | A MetaHuman in three.js with his own skin, light and face movement; says it beats the stock Unreal look | 2 Dec | Film only; runs on his machine, not published | The skin gap can be closed with shader work. "Putting a MetaHuman on the web is the easy part now"; the skin was the tricky part | "Where the groom though" (Matt Workman). He himself: stock hair is "still nowhere near realistic to me" |
| ptb_games, https://x.com/ptb_games/status/2132557518861631700 | Mesh2Hair: turns the solid hair of a made figure into single strands, also moustaches | 14 Dec | Code linked, not opened, terms not read | Of use only for heads that did not come with strands | None read |
| nybobs, https://x.com/nybobs/status/2135458767018070494 | Moving hair on MetaHumans in three.js, 60 a second on a 16 GB M1 MacBook Pro; written by Astra 6.3 | 22 Dec | Film only; no code | The best sign that live strands are affordable: M1 is weaker than our card. One head, not twenty | How the hair shades itself was asked, not answered |
| pveerina, https://x.com/pveerina/status/2135850402503651509 | A human renderer in the browser that "Claude thinks" is getting near MetaHuman | 23 Dec | Film only; replies not read | Watch | The judge is the maker's own model |

Nothing found: eyes as a subject of their own; a speaking, well lit MetaHuman face in a playable browser game. Humanoit is already in the field research; Mesh2Hair and the hair by nybobs are the news.

## 6. Cloth that moves live

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| dextune on Open Cloth Sim, https://x.com/dextune/status/2135691914405937289 | A library for game figures with bones: finds what is held and where the body touches, moves cloth by few control points instead of every triangle; has a three.js part | 23 Dec | Post only; project page not found by search | The nearest to our need: a coat tail or skirt on a walking person at low cost. First thing to look up on the PC | None read |
| XAFODIAN, https://x.com/XAFODIAN/status/2129444346395021759 and https://x.com/XAFODIAN/status/2129835044369846732 | Runway clothes with 62,000 moving points and cloth that does not pass through itself; then the same walk with NVIDIA's learned solver (NeDO) | 6 and 7 Dec | Film; says it is live in the browser; machine and speed not named | One figure at full quality is possible live; twenty are not shown | The bodies are invisible: contact with a visible body is exactly what one cannot judge |
| WebGL_WebGPU on NeDO, https://x.com/WebGL_WebGPU/status/2133926981666283705 ; WrongNebula's small version, https://x.com/WrongNebula/status/2129961731015553343 | A learned solver that stops cloth passing through itself; a three.js port by scottstts | 7 and 18 Dec | Posts only | Could repair pushed-through cloth near the camera | The small version comes from the account whose other figures were called inflated |
| dextune on Blender-Kimodo-NeDO, https://x.com/dextune/status/2134529236614484425 | Movement from Kimodo drives cloth in Blender and saves the result | 20 Dec | Post only | Baked cloth for set movements (walk, sit, fall), nothing to work out in play | None read |

Nothing found: a thick coat over a jacket on a man, live, in a browser; any figure for an AMD card.

## 7. Movement, and two people touching

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| MotionBricks in browsers: monoradio102, https://x.com/monoradio102/status/2116102225705730249 ; victormustar, https://x.com/victormustar/status/2116150515763646907 | Movement made live from the keys; "weirdly lifelike" | 28 to 30 Oct | Playable pages, not opened. The ports were already known to us; news from the model page (https://huggingface.co/nvidia/motionbricks , read): the weights may be used commercially, code Apache 2.0, but the sample movements only for testing | Terms no longer stand in the way. Speed on our card remains the open test | megyo9 (https://x.com/megyo9/status/2116318990847070656): about 100 ms a go, results "too simplistic", often little different from ordinary blending |
| swapp19902, https://x.com/swapp19902/status/2136563828691464599 | A wrestling game in three.js: suplex, body slam, punches, taken from AI films, built with Claude Code | 25 Dec | Film only | The only find with two bodies in contact in the browser. The way (a film of two people, then movement for both) could serve hand over, push and hold | No replies read; whether hands really hold is not known |
| naurk_dev, https://x.com/naurk_dev/status/2123918034087690535 | Motion matching beside an ordinary state machine, same clips, playable in the browser (Godot) | 20 Nov | Playable on itch.io, not opened | A page he can try himself to see whether the method is worth it | The open question of the post is which feels better |

Nothing found: motion matching inside three.js; two people in contact worked out live; Kimodo used in a browser game. The physics walker of eichiyorozu gave no news.

## 8. Enlarging the picture and ray tracing outside Unreal

| Who and link | What is shown | Date | How checked | What it would mean for us | Doubts |
|---|---|---|---|---|---|
| AMD FSR 4.1.2, https://gpuopen.com/manuals/fsr_sdk/techniques/super-resolution-ml/ (page read); posts: No Man's Sky, https://x.com/Griff_/status/2125671789724381667 | Learned enlarging for RX 9000, 7000 and 6000, DirectX 12 and Vulkan; a shipped Vulkan game with its own engine took it in within a month | 28 Oct, 25 Nov | AMD's table: RX 6700 XT at 2560 x 1440 2.46 ms; RX 6900 XT at 3840 x 2160 3.19 ms (its fastest setting) | Ours has 34 per cent more points and the plain 6700 is slower: my guess is 3.5 to 4 ms at 3440 x 1440, out of 16.7. Must be measured. It needs from our renderer: movement of every point, depth, a small shake of the camera. Whether our three.js build can hand these over is to be checked | Comes as AMD's signed files with its own terms; not possible inside a browser. Invented in-between pictures on RX 6000: not stated. AMD's cleaning step for traced light is limited to RX 9000 (https://wccftech.com/amd-releases-fsr-sdk-2-4-with-fsr-4-1-2-support-for-radeon-rx-6000-gpus-ryzen-apus-vulkan-support-and-improved-frame-pacing , read) |
| initcore, BLITZWRECK, https://x.com/initcore/status/2134034655511032202 , https://x.com/initcore/status/2132707865848873029 , https://x.com/initcore/status/2136553643243601945 | Same three.js code in browser, iPhone and Windows. On Windows WebGL calls run through NativeScript Canvas on DirectX 11; a DirectX 12 renderer on the same card adds shadows, reflections, bounced light | 15 to 25 Dec | Films, devlog linked but not opened; playtest sign-up open. RTX 5090: 100 a second at 2560 x 1440; about 6 GB of graphics memory | The middle way in the flesh, by one man with agents. For us the same bridge could carry FSR 4.1.2 instead of DLSS | No page on top, so the whole on-screen display had to be built again in 3D. Flicker took longest. Nothing on AMD |
| ThreeRT (Meshy), https://x.com/ThreeRT3D/status/2134642529807303011 , https://x.com/ThreeRT3D/status/2136454825244266976 ; page read: https://tympanus.net/codrops/discover/threert/ | Runs three.js scenes in a native program with traced light; the new version is an addition to the three.js WebGPU renderer and works with r188 | 13 Nov to 25 Dec | Codrops lists Windows with DirectX 12, RX 6000 and later, FSR. Makers' figures: 15.5 ms at 1280 x 720 on an M3 Max; films on an RTX 5070 | MIT engine, so usable. As a ready app it gives game code no network and no files: no live talk, no saves. We would have to build our own program from it | initcore, 14 Nov: about 15 a second on an RTX 5090 in a simple scene, "not ready for us yet" (https://x.com/initcore/status/2121711249205649702). 19 Dec: Windows version never finished loading for one user; the makers answered that a fix was coming |
| MegaBrowser (ptb_games), https://x.com/ptb_games/status/2134702033747771481 | A browser of his own for games: neural rendering in any web game, ray tracing, less memory than Chrome; wants "play on the web, ship to Steam" | 20 Dec | First public alpha, Windows, open code, not opened. 1 ms at 1920 x 1080 on an RTX 4080 | The idea counts: a browser we ship ourselves can have what Chrome lacks. This one is for NVIDIA | Softonic: heavy ghosting, flicker, displays out of place. Weights not included; the maker points to files in another NVIDIA project |
| CastellanoWorks, https://x.com/CastellanoWorks/status/2110784317475504505 | Path tracing in a browser, 1.6 billion triangles, people with bones, own cleaning step | 15 Oct | Film only, M1 Pro; no speed given, not published | Too early | Someone asked on 28 Nov why it has gone quiet; no answer seen |

Nothing found: hardware ray tracing in ordinary WebGPU in Chrome; every case uses a changed browser or a native program.

## 9. People whose AI wrote its own engine

| Who and link | What came out | Date | How checked | What it would mean for us | Doubts from the replies |
|---|---|---|---|---|---|
| SamGCoder, https://x.com/SamGCoder/status/2136663554896101588 | A winter wood by a river, path traced, Rust and Vulkan, with Opus 5.6; the project is called EnglandRPG. Four hours for the scene, weeks for the engine before it | 26 Dec | Film; code linked, not opened; speed and machine not given | Shows how far our model gets in a native renderer. A landscape: no people, houses or traffic | Floating leaves, water cutting into the bank, bent branches too regular |
| SeanPinnock, Talos, https://x.com/SeanPinnock/status/2132888284900606079 | An engine in Rust made for agents: same input gives same result, runs without a picture for tests, game code in TypeScript | 15 Dec | Film, 1.25 million views; waiting list only, not open | Two ideas to copy whoever wins: exact replay of a fault, and many games run at once without drawing. Not something to build on | "Launch" meant a waiting list. "Not open source?" asked many times without an answer I saw. DoctorGester: the flaws of its traced light show in the first clip |
| spawn, https://x.com/spawn/status/2128976985389240367 | An engine made in 50 days with about 2 million dollars of tokens | 4 Dec | Their word | The price of a general engine. We need only what one game needs | Replies not read |
| ethanplusai, https://x.com/ethanplusai/status/2135755670200762853 | Snowboarding game, own engine in C++ and Metal, by Astra 6.3 and Opus 5.6 | 23 Dec | Film only; Mac only | Two models checking each other is the method | Replies not read |
| simonsvnt, https://x.com/simonsvnt/status/2133695543100772649 | A medieval village in the browser without three.js, 100+ hours, one or two agents | 17 Dec | Film; playable claimed, not opened | Closest in kind to our quarter, still in the browser | Replies not read |

Pattern: landscapes, vehicles and single rooms. No own engine was found with a street of believable people, talk and saves. Several run on Macs only.

## 10. People who changed over, and why

| Who and link | From and to | Date | Reason | For us |
|---|---|---|---|---|
| nicky_tengku, https://x.com/nicky_tengku/status/2136735648300269624 | three.js to Unity, after 20 minutes of game | 26 Dec | Sliding feet first, then weapons that would not stay in the hand, then the cloak; ready tools for movement, light and porting; "building my game", not tools. The move itself took one full day | The clearest warning: movement and touch, not light. Unity already held a finished movement pipeline from another game. Several replies agree; one says Godot is not ready either |
| Multi_Serio_Ai, https://x.com/Multi_Serio_Ai/status/2136656393088442525 | Tells everyone to use Unity or Unreal instead of three.js | 26 Dec | FSR and DLSS can be added with one line of request | 49,000 views, no project behind it. The point about enlarging is right and is answered in 8 |
| BrakesAreDLC, https://x.com/BrakesAreDLC/status/2133678946722181127 | three.js to Unreal, day 2 | 17 Dec | Not said; thread not opened | Film only |
| Dimillian, see 2 | Browser to Unreal and back | 18 Dec | To learn what the picture lacked | The only one who came back, and he says the browser version gained from it |
| initcore, https://x.com/initcore/status/2133946572434186254 | Stayed with three.js, added a small native program | 18 Dec | One set of code for web, phone and Windows | See 8 |

Nothing found: a finished game moved from Unreal to three.js or an own engine for good.

## 11. three.js and web games on Steam

| Who and link | What is shown | Date | How checked | For us |
|---|---|---|---|---|
| iamarkdev (Far World), https://x.com/iamarkdev/status/2130782390377431073 | three.js unchanged on top of a replaced graphics layer, packed as a program for Windows, Mac, Linux and phones; frame times "50%+" shorter in some cases; MIT "soon" | 9 Dec | Claim; used in their own phone app; code not out | If it appears it saves us weeks. The gain is measured against web views in phone apps, not against Chrome on a PC. No web page on top of the game |
| initcore, BLITZWRECK, https://x.com/initcore/status/2134858937719775412 | Playtest sign-up open, Windows program with ray tracing | 21 Dec | Not released | Follow: he will meet our troubles first |
| Fernando_Her85, https://x.com/Fernando_Her85/status/2131406633339088999 | three.js and React game at 68 a second on a Steam Deck | 11 Dec | His word | Small machine is enough for a small game |
| chris_bgp, https://x.com/chris_bgp/status/2120784225267843479 | Recommends three.js in Electron on Steam as a business | 12 Nov | Opinion | No experience behind it in the post |

Nothing found: a released, large three.js game on Steam with a report on crashes, overlay, controllers or saves. The search brought opinions, automatic answers and launch films. One passing remark warns of trouble near 4 GB, without a case (https://x.com/MisterPissFist/status/2136321981297676613).

## The three smallest tests that follow from this

1. FSR 4.1.2 on his card at 3440 x 1440, with AMD's own sample or a small program fed with frames from our game. Pass: under 4 ms and people's edges clean while walking.
2. ThreeRT's newest Windows build with one of our street pieces on the RX 6700. Pass: starts, 60 a second at 1920 x 1080 with light on. A fail costs an hour and closes the question for now. It means installing a program from outside: his yes first.
3. In the baked light trial, a third way after Fugaro: the light paths of twenty metres of street worked out once, then the hour and the lamps changed live. Judge with the other two.

## Ten people worth following for this question

1. initcore: our middle way, a few months ahead
2. ThreeRT3D: native three.js with traced light
3. SoftEngineer (Alex Goldring): city, geometry, shadows and light in WebGPU
4. marco_fugaro: light that is worked out beforehand and still changes
5. benhouston3d: what arrives in three.js itself
6. dangreenheck: own WebGPU renderer with Opus 5.6, tests new three.js parts honestly
7. AJSturrock: people with bones in the fine-geometry path
8. ptb_games: MetaHuman skin in three.js, a browser of his own
9. SamGCoder: Rust and Vulkan with Opus 5.6
10. iamarkdev: packing three.js games as programs

Also makio64, because he measures other people's claims.

## Searches that brought nothing or little

- AMD or Radeon together with ThreeRT or MegaBrowser: no measurement.
- FSR 4 together with WebGPU, three.js, wgpu or Bevy: nothing; only finished games and AMD news.
- "two characters", handshake, grapple, active ragdoll, foot sliding with three.js: only wrestling games.
- Wet asphalt, puddles, screen space reflections, planar reflection: the first search came back empty, a second with simpler words gave racing games and the Shopify thread.
- Stutter, shader compile, memory leak, world streaming: tools for smaller textures, no account of standstills in a real game.
- Steam with Electron or Tauri: no finished game.
- Search engine for Open Cloth Sim, the BLITZWRECK devlog, Fugaro's article, Goldring's Bistro code, EnglandRPG and MegaBrowser's code: not found, so not opened. The session that can read GitHub should open them.

How it was read: about 30 pages of X in one tab of its own (closed at the end; one empty tab of the tool's window was left open) and about 30 searches and pages elsewhere, 20 minutes. Nothing liked, followed, posted, signed in or downloaded. Advertising threads ("20 repos", "goldmine") were left out.

## Added 26 December, 18:40: the owner's find, a counter-example for Unreal

RezAIT00, https://x.com/RezAIT00/status/2136837820169773061 (26 Dec), code https://github.com/RezAIT00/backyard , read in the browser: post, film (four moments), README. "Backyard": a walk through an American small town in spring, Unreal 5.8, Opus 5.6, "around 15 hours", 13 GB, playable for Windows.
- What is seen: a street, a garden and a shop window by day that pass for photographs at first sight. No people, no moving cars, no tasks; first person.
- Where it comes from: scans and ready models (Megascans, Poly Haven, ambientCG, Sketchfab CC BY) under Unreal's light, and a film made in Blender first as the target the game had to reach. Not from surfaces drawn in code.
- What it costs: his own words: 72 to 77 pictures a second at 2560 x 1440 on an RTX 5090, about 15 GB of graphics memory wanted, run on one PC only. Our owner has an RX 6700 with 10 GB at 3440 x 1440.
- To answer in GAPS.md: how much of this look is scans and light worked out beforehand (possible in three.js), how much is Unreal's own (Lumen, Nanite), and what the same thirty metres would look like and cost in our renderer with the same kind of scans.

## Added 26 December, 19:50: the owner's finds of 19:43

1. **EnglandRPG (SamGCoder), the nearest thing to LEDGER anybody has shown without Unreal.** https://x.com/SamGCoder/status/2136890126517358891 (26 Dec, film looked at in three places), code https://github.com/SamG-Coder/EnglandRPG (README read; MIT; third-party terms beside it). Own engine in Rust and Vulkan, path traced light, DLSS. York in 1368: about 2,500 houses, some 690 named people with trades and days, 110 bodies shared between about 600 of them; a market, shops, a church; "everybody knows only what they have seen or been told"; owner of a stolen thing, neighbours, constable, watch, price on his head. Third person, horse. Made with our model (see section 9: weeks for the engine). What is seen: houses, square and church by day look better than ours; people are stiff ("the animated characters need work", a reply); streets are empty but for the market.
   - The wall: NVIDIA only (hardware ray queries and DLSS required), tested on one RTX 5080, drawn at 1707 x 960 and enlarged to 2560 x 1440. Nothing for the owner's RX 6700 as it is.
   - OPEN THE CODE, these pages first: Architecture; Light transport; More people at once (how 700 are carried); Its systems (the village's rules); Compare with a photograph and Film a walk (their way of judging); What works and what is still missing. Question for WAYS.md: what would this engine cost on an RX 6700 with light prepared instead of traced?
2. **Matsynth (xirtus)**, https://github.com/xirtus/Matsynth (seen through https://x.com/Jackmudr/status/2136675759536406734 , 26 Dec; repository not opened): Rust, 92 materials and 27 solid ones made by rule, a scanned cobble of 28 MB as 85 KB of data. Its own friends say: very near it still looks made, live reckoning costs pictures a second, better worked out beforehand. For us: loading, memory and walls that do not repeat; our test of November said a scanned brick beats a drawn one, so hold it against the scan.
3. Malé in 24 MB (Epic's man, inside Epic's tools; 11,198 buildings): a city as building instructions instead of finished files. We already do that (map.json, streets built by script). Nothing to take.
4. Fly round any city (praneelmkdir): real cities from the air. Nothing for a street seen from 1.7 metres.
5. 14,022 pictures of poses and clothes for picture models: nothing for us.

## Added 26 December, 20:05: the owner's finds of 19:57

1. **Cota 900 (R0qu3R1b31r0), the strongest browser picture of a car seen so far.** https://x.com/R0qu3R1b31r0/status/2136842544344408459 (26 Dec, "My Opus 5.6 Experiments"; film looked at in three places), playable at https://roqueos.com.br/jogos/cota-900 (the advisor's browser may not open that address; the owner was asked to try it on his PC). A race in the rain: wet road that mirrors, spray behind the cars, drops and wipers on the windscreen, a whole dashboard with hands on the wheel, haze over the hills, several cars. To find out: three.js or not, WebGL or WebGPU, how the road's wetness, the drops and the dashboard are made, what it loads, pictures a second. It is the bar for wet roads and for the cab close up.
2. **Zombie game in Japan, Unreal 5** (zun_ai_research, https://x.com/zun_ai_research/status/2136769446769479909 , 26 Dec): Opus 5.6 with UltraCode, 71 hours, about 20,000 yen by his word; a town from above at sunset, smoke, helicopter, a street with a man and a gun. Films of 28 seconds; a try-out in the browser is named, not opened. For the Unreal column: what an open town costs there.
3. Real street from a 360 degree camera with a car built in Blender over it (merlindotcom_): a film, nothing to walk in, light fixed, 2026 and not 1990. Not for us.
4. A shooter with local voices by Qwen3-TTS (Mike_McHodl): cartoon look; the engine is known to us (voices3 tried its invented voices: American).

**The owner tried Cota 900 on his PC (RX 6700), 26 December, 20:37:** "not impressed by cota, wasnt smooth at all but maybe something was running on the gpu here. graphic wise meh". A voice job of ours was loading the processor at that time, so the speed is no fair reading. The advisor had called it excellent from the film alone: films flatter; it is no longer the bar for our cab.

## Added 26 December, 22:20: the owner's finds of 21:25

1. **Live clothes by NeDO, the strongest of the five.** https://x.com/swapp19902/status/2136723049911390380 (26 Dec; film looked at in two places): a long coat in wool and in silk, a hoodie in a spin kick, sewn from GarmentCode pieces, "I direct, Claude Code builds it". Grey figures, a film, speed and machine not named. The solver is open (Apache), 110,000 numbers small, trained once and good for any garment; page of everything built with it since 6 December: https://zhoujingyu.com/nedo/ . For the browser: https://github.com/scottstts/NeDO-Web-Sim (Three.js, WebGPU sum beside a WebGL picture, sewn pieces, layers; asks for 2,000 to 2,500 points a figure); https://github.com/wrong-nebula/tinyNeDO (27 KB, also Vulkan, so usable in a program of our own). Paper on an RTX 4090: two layers at 65 pictures a second with 5 rounds; five rounds broke down in a violent dance. Known weakness: cloth that hardly moves looks "possessed". Nobody has measured an AMD card. Our clothes job tries it against our own cloth sum as soon as it goes on. Question for WAYS.md: live cloth near, recorded folds far?
2. **PixRenderer** (not in a link of his, seen beside it; https://github.com/Enderfga/PixRenderer , Apache, weights out): a model of 5 billion numbers paints a photographic film over grey boxes from an engine, 12 pictures at a time. The 25 pictures a second are two cards with an engine that is not out; the released one asks for an NVIDIA card with 24 GB. Same idea as https://x.com/tivollem/status/2136745079570338223 (Blender blocks to Seedance 2.5, a film made afterwards). Not for a game on an RX 6700; the look changes with every run. Useful as a picture of the goal: a street of ours painted over once, to see what is missing.
3. **Racing game in Godot** (bijanbowen, https://x.com/bijanbowen/status/2136883177356767270 , 26 Dec): motorway with thick traffic, sun, autumn trees; now opponents who change lanes and help each other. Cars and shadows sit well on the road; the trees are flat cards, the road is one long straight. For us only: traffic that behaves, in an engine that is not Unreal.
4. **Path tracing in Three.js** (https://github.com/erichlof/THREE.js-PathTracing-Renderer ): true light in small made-up rooms, grainy as soon as the camera moves. Not for play. Possible use: a true picture of one corner to hold our baked light against; Blender already gives us that.
5. **3DWorldBuilding.skill** (https://github.com/Newzil-git/3DWorldBuilding.skill , read): instructions for building a scene in Blender in stages, grey first, then materials, then light, always from the same camera against the last accepted picture. We work that way already. Worth taking: every building gets a mark, proven by a photograph, inferred, or invented, with its source beside it.

## Added 27 December, 00:47: the owner's finds of 00:43 (his word with them: "Doesnt mean we have to plan to do them. But at least analyze, assess, propose if/how to use")

1. **GARÚA (adam_rosler), the strongest claim so far for a town without an engine.** https://x.com/adam_rosler/status/2136941826288574517 (26 Dec, thread of seven, read whole; two stills looked at; no address to play found; he works at Google DeepMind; all numbers are his own). A district of Lima in true metres, 38 square km, 45,593 buildings, all enterable, 19 voiced missions, 2,556 lines spoken by a local model; about 20 hours of work with Opus 5.6, Astra 6.3 and Gemini side by side; own WebGPU engine (52,000 lines, 108 shaders, light worked out in the frame, soft contact shadows, sea mist), Jolt for things that fall, Blender run by script; no three.js. Seen in the stills: car, tunnel and night street good, the cat on the bonnet stands as if stuck on; people near by are not shown. Worth taking: real measured data instead of invention (we have map.json and photographs); a program walks a body through every door, stair and roof and through every hole blown into a wall; every subsystem had a builder and a separate reviewer; the picture laid beside a photograph from the same spot, faults listed, mended, drawn again. Question for WAYS.md: what does an engine of one's own bring over three.js at our size, and does the raw film of 1:33 at the end of the thread hold up?
2. **Conceptual Smooth Rigging** (gokayfem, https://github.com/gokayfem/conceptual-smooth-rigging , 25 Dec, repository read in part, not run). Instructions and 14 small programs for movement in Blender: hands that hold a surface, feet that stay, joints that do not pinch. Best page: skills/conceptual-smooth-rigging/references/interaction.md (one record for every touch: which patch of skin, on what, reach, touch, load, hold, let go, who owns the movement; the hold is never blended, only the way in and out; the body moves first when an arm does not reach). scripts/measure_motion.py measures sliding feet and hands. Its proof is one orc on a course; two people touching is not shown. For our jobs "hands" and "movement".
3. **Lada in the rain** (Reddit, u/TigranPapazyan, through https://x.com/AIVideoGaming/status/2136896073595818306 , 26 Dec): inside view of an old car, wet windscreen, evening light. The film is rendered offline, so it says nothing about speed. Rests on Strada, https://github.com/Leonxlnx/Strada (MIT, three.js 0.180, WebGL; not read by us): cockpits and lamp glass as Blender files, a light car of 189 KB for traffic beside the full one of 3 MB, mirrors on wet road renewed only when needed. For the cab, as reading.
4. **Dutch village with his own car** (YvoCilon, https://x.com/YvoCilon/status/2136872691080597631 , 26 Dec; three.js, Opus and Astra), playable at https://mostlyflat.appcore.nl (not opened). Below it a drive through Prague, https://praguedrive.k5.studio (not opened). Car clean, land plain.
5. **Live talk in a Madrid street** (PhotoGarrido, https://x.com/PhotoGarrido/status/2136924805639151618 , 26 Dec): very early; a small local model was too slow on his machine, so he pays now and has capped it at 2 dollars a day. We are further.
6. **Bodies that come apart** (Osmg900, https://x.com/Osmg900/status/2136879709401313626 , 26 Dec; s&box, 120 pictures a second by his word, machine not named): not our tone and another engine. Our guns need how a man hit moves, not this.

## Added 27 December, 01:27: movement, a round of its own on X (six searches, posts from 15 November on; his question of 01:24)

1. **MotionBricks fills the gap between two clips.** Atomic0111, https://x.com/Atomic0111/status/2132008759522447574 (13 Dec): two key poses and two Mixamo clips, the model makes everything in between, on the processor, in Blender. By his own words weak at complicated poses, good at the seams. We had tried it only as a maker of whole movements, never for seams, and seams are our weak spot. His add-on is not needed, the model is NVIDIA's (https://huggingface.co/nvidia/motionbricks ).
2. **A learned walk in the browser, to try by hand:** https://motionsynth.sweriko.com (three.js, WebGPU; code https://github.com/sweriko/ai4anim-webgpu , README read, not run; seen through https://x.com/_thegb_/status/2136243347098312911 , 25 Dec). It is Meta's and Starke's neural motion matching: one net walks, turns and stops a man live. Not for a game that is sold; the way may be learned from it, with our own clips.
3. **The method written out:** https://github.com/orangeduck/Motion-Matching (MIT, Daniel Holden; the code, not the recordings beside it).
4. **ARDY** (https://github.com/nv-tlabs/ardy , new version of 15 October, 30 pictures a second): makes movement along a path with key poses; NVIDIA measured it on an RTX 4090; its text part needs an account. Still too heavy live on his card, as noted on 7 October.
5. naurk_dev (20 Nov, see section 7): motion matching beside a state machine, playable, https://naurk.itch.io/gam-project .
Not found: anybody who shows natural walking in a three.js game of his own made with Opus 5.6. The posts "eight repositories make you a studio" show nothing playable.

## Added 27 December, 09:58: our own man, measured

Branch exp/human-1 (HOW.md, REPORT.md, pictures): a head and shoulders in three.js, skin and 94,000 hairs grown by code, 26 MB. In still pictures all 32 fresh judges put him ahead of our MetaHuman in Unreal (last round 63 to 76 against 34 to 39). On the owner's PC (RX 6700) he takes 10 ms a picture, speaking, from very near; window size not known; no work on speed yet. Not solved: speaking, long or curled hair, dark skin, body and hands. Branch exp/human-2: his jacket with recorded folds. Both belong into GAPS.md as our number today.

## 27 December, 13:08, by the advisor: results of our own since the last entry
- Clothes (branch exp/human-2, REPORT.md): folds worked out beforehand and played back by the graphics chip, 38,700 triangles, 3 thousandths of a second a picture; live cloth 25. Ahead of our earlier jacket in every blind round; moving in daylight and at one metre still told from real every time. Another garment about 5 hours, the same clothes on another body about 3, another movement half an hour.
- Bodies: Meta's MHR for men; MakeHuman (CC0) for women, because it has sliders for each measure of a woman's figure (production/lane/advisor/mandy-1). Open: one skeleton for all.
- The town as rules (branch pc2/rival-1, REPORT.md): 119 people, seven weeks in two seconds in plain JavaScript, a save of 1.4 MB. So nothing of the simulation asks for Unreal.

## Added 27 December, 15:43: the owner's finds of 15:32 (nine links; analysed and proposed, nothing decided)

1. **EnglandRPG, the motion studio: the strongest find, and it answers wish 5 of ASK-X (natural walking outside Unreal, with code).** https://x.com/SamGCoder/status/2137117864071176636 (27 Dec, film looked at in three places), code https://github.com/SamG-Coder/EnglandRPG (MIT; pages read, nothing run). Worth reading: docs/engineering/movement.md (turning, starting, stopping, sitting beside MEASURED people, each number marked measured, derived or chosen, with its source: half a turn of a person takes 3 to 4 steps in 1.7 to 3 s, the head leads the hips by 16 to 22 degrees, the first foot leaves 0.17 to 0.38 s after the head; his old one took eight little steps and turned in one piece); docs/engineering/gait.md (thigh, knee and sole angles over a stride; the author says these tables are from memory, not checked); docs/engineering/motion-studio.md and tools/motion/strain.py (458 lines, Python): cuts body and clothes into patches of 2.6 cm and warns when one is stretched, squeezed, folded, sags, or JUMPS (more than 2.4 m/s beside its bones). His limits are chosen, not measured. Use: for "clothes2" (our jacket shakes with every step) and "movement".
2. **OpenCV inspection** https://x.com/Che0dan/status/2137065298943766818 (after @gznnk_, 26 Dec; text read whole): silhouette of picture and reference compared by program, heat map of differences, defects cut out and enlarged, all views on one sheet; two or three views and lights kept back for the final check, one or two checks a round because pictures eat allowance. We measure already, but never against an approved picture. Use: Rita and Mandy, once he has approved a face sheet.
3. **Skirts after film** https://x.com/swapp19902/status/2136875447631929347 (26 Dec, one still seen): AI films of a woman turning in five skirts of different cloth, her movement put on a figure, NeDO works out matching skirts (satin: 85 g a square metre). The same order as our clothes2: film first, then ours beside it. Difference: AI film is not real cloth. Use: weight and cut a cloth named in numbers, for the women's skirts; real films stay our measure.
4. **Coral** https://x.com/kyron_k7/status/2136926967920476443 , code https://github.com/Kyron-k7/Coral (README, CREDITS read; MIT, not run): free roam driving in three.js with Rapier, day to night, traffic. His own measurement: 80 pictures a second at 1080p on a laptop with a fast NVIDIA card. People are Microsoft Rocketbox. One part is of interest: js/engine.js, engine sound worked out per cylinder at several speeds, with gears, no recordings.
5. **Four tools for movement** https://x.com/MengTo/status/2137122619698909310 : gait-motion-lab (https://github.com/na-bey/gait-motion-lab , MIT, read: a walk by rule with forces on the ground, model assumptions, not measured people; a teaching page), Scenario for Blender (a service with an account), Motion Lab (dragon), Conceptual Smooth Rigging (known since 26 Dec). Nothing we need beyond number 1.
6. **NVIDIA movement model** https://x.com/8x8x8_x/status/2137065943691927905 : by its numbers (350,000 movements, 15,000 a second, 2 ms) this is MotionBricks of April; known, stands as way b in the movement order. The 2 ms are not from an AMD card.
7. **NVIDIA Warp** https://x.com/EeAkkzdtv/status/2136804669137789337 : physics in Python, fast on NVIDIA only; on our PC the processor alone. No.
8. **London in Unreal** https://x.com/Gooslyy/status/2136880403122131091 (one still seen; "made with GPT-6.5 Astra + UE 5", maker on Reddit): five areas, wrecked cars, a gun, people "like seagulls". For the Unreal column: streets look good fast, people do not.
9. **Lada to Omsk** https://x.com/VpnGeodema/status/2137122788989079911 : posted by an advertiser for a VPN, maker not named, not found by search; one reader says it is Forza. One still seen: low sun, wet road, dirt in the headlamps. Not proven to be what it says. Mood only.

## Added 27 December, 23:13: the owner's finds of 23:11 (five links; analysed and proposed, nothing decided)

1. **NOBODY, a man of code: the best person without Unreal seen so far, better than our docker in its pictures.** https://x.com/ediz_mercan/status/2137246287665782863 (27 Dec 18:56), code https://github.com/EddizEge/nobody (MIT, read: README, notices, folders; pictures looked at; NOT run, so nothing seen moving). WebGPU, TypeScript, no libraries, one HTML file of 3.3 MB, 17,393 lines, written by Opus 5.6 in Claude Code from 23 to 27 December under one person's eye. Runs live, by his word smoothly on an RTX 4060 Ti, an RTX 2060 and an RX 580 (picture rate and size not named). What he does otherwise than we:
   - HE MEASURES PORTRAITS. Gemini drew one man who does not exist; from the pictures come the offsets of the head, 12,000 creases and 17,196 spots as strokes (place, direction, size, strength), colour, shine and relief as small grids, the movements of lips, lids and cheeks. Our docker grew all that by rule, and smooth cheeks were what judges named most. We have the pictures (Rita 4, Mandy 2b) and the way from picture to head (rita-1/faces/tohead.py). His measuring scripts are not in the repository: that part would be ours to write.
   - Skin: melanin, blood and oxygen per spot, 31 wavelengths, spread of .12 to 4 mm; pores scattered by a compute shader; finest relief as a cell pattern in true millimetres.
   - Eyes: ray bent by the cornea, relief of the iris, caustics. Hair: 197,162 single hairs drawn by compute, the three nearest kept per pixel. Three lamps with soft shadows; bounced light ray traced a little in every picture.
   - Flesh of 51,855 tetrahedra, 23 muscles.
   Against it: ONE head with the whole card; no body below the shirt; WebGPU while our game is WebGL; comments and names Turkish; ages of 8 are in it (we leave that out).
   PROPOSED: measure him on the owner's card (one head at half a metre, one and three metres, at 3440 x 1440), then write Rita's order with the measured portrait and his eyes, skin and hair as pattern, the docker's code as the fallback.
2. **Oslo as a shooter in one night** https://x.com/MrAndy/status/2137215522223620296 : three.js and Opus 5.6, streets from map and height data, figures from Tripo (paid), rented graphics cards (paid). Two ideas: a skill that grows with what worked and what went wrong after every game (as planned for our people); the ECHO OF A SHOT worked out from the buildings around, for the job "guns". Playable: fjord-city.kviskr.workers.dev, not played.
3. **MakeHuman** https://x.com/DimmensCK/status/2137211904942813191 : known; Mandy's body and the docker's shoulders come from it.
4. **Hair** https://x.com/WzrdOfGwendolyn/status/2137255781485719698 : one still seen, long brown hair, dense and credible; no code, no method told. Watch.
5. **Schoeppingen** https://x.com/stefan_hamann/status/2137113698141438143 : a real village out of open map data in a browser tab. Our town is invented. No.

DECIDED 27 December, 23:25 ("Ok"): 1. Nobody is measured in the stress job, Monday night (SOLVED.md, stress 8, pass lines fixed beforehand). 2. Rita's order takes the measured portrait, and his skin, eyes and hair as far as they are fast enough; else the docker's way plus the measuring (rita-1/NOTES.md). 3. The echo of a shot goes into the job "guns" on 1 January (SOLVED.md, guns 6).

## Movement written as code (his idea, 28 December 00:45: "What if we askes opus 5.6 max to just generate a realistic video of a person doing these mivements and tven read the code?")

Opus makes no film; what it calls a video is code that draws one. So the movement stands in the code as formulas and can be read out. What speaks for it: no joins at all, one formula from standing to running; every person his own numbers. Against it: written from memory it looks like a puppet unless held against measured people.
FOUND: https://github.com/PabloMesquida/three-procedural-locomotion (MIT, 0.x, state 55513e4 of 21 December, README, naturalness.md and limits read; pictures looked at, not judged as film; try it: https://locomotion.pablopx.com ). Exactly this for three.js: walk, jog, run, turn, stop, crouch, stairs, kerbs, a hand on the rail, point to point; no recordings; curves held against CMU recordings by a test; 0.1 to 0.2 ms a person on the processor; styles tired, heavy and others; 154 numbers. Its limits: Mixamo and Rigify skeletons only tested, going down stairs lands with a straight leg, no doors, no physics.
The other reading of his idea, a film from a film model and the movement read from it, was tried on 10 and 11 November (branch wip, production/research/ai-video-motion/VERDICT-2026-11-11.md): head and hands usable, legs and feet not.
PROPOSED, waits for his yes: a fourth way "d. movement as code" in the job of Tuesday (38-movement), one hour like the others, on the same twenty seconds: first Opus alone by his idea, then this library on Frank; the better of the two stands beside a, b and c.
HE, 28 December 00:49: "I was expevting like a 8-20h one shot w a goal. Not saying we svould do this, just asking id ot could work". So: NOT ordered, nothing added to Tuesday's job. His picture of it: one long run with a goal, as the driving (21.4 hours) and the docker (14.1) were made. Answer: yes for walking, turning, stopping, running; open for doors and hands on things; it stands or falls with the ruler (recordings of real people, curve by curve, and film at 60, not the model's own eye). Needs hardly any graphics card, so it could run in the cloud.

# D. Everything round the picture: tools, crashes, Steam, pad, saves, sound, physics, money

Helper D, 27 December 2026, started 12:53:50 UTC, last saved 13:19 UTC (stopped by a usage limit, complete).
Grades: **[O]** opened by me; **[S]** only from a search summary; **[W]** the maker's own word or measurement; **[E]** my estimate; **[M]** measured by us earlier (rules file, reassessment, look2 notes); **"tried here"** measured by me today in Chrome 159 on a cloud machine without a graphics card (Xeon 2.1 GHz): what happens is sure, the milliseconds are not his PC's.
Where a speed stands without a machine, the source named none. "Chrome window" = the game as it runs today. "Own program" = a Windows program of our own, first with Electron (a Chrome packed into the game), later perhaps with a window of our own.

## The answer first

**Nothing round the picture forces Unreal. But the Chrome window has to go before the sale: Steam's overlay does not work in it, and nobody can sell a player "first install Chrome".** The first step, Electron (a Chrome packed into the game), is days of work, not months. A second step, a window of our own without any browser, should be decided by one measurement of the delay (D4), not by taste.

| Gap | Does Unreal win today? | Without Unreal |
|---|---|---|
| D1 Building places | Since 5.9 an AI can drive and see its editor (experimental), and its shop of ready parts is a real lead | our loop is shorter: a change is seen in minutes, an Unreal package took 39.7 minutes [M]; we lack one tidy "place workbench" |
| D2 Crashes elsewhere | no: since 5.4 Epic does not even receive reports of packaged games; a studio must run its own server [O] | the same parts (Crashpad, Sentry) exist for a program of our own; plus a replay Unreal does not have: our town repeats to the digit. **But today a lost graphics card would leave our street black, and a second one would end the game (tried here); two switches and one function cure it** |
| D3 Steam | yes, ready made | Electron; for Steam's overlay not the usual trick (it makes every graphics crash the end of the game, tried here) but a second window; **Slow Roads, a three.js game, sells there with 95 per cent praise from over 1,000 reviews** [S] |
| D4 Pad, delay, HDR | a little: AMD's and NVIDIA's plugins for less delay are ready | stiff triggers and gyro of a DualSense work even in Chrome; **Chrome has a switch for a shorter queue of pictures, off by default, that we can try on his PC today**; only AMD's Anti-Lag 2 and HDR need more |
| D5 Saves | no | ours are already good; files on disk, never the browser's own store |
| D6 Sound | a little: more is ready made | voices behind walls and the echo of a ginnel can be written from our own list of walls and doors |
| D7 Physics | no | Jolt (free) is in Horizon Forbidden West and Death Stranding 2 |
| D8 Money | no difference below one million dollars | about 100 dollars for Steam and about 120 a year for signing |

**Seven facts that should change a plan**
1. Valve says in so many words that its overlay does not work in a browser, and names the way out: "host an embedded Chromium inside a native application, with a D3D window and input forwarding" [O].
2. A lost graphics card (driver reset) costs us one second of picture and every light table worked out on the card; a second one within two minutes and Chrome shuts our game out of 3D for good. Tried here with three.js 0.187.0; two start switches (meant by Chrome's makers for tests, but ours to use in our own program) cure the second, one "fill again" function the first (D2).
3. 35 of 100 Steam players have a graphics card with 8 GB, his has 10 [S]. Our memory limit must be set for 8 (Chrome, Windows and the voices need some of it too).
4. three.js brings a lost graphics card back only in its older renderer (WebGLRenderer, ours). The newer one (WebGPURenderer) prints an error and stops [O, r188]. A reason against moving to it early.
5. Steam asks every game with live AI talk to declare it and to say "what kind of guardrails you're putting on your AI" [O]. That is true with or without Unreal.
6. **Chrome can keep a shorter queue of finished pictures: `--enable-features=DXGIWaitableSwapChain:DXGIWaitableSwapChainMaxQueuedFrames/1`**, built in, off by default [O, Chromium source]. Two words in the start line, perhaps one picture less delay at the wheel. Nobody has published what it does for a game; his PC can tell in an hour (D4).
7. Our own licence list still says MetaHumans may be used in Unreal only. Epic's terms have changed since; hair and clothes outside Unreal are the open point (D8). The list must be put right before anybody relies on either reading.

**What all of it costs, and what Unreal would save (days of an AI, [E])**

| Work without Unreal | Days | Saved by Unreal |
|---|---|---|
| D1 place workbench | 2 to 4 | about half |
| D2 fault reports, "fill again", nightly drills | 3 to 5 | about one: window and dump file are ready, the receiver is not, and a lost card ends the game there |
| D3 Electron, overlay, achievements, signing | 3 to 5 | all |
| D4 delay measured, two switches, stiff pedals | 2 to 3 | up to one |
| D5 saves that cannot be lost | 1 | none |
| D6 sound through doors, echo, engine | 4 to 7 | one to two |
| D7 loose things with Jolt | 3 to 5 | most |
| **Together** | **18 to 30** | **about 8 to 15** |

So on this field Unreal is worth two to three weeks of an AI's work, not more. Whether the move costs more than that is for the other notes and WAYS.md.

## D1. Tools to build places

The question is not whether the editor is comfortable, but how fast and how surely an AI builds, sees, measures and mends a place.

**1. Unreal gives**
- **An AI can now drive the editor.** The "Unreal MCP" server of 5.9 works with our kind of AI by name (Claude Code): place and change objects, Blueprints, materials, sound, PCG (its machine for scattering things by rule), record speed and lay the cost on the object that causes it, run tests, also without a window. Epic's own warning: "Unreal MCP is Experimental … APIs and data formats may change at any time. Use caution when shipping a project with it." [O, Epic manual 5.9; release notes, `src/epic/ue59.txt` lines 203 to 213, 268 to 301]
- **A shop an AI can search.** The Fab Agent API (experimental): search, details, download of free parts, acceptance of the licence in one flow [O, ue59.txt 319 to 324]. Outside Unreal an AI can search and load, too, but from a far smaller choice: Poly Haven has an open door for programs, everything CC0 [O, its Public-API README], and "MCP for Blender" lets an AI search Poly Haven and Sketchfab from inside Blender [O, README; GPL v3, a tool, nothing of it goes into the game]. The breadth of Fab is Unreal's real lead here.
- **Best proof for it:** one person, "a realtime and shader artist, not a programmer", four days in November 2026 with 5.9 Preview: "I describe what I want, play every build and judge by eye. AI coding agents write the C++ … One agent builds, a different model reviews." After one day a block city with a million insects in a packaged test, 18 ms on an RTX 4060 Ti at 1080p; after two a city from real street data. [O, forum 2855483; W for the numbers]
- **What went wrong there:** "Two packaged builds shipped without the mission in them. A stale editor module quietly dropped every asset of a new class", and a lost graphics card after six seconds that took twenty test runs to find [O, same]. In 5.9.0 one MCP tool freezes the editor for 30 to 60 seconds and then crashes it (17 December) [O, forum 2884015].
- **backyard, the example to beat:** about 15 hours [W], Unreal 5.8. Its houses, streets and light are not made in the editor: 39,559 lines of Python and C++ build them, much of it in Blender, and scripts carry them in, with automatic walks and stutter tests [O, README, `world/src`, `unreal/tools`]. So even the Unreal example builds OUTSIDE Unreal by script. What Unreal gave it is the picture, not the building. It is 13 GB, wants about 15 GB of free card memory and was only ever run on one RTX 5090: 72 to 77 pictures a second at 2560x1440 [O, README]. His card has 10 GB.

**2. Best outside Unreal today**
- **Our own way: rules, Blender without a window, glTF, three.js.** Measured: from a fault he reports to its cure 23 to 85 minutes, 53 in the middle [M, 1-PLAYERS-AGAINST-HIM:307]. Unreal in our hands: one finished package 39.7 minutes, the first shop front 10.5 hours, 6,240 commits for one 48-metre street [M, 0-THE-WHOLE-GAME:372, 8-WAYS-FRESH:46, FACTS:65]. Fair to Unreal: that was before 5.9, without its MCP, partly without a rule for how to work; and moving finished car code into C++ took only 42 minutes, a later change 3.3 [M, T4].
- **Others who build by script, their own words [W]:** GARÚA, 45,593 buildings, own WebGPU engine and Blender by script, about 20 hours; simonsvnt's village, more than 100; a zombie town in Unreal, 71; EnglandRPG, a scene in 4 hours after weeks spent on its own engine (NVIDIA cards only). 
- **Is there a fair race anywhere? Nearly, and it points our way.** An engineer at Hugging Face had the same AI (Claude Code) try the same small game three times, through Roblox's and Unity's MCP and with plain web code (three.js, Rapier): the web way "had the best AI performance by far", but "I had to essentially build a game engine before I could build the game itself" [O, huggingface.co/blog/vibegame, 29 September 2025; no clock, Unity instead of Unreal]. A cricket game: "a few days" in Unity, "a couple of hours" in three.js [S, second hand]. A finished Godot scene rebuilt in Unity by an AI: 56 minutes, 12 blockers [S]. **The same place built twice, once in Unreal 5.9 and once outside, with a clock: not found.** That second sentence of the first quotation is our history, too, and its price is mostly paid.
- **Scanned materials that may be sold with any engine:** ambientCG and Poly Haven, both CC0 (no conditions) [O, backyard's CREDITS uses both]. Quixel Megascans: yes, too. An Epic employee, 26 March 2025: "You can use Fab Standard licensed assets in any engine or tool, assuming the file formats are compatible." [O, forum 2419561]. The licence has a cheap tier up to 100,000 dollars gross revenue in twelve months [O, Fab licence page]; 23,000 Megascans are free again since November [S]. Items marked NoAI must not be used "for generative AI data collection" [O]; our rule is never to touch them.
- Not for us: Gaussian splats (a photographed place that cannot be lit anew, opened or wrecked); IFC/Bonsai (made for architects' drawings; our own plan data already say more); a visual editor (he does not build, and an AI does not need one).

**3. What a player would notice.** Not the tool. They would notice that the ninth street is as cared for as the first. That depends on how many rounds of "build, look, measure, mend" fit into a day.

**4. How we close it: write it, about 2 to 4 days of an AI [E].** One command per place, a "place workbench":
1. builds the place from its rules; 2. takes the same twelve views at three hours of the day, and a drive and a walk through it; 3. writes beside each view its milliseconds, graphics memory, draw orders and the three dearest things in it; 4. puts the real photograph next to it; 5. compares with yesterday's pictures and marks what changed; 6. tests by rule what an eye misses: floating things, gaps, doors that do not open, a texture coarser than so many millimetres, the same thing repeated within sight.
Unreal has points 1 and 3 half ready; points 4 to 6 I found ready nowhere. Cost in the game: none. Take scans from ambientCG and Poly Haven first, Megascans second, each with its licence beside it.

**5. Smallest test on his PC (half a day, card needed 2 hours).** Take one shop front that exists. Order ten changes in plain words ("the sill is too clean", "the sign hangs too low"). Clock from order to picture. Pass: middle value under 5 minutes, none over 15, all ten seen in the pictures without anybody naming the place. The same ten in Unreal 5.9 with its MCP would make the first fair comparison anywhere; a further day, only if Unreal is still in question.

**6. How sure.** High that Unreal's tools do not decide this and that building by script is what good results have in common. Middle that our loop is faster than Unreal 5.9 driven by MCP: nobody has measured it. The ten-changes test would change my mind.

**7. Gaps not named.** (a) *Finding* the right real thing (a British 1990 bollard, not "a bollard"): no shop, Fab included, sorts by country and year. A small own catalogue (name, preview, licence, scale, resolution) of the scans we took is worth half a day. (b) **A review by a different model** than the one that built: both the Unreal entry above and our own fresh players show it finds what the builder cannot see.

## D2. Faults and crashes on other people's PCs

**1. Unreal gives**
- A crash window for the player and a dump file, both optional. But: "As of UE 5.4, Epic Games does not receive reports from packaged builds"; "you need to set up a server … UE does not include such a component"; the page names Backtrace, BugSplat and Sentry as outside services [O, Epic manual]. So a studio of one gets a file format, not a service.
- Good tools for finding slow spots (Insights), now also for an AI [O, experimental].
- Its own graphics card troubles on AMD: "23 GPU crashes since October 17 … across UE 5.8.3, 5.8.4 and 5.9.0 and four Adrenalin drivers", RX 9070 XT, 16 of them in the window that only opens a project, about 50 seconds after start [O, forum 2735270, 24 December 2026]. That is the editor and a newer card family than his; it hits the builder, not proven for players.

**2. Best outside Unreal today**
- **Crashpad**, the crash catcher of Chrome itself, sits ready in Electron: `crashReporter.start({uploadToServer:false})` keeps the dumps on the player's disk, or sends them to an address of ours [O, Electron manual]. It also catches the hard kind that Windows itself ends (`electron_wer.dll`) [O].
- **Sentry**: its catcher for own programs, sentry-native, is MIT [O, LICENSE, 5a53da1]. The free plan takes 5,000 faults a month for one user, the next costs 26 dollars a month [S]. Enough for a launch if we send each fault once.
- **Steam's own crash service is no answer for anybody:** "nearing its End-Of-Lifetime … only available for Windows 32-bit applications" [O].
- **What Chrome does when things go wrong [O, Chromium main, 162.0.8243.0]:**

| Event | What Chrome does | In a program of our own |
|---|---|---|
| Graphics card lost once (driver reset) | our page is told "context lost" and may start again at once | the same |
| lost a second time within 2 minutes | our page gets no 3D until the 2 minutes are over (`gpu_data_manager_impl_private.cc`:1635, 1669) | `--disable-domain-blocking-for-3d-apis` |
| a third time within 2 minutes | no page gets 3D (same file :1695) | same switch |
| 3 crashes of the graphics process (one forgiven every 5 minutes) | drawing falls back to the processor: a slide show | `--disable-gpu-process-crash-limit` |
| one graphics order hangs longer than 30 seconds on Windows | the graphics process is ended (`gpu_watchdog_timeout.h`) | can be changed; matters for our 268 seconds of building shaders after an update, if one step is ever that long |
| memory | the "4 GB limit" people name is JavaScript's own store; the page and graphics processes may use far more (`sandbox_win.cc`:1106 to 1138, up to 1 TB) | same |

- **After a lost card, tried here** (three.js 0.187.0, Chrome 159 without a window, a cloud machine without a card; I ended Chrome's graphics process on purpose, four times, 4 to 5 seconds apart) [measured by me]:

| | as Chrome comes | with `--disable-domain-blocking-for-3d-apis` and `--disable-gpu-process-crash-limit` |
|---|---|---|
| 1st loss | picture back by itself after 1.0 s | 1.0 s |
| 2nd, 3rd, 4th | **no 3D any more**: "Web page caused context loss and was blocked"; after 105 s Chrome would allow a new start, but our picture does not come back by itself | back each time after 1.0 to 1.1 s |
| ordinary pictures and shapes | right again | right again |
| **a table worked out once on the card** | **black**, until our code fills it again; then right | the same |


 **Our own street is not ready for this.** In the 50 files of the newest street and chase code nothing listens for a lost card. Its sun shadows are a store that is drawn once and afterwards only at its edges ("what has been drawn stays, and only the tiles the window has newly reached are drawn"), and the light of the hour is a table made with the renderer [O, `thursday-2026-12-24/hook/src/sunstrips.js`:1 to 5, `hook/tools/view/real.js`:6]. After one driver reset both would stay empty: a street without its light and shadows. A second reset within two minutes would end the game. That is three.js's rule, not a fault: it brings back what it has in memory, not what was computed on the card [O, `WebGLRenderer.js`:1128 to 1160, r188]. On Windows Chrome ends its graphics process itself when the card is lost [O, entry 17 of its driver list], so the try goes the same road as a real reset.
- The newer **WebGPURenderer** prints an error, marks the card as lost and does nothing more [O, `WebGPUBackend.js`:264, `Renderer.js`:1709; my try of it said nothing, this machine never showed its picture]. A native program is no better off by itself: in Unreal, too, a lost card ends the program [O, the crashes in forum 2735270], and Battlefield 6 has long threads of such endings on all three makers' cards [S].
- **Known driver faults:** Chrome keeps a public list and works round each: 225 entries; on Windows Intel 46, AMD 20, NVIDIA 15 [O, `gpu_driver_bug_list.json`]. Almost all are about film decoding; **none is against 3D on a current AMD card**. Two touch us on Intel: 8-fold edge smoothing is slow (#360), textures made with their content at once are unreliable (#515). This list, kept by a paid team, is something a DirectX program of our own would NOT have.
- **Replay.** Our town repeats to the last digit from the same start and inputs [M]. So a fault report can be: build number, start number, the last inputs, a picture. We play it back and stand in the same second. Unreal has a replay recorder, for single-player games, too, but it stores what a server would send to players and shows it again, like a film with a free camera [O, manual "Replay System"]; it does not work the evening out anew, so it does not find the cause. Physics engines have true replay for themselves (Box3D's `docs/recording.md`, Jolt's state recorder) [O].

**3. What a player would notice.** "It closed and I lost twenty minutes", "the picture went black", "it asks me to update my driver". And then nobody ever hears of it, and the review says "crashes".

**4. How we close it: take it and write the rest, 3 to 5 days [E], no cost per picture.**
1. Electron's crash catcher on, dumps kept locally; the next start asks once: "The game closed by itself. Send what happened?" (one key). 2. A report file of our own beside it: build, card, driver, memory, last 60 seconds of inputs, last ten slow pictures, last error line. 3. Receiver: Sentry's free plan at launch, or a small address of our own. 4. **Every table computed on the card gets one function "fill again", called after a loss**, and a drill in every nightly run: end the graphics process in the middle of a drive (`Browser.crashGpuProcess` through Chrome's own test door, 40 lines, they exist now); the picture must be back and must be the same. 5. Memory: a hard limit for our own textures and shapes at 5.5 GB on an 8 GB card, less on 6 [E], with smaller textures before anything breaks.

**How do we know before the sale that it runs on cards we do not own?** In this order: (a) the lowest settings must work with Chrome's own processor drawing (tests without any card, already possible in the cloud); (b) borrow or buy used four cards that cover the driver families: an NVIDIA RTX 3060 or 4060 (8 GB), an Intel Arc, an AMD RX 6600 or 7600 (8 GB), a laptop with built-in graphics, together roughly 500 to 800 dollars [E]; (c) a **Steam Playtest**: "a completely free feature for both customers and Steam developers", strangers ask to join and are let in by batches [O, Valve]. With point 2 switched on, 200 players for two weeks are what a studio of one has instead of a test hall.

**Who will play [S, Steam survey of November 2026 through several reports; Valve's page could not be opened; one report speaks of a counting fault]:** NVIDIA 72 per cent, AMD 19; most used card RTX 5070 (3.7 to 3.9), best AMD card RX 9070 XT (1.7); card memory 8 GB 35 per cent, 12 GB 20, 16 GB 17; main memory 16 GB 41, 32 GB 37; screens 1920x1080 50, 2560x1440 22; Windows 11 73, Windows 10 20. December is not out.

**5. Smallest test on his PC (half a day, no question to him).** Twenty times: end Chrome's graphics process on purpose, four of them during a fast drive; once a real driver reset (Windows' own key, Win+Ctrl+Shift+B); once fill the card's memory with a second program. Pass: the picture is back within 5 seconds 20 of 20 times, light and clothes right (picture compare), no loss of the running evening; a report file exists each time and replays to the same second.

**6. How sure.** High on Unreal giving no service and on Chrome's limits (read in the source). Middle on the work after a lost card: the more we compute on the card, the more must be refilled. A list of all our tables and who refills them would settle it.

**7. Gaps not named.** (a) **Windows itself takes the card away when one order runs longer than 2 seconds**, and after 5 such cases within a minute the whole computer stops with an error [O, Microsoft, TdrDelay and TdrLimitCount]. One heavy order on a slow card is enough. No order of ours should take more than about 100 ms on the weakest card we allow [E]; that also touches shader building and any light table worked out while playing. (b) Symbols: our JavaScript faults come with readable names for free if we keep the source maps of every build given out. (c) Personal data: a report must not contain what the player said or typed without asking.

## D3. Steam

**1. Unreal gives.** A finished Windows program with its own window, so Steam's overlay (Shift+Tab: friends, chat, screenshots, its own frame counter) hooks in by itself; plugins for achievements and pad; packing in one command [O, Epic manual, Steam pages]. This is the well-trodden road.

**2. Best outside Unreal today**

- **Valve's own answer** to "My game runs in a browser. Can the Overlay work in that?": "Unfortunately, web browsers do not support this model. A workaround for web based games is to host an embedded Chromium inside a native application, with a D3D window and input forwarding … Partners often use CEF to do this, though this is not an easy task." [O, partner.steamgames.com/doc/features/overlay]. So a Chrome app window cannot be the thing we sell.
- **Four ways from here to there:**

| Way | What the code really does | Terms | Good for | Price |
|---|---|---|---|---|
| **a. Electron + steamworks.js** (80c5fd7, 7 Sep 2025) | `index.js`:47 to 75: starts Chrome with `in-process-gpu` and `disable-direct-composition`, and asks for a new picture every 1/60 second so that Steam can hook in [O] | MIT | achievements, cloud, pad; days | **the graphics part lives inside the main program: the same crash that Chrome survives in one second ended the whole program at once [tried here, Chrome 159]; and after a lost card Chrome's own source says "just hope for recovery"** [O, `gpu_service_impl.cc`:926 to 929]; smooth paths to the screen are given up; ghost windows after Alt+Tab reported [S] |
| **b. Electron + steamworks-ffi-node** 0.13.0 (455a441, 21 Dec 2026) | opens a second window of its own, copies Electron's picture into it, Steam hooks there [O, `docs/STEAM_OVERLAY_INTEGRATION.md`] | MIT | the same, and Chrome keeps its rescue after a crash [E] | the maker calls it "Working" in one file and "EXPERIMENTAL" in another; one more copy of the picture |
| **c. An own DirectX window; Electron draws unseen into a shared card texture** (`useSharedTexture`) | Valve's recommended way, with ready parts. But the picture reaches us through Chrome's *film capture*: every finished picture is copied once more, a judge decides whether it is taken at all, up to ten wait in a pool, and it arrives by messages between three processes [O, Electron `shell/browser/osr/README.md`] | MIT | overlay surely; the window can carry FSR 4 and Anti-Lag 2 | one to two weeks [E]; **probably one to two pictures of extra delay [E], so it cures the overlay and worsens D4** |
| **d. No browser at all: our three.js drawing in a program with its own window** | shown in part by our own try (`tries/own-program`): three.js 0.187.0 draws the same picture without a browser, 0 of 255 difference [M] | BSD, MIT | everything in D4, overlay by itself as in any native game | window, pad, sound and all menus (web pages today) must be made; the processor took about 3 times as long a picture as in Chrome in that try [M] |

- **Who has done it with three.js:**
  - **Slow Roads** (on Steam since 23 September 2026, 7.99 dollars): an endless drive, own JavaScript engine, drawing through three.js and WebGL. "Overwhelmingly Positive", 95 per cent of more than 1,000 reviews [S, several reports; the Steam page is closed to me; which wrapper it uses is not known]. **It corrects our earlier note that nobody had shipped a large three.js game on Steam**, and shows that players do not ask what a game was made with. Fair: it is an empty landscape, not a town with people.
  - **Teryon Crisis** (three.js + Electron, released 6 October 2026). Its maker: "The two things that helped most with frame stability for us were moving the simulation to its own thread and dynamic resolution" [O, three.js forum 90249]. Hardly noticed by players: 2 to 5 reviews, 40 per cent good [S].
  - **Mycelium Incursion** (three.js, WebGPU, Electron; demo out, Steam 2027): one build runs with and without Steam because the Steam part is loaded late and may fail; a ship's hull is sometimes invisible, the cure is loading again [O, forum 96256].
- **Updates.** Steam cuts files into pieces of about 1 MB and sends only changed ones; big pack files can force a download of more than half the file; there is a special warning for Unreal packs [O, SteamPipe page]. Our loose files are the easy case.
- **Cloud saves** need no code: name the folder, Steam copies at start and end [O, Auto-Cloud].
- **Steam Deck and the Steam Machine** (a by-product): Windows programs run through Proton; the "Verified" sign asks for full pad control, the right button pictures, a screen keyboard wherever text is typed (**our typed talk!**), 30 pictures a second at 1280x800 on the Deck, at 1080p on the Steam Machine [O].
- **Signing.** Steam installs without Windows' warning window [E, general practice: files Steam fetches do not carry the mark of a browser download]. For a copy given to friends directly, Windows warns until a file has a name for itself: "several weeks and hundreds of clean installs"; "EV certificates no longer bypass SmartScreen" [O, Microsoft]. Microsoft's own signing costs from 9.99 dollars a month; a single person may use it only from the USA or Canada, elsewhere it takes a registered firm in one of the listed countries [O]. **New:** Windows 11's Smart App Control refuses unsigned, unknown files altogether, also those that were not downloaded [O]; the makers of "MCP for Blender" have already met it ("it blocks the unsigned … launcher", OS error 4551) [O, README:328]. So sign, also on Steam.
- **Virus alarms:** in September 2022 Windows Defender took Chrome and Electron programs for malware; mended within a day or so [S]. The remedy is to send Microsoft the file.
- **Licences of the parts:** Chromium BSD and many others, Electron MIT [O, LICENSE], Node MIT: allowed in a sold game with their notices in a file. Electron ships film codecs under patent (`proprietary_codecs = true` [O, `build/args/all.gn`:63]); we need none: Opus for sound, AV1 or WebM for film.

**3. What a player would notice.** No Shift+Tab, no achievements, "this looks like a browser", a warning by Windows on first start.

**4. How we close it: Electron without any overlay trick first (2 to 3 days), then way b for the overlay (1 to 2 days) [E]; way a only if b fails.** Valve's list for the review before the sale does not ask for the overlay [O, store/review_process]; a game that survives a driver reset is worth more. Go to way d only if the delay test in D4 or the enlarger (FSR 4) demands it; way c is a crutch, not a goal. In Electron the small server goes into the same program, so nothing has to be started beside it. Cost: Electron adds about 300 to 400 MB on disk [E; an unpacked Chrome 159 is 393 MB here] and no time per picture against Chrome of the same age, except for what the overlay takes (to be measured). Only in a program of our own.

**5. Smallest test on his PC (half a day, 1 hour with the card).** The evening build in today's Electron (it carries Chrome 162 [O, DEPS]), three ways: plain; with way a's two switches; way b's second window. A ten-minute recorded drive each, against the Chrome window. Pass: 99 of 100 pictures at least as fast as in the Chrome window (no more than 5 per cent worse), no late picture over 33 ms that Chrome does not have, Shift+Tab opens and closes 20 of 20 times without a stuck key, Alt+Tab 20 times without a ghost window. (Steam's test number 480 is enough for the overlay; no fee needed.)

**6. How sure.** High that the Chrome window cannot be sold and that Electron can. Middle on way a's side effects at 3440x1440: nobody published numbers. The test decides whether b holds; D4's test decides whether d is worth its price.

**7. Gaps not named.** (a) **The declaration on AI.** Steam's form leaves AI tools for code aside, but AI-made content and *live* AI talk must be declared, "you'll need to tell us what kind of guardrails you're putting on your AI to ensure it's not generating illegal content" [O]. We need a written list of what a townsman may never say, and a test that proves it. (b) **Typing on a pad**: typed talk without a keyboard needs Steam's screen keyboard or good ready sentences. (c) **The voices and the language model**: their size decides the download, not the picture. (d) The 100-dollar fee per game comes back after 1,000 dollars of sales [O].

## D4. Controllers, delay, picture pacing, HDR

**1. Unreal gives**
- Pad with rumble ready; the DualSense's stiff triggers on Windows only through third-party plugins (several, up to 5.8, none confirmed for 5.9) [S]. So Unreal has no head start here on a PC.
- AMD's Anti-Lag 2 and NVIDIA's Reflex as ready plugins [O, gpuopen.com for the first]. HDR by one setting, but Epic's page: "Using borderless window or windowed mode will not currently work for HDR output" [O].

**2. Best outside Unreal today**

| What | Chrome window today | A program of our own |
|---|---|---|
| Rumble | yes, also in the triggers of an Xbox pad (`dual-rumble`, `trigger-rumble`) [O, `gamepad_haptic_actuator.cc`] | same and finer |
| **Stiff triggers of a DualSense, gyro** | the usual way for pads (Gamepad API): **no**. Through Chrome's door for special devices (WebHID): **yes**, by cable and Bluetooth, after the player has allowed it once. Public code does it: `nondebug/dualsense` (0233835, 19 October 2026, no licence file, so read only), `dualsense-ts` 6.16.1 (LGPL-3.0) [O, both]; Chrome's list of forbidden devices does not name Sony [O, `hid_blocklist.cc`] | yes, without a question to the player: Electron may grant it itself (`setDevicePermissionHandler`) [O]; or SDL3 (zlib licence), 11 bytes for each trigger [O, `testcontroller.c`:518 to 536]; or Steam's `SetDualSenseTriggerEffect` [O, Steam Input manual] |
| When the pad is read | every 4 ms today, so about 2 ms lost on average [O, `gamepad_provider.cc`:78]. (Chrome's own status page still speaks of "approximately 8 ms" from the time before; an event way is in development, October 2026 [O, chromestatus.com 5666929154981888, 5989275208253440]) | the same or a little better |
| **Pictures waiting in line** | Chrome has the short queue built in for its window, but switched off: "Use waitable swap chain on Windows to reduce display latency", at most 2 waiting pictures, can be set to 1 [O, `gl_switches.cc`:863 to 868, `dxgi_swap_chain_image_backing.cc`:92, 119]. **A start switch turns it on: `--enable-features=DXGIWaitableSwapChain:DXGIWaitableSwapChainMaxQueuedFrames/1`.** It came from a student project of 2022 that aimed at 1 to 2 pictures less delay [S]; no result for a game is known | the same, and free choice; without it a game "is always waiting almost a full extra frame" [O, Microsoft] |
| **AMD Anti-Lag 2** | impossible | yes, from RX 5000 on, so on his card; AMD: normal games have "usually close to 3, 4 or 5 frames" of delay, with it 1 to 2, when the card is the brake [O, W] |
| Variable refresh (FreeSync) in a window | needs a permit to tear, which Chrome gives its window only with `--disable-gpu-vsync` [O, same file :89, 257]; whether pictures then come evenly has to be tried | yes |
| "desynchronized" canvas | goes past the page's own assembly, but nothing of the page may lie over it [O, Chrome's blog]; three.js has no such switch [O]; one test found no gain on Windows [S] | not needed |
| **HDR** | our WebGLRenderer: **no** (Chrome's `WebGLToneMapping` is only proposed [O]). three.js's WebGPURenderer: **yes**, `toneMapping: extended`, stable in Chrome [O, `WebGPUBackend.js`:363 to 371; browser table] | yes, freely; Electron's shared texture also comes in the 16-bit form (`rgbaf16`) [O] |

- **A yardstick from shipped games, pad to picture at 60 a second:** Assassin's Creed Valhalla 62 ms on Xbox Series X, 68 on PlayStation 5; at 30 a second 116 to 153 [S, NX Gamer's measurements as reported]. About four pictures. So a big city game at 60 is not "immediate" either; under 70 ms nobody will complain [E].
- **No measurement of a Chrome window against a native one from pad to picture was found**; what people say is "1 to 2 pictures more" [S]. One comparison of the same shooter as page and as program gives 2.7 against 0.95 ms of processor time a picture, not delay [S].

**3. What a player would notice.** "The car answers late" and small jerks although the counter says 60. At 60 pictures a second each waiting picture is 16.7 ms; three of them are what separates "heavy" from "direct" steering. Hardly anyone misses HDR; many with a DualSense would praise a brake pedal that stiffens.

**4. How we close it.** In two steps.
- **At once, in the browser (half a day):** try the two start switches of the table; read the pad as late as possible in the picture; work out the car after reading, never before; hold the processor's part short; stiff brake pedal and engine in the grips through WebHID (about 1 to 2 days, own code after SDL3's layout [E]).
- **Only if the test below fails: a window of our own (way d of D3, weeks [E]):** a waitable queue, the tearing permit for FreeSync, Anti-Lag 2, HDR last. Cost per picture near nothing; Anti-Lag holds the processor back on purpose and can cost 1 to 3 per cent of pictures [E].

**5. Smallest test on his PC (2 hours, his hands not needed).** A small program presses a pad button through a virtual pad and reads one pixel of the screen that must turn white; 500 times each: Chrome window as today, Chrome window with the short queue (1 picture), the same with `--disable-gpu-vsync`, Electron, bare DirectX window. AMD's own display (Alt+Shift+L) as a second witness, Frame Latency Meter if it can be had [O, gpuopen.com]. Pass for staying with Electron: middle value under 70 ms with the real game and no more than one picture (16.7 ms) behind the bare window, no more than two at 99 of 100. If it fails, way d of D3 is worth its price.

**6. How sure.** High on what each way can and cannot do (read in the sources). Low on how many milliseconds: nothing measured by anyone; the test above is the only way to know.

**7. Gaps not named.** (a) **Pacing is worse than speed.** 60 a second with one picture in twenty shown for 33 ms feels worse than an even 50. In a browser we cannot see when a picture was really shown; in a program of our own we can ask. (b) Full screen: Chrome shows its hint "press Esc" and takes that key for itself unless the page locks it; Electron has neither trouble. (c) Two pads of different makes: button pictures must change with the pad in hand (SDL3 and Steam both tell which it is).

## D5. Saves and long play

**1. Unreal gives.** A save object with named slots; writing beside the game (`AsyncSaveGameToSlot`) is advised "to avoid a visible hitch" [O, Epic manual]. What goes into it, and how an old save is read by a newer game, is the studio's own work. No example number found.

**2. Best outside Unreal today**
- **Ours:** the whole town with its memories in 1.4 MB of plain data, written as a file by the small server [M]. Nothing in Unreal is better than that.
- **The browser's own store is NOT for saves.** `localStorage` ends at 5 MB; the bigger stores may take up to 60 per cent of the disk, but are "best-effort": when the disk runs short, the data least recently used is thrown away without asking, unless the page got permission to keep it (`navigator.storage.persist()`) [O, MDN]. Clearing the browser's history can take them too [E].
- **Steam's cloud** copies a named folder at start and end, no code; 100 MB per write at most [O].

**3. What a player would notice.** Nothing, until an evening of ten hours is gone. That is the one fault a story game is never forgiven.

**4. How we close it: write it, 1 day [E].** (1) Write to a new file, make sure it is on the disk, then rename it over the old one; so a power cut leaves the old save. (2) Keep the last ten by time and one of each evening. (3) A sum over the content at the end; a damaged file is refused and the one before is offered. (4) A version number, and small steps from version to version, tested nightly with a kept save of every build ever given out. (5) Turning 1.4 MB into text took 2.4 ms in the middle and 5.2 ms at worst of 100, reading it back 2.1 ms [measured by me with made-up data of that size: Chrome 159, cloud machine, Xeon 2.1 GHz]. Small, but do it on the town's own thread all the same; the writing to disk must never wait inside a picture. (6) In Electron the folder is the user's own `AppData`, the one Steam's cloud can take.

**5. Smallest test on his PC (no card, can run in the cloud, 2 hours).** 200 saves while the town runs, the program killed at a random moment each time; then load. Pass: 200 of 200 load, never older than the save before; no picture later than 20 ms because of a save; a town of 40 played hours still under 5 MB and written within 0.5 s.

**6. How sure.** High.

**7. Gaps not named.** **Memory over hours** belongs here: helper C has it (C-notes); the save test should therefore run after eight hours of town, not after five minutes. And: a save must hold what the *voice and language part* remembers, or people forget what was said to them yesterday.

## D6. Sound

**1. Unreal gives**
- MetaSounds (sounds built by rule: engine, wind, rain), a mixer with busses, echo by a recorded room (convolution) as an effect on a bus, direction by ears' filters ("only works well with headphones") [O, Epic manuals]. Walls: a simple "is something between us" test that turns the sound down and duller [general knowledge]. For more, Epic points to third-party plugins [O]; Steam Audio has one [O, its repository].
- 5.9 brings almost nothing new in sound but MCP access to MetaSounds [O, ue59.txt 268 to 301, 2307 to 2312].
- Best shipped example found: Overwatch, whose makers worked out the way of each sound round the walls themselves (see 4). No milliseconds published.

**2. Best outside Unreal today**
- **Web Audio, in every Chrome:** direction by ears' filters (three.js switches them on by default [O, `PositionalAudio.js`:59]), echo by a recorded room (ConvolverNode), dulling filters, own sound code on its own thread (AudioWorklet). It runs apart from the picture. It knows nothing of walls [O, MDN PannerNode: distance and cone only].
- **Steam Audio** 4.8.1 (b93101c, 2 December 2026), Apache 2.0 for the code [O]: works out muffling through walls, the way round a corner through the right door, and echo from the shape of the place. Its own guide calls live reflections "CPU-intensive" and says one "can (and typically will) pre-compute" them [O, `unreal/doc/guide.rst`]. Two surprises: the "through the right door" part "currently requires … third-party audio middleware, due to a bug/limitation in Unreal's built-in audio engine" [O, same file], so **here Unreal is behind its own rivals**; and the build script knows a WebAssembly target (`core/build/build.py`:36, 144) which its list of platforms does not name [O].
- **miniaudio** (877ea4a, public domain or MIT-0 [O]) for a program of our own. **FMOD**: free below 200,000 dollars yearly revenue and 600,000 budget, with its name in the credits [S]. **Wwise**: free below 250,000 budget [S]. Neither is needed.

**3. What a player would notice.** At once: voices as loud through a brick wall as in the open; an engine that is one loop played faster; footsteps the same on cobble and planks; no change when he walks from the quay into a ginnel. This is what makes a harbour street "a place", and players name it as atmosphere, not as sound.

**4. How we close it: write it, 4 to 7 days [E].** We hold what an engine has to guess: every wall, door, window and room as data.
1. **The way of a sound**: straight line through walls (loss by material, dull) against the way through open doors and corners (the same short path search the people use to walk); the louder one wins, and it comes from the door, not from the wall. For 24 sounds near him 0.2 ms in the middle, 1.9 ms at 99 of 100 [measured by me: 24 rays through 2,000 walls and 24 path searches over 400 openings, made-up town of 620 x 400 m, plain JavaScript, Chrome 159, cloud machine]; ten times a second on the town's thread it is not felt. **This way has shipped:** Overwatch worked out the extra path a sound must take round a wall and muffled it by that [S, PC Gamer and Audiokinetic on its GDC talk].
2. **Echo by place**: six recorded or computed rooms (quay, street, ginnel, shop, hall, car), blended by where he stands. Two stereo echoes of 1.5 s cost 4.2 per cent of one processor core, 24 voices with ears' filters 2.8 to 4.1, 24 dulling filters 1.5 [measured by me, same Chrome and machine, worked out offline]: together about a tenth of one core, on the sound's own thread, nothing on the card.
3. **The engine**: eight to twelve recorded loops by turning speed and load, blended, plus intake, tyres on cobble, wind; made of our car's own numbers (revs, slip, load), which we have.
4. Later, if ears ask for it: Steam Audio in a program of our own to work out the echoes of every street beforehand (no cost while playing beyond point 2).
Not needed: Wwise, FMOD, live sound rays.

**5. Smallest test on his PC (half a day to make, five minutes of his ears).** One film of 40 seconds: a man talks in a shop, the player goes from the quay into the ginnel and in through the door; once as today, once with points 1 and 2. Pass by number: behind a closed brick wall the voice is at least 25 dB softer, with the door open it comes from the door's direction (within 15 degrees). Pass by ear: he names the right one without being told.

**6. How sure.** High that Unreal decides nothing here. High on the costs (measured, on a slower processor than most players have). Middle on the ear: only his ears decide it.

**7. Gaps not named.** (a) **The voices themselves**: spoken live, they arrive "dry"; without point 2 they will sound pasted onto the street, however good they are. (b) **Loudness**: a mixer rule that turns traffic down while somebody talks to him; subtitles for the deaf. (c) Delay from action to sound in Chrome is not under our control beyond a wish (`latencyHint`) [O, MDN]; for a gear change or a punch it should stay under 50 ms; measure it in the pad test of D4 with a microphone.

## D7. Physics, driving, breaking, falling bodies

**1. Unreal gives.** Chaos: cars, cloth, breaking, falling bodies, all in one and editable. 5.9 mends "ghost collisions", the jerk when something slides over the joins between triangles [O, ue59.txt:4200], a fault players know as "the car hits nothing". Its two manual pages on cars and breaking came back almost empty, so no numbers from there.

**2. Best outside Unreal today**
- **Our own car** already runs: sums the same in JavaScript and C++ to the last digit, 30 of 30 test drives [M, T4]. No engine is needed for it.
- **Jolt** (MIT; 71ce8f5, 26 December 2026) [O]: cars, bodies with joints that pull toward a pose, soft bodies, the same result each time. **Shipped in Horizon Forbidden West and Death Stranding 2** [O, `Docs/ProjectsUsingJolt.md`]. A version for browsers exists (JoltPhysics.js 1.1.2, with threads).
- **Box3D** (MIT; 804557e, 15 December 2026) by the author of Box2D [O]: joints, wheels, a mover for figures, recording and replay. Young: version 0.1.
- **Rapier** (Apache 2.0; 9f638c5), **PhysX 5** for browsers (MIT wrapper; 3b16794) [O].
- **Measured, all in browser form (WebAssembly in Node, so the same machine code as in Chrome), intel i9-12900H laptop, 7 December 2026** [W, table worked out by me from `docs/data/machines/…/bench.json` of github.com/directivegames/physics-eval, ff3bb72]. Milliseconds for one step, middle value / 99 of 100:

| Scene | Jolt, 1 thread | Jolt, 5 threads | Box3D, 5 threads | Rapier SIMD | PhysX |
|---|---|---|---|---|---|
| wall of 211 boxes hit by a ball | 1.0 / 2.2 | 0.4 / 0.7 | 0.4 / 0.7 | 0.6 / 0.9 | 0.4 / 0.8 |
| 1,005 mixed bodies in a heap | 4.5 / 8.5 | **1.4 / 1.9** | **0.9 / 1.5** | 2.4 / 4.8 | 2.8 / 4.0 |
| 10,005 bodies | 58 / 144 | **8.8 / 13** | 16 / 47 | 47 / 128 | 47 / 121 |

 So even inside the browser a thousand loose things cost under 2 ms, and our street will hardly ever have fifty moving at once. **Physics speed is not a reason for leaving the browser, nor for Unreal.**

**3. What a player would notice.** Crates, bins, chairs and fish boxes that do not move when a car goes through them; a man who falls like a board; a wing that stays smooth after a crash.

**4. How we close it: take Jolt, 3 to 5 days for loose things [E]; falling bodies belong to helper B's section (same engine recommended there).** Our car stays ours and pushes Jolt's things; a crash gives its strength to both. Threads need two headers from our small server (`SharedArrayBuffer`), easy. Rule for the replay: Jolt only for things that change nothing in the town, or in its "same everywhere" build (`CROSS_PLATFORM_DETERMINISTIC`, off in the ready-made browser package [O, `CMakeLists.txt`:22]; one more build of ours), or our repeat-to-the-digit is lost. Breaking: prepared pieces (window panes, crates, stall boards) exchanged at the moment of the blow; dents of the car by moving corner points of its shape by a stored pattern. Free breaking of walls: not needed.
Cost: under 0.5 ms a picture for 50 things [E, from the table], 10 to 30 MB of memory [E].

**5. Smallest test on his PC (1 day, no card needed for the numbers).** Our car drives at 50 miles an hour through a fish stall with 60 loose things, 100 times. Pass: physics under 1 ms at 99 of 100 steps; no late picture; nothing falls through the ground; the town's own record of the evening is the same to the digit with and without the stall.

**6. How sure.** High for the engine and the speed. Middle for the look of dents, which is an artist's matter, not an engine's.

**7. Gaps not named.** (a) **Ghost bumps** also threaten us: the car over joins between ground pieces. Test: drive every road with the wheels' force recorded and look for spikes where the ground is flat. (b) What the player pushes against with his body (doors, chairs, people) needs a "mover" for figures; Jolt and Box3D both have one.

## D8. Money and terms

**1. Unreal costs**
- 5 per cent of all takings above one million dollars per game, for ever; 3.5 if it starts on Epic's own shop on the same day [S, unchanged since January 2025; the Epic page refused me]. Below a million: nothing. Free seats now up to 10 million dollars yearly revenue with 5.9 (before: one million) [S]. In the credits one line on Epic's trademark; a splash picture is not asked for, using their logo needs its own permission [S].
- Terms of 10 December 2026: the engine's source may now be shown publicly [O, Epic employee, forum 2880274]. Update of 30 October 2026 dropped the ban on using engine material to train or feed AI, and the ban on building face data bases from MetaHumans [O, quoted word for word in forum 2068913; the change log itself refused me].

**2. The ways without Unreal cost**

| What | Price | Grade |
|---|---|---|
| Steam, once a game | 100 dollars, given back after 1,000 dollars of sales; Steam keeps 30 per cent, as from everybody | [O] / general knowledge |
| Signing (Microsoft) | 9.99 dollars a month, needs a registered firm outside the USA and Canada | [O] |
| three.js, Electron, Chromium, Jolt, SDL3, steamworks.js, Steam Audio | nothing; their notices in a file | [O] for each licence named |
| Fault reports | nothing up to 5,000 a month, then 26 dollars | [S] |
| FMOD, Wwise | nothing at our size, or not used | [S] |
| Four used graphics cards for testing | 500 to 800 dollars once | [E] |

**3. What a player would notice.** Nothing.

**4. MetaHumans outside Unreal: this matters most, our people are MetaHumans drawn by three.js.**
- **For:** Epic's questions and answers call characters and their movement "Non-Engine Products": other engines allowed, no share of takings, a seat only above the revenue line [S, metahuman.com; CG Channel, June 2025: also Unity and Godot]. A small studio with a Unity game for Steam read it the same way (section 4(a)(i)) on 24 November 2026 [O, forum 2872722].
- **Open:** the same studio asked Epic whether **hair and outfits** from the MetaHuman library may leave Unreal, too, and had no answer after a month, neither by form nor in the forum [O]. One blog says no [S].
- **Conflict in our own house:** `ledger-v2/research/license-allowlist.md`, item 3, still says "Unreal-only content … not usable outside Unreal" and forbids AI training (read on 3 October). The list outranks this note. It must be read again against Epic's current text and changed by whoever may change it; I changed nothing.
- **Safe way until then:** faces and bodies: go on; hair: our own strands or cards (helper B's work); clothes: our own garments. Then the open point does not touch us.
- Fab: Standard licence in any engine (D1); never NoAI items.

**5. Smallest test (half an hour of somebody who may write to Epic).** One question through Epic's licence form: "May MetaHuman hair and clothing assets be shipped inside a game made with another engine?" Pass: a written yes. Without it: own hair and clothes.

**6. How sure.** High that money decides nothing below a million. Middle on MetaHumans (I could not open the licence itself). A written answer by Epic would settle it.

**7. Gaps not named.** (a) **Trademarks**: real brands in scans (car badges, tins, shop signs) need a look before the sale, whatever the engine. (b) **Films in the game**: no H.264 or AAC, then no patent question. (c) **The language model and the voices** have licences of their own; they belong into the same list with the same care.

## Sources

Opened by me [O] unless marked. Date = the page's own date or the date of the code; read on 27 December 2026.

**Unreal and Epic**
- Release notes 5.9, saved as `src/epic/ue59.txt`, December 2026: MCP, performance and Insights toolsets, Fab Agent API, all experimental; almost nothing on sound.
- dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor (5.9): what the AI door can do; "Use caution when shipping".
- …/crash-reporting-in-unreal-engine: Epic takes no reports of packaged games; a server is the studio's own matter.
- …/saving-and-loading-your-game, …/audio (spatialization overview, convolution reverb), …/high-dynamic-range-display-output, …/online-subsystem-steam: what is ready there; HDR not in a borderless window.
- …/fab/licenses-and-pricing-in-fab: Standard and CC BY licences, 100,000-dollar tier, NoAI mark.
- forums.unrealengine.com: 2855483 (13 and 15 November 2026: a city in four days by AI agents, and what broke) [O, numbers W]; 2884015 (17 December: editor crash through an MCP tool); 2735270 (24 December: 23 graphics crashes on an RX 9070 XT); 2880274 (5.9 out, source may be shown); 2068913 (24 December: quotation of the EULA change of 30 October); 2419561 (26 March 2025: Fab assets in any engine, by Epic staff); 2872722 (24 November 2026: MetaHumans in a Unity game, hair and outfits unanswered).

**Browser, Electron, three.js**
- Chromium main, 162.0.8243.0 (raw.githubusercontent.com): `gpu_data_manager_impl_private.cc`, `gpu_process_host.cc`, `gpu_watchdog_timeout.h`, `sandbox_win.cc`, `gpu_driver_bug_list.json`, `software_rendering_list.json`, `direct_composition_support.cc`, `gamepad_haptic_actuator.cc`, `dualshock4_controller.cc`, `hid_blocklist.cc`, `runtime_enabled_features.json5`: every rule quoted above.
- chromestatus.com 5666929154981888 (pad read at 250 Hz, 22 August 2025), 5989275208253440 (pad events, 19 October 2026), 5424242161221632 (HDR for WebGL: only proposed).
- developer.chrome.com/blog/desynchronized; MDN content and browser table on GitHub (storage limits, AudioContext, PannerNode, GPUCanvasContext).
- Electron main (Chromium 162, Node 26.15.1): crashReporter, offscreen rendering and its inner README, devices, `build/args/all.gn`, LICENSE (MIT).
- three.js r187 and r188 (git): `WebGLRenderer.js`, `WebGPUBackend.js`, `Renderer.js`, `PositionalAudio.js`.
- steamworks.js 80c5fd7 (7 September 2025, MIT); steamworks-ffi-node 455a441 (21 December 2026, MIT); nondebug/dualsense 0233835; dualsense-ts 6.16.1 (LGPL-3.0); SDL 1f7849b (26 December 2026, zlib); sentry-native 5a53da1 (MIT).
- discourse.threejs.org 90249 (Teryon Crisis, 12 November 2026), 96256 (Mycelium Incursion, 19 December 2026); 93115 only as a search summary [S].
- huggingface.co/blog/vibegame (29 September 2025): one AI, one small game, three platforms.

**Steam, Microsoft, AMD**
- partner.steamgames.com/doc: features/overlay (browsers do not work, the way out), features/error_reporting (ending, 32-bit), features/playtest (free), features/cloud, sdk/uploading (1-MB pieces, Unreal's packs), Steam Deck compatibility, gettingstarted/contentsurvey (live AI, guardrails), gettingstarted/appfee, api/ISteamInput (`SetDualSenseTriggerEffect`).
- learn.microsoft.com: SmartScreen reputation, Artifact Signing quickstart and questions, TDR registry keys, waitable swap chains, variable refresh, collecting user-mode dumps.
- gpuopen.com/anti-lag-2 (2.0.6, November 2026).

**Sound and physics**
- Steam Audio b93101c (2 December 2026, Apache 2.0): `unreal/doc/guide.rst`, `core/build/build.py`; miniaudio 877ea4a.
- Jolt 71ce8f5 (MIT), JoltPhysics.js 9ff0665, Box3D 804557e (MIT, 0.1.0), Rapier.js 9f638c5 (Apache 2.0), physx-js-webidl 3b16794 (MIT wrapper).
- github.com/directivegames/physics-eval ff3bb72 (7 December 2026): raw timings of twelve engines in browser form [W, summed up by me].
- github.com/qiulinfan/amoris-benchmarks-results 618e46a (25 October 2026): Rapier faster at box stacks, Jolt faster at meshes and falling bodies (Apple M5) [W].

**Only search summaries [S]:** Slow Roads' sales page and reviews, Steam survey of November 2026 (gaugedb, tech-insider, virtwave, vr.org), Sentry's prices, FMOD's and Wwise's terms, metahuman.com questions and answers, seat rule of 10 million dollars, Launch Everywhere, NX Gamer's delay figures, Overwatch's sound paths, Defender's false alarm of 2022, DualSense plugins for Unreal, the cricket game and the Godot-to-Unity rebuild.

**Measured by me today** (`/tmp/claude-0/s/189439606188/scratchpad/helperD-try`: `page.html`, `lost/index.html`, `lost/run.mjs`; my own code, Chrome 159, Xeon 2.1 GHz, no graphics card): cost of echo, direction, sound paths and saving; what happens after a lost graphics process.

**Could not be opened:** unrealengine.com (the licence itself and its change log), fab.com, metahuman.com, the Steam shop and survey pages, github.com issue pages, web.dev, topograph.io, gdcvault.com, jrouwe.nl. Epic's manual pages on car physics, breaking, Steam Audio, GameInput and frame delay came back empty.

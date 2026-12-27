# Three whole ways

27 December 2026. Marks as in GAPS.md: [M] measured by us, [T] tried here today, E our estimate, W the maker's word, S only a search summary, [12] a source in GAPS.md. "Weeks" are weeks of one AI session at work; several can run side by side, but there is only one PC to test on.

**Recommendation: stay with our renderer. Sell it inside a browser core of our own with a fixed version. Take the step to a Windows program without a browser when two tests on his PC say so, and keep the drawing code ready for it. Do not go to Unreal.**

## Side by side

| | 1. Stay in the browser | 2. Our own Windows program | 3. Unreal 5.9 |
|---|---|---|---|
| What it is | three.js as today. For the sale packed with its own fixed Chrome core (Electron), so that Steam, pad and saves work | The same game without a browser. **2a** our three.js drawing on ANGLE, the part of Chrome that talks to the card, plus AMD's enlarger. **2b** the drawing written anew for DirectX 12 or Vulkan | The game drawn by Epic's engine, rules and car carried over in C++ |
| Work still to do | all rows of GAPS.md: 22 to 35 weeks E (light and weather 7 to 11, crowds, surfaces, loading 6 to 11, people 5 to 7, everything round it 4 to 6) | the same, plus **2a** 3 to 7 weeks E: window, pad, sound, a see-through layer for our HTML menus, handing pictures to AMD's file on the card, the drawing on a second thread (every call for it exists in open code, `notes/F`). **2b** two to three months E on top | 3 to 5 months E to stand where we stand, then the same people, touch, surfaces, sound and town as in the other two; light, edges, enlarging, Steam (2 to 3 weeks) saved |
| What it runs at today on his PC | quarter without people 110 to 126 a second; one finished street 66 to 103; eight people at 1920 x 1080 enlarged 58 to 60 [M1 to M3] | not measured; one command is ready. Here: same picture dot for dot, AMD's enlarger ran on our pictures [T2] | 48 m of street at 55 per cent size: High 8.3 ms, everything up with the voice on the card 16.0; packaged 60.5 a second with 664 of 1,500 pictures late; 6.6 GB at the peak [M6] |
| What is thrown away | nothing | **2a** little: the menus and papers stay HTML in a see-through window over the picture, as Threedog Native (MIT) does with Microsoft's WebView2 (`notes/F`, part 4). **2b** the drawing code too (about 545,000 characters [M7]); shapes, light table, people, rules stay | drawing code, 344,000 characters of shape code, the baked light (96 MB) [M7], our own man and his hair, the recorded clothes, all menus. The match to the last digit between our two versions of the rules breaks, because Unreal's vehicle and physics sums are done in lower precision [M7] |
| Money | Steam 100 dollars, signing about 120 a year (`notes/D`) | the same | the same, and 5 per cent above a million dollars [88 S] |

## What a player would see

| | 1. Browser | 2. Own program | 3. Unreal |
|---|---|---|---|
| Standing in a street by day | the same in all three, if surfaces and ground are as good; that work is equal everywhere | same | same |
| Walking along railings and wires | some crawling stays | **clean, with AMD's enlarger** | clean, a little soft |
| A wet night with twenty people near | at full size about 33 pictures a second; at 60 only at 1920 x 1080, stretched | **60, enlarged by AMD's file**, by our sum with one millisecond to spare | 60 only with settings at High and a small picture enlarged. Shipped Unreal games with a town run at 30 to 44 a second at 2560 x 1440 on the bigger sister of his card [32] |
| A shop window | the street in it, not every passer-by | the same, later perhaps all | everybody, when traced rays are on, for 3 to 4 ms more [M6] |
| Hair close by | good, dear | good and cheap (single hairs by compute, as Indiana Jones does [60]) | good, dear for near heads [59] |
| Walking, touching, falling | our recordings, our touches | the same | Epic's clips for walking and getting up, if Epic allows AI helpers near them [46]; touches are our work there too |
| First start | under 40 s hoped for, 268 today | the same as in the browser at first: ordinary ANGLE refuses finished shaders on another card; shipping them needs an ANGLE we build ourselves (`notes/F`, part 3) or way 2b | under a minute by Epic, 5 to 10 minutes in the newest big game [31, 32] |
| Overlay, achievements | with Electron yes | yes | yes |

## Risks

**1. Browser.** (a) *No enlarger.* Our sum says that a wet night with people does not fit at his full size (GAPS.md, part 5). (b) *The processor.* Three.js is slow with many people; the cure is known and measured by others, not by us [42]. (c) *Chrome changes every two weeks* and three.js has begun to drop parts of our renderer [16, 20]; a fixed core and a fixed three.js cure both. (d) Nobody has sold a town with people this way. Slow Roads, an empty landscape in three.js, sells well [87 S].

**2. Own program.** (a) **Leaving the browser does not make the game's own reckoning faster by itself. Here it became about three times slower** (10.1 against 3.1 ms for 776 drawing orders, a processor playing the card), because Chrome hands the orders to a second process and goes on [T2]. About half of that is ANGLE's work, half three.js's own (measured, `notes/F`, part 2). So the whole drawing has to move to a second thread, which works in the browser too and should be done first, whatever way is chosen. (b) Chrome works round 225 known driver faults [20]; we would have to find them ourselves. (c) FSR 4 on the RX 6000 is named in one place of AMD's manual and missing in another [18]. (d) For 2b: EnglandRPG, 198,000 lines in nine days by an AI after weeks of preparation, does not hold 60 on an RTX 5080 W [41]. Writing an engine is possible; writing a fast one is the work.

**3. Unreal.** (a) Our own history: one 48-metre street after 6,240 commits, one finished package 39.7 minutes [M7]; 5.9's door for AI helpers is new and better, and marked Experimental [36]. (b) His card: top settings are 30-picture settings there [32]. (c) "Allows usage with AI: No" on the walking clips, unanswered [46]. (d) What works in the editor may fail in the finished game: an AI-built New York could not be packaged at all (`notes/E`). (e) Three to five months without a better picture for the owner to see.

**Fair to Unreal.** It is the only one of the three on which towns with people have shipped. It gives lamps, clean edges, mirrors and loading on the first day. For a small, slow, beautiful game on strong cards it would be the better answer. If he bought a card of the RTX 5080 class and were content with 60 there, reason (b) would fall.

## The steps, and what would change the recommendation

1. **Now:** stay in Chrome; run the five tests of ONE-PAGE.md.
2. **January:** Electron with a fixed core (3 to 5 days). It is needed for Steam in any case. And the whole drawing on a second thread (1 to 2 weeks E), which frees the game's reckoning in every way.
3. **Way 2a, if both are true:** AMD's file is offered on his card and takes at most 4.5 ms, and the stress test shows that people do not fit at full size. First proof, one evening: our street in a bare window, enlarged on the card, faster than Chrome at full size. Others are on the same road and may be read: Ignis (BSD-3-Clause) packs a browser's drawing part into a program; Threedog Native (MIT) runs three.js on DirectX 12 with FSR 3 in its code; neither names a run on an AMD card W, and neither can enlarge a picture of our kind of renderer (`notes/F`, part 4).
4. **Way 2b only if** 2a works and the processor is still the brake. Then stand on Wicked Engine (MIT, DirectX 12, already hands FSR 2 what FSR 4 wants) and not on an empty page (`notes/E`, E4).

**What would send us to Unreal:** Epic says yes to AI helpers near its clips, AND our own walk on our own bodies still loses against it with fresh judges after 90 hours, AND the owner accepts a smaller picture or 30 a second. All three, not one.

**What would not:** AMD's enlarger failing. On this card Unreal has the same trouble: at full size its top settings took 26 ms on our empty street [M6].

## Three questions from X-GAPS.md, answered

- *What would EnglandRPG's engine cost on an RX 6700 with prepared light?* It draws only by rays, so without them no renderer is left; as it stands 50 to 90 ms, if it started, and it asks for an NVIDIA card (`notes/E`, E2).
- *What does an engine of our own bring over three.js at our size?* Not a better picture. It brings processor time (110 people in 3.8 to 5.6 ms on a Ryzen 9800X3D W [41]), AMD's enlarger, traced rays, and later shaders shipped ready.
- *Live cloth near, recorded folds far?* Recorded folds for everybody; live cloth for one person at most, if NeDO's own example runs under 3 ms on his card; we reckon 6 to 12 (GAPS.md, row 27).

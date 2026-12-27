# F. Our own Windows program: the five open questions behind way 2a and 2b

27 December 2026, helper F. The advisor narrowed the order at 19:22 UTC to five questions. The rest of the first order is **not** answered here: Electron stands in `notes/D`, other people's hosts in `notes/E`, WebGPU without a browser and a renderer written anew were not looked at.

Marks: [O] opened by me, file named; [M] measured here today, on a processor playing the graphics card; [W] maker's word; [E] my estimate. "Orders" = drawing orders of one picture. ANGLE = the part of Chrome that turns WebGL into Direct3D 11 or Vulkan, read at b96aa21 (25 December 2026, BSD-3-Clause).

## In five lines

1. The picture can go from our drawing to AMD's enlarger **without leaving the card**. Every call for it exists, and an open project (NativeScript Canvas) already joins ANGLE and Direct3D 12 this way on Windows. One catch: **ANGLE's Direct3D 11 side does not hand over depth as depth**; we must write it into a colour picture.
2. **ANGLE has no thread of its own for drawing orders**; the switch `asyncCommandQueue` no longer exists. A finished, open recorder for exactly this does exist, again in NativeScript Canvas. By my measurement such a recorder takes away **about half** of the waiting. Putting the whole drawing on a second thread takes all of it off the game, and that helps in Chrome too.
3. **Finished shaders can be kept on the player's disk with one call, but ordinary ANGLE refuses them on any other card**, so they cannot simply be shipped. ANGLE's Vulkan side never uses Microsoft's old compiler. Whether that cures our 268 seconds can be tried **in Chrome, with one start switch**: `tries/first-start` is ready for it.
4. Ignis and Threedog **really call AMD's enlarger in their code**. Neither names a run of it on an AMD card. **Neither can use it on our WebGL drawing.** Threedog's window, pad and HTML-menu code can be taken by itself (MIT).
5. First evening: the two ready tests (`FSR-TEST.bat`, `FIRST-START.bat`), nothing new to build. Only if they pass: our street in a bare window.

## 1. From ANGLE to AMD's file without a trip through main memory

**Answer: yes, three roads. Take the first; keep the second in mind; the third is a spare.**

**Road A, a shared picture (Direct3D 11 side of ANGLE, Direct3D 12 for AMD).**

| Step | Call | Where it stands |
|---|---|---|
| One device for both | We make the Direct3D 11 device and give it to ANGLE, or ask ANGLE for its own | `extensions/EGL_ANGLE_device_creation_d3d11.txt` (`eglCreateDeviceANGLE`), `EGL_ANGLE_device_d3d11.txt` (`EGL_D3D11_DEVICE_ANGLE`) [O] |
| One picture for both | Made in Direct3D 12 as shared, opened on ANGLE's device with `OpenSharedResource1` | Microsoft's pages on `ID3D12Device::OpenSharedHandle` and `ID3D11Device5::OpenSharedFence`: made for work "between Direct3D 11 and Direct3D 12" [O] |
| ANGLE draws into it | `eglCreateImageKHR` with `EGL_D3D_TEXTURE_ANGLE`; it then counts as an ordinary WebGL picture | `extensions/EGL_ANGLE_d3d_texture_client_buffer.txt`, version 14, 5 November 2026 [O] |
| Who waits for whom | Two shared fences. The card waits, the processor does not | `ID3D11DeviceContext4::Signal`, "equivalent to the Direct3D 12 ID3D12CommandQueue::Signal" [O, Microsoft] |

*Who does it already:* **NativeScript Canvas** (bff6886, 27 December 2026; its LICENSE file is Apache-2.0, its package.json says MIT; either may be sold). `crates/canvas-2d/src/context/d3d_share.rs` makes the shared Direct3D 12 picture and two fences: "Neither side waits on the CPU". `crates/canvas-c/src/webgl/canvas_source.rs`, function `open` (line 678), opens both on ANGLE's device. `crates/canvas-core/src/gpu/gl/egl.rs`, `set_texture_surface`, lets ANGLE draw into such a picture [O]. There the picture travels towards ANGLE; ours would travel the other way with the same calls [E]. It is also the base under BLITZWRECK [W, X-GAPS.md].

**The limits, read in ANGLE's own check** (`src/libANGLE/renderer/d3d/d3d11/Renderer11.cpp`, `getD3DTextureInfo`, from line 1520) [O]:
- The picture must belong to the very device ANGLE runs on ("Texture's device does not match").
- Only certain kinds are let through: 8-bit colour, 10-bit colour, 16-bit and 32-bit float with **four** channels, and whole-number kinds with one or two channels. **No depth picture, no float with one or two channels.**
- AMD's manual wants depth as "1x FLOAT" (`super-resolution-ml.md`, line 131) [O]. So: our shader writes movement and depth together into one four-channel 32-bit picture, and a tiny step on the Direct3D 12 side splits them. At 1720 x 720 that picture is 20 MB; cost about 0.1 to 0.2 ms on an RX 6700 [E].

**Road B, everything in Vulkan.** ANGLE's Vulkan side tells us its device and its queue, with a lock so both can use them (`extensions/EGL_ANGLE_device_vulkan.txt`: `eglLockVulkanQueueANGLE`), and hands out the picture itself (`EGL_ANGLE_vulkan_image.txt`: `eglExportVkImageANGLE`; `ANGLE_vulkan_image.txt`: `glReleaseTexturesANGLE`, `glAcquireTexturesANGLE`) [O]. AMD's file for Vulkan would then work on the same device: nothing shared, no fences between two worlds. Two open points: the paper only *reports* which abilities of the card ANGLE switched on, and AMD's file may want more of them, so we may have to change a few lines of ANGLE [E]. It already asks the card for 8-bit whole numbers and their quick product (`vk_renderer.cpp`:3433, 3546) [O], the kind of sum AMD's version for his card uses ("Full INT8"). And depth handed out this way is not described.

**Road C, spare.** ANGLE can run its Direct3D 11 on top of Direct3D 12 (`EGL_ANGLE_platform_angle_d3d11on12.txt`; `Renderer11::callD3D11On12CreateDevice`, line 796) [O]. One more layer, nobody found who ships it.

The older `EGL_ANGLE_d3d_share_handle_client_buffer` (2011) only makes a surface from an old-style handle; not needed.

**How sure:** high that it works, since the code exists on both sides. Middle on the price: nobody published a figure. My estimate for the hand-over is under 0.5 ms and no picture of extra delay.

## 2. A thread of its own for the drawing orders

**What ANGLE says.** The feature list of its Vulkan side (`include/platform/autogen/FeaturesVk_autogen.h`) has only three "async" entries: `asyncGarbageCleanup`, `asyncCommandBufferReset` and `enableAsyncPipelineCacheCompression`. **`asyncCommandQueue` is not among them**, neither in today's source nor in the ANGLE that npm `gl` ships [M, searched in the file]. The one helper thread left is called "A helper thread used to clean up garbage" (`src/libANGLE/renderer/vulkan/CommandQueue.h`, `CleanUpThread`) [O]. In the Direct3D 11 files I searched (`Context11.cpp`, `Renderer11.cpp`) there is no such thread either [O]. So with either back end the caller does ANGLE's work itself. Chrome gets its thread from outside ANGLE.

**What it would bring, measured here [M].** Processor profile of our test street with 2,776 orders in Node on ANGLE: 54 per cent of the drawing time is spent in calls into ANGLE (the small checks of the npm package included), 46 per cent in three.js itself. A second thread can take away the first part only. That fits the table in `tries/own-program`: 27.9 ms alone, about 13 expected, 9.6 in Chrome.

**Three ways to get there**

| Way | What exists | Work |
|---|---|---|
| **a. Take NativeScript's recorder** | `crates/canvas-c/src/webgl/thread.rs`: "created, used, presented and dropped on this one thread, so the JS thread never waits on the driver: calls that return nothing queue up behind each other, and the rest run here while the caller waits". `commands.rs`: small calls written as numbers into one buffer, "a frame of small calls crosses the JS boundary once per batch". With a Windows test on ANGLE (`tests/threaded_webgl_d3d.rs`) [O] | 1 to 2 weeks to lift it out of their app frame [E] |
| **b. Put the whole drawing on a second thread, the game keeps the first** | npm `gl` 10.0.0-rc.3 loads inside a worker thread of Node and opens a WebGL 2 picture there [M, tried today; only that, no street drawn]. The game hands over positions through shared memory | 1 to 2 weeks, mostly sorting out which of our code touches the scene [E]. Takes **all** drawing off the game, so more than Chrome does. Works in Chrome too (worker with its own canvas), so it is not lost if we stay |
| **c. Stay with Chrome's own** | Electron brings Chrome's second process along | nothing |

**Recommendation: b.** It helps on every road, also in the browser.
**How sure:** high on the source, middle on the share of 54 per cent: on a real card with AMD's driver it may be more or less.

## 3. Keeping and shipping finished shaders

**Which calls**

| Call | What it does | Use for us |
|---|---|---|
| `eglSetBlobCacheFuncsANDROID` (`EGL_ANDROID_blob_cache`; on for every back end, `src/libANGLE/Display.cpp`:2642) | ANGLE asks two functions of ours: "keep this", "have you got this?" | **This one.** Set once at the start, no change to three.js: ANGLE keeps its store on for it, which "can have its callbacks set at any time" (`Display.cpp`:2237 to 2239) |
| `eglProgramCachePopulateANGLE`, `eglProgramCacheQueryANGLE` (`EGL_ANGLE_program_cache_control.txt`; `Display.cpp`:2636) | fill the store before the game starts, read it out afterwards | for warming up |
| `GL_ANGLE_blob_cache` (version 2, 12 May 2026) | the same for one drawing context | not needed |
| `glGetProgramBinary`, `glProgramBinary` (`ANGLE_program_binary.txt`) | one program at a time | not needed |

npm `gl` offers none of them (no hit in its `webgl.cc`); that is a small addition of ours [O, work E: one to two days].

**Can a store made on his PC be given to all players? Not with ordinary ANGLE.** The Direct3D 11 side writes the card's maker, model, board number and revision in front of every stored program (`Renderer11::getAdapterIdentifier`, line 2379) and refuses it elsewhere: "Invalid program binary, device configuration has changed" (`ProgramExecutableD3D.cpp`:493 to 500). The key of the store also contains the card's name and ANGLE's version (`MemoryProgramCache::ComputeHash`) [O]. **So the line "seconds possible: shaders shipped ready" in WAYS.md is too bright**: the player's own second start is quick, his first is not. What is stored are the results of Microsoft's compiler, which do not depend on the card by nature [E]; whoever builds ANGLE himself could take the check out. A change of a few lines, with the duty to test it on all makers' cards.

**Does the Vulkan side avoid the old compiler? Yes.** Direct3D 11: `src/libANGLE/renderer/d3d/HLSLCompiler.cpp` loads Microsoft's compiler and calls `D3DCompile` (line 145). Vulkan: ANGLE's own translator goes straight to SPIR-V, the card's driver does the rest (`renderer/vulkan/doc/ShaderModuleCompilation.md`) [O]. Vulkan on Windows is called "complete" in ANGLE's README and is built in by default (`gni/angle.gni`:244) [O]. Two warnings: the driver then does work that was partly done before, so the gain must be measured; and Chrome uses Direct3D 11 on Windows, so the Vulkan side has seen fewer Windows PCs [E].

**How sure:** high on the calls and on the refusal. Low on how many of the 268 seconds go: two others measured Vulkan 8 and 34 times faster, both on NVIDIA (`notes/C`); test 2 below measures his card.

## 4. What Ignis and Threedog Native really do

| | **Ignis** (602b841, 27 December 2026, BSD-3-Clause) | **Threedog Native** (4cc8ab0, 20 December 2026, MIT) |
|---|---|---|
| What it is | A changed Chrome (159) that packs a page into a program, about 600 MB. Building it: 100 GB of disk, several hours | Node with its own Direct3D 12 drawing under three.js 0.187 |
| Window | Chrome's, stripped (`patches/chromium/0039-game-only-window.patch`) | SDL3: `packages/native/addon/window.cpp` |
| Pad | Chrome's | SDL3, buttons and sticks: `addon/input.cpp`:292 to 322. **No rumble in that file** |
| Sound | Chrome's | npm `node-web-audio-api` 2.3.0, the same way of calling as in a browser |
| HTML menus | the page itself | Microsoft's WebView2, see-through, laid over the picture by Windows: `addon/webview.cpp`:453, 565 |
| **Is FSR called?** | **Yes.** `patches/dawn/0014-upscale-any-gpu.patch`: `FSRContext::InitializeLocked` calls `ffxCreateContext`, `FSRUpscaleEngine::Record` hands the picture to `ffxDispatch`. AMD's file from SDK 2.4.0, which "picks the best version … FSR 4 … on the Radeons that can run it" | **Yes, the older FSR 3** (SDK 1.1.4). `addon/upscale_fsr3.cpp`, `UpscaleFsr3`: `ffxCreateContext` line 123, `ffxDispatch` line 173; called from `src/upscale/UpscaleNode.js`:226 |
| Tried on AMD | "never tried on an AMD or Intel card" (README, line 280) | the native part only on an RTX 5060 Laptop; the browser engine beside it also on an AMD chip inside a processor (Radeon 780M, `docs/testing/perf.md`) |
| Can our drawing run in it? | It runs our page, but the enlarger hangs on **WebGPU** only (`GPUDevice::createUpscaler`, `0004-…-blink.patch`). Our drawing is WebGL: no enlarger | **No.** It takes three.js's newer renderer; "Raw GLSL … There is no general source translator" (`NATIVE.md`). Our own light is raw GLSL |
| Steam | "never tried with a real account"; "The shops' overlays do not show over the game" (`docs/STORES.md`) | nothing found |

**What we take**
- From Threedog: window, pad and the see-through HTML layer. **With it the menus and papers need not be thrown away**, which WAYS.md books as a loss of way 2a. It would shorten 2a by 1 to 2 weeks [E]. A price stays: a second small browser runs inside the game.
- From Ignis two facts for our own test: AMD's file does not load on a PC that lacks three files of Microsoft's (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`; patch 0022), so put them beside it; and the first use takes "about a second", so warm it up behind the loading picture.

**How sure:** high, all read in the code; nothing was run.

## 5. The smallest first step on his PC, one evening

| | What | Time | Pass |
|---|---|---|---|
| **1** | `FSR-TEST.bat`, ready | 10 min | 4.1.2 is offered and takes at most 4.5 ms at 3440 x 1440 |
| **2** | `FIRST-START.bat` with the game's address, ready (`tries/first-start`, made by the advisor today): four starts, among them **`--use-angle=vulkan`**. The switch stands in Chrome's code for every system (`ui/gl/gl_implementation.cc`:156 [O]); look at `chrome://gpu` whether it took it. Once also after "reset shader cache" in AMD's own program, because the driver keeps a store of its own | half an hour | its own line: first start under 40 s, second under 10, at most 5 per cent slower, no visible fault |
| **3** | **Our street in a bare window:** Node, ANGLE, one shared colour picture and one for movement and depth, AMD's file in Direct3D 12, a plain window. No sound, no menu, no pad. Recorded drive of ten minutes | 2 to 3 days of preparation in the cloud [E], one hour on his PC | at 3440 x 1440 out of 1720 x 720: 60 a second, no picture over 33 ms; hand-over at most 0.5 ms on the card; the game held up at most 4 ms a picture; picture before enlarging the same as Chrome's |

**Tests 1 and 2 decide whether test 3 is built at all.** If 1 fails, way 2a loses its reason. If 2 passes, build test 3 on ANGLE's Vulkan side (road B), else on Direct3D 11 (road A).

## Recommendation

**Stay with WAYS.md's order: Electron first, way 2a only behind test 1.** What changes: (1) begin now with moving the drawing to a second thread, because it helps in Chrome, in Electron and in 2a alike; (2) book the HTML menus in 2a as kept, not lost; (3) take back the promise of shipped shaders until test 2 has run or we build ANGLE ourselves; (4) write depth into the movement picture from the start.

**For staying in Chrome speaks:** its second process comes free, and so does the store for shaders. Nothing I read makes 2a pay without AMD's enlarger.

**What would change my mind:** test 1 fails (then no 2a); the hand-over costs over 1.5 ms or a whole picture of delay (then road B); Ignis opens its enlarger to WebGL and offers a ready download (then look at it before building our own).

## Gaps nobody named

- AMD's FSR 4 for Vulkan wants a card and driver that take "SPIR-V universal 1.5" (`super-resolution-ml.md`, line 46) [O]; ANGLE's device must be opened with everything the file asks for.
- Chrome's workarounds for driver faults partly live in Chrome, not in ANGLE. On our own ANGLE we lose them (WAYS.md names it; nothing found that replaces them).
- A lost graphics card ends both devices at once in road A; both must be made again, with all tables.

## Sources (all [O], read 27 December 2026)

- github.com/google/angle b96aa21, 25 December: the extension papers, `Renderer11.cpp`, `HLSLCompiler.cpp`, `ProgramExecutableD3D.cpp`, `MemoryProgramCache.cpp`, `Display.cpp`, `CommandQueue.h`, `FeaturesVk_autogen.h`: sections 1 to 3.
- github.com/NativeScript/canvas bff6886, 27 December: shared pictures and the drawing thread on Windows. Not run.
- github.com/stackgl/headless-gl 5b607e1, 23 December; npm `gl` 10.0.0-rc.3: Direct3D 11 on Windows, its ANGLE taken from Electron 45.8.2.
- github.com/seyoon-han/ignis 602b841; github.com/penstic123-code/Threedog.js-Game-Engine 4cc8ab0: section 4. Not run.
- github.com/chromium/chromium main, `ui/gl/gl_switches.cc`: the start switch.
- AMD FidelityFX SDK 2.4.0 (7539ae8, 28 October), `super-resolution-ml.md`: what the enlarger wants; RX 6700 XT 2.460 ms at 2560 x 1440 [W].
- learn.microsoft.com: `ID3D12Device::OpenSharedHandle`, `ID3D11Device5::OpenSharedFence`, `ID3D11DeviceContext4::Signal`, `D3D11_RESOURCE_MISC_FLAG`, shared heaps.
- Not found: a public BLITZWRECK devlog; any measured cost of an ANGLE to Direct3D 12 hand-over; anybody who ran FSR 4 behind ANGLE.

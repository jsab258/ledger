# Try: does the long first start come from Microsoft's old shader compiler, and do two switches cure it?

Doubtful claim: "The first start takes 268 seconds, and in a browser that cannot be cured."

On Windows Chrome hands our shaders to Direct3D 11 and compiles them with Microsoft's old compiler (read in the code, `notes/C`, C5). Two other projects measured the same shaders through Vulkan 8 and 34 times faster, both on NVIDIA cards. Chrome also keeps only 6 MB of finished shaders. Both can be changed by a start switch; nobody has published it for an AMD card.

`FIRST-START.bat ADDRESS` opens the running game page four ways (as today, larger store, Vulkan, both), each with an empty store and then once more, and writes to `work\RESULT.txt`: when the last shader was finished, how many there are, which ones took longest, and how many pictures a second follow. Without an address it takes a test page with 24 heavy surfaces of our kind. Its own Chrome folders are thrown away afterwards; the owner's Chrome is not touched.

Pass, with the game's address: first start under 40 seconds, second under 10, street at most 5 per cent slower, and no visible fault with Vulkan.

**Tried here (27 December 2026):** the whole run works in Chrome 159 with a processor playing the card: 8 starts, 26 shaders counted, the slowest listed. The seconds measured here (6 to 7) say nothing about his PC, because here every way goes through the same stand-in.

If Vulkan passes, once more after "reset shader cache" in AMD's own program, because the driver keeps a store of its own. Read the last column: it names the way the picture was really drawn.

Not shown: anything about the real 268 seconds. That is what the test is for.

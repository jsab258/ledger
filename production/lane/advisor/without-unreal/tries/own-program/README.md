# Try: our renderer in a Windows program of our own, with AMD's enlarger

Doubtful claim: "Our drawing code only runs in a browser, and AMD's FSR 4 cannot be reached from it."

## What was found here (27 December 2026, a machine without a graphics card)

**"Our street" here is a small stand-in** (`street.mjs`: boxes, made-up brick, ordinary three.js materials, a few people with bones). The game's own ground, skin, hair and sky were not drawn; they use the same renderer, but that is a conclusion, not a test.

1. **Our renderer draws without a browser, unchanged.** three.js 0.187.0 in Node on ANGLE (npm `gl` 10.0.0-rc.3, BSD-2-Clause, 19 December 2026), the same ANGLE that Chrome carries. The same picture from Node and from Chrome 159: largest difference 0 of 255. `node draw-node.mjs`, `node draw-chrome.mjs`, `node compare.mjs`.
2. **It hands over what AMD's enlarger wants**: colour before the film curve, depth, and how far every point moved since the last picture, people's bones included (`motion.mjs`, 60 lines, works on every material of our kind through one hook).
3. **AMD's signed files run in a small Windows program of our own** (`fsr/fsrtest.cpp`, Vulkan). Under Wine with a stand-in for the card they enlarged our own 32 pictures. Against a picture drawn four times as fine: from half size 23.3 dB, merely stretched 21.9; from two thirds 24.9, stretched 22.7; drawn at full size without smoothing 28.2.
4. **FSR 4.1.2 was not run.** AMD's file offers it only to AMD cards; here it offered 3.1.6 and 2.3.4. AMD's own table (RX 6700 XT, 2560 x 1440, performance mode: 2.460 ms) gives about 3.9 ms for the RX 6700 at 3440 x 1440. That is a sum, not a measurement.
5. **A warning.** Leaving the browser does not make the program's own reckoning faster by itself; see the table below. Chrome hands the drawing orders to a second process and goes on; in Node on ANGLE the game waits for them.

| Way, processor time for one picture, middle value | the street, 776 orders | 2,776 orders | 8,776 orders |
|---|---|---|---|
| Chrome, WebGL | 3.1 ms | 9.6 ms | 41.2 ms |
| Node + ANGLE, WebGL | 10.1 ms | 27.94 ms | 98.94 ms |
| Chrome, WebGL, with movement for FSR | 4 ms | 11.3 ms | 49.8 ms |
| Node + ANGLE, WebGL, with movement for FSR | 9.34 ms | 32.85 ms | 104.84 ms |

The times come from a processor playing the graphics card, so only the relation counts, not the milliseconds.

## On his PC, one command

`FSR-TEST.bat`: about ten minutes, nothing is installed. It fetches AMD's two files from AMD's own page, checks their sum and AMD's signature, compiles the test with the compiler already there, measures FSR at 3440 x 1440, then lets our renderer draw 32 pictures at half and two thirds size and enlarges them.

Pass: 4.1.2 is offered and costs at most 4.5 ms at 3440 x 1440 in performance mode. Above 6 ms it is no use to us. In between, the pictures decide: `work\ours`, "stretched" beside "4.1.2".

Look also at one line of the output: "pictures at once a material may read". 32 here; probably 16 on his PC, as in Chrome.

## Not shown

A window, pad and sound; menus and sheets, which are web pages today; handing the pictures from ANGLE to AMD's file on the card itself (here they go through files); how FSR 4 treats rain, railings and faces.

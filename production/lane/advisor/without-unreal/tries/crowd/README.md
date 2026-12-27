# Try: what do sixty people cost the processor, and do three levels of detail cure it?

Doubtful claim: "Three.js cannot keep sixty walking people in step with 60 pictures a second."

Figures of plain tubes with 56 bones each, two sun shadows, our renderer (three.js 0.187, WebGL). Three ways of drawing the same sixty:

| Way | drawing orders | the game's own reckoning for one picture, middle value of two runs |
|---|---|---|
| as people are built today: 60 of 8 parts each, every bone worked out | 1,441 | **8.4 to 8.8 ms** |
| 60 of 2 parts each | 361 | 4.3 to 4.4 ms |
| **three levels: 4 of 8 parts, 16 of 2, the 40 far ones in ONE order** with their walk ready in a small picture | **196** | **1.8 to 2.2 ms** |

Measured here on 27 December 2026 in Chrome 159 on a cloud processor (Xeon at 2.1 GHz, slower than his), without a graphics card. So three levels save about three quarters, and the share stays the same on another processor; the milliseconds do not.

## On his PC, one command

`CROWD.bat`, about two minutes: opens Chrome, measures the three ways and an empty square at 1920 x 1080 and 3440 x 1440, processor and card apart, and writes `work\RESULT.txt`.

Pass for the three levels: at most 3 ms on the processor. The card's time is a floor only: plain bodies (30,000, 8,000 and 2,000 corners), no hair, no skin light; real people cost more, so it must stay well under 6 ms.

## Not shown

Chrome's second process, which hands the orders to the card, is not in these numbers. The step from one level to the next, which the eye must not see. Real people, hair, clothes. Choosing who may be near.

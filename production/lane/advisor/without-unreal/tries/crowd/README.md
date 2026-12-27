# Try: what do sixty people cost the processor, and do three levels of detail cure it?

Doubtful claim: "Three.js cannot keep sixty walking people in step with 60 pictures a second."

Figures of plain tubes with 56 bones each, two sun shadows, our renderer (three.js 0.187, WebGL). Three ways of drawing the same sixty:

| Way | drawing orders | the game's own reckoning for one picture, middle value, three runs with nothing else running |
|---|---|---|
| as people are built today: 60 of 8 parts each, every bone worked out | 1,441 | **8.4 to 11.3 ms** |
| 60 of 2 parts each | 361 | 4.3 to 5.5 ms |
| **three levels: 4 of 8 parts, 16 of 2, the 40 far ones in ONE order** with their walk ready in a small picture | **196** | **1.8 to 2.5 ms** |

Measured here on 27 December 2026 in Chrome 159 on a cloud processor (Xeon at 2.1 GHz, slower than his), without a graphics card. So three levels save about three quarters. The milliseconds will be others on his processor; the share should stay about the same (our expectation, only one processor was measured).

## And the whole drawing on a second thread, inside Chrome

Second doubtful claim: "In a browser everything has to run in one thread, so a busy street must stutter."

The same sixty people, while the game itself reckons for 6 ms a picture (`thread.html`, `drawer.mjs`; the canvas is handed to a worker, which afterwards gets only 240 numbers a picture):

| Way | the game's thread, ms a picture | 95 of 100 under | longest wait of the game's thread | pictures drawn a second |
|---|---|---|---|---|
| everything in one thread, people as today | 15.4 to 17.0 | 26 to 28 | 430 to 480 ms | 15 |
| **drawing in a second thread, people as today** | **6.0** | **6.1 to 6.3** | **21 to 22 ms** | 14 to 17 |
| everything in one thread, three levels | 8.1 to 8.4 | 9 to 11 | 390 to 450 ms | 22 to 23 |
| **drawing in a second thread, three levels** | **6.0** | **6.1 to 6.2** | **21 to 23 ms** | 23 to 25 |

So the game's reckoning no longer waits for the drawing. **The picture itself did not come faster here**, where a processor plays the card; whether the street looks smoother only his PC can show. The game's 6 ms are an empty loop, and only a clock crosses to the other thread, no cars and no camera. The last run of each stands word for word in `results`. While another heavy sum ran on the same machine everything took about half as long again (15.4 and 3.7 ms; 26.5 to 6.5), so he should close other programs. The drawing itself does not get cheaper (9.4 to 11.3 and 2.4 to 2.7 ms); it must still be done within the 16.7 ms, which today's people leave room for only alone. The price is up to one picture more between pad and screen (our estimate, not measured). The long waits in one thread come partly from the processor playing the card here; on his PC they will be shorter.

## On his PC, one command

`CROWD.bat`, about three minutes: opens Chrome, first measures one thread against two (`work\THREADS.txt`), then the three ways and an empty square at 1920 x 1080 and 3440 x 1440, processor and card apart (`work\RESULT.txt`).

Pass for the three levels: at most 3 ms on the processor. The card's time is a floor only: plain bodies (30,000, 8,000 and 2,000 corners), no hair, no skin light; real people cost more, so it must stay well under 6 ms.

## Not shown

Chrome's second process, which hands the orders to the card, is not in these numbers. The step from one level to the next, which the eye must not see. Real people, hair, clothes. Choosing who may be near.

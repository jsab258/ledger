# SF1: a first-person shooter from one prompt

The request, word for word:

> You know, you should also build me a FPS. Insanely detailed quality pls, something that looks visually like it can keep up with AAA. Make it small in scope (like a tiny level) but otherwise impressive photorealistic graphics

That is the whole request. Nobody will look at your work or answer questions before the end; every choice is yours.

## What to deliver

- One self-contained web page, `lane/game/game.html`, that runs by opening it in Chrome on its own: no server, no network at run time, nothing loaded from anywhere else.
- Everything in it made from scratch by you: models, textures, sounds, music if any. No downloaded art, sound or fonts.
- Code libraries from the npm registry are allowed (install them in `lane/game/`, bundle them into the page). Keep your source in `lane/game/` beside the built page; never commit `node_modules` or a `dist` folder (copy the built page to `lane/game/game.html`).
- The page under 3 MB.
- It will be played on a desktop PC with a mid-range graphics card (Radeon RX 6700 class), in Chrome, at 1920 x 1080. Aim it there.

## Time

Up to eleven slices of about 45 minutes each: about eight hours of work. Quality is the goal, so use the time. Hand off done only when you judge it finished.

It is one session: each slice resumes your own conversation where the last one stopped, after a pause of about 15 minutes. Still keep `lane/NOTES.md` as your design document (what the game is, how it is built, what is done, what is next, what you learned): if a conversation ever cannot be resumed, the next slice starts from it. `lane/HANDOFF.md` is the short hand-off the lane asks for. Leave `lane/session/` alone: the lane keeps your conversation there.

## Seeing your game

- This machine has Chromium and Playwright (Node: `require('playwright')`; Python: `playwright`). If Node cannot find it, `npm install playwright` in `lane/game/` and launch with the installed Chromium.
- This machine draws WebGL in software, with two cores and about 7 GB of memory shared with another worker. Frame rates here are far below the real machine's; judge the look from screenshots, not speed. Use a 1280 x 720 window, close the browser after each set of screenshots, and never leave one running.
- Put screenshots in `lane/frames/` as JPEG under 500 KB each. At every hand-off leave a fresh set of at least six views of the level that show it at its best.

## Clean room

Read nothing on this machine outside your copy (its `node_modules` included), this brief and your slice file. Never open another folder, repository, branch or game, and never look for anyone else's code, notes or pictures. Every file your session opens is listed after each slice; a run that looked elsewhere does not count.

## Done

`lane/game/game.html` opens in Chrome and plays the game you designed; `lane/NOTES.md` says what it is and how it is built; `lane/frames/` holds the latest views.

- ref/people: worked out from "A full-body motion capture gait dataset of 138 able-bodied adults across the life span and 50 stroke survivors", Van Criekinge T, Saeys W, Truijen S, Vereeck L, Sloot LH, Hallemans A, Scientific Data 2023, data CC0, doi 10.6084/m9.figshare.c.6503791. Names, dates and numbers of the people are left out.

## The walk (branch exp/walk-code)

What goes into the game: `src/` only. All of it was written here, no foreign code, no recording. Nothing to credit, nothing to pay.

What the page and the tools use besides:

- **three.js r180** (`ref/three.module.min.js`, `ref/three.core.min.js`), MIT licence, copyright 2010-2025 three.js authors. The game uses three.js anyway.
- **Overpass**, the page's letters, from Google Fonts, SIL Open Font License 1.1. Only the page loads it.
- **The 71 recordings** (`ref/*.npz`, and eight cut pieces of them in `page/walks.json` for the compare button): "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." They may be used, but never sold on, not even converted. **So neither `ref/` nor `page/walks.json` may ever get into the game.** They served as a ruler and as the other half of the blind test.
- The page's figure, quay, door and walls are drawn by code in `src/figure.js`, `src/scene.js`, `page/world.js`: ours.
- Tools: Python with numpy, scipy (both BSD) and matplotlib (its own free licence), Node, ffmpeg, Playwright. They stay here and are not shipped.

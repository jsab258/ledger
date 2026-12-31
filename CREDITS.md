- ref/people: worked out from "A full-body motion capture gait dataset of 138 able-bodied adults across the life span and 50 stroke survivors", Van Criekinge T, Saeys W, Truijen S, Vereeck L, Sloot LH, Hallemans A, Scientific Data 2023, data CC0, doi 10.6084/m9.figshare.c.6503791. Names, dates and numbers of the people are left out.

## The walk (branch exp/walk-code)

What goes into the game: `src/` only. All of it was written here, no foreign code, no recording. Nothing to credit, nothing to pay.

What the page and the tools use besides:

- **three.js r180** (`ref/three.module.min.js`, `ref/three.core.min.js`), MIT licence, copyright 2010-2025 three.js authors. The game uses three.js anyway.
- **Overpass**, the page's letters, from Google Fonts, SIL Open Font License 1.1. Only the page loads it.
- **The 71 recordings** (`ref/*.npz`, and eight cut pieces of them in `page/walks.json` for the compare button): "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." They may be used, but never sold on, not even converted. **So neither `ref/` nor `page/walks.json` may ever get into the game.** They served as a ruler and as the other half of the blind test.
- The page's figure, quay, door and walls are drawn by code in `src/figure.js`, `src/scene.js`, `page/world.js`: ours.
- Tools: Python with numpy, scipy (both BSD) and matplotlib (its own free licence), Node, ffmpeg, Playwright. They stay here and are not shipped.

## The yard (branch exp/yard)

What the page is made of, and under what terms a sold game may use it:

- **Everything in `yard/`**: written here. The surfaces (brick, gravel, wood, tin), the things, the two men, the sky, the sounds and the
  hum are worked out by code when the page opens. No picture, model or recording is loaded, except his voice.
- **His voice**, `yard/sound/voice.mp3`: his lines spoken by the free speech program Flite with its voice "cmu_us_awb", then bent
  and roughened by our own program (`play/voice/speak.py`). Its licence allows any use, sold ones too, without fee, on four
  conditions: the notice stays, changes are marked as such (they are: this text), the authors' names are not deleted, and they are not used to
  advertise. The notice: *Language Technologies Institute, Carnegie Mellon University, Copyright (c) 1999-2001, All Rights Reserved. Authors:
  Alan W Black, David Huggins-Daines and others. Carnegie Mellon University and the contributors to this work disclaim all warranties with regard
  to this software.* A sold game
  should have an actor say the lines; the list is in `yard/sim/lines.js`.
- **three.js r180**, MIT licence (`ref/THREE-LICENSE.txt`), copyright 2010-2025 three.js authors.
- **Overpass**, the letters (`yard/view/overpass-600.woff2`, `overpass-700.woff2`), SIL Open Font License 1.1, copyright 2021 The Overpass Project Authors; the licence lies beside them.
- Tools that stay here and are not shipped: Flite, Praat through parselmouth (GPL), numpy, scipy, Node, Playwright, ffmpeg.
- Names on walls and lorries are made up or plain words ("SKERRY & SON, HAULAGE, DOCK SIDE, TEL. 4417", "TELEPHONE").

## The guns yard (branch exp/guns)

What the page is made of, and under what terms a sold game may use it:

- **Everything in `guns/`**: written here, with parts of our own `src/` (the walking man) and `yard/view/` (surfaces, building of shapes, some
  noises). Every surface, shape, car, gun, man and sound is worked out by code when the page opens. No picture, model or recording is loaded,
  except the voices. The two guns are of no real make.
- **The voices**, `guns/sound/voice.mp3`: our own sentences (`guns/sim/lines.js`), read by the free speech model **Kokoro-82M** (Apache License
  2.0; its makers allow use in sold products; voices bm_george, bm_lewis, bm_daniel, bm_fable, bf_emma, bf_alice), then bent into shouts by
  our own program (`play/voice/shout.py`). The model itself is not in the page. No real person's voice was copied by us. A sold game should
  have actors say the lines.
- **three.js r180**, MIT licence (`ref/THREE-LICENSE.txt`), copyright 2010-2025 three.js authors.
- **Overpass**, the letters (`guns/fonts/`), SIL Open Font License 1.1, copyright 2021 The Overpass Project Authors; the licence lies beside them.
- Tools that stay here and are not shipped: kokoro-onnx 0.7.0 and onnxruntime 1.32.0 (both MIT, they only run the model),
  phonemizer 3.6.0 (GPL 3), espeakng-loader 0.2.4 (carries eSpeak NG, GPL 3), praat-parselmouth 0.4.7 (GPL 3), numpy, scipy (BSD), ffmpeg, Node,
  Playwright. Only what they put out, our own sentences as sound, is in the page.
- Numbers and habits taken from sources (how often men hit, how echoes return, how long loading takes) are named with their sources in `ref/guns/`.
- Names on walls, lorries and shop fronts are made up.

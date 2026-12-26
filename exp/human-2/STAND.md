# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours of work (a usage limit stopped everything from 13:33 to 16:41). This entry: 18:40 UTC.

## The three ways, on the same back and sleeve, walking under one lamp (pictures/02-three-ways.jpg, top to bottom)
1. **Recorded cloth, chosen.** The jacket is worked out beforehand by our own cloth machine from the real cut pieces (33,500 points), then packed: a light net on the skeleton, 64 shapes for the big folds, 40 small sheets for the fine ones. In the browser only the graphics chip works. Folds start at a point, fan out and die; the hem waves; every step differs.
2. **Live cloth.** The same machine, coarse (3,000 points), as a browser could run it: 25 ms a picture on one core of this machine; 3 are allowed. Already at 3,000 points the folds are blurred and the collar loses its fold.
3. **Learned folds.** A rule from pose to cloth, learned from one simulated walk and tried on another it never saw: 45 mm off in the middle, where simply freezing the cloth would be 30 mm off.

## Stands
- **Body and movement:** Meta's free human rig (Apache 2.0) set to a broad man of 58, 5 ft 9, little belly. Carnegie Mellon recordings carried over to him: walks in a round (closed loop, the turning is in it), stands, reaches up, sits down on a fish crate; feet slip under 1.4 cm/s.
- **Jacket:** cut from flat pieces, sewn, collar pressed into its fold, elbows creased by a wearing-in run, collar seam held softly round the neck, lining that slides, heavy cloth that eats its own swing.
- **Trousers** (own pattern, worn in by sitting), **boots, jumper cuffs and neck, hands**; the head of exp/human-1.
- **Surfaces by code:** wool, leather-cloth, drill, knit, wear at cuffs, pockets, elbows and knees; soft fuzz at the edge; light of the sky worked out per place on the cloth.
- **The quay**, built and lit by us, in low sun, grey shade and under a street lamp.
- **The page** (`page/`), packing for the web (`build/web.py`), one-command build (`build.sh`).

## Next
Whole man looked at in all lights and movements; a fresh critic; once more over everything; two rounds with two fresh helpers each; REPORT.md.

## Commands
- Everything from nothing: `bash build.sh /some/folder/outside/git` (about three hours on four slow cores); the finished page is then in `<folder>/site`.
- One part again, in `build/` with `HUMAN_WORK`, `HUMAN_OUT` and `PYTHONPATH` set as in `build.sh`: `python sim.py jacket walk` (cloth), `python cook.py jacket walk` (packing), `python paint.py tiles jacket trousers` (surfaces), `python lights.py low-sun` (light), `python web.py <folder>/site` (page).
- Pictures without a graphics card: `PAGE=shot.html node tools/shot.mjs jobs.json`.

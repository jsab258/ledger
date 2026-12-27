# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours of work (a usage limit stopped everything from 13:33 to 16:41). This entry: 01:30 UTC, 27 December.

## The three ways, on the same back and sleeve, walking under one lamp (pictures/02-three-ways.jpg, top to bottom)
1. **Recorded cloth, chosen.** The jacket is worked out beforehand by our own cloth machine from the real cut pieces (33,500 points), then packed: a light net on the skeleton, 64 shapes for the big folds, 40 small sheets for the fine ones. In the browser only the graphics chip works. Folds start at a point, fan out and die; the hem waves; every step differs.
2. **Live cloth.** The same machine, coarse (3,000 points), as a browser could run it: 25 ms a picture on one core of this machine; 3 are allowed. Already at 3,000 points the folds are blurred and the collar loses its fold.
3. **Learned folds.** A rule from pose to cloth, learned from one simulated walk and tried on another it never saw: 45 mm off in the middle, where simply freezing the cloth would be 30 mm off.

## Stands
- **Body and movement:** Meta's free human rig (Apache 2.0) set to a broad man of 58, 5 ft 9, little belly. Carnegie Mellon recordings carried over to him: walks in a round (closed loop, the turning is in it), stands, reaches with the right hand as to a high shelf from hanging arms (`moves.py`, `reach_up`), sits down on a fish crate and lays his hands on his thighs (`lap`). Boots stay level and on the stones (`cook.py`, `boots`). No two hands hang alike (`limbs.py`, `HOLD`).
- **Jacket:** cut from flat pieces, sewn, collar pressed into its fold, elbows creased by a wearing-in run, collar seam held softly round the neck, lining that slides, heavy cloth that eats its own swing, front corners below the last button gone limp. `FOLDS` in `garment.py`: strokes on the flat pieces where years of wear have made the cloth like to bend; the machine still decides what they do in every moment.
- **Trousers:** own pattern, worn in by sitting, legs taken up 4.5 cm; they slide over the boots and their old creases fade above them, so they no longer pile up in rings.
- **Folds in the browser:** round ridges and tight valleys (`glsl.js`, `CRISP`): the sheet of folds is pulled towards the bottom of every valley, and hollows lie darker.
- **Outline:** `cook.py`, `calm` evens the light net before it is packed; no more notches along sleeves. Against the light the outline of the wool is made of fibres.
- **Surfaces by code** (`paint.py`): wool with fibres of other colours and lint that gathers, dented and cracked leather-cloth, worked buttonholes, each button sewn on its own way, uneven stitching, wear in patches at cuffs, pockets, hem, knees.
- **Camera:** grain of film, more light when dark cloth fills the picture or the sun stands against it.
- **Boots, jumper cuffs and neck, waist band, hands**; the head of exp/human-1, state ab478591.
- **The quay**, built and lit by us, in low sun, grey shade and under a street lamp.
- **The page** (`page/`), packing for the web (`build/web.py`), one-command build (`build.sh`).

## Round 1 (23:50 UTC, two fresh helpers, told nothing)
- Jacket against the bar pictures: 63 to 38 and 67 to 38; from behind 69 to 30 and 74 to 32. Ahead by more than ten points: yes.
- Strips: all five recognised by both. Stills at one metre: 20 of 20 right, both. So not met.
- What gave it away: soft airbrushed folds, clouds of one size in the wool, no grain in the dark, buttons all alike and holes drawn on, leather without grain gleaming like plastic, notches along the sleeves, a hood of leather behind the neck when both arms went up, card-stiff front corners, trouser legs piled in rings on the boots, hands always the same, hair a grey cap. All of these were worked on afterwards (second pass over everything, all cloth simulated anew).

## Round 2 (00:50 to 01:28 UTC, two fresh helpers, told nothing)
- Jacket against the bar pictures: 60 to 44 and 63 to 45; from behind 64 to 36 and 68 to 40. Ahead by more than ten points, from behind too: yes, for the second time.
- Strips: all five recognised by both (93 to 97 percent sure). Stills at one metre: 20 of 20 right, both, though less sure than before (74 to 93 percent). So not met.
- What gave it away in movement: the jacket answers him too little. The back is a flat panel with a ruler-straight hem, the same upright folds stay while arms and legs swing; bending over he swells it like a balloon instead of bunching it; the buttoned front is a padded barrel without a pull at the buttons; patches of shine on the yoke stay put; doubled edges from too long a shutter; a fringe of teeth along the outline; a waxy face.
- What gave it away close up: clouds without fibres, seams without pucker, creases stamped into the leather, buttons all alike.

## After round 2
- Close up (third pass): felt of single fibres and locks, a few stray hairs, puckered yoke seam with uneven stitches, flat-felled trouser seams, every button sewn on its own way, a lens with real focus, colour fringes and colour grain.
- Movement (fourth pass): looser jacket. The lowest button stays open, hem and front edge are softer, the machine brakes the swing far less, pulls at the buttons and slanting folds on the back are pressed in deeper, the upright ones less. Standing is now a man who waits: shifts his weight, shades his eyes, leans out and looks round (CMU 40_10, `moves.py`, `waiting`).
- Outline: from a distance the fibres melt into a soft edge. Yoke: calmer shine, more sky on it in grey shade. Boots: darker ground beside the soles.

## Commands
- Everything from nothing: `bash build.sh /some/folder/outside/git` (about three hours on four slow cores); the finished page is then in `<folder>/site`.
- One part again, in `build/` with `HUMAN_WORK`, `HUMAN_OUT` and `PYTHONPATH` set as in `build.sh`: `python sim.py jacket walk` (cloth), `python cook.py jacket walk` (packing), `python paint.py tiles jacket trousers` (surfaces), `python lights.py low-sun` (light), `python web.py <folder>/site` (page).
- Pictures without a graphics card: `PAGE=shot.html node tools/shot.mjs jobs.json`.

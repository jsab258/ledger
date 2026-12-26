# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours (27 December, 01:51 UTC). This entry: 13:06 UTC.

## The three ways, on the same back and sleeve, walking under one lamp (pictures/02-three-ways.jpg, top to bottom)
1. **Recorded cloth.** The jacket is worked out beforehand by our own cloth machine from the real cut pieces (22,500 points), then packed: a light net on the skeleton, 64 shapes for the folds, 40 small sheets for the fine ones. In the browser only the graphics chip works. Folds start at a point, fan out and die; the hem waves; every step differs.
2. **Live cloth.** The same machine, coarse (3,000 points), as a browser could run it. 25 ms a picture on one core of this machine; 3 are allowed, so it would have to shrink to some 400 points. Already at 3,000 the folds are blurred, the hem is a straight line and the collar loses its fold.
3. **Learned folds.** A rule from pose (now and a moment ago) to cloth, learned from one simulated walk and tried on another it never saw: 45 mm off in the middle, where simply freezing the cloth would be 30 mm off; the skirt lurches. More examples would help, but it can never be better than way 1, from which it learns.

**Chosen: way 1.** Ways 2 and 3 were plain after about a quarter of an hour of looking each (the machine and the light were built once for all three), so the rest of their hours went into way 1.

## Stands
- Body: Meta's free human rig (Apache 2.0), set to a broad man of 58, 1.756 m, little belly (`build/body.py`, `build/moves.py`).
- Movement: Carnegie Mellon recordings carried over to him: walk in an oval (loop), stand, reach up, sit down; feet slip under 1.4 cm/s (`build/bvh.py`, `build/moves.py`).
- Jacket cut from flat pieces and sewn into one net, collar pressed into its fold (`build/pattern.py`, `build/garment.py`).
- Cloth machine (`build/cloth.cpp`, `build/sim.py`): stretch along both threads, shear, bending that remembers creases, cloth on body, cloth on cloth, known layers.
- Packing (`build/cook.py`), first page code (`page/`), picture tool (`tools/shot.mjs`), first cloth stuffs by code (`build/paint.py`).

## Next
1. Sleeves too much like balloons: wear-in run so that elbows keep creases; armhole seam to be seen.
2. Wool, leather-cloth, buttons, pockets as real stuff; the quay in three lights.
3. Trousers, jumper, boots, hands, head; all movements; page; critics.

## Commands
Work folder: `export HUMAN_WORK=/some/folder/outside/git HUMAN_OUT=$HUMAN_WORK/dist`. One-command build comes with the page (`build.sh`). By hand, in `build/`: `python moves.py`, `g++ -O3 -march=native -ffast-math -fopenmp -o $HUMAN_WORK/cloth cloth.cpp`, `python sim.py jacket walk`, `python cook.py jacket walk`, `python paint.py tiles jacket`.

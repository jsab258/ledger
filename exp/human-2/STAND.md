# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours (27 December, 01:51 UTC).

## Stands
- Body: Meta's free human rig (Apache 2.0), set to a broad man of 58, 1.756 m, little belly (`build/body.py`, `build/moves.py`).
- Movement: Carnegie Mellon recording 69_06 (walk in an oval) carried over to him; feet stay on the ground within 1.6 cm/s (`build/bvh.py`, `build/moves.py`).
- Jacket cut from flat pieces and sewn into one net (`build/pattern.py`, `build/garment.py`).
- Cloth machine (`build/cloth.cpp`): stretch along both threads, shear, bending that remembers creases, cloth on body, cloth on cloth.

## Next
1. Drape faults: collar stands like a funnel, sleeves too long and wide, folds too few and soft.
2. Three ways on the back and sleeve under one lamp, then choose.
3. Trousers, jumper, boots; all movements; page; critics.

## Commands
Work folder: `export HUMAN_WORK=/some/folder/outside/git`. One-command build comes with the page (`build.sh`).

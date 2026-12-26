# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours of work (a usage limit stopped everything from 13:33 to 16:41). This entry: 21:40 UTC.

## The three ways, on the same back and sleeve, walking under one lamp (pictures/02-three-ways.jpg, top to bottom)
1. **Recorded cloth, chosen.** The jacket is worked out beforehand by our own cloth machine from the real cut pieces (33,500 points), then packed: a light net on the skeleton, 64 shapes for the big folds, 40 small sheets for the fine ones. In the browser only the graphics chip works. Folds start at a point, fan out and die; the hem waves; every step differs.
2. **Live cloth.** The same machine, coarse (3,000 points), as a browser could run it: 25 ms a picture on one core of this machine; 3 are allowed. Already at 3,000 points the folds are blurred and the collar loses its fold.
3. **Learned folds.** A rule from pose to cloth, learned from one simulated walk and tried on another it never saw: 45 mm off in the middle, where simply freezing the cloth would be 30 mm off.

## Stands
- **Body and movement:** Meta's free human rig (Apache 2.0) set to a broad man of 58, 5 ft 9, little belly. Carnegie Mellon recordings carried over to him: walks in a round (closed loop, the turning is in it), stands, reaches up (only the part where the recorded man stands flat: 1.42 to 2.8 s), sits down on a fish crate and lays his hands on his thighs (`moves.py`, `lap`). Boots stay level and on the stones (`cook.py`, `boots`).
- **Jacket:** cut from flat pieces, sewn, collar pressed into its fold, elbows creased by a wearing-in run, collar seam held softly round the neck, lining that slides, heavy cloth that eats its own swing. Since 21:15: wool gone soft with years (half as stiff as before) and `FOLDS` in `garment.py`: strokes on the flat pieces where years of wear have made the cloth like to bend; the machine still decides what they do in every moment. Without them the back hung like a board.
- **Trousers** (own pattern, worn in by sitting, the same kind of strokes at hip, knee and ankle), **boots, jumper cuffs, waist band and neck, hands**; the head of exp/human-1, state 41faaf54 (41faaf54 being built).
- **Elbow crook:** where upper and lower sleeve slip through each other both go back to the middle (`cook.py`, `crease`).
- **Surfaces by code:** wool, leather-cloth, drill, knit, wear at cuffs, pockets, elbows and knees; soft fuzz at the edge; light of the sky worked out per place on the cloth.
- **The quay**, built and lit by us, in low sun, grey shade and under a street lamp; boots and crate take the sky's light from the stones beside them (`page/place.js`, `tread`).
- **The page** (`page/`), packing for the web (`build/web.py`), one-command build (`build.sh`).

## What a fresh critic said at 21:12 (strips of all movements in all lights), and what was done
1. Jacket like a board, a cushion, a rubber tube: softer cloth, worn-in folds, thinner shoulder patch (all movements simulated again).
2. Hair like speckled carpet: from 1.3 m on the hairs lie softly over each other instead of throwing dice.
3. Chalky face: newer head of exp/human-1 being built.
4. No shadow under the boots in grey shade: true footprint of both boots and the crate.
5. Shoulder patch like grey felt in shade: mirrors less of the low sky.

## Next
Pack all movements (`cook.py`), strips in all lights once more, second look over everything; two rounds with two fresh helpers each (`round.py` in the scratch folder: stills, strips, jackets); REPORT.md; publish the page.

## Commands
- Everything from nothing: `bash build.sh /some/folder/outside/git` (about three hours on four slow cores); the finished page is then in `<folder>/site`.
- One part again, in `build/` with `HUMAN_WORK`, `HUMAN_OUT` and `PYTHONPATH` set as in `build.sh`: `python sim.py jacket walk` (cloth), `python cook.py jacket walk` (packing), `python paint.py tiles jacket trousers` (surfaces), `python lights.py low-sun` (light), `python web.py <folder>/site` (page).
- Pictures without a graphics card: `PAGE=shot.html node tools/shot.mjs jobs.json`.

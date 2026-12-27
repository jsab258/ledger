# STAND: the docker's clothes (exp/human-2)

Started 26 December 2026, 11:51 UTC. Limit: 14 hours of work (not worked: 13:33 to 16:41, a usage limit, 02:13 to 07:17 and 09:59 to 12:11). This entry: 12:12 UTC, 27 December.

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
- **Boots, jumper cuffs and neck, waist band, hands**; the head of exp/human-1, state f9d27385.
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

## Round 3 (02:03 to 07:19 UTC with a pause from 02:13 to 07:17, two fresh helpers, told nothing)
- Jacket: ours 70 and 74, "our-jacket" 48 and 50; from behind ours 64 and 76, "our-jacket" 36 and 38. Holds for the third time.
- Strips: all fifteen rows called computer-made by both. "Nothing in the clothes gives it away": sitting by the lamp (both), sitting in grey shade (one); "nearly convince": turning by the lamp, sitting in grey shade. Named most: folds that stay the same whatever he does, a back that stays flat, a hem like a ruler, an open front corner that sticks out like card; outside the clothes hair like a printed cap and waxy skin.
- Stills: 20 of 20 told right, both. Named most: stray hairs all of one size, creases that look laid on top, leather without grain, no nap.

## After round 3 (fifth pass)
- Wool has nap: tufts three to eight millimetres long, measured against photographs at one metre (`paint.py`, `felt`). Hardly any lint, no etched creases, grain on the yoke. The navy is faded, with rubbed-in dust where loads were carried.
- Folds that come and go count more than those that stay (`keep`, `swing` in `page/man.js`), and none runs on evenly (`v7` in `page/glsl.js`).
- The hem runs unevenly by a few millimetres, its corners curl (`cook.py`, `hemline`); the open corner is weighted (`CORNER=5` in `build.sh`).
- The head's hair has locks from a distance (`build/head.py`).
- The camera stands across the light, not with it (`spin` in `page/shot.html`): with the sun behind the camera no fold shows.

## Round 4 (07:38 to 07:47 UTC, two fresh helpers, told nothing)
- Jacket: ours 65 and 62, "our-jacket" 44 and 43; from behind ours 60 and 67, "our-jacket" 34 and 32. Holds for the fourth time.
- Strips: all fifteen rows called computer-made by both (78 to 97 percent). "Nothing in the clothes gives it away": standing by the lamp, turning by the lamp (both); hardly anything: walking and sitting by the lamp. Named most: a hem that sticks out like a board when he reaches or crouches, dark smudges on the back in grey shade that belong to no fold, trouser folds that look poured; outside the clothes painted-looking hair and a waxy face.
- Stills: 20 of 20 told right, both (76 to 97 percent). Named most: one even layer of grain over sharp and blurred alike, blotches instead of fibres, outlines cut too sharply from a smooth blur.

## After round 4 (sixth pass)
- The cut was too wide at the bottom: 129 cm of hem round 107 cm of hips. Now 122 cm (`HEMW` in `build/garment.py`), and the turned-up hem is heavier and softer (`HEAVY`, `DBL` in `build.sh`). Worn in and simulated anew.
- Grey shade: folds are shaped by where the sky is, not by darkened hollows (`shape` in `page/man.js`). No noise breaks up the trouser folds any more; it had made drops of them.
- A lens spreads every point over more than one dot, and very bright dots no longer win when dots are averaged (`page/stage.js`): no stairs along dark cloth before a bright ground.
- Wool without blotches, lint of every size once (`fluff` in `build/paint.py`), far less grain. Duller yoke.
- The nap has the contrast of real wool in the sun: measured in a photograph at one metre 0.25, 0.18, 0.13 (grains of one, two, four dots), before 0.12, 0.11, 0.09, now 0.18, 0.16, 0.12. Bright tips instead of dark holes.
- The part of the trouser folds that never changes counts half (`keep` in `page/man.js`).
- The newest head of exp/human-1 (state f9d27385); wind and sun in its skin, calmer locks in its hair (`build/head.py`), hands to match.

## Round 5 (08:09 to 08:22 UTC, two fresh helpers, told nothing)
- Jacket: ours 62 and 65, "our-jacket" 55 and 54; from behind ours 66 and 62, "our-jacket" 47 and 45. Ahead again, but one helper gave only seven points more over all four views: the narrower cut had lost its folds ("too smooth, sleeves like stuffed tubes").
- Strips: all fifteen rows called computer-made by both (70 to 95 percent). "Nothing in the clothes gives it away": standing by the lamp (both), walking and turning by the lamp (one each), reaching by the lamp (one, for the jacket). Named most: wool that shines like satin on a grey day, a black round shape under the hem as he sits down, the front corner that sticks out, clothes that bunch too little when he sits or bends.
- Stills: 20 of 20 told right, both (78 to 95 percent). Named most: one nap laid evenly over everything, looking stamped in low sun; hems and cuffs without thickness; trousers without a crease; buttons without thread.

## After round 5 (seventh pass)
- Folds count for more from afar (`fold`, `keep`, `swing` in `page/man.js`): the smooth box has become a worn jacket again.
- Grey shade: a fold in wool is a dark valley, hardly a bright ridge (`qf` in `page/glsl.js`). The satin is gone.
- Under a hem that rides up the seat of the trousers shows, not a black jumper (`page/limbs.js`).
- Every free edge is a roll a few millimetres thick (`roll` in `build/paint.py`); frayed threads where it is worn; nap that changes from place to place (`nk` in `page/glsl.js`); thread in the buttons; creases at the back of the knee, cracks in the yoke.
- The front corner may lean out less (`tamed` in `build/cook.py`). Skin less glossy (`build/head.py`).

## Round 6 (08:28 to 08:41 UTC, two fresh helpers, told nothing)
- Jacket: ours 65 and 68, "our-jacket" 48 and 53; from behind ours 68 and 72, "our-jacket" 40 and 47. Holds, with both.
- Strips: all fifteen rows called computer-made by both (80 to 95 percent). "Nothing in the clothes clearly gives it away": walking, reaching and turning by the lamp; hardly anything: standing by the lamp. Named most: the jacket moves as one shell, its hem stays level and never trails; wool with a satin shine in the sun, stains instead of folds in grey shade; no tension at hip and knee.
- Stills: 20 of 20 told right, both (81 to 90 percent on ours). Named most: wool like embossed pebbles without a loose fibre; a thin pale rim along the outline; folds that lie on the surface without bending the outline.

## After round 6 (eighth pass)
- Wool milled flat (`felt` in `build/paint.py`): fine fibre and curly lint of every size instead of tufts. The tufts of the fifth pass had been measured on a hairy coat, not on donkey-jacket cloth.
- The hem has a swing of its own (`hang` in `page/cloth.js`, `uHang`, `uWave` in `page/glsl.js`): it tilts with the legs, trails when he turns, is never level; the front corner stays closer to the thigh. What the recording holds is also played a third larger about its middle (`lively`, `sway`).
- The fine folds lift the net of sleeves and trouser legs, so that the outline shows them (`uLift`).
- Rounder valleys (`uQ` in `page/cloth.js`), folds from afar half as strong as in round 6.
- Buttons catch the sky. Shorter fibres along the outline.

## Round 7 (08:47 to 08:49 UTC, two fresh helpers, told nothing; broken off after the stills because the cloth was changed at once)
- Stills: 20 of 20 told right, both (78 to 91 percent on ours). Named most: cloth too smooth to show a weave, stepped edges of the sun's shadow, buttons that sit on the cloth without any pull, one even grain over everything, no fraying or dirt in particular places.

## After round 7 (ninth pass)
- The coarse twill of the wool shows at one metre and follows every fold; no two yarns took the dye alike (`felt` in `build/paint.py`).
- A hazy low sun: the edge of its shadow is ten times softer (`uShK` in `page/stage.js`), so the net no longer shows in it.
- Cloth drawn in and pulled sideways at the buttons, loose threads at worn edges, a few old splashes.
- Inside its edges the jacket is faced with its own wool (`li` in `page/glsl.js`); before, a light lining peeped through as a dotted line.

## Round 8 (08:56 to 09:12 UTC, two fresh helpers, told nothing)
- Stills: 20 of 20 told right, both (72 to 90 percent on ours; three of ours came nearest to passing). Named most: the weave runs unchanged over the folds, folds like clay, seams and buttonholes that look drawn.
- Strips: all fifteen rows called computer-made, both (82 to 97 percent). "Nothing in the clothes gives it away" for walking by the lamp (both), turning by the lamp (A), standing by the lamp (the coat, B). Named most: dark patches on the back in grey shade that read as stains; hems and fronts that stand off like card and are black inside; the yoke with the same two shiny dents at every step; no strain in trousers when he bends; waxy head and hands, seen sooner than the cloth.
- Jacket: ours 66, "our-jacket" 49 (behind 66 : 43), A; 66 : 44 (behind 71 : 35), B. Best: heavy wool, distinct from the leather; worst: stiff, the back falls like a board, buttons draw no folds.

## After round 8 (tenth pass)
- The weave crowds into the valleys and opens over the ridges (`mw` in `page/glsl.js`); the valleys of the fine folds are drawn sharper (`uQ` in `page/cloth.js`).
- Holes and thread in the buttons show in the sun too; buttonholes worked, not cut; seams pucker more.
- Trousers in a coarser twill with uneven dye (`twill` in `build/paint.py`).
- From afar the folds are drawn 2.4 instead of 2.9 times as strong; in grey shade the hollows are lighter: no more stains.
- The inside of an open jacket is lighter; the yoke has fewer dents.

## Round 9 (09:10 to 09:30 UTC, two fresh helpers, told nothing)
- Stills: 20 of 20 told right, both (65 to 88 percent on ours, on average 76; in round 7 it was 86). Both say the ten look like one outfit and that this alone made them surer. Named most: a thin pale line round the outline, streaks in the trousers at one angle, a weave equally crisp everywhere, a pocket flat as if drawn on.
- Strips: all fifteen rows called computer-made, both, but less surely than in round 8 (A: 80 percent on average instead of 93; B: 84 instead of 90). "Nothing in the clothes gives it away" for walking by the lamp (both) and turning by the lamp (A). Named most: hem corners and fronts that jut out like card (raised arm, bending, the tail in mid-stride); a back too smooth, whose folds are gone without trace afterwards; when he sits, the jacket clings to the back like rubber.
- Jacket: ours 64, "our-jacket" 52 (behind 62 : 44), A; 63 : 50 (behind 67 : 44), B. Best: heavy wool with leather on top, in the sun long soft folds from the yoke; worst: in grey light the back is flat like a board, the buttoned front a smooth shell.

## After round 9 (eleventh pass)
- Soft upright folds down the back, narrow in the valleys, wandering with the step (last block in `places`, `page/glsl.js`).
- Close by the loose fibre is no brighter than the cloth (`nr`): no pale line round him. From afar it still gives wool its soft edge of light.
- Here the weave shows, there the nap covers it; trousers without streaks; the pocket lies on top with a shadow round it.

## Round 10 (09:21 to 09:43 UTC, two fresh helpers, told nothing)
- Stills: 20 of 20 told right, both, and surer than in round 9 (80 to 92 percent on ours, on average 87). Both name the same: the weave appears in patches and vanishes again, and the twill is too coarse for the cloth. So the patches of the eleventh pass were a mistake.
- Strips, made anew from the final state: all fifteen rows called computer-made, both (A 79 to 93 percent, 87 on average; B 78 to 96, 88 on average). "Nothing in the clothes gives it away": walking in low sun and in grey shade and turning in grey shade (A, the first time by daylight), walking by the lamp (B). Named most: no weight (hem corners like card, a back that swells or ripples, no crushing on the crate); folds like dents or dark slits (turning in low sun, the plainest of all); trouser legs that bow like hoses when he leans, without a break at the knee; the raised sleeve ends in a lump at the collar; one man and one outfit in all rows. Both had seen the jacket before and say that this is closer to one judgement than fifteen.
- Jacket against the bar pictures, made anew from the final state: 70 to 46 and 66 to 52; from behind 65 to 37 and 63 to 43. Ahead by more than ten points, from behind too: yes. Best: heavy wool, leather yoke, seams and pockets well made. Worst: hangs stiffly, a wide box with a flat back and a straight hem in grey light; on hang alone both find the bar jacket as good or better. Both had seen our jacket in the close-ups before and said so.

## After round 10 (last pass)
- The patches are out, the twill is finer (30 ribs to 8 cm instead of 23, `felt` in `build/paint.py`), even over the whole jacket.
- The tail drops back when a leg swings out from under it, and the front corner stays by the belly when he bends (`kb` and `uLean` in `places`, `page/glsl.js`; the lean of the trunk is reckoned in `hang`, `page/cloth.js`).

## Round 11 (09:33 to 09:37 UTC, close-ups of the final state only, two fresh helpers, told nothing)
- Stills: 20 of 20 told right, both (68 to 90 percent on ours, on average 77 and 83). Named most: one even speckle over all the cloth, folds that look embossed instead of pulled by seams and weight, hairline seams, clean outlines against an evenly blurred background, nothing accidental on the cloth. Both say that all ten show one outfit and that this made them surer.

## The page (updated 27 December, last time after round 11)
- Rounds 10 (strips, jackets) and 11 (close-ups) were made from the state the page holds, but for two things added afterwards and not judged by anyone else. In low sun the folds are drawn three tenths weaker from afar (`folds`, `hollow` in `LOOK`, `page/man.js`), so the dark slits when he turns are soft again. And under a raised arm the hem falls back towards the hip as far as there is room (`uUp` in `page/glsl.js` and `page/cloth.js`), so the corner juts out about two centimetres less. More needs the cloth cooked anew.
- `pictures/05-whole-man.jpg` and `06-close-by.jpg` show the state of rounds 10 and 11, before those two repairs. Packing from scratch (`web.py`) gave byte for byte the live page (checked 09:54, before the last change to `man.js`); it starts by itself in the strict viewer, without an error (09:58, the final state).
- Numbers travel as text (`text` in `build/web.py`, `unbox` in `page/lib.js`): the artifact server hands `.bin` files to the owner only, and its strict viewer refused them.

## Where it ends
Stopped at the time limit of 14 hours of work. The first aim (jacket at least ten points ahead, from behind too) holds in every round that asked for it, but for one helper in round 5 (seven ahead over all four views, nineteen from behind). The second (nothing gives him away) was never met: every row was recognised; single helpers found nothing in the clothes in single rows, mostly by the lamp. The third (stills no better than six in ten) was never reached. What would come next, in this order:
1. Cloth that remembers: folds that stay a while after a bend, a hem that bunches where it meets a seat, trousers that pull tight over seat and knee. It needs the recordings cooked with friction inside the cloth and a stiffer weft, about two hours for the machine.
2. Accidents on the cloth, each only once: a frayed thread, a stain with an edge, lint in one place, stitches that wander; now all wear is spread evenly.
3. More than one outfit in the close-up test: the sameness of the ten gives them away before the cloth does.
4. A less waxy head and hands (the head comes from exp/human-1).

Known snag: getting up from the crate (after 5.8 seconds of that recording) is not shown, because there the loose jacket catches in the crook of the left arm.

## Commands
- Everything from nothing: `bash build.sh /some/folder/outside/git` (about three hours on four slow cores); the finished page is then in `<folder>/site`.
- One part again, in `build/` with `HUMAN_WORK`, `HUMAN_OUT` and `PYTHONPATH` set as in `build.sh`: `python sim.py jacket walk` (cloth), `python cook.py jacket walk` (packing), `python paint.py tiles jacket trousers` (surfaces), `python lights.py low-sun` (light), `python web.py <folder>/site` (page).
- Pictures without a graphics card: `PAGE=shot.html node tools/shot.mjs jobs.json`.

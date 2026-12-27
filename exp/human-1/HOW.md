# How to build the next person

Written on 27 December 2026 for a fresh session that will build Rita and knows nothing of the two days before. "He" is the docker of 58 in this folder. Line numbers belong to commit `e629143e` of the branch `exp/human-1`; no code has changed since. **Seen** means I looked at a picture or a number of it. **Not tried** means I only read it out of the code.

## Before you start

**What stands here.** `./build.sh` grows a man out of two free parts, a head by Google (GNM) and a body by MakeHuman. Everything else is grown by rule: skin, wrinkles, eyes, teeth, 94,000 single hairs, a knitted jumper, a British quayside in three lights. No photograph of a person is in it and nothing came out of a picture generator. The folder `page/` draws him live in a browser. `CREDITS.md` says what may be used, `STAND.md` has the commands and all points, `pictures/` shows the way from the first hour to the last.

**In which order the scripts work**
1. `man.py` draws a head by chance, `shape.py` gives it real measures.
2. `moves.py` with `lids.py` works out the 27 movements.
3. `torso.py`, `shell.py`, `jumper.py`: the body, the shape of the jumper, the knit.
4. `assemble.py` calls `form.py` (age as shape), `ear.py`, `skin.py`, `eyes.py` and `teeth.py`, joins everything and works out how much sky reaches each spot.
5. `hair.py`: every hair. Then `quay.py` and `lights.py`: the place and its three lights.
6. In `page/`: `man.js` and `glsl.js` draw skin and mouth, `eye.js`, `hair.js` and `jumper.js` the rest, `life.js` decides what he does, `app.js` is the page.

**Three words.** "The skin map" is the skin laid flat, 2048 by 2048 points; a place on it is two numbers from 0 to 1, the first is .5 in the middle of the face and larger on his left. (Remarks inside the code call it "the sheet".) "The sheet" in this text is always the list that describes a person, part 4. "Millimetres on the head" run to his left, up, and forward: his eyes sit at 33, 307, 98, his lips part at 233 up, the corners of his mouth are 26 from the middle.

**Who Rita is.** The game has one entry for her (`production/lane/blueprint/data/people/rita_welburn.json`): Rita Welburn, 56, keeps the pawnshop on the corner of Chapel Lane, 1.64 m, dark perm, blouse, glasses, earrings; "Hard, even, unhurried. Prices everything, people included." There is no casting sheet with a face for her, as there is for Ada, June or Sheila Dunn. If the owner's brief says otherwise, the brief counts. If it is this Rita, then perm, glasses, earrings and blouse are four things this code has never made, and age is again half of the face.

## 1. The order I would follow now, and what each part really took

**What he took: 14.1 hours of work**

| part | first version | before the first judges | while judges sat | together |
|---|---|---|---|---|
| head, skin, ears, eyes and the light on them | 51 min | 55 min | 90 min | **3.3 h** |
| hair and moustache | 22 min | 33 min | 60 min | **1.9 h** |
| mouth, lids, movements, speech | 5 min | 26 min | 60 min | **1.5 h** |
| body and jumper | 28 min | 18 min | 30 min | **1.3 h** |
| the page | 6 min | 1 min | 43 min | **0.8 h** |
| looking at test pictures, small things | 11 min | 9 min | 20 min | **0.7 h** |
| place and light | 16 min | 0 | 5 min | **0.4 h** |
| films and pictures for the judges, packing, waiting | 0 | 31 min | 218 min | **4.2 h** |
| notes and saving | | | | **0.1 h** |

Measured from my log: every command counts until the next one starts, and is shared evenly where it touched several parts. Right to about a fifth. If every command that also made a film counts as film only, films took 7.6 hours.

The first draft stood after 2 h 20, the first judges came after 5 h 15. The other 8 h 50 were fifteen more rounds. They moved one thing. Averages of the first five rounds against the last five: the side view went from 60 to 67 points; low sun, front and near ended where they had begun (70, 68, 66).

**The order**

1. **Write her sheet and lay photographs beside it.** Part 4 says what the sheet holds. Free photographs of women of her age, for your eyes only, never in the page or the branch: front, side, eye from near, mouth open, neck, hairline. *With him I did not do this first.* Below the nose his face was 1.4 times too long until 12:51, three hours in; then everything on top had to be fitted again, about 40 minutes.
2. **Move his numbers out of the code into a sheet of his own**, build, and compare: the build gives the same files to the last byte (29 of 29 in an empty folder, the downloads already there), so nothing can go wrong unseen. Only then write her sheet. *Never done, so I have no hours for it.* Without it every woman turns into him (part 5).
3. **Bones**, as a plain grey head from the front and the side, before any skin. *Ten minutes.*
4. **Her hair, tried on the grey head.** It is her greatest risk, so it comes early. *His hair took 1.9 hours, and all of it is short.* Nobody has made long or curled hair here. I would set a limit of two hours and try ways that differ in kind.
5. **Eyes and shut lids.** *Ten minutes for the opening, half an hour for the shut lid.* Look at one blink now, not at the end.
6. **Age as shape**: bags, folds, jowls, neck. *Five minutes for the first version, and the largest gain of the first day.* Before any drawn wrinkle.
7. **Skin**, looked at in all three lights at once. Steps 3, 5, 6 and 7 are the *3.3 hours* of the table. The place and the lights are finished; use them as they are.
8. **Body and clothes.** *1.3 hours.* A cloth simulation ran for 35 minutes beside the other work and was thrown away.
9. **Teeth, tongue, the light in the mouth, the mouth shapes.** *1.5 hours* with all other movements. No sentence: speech has its own session.
10. **Your own films first**: a turn, a blink, a glance, four frames each. A full set took 12 to 25 minutes on this machine, so do not start with one.
11. **The page.** *0.8 hours*, mostly testing and updating. It exists now: texts, heights and sizes change, nothing else.
12. **One critic, one pass over everything, one round with two judges, repairs, one last round. Then stop.**

For Rita I reckon with about 8 hours: the 5 he took to his first judges, two for the perm, one for moving his numbers into a sheet. That is a guess, not a measurement.

**What saves time**
- Build only what changed. Movements 5 s, body and jumper 16 s, skin with mesh and light 100 s, hair 40 s, lights 12 s. The quayside takes about 20 minutes, once. A change to the bones touches everything; to skin or age: `assemble.py`, then `hair.py`; to hair: `hair.py` alone; `page/` needs no build.
- A picture of 440 by 560 costs 2 to 5 seconds a layer. Six layers are enough to see something, judges need twelve or more, or the grain counts as a fault of the hair.
- Not more than eight large pictures in one run: the browser closes itself.
- To try somebody without touching him: copy `build/`, `page/` and `tools/` into an empty folder; give it its own `HUMAN_WORK` (with the downloads, `src/`, in it) and `HUMAN_OUT` (with the six light files and `three.module.min.js` of a finished build); run `moves.py`, `torso.py`, `shell.py`, `jumper.py`, `assemble.py`, `hair.py`. Under three minutes.
- `tools/shot.mjs` takes the page scripts from its own folder first. Without the copy of `tools/` you photograph the old state.

## 2. What I tried that failed, and why

**The three ways at the start**
- *A free scan of a real head pulled over the model:* young, painted, coarse at nose and eyes, beard and brows baked into the colour, and somebody's likeness.
- *Light worked out beforehand and painted on:* truer shadows, but dead as soon as he turns. It stayed as the measure for the live light.
- *Skin grown by rule, lit live* won.

**Head and skin**
- *Heads as the model draws them:* 167 mm wide, lower third far too long, eyes like slits. Cure: `shape.py`.
- *Age as lines on a smooth head:* the first critic called it "scratched on, not built". Cure: bags, folds, jowls and cords as shape, `form.py`.
- *Light spread in the skin by a wrong unit:* it averaged the whole face, pink and flat. Cure: true millimetres, `page/man.js:76`.
- *Hiding the skin under the wool by height alone:* the nose went too. Cure: distance from the neck, `assemble.py:63`.
- *Lips from the same pigment and blood as the skin:* orange. Cure: a rose tint, `skin.py:316`.
- *Stubble light and thick:* frost. Cure: darker, shorter, thinner, and dots in the skin itself.
- *Veins at the temple as ridges:* read as seams. Now almost nothing, `form.py:36-37`.

**Eyes and lids**
- *The model's own blink:* the lids meet unevenly and the skin turns into a shelf up to 9 mm off the ball.
- *Forcing the lids even through the model:* it dragged the brows into a scowl.
- *Correcting only the edges of the lids:* the shelf stayed. Cure for all three: the lid laid over the ball along one line, `lids.py`.
- *The shut lid smoothed:* airbrushed. *Its folds painted at full strength:* crumpled, because the skin map has only about eleven points there. Cure: folds drawn live, `page/glsl.js:76-78`.
- *Lashes left alone:* they stood up on the shut lid, later sank into it. Cure: they turn and shift with it, `page/hair.js:10`.
- *Brow and forehead moving with the blink:* the brow jumped, the creases vanished. Cure: the blink leaves both alone, `moves.py:29` and `65-67`.

**Mouth**
- *No light inside:* a black hole. *Even light:* a flat plug. Cure: light that falls off with depth, `page/glsl.js:101-109`.
- *Teeth as one row:* a saw, a denture, a bar. Cure: tooth by tooth, `teeth.py`. The first try shot out like spears, millimetres taken for metres.
- *A back tooth 4 mm too high:* a grey lump. Cure: the back of the lower row lies deep.
- *The tongue placed in space:* a plug as soon as the jaw drops. Then 15 mm too high: it filled the mouth. Cure: it lies in the jaw, `moves.py:52` and `57-59`. A strong wet gleam on it looked like wood grain.
- *An opening like a rounded box:* square corners. Cure: pointed ones, `moves.py:48`.
- *A one-sided smile while he speaks:* a crooked mouth. Cure: both corners pull alike.
- *Small mouth shapes:* he mumbled; the middle opening was 3.7 mm, and I aimed for about 6.
- *Upper teeth lit like the lower ones:* two white pegs. Cure: they lie in the shadow of the lip.
- *The cheek pocket:* black, because its light was worked out with the mouth shut. Cure: a light of its own, `page/glsl.js:87`.

**Hair**
- *Soft edges through the samples of a pixel:* a pale veil. I lightened the hair against it and it came out too white. Cure: every hair throws its own dice, `page/hair.js:30`.
- *The same dice for sparse hairs:* they glittered. Cure: laid on softly, `page/hair.js:53` and `68`.
- *Growing wherever the zone said so:* 10,000 hairs inside the mouth, later still 3,000. Cure: two filters, `skin.py:287` and `hair.py:78-79`.
- *Hairs tied to both lips:* threads across the open mouth. Cure: each belongs to its own lip, `hair.py:168`.
- *A fringe over the teeth, with brown tobacco tips:* read as broken teeth. Cure: cut straight above the lip, no stain.
- *One lock across the others*, `hair.py:108`, and *a moustache over only one corner of the mouth*, which made the mouth look crooked. Cure: both halves alike.
- *Side hair as one mass:* a fur cap, felt. Locks and a thinner edge made it better, never good.
- *Black dots:* values below zero, not broken numbers. Cure: cut them off before averaging.

**Jumper and neck**
- *Cloth simulation, twice:* thin folds like silk, a neckline far too wide because the free body's shell has no neck, up to 11 seconds a step. Cure: a smooth layer over the body, folds laid by hand, `shell.py:11-17`, `jumper.py:45-47`.
- *A neckline cut by one plane:* it sliced the shoulders. Cure: a height for every direction, `shell.py:9`.
- *The armhole seam along the squares of the mesh:* zigzag. Cure: cut pixel by pixel.
- *The chest showing through the wool:* three tries on the wool failed. Cure: iron the body itself, `shell.py:24-26`.
- *Sleeves laid flat:* wavy stitches. Cure: a tube, `jumper.py:16-24`.
- *Fine stitches:* felt in hard light. *Coarse ones:* too regular. Neither is right yet.
- *A fold too high on the chest:* the far side peeked out as a dark notch.
- *The neck muscle:* first only a bulge on the outline, then a narrow ridge with steps ("chipped"), then a broad one ("a soft roll"). Cure: flat below the ear, a cord only towards the throat, `moves.py:69-82`.
- *A trunk that follows the head:* first not seen under the round collar, then the lean worked against the turn.

**Tools and ways of working**
- *Ready sky pictures from the web:* not Britain. Cure: our own quayside.
- *Skin maps of 4096 points:* they break the limit of 30 MB.
- *Searching the text of this repository with git:* it starts to download all 2.5 GB. Never do it.
- *Trusting the list of tools:* one version named in `build.sh` did not exist. Only a build from nothing showed it.
- *A comment inside a shader line* swallows the rest of the line.
- *Fifteen more rounds of judges* in place of new ways: see part 1.

## 3. What the judges named again and again, and what cured it

Sixteen rounds, two fresh judges each, four still pictures of him a round: 128 looks at him.

| named in the stills | how often | rounds 1-5, 6-11, 12-16 | what helped | where it stands |
|---|---|---|---|---|
| skin smooth, waxy, smeared at cheek, chin, jaw, crown | 94 | 75, 83, 60 % | uneven forms 11 and 26 mm wide, down, finer pores, softer shine | better, not cured |
| eyes pale, too clean, glassy, staring | 86 | 68, 67, 68 % | darker iris, duller white, lashes, a cloud's gleam | not cured |
| moustache too white, even, combed, stuck on | 70 | 45, 48, 72 % | greyer mix, stray hairs | worse, I think because I made both sides alike and cut it straight for the films |
| side hair like felt, hard edge | 58 | 38, 58, 38 % | locks, thinning edge, tapered nape | not cured |
| jumper without folds, knit too regular, collar | 56 | 48, 44, 40 % | folds laid by hand, sleeves as tubes | a little better |
| ear smooth, waxy | 34 | 25, 35, 18 % | ridges and hollows by hand, `ear.py` | better |
| no lashes, no wet edge of the lid | 26 | 22, 17, 22 % | darker lashes, light handed from lid to ball | not cured |
| lips and mouth | 25 | | rose tint, real border, furrows | cured in stills |
| stubble like frost or dust | 22 | 25, 17, 10 % | darker, shorter, thinner, dots in the skin | nearly cured |
| neck without cords or folds | 21 | | rings and cords as shape | better |
| wrinkles cut in, glinting | 20 | | less shine on steep edges | better |
| shine on the forehead | 14 | 8, 19, 5 % | a softer second gloss | cured |

| film | "nothing wrong", of 32 | named | what cured it |
|---|---|---|---|
| looking about | 19 | stiff brow, nothing stirs | brow follows the gaze, cheeks and corners of the mouth stir a little, creases deepen. Clean with both in six rounds |
| turning the head | 8 | trunk dead still, no cord, ragged outline of the neck | trunk turns, leans and shifts late and by a part; one smooth cord. Clean with both in round 16 |
| blinking | 7 | crumpled lids, ragged slit, jumping brow, bags that stay still | lid over the ball, live folds, brow left alone, bags that move, dark where the lids meet. Clean with both once |
| speaking | 0 | black hole, saw teeth, square corners, stiff lip, crooked mouth, flat tongue | each was cured in turn and the next one came up |

His points stayed ahead of both MetaHumans with all 32 judges. So the skin, hair and light of this way are good enough to build on. What it never reached is eyes, hair edges and the moving mouth.

## 4. What belongs only to him, and what a sheet must hold instead

### By file and line

Files without a folder are in `build/`. The last column names the entry in the sheet below.

**Head and age**

| where | what is only his | sheet |
|---|---|---|
| `man.py:18-21` | seed 58, 4,000 draws, the switches "man" (1) and "White" (4), draws 91 and 2007, shares .55 and .55 | head |
| `shape.py:5` | whole width of the head at seven heights | head |
| `shape.py:7` | the front of the face, old height to new height; fits his chance head only | head |
| `shape.py:18`, `20-22`, `25` | depth −2 %, forehead −1.5, back of the head +8.5 and +9, crown −1 mm; nose 4 % narrower, 2 mm back | head |
| `shape.py:36` | outer rim of the eye socket: its place and 5.8 mm back | eyes |
| `shape.py:38`, `43`, `49` | upper lid 2.0 mm up, lower .6 down, corners shifted, left 1.08, right .98 | eyes |
| `form.py:11-24` | 32 soft patches: temples, brow bone, hooded lid, bags, cheek bone, jowls, chin, jaw, lips, bed of the moustache, nose, double chin, Adam's apple; places in mm on his face | age |
| `form.py:26-37` | 11 folds: nose to mouth, mouth to chin, tear trough, under the jaw, cords of the neck, temple veins | age |
| `form.py:41`, `44`, `51`, `56` | seed 7, throat below 205 mm, how unlike left and right are (.13, .12) | age, seed |
| `ear.py:9-21` | eight ridges and hollows with the crease and fold of an old lobe (16, 17), spots, the hole | ears |
| `ear.py:26`, `27`, `34` | origin 8 mm, how the right ear differs, strength 1.62, hole 7 mm deep | ears |

**Eyes and teeth**

| where | what is only his | sheet |
|---|---|---|
| `eyes.py:10`, `14-22` | seed 4, frilled ring, three colours (pale, deep, rust), rust ring .85, small pits, dark rim .60 | eyes |
| `eyes.py:33`, `38-39` | 150 veins, colour of the white, yellow spots, red corners | eyes |
| `lids.py:5`, `22-24` | shut line 1.5 mm below the corners, 10 mm of lid seen, bend and reach for his ball of the eye | eyes |
| `assemble.py:30`, `65`, `82` | pink inner corner, iris 5.9 mm, clear dome 7.9 mm, pupil .34 | eyes |
| `teeth.py:14`, `19`, `21-23`, `27` | seed 58, lengths, turned and tilted teeth, worn edges, tones .62 and .84, dark grooves | mouth |
| `teeth.py:29-30` | upper row 3.2 mm up because his lip has sunk, back of the lower row 8 mm deep | mouth |
| `assemble.py:39-40`, `72` | the dark wall behind the teeth, made for his jaw; the light in the mouth, worked out with his mouth open at "EH" | mouth |

**Skin** (`skin.py`)

| where | what is only his | sheet |
|---|---|---|
| `126` | sides of the neck kept coarse, by angle and height | general, but check the heights |
| `168-191` | 21 drawn creases at fixed places of the skin map: lids, crow's feet, forehead, frown, nose root, cheek, ear, neck rings | age |
| `199` | unevenness .42, .24 and .13 mm | skin |
| `203-204` | nostrils and the ledge of the lids | head |
| `219`, `223-225` | bald zone, neck zone, strength of the wrinkles by zone, "no second mouth" at 220 mm | age |
| `231-233`, `242` | wrinkles 15, 7.5 and 3.6 mm long and how deep; fine furrows | age |
| `246-251` | pores by zone, their size and depth, grain | skin |
| `254-255`, `259`, `290-292` | furrows of the lips, pale roll below them, their edge | mouth |
| `263-264`, `319` | folds and colour of the shut lid | eyes |
| `270` | what pigment and blood swallow in red, green and blue: **holds for pale skin only** | skin |
| `271-288` | where hair grows: wreath, nape, sideburns, beard, moustache, all in mm on his head. 287 (nothing inside the mouth) is general | hair |
| `297-301` | blood: base .36, cheeks, nose, ears, chin; burst veins | skin |
| `303-308` | pigment: base .41, tan, freckled forehead, age spots at fixed places, one mole | skin |
| `310-316` | dirt and blood in creases, colour of the lips and lid edges, colour of the flesh itself, rose tint | skin, mouth |
| `318`, `320-323` | shadow of beard and shaved head, dots of stubble | hair |
| `325-327` | where the skin is oily, how rough, how much shine | skin |

**Movements** (`moves.py`)

| where | what is only his | sheet |
|---|---|---|
| `29-30`, `41` | how many mm from the lid brow and cheek begin to keep still; the joint of the jaw, 6 mm below and 8 mm before the ear | general, but check |
| `35-39` | wide eyes 1.7 mm, squint, brow 5.0, smile 2.6, frown 2.6. **Line 38 looks for the mouth's corner beyond 24 mm and stops with an error on a narrower mouth** | mouth, life |
| `55` | the twelve mouth shapes: jaw in degrees, width, forward, lips in mm | mouth |
| `57-58` | heights of the tongue and how far it lies down for each sound | mouth |
| `62-63` | where the cheek hollows and fills, and how much for each sound | mouth |
| `66` | the forehead begins at 315 mm | age |
| `69-82` | cords of the neck: path, width, height 6.2 mm times 1.5 | age |

**Body and jumper**

| where | what is only his | sheet |
|---|---|---|
| `../build.sh:16-18` | which body files are fetched: an old, heavy, white man | body |
| `torso.py:12`, `33`, `42` | four body files with their shares, how the arms hang, collarbones sunk by 17° | body |
| `torso.py:38`, `46` | the zone in which neck and body are fitted, by height | body |
| `shell.py:9`, `35` | height of the neckline by direction; how loose the wool lies | clothes |
| `shell.py:11-17`, `58`; `jumper.py:45-52` | 25 and 10 folds, at places in mm on his chest and arms | clothes |
| `shell.py:24-26`, `53-54`, `59` | chest ironed flat, 30 mm of belly, hollow of the chest filled | body |
| `shell.py:27`, `jumper.py:92` | where sleeves and hem are cut off | clothes |
| `jumper.py:8`, `19-22`, `26-42` | stitch 5.0 by 3.6 mm, sleeve as a tube of 45 mm radius, the knit | clothes |
| `jumper.py:60-61`, `82-90` | seams of shoulder and side; ribbed collar 22 mm high, 7 mm off the neck | clothes |
| `jumper.py:98-101` | 15,000 loose fibres and their colour | clothes |
| `assemble.py:63`, `70` | what the wool hides; the throat kept from going dark | clothes, age |

**Hair** (`hair.py`)

| where | what is only his | sheet |
|---|---|---|
| `20`, `50-52` | seed 58; how white and how yellow hair can be | hair |
| `78-79` | the zone that is checked for hairs inside the mouth | mouth |
| `81-98` | wreath (150 a cm², 21 mm, clippers at the nape, combed back over the ears), its faded edge, the few hairs on top | hair |
| `99-111` | the moustache with the line the scissors follow (106) | hair |
| `112-127` | brows (line and widths in 114, wild ones 119), lashes (215 above, 95 below, 8.4 and 4.6 mm) | hair |
| `128-137` | hairs in the ears, stubble, the down on the skin (13 a cm², 1.7 mm) | hair |
| `142` | the box in which hair shades hair ends at 170 mm up and 105 to each side | must grow with the hair |
| `168`, `171-172` | **the line between the lips is taken from the moustache: without one the script stops with an error** | mouth |

**The page** (`page/`)

| where | what is only his | sheet |
|---|---|---|
| `glsl.js:37`, `64`, `86`, `man.js:14`, `76` | how far each colour travels in the skin, light on the shut lid, light from skin to skin: tuned for pale skin | skin |
| `glsl.js:65`, `76-78`, `81` | where the forehead folds, lid folds, places of the eyes in mm | eyes, age |
| `glsl.js:87`, `101-109` | cheek pocket, front of the teeth at 126 mm, half width of the mouth, colours of teeth, gums, tongue | mouth |
| `glsl.js:90-91`, `124` | shine; the zone that counts as head when pictures are smoothed over time | skin; must grow with the hair |
| `eye.js:12-23` | tone of the white, brightness of the iris, the cloud's gleam | eyes |
| `hair.js:10`, `61` | shift of the lashes, names of the lash groups | eyes |
| `hair.js:33`, `43-51`, `63` | how hair shines and lets light through: set on grey hair | look again with dark hair |
| `hair.js:11` | **every strand of 13 or more points near the mouth swings like a moustache** | hair |
| `hair.js:10`, `11`, `61` | **a strand can have at most 16 points** | must be widened |
| `man.js:65`, `66`, `73` | how the eyes converge, lashes, what the lamp aims at (270 mm up, .24 m wide) | eyes; check with long hair |
| `jumper.js:7`, `30` | breath; colour of the wool | life, clothes |
| `life.js:2-11` | the sentence: sounds, loudness, gestures | speech session |
| `life.js:14-49`, `glsl.js:45` | seed, springs, blink rhythm, glances, right brow weaker (.72), how far the trunk follows (.45) and round which point, neck cords from 3° on | life |
| `lights.js:3-5` | brightness of the picture in each light, set on pale skin | skin |
| `app.js:7`, `17`, `20`, `32`, `58` | size in MB, seed, heights of camera and eyes | page |
| `index.html:2`, `3`, `31`, `32`, `35`; `app.js:12-13`, `65`; `test.html:8`, `11` | title and texts ("him"), where the test camera looks | page |
| `../build.sh:33` | the sound file | speech session |

**General, use as it is:** `gnm.py`, `mesh.py`, `fold.py`, `bake.py`, `env.py`, `pack.py`, `body.py`, `quay.py`, `lights.py`, `page/lib.js`, both tools, and everything in the files above that is not listed.

### The sheet

One file for each person. His values in brackets.

- **name, age, seed** (58), **page**: title, description, "he" or "she" in the texts, heights of camera and eyes.
- **head**: woman or man, origin (the model's switches: 0 woman, 1 man, 2 Middle Eastern, 3 Asian, 4 White, 5 Black), two draws and their shares; width at seven heights (158, 157, 151, 146, 142, 131, 124 mm); how far below the eye the nose ends, the lips part and the chin ends (about 52, 74, 117 mm); forehead, back of the head, crown; nose: width, hump, tip, wings. *The script must find the old heights on the chance head itself; today they are typed in.*
- **age**: one strength from 0 to 1 for each group: bags, folds, jowls, temples, lids, neck, lines by zone, spots, veins. *Places not in millimetres but measured from named points of the face: corner of the eye, wing of the nose, corner of the mouth, corner of the jaw, ear, pit of the throat.* This is the largest piece of work, and the reason why another face comes out wrong today.
- **skin**: pigment (.41), blood for base, cheeks, nose, ears, chin (.36 and up to .30 more), yellow, freckles, unevenness, pores, oil, roughness, brightness of the picture in each light. A formula for pigment that also holds for dark skin.
- **eyes**: opening as a finished measure (8.4 and 8.8 mm), length, distance, depth in the socket, fold and hood of the lid, three iris colours, dark rim, white, veins.
- **ears**: strength, lobe, crease, pierced or not.
- **mouth**: line and corners taken from the lips, never from a moustache; fullness, colour, furrows; teeth: wear, tone, gaps, how much shows above and below; mouth shapes as parts of the mouth's own width.
- **hair**: a list of groups, any of which may be missing. For each: where (from named points), hairs a cm², length, thickness, colours and their shares, curl (radius and turns), size of the locks, direction, softness of the edge, how many points, and what it hangs on: skin, lip, or head above and trunk below. Brows, lashes, down, beard or none belong here.
- **body**: MakeHuman files and shares, height, shoulders, chest, neck.
- **clothes**: neckline, collar, knit or woven, pattern, colours, folds, looseness.
- **worn**: glasses, earrings, hat.
- **life**: blinks, squint, habits of brow and mouth, how unlike both sides are, how far the trunk follows.
- **line**: the sound, its sounds with times, loudness, gestures. For the speech session.

## 5. What breaks first

On 27 December I built three quick trials with this code, about three minutes each: `pictures/12-three-trials.jpg`. No judge saw them, and they are no start for Rita: they only switch his tables off. Top row: only the switch "man" changed to "woman"; a fair woman of about 25 with a female body, his age and moustache off and plain long hair; her again with the head turned; her open mouth. Bottom row: a dark-skinned woman without hair in three lights; the fair woman's lips.

**What worked at once (seen):** the blink on a new face, the eyeball, the light, the place, the jumper on one of the two female bodies, the page.

**A woman**
1. *Seen:* change only the switch, and he comes back, bald, with moustache and bags, a little narrower. The tables make the person, not the model.
2. *Seen:* the script for movements stopped at `moves.py:38`, because her mouth is narrower than 24 mm to each side. Without a moustache `hair.py:168` would stop as well (read, not tried).
3. *Seen:* neck and body do not fit. The gap was 22 mm with one female body and 4 mm with the other (his: 3.8). The collar hung round her neck like a horseshoe, with a saw-toothed edge of bare skin on both sides and a slit below it. Read "gap to his own shoulders" in the output of `torso.py`: above 5 mm, stop.
4. *Seen:* the bare mouth. Two upper teeth with nothing beside them, stumps below: she looks toothless. Lips furrowed like cut paper, with a scalloped lower edge, and hardly a groove between nose and lip. His moustache hid all this for two days.
5. *Seen:* eyes that stare. `shape.py:38` adds its opening to whatever the head already has: hers came out 10.9 mm open.
6. Her chance head needs the same correction as his: over 1,500 draws the model's white women are 154 mm wide with 119 mm from eye to chin, its men 158 and 124. *I have no measured numbers for real women.* The helper I sent could not open the tables; a search names the American NIOSH survey of 2003 (3,997 people) as [free data](https://www.cdc.gov/niosh/data/datasets/rd-10130-2020-0/default.html). Not opened, not checked. Draws that begin closer, with seed 58: 957 and 867 (White), 867 and 1352 (Black).
7. *Not tried:* the chest is ironed flat and belly and sunk shoulders are added, so a woman's body disappears. The female body files are in the same free source.

**Long hair, or a perm**
1. *Seen:* it hangs like two boards, stands well off the cheeks, passes through collar and shoulders, and turns with the head as one piece. The cause: every hair hangs on two points of the skin, has no weight and does not know the clothes (`hair.py:27` asks only the skin).
2. *Seen:* the hairline is a hard edge, the forehead too high, the parting a bald wedge, the ends fray into dots.
3. *Not tried:* a strand has at most 16 points, about two turns of a tight curl. Way out: store a smooth guide strand and work out the curl in the page from radius, turns and a chance number.
4. *Not tried:* 90,000 strands of 16 points are about 10 MB in place of 5.5, and the page goes over 30 MB. Way out: fewer guide strands, each drawn as several hairs.
5. *Not tried:* long hair past the mouth will swing like his moustache (`page/hair.js:11`), and gets no shade below 170 mm (`hair.py:142`).

**Young skin** (an adult's: the house allows no children; not Rita's trouble if she is 56)
1. *Seen:* where the wrinkles go, wax remains, first on forehead, jaw and chin. The judges named smooth places in three of four pictures even with him.
2. *Seen:* the pores that suit a docker's nose stand on a young cheek as dark dots.
3. *Not tried:* finer pores, more down, patches of warmer and cooler colour, a softer shine.

**Dark skin**
1. *Seen:* it comes out orange like fired clay. The three numbers of `skin.py:270` hold for little pigment; with much of it red survives alone. It needs another formula, checked against photographs, before anything else.
2. *Seen:* everything with a colour of its own stays pale: lips lighter than the face, a glaring pink edge round the eyes, whites too white, down like dust, a violet-grey tongue.
3. *Seen:* under the street lamp hard bright patches on forehead and cheeks. On dark skin the shine makes the face, so set shine and brightness anew for each light.
4. *Not tried:* tightly curled hair. The way hair curls here cannot make it.

**For Rita, in this order:** her sheet; his numbers out of the code; bones; the perm on the grey head; the fit of neck and collar; the bare mouth with her own teeth. Then glasses and earrings, for which nothing exists: no glass, no metal, no shadow of a thin frame.

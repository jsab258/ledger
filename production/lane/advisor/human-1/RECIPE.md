# Recipe: a photoreal person for the browser, grown by code

Written down after one man had been built this way in 14 hours without a graphics card. You do not have him or his code. This is what carried, with the numbers that mattered. Numbers are for a man of 58 with pale skin; millimetres unless said otherwise.

## The idea

A free statistical head gives the bones and the movements. Everything one sees (age, skin, pores, ears, eyes, teeth, hair, wool) is grown by rule in Python and written as meshes, sheets (textures) and hair strands. The page lights him live in three.js, spreads the light through the skin in true millimetres and adds up many slightly shifted pictures. No scan, no photograph, no picture model goes into him.

Tried and thrown out: a scan of a real head pulled over the model (coarse, painted, somebody's likeness); light worked out beforehand and painted on (dead as soon as he turns); a cloth simulation for the jumper (thin silk folds, a neckline too wide).

## The parts you have

**head.npz**, from google/GNM, GNM Head 3.0, Apache 2.0, large tables cut to half precision (error under 0.004 mm). Metres, y up, he looks along +z, 17,821 points.
- Head = `template_vertex_positions` + identity (253) · `vertex_identity_basis` + expression (383) · `expression_basis`. Convert to float32 or 64 first.
- `identity_decoder/` and `expression_decoder/`: small networks, layer by layer `x @ kernel + bias`, then `relu` where `activations` says so. Input for identity: 64 random normal numbers, then 6 switches (0 woman, 1 man, 2 Middle Eastern, 3 Asian, 4 White, 5 Black). For expression: 64 random numbers, then 20 classes.
- `vertex_groups` (rows named in `vertex_group_names`): skin, lids, lips, regions of the face, ears, teeth, gums, tongue, mouth_sock, iris, sclera and more. `quads`, `quad_uvs` or `single_atlas_quad_uvs` give the faces and the sheet.
- Joints: neck, head, left eye, right eye, with `skinning_weights`.

**body.npz**, from MakeHuman, CC0. Decimetres. `vertices` + shares of the `target/...` shifts give an old, heavy man, arms out; `body_quads`; skeleton and weights as JSON text in bytes. Only its shape is needed, under the wool.

**bar.jpg**: the same kind of man made with a leading commercial tool. The bar to beat. Not a face to copy.

## The order, with hours the first time

1. **Photographs beside you first.** Free photographs of real men of his age, for your eyes only: front, side, eye from near, mouth, ear, neck, hairline, moustache. Skipping this cost the first man most: below the nose his face was 1.4 times too long for three hours, and everything on top had to be fitted again.
2. **Bones, as a plain grey head, front and side** (10 min). Draw a few thousand heads by chance, mix two at about .55 each. The model's heads are too broad and too long below the eye. Correct them by a least-squares solve in the 253 identity numbers, moving them as little as possible (ridge about 3), until measures of a real man hold: width 158 at 20 above the eye, 157 at the eye, 151 at 20 below, 146 at 40, 142 at 55, 131 at 75, 124 at 88; eye to underside of nose about 52, to the parting of the lips 74, to the chin 117. Back of the head 8 to 9 further out. Eye opening 30 long and about 8.5 high, given as a finished measure, never as an addition. The rim of the eye socket 5 to 6 further back at the outer side: the model's sockets are too flat there.
3. **Eyes and shut lids** (40 min). Iris 5.9 radius, clear dome 7.9 radius over it, pupil about a third of the iris. Iris by rule: fibres, dark rim, a rust ring, small pits; darker than you think. White of the eye dull and shaded by the lids, with fine vessels. Pink inner corner, a wet line where lid meets ball. Shut lid: do not use the model's own blink, it leaves a shelf up to 9 off the ball. Lay the lid skin over the ball along one clean line about 1.5 below the corners. Look at one blink now.
4. **Age as shape** (5 min for the first version, the largest gain of the day). Before any drawn wrinkle, lay soft heights on the skin: hollow temples, brow bone, hooded lids, bags, cheek bone, jowls, double chin, Adam's apple (about 30 soft patches), and about a dozen folds as lines with a swelling on their outer side: nose to mouth, mouth to chin, tear trough, under the jaw, neck cords. Left and right unlike by about a tenth. Lines on a smooth head read as "scratched on".
5. **Ears** by hand: about eight ridges and hollows, the flap over the hole, a hole 7 deep, an old lobe with a crease.
6. **Skin** on a sheet of 2048, three heights: uneven forms 11 and 26 wide; wrinkles about 15, 7.5 and 3.6 long that run along the lines in which the model's own expressions fold the skin (take the direction of strongest squeeze over some hundred random expressions); pores by zone (large on nose and inner cheek, few on the lids) and a fine grain. Smooth, waxy cheek, chin and jaw is what judges named most, 94 times of 128. Colour from blood and pigment, not from paint: colour = (.815, .69, .60) · exp(−(pigment · (.50, .86, 1.45) + blood · (.13, 1.02, .82))), pigment about .41, blood about .36 with up to .30 more on cheeks, nose, ears and chin, clouded at sizes 18, 5, 2 and .75. Broken veins, age spots, freckles on the forehead, dirt in pores. Lips need a rose tint of their own, or they turn orange. Under the stubble a slight dark even tone and small dots.
7. **Body and jumper** (1.3 h). Pose the arms down, sink the collar bones, fit the body's neck to his, gap under 5. The jumper is a thick smooth layer over the body; folds laid by hand at armpit, shoulder, elbow, belly; stitches about 5 by 3.6 in relief; ribbed collar 22 high, 7 off the neck, its height set for every direction round the neck; 15,000 loose fibres.
8. **Hair**, single strands (1.9 h). Never cards. About 94,000 in all: sides 150 a square centimetre, about 21 long, shorter at the nape, in locks that lean together towards the tips, the edge thinning out over a centimetre or more; moustache; brows with a few wild ones; about 200 lashes above and 100 below, 8 and 4.6 long; down on all skin, 13 a square centimetre, 1.7 long; stubble darker, shorter and thinner than you think (pale and thick reads as frost). Every hair hangs on the skin at its root and near its tip. Nothing may grow inside the mouth, no hair may be tied to both lips. Colour each hair for itself, from white to brown. Too even, too white and combed was named 70 times for the moustache, felt with a hard edge 58 times for the sides.
9. **Mouth and movements** (1.5 h). Solve each movement in the 383 expression numbers: say where lids, lips, jaw and teeth go, keep the other regions still, weigh by the spread of a few thousand random expressions, and cheeks and chin follow by themselves. Give lids to the ball afterwards. Teeth one by one, each a little turned, worn, with its own tone; upper ones in the shadow of the lip, lower row even and well behind. Tongue lies in the jaw. Light in the mouth falls off with depth: neither a black hole nor a flat plug.
10. **Life.** Breath, uneven blinks (some double), glances with small darts of the eye, eyes that meet at your distance. Brow, cheek and corners of the mouth stir a little with a glance; the brow stays still in a blink, bags and crow's feet move with it. When the head turns, neck cords rise, collar, shoulders and trunk follow late and by a part. Left and right never quite the same.
11. **Light and place** (0.4 h). An own small quayside, rendered once all round in Blender (bpy from pip runs without a graphics card): low sun, grey shade, one street lamp at night. Use it as surroundings (soft light worked out per point, with what his own head and jumper block) and, blurred, as the background. Sun and lamp are live lights with a shadow map.
12. **The page** (0.8 h).

## The light in the page, which makes or breaks him

- **Skin lets light through.** Draw the light that falls on him into his sheet, blur it four times one after another by .43, .62, 1.2 and 2.35 mm (true millimetres on the skin: a wrong unit gave pink wax), and mix per colour (red, green, blue): unblurred .30 .72 .93; first .13 .23 .055; second .12 .03 .01; third .36 .015 .005; fourth .09 .005 0. Then multiply by the skin colour. Thin places (ear, nostril) also get light from behind, falling off with thickness.
- **Shine** in two layers, reflectance .032: one with the skin's roughness (about .55, oily zones .40), one much tighter at about an eighth of the strength, more on wet places. Widen both by how fast the normal changes within a pixel, or it glitters. Dampen it in folds and pores. The surroundings are reflected by the same two layers.
- **Shadows:** contact shadows with a soft edge from the size of the lamp; hair must shade the skin and itself by the number of hairs in the way, not by yes or no.
- **Hair** shines in three parts: off the surface, through it, and in and out again, the last tinted by its colour. Pale hair passes light from hair to hair and glows, dark hair does not. Do not lighten hair against a pale veil; the veil comes from soft edges. Let every hair throw its own dice for each pixel, and lay sparse single hairs on softly.
- **Picture:** many samples, each shifted within the pixel, on a small lens and on the lamp, added up while he is still; while he moves, the last pictures are carried along with his head. Twelve samples or more before anybody judges, or the grain counts as a fault. Slight blur of depth, film-like curve.

## What judges still named at the end

Eyes too pale, too clean, glassy; the hair's edge at the sides; smooth cheek, chin and ear; the moustache too even; too few folds in the jumper; the wide open mouth. Speech never passed. If you find better ways for these, take them.

## Ways of working that saved or cost time

- Build only what changed; a small picture (440 by 560, six samples) shows enough in seconds. Never more than eight large pictures in one browser run.
- Changing bones moves everything on top. Settle them before skin and hair.
- Fifteen further rounds of judges and small repairs moved one view by seven points. One critic, one pass over everything, one round of judges, repairs, one last round, stop.
- What is still wrong after three tweaks is thrown out and built another way.
- Black dots in the picture are values below zero: cut them off before adding up.

# Light worked out in Blender and laid on every surface: what "Sanki '90" does (read 26 December 2026, 02:35)

Found through the owner (X, askKlaus, 25 December). Maker: Dariusz Wyzga, Krakow (x.com/wyzga). Two pieces: "Sanki '90", a snowy estate at night, playable at web.wyzga.com/sanki90 (first version 23 December, about two hours, his interview at zero.pl); and a courtyard by day, film only (24 December: "Opus 5.6 worked for 1h 2m 59s"; 25 December: about three hours of Opus 5.6 with Blender and three.js). He wants to open the whole project after 26 December. Read for its method; nothing of it is taken over.

What its one file (78 MB) shows:
- three.js, own shaders. Its loading text says "loading the baked light".
- Every large surface has ONE picture of its own with the finished light in it, made in Blender: ground 4096 square for 68 x 68 m (5.4 MB), the main block 4096 (1.1 MB), its neighbours 3072 to 1024, rooms behind the windows 2048. Each with one brightness number, so lamps may be brighter than white.
- Ground is a height field of 680 x 680 points; the farther surroundings a second, coarse one with a hole where the first lies.
- Only what moves (people, dog, sled, hands, cars, snow) is lit while playing, by the eleven nearest lamps and a shade from the ground's picture.
- Things come out of Blender as GLB, or out of Python scripts that write GLB; each has colour, normal and roughness of 1024 or less.

What it means here:
- Our test street works its light out in cells of 25 cm and got doorways wrong. A ground picture at 68 m on 4096 is 1.7 cm a point.
- His light is one hour. A day needs: lamps and windows baked once (they never move); the sky baked for some six to eight heights of the sun and mixed; the sun itself live with its shadow. Size, guess: eight pictures of 4096 a street, about 16 MB each on the card when packed.
- Unknown: his speed on our card, the size for the whole Hook, whether wet ground can sit on top of baked light.
Trial (2 points, week of 28 December, before 1.3 b): twenty metres of our street with two fronts and a doorway, both ways, noon, dusk and night, judged blind beside a photograph, with cost a picture and memory.

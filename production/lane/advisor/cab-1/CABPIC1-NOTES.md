# cabpic1, how the pictures were made and how to make them again

**The chain.** `outlines.py` (twenty outlines, work\outlines.jpg) -> `designs.py` (the four cabs in numbers) -> `car.py` (builds a car from the numbers in Blender, two seconds) -> `render.py` (photographs it in the quay of `place.py`, 2688 wide, with a mask of the car and the places of lamps, wheels, plate, sign in pixels) -> `half.py` -> `paint.py` (first painting at 1344 x 768) -> `up.py` (second painting in four pieces at 2688 x 1536) -> `finish.py` (letters, film, sheets). `block.py` and `drawing.py` make block\.

**One car from all sides.** The picture model never decides the shape. It gets a finished render of the same model from every side and may change it only as far as D .44 (first) and .30 (second) allow. At .38 the render still shows, at .50 the lamps and wheels change from view to view, at .62 it paints another car.

**Places with less freedom.** `free()` in paint.py lowers the freedom at the wheels, lamps, grille, dent, door edge, mirror, handles, sign and plate, and where there is rust. Without it the painter took the mirror away in the front view, made the sign a floating card in the side view, and ironed the dent flat.

**No invented badges.** `guard()` holds down fine contrast that the model does not have, hardest on boot and nose. Without it the painter wrote names on the boot lid and put a round badge over the plate, on all four.

**One place for all.** The empty quay is painted once for each view (D .54) and every car is set into that same picture with its own shadow. So SHEET.jpg compares cars and not pictures.

**Letters.** Plate and sign are drawn by `letters.py` and laid in at the four corners that Blender gives. The picture model never writes.

**What the fresh eyes saw, and what I changed.** Two new helpers each time, only the question "what car is this, and from when?". They always looked for a neighbour; what both named is what counts.

| round | A boxy | B wedge | C rounded | D old-fashioned |
|---|---|---|---|---|
| 1 | Granada Mk2: slatted black grille, big amber corners | SEAT Toledo: slat grille, boot lip, black panel between the lamps | Audi 100: third side window | Hillman Hunter, 1967 to 1975: four round lamps, chrome |
| changed | slots in a painted panel, amber under the lamps, tail lamps in two rows | no lip, no black panel, steeper screens, slots in the pillar | no third window, amber on the inner side | upright bars, square lamps, heavy bumpers, taller cabin |
| 2 | nothing in common | Sierra Sapphire: almost no grille | Cavalier Mk3: tail lamps, soft bumpers | Volvo 240: upright bars, amber corners, big bumpers |
| changed | | four fine slits, framed lamps, steel wheels with caps | slim bumpers, bright window trim, steeper rear window | egg-crate grille, two lamps a side, slimmer bumpers |
| 3 | nothing in common, 1982 to 1988 | nothing in common, 1980 to 1988 | Sierra Sapphire, 1986 to 1992 | Volvo 240, 1970s |
| changed | | | round lamps in a black mask, in front and behind | narrow standing radiator, one wide lamp a side, plain bumpers, three squares behind, lower cabin |
| 4 | no model, mid-1980s | no model, 1980s | no model; body like a Sapphire, late 1980s to early 1990s | no model; side like a Volvo 240, mid-1970s to early 1980s |

| changed, without the card | | | screens from 30 to 38 degrees, tail falling, belt no longer rising, quarter light, rounder window corners, lips on the arches, black trim instead of bright | bonnet 17 cm shorter, cabin taller and longer, two panes instead of three, no chrome line, upright corner lamps, lamps in front round the corner, broad grey mouldings |
| 5 | not asked again | not asked again | no model; plate 1987-88, lamps and quarter light "older", one: 1970s by the shape | no model; early to mid 1980s, late 1980s |
| changed | | | soft oblong headlamps instead of round ones, no quarter light | |
| 6 | not asked again | not asked again | no model, late 1980s (both; smaller helpers, C only) | not asked again |
| 7, all four in one sitting | no model, mid to late 1980s | no model, early to late 1980s | no model; late 1980s to 1990s, 1990-95: "soft shape" | no model; late 1970s to 1980s |
| changed | | | crisper edges, square lamps, quarter light and bright window trim back | black window frames |
| 8, all four in one sitting | no model, mid to late 1980s, 1984-90 | no model, early to mid 1980s, 1983-90 | no model; "1980s details, early-1990s curves", late 1980s to 1990s | no model; late 1970s to mid-1980s, 1980-88 |

**Changing a car without the card.** render.py with CPU=6 in front runs on the processor (two minutes a picture at 1792 wide, only the piece with the car). follow.py finds for every pixel of the new car the same place on the earlier one; carry.py takes the painted detail from there wherever both renders agree, the new render elsewhere, and the empty painted place where the earlier car stood. Axles and wheels must stay where they were. Earlier numbers: work/older/designs-4.py, earlier pictures: work/was.

**What the painter takes away comes back by program.** `mend()` in paint.py before the enlarging, `dents()` in finish.py after it: light and shade of the dents, colours of the lamps, slots, sign. Paint first and mend afterwards is quicker than painting with less freedom.

**The card (RX 6700).** ComfyUI takes 1344 x 768, 768 x 1344 and 1024 x 1024; 896 x 1152 and its own encoder hang it, so `enc.py` encodes. Alone on the card a first painting takes 33 s, an enlargement (four pieces) 90 s, a large render 40 s. Rendering and painting at the same time makes a painting take 100 s: no gain.

**Traps.** Blender takes a relative output path as one from the root of the drive: render.py makes every path absolute. Polygons for the triangulation must run counter-clockwise. A pressed line in the side needs its own points or it breaks into dashes.

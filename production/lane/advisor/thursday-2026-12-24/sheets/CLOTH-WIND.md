# CLOTH-WIND: Low Sun's shirt, for Kiln

## What they do: three layers
1. **Folds worked out beforehand**: clothes of 34,994 points in 939 poses, packed into 96 shapes (rider.json).
2. **Live net** (cloth.js): about 600 points, 240 steps a second on the processor, pulled to the prepared shape: at once where cloth lies on him, late and swinging where it hangs. Collision: nearest place on the body, sought from neighbour to neighbour.
3. **Creases drawn in the pixel** (shaders.js, `squeeze`, `waves`): 24 more shapes store which way cloth is squeezed and how hard. Folds are drawn across that, 8 cm apart on cotton, so they come and go with the pose. Shade in folds: also per pose.

**Wind**: nothing below 3 m/s, then growing with the square; pushes across the cloth, times looseness, times gusts 17 and 8 cm wide that run down it. Ripples 2 mm on the back, 5 at the hem.

**Cost**: not stated. My stand-in (608 points, 4 steps, no body search): .25 ms on a cloud processor; guess .5.

## What we have
Nearly the same net (livecore.js, beside the page, 5 steps), folds per step, crease pictures. **But the wind is never switched on:** live.js sets it to 0, 0, 0 and nothing I read changes it. It would also push every point alike, not across the cloth. Our creases are fixed pictures faded in, so they look painted.

## Take over
1. **Wind on**: street wind less his own speed, squared, across the cloth, loose parts only (open fronts, hem, collar tips), gusts running along. Check: at 6 m/s the hem tip moves 2 to 6 cm, in calm under 3 mm; none in the car; no point through the jumper. 4 h.
2. **Kiln writes per pose**: folds, a looseness per point (0 lies, 1 hangs), true thread lengths. The net is pulled to those folds. Check: without wind the game shows Kiln's folds within 1 mm. 8 h.
3. **Squeeze instead of crease pictures**: three numbers a point per pose; folds drawn across, 6 to 10 cm apart for wool. Check: from bent to straight, folds at the elbow lose half their height; two helpers no longer write "painted". 10 h.
4. **Shade per pose** from the same Kiln frames. Check: at dusk four marks up, both helpers for it. 4 h.
5. **Less fine detail where it hangs loose** (theirs: a tenth). Check: no crumpled hem in low sun. 1 h.

Limit for all: .6 ms beside the page, .3 ms on the card.

## Do not take
96 shapes at full fineness (keep frames along the step), their cloth in a fall.

Guesses: hours, limits, wool spacing.

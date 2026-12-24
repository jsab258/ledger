# LIGHT: Low Sun (and Trollvei) against ours

**Two warnings.** Low Sun starts at 30 pictures a second (play.js, line 30): twice our time for each. Much of its beauty is simply one low sun behind the rider.

## What they do
- **True brightness to the end**: numbers above white are kept until the last pass: steadying, speed blur, glow in 7 sizes, exposure from 35 spots, then the film curve (shaders.js, `comp`). Trollvei does the same; its whole last pass costs .94 ms (film.md, M4 Pro, 1080p).
- **Shade lifted, sky held back** by their surroundings, .75 to 1.45 times.
- **White balance** apart for near sun, near shade, distance; grain 1.3 per cent; corners about a quarter darker.
- **Soft light** (light.js): traced points, six directions, bright side strengthened; 18 bars a rider darken ground and limbs.
- **Per pose**: how open each point of skin and cloth is.
- **Corner shade**: reach .38 m plus 4.5 per cent of the distance, up to 6 m, half size.
- **Haze**: 14 looks along each line, quarter size.

## What we have
Light in six directions, limb shade, lamp haze, contact shade to .55 m: R3-FIELD's advice of six directions is already met. **The gap is the end:** the film curve (AgX) sits in every material and the picture is stored in 8 bits (steady.js). Lamp, window and wet glint all end at white. No glow but painted halos, no measured exposure, no grain.

## Take over, by effect at dusk and night
1. **Curve last, then glow.** Check: a lamp measures over 8 times the wet road beside it; street's mean within 3 per cent (he likes this mood); four marks up. 12 h, the risky one: smoke and glass mix differently.
2. **Shade lifted, lamps held back** by surroundings. Check: at nine darkest twentieth 3 to 16 of 255, middle 21 to 55 (GTA VI, hours.js), lamp pools below 235. 3 h.
3. **Shade per pose in cloth**: CLOTH-WIND, step 4.
4. **Wider corner shade** under cars and in doorways. Check: a parked car at 15 m stands dark on the road; no halo round Frank before a wall; at most .3 ms. 2 h.
5. **Grain, darker corners**, after the steadying. Check: no bands in the night sky; no crawling. 1 h.

**Room**: the card needs up to 15.6 of 16.7 ms (NUMBERS.md). Steps 1 and 2 cost 1 to 1.5 ms (guess): measure first; if late, draw at .75 instead of .8.

## Do not take
30 pictures a second, star rays, lens specks, their curve instead of AgX, more sun maps.

Guesses: hours, costs on the RX 6700.

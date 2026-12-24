# DRIVING: Trollvei 84 (MIT) against ours

**Likely what he saw:** the game opens in the cockpit (game.ts, line 68): gloves on the wheel, a nodding helmet. Ours opens behind the car. He may mean that picture (guess).

## What they do
- **Body** (physics.md): 480 steps a second; roll 3.9 degrees at .8 g, dive 2.3.
- **Stick** (driver.ts): asks for side force, not for an angle. Front wheels point where the axle travels, plus slip.
- **Catch help**: steers against a slide late and gently, from 7 degrees, from 20 with the stick held in. Strong catching threw the car over (handling.md).
- **Wheel in the picture** (hands.ts): slower than the front wheels, 330 degrees a second at most, soft start.
- **Driver's head** (helmet.ts): nods 7.5 degrees per g, leans 6.5, looks 1.4 s down the road.
- **Eye behind the car** (cameras.ts): turns with the car's way, not her nose, as a weight on a spring (1.2 swings a second, hardly overshooting). The look into a bend comes from the road ahead, never from the front wheels.

## What we have
The same tyre lag, a driver who leans with his head later, hands that regrip, nearly the same spring in the camera's distance.

## The violent jerk
Two causes, both ours:
1. The picture turned with the front wheels. Fades out between 18 and 28 mph since last night. Theirs never does this.
2. The picture stood still .3 to .4 s after the first flick. Found today, 10:45, in `window`: a person's first drawing in the road's mirror. Mended there, not in the code I read.

Theirs explains the first, not the second. What is left: our camera changes its turning at once, theirs must gather speed.

## Take over
1. **Mirror repair into game.** Check: this morning's drive, 07:03:46 and 07:04:37 UTC: no picture over 80 ms. 1 h.
2. **Camera as a weight on a spring, only above 18 mph**, behind a switch. Check: calm.mjs on his pad: middle change of turning under 20 (GTA VI 18, ours 31 since last night); most turning no higher; row D4 passes. 2 h.
3. **In a slide follow her way, not her nose.** Check: handbrake at 25 mph: picture turns at most half as fast as the car, her side is seen. 2 h.
4. **Pull of a puddle**: WATER.md, step 4.

## Must not be touched
Lock table, springs, tyres, tight turns, setting off; all 31 handling rows.

## Do not take
Trembling or leaning camera (he got dizzy), help that follows the road.

Guesses: hours; that step 2 is felt at all, as he already says "much better".

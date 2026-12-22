# His play of the driving build, 22 December 2026, about 21:00 to 22:00 (his words, 22:01)

Loves: overall visual quality, details (rust, dirt, paint); attention to detail: damage, debris after a heavy crash, people reacting and jumping out of the way, Frank looks backwards when reversing, skid marks, smoke, lights on the car, mirrors with reflection, he can enter from the wrong side and scoots over; three camera views.

Wrong:
- front wheels turn to the wrong side when turning
- car slows down when turning
- characters look like shit (face ok, body bad)
- backwards: he turns round and walks forward
- running animation glitchy
- animations bad (entering car, steering etc)
- large turning radius ("maybe realistic but I noticed in gta6 the turning radius is very small for any car, probably to make driving easier")
- car jerking a lot right and left when turning

"really night and day compared to what we had so far. easily the best piece of work we've ever produced"

Clothes run (22:04): "Better than anything we've had so far but not convincing".

## What the code says (advisor, read from his PC, 22:05)
- Wheels: car.js steer > 0 is right; carview.js draw() turns the wheel by +steer about Y, left is +X: drawn to the left. Other cars (traffic.js) use the other sign and are right. TARGETS A12 "met" compared numbers. PROVED by reading.
- Slowing: car.corner + steer.scrub + collide.foresee. car.js alone, 20 mph, half gas, stick over: 20.9 to 10.9 mph in 1.6 s, up to 0.37 g. PROVED by running it.
- Jerk: collide.foresee sets car.meets to about 1.8 and back to 9 several times in one corner; front brake .28, .72, .28, .83, .04 within a second (Quay St west, right up the hill, 20 mph, half gas), up to 0.57 g. LIKELY, not proved to be what he felt.
- Turning: rows A1 to A5 took GTA VI's usual rates, not its most (48 at 11 mph, 44 at 17, 41 at 22, 37 at 25). His note fits the most.
- Jumping joints: pops.mjs limit 25 degrees a picture, frank.js clamps legs at 24.6 before drawing: a test that can hardly fail.
- Sprint only while L3 is held: a thumb on a pressed stick may let go for moments. NOT proved.
- CORRECTED 22:15: the AI players did brake (in 12 to 21 of 26 to 39 driving commands each, players 9 to 14). They steered blind: 1 to 20 seconds of typed stick at a time, the game standing still in between, median 4 to 6 seconds. They ran wide, blamed the car, and the builder added the help because rows A1 to A5 were fixed. Player 10 named the self-braking his worst fault; the brake lights were removed, the slowing stayed. Player 11: "someone should drive it with a real pad".
- The same root under all of it: AI players and tests without a thumb and without eyes while they steer. From now on the game records his pad.

## Plan
Tonight, three runs on his PC with separate files: 1 car faults (the driving session), 2 how people move (new session), 3 clothes in the game (the clothes session). Wednesday: the driving session joins 2 and 3 into the game; HARROW runs then. He plays the joined build; then the reassessment.

# First hour: how a body does this (written before opening NUMBERS.md)

**The weight.** A person is a mass at the height of the navel, balanced on whatever foot is down. The only thing that can move that mass sideways or forward is where the foot presses: the mass is always pushed *away* from the pressure point, by g/h times the distance. So:
- the body is a smoothed copy of its own footprints. It never goes over a foot, it swings between them; the slower the steps, the wider the swing;
- to set off you first press *back and towards the foot that will step*: the body tips forward and onto the other leg before any foot leaves the ground;
- to stop you put a foot further ahead than usual; to turn you put it to the outside. Nothing needs a "start clip" or a "stop clip": only feet put somewhere else;
- in a run nobody holds you up for a third of the time: the height is thrown and caught, plain ballistics.

**The legs.** The standing leg is a strut that the body rides over: height is a *result* of leg length, slant, and the roll of the foot (heel, whole sole, ball, toe). It gives a little when the weight lands (15 to 20 degrees of knee) and is nearly straight when the body passes over. The swinging leg is a pendulum hung from a *moving* hip: it folds because the thigh is thrown forward and the shin stays behind, and it lands almost at rest. Heel first, toes up.

**What leads.** Eyes and head first, by a fifth to two fifths of a second; then shoulders; then pelvis; then the feet, one after the other. In the stride itself the order runs the other way: pelvis, loins, chest, shoulder, upper arm, forearm, hand, each one a few hundredths later than the one before.

**What lags.** Everything that hangs. An arm is a double pendulum on a shoulder that is itself thrown about. Its own rhythm is near the rhythm of walking, which is why it swings at all. When the man stops, the arms do not: they come to rest a second later. When he starts, they are late.

**What is never the same twice.** Length of a step by 2 to 3 in a hundred, width by 2 cm (a fifth of itself!), time by 2 in a hundred, the arms by a tenth, and it drifts slowly rather than jittering: a long step is followed by longish ones. Left is not right: one arm swings more, one shoulder is lower, one foot turns out more. He looks at things.

**What is still in a dead walk:** the same step again; both sides equal; the chest a block; the head nailed to the chest or nailed to the world; arms on rails; hands as paddles; nobody breathing; no weight arriving at the heel.

## So the code is built like this
1. A wish (stick) becomes a smooth path for the body, predicted a little more than a second ahead.
2. Footprints are laid along that path: where the body *will* be when it stands over the foot, moved against the acceleration.
3. The pressure point runs along the feet; the body is the smoothed copy of it (one exact formula, no stepping stones to fall over).
4. Height from the legs; in a run from the throw.
5. The standing foot rolls over heel, sole, ball, toe and cannot slide, because the contact point is where it is computed *from*.
6. The swinging leg is a pendulum in the frame of the hip that must arrive at its footprint.
7. Pelvis, loins, chest: turned and tilted by the stride, each a damped mass, so that starts and stops pass through them.
8. Arms, forearms, hands: real pendulums, shaken by the shoulders and lightly led by muscles.
9. Head: held by the eyes, which look where he will go, and at other things.
10. Breath, sway, unevenness: slow noise with memory, in the plan (feet, time), not painted on top.

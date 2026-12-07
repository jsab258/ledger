# Scout note: close fight, one file

fight-ring.html is 63,788 bytes (853 lines), three.js r128 from cdnjs.

## How each part is done

Bodies. Each man is about 30 simple shapes. Hips, chest and head are a parent chain. For arms and legs, each frame a two-bone solver finds the elbow or knee between shoulder and fist, or hip and foot, and tubes are laid between those points. Each state writes a target pose (11 numbers, two hand targets, two foot homes) and the body eases toward it.

Weight and the stagger. Feet are fixed points on the ground. A foot steps only when it is over 0.17 m from its place, one at a time, in 0.11 to 0.23 s. Hip height comes from how far apart the feet are, so a wide stance sinks. A blow turns the hips (from -0.9 to +0.6 radians for the heavy one) and shifts them forward 0.16 m. A hit pushes the body (1.1 to 3.8 m/s, friction 6.5) and the feet must step to catch up. That is the stagger.

Timing and freeze. Jab lands at 0.30 s, heavy 0.70, knife 0.42, shove 0.26, grab 0.30. Tap is a jab; holding past 0.15 s turns it into the heavy. On contact the whole simulation stops for 0.05 to 0.14 s (0.16 on a knockdown).

Guard, slip, counter. Guard blocks from the front. A guard raised less than 0.4 s before contact, or a slip (0.42 s, safe from 0.03 to 0.34 s), opens a 0.65 s window: the next blow is 30% faster and does 1.6 times the harm, and the attacker recovers 0.26 s slower. A grab beats a guard; a blow beats a grab.

Tiredness. One hidden number. Jab costs 0.06, heavy 0.16, a miss half as much again. It refills at 0.25 a second after 0.7 s of rest (about 4 s). When low, blows are up to 1.9 times slower and 45% weaker.

Reading without meters. Tiredness: faster, deeper breathing, bigger breath clouds, sinking hands. Daze: sway, a lolling head, stumbling feet. Knockdown at daze 1; knocked out at lasting harm 0.85 or the third knockdown; downed men keep breathing.

Temperaments. Careful: keeps 1.5 m, guards 62% of blows he sees, counters 85% of windows. Wild: closes to 1 m, 60% heavies, pays 1.55 times the wind, then stands bent over for about 2 s.

Second man. One leads. The other holds 2.8 m out, 2.3 radians round from the leader, and goes in only when the player is mid-blow, staggered, held, or has shown his back for 0.6 s; then waits 2.2 to 3.6 s.

Camera. 2.9 m behind, 0.7 m right. A ray from shoulder to camera is cut short at the walls (0.28 m margin); it shortens fast, lengthens slowly.

Pad. Standard mapping, polled each frame.

## What works best

Planted feet plus pushes. Aiming the fist at the other man's real head. Breath clouds. In scripted tests a player who guards late and counters wins unhurt in about 20 s; a masher loses to the careful man.

## What it could not do well

- Bodies are mannequins: no hands, faces or cloth.
- Knockdown is a scripted fall on the back. Grabs do not grip.
- With no lock-on, turning by mouse decides everything; not judged by hand.
- The second man closes more often than intended.
- Puddles are dark patches with a glint, not reflections.
- Checked headless only, with r128 fed locally because the CDN was blocked here. No real pad, mouse or sound was tried.

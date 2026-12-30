# RULES-NEW - which rules changed when a hand tried them, and why

RULES.md held first values that nobody had played. This yard played them: some thousand runs by program, and strangers by hand. Below is
every value that is different now, the reason, and at the end how the yard joins the game. Everything not named here stood the test as written.
The values live in `yard/sim/game.js` (HANDS) and `yard/sim/man.js` (MAN).

## The hands

| | said | is | why |
|---|---|---|---|
| walk | 1.6 m/s | 2.0 | 1.6 is true to life and feels like wading; a yard of 40 metres became a waiting room |
| crouched | 1.2 | 1.6, held slow 0.8 | most of the game is played crouched. At 1.2 everyone stood up and ran |
| slow walk | 0.9 | 0.9 | kept |
| run | 5.5 | 5.5; with the tin 4.6 | with a load at 5.3 the tin meant nothing. At 4.6 one asks: drop it, or keep it and be caught? |
| over a low wall | 0.8 s, he 1.2 | 0.8, with the tin 1.15; he 1.2 | kept. It is still the best second of a chase |
| climb a wall | open | 1.5 s from outside, 1.3 back; onto the van 1.25 | long enough to be grabbed by the leg, short enough to be tried |
| crouch and noise | half | half | kept |
| a drawer | 2 s, a desk 4 | an open drawer 0.35 s; the locked one 2.0 loud or 4.2 quiet | five drawers of 2 s were five times nothing. Now one sees which has a lock, and that one is a decision |
| forcing a door | loud | four blows, 0.8 s apart, each heard 20 m, the last 40 | one long bar would be a wait; blows can be stopped after the second, when he calls |
| every door, window, drawer | one way | two: tap it (quick and loud) or hold it (slow and quiet) | the one rule all strangers understood without being told |

## Being seen

RULES.md: 1.2 s to know a man, glances of 0.35 s, light 0.12 / 0.25 / 0.7. Now measured (he looks straight at you):

| seconds until he knows | 2 m | 4 m | 6 m | 8 m | 10 m | 13 m | 16 m |
|---|---|---|---|---|---|---|---|
| under a lamp, standing | 0.6 | 0.8 | 1.0 | 1.1 | 1.3 | 1.6 | - |
| in his torch, standing | 0.6 | 0.8 | 1.0 | 1.2 | 1.5 | - | - |
| in his torch, crouched and still | 0.6 | 0.8 | 1.0 | 1.2 | - | - | - |
| in the dark, walking | 0.7 | 1.0 | - | - | - | - | - |
| in the dark, crouched | - | - | - | - | - | - | - |

- **Nobody is seen faster than in 0.45 s, and his head begins to turn 0.35 s before he knows.** With less warning every stranger said "unfair".
- **The torch is the danger, not the man.** Bright within 9 degrees, gone beyond 18, half as strong at 9.5 m. Whoever watches where it points knows where he is safe. That
  replaces "a doorway counts 0.12": one can see it, so nobody has to believe it.
- **A shape is not yet a man.** Half seen, he asks aloud and names the place ("Who's that, by the crates?") and comes. That is the second state, and the best one.
- **At arm's length, in his full light, you are always seen**, crouched or not. When that failed once in fifty times, it was the one thing people told each other.
- A calm man looks about by a rhythm that can be learned (each night has its own); after a sighting he is wary for 45 s, not 60: at 60 people put the pad down.

## Being heard

Metres at which a listening man hears a step: gravel 8.5 walking, 4.3 crouched, 22 running; stone setts 5; earth 3; boards 4.4; coal and cinders 9; puddle 8; **the sheet of tin 17**.
RULES.md had 3.6 m on dry flags and 1.7 times that on gravel: in a yard one never noticed that the ground was a rule. Three times between earth and gravel is felt at once.

- Blow 20 m (was 8), glass 45 (was 15), a stone on gravel 9, on metal 16. In a yard 40 m long the old numbers were only heard by a man who saw you anyway.
- The wireless, turned up, takes up to two thirds of his hearing near it, the kettle the same in the office. This is the cheapest good toy in the yard: silence you make yourself.
- Every sound you make is a ring on the ground, as far as it carries, and turns the colour of a lamp where it reaches his ears. No meter; nobody asked what it meant.

## Hunting

- RULES.md: lost after 7 s unseen, search 30 to 120 s. Now: lost as soon as he does not see you (he runs on to where you must be, 1 s), then the last place, **two spots near it**, called out before he goes, and
  he gives up aloud after about 35 s. Two minutes of search was two minutes of nothing.
- He runs 4.8 m/s, not 5.2, and only for five or six seconds; then he is out of breath and leans on his knees for three. You are faster on the straight; he wins on corners, doors and walls. So the ways one
  has looked at beforehand are worth something.
- When he is close and out of breath he throws himself at you, once, with a shout before it. Step aside and he lies on the ground.
- He never walks to a hidden man he has not noticed: his stories are given a last place, never yours. Tested on every run.
- **The third chase must not be the first again.** Having lost you twice he throws the big light on. Half a minute later the fuse goes and he has to mend it. The yard changes instead of the numbers.
- Caught is not the end: one chance to tear loose (it costs the coat), then you stand outside the gate and he says what he has mended. The next try is harder where you were: a lantern at your wall, boards on your window.

## What stood the test as written

Four states and no meter. A vault of 0.8 s. Light you see is light he sees. No timer. No lockpicking game. Every noise he hears, you hear. Things meddled with are found by whoever walks past them.

## How it joins the game

1. **It is one file of rules without a picture** (`yard/sim/`, 60 steps a second, no three.js). A place is a list of boxes, floors, lamps, doors, ways and hiding spots (`map.js`). A second yard is a second list.
2. **The watchman is a list of small stories** (go there, look, say, wait). A constable, a caretaker or a neighbour is another list of stories with the same eyes and ears; the senses are shared.
3. **What he keeps goes into the town's memory**: he saw a man, by which wall, in which coat, what was broken, that the tin is gone. The game already carries such facts from mouth to mouth; the yard hands them over when the run ends (`game.stats`, `game.note`).
4. **"He knows your coat"** is the coat rule 1.4.4 as it stands. The lanterns and boards are the town answering, and stay as long as the game says.
5. **The body** is the walking man already chosen, with crouching, reaching, vaulting and holding laid over him (`view/pose.js`); he can go into the game as he is.
6. What must be new in the game: a second meaning for one button (tap loud, hold quiet), rings of sound on the ground, the cut-away of a house one stands in.

What the yard does not answer: two watchmen at once, daylight, people who are not looking for anybody.

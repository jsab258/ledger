# Trials with strangers

## How the test is made, and what each side was given

Ten pairs of films, 60 pictures a second, drawn by lot out of the recordings (`tools/draw.mjs`: a slow walk, two ordinary, a fast one, a run, a stop, a man standing, a turn, a walk round, a turn on the spot). Same grey figure with the bones of the recorded person, same camera, same path, same speed. Which film is A is thrown pair by pair. The helpers are fresh, know nothing, cannot play a film and look at sheets of successive pictures for about 25 minutes. They are told to judge by eye and to measure nothing.

What the code is given
- The path of the recorded person, known in advance as a walker knows where he is going, and which foot stands in front at the start. Nothing else of the recording.
- Another chance person in every pair. The person is thrown out of the spread of all the recorded people (`tools/crowd.json`), never measured from the recording it is shown beside. Of 60 such persons only the 34 livelier ones play (`tools/cast.mjs`). A few habits are narrowed on purpose: standing knees lie on the straighter side, the head goes ahead of a turn a little more than the middle of people, nobody starts a turn with the head last.
- Constants that are averages and spreads of measured people. That is what the ruler is for; the run was fitted by a search to the three recorded runners, and from hour 12.6 on the code was compared by number with just those windows of the recordings which the test can draw (`tools/winlife.py`). So the test and the ruler share the same recordings. For standing and for turning on the spot these are only two and three people.

What was done to the recordings (`tools/real.py`): planted feet held still, floor levelled, trembling of the knee's plane calmed, toes bent, single jumps smoothed, eight broken pictures cut from one clip. The suit had no fingers and guessed wrists and neck. Four or five points of an unofficial trial came from faults of this cleaning; it was mended before round one.

How much a row of points is worth: with a perfect copy, where nobody can do more than toss a coin, one helper still falls below 4 of 10 in 17 cases of 100. One passed round proves little, the sum of all of them says more.

## Unofficial trials before round one

Unofficial trial 1 (hour 1.7 to 2.1). Ten pairs, two fresh helpers, told nothing but the question. Code taken for the real person: helper one **10 of 10**, helper two **0 of 10**.
Both sorted the twenty films into two groups by posture (neck, wrists, knees: one figure is always the same man) and then guessed which group is real, so all ten answers stood or fell together. Lesson: the code must be a different person in every pair, as the recordings are.

What gave the code away (helper two)
- the knee of the swinging leg flares out to the side
- turns while walking: small extra steps, feet close together, comes round 0.2 to 0.5 s late; the real one leans and strides out in the new direction
- stop: the last foot closes late, when the body is already still; from a run no braking: no sinking knees, no leaning back
- standing: lifts a foot for no reason and puts it back on the same spot; sets off upright instead of tipping forward from the ankles
- turning on the spot: crosses the outer foot over first, real people open the inner foot first, on the heel
- slow walk: puts the feet down almost flat, every step alike
- rear heel still down when the front heel lands (02)

What spoke against the recordings (helper one): single pictures that jump (measuring errors, cleaned since), stiff arms with crooked wrists (the suit guesses the hands; straightened since), the same frozen stance after stopping.

Unofficial trial 2 (hour 3.2 to 3.7). Ten new pairs by lot, two fresh helpers, another chance person in every pair. Code taken for the real person: helper one **0 of 10**, helper two **0 of 10**. Both were 80 to 95 % sure. They took hundreds of pictures out of the films and followed head, hips and feet from one to the next.

What gave the code away (both)
- the trunk sinks 1 to 4 cm in a tenth of a second just before the front foot is down, nearly alike at every step (seen in six films)
- the front foot still hovers 4 to 8 cm above the ground meanwhile and is then set down in one go; real feet skim the floor, touch with the heel, and creep a little as they push off
- turning on the spot: one shoe goes straight through the other; the foot lifts once more at the end and hangs
- run: thrown over the highest point too sharply, caught before the foot is down
- first step: the knee is drawn up as for a stair
- standing: the arms float on while the feet are nailed down; the real one is quiet, and his head turns quickly, the shoulders after it
- after a stop the heel jumps 8 mm from one picture to the next
- arms carried wide, left and right swing alike; real arms differ from side to side

Done about it (hours 3.7 to 5): height of the body and give of the knee rebuilt after the recorded people; standing rebuilt (every joint is held and only changes with an event); the foot is braked on its way down as the shin muscles do it (sole 4 degrees a picture, before up to 20); shoes keep clear of each other; a long step pulls the body down; a handwriting of its own for each arm, left and right apart; legs that differ left from right as much as people's do.

Unofficial trial 3 (films of hour 6.3, answers by hour 7.9). Ten new pairs each, two fresh helpers, another chance person in every pair. Code taken for the real person: helper one **1 of 10**, helper two **2 of 10** (both times the run; helper two also the run round a bend). They were less sure than before (60 to 85 %).

What gave the code away
- he starts or turns without first shifting his weight; he stands stiffly on straight knees, heels nearly touching, and the foot simply lifts
- head and chest turn almost together (a real head is in profile while the chest still faces front, and the body sinks 3 cm into the turn)
- "repeats himself almost exactly every 1.25 seconds": every step like the last one
- arms hang wide, the head sways half as much as a real one and halts now and then
- the lifted foot flies out behind in a half turn; a foot swivels 130 degrees in a sixth of a second
- trembles a little when standing

Two faults of ours were in these films too: the toes slid sideways at push-off, and the hips fell 5 mm for one picture at every push-off. Both were found while the helpers were looking and are gone.

Done about it (hours 7 to 8.3): real variety from stride to stride in arms, trunk, knees and feet, sized from 38 recorded walks; the small sink and rebound after every landing; setting off rebuilt from 15 recorded starts (the weight goes over and the chest leans before the foot leaves, the arms trail); softer knees when standing; in a turn the head leads by 17 degrees (people 18, before 8) and the knees give a little; the head tilts into the turn; the trunk is calmer when he stands.

Unofficial trial 4 (films of hour 8.3, answers by hour 9.4). Ten new pairs each, two fresh helpers, another chance person in every pair. Code taken for the real person: helper one **3 of 10** (starting to walk from the side, half turn on the spot, run), helper two **4 of 10** (brisk walk from the side, half turn on the spot, two ordinary walks). Each looked for about an hour; at the end they measured in the pictures with programs of their own.

Not all of these points were fairly won: four or five came from faults of the RECORDINGS' films, and those faults were ours, from the clean-up in tools/real.py:
- the floor sloped (08_01, 07_04: the head climbs 7 to 8 cm in two seconds, the standing foot hovers)
- knees that snapped 4 to 6 cm in one picture (69_16, 08_01, 38_01, 82_08)

What gave the code away
- at a stop hips and trunk jump 2 cm sideways in one picture; in a running turn the knee jumps 3 cm as the foot lands; in a brisk walk the leg shifts 1 cm as it lands
- the upper body lives too little: arms swing small, stiff and even; the strides repeat too exactly
- turning: hardly any rise and fall; the foot is set out to the side while the trunk stays square

What they praised as real (each time in the recordings): the trunk turning strongly against the legs, a forearm crossing the belly, an elbow bent to 90 degrees in front, a hand flopping at the end of the back swing, one-sided habits, the head looking round first, a big first step.

Done about it (hours 9.4 to 9.8). In the recordings: the floor is levelled (a plane through all places where a foot stood flat; 29 of 71 sloped by more than 6 mm a metre), a nearly straight leg bends in the plane of the thigh, a knee that bends goes on bending as it was recorded; the largest knee jump of a film fell from 28 to 10 mm (80 of 100 films). In the code every jerk of more than 3 degrees in one picture was counted and traced: 2600 in half an hour of film before, about 700 now; the worst jump of the hips fell from 44 to 3 mm. Most came from one mistake: at every lift-off the foot was led by the shin of the picture before. Brisk walkers now fling their arms as far as people do (at 1.6 m/s 40 degrees, before 29; people 45).

## ROUND ONE (official), films of hour 10.1, answers at hour 10.5

Ten new pairs each (draws 431 and 432), two fresh helpers, told nothing, another chance person of ours in every pair. Code taken for the real person: helper one **3 of 10** (strolling away, a stop; walking round a bend; a stop from the side), helper two **3 of 10** (standing and setting off; stopping; the run). **Not passed: four each were needed.**

How sure they were when they were right: 55 to 82 %, on average 66 %. Both say of steady walking and running: "almost nothing gives it away".

What gave the code away
- turning on the spot: the body turns as one block, he sinks into bent knees, a foot drifts over the ground, a foot swivels 120 degrees with hardly any lift
- standing: in a half-crouch, feet exactly side by side, everything symmetrical
- setting off with arms that hang still
- a forearm that goes up to the horizontal in a bend and stays there
- arms that swing little and always the same

Faults of ours known to have been in these films: the raised forearm (one personal habit was drawn too strong; toned down at hour 10.3), knees that gave a second time in the middle of a step (7 of 100 steps by more than 6 degrees, people 3; now 1).

Two of the six points came from real people who themselves stand on bent knees or stop in mid-step.

Done about it (hours 10.5 to 11): nobody starts with his feet in line any more; people of ours stand on straighter knees (8 to 18 degrees; the recorded people 8 to 29, and those who stand straighter look more natural to everybody); arms hang when he stands; when the turn is over and the last foot stands well enough, it stays; a foot is at most half a second in the air on the spot; knees learn from step to step what the path of the hips asks of them. And in the blind test only the livelier ones of our sixty chance persons play (tools/cast.mjs: 34 of 60): people who hardly move their arms were taken for machines.

## The three people (films of hour 10.7, answer at hour 11)

Six films of one and the same grey figure, two each of Frank, Ron and Rita (setting off from the side, walking from the front), order by lot. One fresh helper, told only who the three are. **Six of six right**: Ron 94 and 96 % sure, Rita 80 and 80, Frank 82 and 78. Ron: wide track, toes turned out, rocks sideways, arms held off the body. Rita: short quick steps on one line, hands with bent elbows in front. Frank: long calm steps, arms swing through from the shoulder. Frank and Rita are the easier ones to mix up.

## A fresh critic on the whole (films of hour 10.7, answer at hour 11)

Ten pairs, told which film is which, asked for what still gives the code away. Nothing found in the run, the fast walk and the straight walks ("the walking step itself is right"). Worst first:
- at stops and in small steps on the spot the body hangs beside the standing leg (a habit of leaning to one side that did not fade when he stood)
- the head comes after the chest in turns (two of the ten chance persons were drawn that way) and tips over with the trunk
- in a turn one foot flips far inwards, alone, just before it lands
- stands like a soldier; lifts a foot and puts it back for no reason; a foot leaves before the weight has gone over
- one person's left heel kicks up almost to the knee

Done about it (hours 11 to 11.2): all five, see STAND.md; the forearm that swings out sideways in one bend was looked at and is an ordinary swing.


## ROUND TWO (official), films of hour 11.2, answers at hours 11.6 and 11.7

Ten new pairs each (draws 433 and 434), two fresh helpers, told nothing, another chance person of ours in every pair. Code taken for the real person: helper one **6 of 10** (a walk round a bend, a stop out of a run, two ordinary walks, a stroll, a half turn on the spot), helper two **6 of 10** (two brisk and ordinary walks, a run, a turn on the spot, a stroll, a stop out of a run). **Passed: four each were needed.**

What must be said with it
- Helper two wrote "A" ten times, "not intended". Six of the ten real ones lay under B. The reasons given are different from pair to pair, but a row of ten A is little better than a coin.
- One point of helper one (16_15) came from a fault of the recording's film: a hand that sinks into the hip of our grey figure. Both films of a pair have the same figure; the recorded person was slimmer.
- How sure they were: helper one 54 to 87 %, helper two 51 to 92 %.

What gave the code away, in helper two's words
- "a foot leaving the floor at the first step or just after a turn: the leg jumps into a new pose in 4-5 pictures while hips, trunk, arms and head do not react, and then hangs almost still" (three pairs, 84 to 92 % sure)
- a foot that turns round while it hovers flat over the floor
- helper one: head and shoulders damped, wrist held at one angle

Done about it (hours 11.7 to 11.8): the knee was measured around the top of its bend at eight speeds against people. Ours stayed straight too long and then folded: 33 degrees in a tenth of a second at a stroll, people 22. Now 23, and within two or three degrees of people's curve at every speed. In small steps the toes hang down by 20 degrees as people's do, no longer flat. Wrists are as loose as people's when the arms swing far. The runner leans and his chest moves as much as the recorded runners'.

## ROUND THREE (official)

Helper one (films of hour 11.5, draw 435), told nothing: code taken for the real person in **7 of 10**: a standing man who sets off (85 % sure), an ordinary walk (64), a stop (95), a walk round and back (77), a stroll (88), a man who walks, stops and stands (85), a turn (90). Right on three: a turn on the spot (80: the foot comes round after the body has stopped turning, and an extra step while he stands), a run (72: both arms folded alike), a walk (75: feet dead straight, head fixed).
One of the seven (82_14) is due to the recording: the real person ends frozen in an unfinished step.

Helper two (films of hour 11.8, draw 436), told nothing: code taken for the real person in **2 of 10** (a stop, 66 % sure of the wrong one; a walk round and back, 55). **Round three is not passed: 7 and 2.**
Sure only once (78 %: the turn on the spot again, with an extra step while the body does not turn). The other nine answers were given with 55 to 66 %; in the helper's own words "apart from pair 10 the differences are small and these are leanings, not findings".

What it named, and what was then measured (hours 12.2 to 12.4)
- "The head is upright and tidy": true. On the spot people's heads hang 30 degrees down and nod through 30; ours 13 and 13. Walking 16 against 10. In a stroll ours looked left and right through 47 degrees, people's through 16. Now 22 and 22, 14, and 27.
- "A foot swings turned out for no reason": true. In every tenth step our foot turned 38 degrees out in the air, people's 23. Now 26.
- "An extra step while he is not turning": true. The foot was set for a turn still to come. Now it opens ahead only while the turn goes on.
- "Elbows held off the body": measured at 1700 swings, no difference between our people and the recorded ones greater than a centimetre and a half.
- The way of the foot round a bend was measured in ten parts of the swing: people's outer foot comes in late and is still turning when it lands, the inner one opens early. Ours did it the other way round; now it lies on their curve.

## A second fresh critic on the whole (films of hour 12.15, answer at hour 12.6)

Told everything, asked for the worst first. Not to be touched, it said: the legs in straight walking, the kerbs, the start of the run and the run, the three characters, the right hand on the door handle. Worst first, and what came of it:
- turning on the spot: the feet (done)
- the elbows of Frank and Ron swing too little (done: Frank 12 to 51 degrees at 1.4 m/s, Ron 18 to 49)
- hands like hooks (done: fingers of three parts, the flat of the hand, a wrist)
- at the door the arm goes out too early and he stands too close (better: he reaches later and stops further off)
- out of the run he does not brake: no arms, no breath (done; the hips used to sink to 48 cm, now 76 to 84 as in the recordings; he breathes deeper and faster after a run)
- nothing lives while he stands; he hardly looks about when he walks (better)
- he sets off without shifting his weight (done: 1 to 3 cm to the standing foot, the foot lifts after a fifth of a second)
- the camera goes through the wall at the door (done)
- stairs: "good enough, a little careful" (left)

## ROUND FOUR (official), films of hour 12.65, answers at hours 13.1 and 13.2

Ten new pairs each (draws 437 and 438), two fresh helpers, told nothing. Code taken for the real person: helper one **5 of 10** (a stop, a man standing, two turns on the spot or walking, an ordinary walk), helper two **5 of 10** (an ordinary walk, a walk round and back, a stroll, a stop out of a run, a turn on the spot). **Passed: four each were needed. With round two these are two separate passed rounds.**

What must be said with it
- The first films of this round were begun and thrown away before anybody saw them, because a difference had shown up in the numbers. They were made anew with the same draws.
- Helper two wrote "A" eight times of ten ("may partly be habit").

What gave the code away, in the helpers' words
- a bowed, locked head without a glance; the head does not move at all (three pairs)
- arms that swing out the same way every time; a left elbow that snaps up in the same manner; an arm that is back too early and waits there
- in the run: arms small, folded in front of the belly, more upright than a runner, every step like the last
- standing and stopping: knees bent, back hunched, feet side by side
- in a turn the foot or the back goes first and the head comes with it, not before it
- both: no sliding feet, nothing breaks

Done about it after the round (hours 12.7 to 13.4), each fitted to the recorded people by number: how much every stride differs from the one before (arms, chest, hips, head); glances while walking; no chance person of ours starts a turn with the head last any more; arms at a fast walk swing wider and turn round a little later; the run's arms, rhythm and landing. So the code that stands on the page is a little newer than the code that was judged in round four.

## ROUND FIVE (official), films of hour 13.5, answers at hours 13.9 and 14.0

Ten new pairs each (draws 439 and 440), two fresh helpers, told nothing. Code taken for the real person: helper one **5 of 10** (a stop, two ordinary walks, a slow walk, a turn), helper two **4 of 10** (a brisk walk, a run, a slow walk, a turn). **Passed: four each were needed. Three of five rounds are passed: two, four and five.**

What must be said with it
- Helper two wrote "B" eight times of ten and was hardly ever more than 60 % sure: "almost nothing gives the not-real films away. By my own percentages only five or six of the ten should be right." Helper one was 56 to 82 % sure.
- The second helper had the lowest number that still passes.

What gave the code away, in the helpers' words
- standing: a trunk that swings round suddenly while head and feet stay; a foot lifted and put back for nothing
- turning on the spot: the right leg lifted high and put out while the upper body does not answer
- the brisk walk and the run: head fixed on the trunk, steps more even; trunk bolt upright, both wrists drooping at the same angle
- both: no trembling, no jumps, no sliding feet

After the films of this round only play on the pad was mended (hours 13.5 to 14.2): a run asked for out of standing or turning, a run broken off, walls, rails, kerbs beside the way, steps at a run. On a flat floor and with a known way, as in the test, hardly anything of this can be seen.

## All five rounds together

| | helper one | helper two | |
|---|---|---|---|
| round one, hour 10.1 | 3 | 3 | not passed |
| round two, hour 11.2 | 6 | 6 | passed |
| round three, hours 11.5 and 11.8 | 7 | 2 | not passed |
| round four, hour 12.65 | 5 | 5 | passed |
| round five, hour 13.5 | 5 | 4 | passed |

46 of 100, a coin would give 50. From round two on 40 of 80. In these eighty the helpers were on average 65 % sure when they were right and 70 % when they took the code for the person.

By kind of film, rounds two to five, how often the code was taken for the person: a stop 7 of 8, a slow walk 6 of 8, an ordinary walk 10 of 16, a turn 5 of 8, a turn on the spot 4 of 8, and only 2 of 8 each for the brisk walk, the run, standing about, and a long way there and back. That is where he can still be told.

## The last look by somebody fresh (hour 14.6), and what came of it

A new helper, told nothing of the insides, saw the whole round on the quay, the three people, and films of starts, stops and turns. Every point was checked by number before anything was touched.

| what was said, worst first | was it so? | after the repair |
|---|---|---|
| Door: the hand goes through the handle and dangles, he stands before the hinges with his arm stretched, lunges aside | yes. In one approach his whole body turned away by 102 degrees with the hand still on the door | he looks at the handle, stands before it, faces the door; the hand lies on the handle, the handle goes down, the leaf swings clear of him. Tried on 108 ways, both sides, slow to running |
| Hands bent like flippers | yes, the wrists of all three bent 22 to 38 degrees in a stride at 1.6 m/s; 94 measured people do 3 to 17 | 6 to 16 |
| Head tips 20 to 25 degrees sideways when he turns on the spot or looks aside | yes, 24 | Frank 5, Rita 14 while she looks far to the side |
| A hop in the turn round at a run | yes, the hips fell up to 27 cm in a quarter of a second | 14 at most |
| The camera rushes in at the door and cuts his head off | yes, up to 16 m/s | under 2 m/s, and it sees wider when it is near |
| Asked to run off to the side from standing he lunges, gathers himself, starts again | yes, the hips lost 0.44 metres a second over a first step that was too long | 0.09, and he is away a quarter of a second sooner |
| After some stops the left forearm hangs in the air | no: in one stop of ten an arm is still swinging forward when the feet stand, and it hangs again 0.4 s later | nothing done |
| The trunk moves like one plate | not by the numbers | nothing done |
| Head bowed, knees bent while standing | only the plain average figure in the test films, not the three | nothing done |

Alive already, in the helper's words: the feet, the pace, the head that goes first into a turn, walking over into a run, the steady run, the stops, the kerb and the stairs up.

## Once more over everything (hour 15.1 to 15.2)

Another new helper went through the film made after these repairs: 19 sheets of pictures, up to twelve a second at the door, the run and the stop. In its words nothing is broken on any of them. Its five points:

| what was said, worst first | was it so? | after the repair |
|---|---|---|
| At the door he side-steps to the handle with his feet half a metre apart | yes, when he comes at a slant; the demo round sent him there at 50 degrees | the round leads him up straight. Coming at a slant with the pad he still side-steps |
| He runs straight at a lamp post and dodges at the last moment | yes, the round went through the post | it goes past it |
| Behind the gate the camera rushes up and drops back | yes, he turned while the camera was still in the yard | he goes on straight a little longer |
| Standing: feet tight together, nothing visibly moves | feet: no, 13 cm apart, 26 recorded people 12 (8 to 21). Small movements cannot be seen at four pictures a second | nothing done |
| On the way down the steps cannot be made out | yes, only the way up had light edges | both ways have them |

What looked right to it: the walk, reaching out before the door moves, the climb, the head leading the turns, the lean into the run, slowing down to a stand.

## The last hour, by number (hour 15.2 to 15.7)

| what the numbers said | why | after the repair |
|---|---|---|
| He turns round behind the door and comes back: at a run he never got through, his hand flipped by up to 163 degrees in one picture | the door led him the way he had come, and nothing limited how fast hand and elbow may turn | in 12 minutes of random play 78 times through instead of 24, never stuck; 1.3 jerks a minute instead of 5.6 |
| One step in 300 on the quay cost up to 0.95 thousandths of a second | where a foot goes over an edge, up to 144 ways were worked out to the end, all in one picture | a way worse than the best so far is dropped at once: none over 0.3, and not a joint moves differently |
| Half of the starts from standing took 0.6 seconds to walking speed | people who start in 0.6 seconds walk at 0.7 m/s; those who walk at 1.3 take 0.9 to 1.1 | 1.0 at 1.3 m/s, 1.1 at 1.55 |
| The ruler took three walks of the code; with other chance numbers a curve moved by half a degree, and at a stroll the knee stuck out by 0.2 to 1.2 degrees just before the heel lands | too few walks, and the knee opened a touch too late | fifteen walks; the knee 1.8 degrees inside, every joint inside at every point at slow, ordinary and fast |
| In the run knee, thigh and sole came half a hundredth of a stride too early, and he swayed a third of a millimetre too little | the foot left the ground a touch too soon | thigh inside, knee and ankle within 0.1 degree, only the sole still 0.8 outside; 99 of 100 |
| Head and chest went through the open leaf, 51 times in 48 minutes of random play | the leaf was no wall | 8 times, in five moments when he turns to and fro on the threshold itself |
| Turned away at the wrong moment, he left the door standing ajar for good | half shut counted as shut | it falls to |

**What is left of the cost.** By the clock 287 of 106,560 steps (24 rounds) took longer than 0.3 thousandths of a second. 243 of them fell while the browser was clearing up its memory; with that taken off 47 remain, four in ten thousand. The sum of the work itself is never over 0.3 (`tools/cost.mjs`). Each step leaves about 28 kilobytes behind, which is what has to be cleared up; the look-ahead as one plain loop saved 2 of them and changed nothing by the clock, so it stayed out.

**Is he still the man the helpers judged?** The code of round five (commit 428b2bdf) and today's were sent along the same 71 recorded paths, with the same people. On the middle path a joint stands 0.17 degrees from where it stood then; in the brisk walk and the run 5 to 8 degrees, because he gets up to speed differently. `tools/judge.py` (0.5 = it guesses, 1 = it always knows) gives 0.77 for the walk (then 0.82) and 0.42 for the run (then 0.53). No people have judged this last state.

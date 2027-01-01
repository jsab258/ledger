# LOOK.md: how to find what is wrong in a movement

For a fresh Opus, alone. You get a movement as DATA: every joint of every person, 60 times a second. You need no game, no film and nobody's help.
You look for **faults**: something a body cannot do, or no person does, at ONE place: which person, which part, from which second to which.

Three rules that decide everything:
1. **One part at a time, never the whole person.** Whoever looks at a whole person sees "ok". Never write "ok" about a movement.
2. **Numbers first, pictures second.** The number says WHERE to look. The picture says WHAT it is and whether a viewer sees it.
3. **Hold every large sheet against the real person in the green rows under it.** Never ask "does this look strange?". Ask "does the real one do that?".

Work in the folder `eye1`. First: `export PYTHONIOENCODING=utf-8 NUMBA_NUM_THREADS=4`.

## Both steps in one command

    python eye/look.py PIECE              PIECE = path without ending, e.g. data/talk
    python eye/look.py PIECE --parts hands          only hands, arms and what they touch      (--parts feet: feet, legs, face, trunk)

It prints the numbers, draws the sheets and prints their names (`out/sheets/...`). Open the sheets with Read, six to eight in one go.

### Step one: the numbers

    0 hand_r   21.27-22.85  !!! thumb: 51 degrees away from any real hand  [NEVER in 94 min of real people, most 24.8]

Person, part, from-to in seconds, mark, what it is, how often recorded people do that or worse.

| Mark | Means | What you do |
|---|---|---|
| `!!!` | no recorded person ever did it, or matter forbids it | A fault, unless the sheet shows a clear reason why not. |
| `!! ` | real people do it once in six minutes or less often | Open the large sheet. A fault if the sheet shows it. |
| `!  ` | once in two to six minutes | Open the small sheet. Mostly nothing. A fault only if the sheet shows plainly something a body does not do. |

Read all numbers of a piece before you open a picture. Several marks on one part at the same time are ONE place.

### Step two: the pictures

- `..._cover_hands / _arms / _feet / _legs`: the **thin sheets**, the whole piece in twelve moments, one part in each row. Go through them with the questions below. They catch what no number catches.
- `..._hand_r_03.27`: a **large sheet** for each place with `!!` or `!!!`: six pictures, eight a second (three a second where something stands still too long), three sides. **Green rows: the real person** who comes nearest to this.
- small ones without green rows: places with `!`.
- `..._touch_...`: where a hand lies in something.
- **Foot sheets: the red outline is the print of the sole in the first picture.** Who glides leaves it without the sole rising. The red line in the side view is the floor.
- The palm is drawn free of whatever it lies on.

More pictures of any place, whenever you are not sure:

    python eye/sheet.py PIECE WHO PART FROM TO [--hz 8 --size 230]     PART: hand_l hand_r foot_l foot_r leg_l leg_r arm_l arm_r face trunk
    python eye/sheet.py PIECE touch WHO hand_r FROM TO

Begin a quarter of a second BEFORE the place: a fault shows best where it begins.

## The questions: yes or no, and a second

**Hand.** 1. Does the thumb leave the hand where a thumb leaves it: beside the root of the first finger, not out of the wrist, not out of the back? 2. Does every joint bend only inwards, none sideways? 3. Do the fingers lie side by side, none crossing, none standing in another? 4. Does anything in the hand change within two or three seconds? 5. Is the wrist bent no further than in the green row? 6. Does the hand stay outside of what it touches, and does it really touch?

**Foot.** 1. Standing: does the sole lie ON the red line, not over it, not under it? 2. Does it stay in its red print as long as it stands? 3. Does it rise before it travels, heel first? 4. Is the front in the air only for a moment, and with the toes up, not down? 5. Is the sole level from side to side? 6. Do the toes lie in line with the sole when it is flat?

**Leg.** 1. Does the knee point where the foot points (the real ones stay within about 30 degrees outwards, 45 inwards)? 2. Does the shin bend straight back from the knee? 3. Does the knee stay where it is while hip and foot hold still?

**Arm.** 1. Does the elbow bend in one plane only? 2. Does everything go on smoothly, no jump from one picture to the next?

**Face.** 1. Does the head live: does it turn a little whenever the arms work or the body turns? 2. Do both eyes look where the nose points, or at something that is there?

**Trunk.** 1. Does the chest go along when an arm reaches or the body turns? 2. Is nothing played twice?

**Two people.** 1. Where they hold each other: do both go the same way at the same moment? 2. Does the one answer the other, neither before nor long after?

## Fault or not

- **Fault**: number AND picture say so, or one of them says it beyond doubt (`!!!`, or a picture no body can do).
- **Doubt**: you would not swear to it. Say so; a doubt is no fault.
- **Nothing**: everything a real person in the green rows does too.
- One fault has one place. The same cause on the same part within a second is one entry, not three. If foot, ankle and knee are marked at one moment, name the part where it starts.
- Odd, but real people do it: low steps when they shift about (a small step of a few centimetres with the sole hardly off the floor: once in two minutes); half a second on the heel with the toes UP; turning on the ball of the foot (the print turns, one point stays); a knee that falls inwards; a hand that holds still for two or three seconds; a head that stays still while one hand does something small.
- In the recordings laid on our bodies the fingers come from a glove recording of somebody else. They do not fit the act: no fault. A finger that bends the wrong way is one.
- Cloth that stands in cloth, or a skirt drawn in shreds at the edge of a picture, is the drawing, not the movement.

## What decides, measure by measure (learned in the first test, where the finder saw eight faults in the numbers or on a sheet and let them go)

| It says | It is a fault when |
|---|---|
| exactly the same again / moves exactly as from | `!!!`: yes, unless the work itself repeats (pulling a rope). In the second test this line cried wolf once; since then 72 of 100 joints must agree, not 50 (not tested again). |
| chest, head or head in space dead while an arm works | `!!!`: always; `!!`: when the face or trunk sheet shows a bust that stands while the hand travels. |
| the foot that carries him (alone) glides | `!!` or `!!!` and the shoe leaves its red print without rising. |
| steps N cm with the heel never over M | more than 20 cm and the heel under the "one in a hundred" of its own line: a fault. Under 12 cm: only `!!!`, and only when he stands and nothing else moves. |
| steps N cm in under 0.2 s | a fault when he otherwise stands and his weight does not go with it: a foot that twitches. Nothing while he walks or turns. |
| hand bent sideways in the wrist | from 30 degrees to the thumb's side or 50 to the other. |
| knee swings aside / points inside or outside | `!!` and the leg sheet shows the knee leaving the line from hip to foot while the foot stays. |
| turns by a jerk / jumps | from 5 degrees or 1.5 cm. Less is not seen: doubt. |
| finger or thumb away from any real hand, bent out of the hinge | `!!!`, or `!!` and the sheet shows it beside the green hand. |
| hand in a body | `!!!` for longer than 0.3 s. A touch of two people that lasts a moment: nothing. |
| sole under or over the floor, tipped, toes | `!!!`: always when he stands. Tipped by 6 to 9 degrees while he sits: doubt. A foot set against a wall or a pedal: meant. |
| no finger moves | from 8 s (real hands: once in 94 minutes), or when the same fingers move right before and right after: a fault. Shorter: doubt. A hand in a pocket: nothing. |
| eyes | the sheet draws no iris, so the number alone decides: `!!` and `!!!` are faults. |
| knee swings round, foot points outside the hips | while the whole body turns over planted feet: doubt. |
| his weight hangs outside his feet | nothing when he sits or leans; then look whether the thing he leans on is there. |

**The marks come from recordings. This table does not: it is judgement, written after the first test, the last five lines after the second one and tested by nobody.**

## How far to trust this way (two tests, 1 January 2027)

| | hidden faults found | and as doubt | the owner's four | untouched pieces clean |
|---|---|---|---|---|
| first test, a helper had hidden them, LOOK.md without the table above | 13 of 20 | 1 | 3 | 10 of 10 |
| second test, hidden by lot, with the table | 16 of 20 | 4 | 3 | 7 of 10 |

Wanted were 18, 4 and 9. Missed both times: a foot that twitches 4 cm in 0.15 s (the number marks it, the looker lets it go). With the table more is found and more is called wrongly.

## What you write

A list, worst first: piece, person, part, from, to, what (one sentence with the number), fault or doubt, how plainly a player sees it (at once / on the second look / only on the sheet), the sheet.

## Where the limits come from

Not from faults that somebody knew before, but from people who were recorded:
- **Bodies and feet: 342 recordings, 71 minutes, 66 people and a studio's takes.** CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, free to use): everyday acts and walking, at most eight walks for each person, no running, no sport; Mixamo studio takes, without dance and sport. Laid on our bodies with `eye/real.py`, measured with `eye/measure.py`.
- **Hands: 94 minutes, 22 people, 26 everyday acts with a glove.** KIN-MUS UJI, Jarque-Bou, Vergara, Sancho-Bru, Gracia-Ibáñez, Roda-Sales 2019, CC BY 4.0, doi 10.5281/zenodo.3337890. All gloves were set to one zero (the middle of each finger angle over the same 26 acts).
- "Away from any real hand / from anything a person did" is the distance in degrees to the third nearest posture of ANOTHER person.
- **What matter forbids** needs no recording; there the limit is the error of the measuring: a hand in a body from 1.6 cm (certain from 2.4: flesh gives), in a thing .6 (1.0), a sole under the floor .8 (1.5), the outer finger joints sideways 10 degrees (16), a knee out of its hinge 5 (9).
- **Wrists:** the CMU recordings hold wrists up to 75 degrees to the thumb's side, which no hand does. What lies beyond 20 (thumb) and 45 degrees (little finger) is taken out softly before measuring; the two numbers come from the glove people (24 and 69 in a thousandth of the time).
- New recordings: `eye/library.py` lays and measures them, `eye/limits.py` makes the limits. Both take about ten minutes.

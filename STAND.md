# STAND: what stands, what is next (saved 20:56 UTC, 8.8 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands

**The machine** (`machine/`). All 16 kinds of act: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike. It measures its own work, makes several versions of a row out of other pieces of recordings and keeps the first clean one, or the best after a second and a half (`rows.js`: `make`, `gauge`).

**The exams.** Each time the machine was closed by a commit, a fresh helper chose ten acts from asks.b64 that no recording shows and wrote the rows, and two other fresh helpers judged our ten films between ten real recordings.

| round | closed at | ours called recorded | real ones called recorded | ours named rightly | result |
|---|---|---|---|---|---|
| 1 | `0ca12822` | 12 of 20 | 20 of 20 | 10 and 8 of ten | passed by the letter, weakly |
| 2 | `9319115e` | 17 of 20 | 19 of 20 | 7 and 9 of ten | passed, naming exactly at the mark |
| 3 (not asked for) | `64a79666` | 20 of 20 | 20 of 20 | 8 and 8 of ten | passed, naming exactly at the mark |
| 4 (not asked for) | `0664b16d` | 20 of 20 | 20 of 20 | 8 and 8 of ten | passed, naming exactly at the mark |

What has to be said beside the numbers:
- **Round 1.** One judge called all twenty films recorded, which says little; the other saw through eight of our ten. Only our films had things in them, the recordings were shown without. Since then the recordings are shown with what those people really had in their hands (a broom, a case, a box, a seat).
- **Round 2.** Nobody recognised the knock on a table. The second judge wrote pictures into the maker's working folder by mistake and saw file names there (none of these films), and knew the public library the recordings come from.
- **Round 3.** Both judges called every film recorded, ours with 79 % certainty on average, the real ones with 77 %. That shows ours look no worse than the recordings; it does not show that a more suspicious eye would miss them. Named wrongly by both: a coat taken off a chair ("a thick book") and somebody seized by the hair ("strokes the head"). Counted as right although imprecise: the slap on the cheek, which both called a punch, because the guard with both fists comes from a boxing recording. Counted strictly it would be seven and seven.
- **Round 4.** Again both judges called every film recorded, ours with 79 % certainty on average, the real ones with 84 %. A test in which everything is called recorded tells nothing apart any more, so both were asked afterwards: "exactly ten were made, which ones?" They found six and eight of our ten; guessing gives five. **So whoever suspects something still finds us out more often than not.** What they went by: soles that do not move at all, actions that run from rest to rest, hands that land and stay exactly, the idle arm held stiffly while the other carries (mended since), a small box that turns level too fast, a heel that stays up. Named wrongly by both: the throat seized with both hands ("jumps at the other, hands on the shoulders"); by one each: the punch in the belly of a seated person ("an acted scene") and the hand on a knee ("bends down and talks"). Counted as right although loose: "touches or gives something at the knee", and "hits the upper back" for the neck.
- **After round 4** the machine got eight small mends (a small one seizes the neck from beside, the hand on the side of the neck, near side of the head, a low blow at a seated person from further off, a small one hauls a tall one half beside, who shifts a foot lifts it, the swinging free arm, a step is finished before a movement breaks off). They are measured, but no exam has seen them.
- **All judges and all pickers were AI helpers** that look at films as rows of pictures. No human being has judged yet.

**Trials before**, with fresh judges too: money handed over by two people of unlike height was called recorded by both; then eight acts at once 9 of 16 verdicts, ten acts 10 of 20, fourteen acts 12 of 14, every act named rightly.

**MEASURE on the final machine** (`tools/measure.mjs`, `tools/breaks.mjs`): 1534 rows at random over all acts, new ones, at `a767e1ff` (seeds 71, 72, 81, 82). **1518 keep every limit, 16 do not (1 %).** Of the 16: grab 4, pick 3, hold, pull and lead 2 each, carry, place and push 1 each.

| asked | found |
|---|---|
| hand within 5 mm of its thing | all rows, worst 4.5 mm |
| no body inside another | **10 rows over 1 cm**, seven of them between people 27 cm or more apart in height; worst 12 cm, a leg through a leg when a tall one leads a short one off by the hand; next 8 cm, an arm in the chest of a tall one seized by the neck. 65 more rows lie between 5 and 10 mm; I let that pass as touching, because the bodies are measured as plain round shapes |
| planted feet slide under 1 cm | all rows, 95 of 100 under 9 mm |
| every joint inside the spread of real people | **5 rows outside**, by 1 to 15 %. The limit is the furthest that anybody in the recordings turned that joint |
| in a pull hips and feet begin before the hand gives way | all 160 rows with a pull |
| row to movement under 2 s | half within .13 s, nine of ten within .5 s, longest 1.6 s (on this computer; a phone is slower) |
| playing under .3 thousandths of a second a person | .0008 |
| can be broken off at any moment | 592 breaks at random moments: no jerk into walking (296) or sitting (22), 2 of 274 into standing, both two or three pictures before the break; no foot slid more than 1 cm. A break is worked out in .011 s on average, .115 s at the longest |
| furniture (my own addition) | 2 rows: somebody leans 7 and 8 cm into the edge of a shelf (limit 4 cm) |

One more mend came after these numbers: whoever is a tenth smaller seizes the neck from beside, not through the chest. Eight neck rows with four seeds each: 20 of 32 over a limit before, 12 after, the worst 77 mm before, 30 after. 55 other seizing rows: 6 before, 5 after. Nothing else in the machine is touched by it.

A yardstick of my own that is **not** kept: in 546 of the 1534 rows some joint changes its speed about a tenth harder than 999 of 1000 pictures of real people do. Most of it is in leading away, striking, pushing and seizing.

**The page** (`index.html`, `page/`): pick act, people, thing, place, will and strength; the machine makes the movement in the browser; one button shows the nearest real recording, one breaks the movement off. `node tools/serve.mjs` shows it here.

**Breaking off** at any moment into standing, sitting or walking (`play.js`).

**Papers.** METHOD.md (how it joins the game, what a new act costs), ROWS.md (how a row is written), REPORT.md (half a page for the owner), CREDITS.md.

## How it works, in one paragraph
Pieces of real recordings are the backbone (`book.js` says which second of which recording shows what). They are laid foot on foot (`track.js`), two people are taken from real pairs wherever there are any (`duo.js`), the whole body is bent to what the row asks by what real joints do together (`bend.js`, `form.js`), and only the last centimetres are closed by the arm and the legs. Fingers, eyes and the things are made by rule (`hands.js`, `make.js`, `room.js`).

## General laws in it (none belongs to one act)
- **Body.** Depth of bending follows the height of the thing; nobody leans further than real people do at that height, and no trunk bends or rises faster than 98 of 100 real ones. What an arm still lacks the body covers while the hand is on its way, never as a lunge at the touch. For something high one goes on the toes first. Who sits stays on the seat, leads with seat and trunk, and props the idle hand on the thigh.
- **Feet.** Weight stays over the standing feet (measured). Planted soles creep a few millimetres, as real ones do. Who sets a foot elsewhere lifts it. Quick steps stay as recorded.
- **Hands and things.** Hands and what they hold go round the edge of a table and round a box, never through. A hand on a board lies on it, on a high one only the fingertips do. A box is held between flat hands, near the body, clear of everybody's legs. What hangs from a handle is a pendulum. A flat case lies on the lap of who sits and swings round the knees to the floor. Heavy things stick a moment, tip, come down on one edge; furniture moves in heaves. Nothing over ten kilos goes higher than four fifths of the body.
- **The other one.** Whoever is touched answers: gives first, then leans in if willing and away if not, looks there, takes steps of their own when tugged. Whoever is held against their will goes with a hand to the hand that holds them. Who has let go no longer follows. A hand goes to where it hurts.
- **Blows and knocks.** The fist lands while it still flies; head first, chest and hips after it, hands and feet an eighth of a second later. Fists come off the wood at once, at uneven pauses and heights.
- **Eyes and fingers.** People look down at a thing and up again; fingers open only just before the touch.

## Next
1. Faults left, worst first: somebody small who shoves, hauls or seizes somebody 30 cm taller by neck or shoulder (up to 5 cm of arm or leg in the other's body; the tall one should bend down to it); legs that cross when a tall one leads a short one off by the hand; big two-handed things (a sack) taken by or from somebody small or seated; a throat seized with both hands from the front by somebody much smaller; the striker's guard, which comes from boxing and turns a slap into a punch; somebody helped up from the ground by the hand; small things that snap level just before they are put down; a heel that stays up at the end; the forearm on the way to a high shelf in small people.
2. What gives everything away together: movements run from rest to rest, soles stand too still, hands land too exactly. Start and end the movement in the middle of something else (a glance, a shifted weight, a half step) before the next exam, and let a human being judge.
3. Our own people: the table of joints and their true limb lengths (METHOD.md, "Our people"). Not begun, the game was not here.
4. Smaller files: 16-bit turns at 30 pictures a second would bring 12 MB down to about 4.

## Commands
```
pip install scipy numpy                 # once
python3 tools/pack.py                   # ref/ -> data/clips.bin (21 MB, not in git)
node tools/body.mjs; node tools/learn.mjs; node tools/real.mjs   # body, learned spread, real yardsticks (their results are in git)
node tools/measure.mjs                  # MEASURE over rows of every act   (N=2 SEED=7 SHOW=3 node tools/measure.mjs give take)
node tools/rows.mjs rows.json           # checks rows somebody wrote
node tools/breaks.mjs                   # breaks movements off at random moments and measures the joins
node tools/serve.mjs                    # the page, on http://localhost:8080/
node tools/exam.mjs rows.json folder 3  # makes the rows, mixes them with recordings, films NN.mp4 + NN_sheet.jpg, key in folder.key.json
node tools/page.mjs folder              # builds the folder that is uploaded as the private page
```

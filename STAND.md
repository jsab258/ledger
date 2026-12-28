# STAND: what stands, what is next (saved 20:09 UTC, 8.0 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands

**The machine** (`machine/`). All 16 kinds of act: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike. It measures its own work, makes several versions of a row out of other pieces of recordings and keeps the first clean one, or the best after a second and a half (`rows.js`: `make`, `gauge`).

**The exams.** Each time the machine was closed by a commit, a fresh helper chose ten acts from asks.b64 that no recording shows and wrote the rows, and two other fresh helpers judged our ten films between ten real recordings.

| round | closed at | ours called recorded | real ones called recorded | ours named rightly | result |
|---|---|---|---|---|---|
| 1 | `0ca12822` | 12 of 20 | 20 of 20 | 10 and 8 of ten | passed by the letter, weakly |
| 2 | `9319115e` | 17 of 20 | 19 of 20 | 7 and 9 of ten | passed, naming exactly at the mark |
| 3 (not asked for) | `64a79666` | 20 of 20 | 20 of 20 | 8 and 8 of ten | passed, naming exactly at the mark |
| 4 (not asked for) | `0664b16d` | being judged | | | | |

What has to be said beside the numbers:
- **Round 1.** One judge called all twenty films recorded, which says little; the other saw through eight of our ten. Only our films had things in them, the recordings were shown without. Since then the recordings are shown with what those people really had in their hands (a broom, a case, a box, a seat).
- **Round 2.** Nobody recognised the knock on a table. The second judge wrote pictures into the maker's working folder by mistake and saw file names there (none of these films), and knew the public library the recordings come from.
- **Round 3.** Both judges called every film recorded, ours with 79 % certainty on average, the real ones with 77 %. That shows ours look no worse than the recordings; it does not show that a more suspicious eye would miss them. Named wrongly by both: a coat taken off a chair ("a thick book") and somebody seized by the hair ("strokes the head"). Counted as right although imprecise: the slap on the cheek, which both called a punch, because the guard with both fists comes from a boxing recording. Counted strictly it would be seven and seven.

**Trials before**, with fresh judges too: money handed over by two people of unlike height was called recorded by both; then eight acts at once 9 of 16 verdicts, ten acts 10 of 20, fourteen acts 12 of 14, every act named rightly.

**MEASURE on the final machine.** An earlier version of this evening: 124 rows at random over all acts, one of them over a limit. The last version is being measured.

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
1. Faults left, worst first: big two-handed things (a sack) taken by or from somebody small or seated; a throat seized with both hands from the front by somebody much smaller; the striker's guard, which comes from boxing and turns a slap into a punch; the free arm that hardly swings while the other carries; legs crossed for a moment when turning away with something in hand.
2. Our own people: the table of joints and their true limb lengths (METHOD.md, "Our people"). Not begun, the game was not here.
3. Smaller files: 16-bit turns at 30 pictures a second would bring 9 MB down to about 3.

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

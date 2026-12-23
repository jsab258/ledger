# The people in the game: what is done, what still gives him away

**Start:** double-click `PLAY.bat`. Key **N** switches between the driving game's old people and the new ones while you play. The film is `film/new_people.mp4`, the eight pictures are in `pictures`, the list of files for joining is `FILES.md`.

## What was wrong
He had no body under his clothes, 242 of Unreal's joints were missing, his arms were pressed to his sides, his face was painted over, and the light on him was flat. All of that is put right; the faces keep their shape. New as well: skin that lets light through, a glint in the eye, lids that follow, several hand poses, strands of hair near the camera, folds computed for the new walk, shade under the shoes. Sheila, Ron and Darren have the same, in their own clothes. Passers-by no longer have these four faces.

## How close is he
Fresh helpers scored unlabelled pictures of Frank from 0 to 100 (all nine rounds are in `NOTES.md`):

| Round | GTA VI | Red Dead 2 | Kingdom Come II | now | this morning |
|---|---|---|---|---|---|
| 1 (13:46) | 89 | 87 | 79 | 47 | 40 |
| 5 (17:22) | 91 | 90 | 86 | 56 | 39 |
| 8 (19:20) | 90 | 90 | 84 | 59 | 42 |
| 9 (20:02) | 87 | 90 | 81 | 57 | 39 |

**He is clearly better than this morning and still more than 20 points behind the real games.** Since round 5 the steps have been about as small as a helper can tell apart. The helpers' start-up text names this project, so they were not fully blind. **No helper judged the very last state:** the newest movement and the repairs to Sheila, Ron and key N came after round 9, and only I looked at them.

## What still gives him away, worst first
1. **Back of the jacket.** The creases are thin lines on a flat surface, not broad folds with a light and a dark side. It is the largest thing on screen when he walks.
2. **Hair.** From behind it looks evenly grainy, like carpet.
3. **Eyes.** They look somewhere and blink, but are dull at dusk; mouth and brows hardly move.
4. **Ground.** The shade under the shoes is a soft smudge without the shape of a body.
5. **Skin in full sun.** Paler and more even than in the shade.
6. **Build.** Trunk and shoulders are about a tenth narrower than GTA VI's man. That is his own body, so I left it.
7. **Sheila.** The inner edge of her collar is frayed close up, and her coat bunches at the elbow when she lifts her forearm.

## What one more person costs
| | |
|---|---|
| Work | about 1 hour with a MetaHuman export and clothes from our patterns; an estimate from the last three, not timed singly. New clothes come on top |
| Picture time, near the camera, 1920 x 1080 | about 0.6 ms |
| Four people near the camera, whole picture | about 6 ms (limit 12) |
| Two people, more than in the old game | about 1.5 ms (goal: below 1.5, so on the line; the clothes came with 2.2) |

With another game window working hard beside it, four people took up to 15 ms.

## For you to know
- **Arms** hang out from the body as you asked, shoulders at 0, no shoulder pad (it did not help). Last outline test: GTA VI 88 and 86, now 56 and 53, old 40 and 37, arms pressed in 31 and 30.
- **Unreal's own joint values** could all be had, from the DNA file in the Unreal project. Our arm lies on the full MetaHuman's to within 3.5 mm hanging, 2.8 bent, 9.6 reaching forward and 3.0 at the wheel.
- **C: fell below your 15 GB at least eight times,** lowest 3.3 GB at 10:50 and 9.4 GB at 20:00. The Windows page file grows by up to 19 GB at once when memory runs short. The space came back each time.
- **Movement** is that session's state of 20:43. It was still working on his arm at the car door after a crash; that is not in. I did not check the passenger's side.
- **Darren** only walks past in the group scene and is missing from picture 7; he has his own scene and picture 6.
- **Start:** I ran the command inside `PLAY.bat`, opened the game in a browser and pressed N, without errors. I did not double-click the file itself.
- **Deleted:** the other games' footage, and with it the sheets the helpers saw. Scores and versions are kept.

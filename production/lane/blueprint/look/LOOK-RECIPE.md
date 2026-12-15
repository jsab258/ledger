# The look recipe: what Fable learnt making Quay Street, for every builder of a look step

15 Dec 2026, advisor, at his ask that Flash get a fair shot at C6 and C7 ("You are not even giving flash a fair shot"):
the same material Fable had. Required reading before any code on a look step (build.md step 3). Each line names its
source: B-numbers are the C5b builder's own decision lines in build/DECISIONS.md; F01 is Fable's one-shot street,
production/lane/blueprint/look/F01-fable-quay-street/ (HANDOFF.md, JUDGING.md, src/).

## Read first, in this order

1. Saltline's own source, /home/claude/saltline/saltline.html, outside every copy (the session saves it; build.md step 3).
   Someone else's page: data to learn from, never copied into the repository or the game. Its render, materials,
   ground and effects modules are the craft F01 learnt from (if Read refuses the path, read it with Bash: sed -n, grep).
2. F01 HANDOFF.md, "From Saltline, by module and function" (what F01 took, module by module) and "What I would do
   next" (what F01 left undone: dry under awnings and drip bands, splash crowns, a painted puddle mask, local glass
   reflections, the night look and lamp light in the air). For C6 and C7 that list is most of the work.
3. SALTLINE-CODE-NOTE-2026-12-01.md and SALTLINE-LOOK-NOTE-2026-12-01.md (beside this file): technique by technique,
   with numbers.
4. F01 src/50-materials.js, 60a-ground.js, 70-render.js: the code C5b ported. Extend what the game now holds; never a
   second copy beside it.

## What held on C5b (keep doing it)

- The picture's own chance and clock: rain streaks, gulls and anything else placed at load come from seeds in data,
  and the picture's time comes from the game clock when the clock is stepped. Without it the same build gave a
  different picture each run and an oracle moved by 0.004 (B-161 to B-164).
- The eye measured the same way at every stand; check it settles in a shop as before (B-149, B-151 to B-155).
- Wet surfaces from data: each material's wet row in data/look.json, darkening by the one wetness value; the film's
  mirror share rising to whole near grazing (look.wet_grazing, B-139); walls and roofs wet too (look.wet_upright 1.5,
  B-143, B-169); wet albedo's saturation as SALTLINE-CODE-NOTE 2.6 gives it (B-169).
- The horizon's tone in the water and wet ground at 0.8 (look.mirror_horizon_share); 0.92 made the far sea meet the
  sky's own horizon line and was worse (B-148).
- Rain as F01's instanced streaks (70-render.js GLSL_RAIN_V, 5.12.4), never one-pixel white lines straight down: both
  judges fault "thin white stick-like rain" (B-165, F01 JUDGING.md).
- No fog wall (decision 46): the air is read from data with a ceiling; the far street keeps its middle distance (B-131).
- Exposure at the data's pin: the day one stop darker (his ruling of 29 Oct); never brighten to win a measure; the
  spell's exposure row 1.0 (B-135, B-138).
- People cast and take the sun's shadow; nobody stands lit inside a wall's shade (B-144).
- Far detail as true pieces: the basin bridge and the far road, quay walls, windows on gable ends (B-156, B-157).
- Cars from the driving study's car (B-159); no glow on the wet road under a car: the contact shadow must darken the
  mirror there too (B-160).

## What cost time and gave nothing (do not repeat)

- A second gable sash, more boats, a painted sign hidden behind Mickey's block, the street's mirror from the quay
  stand: weighed on C5b and worth nothing to the far band (build/RECOVERY/C5b.md).
- Chasing a machine screen by 0.003 for a whole attempt. If a line looks wrong or unreachable without breaking a rule,
  flag it at once with the numbers (as B-145, B-146, B-158 did) and build the picture; the verifier or the advisor
  rules within the hour.

## How to work

- Build, then look: take the three stands (test/builder/c5b_stands.mjs) in both weathers after each change and compare
  with F01's frames in production/previews/look-F01/ and the Saltline frame (saltline-berth4-2026-12-01.jpg).
- Try changes on a scratch copy outside the repository, measure, then commit what holds; write a B-line for each
  choice with its source.
- Every number a designer tunes lives in data with its src.

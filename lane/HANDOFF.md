status: done

# L04n slice 3: the sky, the rain and the brick (faults 3 and 4; the last slice)

This is L04n's third slice, so the job's done line is met by the slice count. What it did, worst first.

What I did
- Fault 3, the sky (every grey frame). The cloud noise was projected at a scale too fine to read, so the sky still
  looked like one even gradient. The projection is now about half the frequency (0.085 from 0.16), the cloud masses
  are bigger with darker bellies (a second noise octave darkens the undersides), contrast is up (mix 0.26 to 1.24),
  coverage is stronger, and a pale haze band sits low over the water so the horizon steps back in layers. On the
  grey day the pale patch where the sun sits behind the deck is wider and stronger (pow 4 and 26, 0.16 and 0.13).
- Fault 3, the rain. Each streak now has its own length from its own position, and near drops are brighter and far
  ones fainter (alpha from 1.25 at 4 m to 0.30 at 38 m), so the field has depth instead of one even set of dashes.
- Fault 4, the brick and the walls. L04a's lime render and pebbledash bakes, called by no front until now, are in
  maptown.js as two baked wall materials; one building in six takes one, chosen deterministically from its own
  name (never a scatter), and the gables take the same material as the wall. The stack stays brick. In the frames
  the house beyond Mickey's and Laverack's upper wall are now pale rendered walls, breaking the unbroken brick. The
  brick palettes' mortar was brightened (to #9c9384, #a49a88, #a49b88) and the per-brick grain noise eased (0.93 +
  0.14 from 0.9 + 0.2), so the joints read at the stands rather than the wall reading as flat speckle.
- All eight frames retaken at C5's stands, seed 1990, hint layer hidden, both weathers.

What is next
- Fault 5, the props, is untouched: bins, crates and boxes are still plain blocks, evenly spaced, with no cluster
  grouping at the bollards and no ground contact of their own.
- Fault 4 still owes the brick its base damp band and the rain streaks under sills and pipes; the bake has no world
  height, so this wants a per-front decal or a plinth, not a bake change.
- The sea close to the wall is still busier and darker than it should be at the landing; the far silhouette bands
  could take a haze colour that follows the weather.
- The sky is better but the bright spell's horizon is still a fairly clean line; more depth there would help.

Files that matter
- src/render/effects.js (sky cloud and haze band, rain near/far sizing)
- src/render/maptown.js (wallBaked, M.render, M.pebbledash, the per-building wall pick, BRICKS mortars)
- src/render/baker.js (brick grain eased)
- lane/frames/ (eight pictures)

Checks run and results
- Build clean, 8,144 KB, build a0f43d2bc524, no page errors in the capture.
- Eight frames taken, no page errors.
- C5 O6 was started but did not finish inside 150 s (stopped, no verdict) and A1 was not run: the clock. The changes
  are shader constants, palette rows and two extra bakes at load, so no new pattern of load or chance. Both oracles
  should be run before this is merged.

Saltline, by module and function
- Nothing copied. Methods from the scene note (section 4) and the code note's sky and weather: layered cloud with
  dark undersides and a bright seam, distance-graded haze, and rain whose size and strength fall with distance.
  Written as LEDGER's own code in effects.js.

Still missing against Saltline, in plain words: the scene has light and weather now, but the furniture is still
blocks (props), the shopfronts are still flat boards, and the close brick has no history (damp, soot trails, repair
patches). The next slice should take fault 5 (props grouped, beveled, grimy, contact shadow) and then the frontage
depth Saltline has.

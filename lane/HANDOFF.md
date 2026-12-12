status: continue

# L04n slice 2: the quay and the water (fault 2, with fault 3's far shore)

What I did
- Fault 2, the quay. The map town's harbour was one flat plane on a plain standard material: with the grey day's
  FogExp2 (91 per cent at 200 m) it was erased into the "grey void", and in the bright spell it was a dark slab.
  maptown.js now builds the harbour as Saltline does (code note 2.5): a graded mesh (0.9 m steps at the wall, each
  row 1.09 times the last), four small swell waves displacing it, scrolling detail normals, a fresnel mix of the
  sky it sees, the sun's glitter, wind patches, a deepening away from the wall, a foam and weed line at the cope,
  and the town's lamps drawn warm on the near water. Scene fog is off on the water (it erased it); the shader hazes
  toward the sky by distance instead. effects.js sets the water's sky colour from the same horizon the sky and fog
  take each frame.
- The landing deck's planks (fault 2's "wet planks with seams and nail rows"): core.js's planks tile now has a dark
  seam and a lit arris on every board, staggered butt joints, two rows of nail heads, grain, knots and a damp
  edge-to-middle gradient, so the deck reads as boards at the O6 stand.
- Fault 3's far shore and skyline, which the sea needs to not end in nothing: maptown.js adds three flat, fog-free
  silhouette bands across the water (shore strips with stepped waterlines, a gantry crane, a ship's superstructure,
  a church tower and spire, a hillside of roofs, mills and chimneys, then two faint chimneys and a works), each
  band paler than the one in front, as Saltline bakes distance into its skyline's colour. A fourth band stands at
  the street's own end up the hill.
- The sky's cloud was thickened and given more contrast, and the grey day now has a pale patch where the sun sits
  behind the deck.
- The key light's shadow box grew from 62 m to 90 m a side (far 320) so the bright spell no longer stops at a
  hard-edged line across the landing (bright-01's hard light patch).
- All eight frames retaken at the same stands, seed 1990, hint layer hidden.

What is next
- The sea close to the wall is still busier and darker than it should be at the landing; the normal noise wants a
  calmer set of amplitudes, and the far bands want a haze colour that follows the weather rather than a fixed tint.
- Fault 3's rain is still one even field: near/far sizes and a mist layer are not done.
- Fault 3's skyline at the street end was not checked in the frames: it may sit too low behind the roofs.
- Faults 4 (brick) and 5 (props) are untouched. The quay clutter is still widely spaced and floats: contact
  shadows and clustering at the bollards are still owed.

Files that matter
- src/render/maptown.js (harbourMat, the graded sea mesh, skyline bands, M.water)
- src/render/effects.js (harbour cSky, sky cloud and pale sun patch, shadow box)
- src/render/core.js (planks tile)
- lane/frames/ (eight pictures)

Checks run and results
- Build clean, 8,142 KB, build 7d3839f61a39, no page errors in the capture.
- Eight frames taken, no page errors. C5 O6 and A1 were not rerun this slice (the clock ran out); slice 1's O6
  measurements pass on this code's build only if the judge record is still the only failing item, and that should
  be checked on the final slice.

Saltline, by module and function
- Nothing copied. Methods from the code note 2.5 and scene note 4, written as LEDGER's own code: the graded sea
  mesh and its distance-graded cells, four swell waves plus detail normals, fresnel sky mix, wind patches and a foam
  line; and the skyline as flat merged shapes whose colour is already faded a step per distance band.

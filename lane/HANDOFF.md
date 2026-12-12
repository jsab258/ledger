status: continue

# L04n slice 1: the bright spell's red road (fault 1)

What I did
- Fault 1, the cause found and fixed in both weathers. The bright spell's road was not tinted by the grade: the
  planar reflection was. The mirror pass rendered the ground itself (asphalt and flags are double-sided), so the
  road sampled the underside of its own surface and, at grazing angles, a saturated red brick image over the whole
  carriageway. In effects.js the reflection pass now hides every ground material and the sea and rain (as Saltline
  hides its apron, sea and rain), so the mirrors show the fronts, the quay walls and the sky.
- The wet response in core.js is now a blurred mirror, not a second copy of the brick: the film keeps only the
  reflection's grey, cooled toward the sky, at a lower fresnel and gain; the puddles keep more of the image (the
  fronts and the sky) and are fewer, stand apart, and have a defined edge instead of mottling half the road.
- All eight frames retaken at the same stands, seed 1990, hint layer hidden.

What is next
- Fault 2, the quay: wet planks with seams and nail rows, mooring gear at the bollards, contact shadows under the
  props, and a sea with small waves, a far shore and the town's light on it. A first look: bright-01's sea is still
  a dark slab with a hard horizon and the deck is still an empty plane.
- Fault 3, the sky and skyline.
- The puddles still want a sharper edge and a drain grate or two at the kerb; the road reads dark grey now but has
  no tyre tracks or kerb grime.

Files that matter
- src/render/core.js (GROUND_APPLY: puddle mask, reflection mix), src/render/effects.js (renderReflection: the
  ground, sea and rain hidden for the mirror pass), lane/frames/ (eight pictures).

Checks run and results
- Build clean, 8,135 KB, build bca8b535368b, no page errors in the capture.
- C5 O6 ran: its measured luma values pass; the oracle fails only on "judge owed: no verdicts record
  (C5_VERDICTS)", which is the missing judge record, not the frames.
- A1's budget run was started and stopped after 240 s without a result (the copy is sparse); not run this slice.

Saltline, by module and function
- Nothing copied. The method is the scene note and code note 2.5: hide the apron, sea and rain while the planar
  reflection is drawn, and blur the reflection by roughness so wet asphalt is a sheen and only puddles mirror.
  Written as LEDGER's own code in core.js and effects.js.

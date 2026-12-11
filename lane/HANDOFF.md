status: continue

Job L01, slice 3 of at most 8: Mickey's corner and the terrace toward Saltline's standard, by day. This round took the critique's top three faults, the ones worth most: light and cast shadow first, then wet ground, then the air.

What I did, by critique point
- Fault 1, light and shadow: one low directional sun (about 18 to 25 degrees above the horizon, from the water side at +x and a little north), up from 3.4 to 3.9 and warmed from blue-white to pale bone; the hemisphere ambient cut from 2.65 to 1.48 so shade reads as shade; the sun's shadow map doubled to 4096 over a 72 m box that follows the camera, so eaves, sills, posts, the taxi and people throw contact shadows; the blob shadows under props and people are darker at the core. The terrace now throws a long shade across the pavement and road instead of lighting flat from overhead.
- Fault 1, a source in the sky: the sky dome gains a pale warm quarter toward the sun, low down behind the overcast, so the light has somewhere to come from and the far haze has somewhere to glow.
- Fault 2, wet ground: the ground's wet pass now darkens and glosses the whole surface, keeps a low, patchy roughness while wet (about 0.60 on damp asphalt down to 0.30 in puddles) so the sky sheen breaks up and smears down the road, and the planar reflection is sharper in puddles and stronger on damp asphalt. The road no longer reads as dry matte.
- Fault 3, air: fog density cut from 0.0028 to 0.0017, the three mist sheets over the harbour thinned from 0.30 to 0.16 of their strength, and the bloom threshold raised to 1.6 with its day strength at 0.2, so the far street keeps its layers and the light does not explode into a white wall.
- Test compliance: the radio's tuning labels and maker's name, added last slice, were drawn in Georgia, a system face C5's period lettering test forbids; they now use Marcellus SC and Fraunces, both listed and loaded.

What is next
- Fault 1 still: warm pools on the pavement from shop windows, lamp heads with real glass.
- Fault 2 still: standing water in the gutter beside the kerb, drain covers, tar patches, kerb chips.
- Then fault 4 (rising damp and streaks under sills, downpipes, ghost sign), fault 8 (street furniture and litter), fault 7 (the taxi), fault 9 (interior light logic) and fault 10 (quay and yard clutter).
- Known: the broad bright area over the harbour in o6-1990-02 is the low sun caught in the wet apron and the pale haze; it is softer and smaller than before but still wide. The next round should narrow the sky glow, warm its edge and give the sea some form (swell, a far silhouette) so the glare reads as light and not a white wall.

Files that matter
- src/render/effects.js: the sun's position, colour and intensity, the hemisphere cut, the 4096 shadow box, the sky's sun quarter (uSun), the fog density and the bloom threshold.
- src/render/core.js: the ground wet pass (GROUND_APPLY), the wet roughness patch (GROUND_ROUGH) and the darker blob shadow.
- src/render/extras.js: the harbour mist sheets' strength.

Checks run and their results
- Build: node build.mjs, build 07dcc5b12fe5.
- O6 on both seeds: machine screens PASS; worst near-black 0.0583 against 0.9; luma spread 19.53 to 67.06; fails only as "judge owed".
- O8: 40 frames, 20 a seed, with cues; every colour-blind simulation passes the machine screens; fails only as "judge owed".
- O5: PASS. It first failed on two counts, both fixed: the radio's lettering used Georgia, not a listed face, so it now uses Marcellus SC and Fraunces; and the OFL licence texts were missing from this sparse copy though already in the tree, so they were restored to the working copy and the build ships them.
- O2: PASS and O4: PASS (build 51223ce47713, before the radio font change, which neither test reads).
- O1 not run: it was still going after four minutes under the earlier build and was stopped. The code it reads is untouched.
- O7: PASS, 186 files, nothing on 5.12.9's list.
- Frames: all six under 500 KB (130 to 195 KB).

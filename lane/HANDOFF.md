status: continue

Job L01, slice 4 of at most 8: Mickey's corner to Saltline's standard, by day. Took the new critique's worst fault first (the white air and glare), then the road, then a little of shape, material and dressing. All C5 machine screens that ran still pass.

What I did, by critique point
- 1, fog and bloom: the day's bloom is off, the sky is darker and cooler, the sun's quarter is a tight break in the overcast, the fog colour is 0.86 and its density 0.0015. The far street now keeps three readable planes and its silhouettes instead of one white wall.
- 2, road surface: the ground reflection is capped at 0.55 linear and 0.62 strength and cooled; puddles are sparser with a hard edge, and the vertical smear is longer, so the wet road is dark and glossy instead of grey camouflage. The double yellows are a worn chipped texture; the flags have cracks and tar patches; the wall feet have rising damp.
- 3, building shells: window reveals behind every sash, varied chimney pots, TV aerials, flank downpipes with hoppers and brackets, wall ties, air bricks, and a faded painted sign on the flanks (SHIP STORES, W. HODGSON).
- 8 and 10, light and dressing: shop windows are warm-emissive and throw a pool on the wet flags; the phone box is red with a lit panel; the street keeps its gutters, grates and worn lines.
- 4, interiors: the room spot now casts shadows and the flat fill is halved, so the room is lit from somewhere.
- 6, the quay: planks have grain and joints, the sea has swell bands, the rain is slanted and more varied in length.
- 7, the yard: a wheelie bin, a pallet, weeds at the wall foot, and a security lamp with its warm pool on the setts.

Still standing, worst first
- The large white blown area at the right of o6-1990-02 (the ferry landing and water). It is sunlit map-town geometry: it goes dark when the directional light is hidden and roughly halves when map town is hidden, but is unchanged with the landing deck, the water, layer 1, the sky's sun quarter and bloom all hidden, or with the ground reflection switched off. Next round should find the exact mesh with a per-object override colour; the likely fix is capping that material's sun response or its emissive.
- The taxi is still a flat blue wedge with no reflections or chrome (fault 5); the far gable is still bare brick above the new sign; the quay and yard still lack a proper silhouette across the water.

Checks run and their results
- Build: node build.mjs, build a18266b34fca.
- O6: machine screens PASS on both seeds; worst near-black 0.1856 against the 0.9 limit; luma spread 18.34 to 61.86; fails only as "judge owed: no verdicts record".
- O8: 40 frames, 20 a seed, with cues; every colour-blind simulation passes the machine screens; fails only as "judge owed: no fresh reviewer record (C5_AX11_VERDICTS)".
- Frames: six rewritten from this build, 131 to 185 KB each.

Files that matter
- src/render/core.js: GROUND_APPLY (reflection cap, puddle mask, smear), GROUND_ROUGH, planks, cracked flags.
- src/render/effects.js: sky colours and sun quarter, fog, bloom, sun and hemisphere, the room spot's shadow, rain slant, sea swell.
- src/render/maptown.js: ground() now lambert (no sun glint), window reveals, ghost signs and flank iron, chimney pots and aerials, shop spill, phone box, worn line texture, yard dressing.

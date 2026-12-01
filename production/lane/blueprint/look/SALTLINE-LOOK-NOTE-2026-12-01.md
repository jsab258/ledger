# Saltline: what makes it look good, and what stage 1 takes (1 Dec 2026)

Written by the advisor for advisor 410 (his ask of 30 Nov 13:53: his FPS page, one-shotted on Fable 5.2, "visually it looks extremely good, can probably use a lot of this for our game"). Source: his page https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA ("Saltline (one-shotted version)"), viewed in his own Chrome on 1 Dec 2026 at 12:10 to 12:16, title screen, settings and the first seconds of play. Picture: saltline-berth4-2026-12-01.jpg beside this note (the opening view, still fading in).

Corrected 1 Dec 2026 at 13:15 from the code. At his request (12:21: read the artifact and find out how it was done), a separate chat of his read both versions' code in full: SALTLINE-CODE-NOTE-2026-12-01.md beside this note (the one-shot https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA and the advanced version https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp). Where this note first guessed from the picture, the code note wins; the bracketed methods below are now the code's own. Its frame costs are that reader's estimates, not measurements: stage 1 measures them with the page's bench mode method.

## What it shows

A container port at dawn after rain: stacks of corrugated containers, a gantry crane, lamp posts, wet asphalt with puddles, cones and barriers, rain still falling. Graphics presets Low, Medium, High, Ultra (High picked for his PC), field of view 74 degrees.

## What makes it look good, in order of effect

1. Light against the viewer. A low sun behind haze, in frame, lights the scene from behind: bright sky and sun glow at the far end, the near sides in cool shadow. Faces of things are dark; edges and wet ground carry the light. (Code: one directional sun about 13 degrees above the horizon, colour (1, .72, .42) at intensity 9; the sky shader captured once as the environment light at intensity 2; a six-level bloom with lens dirt, an anamorphic streak and a sun flare.)
2. Wet ground that mirrors. The asphalt holds the sky and the sun in long streaks; puddles are smooth mirrors among rough dry patches. This is most of the picture's quality. (Code: an 80 m puddle mask with a roughness ladder, dry .74, damp .42, soaked .2, film .13, puddle .055; a true planar reflection, the scene drawn a second time from below the ground at half resolution and blurred by roughness through its mip levels; not screen-space. Rain ripples within 34 m.)
3. Air with depth. Distant containers and the crane fade into warm haze the colour of the sky; near things are sharp and darker. (Code: a half-resolution raymarched volumetric fog that reads the sun's shadow map, so shadowed air is dark and lit air glows; density falls with height; an analytic far haze beyond 170 m. No simple distance fog.)
4. Two temperatures. Warm amber light and sky against cool blue-grey shadow and steel. (Code: a fixed blend of ACES and AgX curves at .25, split toning with cool shadows and warm highlights, lifted teal blacks, eye adaptation, vignette .3, grain .02.)
5. Surfaces with detail and wear. Corrugation, panel lines, rust streaks and faded paint on every container, all made in code. (Code: textures baked on the graphics card at load from shared noise recipes; per-vertex grime and contact darkening on every prop; world-space macro variation so tiling never shows; rounded edges everywhere.)
6. Weather that moves. Thin rain streaks across the view and drops on near surfaces. (Code: instanced streaks in a box that wraps round the camera, never thinner than a pixel, lit brighter toward the sun; splashes placed by the puddle mask; and a wetness patch on every material: darker, more saturated, lower roughness, streaks on walls, a splash band at the foot, beads on paint.)
7. A dramatic sky. Broken cloud with a coloured edge where the sun is.
8. Finish: soft long shadows (code: percentage-closer soft shadows, one 4096 map), contact darkening where things meet the ground, a slight vignette, restrained grain.

## What fits LEDGER (a third-person wet street in October 1990, his look ruling of 30 Nov)

- It is his new "bright spell after rain" almost exactly: low sun breaking through after rain onto wet ground. Stage 1's three finish pictures (grey day, bright spell after rain, night) should use items 1 to 4 for the bright spell, with the wetness value driving the ground's roughness and puddles (blueprint 2.1.4 and 5.4.1).
- Items 2, 3 and 5 serve every LEDGER view, grey or bright: wet mirroring ground, tinted distance haze, and worn brick, render and painted shopfronts made in code the same way the containers are.
- Night: the same wet-ground method makes the pools of lamp light and lit windows mirror in the street (the 1 Oct ruling: pools of light with darkness between, never one orange wash).
- Not for LEDGER: the first-person weapon, the military palette and anything that reads as a modern port; the camera stays third person at the ruled height and lens.
- Graphics presets with an automatic first pick, as here, so his RX 6700 keeps 60 frames (the 23 Sep ruling).

## What the code changed in this note

- The advanced version looks the same as the one-shot: renderer, post chain and its tuning, presets, sky, shadows, textures, wet ground, sea and rain are identical code. Its author's two hours went into the first-person weapon, hands and gameplay. Everything LEDGER takes comes from the one-shot.
- Its wetness is fixed: the world is always wet and raining. LEDGER's wetness value (blueprint 2.1.4, 5.4.1) must drive the same patch, from dry through damp to puddled, so the grey day and the bright spell differ.
- Its fog scatters only the sun. For the night picture (pools of lamp light with darkness between, the 1 Oct ruling), lamp light needs its own scatter in the fog and its own backlight on the rain. This is a real gap, not a retune.
- Its shadow map is redrawn every second frame and fitted to one small level. In third person Frank's shadow would lag: redraw every frame, or a box that follows Frank.
- Its 4x anti-aliasing on the HDR target is too costly at his 3440 x 1440; none or 2x plus the final pass, with a spatial upscaler in place of its plain stretch.
- The planar reflection is the cost to watch (about 2 to 4 ms at half scale on his RX 6700, estimated): start with sky reflections and add the planar mirror when there are lit shopfronts and lamps to reflect.

## For stage 1's prompt

Point the look work at the code note first and this note second; judge the three finish pictures against the Hook sheet first, then these. Take the code note's top five in order: the wetness patch on every material, the tone map and grade (retuned for a grey British October: a cooler, flatter sky, a weaker and higher sun on the grey day), the puddle ground, the rain, and the grime with world-space variation; then the half-resolution volumetric fog with the lamp extension for night. Copy its methods, retune its numbers to the Hook and check them against the photographs. Where stage 1's build cannot reach a quality shown here within its budget, say so in its report rather than lower the ruling.

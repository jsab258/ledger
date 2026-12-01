# Saltline: what makes it look good, and what stage 1 takes (1 Dec 2026)

Written by the advisor for advisor 410 (his ask of 30 Nov 13:53: his FPS page, one-shotted on Fable 5.2, "visually it looks extremely good, can probably use a lot of this for our game"). Source: his page https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA ("Saltline (one-shotted version)"), viewed in his own Chrome on 1 Dec 2026 at 12:10 to 12:16, title screen, settings and the first seconds of play. Picture: saltline-berth4-2026-12-01.jpg beside this note (the opening view, still fading in).

Limit, said plainly: the page's code could not be read. The game runs in a sandboxed frame on another domain, so neither the cloud, nor the PC's scheduled run (refused), nor a script in his browser can open its source; only what it shows was read. Everything below is read from the picture, and the techniques named are the usual browser 3D ways to get each effect, not confirmed from its code. The page states: "Every surface, machine and sound is generated in your browser. Nothing is downloaded." So all of it is procedural, which is what our browser build can do too.

## What it shows

A container port at dawn after rain: stacks of corrugated containers, a gantry crane, lamp posts, wet asphalt with puddles, cones and barriers, rain still falling. Graphics presets Low, Medium, High, Ultra (High picked for his PC), field of view 74 degrees.

## What makes it look good, in order of effect

1. Light against the viewer. A low sun behind haze, in frame, lights the scene from behind: bright sky and sun glow at the far end, the near sides in cool shadow. Faces of things are dark; edges and wet ground carry the light. (A directional light low on the horizon, a bloom pass for the glow.)
2. Wet ground that mirrors. The asphalt holds the sky and the sun in long streaks; puddles are smooth mirrors among rough dry patches. This is most of the picture's quality. (A roughness map with puddle areas near zero, an environment map from the sky, screen-space or planar reflection for the long streaks.)
3. Air with depth. Distant containers and the crane fade into warm haze the colour of the sky; near things are sharp and darker. (Distance and height fog tinted to the sky.)
4. Two temperatures. Warm amber light and sky against cool blue-grey shadow and steel. (Tone mapping of the filmic kind and a light colour grade.)
5. Surfaces with detail and wear. Corrugation, panel lines, rust streaks and faded paint on every container, all made in code. (Procedural textures with normal detail; dirt and wear by position.)
6. Weather that moves. Thin rain streaks across the view and drops on near surfaces.
7. A dramatic sky. Broken cloud with a coloured edge where the sun is.
8. Finish: soft long shadows, contact darkening where things meet the ground, a slight vignette, restrained grain.

## What fits LEDGER (a third-person wet street in October 1990, his look ruling of 30 Nov)

- It is his new "bright spell after rain" almost exactly: low sun breaking through after rain onto wet ground. Stage 1's three finish pictures (grey day, bright spell after rain, night) should use items 1 to 4 for the bright spell, with the wetness value driving the ground's roughness and puddles (blueprint 2.1.4 and 5.4.1).
- Items 2, 3 and 5 serve every LEDGER view, grey or bright: wet mirroring ground, tinted distance haze, and worn brick, render and painted shopfronts made in code the same way the containers are.
- Night: the same wet-ground method makes the pools of lamp light and lit windows mirror in the street (the 1 Oct ruling: pools of light with darkness between, never one orange wash).
- Not for LEDGER: the first-person weapon, the military palette and anything that reads as a modern port; the camera stays third person at the ruled height and lens.
- Graphics presets with an automatic first pick, as here, so his RX 6700 keeps 60 frames (the 23 Sep ruling).

## For stage 1's prompt

Point the look work at this note and its picture as a reference for light, wet ground, haze and procedural wear; judge the three finish pictures against the Hook sheet first and this second. Where stage 1's build cannot reach a quality shown here within its budget, say so in its report rather than lower the ruling.

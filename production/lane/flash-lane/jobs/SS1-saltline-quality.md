# SS1: what Saltline's four graphics levels change, and what each change costs the look

Why: Jafar's question of 16 Dec 10:57 ("saltline has 4 graphics settings (low/medium/high/ultra). is that useful for us? to see how/what changes when the graphics level changes?"). Saltline is the Fable one-shot whose wet port look the build learns from. Its quality presets show which of its techniques carry the look and which are extras it drops first, and they are a ready template for LEDGER's own graphics settings on his PC (an RX 6700, 16.7 ms a frame).

## Read

1. Saltline's source at /home/claude/saltline/saltline.html (someone else's page: study its methods, never copy its code into anything). Its presets (search for `ultra:{name:"ultra"`): render scale, MSAA, shadow map size, texture size, volumetric steps, ambient occlusion, planar reflection, bloom, motion blur, rain density; its URL switches (ao, vol, bloom, mb, post, shot); its automatic drop of quality when the frame time is too high; its soft-shadow taps.
2. production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md, SALTLINE-CODE-NOTE-2026-12-01.md, SALTLINE-SCENE-NOTE-2026-12-12.md and LOOK-RECIPE.md, so you add to them rather than repeat them.

## Work

1. A table of the four presets, every knob, and what each knob does in the code (one line each, with the code's own numbers).
2. Open the page locally in Playwright's Chromium (a file:// URL or a local static server; no network), at 1280 by 720, at each of the four levels (find how the page picks its level: a URL parameter, a menu or its settings object), at the same three views each time: the page's opening view, a wet street view and a view across the water (pick views the page itself offers, the same for all levels). Let each settle as long as the page needs. Save the 12 frames as JPEG under 500 KB (about 1280 px wide) in lane/frames/, named level-view.jpg. Look at every frame yourself with the Read tool.
3. For each step down (ultra to high, high to medium, medium to low): what you see change, view by view, and which knob causes it; which loss hurts the look most and which is barely visible. Measure each level's frame time on this machine (it draws in software, so give ratios against ultra, not milliseconds).
4. Write lane/SALTLINE-QUALITY-NOTE.md: the table, the frames named, the step-down findings, the ratios, and a short "for LEDGER" section: the knobs that carry the look (keep them at every level), the ones to drop first on a slower card, and how Saltline's automatic drop works, as a template for LEDGER's own settings. Plain words, British spelling, no em dashes, no italics.

Done: the note and the 12 frames written, lane/REPORT.md listing them. No game code changes in this job.

# Notes: BLUEPRINT-05, How it looks and sounds (read whole, 846 lines)

## What it is about
People, motion, places, light, sound, voices, music, camera, effects, art direction, Unreal craft budgets (5.11) and the browser look taken from Saltline (5.12).

## Rules everything hangs on
- Header (22 Dec): read "Hook sheet" as the four look pictures (sun, grey, night, inside); read grime as wear: "old and worn, never filthy". No fog weather; thin chimney smoke allowed.
- Gate: visuals judged against the Hook sheet and KCD2 frames, yes only for 2026-grade work. Photographs win on shape and material; measured values and Hook sheet on colour (24 Nov).
- Grey is the base; bright spells of low autumn sun after rain (chance 0.5) and on dry days (0.4), 60 to 180 game minutes, up to two a day. A key scene never sets the weather; radio forecasts always right.
- One wetness value drives look, hearing and who is out. Damage stays until mended; blood lasts a day dry or an hour of rain.
- Night: lamp pools with darkness between, never one orange wash; near-black share at most 0.45; 5 m disc round Frank above 0.05.
- Exposure pin 4.0 day, 0.4 night; adaptation may darken, never brighten.
- Camera: third person, 3.1 m back, 86 degrees; Frank's back view judged.
- No thinking sound; reply within 2 s, later becomes a written line (Unreal build 2.02 s).
- Music only from sources in the world; no score in stage 1; never combat music.
- Frame: 16.7 ms median, 25 ms worst, never over 33.3 ms on RX 6700 at 3440 by 1440.

## Counts of authored things
- Faces: 4 frozen (Ron, Sheila, Darren, Frank), 11 to cast from sheets. Bodies: 4 (Rocco, Sam, Lena, Frank L1), no crowd bodies.
- Frank: 3 outfits plus a dark night coat (coat 15, jacket 45, overcoat 90 pounds).
- Sound: 38 standards (SND-01 to 38), 127 sound kinds, 97 cloud-week files (46 CC0 recordings), 40 footstep files, at least 7 surfaces, 3 shoe kinds, 8 room kinds, 12 mixes (4 hour states by 3 weathers), 20 church bell strokes.
- Voices: 23 cast voices; named Sheila p267, Ron p227, Darren p286, Agar p226, dispatcher p280; 9 uncast on one page; 2 new radio voices; 6 street-reaction voices.
- Music: 10 to 12 instrumentals for stage 1.
- Animation: 6 two-body can-you moves (not yet named); 5 to 8 idles per kind.
- Kits: shopfront kit, sash window, terrace carcass, 7 fronts gated. Kit variety: at least 15 distinct meshes a front, 30 to 45 a house family.
- Crowd dressing pool: about 10 tops, 8 bottoms, 6 coats, 6 hats, 5 shoes, 4 to 8 colourways.
- Crowd: parade 12 to 20 busy, 5 to 10 18:00 to 22:00, 2 to 5 after; measured floor 6; one frame 4 to 10.

## Most leaned on
5.4.1 (day, sky, weather), 5.3.3 (wet street), 5.4.2 (night), 5.3.2 (materials), 5.10 (look reference), light-weather.json.

## How parts work together
- Post chain order: bloom, exposure, white balance and grade, tone map, split toning, vignette, chromatic aberration, FXAA/sharpen/dither.
- Look work order: 5.12.1, .2, .3, .4, .5, then .8; .6 and .7 hold the frame. Mirror only from the night view. LEDGER data wins over note values. Every number in a data file.
- Sound carries the town's eyes: footsteps, broken glass, forced doors are heard by reach; rain cuts noise reach.
- Knowing shows on a ladder (notice, watch, comment, avoid, refuse, confront) before any line; a told version never shows above a seen one.
- Proof: three finish pictures (grey day, bright spell after rain, night). Owner's ear is the final sound check after stage 1.

## AAA bar
KCD2 frames for all visuals except clothes (clothes: their floor; principals on 2026 bar against KCD2; passers-by at 8 m). Craft bands: low end KCD2, high end Mafia: The Old Country. Loudness -23 LUFS, peak -1 dBTP. No reference figure yet for DESIGN §17 sound parts.

## Browser or Unreal
| Aspect | What the text says each can reach | Must be made again |
|---|---|---|
| Faces, bodies, hair, clothes | Marked Unreal-only; MetaHuman, strands, Kiln garments. GV2 height/build in browser stage 1, Unreal "expensive" | Browser proportions are not the Unreal look, which waits on more bodies |
| Animation (walk, fight, idles, mouths, reactions) | Unreal-only (motion matching, Epic audio mouths, MetaHuman Animator); test says melee drills in Unreal match the browser | Clips and faces are Unreal work; no fight animation exists |
| Building kits, props | Unreal-only, Kiln; triangle budgets written for Unreal | Not said |
| Materials, wear | Browser: 5.12.5 (baked recipes, vertex grime, occlusion) | Unreal: concept (vertex paint, decals, material functions); bake once in browser, save pictures and import; occlusion Unreal's own |
| Wetness | Browser: 5.12.1 shader patch | Unreal: concept; material function, same four numbers, same wetness value |
| Puddles, reflections | Browser: mask, ladder, ripples, planar mirror | Unreal: concept for mask, ladder, ripples; mirror code does not carry |
| Rain | Browser: instanced quads | Unreal: concept (Niagara, same rules) |
| Shadows | Browser: PCSS, box following Frank | Code does not carry; Unreal's own |
| Exposure, grade | Browser: full chain; colour_grade numbers shared | Unreal: concept; split tone baked to a LUT from browser grade; bloom, adaptation, motion blur Unreal's own; Unreal tone map matched to browser pictures |
| Presets, upscaling | Browser: four presets, own upscaler, dynamic resolution | Code does not carry; Unreal keeps fixed 55 per cent |
| Air, lamp scatter | Browser: raymarch | Unreal: concept (Volumetric Fog), no-fog ruling |
| Weather, bright spell rules | "rules and numbers carry as data" | Picture code only |
| Sound | Built on the browser prototype (audio.js, LEDGER.mix(), headless Chrome audio untried); prototype lacks surface/shoe footsteps, doorway echo, has a generated score to be removed | Not said for Unreal |
| Voices, radio | Unreal-only marking on 5.6.1 and 5.6.2; made on his PC, handed back by BUILD-METHOD 4.13; stage 1 radio plays in browser | Not said |
| Camera | Unreal-only marking; street row measured in packaged game | Not said |

## Contradictions noticed
- Header says grime reads as wear; 5.3.2 and 5.12.5 still say grime.
- 5.5.3 names sound states early 05:30 to 08:00, but the reference caps mention "day" and "none at night" while 5.5.3 Prep gives evening caps 2 and 2.
- 5.4.3 says depth of field was to be built early; 5.12.2 has it off in browser.
- 5.11.4 parked car row (25,000 background, 40,000 Frank's) differs from 5.11.2's "parked car up to 40,000".
- 5.12 rain "about 1,403 sunshine hours" vs grey base: no conflict stated.
- 5.1.4 cites Marvelous and Kiln; clothes "only loose parts simulated".
- Gaps the text names: crowd variety rules; camera re-centre wording; late live reply form; sound direction, above/below, walls dulling; car damage sound.

# B. The place and the machine: what LEDGER already has (22 December 2026, checked)

How to read this:
- Numbers are measured by us unless marked. No opinions, no web search.
- "The driving run" is the one-session rebuild on his PC, started 21 December about 22:42 (C:\Users\Jafar\driving), read only through the advisor's notes. No record says it has ended or that he has played it. "The hourly build" is the browser game on stage-1-build.
- His rule of 22 December: all work happens in the browser until the prototype is done.
- PR/ means production/research/, BP/ production/lane/blueprint/. Files are on branch lane-2026-11 unless marked: [S] stage-1-build, [W] wip, [L] look-1-exp, [B4f] stage-1-wip/B4f, [R] the private ledger-reading.
- "Look due" means our own files name a newer version or tool after our date.

## 1. The street and buildings of the Hook
- Works today in: browser (hourly build; driving run) and Unreal (one 48 m street).
- Tried: Unreal, 23 Sep to 17 Nov: seven shop fronts. Browser: Quay Street from the map (9 Dec), detailed (15 Dec); a new block in the driving run.
- Came out: first shop 10.5 hours, later 3 to 4.5, design extra. Our note, 7 Nov: "would not pass in a 2026 game"; he said keep going. Driving run, 22 Dec: "Visually its amazing" (seen, not played).
- Stands: map and photographs set the shapes. Scripts build fronts, windows, doors, lamps, railings (Oct).
- Do not repeat: seven windows before one passed, all failed (4 Oct); solid-leaf trees; chips as geometry.
- Never tested: a second street on the driving block; the full Hook with people.
- Last looked: 22 Dec; look due: no.
- Where: [S] data/map.json; production/cloud-week/kit/; PR/playbook/ENVIRONMENT-2026-11-08.md; [W] PR/lane/details-catalogue/CATALOGUE.md (small details, ranked)

## 2. Light, weather, wet ground and night
- Works today in: browser (grey day, thin rain; wet streets and night only on [L]) and Unreal (wet day, night).
- Tried: Unreal: sky at 41% strength mended (8 Oct), wet ground in two layers (29 Oct), readable night (4 Nov). Browser: light (10 Dec); wet streets failed; a Fable pass, all weathers (15 Dec).
- Came out: Unreal night: near-black fell from 66 to 45%. Fable pass: agreed 15 Dec, not merged; five of nine views lost to the target street (grey: 5.0 against 6.0).
- Stands: grey base, rain, lamp pools, no fog; bright spells more often (2 Dec); day half a stop brighter, no grain (15 Dec). RULINGS is behind on the last two.
- Do not repeat: one even water film; saturated fill light.
- Never tested: dry weather in Unreal; night in the driving run.
- Last looked: 15 Dec; look due: yes, HARROW's light (21 Dec).
- Where: PR/street-wear/WET-GROUND-METHOD-2026-10-29.md; [L] BP/look/LOOK-1/HANDOFF.md

## 3. Rooms and interiors
- Works today in: browser and Unreal, Mickey's office only (Unreal also: shop rooms as pictures behind glass).
- Tried: Unreal, 4 Oct to 8 Nov. Browser: the office, with Sheila (9 Dec).
- Came out: passed packaged 4 Nov; on 9 Nov the camera still entered its walls. Rita's window: "the best thing on the page" (2 Oct).
- Stands: every room built by script from kits; 64 written as data, one drawn. The room camera (1.2 m, 78 degrees) is a placeholder copied from Mafia's files, which his rules bar; a measured one is owed (24 Nov), like talk and running.
- Do not repeat: judging at the editor's picture level (26 Oct); passing a room only a test switch shows (7 Nov).
- Never tested: a room in the driving run; his verdict on any browser room.
- Last looked: 9 Nov; look due: no.
- Where: [S] data/rooms.json, data/tune.json; PR/third-person-camera-interiors/ (method, 1 Oct); PR/office-camera/

## 4. Textures, scans, image-to-3D and other ways of making objects
- Works today in: browser (painted in code; photo scans in the driving run) and Unreal (scans). Image-to-3D: paper only.
- Tried: Poly Haven scans (from 23 Sep); two texture tools (10 to 11 Nov); a scanned crate, about 4 hours (12 Nov); brick (16 Nov).
- Came out: drawn brick lost to the scan; bricks cut from a scan passed. Our own wear beat both tools.
- Stands: nothing marked no-AI except Epic's own. Image-to-3D is for volume, once single props hold us up (22 Sep); lab test allowed (19 Nov).
- Do not repeat: automatic edge wear (looks like piping); imports without reading the log; TRELLIS (needs NVIDIA, 1 Sep); Hunyuan3D (licence).
- Never tested: TRELLIS.2 on his AMD card, first on one bollard.
- Last looked: 17 Nov; look due: yes, Megascans free again and usable outside Unreal (found 22 Dec).
- Where: PR/texture-pipeline/VERDICT-2026-11-11.md; production/lane/IMAGE-TO-3D-CHECKS-2026-11-17.md; PR/street-checks/N16-4-BRICK-PHOTO-2026-11-16.md

## 5. The look target, version by version
- Works today in: pictures only.
- 22 Sep: the Hook sheet; the Unreal street against it, 2 Oct: "not ready to judge".
- 11 Dec: four browser versions: "absolute shit vs saltline" (a Fable-made page).
- 14 Dec: Fable's one-shot street became the target (judges 7 to 8 of 10).
- 22 Dec: Gemini's Hook "ok"; OpenAI's "look like shit"; pictures of play "saints row or gta?", "even worse"; relit pair "we're close"; six places "ugliness is leaking in again".
- Stands (22 Dec 09:30): four pictures: sun, grey, night, inside. Fargo and Peaky Blinders; worn, never filthy.
- Compared once by eye with the driving run (22 Dec): browner, one hour of day, no night.
- Do not repeat: asking for soot and damp; letting OpenAI draw (it only relights).
- Never tested: the four judged blind against a running game.
- Last looked: 22 Dec; look due: no.
- Where: [R] concept-look-2026-12-22/README.md; [S] BP/look/F01-fable-quay-street/JUDGING.md

## 6. Cars and driving
- Works today in: browser only (hourly build's yard; driving run).
- Tried: Unreal: outlines only (17 Nov). Browser: Quay Run, three rounds (to 18 Nov); the driving yard (17 to 20 Dec); the driving run.
- Came out: GTA V's camera: 6.3 m behind, 78 degrees (17 Dec). GTA VI's speeds failed twice (21 Nov). His play, 21 Dec: "I dont like it at all", ten faults in five minutes. Driving run's eleventh test player (22 Dec): hangs on walls, rolls back.
- Stands: slower cars, crashes matter (21 Dec); a car never kills. RULINGS still holds quicker targets.
- Watch: the driving run shows an arrow, ground mark and corner map (RULINGS forbid them) and a mechanic not in canon.
- Do not repeat: passing on scripts alone: 63 sessions, 48 hours.
- Never tested: his drive in the new build.
- Last looked: 22 Dec; look due: no.
- Where: production/lane/advisor/driving-oneshot-2026-12-21/README.md; PR/lane/FEEL-TARGETS-DRIVING-2026-11-17.md, CAR-NOISE-ANCHORS-2026-11-18.md; [S] BP/quay-run/

## 7. Camera and controls
- Works today in: browser and Unreal.
- Tried: Unreal: camera picked by him from pictures (28 to 29 Oct). Browser: pad layout from the reference games (7 Dec), every menu by pad (20 Dec).
- Came out: 3.1 m back, feet in frame, 86 degrees; then his browser pick, 18 Dec: 79 walking, about 78 in the car. His pad works on the artifact page (20 Dec).
- Stands: use on Cross; sprint only while L3 is held (21 Dec); right stick turns the car camera. RULINGS still says 86. Held sprint is built on [B4f], parked unchecked, not merged (22 Dec); the main build still toggles.
- Do not repeat: steering that snaps on release (19 Nov); Sheila hidden behind his head in talk (29 Oct).
- Never tested: the fight layout in his hands; measured talk, running and room cameras.
- Last looked: 17 Dec; look due: no.
- Where: [S] data/tune.json, data/verbs.json; BP/controls/; production/specs/camera.json

## 8. Sound and music
- Works today in: browser (made in code) and Unreal (footsteps, crowd lines). Radio and music: paper only.
- Tried: footsteps (30 Sep; trainers, though Frank wears boots since 30 Oct); 97 effects cut from 46 CC0 recordings (12 Oct); radio script and music tool, Stable Audio Open (8 Dec).
- Came out: the 97: day -36.6, night -40.3, rain -33.5 LUFS (loudness), all on target, heard by nobody. New street sound (Flash, none of the 97) failed its check 22 Dec 18:33: old sounds play over new.
- Stands: CC0 only; music from places, never in a fight; no score in stage 1; gear changes heard (2 Dec).
- Do not repeat: two failed footstep sets (30 Sep); MusicGen (licence).
- Never tested: the 97 in a game; music on his card. The build knows the 97 since 15 December, but no road brings sound files into the browser build yet (checked 22 December).
- Last looked: 8 Dec; look due: no.
- Where: production/cloud-week/sound/NOTES.md; BP/SOUND-PLAN.md; PR/lane/MUSIC-TOOL-2026-12-08.md; branch pc2/radio-fold (223 radio items, not merged)

## 9. Speed and memory
- Works today in: browser and Unreal, measured apart.
- Tried: Unreal packaged walks (Oct to 14 Dec); two browser readings on his card.
- Came out: Unreal, 14 Dec, 3440 x 1440: 60.5 frames a second, worst 23.5 ms, but 664 of 1,500 late; card memory peak 6.6 GB, over our 5.65 line. About 100 MB a street-length without people (17 Nov). Browser: 11.5 ms (18 Nov, 2298 x 1252); driving run's own measure, 22 Dec: 98% of frames in time at 1920 x 1080, sixteen walkers.
- Stands: 60 at 3440 x 1440, never under 30; newer prompts ask 1920 x 1080.
- Do not repeat: live captures for shop glass (46.8 ms).
- Never tested on his PC: browser memory (one cloud reading, 2.2 GB, 16 Dec); the hourly build's street.
- Last looked: 22 Dec; look due: yes for Unreal only (5.9, 10 Dec).
- Where: [W] production/d1-probe/ue-perf-verdict.txt; BP/TECH-PLAN.md; PR/frame-headroom/

## 10. Unreal against the browser
- Works today in: both. Only in Unreal: live spoken replies, the office at gate standard. Only in the browser: driving, fist fights. In both: street, wet ground, night, MetaHumans (browser: 22 Dec).
- Tried: Unreal chosen 10 Sep; browser prototype from 17 Nov; Unreal stopped 21 Nov.
- Stands: canon still names Unreal the engine. 22 Dec: an Unreal test "absolutely not" while the prototype is made; the choice waits for his play and the reassessment. Big builds need no artifact page.
- Do not repeat: judging engines by our 13 Dec Unreal picture (older models, short pieces).
- Never tested: the same job in Unreal 5.9 (out 10 Dec); Unreal inside a page; live voice in the browser. Epic's movement sample and garments may only be used in Unreal.
- Last looked: 22 Dec; look due: no.
- Where: PR/lane/UNREAL-IN-THE-BROWSER-2026-12-22.md, REASSESSMENT-PREP-2026-12-22.md; canon.md

## 11. Other tools for making things
- Works today in: browser work: Blender by script, Gemini draws, OpenAI relights (22 Dec), Fable one-shots (88 minutes, 14 Dec).
- Set aside: Loomwright streets, blocks without a look (13 Nov); MaterialCraft and TextureCraft (11 Nov); Houdini cloth, worse than Marvelous (12 Nov); Cascadeur (12 Nov); HumanMotionCraft (13 Nov).
- DeepSeek Flash: 0 of 6 physics, car and camera steps (17 Dec); a shooter from Saltline's prompt scored 3 to 6 against 7 to 9 (16 Dec).
- Closed: paid Meshy and Tripo (16 Sep); Claude 3D Builds (21 Dec).
- Never tested: Unreal's town generator on our street; HARROW taken apart (brief, 22 Dec). Humanoit clothes: test running since 22 Dec.
- Last looked: 13 Nov; look due: yes: Unreal 5.9 with Claude in its editor (10 Dec), Humanoit 1.2 (20 Dec), Opus 5.6 (21 Dec).
- Where: PR/tool-tests-2026-11/; RECIPE.md; production/lane/advisor/jobs/SF1-result/RESULT.md; PR/phase5-procedural/

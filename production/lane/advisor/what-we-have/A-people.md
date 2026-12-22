# A. People: what LEDGER already has (22 December 2026, checked)

How to read this:
- [M] measured by us. [C] claimed by a maker, not checked. [P] only planned.
- "Frank" is "Tom" in papers before 24 November. "The driving run" is the build made on his PC on 21 and 22 December (C:\Users\Jafar\driving), read here only through the advisor's notes.
- PR/ means production/research/. Files are on branch lane-2026-11 unless marked: [S] stage-1-build, [W] wip, [B4f] stage-1-wip/B4f. F: and C: are his PC; nothing there was opened.
- "Look due" means: our own files name a newer version or a new tool after our date. No web search was made.

## 1. Everyday movement

**Open now (22 Dec):** work goes on in the browser only, until the prototype is done.
- Usable in the browser: Mixamo; the free Quaternius clips; CMU; Motionsmith's own moves; our motion matching program; Rocketbox.
- Unreal only: the clips of Epic's Game Animation Sample and of Epic's MetaHuman plugin.
- Unsettled: Kimodo (one licence unread), MotionBricks (never tried), movement from film by Epic's plugin (its licence unconfirmed, 9 Nov).

**Last looked:** 18 Nov (all tools), 30 Nov (Kimodo), 22 Dec (MotionBricks). **Another look due:** yes. Kimodo 1.2 (15 Oct) is untried, we ran 1.1; Unreal 5.9 (10 Dec) is new and holds Kimodo and better copying between bodies.

### 1a. Motion matching (the computer picks the best-fitting recorded moment)
- Tried: our own program, July (Unity days), on made-up movement only, never joined to the game. Epic's sample in Unreal, 22 to 26 Oct, about 9 hours.
- Came out [M]: of Epic's 223 clips 134 slide over 3 cm, 70 over 5, worst 31.4. Over 3 cm: turns in motion 82 of 132, starts 17 of 20, stops 15 of 20, loops 5 of 18. The stop slid 13 cm (24 Oct), 10 to 11 after two mends (25 Oct). Stops chosen by foot and distance: second clean, first still 10 to 13. He passed it by eye, 26 Oct. Film, 8 Nov: one shoe creeps 5 cm turning into the run.
- Stands: Frank's walk in Unreal, packaged since 27 Oct.
- Do not repeat: adopting clips unmeasured; judging at ten pictures a second.
- Never tested: ours with real clips; the browser.
- Where: ledger/Assets/Scripts/Core/MotionMatch.cs; PR/sit-and-turn/WALK-2026-10-25.md.

### 1b. Mixamo clips and Epic's MetaHuman plugin clips
- We hold: 62 sorted Mixamo clips (August); the full harvest on his PC.
- Tried: Mixamo Frank in Unreal to 27 Oct; plugin walks on the speakers, 8 Oct to 9 Nov; about thirty Mixamo clips in the driving run.
- Came out [M]: Mixamo, middle / worst (24 Oct, one run): starts 5.4 / 50.6 cm, stops 16.2 / 18.7, turns 23.3 / 50.4, walk 3.2 / 51.6. Plugin: first step 13 to 20, stop 18 to 27 (8 Oct). Packaged, 9 Nov: Darren 10.6 to 17.3 a stride, worst 45.4; Ron worst 18.5. Driving run, 22 Dec, an AI player: legs hold; one arm flies out, back stiff, head still.
- Stands: Mixamo for other poses (3 Oct); no raw files into git (19 Nov).
- Do not repeat: trusting Mixamo's file names (7 Oct).
- Awaited: his verdict on the driving run's walk.
- Where: ledger/Assets/Characters; PR/sit-and-turn/METAHUMAN-ROUTE-2026-10-24.md.

### 1c. The browser game's own walk (Quaternius clips), and stairs
- Tried: the walking lab passed its checks, 16 Dec. He played the Driving yard, 21 Dec.
- Came out: his words on the yard: "animations look like shit". Slip [M], 22 Dec: slow walk 3.0 cm, worst 3.6; walk 2.2, worst 4.1; run unreadable.
- Stands: loops only (walk, jog, sprint); no start, stop or turn clips. Walk 1.6 m/s, slow 0.9, run 5.5. Sprint only while L3 is held (21 Dec). Built, parked and unverified since 22 Dec: held sprint, and solid objects (146 things he could stand inside, now 5 low or overhead).
- Stairs: we own Mixamo clips for up, down and falling. No test on a stair found in any engine; the browser moves him between floors.
- Do not repeat: judging feet on films from before 22 Dec; the legs ran at a sixth of their speed.
- Where: [S] test/oracles/B4f/README.md, src/render/rig.js; [B4f] build/HANDOFF.json.

### 1d. CMU (a university's free library of recorded movement)
- Tried: in Unreal, 17 Nov: sit and get up (143_18, 113_15), start, walk, stop (131_01), on two bodies.
- Came out [M]: the originals slide 2.4 to 13 cm themselves. Copied across, 7.6 to 18.4 cm more; mended, 0.3 to 1.1 more. Third method: 7 of 36 checks fail; knees stay bent on two clips.
- Stands: allowed inside the game since his yes of 12 Nov, never resold. Method kept: hips placed from the hip joints.
- Do not repeat: fixed foot limits (the originals fail them); the 4TU copy (not for sale use).
- Never tested: by eye; the browser. No lean or door clip in it. Our copying script runs in Unreal.
- Where: NOTEBOOK.md, 17 Nov, "Motion onto another skeleton"; PR/ai-video-motion/CMU-RETARGET-METHOD-2026-11-12.md; tools/meshgen/blender/cmu_clips.py.

### 1e. Film turned into movement
- Tried: 9 to 13 Nov: film made by AI on his PC, read by Epic's plugin; one Pexels chair clip.
- Came out [M]: usable: head and neck of a head turn, arm timing of lighting a cigarette. Feet under 2 cm, but knees bent 20 to 35 degrees, hands 12 to 18 cm short of the face. Chair rise failed twice: the man faded out. Pexels rise: the copy never stands up.
- Cost: 3.4 seconds took about 100 minutes of card and 35 to 41 of processor.
- Stands (11 Nov): small gestures only. He never films himself (9 Nov). The tools were deleted 13 Nov, the scripts kept.
- Do not repeat: whole-body moves from one front camera.
- Never tested: starting from a game picture; the browser.
- Where: PR/ai-video-motion/VERDICT-2026-11-11.md, kept-scripts/.

### 1f. Kimodo (NVIDIA: movement from a written sentence)
- Tried: his PC, 30 Nov: three one-man clips (walk, crouch, kneel), then put onto Frank's MetaHuman body in Blender.
- Came out [M]: 14 seconds a clip, 2.6 GB of card. All read as asked, one after rewording. No twisted limb. Slide: walk 2.8 cm, kneel 6.2, crouch 17.1; feet up to 4.5 cm under the floor. Our clean-up brought slide under 0.1. Crouch and kneel did not end upright.
- Stands: planned for the browser (his word, 13 Dec); no new card (30 Nov). NVIDIA's licence allows commercial use and claims no output (read 18 Nov). The Llama 3 text part's licence is unread, so shipping its clips is open.
- Do not repeat: naming a second body in the sentence.
- Never tested: browser, Unreal, two bodies; the cleaned clips on Frank (two tries failed).
- Where [W]: PR/motion-amd/RESULT-STAGE-A-2026-11-30.md, RESULT-STAGE-B-2026-11-30.md.

### 1g. Motionsmith and other tools
- Motionsmith (his tool), 12 to 30 Nov [M]: makes and cleans moves, 1 to 7 seconds each, no graphics card. 23 ready moves on the MetaHuman skeleton: sit, stand up, lean, door, pockets, cigarette, turns, starts, stops. Cut real film's foot slide from 26 cm to 0.5; cannot raise a man who never stood. Never tested: his eye, the browser.
- MotionBricks (NVIDIA, live movement), read 13 and 22 Dec [C]: slides 0.003 m a picture against 0.0008 in real movement; the browser port needs about 0.5 s for 0.6 to 1.9 s. A candidate, 22 Dec.
- ARDY (NVIDIA, live), read 7 Oct: too heavy for his card.
- Out: HY-Motion (24 GB of card; licence bars the EU and UK); Cascadeur (12 Nov, knees bent 11 and 29 degrees); HumanMotionCraft (13 Nov, removed).
- Read only: Rocketbox (417 clips, MIT); BONES-SEED (142,220 recordings, licence unread, 18 Nov).
- Where: PR/tool-tests-2026-11/MOTIONSMITH-ROUND1-2026-11-12.md.

### 1h. Methods and numbers for a good walk
- Why joins slide (8 Oct): feet stand 13 to 27 cm apart where clips meet; the body moves at another speed than the clip; blending on planted feet. Pass test: 3 cm a step, body within 10% of the clip's speed.
- KCD2 (25 Oct, from its files, a guide only): starts and stops for each foot; stop chosen by distance (0.6 to 2.1 m) and stride quarter; turns every 45 degrees.
- Eye (24 Oct): people notice slides of 2 to 3 cm.
- Real men [C, sources read 30 Nov]: step about 0.78 m (0.72 to 0.82), 1.3 to 1.4 m/s.
- Games [M]: GTA V 2.0 steps a second (25 Nov); RDR2 1.8 to 1.9, a lead (30 Nov); Sleeping Dogs jog 4.5, sprint 5.5 m/s (24 Nov); GTA V walk to standing 0.6 to 1.2 s, one stop (17 Dec).
- Where: production/cloud-week/research/1b-walk-without-foot-slide.md; PR/aaa-reference/studies/07-animation.md; [W] PR/lane/measurements/STATUS.md.

## 2. Touching things

**Open now (22 Dec):** the browser only, until the prototype is done.
- Usable in the browser: Mixamo clips (sit, stand up, carry, lift, pick up, lean, push and pushed, handshake); CMU sitting; Motionsmith's sit, lean and door moves; the browser's own box, car and fight poses.
- Unreal only: Epic's bench clips; Epic's two-person matching.
- Unsettled: Kimodo (licence; one body only), MotionBricks (never tried).

**Last looked:** sitting and doors 9 Nov, getting into cars 22 Nov, two bodies 27 Nov. **Another look due:** yes. Unreal 5.9 (10 Dec) adds steps that keep hands and hips right against a body; MotionBricks (read 22 Dec) shows sitting and picking up [C].

### 2a. Sitting and getting up
- Tried: Unreal. Ron with Mixamo clips, 7 to 8 Oct; Frank with Epic's bench clips, 25 Oct to 7 Nov.
- Came out [M]: Ron lands within 0.5 cm in the editor, using the stand-up played backwards; his sit-down was never shown packaged. Frank's hips land 7.9 to 8.9 cm off the seat's point. The foot held in mid-air and the tiptoe slide went on the third go. Epic's clip turns the face 75 degrees down. One or two of ten ways in fit a bench in our office. Packaged, 6 Nov: fast head turn; set aside.
- Stands: Frank sits by default since 7 Nov, faults listed.
- Do not repeat: starting a clip part-way; judging where the body ends instead of film.
- Never tested: chairs; the browser (one seated pose only).
- Where: PR/sit-and-turn/SPOTS-2026-10-28.md, SIT-BOW-2026-10-30.md; production/specs/seats.json.

### 2b. Doors
- Tried: Unreal, 9 and 11 Nov: people made to leave the office by its door, both tries used, never proven packaged. The rule built: a point inside, a point outside, and the walk between them.
- Came out: before it, Ron sat a game day and a half behind a wall, because walks were straight lines (9 Nov).
- We hold: a door move in Motionsmith's set (12 Nov), never judged on a body. CMU has no door clip.
- Reference: KCD2 uses six stages a door, from both sides (28 Oct, from its files, a guide only).
- Do not repeat: straight-line walks through a room.
- Never tested: a hand on a handle, in either engine; the browser.
- Where: PR/office-camera/DOOR-PASSAGE-METHOD-2026-11-09.md, RON-OFFICE-EXIT-2026-11-09.md.

### 2c. Carrying and cars
- Tried: Unreal, 2 Nov: a held bag is stiff to the hand. Browser, his play, 21 Dec: the box vanished once picked up, hands off the wheel; getting out was one jump of 1.98 m [M, 22 Dec].
- Built 22 Dec, parked and unverified: the box in both hands, put down or into the boot; getting in and out as movement. Machine checks pass; no film judged. Made from bent poses: no lift, carry or get-in clips; the car door stays shut.
- Driving run, 22 Dec, an AI player: the box passes through his knees, he gets in "like a plank".
- Reference [M]: GTA VI, door to seated 1 to 2.5 s, about 2 (22 Nov). Our target 1.5 to 2.5; the browser takes 2.0.
- Never tested: his verdict on the driving run.
- Where: [B4f] build/HANDOFF.json, src/boot.js, src/seat.js.

### 2d. Two bodies touching
- Tried: only the browser's fight, 21 and 22 Dec: a hold and a choke.
- Came out (review 21, 22 Dec): in the choke Frank's arm is nowhere near the neck; the choked man falls through Frank's legs.
- Stands [P]: ruling 25 to 27 Nov: the Unreal phase opens with six two-body moves, every route, one judge, against Epic's sample and KCD2. Two are named so far (30 Nov): search a body's coat, unclip something from a man's belt. Both ran with one body only.
- Do not repeat: one arm pose for every hold.
- Never tested: two moving bodies made to meet. Epic's August update has two-person matching [C]; no test found.
- Where: [S] build/REVIEWS/review-21.json; [W] PR/motion-amd/PASS-LINE-2026-11-30.md; production/lane/blueprint/BLUEPRINT-05-looks-sound.md 5.2.7.

## 3. Standing alive

**Last looked:** 8 Nov (idles), 28 Sep (how people look at each other). **Another look due:** no; our files name nothing newer.

### 3a. Idles, breathing, gestures, treading
- Tried: Unreal, 2 Nov: short fidgets over a standing loop. Browser: a stock loop, code breathing, talking hands.
- Came out: his word, 1 Oct, before the fidgets: "people stand stiffly, arms held out". Fidgets [M]: moving in 59 of 60 four-second windows; shop-dummy arms cured by adding only each clip's difference from its first picture. Driving run, 22 Dec: "almost frozen".
- Stands: fidgets every 6 to 14 s, never two people in step.
- Treading against walls: seen on film 5 Nov. Method written 7 Nov (cut the push into the wall, half a day); not found built.
- Do not repeat: whole clips laid over; comparing only first and last picture.
- Never tested: his eye on the fidgets; talk gestures in Unreal.
- Where: PR/natural-idles/NOTE.md; PR/people-alive/ALIVE-PROPOSAL-2026-11-07.md.

### 3b. Looking and reacting
- Tried: Unreal: heads turn to him, 23 Sep; by real people's numbers, 29 Sep; reactions to the smashed window, 1 to 3 Nov. The browser turns heads too.
- Came out: he approved how Sheila looks at him as he passes, 29 Sep. The smash [M], 2 Nov: 12 heads turned, people within 35 m gathered.
- Numbers [read]: strangers look at 10.3 m for 0.48 s, and look away inside 2.4 m.
- Do not repeat: every head turning within 5 m; holding the neck stiff before the look (1 Oct, suspected).
- Never tested: Epic's newer look-at (August).
- Where: ue-probe/Source/LedgerProbe/Public/PersonAnim.h; PR/gaze-and-knowing/; [S] src/render/rig.js.

## 4. Fights

**Last looked:** 7 Dec (other games' films). **Another look due:** no for the numbers; for two bodies see subject 2.

### 4a. The fight itself and his verdict
- Tried: Unity, 28 Jul (numbers lab); browser prototype, 18 Nov; fight core, passed 22 Dec, third attempt, 493 builder minutes.
- Came out [M]: July: mashing won 76%, 15% after retuning, though 31 tests had passed. 18 Nov: every timing in its band, at most two men swinging. 22 Dec review: the opening punch is never seen; see 2d.
- His verdict: none found; no record he was given one to play.
- Stands: his design of 12 Oct (no lock-on, no health bar). Controls shown on screen: his pick of 22 Dec, built and parked the same day [B4f]. The ring (B5) waits for his look at the driving and movement runs.
- Do not repeat: calling a fight good because rule tests pass.
- Where: game-design/combat-design.md; production/lane/blueprint/combat/COMBAT-SYSTEM.md; [S] build/REVIEWS/review-21.json.

### 4b. Fight animation and measuring other games
- Tried: films read 7 Dec (RDR2, Sleeping Dogs, GTA V, The Last of Us II, KCD2).
- Came out [M]: a quick blow lands in about 0.22 s (0.16 to 0.27, four games); warning before a blow 0.4 to 0.7 s (two games); reeling after a string 0.85 to 1.0 s; no picture freeze in two games.
- Stands: in tune.json since 8 Dec, replacing 0.25 to 0.40 of 18 Nov. The heavy blow's 0.7 s is our choice, seen in no game.
- We hold: browser: two punches, a push, two hits, one fall. Mixamo: fifteen fight clips (guard, blocks, punches, stagger, knock-down, get up).
- Do not repeat: Study 14's timings, read from game files (barred 17 Nov).
- Never tested: the animation source test ordered 12 Oct; any fight animation in Unreal.
- Where: [W] PR/feel-footage-2026-12/ROWS-FISTS.md; PR/lane/FEEL-TARGETS-MELEE-2026-11-18.md.

## 5. Bodies and MetaHumans
- **Last looked:** 22 Dec. **Another look due:** no.
- Tried: made by script since 24 Sep; four people (Frank, Ron, Sheila, Darren); moved to the browser in the driving run.
- Came out [M]: Unreal: 0.31 to 0.36 ms each at 3.5 m (undated). Browser, 22 Dec: seven people, about 30,000 triangles, 5 to 9 MB each (Frank 19); sixteen walkers at 60 pictures a second. 33 have export folders on his PC.
- Stands: the characters may be used in any engine (Epic's page, read 21 Dec). Epic's garments and sample clips stay in Unreal; the plugin's hair is unsettled.
- Do not repeat: three spare 178 cm builds, failed three times (29 Sep); assuming a build holds him: until 27 Oct the packaged game lacked his MetaHuman.
- Never tested: crowd bodies, Epic's crowd plugin.
- Where: ledger-v2/research/license-allowlist.md; PR/lane/UNREAL-IN-THE-BROWSER-2026-12-22.md.

## 6. Faces
- **Last looked:** 22 Dec. **Another look due:** no. Read then, untried: an exporter of MetaHuman heads with 51 face shapes for browsers [C].
- Tried: 24 Sep to 8 Oct: Epic's faces changed by script, blind reviewers, his eye.
- Came out: approved: Ron P2, Sheila S4 (29 Sep), Darren S6 (30 Sep), Frank L1 (8 Oct). Frank, 11 Nov: face and hair good. Epic's voice-driven mouths lost both his blind pairs to the loudness mouth, 1 Oct (short sounds). He ruled them in for prepared lines the same day; still off on 5 Oct.
- Stands: frozen. Eleven more approved as text only.
- Do not repeat: blending faces (ten steps, six failed reviews); brow colour by script (7 Oct); judging in the old street's daylight (26 Sep).
- Never tested: voice-driven faces on full lines; speaking faces in the browser (jaw, eyes, blink only).
- Where: RULINGS.md, Faces; tools/ue/speech_faces.py; PR/lip-sync/.

## 7. Hair
- **Last looked:** 18 Nov. **Another look due:** yes: Humanoit (16 Dec) makes strand hair in the browser [C]; Unreal 5.9 is out (10 Dec).
- Tried: Unreal: curls made in Blender (three failures, 29 Sep); strands against flat cards, packaged, 8 Nov; his tool Loomwright, five rounds, 12 to 17 Nov.
- Came out [M]: close up, strands cost 0.16 ms, cards 0.25. Cards showed blotches and helmet hair. Frank's crown stays pale indoors after four tries. Loomwright on Darren: full curls, thin front, hard hairline.
- Stands: strands (his yes, 9 Nov). No hair has passed his list of 3 Nov. Paused since 20 Nov.
- Do not repeat: cards for main people; the sky-light setting; photographing hair at once (it draws after about 60 pictures).
- Never tested: 10 and 25 m; wet; the browser (the driving run's hair is unread).
- Where: PR/hair/HAIR-TEST-RESULT-2026-11-08.md; production/art/hair-2026-09-29/PASS-LIST.md.

## 8. Clothes

**Last looked:** 22 Dec. **Another look due:** yes: Humanoit 1.2 (20 Dec) is newer than all our tests (12 to 20 Nov); his own test of it started 22 Dec, no result found.

### 8a. Garments made (Blender, ready-made, Marvelous Designer)
- Tried: 24 Sep to 20 Nov, for Unreal.
- Came out: his yes, 8 Nov: Ron's and Darren's jumpers pass the floor, as interim. His no, 11 Nov, to Frank's outfit: boots like rubber slippers, jacket no cloth texture, jeans no denim. Three goes at the surfaces failed that day. His jacket's collar failed four goes.
- Stands: 24 garment rows; all 52 Marvelous projects exported 21 Nov; it lapsed 26 Nov.
- Do not repeat: cuffs sewn in the cloth program (three failures); clothes swollen from the skin; hems before shoes; checks outside the game (holes, 29 Oct).
- Cost [M]: drape to game garment about 3 h; an unfinished jacket 6.8 h.
- Never reached: the 2026 bar close up.
- Where: PR/playbook/CLOTHES-2026-11-08.md; production/art/clothing/; .claude/skills/game-garment/SKILL.md.

### 8b. Kiln and his other tools
- Kiln (clothes from patterns), 13 to 20 Nov [M]: no cloth through the body on single garments; jumper 143 s against Marvelous's 124; Marvelous looked better close up (16 Nov). Its finish line: 0 of 6 (19 Nov). Ron's trousers, the one found on packaged film, failed 20 Nov: skin at the hem in 158 of 169 pictures. Pleats: 0 of 16 flat.
- Seamshift (refits to another body), 12 Nov [M]: 0.8 s; clean on a jumper, not on layers.
- Failed 12 Nov: MetaTailor, Houdini cloth. Epic's resizing: only for a crowd test later (his pick, 11 Nov).
- Stands: paused until after stage 3 (30 Nov).
- Never tested: any Kiln garment in the browser.
- Where: PR/tool-tests-2026-11/KILN-PARITY-LIST-2026-11-16.md, SEAMSHIFT-ROUND1-2026-11-12.md; [W] DECISIONS.md, 19 to 20 Nov.

### 8c. The bar in force, the browser's clothes, Humanoit
- Bar: passers-by judged at eight metres; main people at talking distance beside KCD2 pictures (3 Oct, 19 Nov). Plain, 1990, no trainers, no holes, nobody stiff. Clothes on people are his to approve.
- Movement and clothes: a pose outside what clothes were fitted for tears them; a leg-crossing turn stretched shorts to the shin (2 Nov).
- Browser game: clothes cut from the body by code; trousers through the coat (21 Dec), mended and parked [B4f], unverified.
- Driving run: one night, by script, from the autumn's garments: six outfits, 25 looks. They hold at about four metres; closer: gaps behind collars, shreds, a shiny patch, a bulging jumper (22 Dec).
- Humanoit (free) [C]: seen only on young women; no man or thick coat.
- Never tested: moving cloth in the browser.
- Where: RULINGS.md, Clothes; production/lane/advisor/clothes-test-2026-12-22/.

## 9. Passers-by and crowds
- **Last looked:** 18 Nov. **Another look due:** yes, Unreal only: 5.9 is final (10 Dec).
- Tried: Unreal: Mixamo stand-ins, 23 Sep; ten street lengths, 16 and 17 Nov. Browser: box-figure page, 8 Dec; the driving run.
- Came out [M]: packaged, no people: nine extra street lengths cost 0.2 ms, about 100 MB each. Editor, 20 walkers, 16 Nov: 17.9 to 19.3 ms a picture. Browser, 22 Dec: sixteen MetaHumans at 60 a second. Busy views in KCD2 and RDR2: middle 6 people (24 Nov).
- Stands: one person approved before twenty (30 Sep); vary clothes before faces. The crowd step (C1) is held since 22 Dec.
- Do not repeat: one fixed speed whatever the feet do; people vanishing in view.
- Never tested: his order of 30 Sep (0, 5, 10, 20 people, packaged).
- Where: PR/townspeople-animation/; build/notes/SCOUT-crowd.md (pc2/crowd-scout); PR/street-scale-test/.

## Where files disagree (the later one is right unless said)

### About movement
1. Epic's sample outside Unreal: our rule says no (allowlist entry 8, 30 Sep); our note of 1 Oct read "Standard License" on its listing. The rule stands.
2. Kimodo "never yet fitted" (13 and 22 Dec) against stage B, 30 Nov [W], which did it. Stage B is right.
3. Kimodo's needs: about 17 GB (7 Oct) against 2.6 GB on his card (30 Nov, measured).
4. Stage B's text fails all three raw clips on the floor; its table passes the kneel.
5. Epic's bench clips: "no sitting clips" (9 Nov) searched for "Sit"; they are named "bench", used since 28 Oct.
6. FINDINGS.md says nobody sits and the slide is unmeasured since 22 Oct; both out of date.
7. Two video judges saw gliding (21 Dec); the measure of 22 Dec found at most 4.1 cm.
8. Sprint: a toggle in the verb book; held only by his word (21 Dec).

### About people and the street
9. MetaHumans outside Unreal: "Unreal-only" (3 Oct; THIRD-PARTY.md, BLUEPRINT-05, the allowlist on [S] and [W]) against "any engine" (allowlist on lane-2026-11, 21 Dec).
10. Sheila's face: approved S4 has short dark hair and no spectacles; her casting sheet asks for a greying set and spectacles (5 Oct). His pick stands.
11. Prepared lines' mouths: ruled voice-driven (1 Oct) against the blind picks of that morning. The ruling stands.
12. Real street counts: one file of 25 Nov says none could be read; its companion holds 1986 counts for 15 streets.
13. Bodies: BLUEPRINT-05 says four exist; 33 have export folders (22 Dec).
14. Fight controls: none in the main build; built on [B4f], 22 Dec.
15. Last Unreal review of one person walking, sitting and turning, 9 Nov: NOT MET, though Frank's walk and the turns passed by eye.

## For a movement run in the browser

**Ours to use as it is**
- Clips: 62 Mixamo (ledger/Assets/Characters; harvest C:\Users\Jafar\ledger-mixamo); Kimodo's walk, crouch, kneel on Frank (F:/LedgerTools/tool-dev/runs/kimodo-amd-2026-11-30/stageb, not cleared to ship); Motionsmith (F:/LedgerTools/tool-dev/motionsmith); CMU sit and walk (F:/LedgerTools/game-inputs/cmu-2026-11-17-cm).
- Bodies and walk: Frank and six people, C:\Users\Jafar\driving (game/src/loco.js, tools/frank).
- Code: ledger/Assets/Scripts/Core/MotionMatch.cs; box, car seat and solid objects on stage-1-wip/B4f (src/boot.js, seat.js, render/standing.js).
- Measuring: harness/playtest/footslip.mjs, film.mjs (stage-1-build); tools/clip-motion.py; PR/sit-and-turn/metahuman-route-2026-10-24/runs/clip_feet_all.py (needs Unreal).
- Numbers: part 1h.
- Film of real people: links in PR/ai-video-motion/STOCK-FOOTAGE-2026-11-09.md; Pexels 6615631 checked (walks in, sits, whole body).

**Traps and what they cost**
- Adopting clips before measuring their feet: about 9 hours (22 to 26 Oct).
- A faulty foot measure: 3.5 hours of wrong numbers (22 Oct).
- Holding a foot to hide a 27 cm gap between clips: six tries, one night (8 Oct).
- Mixamo files carry no true rest pose; a seated man lay in mid-air: two tries (7 Oct).
- Hips placed by bone, not by hip joint: about 4 hours (17 Nov).
- Film at ten pictures a second, or with slowed legs: a false pass (25 Oct), false faults (21 Dec).
- Numbers passing what the eye fails: the sit, three goes (25 to 30 Oct).
- Good legs under a stiff back, arms and head: the driving run's fault (22 Dec).

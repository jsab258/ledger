# B: People (movement, touch, cloth, skin and hair, speech, falling)

27 December 2026, begun 12:22:51 UTC. Grades: **[O]** opened by me (file or page named), **[S]** only a search summary, **[W]** the maker's own word. "Est." = my estimate, with how I got it. No figure below was measured on an RX 6700 unless it says so.

## 0. First: recorded movement a sold game may use, fetched or fetchable today

Licence texts opened. Lengths, speeds and foot slide measured by me from the files. Folders are under `/tmp/claude-0/s/189439606188/scratchpad/src/B/`.

| Set | Where, version | Terms | What is in it | Skeleton | From here? |
|---|---|---|---|---|---|
| **JLPM motion matching take** (small, by far the cleanest) | github.com/JLPM22/MotionMatching 35fc8ee, `com.jlpm.motionmatching/Samples~/Examples/Animations/BVH/jl_motionMatching_hd.txt` | MIT for the whole project, no other owner named for the recording [O LICENSE, README 106-108] | one take of 5.0 min made for motion matching: 33 starts, 33 stops, 59 sharp turns, walk, a little running | 23 joints, no fingers, 60 a second, cm | Yes. On disk: `jlpm-data/` |
| **100STYLE** (reachable since today) | huggingface.co/datasets/seu-zuxing/100STYLE-SOMA (3 Dec 2026) and codepawl/100style-glb (25 Dec 2026) | CC BY 4.0, credit "The 100STYLE Dataset - Ian Mason" [O both cards; also orangeduck/100style-retarget LICENSE.txt] | 810 clips, 18.8 h, ONE performer in 100 manners: forwards, backwards, sideways, run, idle, start-stop-turn takes. Useful for a street: Old, Heavyset, HandsInPockets, ArmsFolded, WalkingStick, Limp, Rushed, Angry, Depressed, Proud, SwingShoulders | SOMA 77 joints as BVH (the skeleton Kimodo and MotionBricks use), or 23 joints as GLB, one file a clip. No recorded fingers | Yes, no account. 94 files, 437 MB, on disk: `100style-soma/bvh/` |
| **CMU, as BVH** | github.com/una-dinosauria/cmu-mocap 09a07f5 | READMEFIRST.txt [O]: "free for use in research and commercial projects worldwide". CMU's site, as quoted in a catalogue I opened: may go into sold products, "may not resell this data directly, even in converted form", so ship it baked into our own format | 2,548 clips. I fetched 951; folder 105 is a copy of 091, so 889 different clips, **3.3 h, 33 people** (my first message said 3.55 h: too high). Walks, turns, slopes, steps, stairs (113_19, 113_20, 114_07 to 09, 143_17), start and stop (104, 143), sit, push, punch, lie down and get up; **53 takes of two people, 4.3 min** (my first version said 40: wrong) | 31 joints, no fingers, 120 a second, first frame an added T-pose, 1 unit = 5.644 cm | Yes. On disk: `cmu-una/data/` |
| **Microsoft Rocketbox** | github.com/microsoft/Microsoft-Rocketbox 0943055 | MIT [O LICENSE.md] | 471 clips, 122 min, a man's and a woman's set: walk and run start, stop and loop, turns of 60 to 180, **sit down and stand up at chair and at table from three sides**, knock, try a door, documents, telephone, 74 idles, 100 talking and listening gestures. Loops short (0.7 to 1.5 s). README does not say how they were made | 3ds Max Biped, 125 nodes with fingers and face, 30 a second | Yes, 1.4 GB. On disk: `rocketbox/` |
| **O3DE motion matching set** | github.com/o3de/o3de c72d584, `Gems/MotionMatching/Assets/Animations` | Apache-2.0 or MIT [O LICENSE.txt, gem.json] | 22 long takes recorded FOR this: walk, stop, turn, pivots, free roaming, pushes, jog, run, crouch | not opened | **No**, file store refused. On his PC: `git lfs pull -I "Gems/MotionMatching/**"` |
| **Mesh2Motion** | github.com/Mesh2Motion/mesh2motion-app 342da14 | CC0 [O] | about 220 short clips, mostly made by hand | 66 joints with fingers | Yes, 16 MB. On disk: `mesh2motion/` |

**How clean and how fast** (planted toe under 3 cm high and slower than 25 cm a second, only while walking; my measure, not the project's):

| | slide a step, middle value | steps over 3 cm | minutes at 1.3 to 1.9 m/s | starts / stops / turns |
|---|---|---|---|---|
| JLPM | **0.9 cm** | **1 %** | 0.5 | 33 / 33 / 59 |
| 100STYLE Neutral start-stop-turn | 1.7 | 15 % | 0.2 | 19 / 19 / 54 |
| 100STYLE Neutral forwards | 2.8 | 43 % | 0.0 | 9 / 9 / 33 |
| 100STYLE Rushed (two takes) | 1.8 | 3 % | 0.9 | 23 / 23 / 104 |
| 100STYLE Angry (two takes) | 1.9 | 13 % | 1.0 | 20 / 20 / 97 |
| CMU 143 | 1.4 | 4 % | 0.6 | 47 / 45 / 50 |
| CMU 008 (straight walks) | 1.8 | 5 % | 0.4 | 0 / 0 / 0 |
| CMU 035 | 1.9 | 8 % | 0.1 | 10 / 10 / 28 |
| CMU 104 | 1.9 | 25 % | 0.7 | 45 / 46 / 132 |
| CMU 069 (one man, all directions) | 2.3 | 30 % | 0.0 | 186 / 154 / 231 |
| CMU 018, 022 (two people) | 1.4, 1.3 | 4 %, 5 % | 0.0 | |

**Two warnings that change the plan.** (1) The free recordings are mostly SLOW: of the 198 minutes of CMU I measured, only 1.9 are at 1.5 to 1.8 m/s and none above 5 m/s; 100STYLE's plain walk has a middle speed of 0.8 m/s and its plain "run" 1.35; of the manners I measured only Rushed (1.7) and Angry (1.5) walk at our pace, and none runs at 5.5. Our walk is 1.6 m/s, our run 5.5 m/s. Rocketbox has both as short loops (walks 0.7 to 1.53 m/s, "fast" 1.50 man and 1.53 woman; runs 2.7 to 3.2, "fast" 5.4). The rest must come from JLPM, Rushed, Angry, CMU 007, 008, 016, 104, 143 and Mixamo, or be stretched. (2) Every set except perhaps JLPM needs a foot lock.

**Two people, CMU** (same clip number in both folders = the same moment, equal lengths, checked): 018 with 019: shake hands 01, 02; A pulls B, B resists 03, 04; pulls by the elbow 05, 06; takes B by the arm on a busy pavement 07; quarrel 10, 11; A sits, B joins 12. 020 with 021: link arms and walk 02, 03. 022 with 023: pulls up a sitting man 01, 02; hand on shoulder 04 to 07; A stumbles into B 12; passes a drink 13; arm wrestling 17; threatens with a stool 20; keys and wallet thrown and caught 22 to 25. Not there: a driver pulled out of a car, a push across a table, a fist fight of two.

Not for a sold game: LaFAN1 (NC-ND [O]), Bandai Namco (NC [O]), AI4Animation and Meta's ai4animationpy (NC [O]), Unity Kinematica demo (only inside Unity [O]), Ready Player Me (only on their avatars [O]). BONES-SEED (144 h, 522 people): the page wants an account, so not opened.

## 1. What matters most: does Unreal close movement and touch for us?

**Walking: yes, the clips. Not the method.** Epic's Game Animation Sample holds clips nobody else gives away in that number and made for this use. The method (motion matching) is open code outside, also in JavaScript.

**Touch between two people: the same work in both.** Epic's pack has three kinds of two-person contact, shove, tackle and takedown, and one piece of furniture, a bench. By file names in a public copy of the 5.8 pack [O, ThiagoUriel/GASP-Refactored 4468c18, a fork of Anaylan's; names only]: 8 shove (four directions, a clip for each of the two), 16 tackle, 24 takedown, 14 bench. None for handing over, a table, holding an arm, a car door, a conversation, stairs. The tool that lines two people up is marked Experimental (`MotionMatchMulti`, 5.8 notes [O]).

**The weak point of Epic's gift is its terms for US.** The Fab page is quoted as "Allows usage with AI: No" (in a catalogue, 13 October, and in a forum question, 24 December [O]; the Fab page itself I could not open). The forum question is ours word for word: may an AI coding assistant work in a project that holds this pack, and look at pictures of it? **No answer from Epic yet** (forums.unrealengine.com/t/2887463, one post). Our rulings had the pack out for this reason on 3 October and back in on 13 October. Before Unreal is chosen FOR these clips, that must be settled.

| | Ready in Unreal | Outside Unreal | To be made in both |
|---|---|---|---|
| Clips | walk, run, sprint, crouch, jump in all directions, starts, stops, pivots, slopes; about 1,900 files in the 5.8 copy; Epic says "over 500" [S] | the list above, 24 h in all, slower, uneven, needs cleaning | our people's own manners; stairs; everything two people do |
| Method | Pose Search, production ready since 5.4 [O 5.4 notes]; debugger; foot placement; retargeter | @hackbuild/motion-match, orangeduck's reference code (both MIT) | tuning on our bodies: Epic's walk slides on them too (134 of 223 clips over 3 cm, our own count) |
| Touch | lining up of clip pairs, motion warping, full body IK, Control Rig | CMU pairs, two-bone and FABRIK IK, contact record; Rocketbox for sitting at a table | each touch, one by one |
| Being hit | joint motors that hold a pose; 18 get-up clips [O names] | Jolt sample code; clips to find | when who falls how |
| Terms | only in Unreal (our ruling); "no AI" mark | MIT, CC BY, CC0, CMU | |

**What he, without programming, gets from Unreal's editor here:** he can watch, stop, scrub and compare clips and see why one was chosen (Rewind Debugger). He does not get touches: posing two bodies is an animator's craft. The free plugin AnimBench (MIT, for 5.8, github.com/realchrisparker/AnimBench ed17a7d [O README]) puts two characters on one timeline and lets an AI agent pose, key, check and export; that helps the sessions, not him. **It can be used as a workshop only:** clips we make there from CMU recordings are ours and go into any engine (my reading; have the terms checked).

**So:** touch is no reason for Unreal. Walking is one, but only if the "no AI" question is answered yes.

## 2. The games that set the bar

| Game | What is known | Grade |
|---|---|---|
| Red Dead Redemption 2 (own engine) | 300,000 animations, 1,200 actors, 2,200 days of recording | [S], press on one interview |
| The Last of Us Part II (own engine) | motion matching for walking, climbing, melee and cover (GDC 2021) | [S], no numbers found |
| Kingdom Come: Deliverance II (CryEngine) | base PS5 60 a second from about 1080p to 1440p; its film director calls the capture studio "quite modest" | [S]; no clip counts found |
| For Honor (own engine) | motion matching shown at GDC | [S], no numbers |
| Fortnite (Unreal) | motion matching on all 100 players and the other characters, on all platforms; no cost given | [O], Epic's 5.4 notes |
| **Indiana Jones and the Great Circle** (own engine, from id Tech 7) | hair of single strands as the only human hair, 60 a second on every machine: all hair together 1.95 ms on a base PS5 at 1800p (section B4) | **[O]**, the makers' slides |
| The Witcher 4 demonstration (Unreal 5.6) | base PS5, 60 a second with ray tracing; "not gameplay footage" | [S] |
| Hellblade II (Unreal) | 30 a second on Xbox; one player with our processor and an RX 6800 XT: 50 at 1440p, High | [S], a forum user |
| Mafia: The Old Country (Unreal) | an RX 6700 XT needs upscaling for 60 at the highest setting | [S] |
| inZOI (Unreal) | nothing usable found | |

The bar in everyday touch is held by own engines with years of capture, not by Unreal. I found no source showing an Unreal game with better ordinary walking and touch than RDR2 (2018); that is a gap in my search as much as a finding.

## B1. Walking, starting, stopping, turning, stairs, being pushed

**1 Unreal gives.** Motion matching with several search modes (brute force, PCA tree, VP tree [O motion matching page]). Cost measured by a developer in 5.7 on Epic's sample: 0.25 ms to choose the pose, 0.50 ms processor work in all a person, 0.14 ms on the main thread; machine not named [O, forum 2721152, 10 May 2026]. 5.9 (December 2026): the whole animation system rebuilt as "Unreal Animation Framework", Experimental [O 5.9 notes]. Learned movement: AnimGen, a plugin trained on one's own clips; its author says about 5 min of recording a style, less works worse, and chores or idling are "definitely" not its strength. **A user with a Radeon RX 6800 XT could not start the training (1 October); Epic was "looking into this" on 13 October** [O, forum 2743773]. Mover: still on its way out of Experimental [O 5.8 notes]. Shipped: Fortnite, all 100 players and the other characters, all platforms [O 5.4 notes]; no cost given there.

**2 Best outside.**
- **@hackbuild/motion-match 0.1.3** (npm, 29 Nov 2026; hackbuild/hackbuild-motion 2984981) [O source]: MIT; Rust as a 65 kB browser module; matches future path, feet and hip speed; blends without a seam; sister packages for foot lock (`ContactLock`), hip drop, retargeting. Takes plain arrays, so any skeleton. Shown only with made-up gaits, never with recordings. No speed given. This corrects X-GAPS ("nothing found").
- **orangeduck/Motion-Matching** 57b7250 [O]: MIT code, the reference, compiles for the browser; its data is LaFAN1, not for sale.
- **MotionBricks** (NVlabs 54fc563, 23 Oct 2026) [O]: code Apache-2.0, weights NVIDIA Open Model Agreement, sale allowed. Fills movement between poses. RTX 4090: 2.5 ms a request, 1.3 ms in half precision. In the browser: 43 to 77 ms a go on an Apple Mac (takahirox b3e359c), 0.5 s on one processor thread (repalash 0dfe192), each go giving 0.6 to 1.9 s of movement. No AMD figure. Says itself it does not ensure safe contact.

**3 A player notices** feet that skate, a man who slides round instead of stepping round, and 119 people who all walk alike. The last one is where 100STYLE helps and Epic's pack does not.

**4 How we close it: write it, with free parts.** Database: JLPM first, then 100STYLE manners, the clean CMU folders, Rocketbox for the fast ends; matcher as above; our own foot lock. Est. 60 to 90 session hours to a walk better than today's, half of it cleaning clips. Processor est. 0.4 to 0.8 ms a picture for 20 people (9,000 poses x 27 numbers = 243,000 sums a search, about 0.15 ms; each person searches 10 times a second, so 3 searches a picture), plus about 0.02 ms a person for IK. Memory est. 12 MB an hour of recording for the search numbers, 26 MB for the poses (30 a second, 30 joints of 8 bytes). Stairs: Epic has none either; foot IK on the steps, clips from CMU 113, 114, 143.

**5 Smallest test on his PC.** JLPM take on our man, matcher in Chrome, stick control, 10 hours. Pass: 95 % of planted steps slide under 1 cm by the project's measure; stick to first step under 150 ms; 20 people under 2 ms processor time; at least 12 of 16 fresh judges prefer it to today's walk, and at least 8 of 16 do not prefer Epic's walk on the same path.

**6 How sure.** High that code and data are free. Middle on the look: nobody has shown this matcher with real recordings. A failed test would move me to Epic's clips.

**7 Not named by us.** Speed: our 1.6 m/s is brisk; people stroll at 1.3 to 1.4, and recordings follow that. A slower everyday walk would open far more free data. That is his to decide.

## B2. Two people touching, hands on things

**1 Unreal gives.** Lining up of recorded pairs (Pose Search Interaction, `MotionMatchMulti`: Experimental, 5.8 notes [O]), motion warping, full body IK, Control Rig, Physics Control. Clips: the kinds in section 1. Moving them onto MetaHumans is not free of trouble: hooked wrists in 5.8, a cure found by users after ten days [O, forum 2837097]. No shipped Unreal game found that shows a hand-over or arm hold in free play.

**2 Best outside.**
- **CMU pairs** (section 0): real contact, both people recorded at once, free.
- **handcraft** (kevintngo, af2c578, 16 Dec 2026) [O README, LICENSE]: MIT, 64 hand movements at 60 a second, both hands (grips, lifts, passing), GLB and Blender file, fits its fingers onto another rig in the browser.
- **conceptual-smooth-rigging** (gokayfem 82c346f) [O `references/interaction.md`]: the clearest written method: one record for each touch; one path for the object, two arm goals; hand-over only after the giver lets go; the hold itself never blended. **No licence file**, so learn from it, do not copy.
- Learned two-person movement: nothing found with code and weights for sale. RoCoCo (arXiv 2612.02450) is a paper [O abstract].

**3 A player notices** at once: a gap between hand and object, a hand through a sleeve, two people starting at different moments. From 3.1 m behind, 1 cm is not seen, 3 cm is (est.).

**4 How we close it: make each touch, same in both engines.** Per touch: the recorded pair where there is one, then one contact record, two IK goals, body moved before the arm when out of reach, finger layer from handcraft. Hand over: 022/023_13. Hold by the arm: 018/019_05 to 07. Sit at a table: Rocketbox. Push across a table: Rocketbox sitting, one path for the object, two hands. Fist fight: Mixamo and Kimodo a man at a time, joined by the record. Driver out of a car: no recording anywhere; split into grab, pull, stumble (018/019_03 and 05, 022/023_12) and cut hard on the grab. Est. 25 h for the frame (records, IK, approach, exit), then 4 to 8 h a touch; six touches 50 to 75 h. Under 0.1 ms a pair (est.: two two-bone solves and a blend).

**5 Smallest test.** Hand-over with 022 and 023 clip 13 on two of our people, 12 hours. Pass: palm to object under 1 cm in the hold; nobody's hand more than 1 cm inside anything; both start within 50 ms; works at 0.8 to 1.4 m apart; 12 of 16 judges find no fault in the first look.

**6 How sure.** High that the pack has no ready clips for our list (as far as file names tell). Middle on the hours: no touch has been finished by us in either engine.

**7 Not named by us.** Clothes at the point of touch: a hand on a sleeve needs the sleeve pressed in; neither side has it ready. And who yields: the other must lean or step, or the push looks like air.

## B3. Cloth on a walking person

**1 Unreal gives.** Chaos Cloth "production ready" since 5.8, round trip with Marvelous Designer and CLO [O 5.8 notes]; Control Rig Dynamics, a light point solver for clothes and hair, "5x" faster than the older one [W, 5.8 notes]; ML Deformer, learned folds: Epic's early figure under 0.05 ms on the card and 0.1 ms on the processor, 1 MB, on a console; a flesh model 0.29 ms and 18.7 MB on PS5 [S]. It needs 5,000 to 25,000 simulated poses from another program, files of 50 to 100 GB [O ML Deformer page]. 5.9: repairs only [O]. Live cloth cost: 0.35 to 5 ms a garment in scattered posts [S]; I found no table from Epic and no shipped game with a figure.

**2 Best outside.**
- **NeDO-Web-Sim** (scottstts c212dd2, 22 Dec 2026; npm nedo-web-sim) [O source, results]: Apache-2.0, learned cloth solver on the card in the browser, beside three.js. Apple M5: 2,100 to 2,900 points about 2 to 3 ms a step, 3 to 5 steps a picture. No AMD figure.
- **tinyNeDO** (wrong-nebula 4add69b) [O]: Apache-2.0, 27 KB, also Vulkan; Intel Lunar Lake 3 to 6 ms for 2,300 points.
- **lace-glove** (Qwinty f3c77ba) [O LICENSE: MIT]: recorded cloth and recorded light in the browser, 445,000 triangles, about 100 a second on an RTX 3060 laptop: our own way, shown by someone else.
- Learned folds for one garment in research, UNIC (arXiv 2603.25580, table 2 [O]): 5.5 ms for a 3,000-point shirt, 24 ms for a large robe, on an RTX 3090: too dear.

**3 A player notices** a jacket that slides like rubber, or a stiff board; not whether folds are recorded or live.

**4 How we close it: keep recorded folds for all; add live cloth for one at most.** Recorded folds beat our earlier jacket already. Their cost on the RX 6700 has never been measured (est. under 0.2 ms for 38,700 triangles; the "3 ms" in our own files is an allowance, not a measurement). Live NeDO only for the nearest person's coat or skirt: est. 6 to 12 ms on the RX 6700 at 5 steps (from the M5 figures, assuming similar raw speed), too dear today; at 1,000 points and 3 steps perhaps 2 to 3 ms. With motion matching the walk no longer repeats, so folds must be stored by pose, not by clip: est. 30 h.

**5 Smallest test.** NeDO-Web-Sim's own torso case on his PC in Chrome, 3 hours. Pass: 2,000 points under 3 ms a picture while the game's picture runs; else drop live cloth.

**6 How sure.** High on recorded folds, low on NeDO's speed on AMD (no one has published one).

**7 Not named by us.** Recorded folds are tied to clips: every new movement source in B1 makes new cloth work.

## B4. Skin, hair, eyes

**The bar, from a shipped game that is not Unreal: Indiana Jones and the Great Circle** [O, the makers' slides, SIGGRAPH 2025]. Strands are its only human hair, at a strict 60 a second. An average shot, all hair together, nothing hidden by overlap with other work:

| | Xbox Series S, 1080p | Xbox Series X, 1800p | **PS5, 1800p** | PS5 Pro, 2160p |
|---|---|---|---|---|
| movement and skinning | 0.66 ms | 0.50 | **0.50** | 0.43 |
| sorting out and drawing | 0.71 | 0.64 | **0.63** | 0.52 |
| light and putting into the picture | 1.02 | 0.80 | **0.81** | 0.69 |
| all | 2.39 | 1.94 | **1.95** | 1.64 |

Their limit was about 2 ms for a dozen people, some of them close. At most 65,000 strands a head (32,000 on weak machines). Memory 131 MB on the weak machine, about 160 on the strong ones, plus 10 to 30 MB for each head of hair. The PS5 is the nearest thing to his card: same AMD generation, same number of compute units (from memory of the data sheets, not opened), and 1800p has 16 % more pixels than his screen.

**1 Unreal gives.** Epic's own table for a MetaHuman [O, dev.epicgames.com, platform and LOD specifications]: best level 24,000 head points, 713 face joints, 669 face shapes, 30,500 body points, **50,000 hairs and 10,000 facial hairs**; second level 25,000 hairs; from the third level **cards** (10,000 points, then 3,000, 1,500), then a mesh of 500. For crowds Epic turns all strands into cards (MetaHuman Crowds page [O], Experimental). Cards are not free either: one studio saw over 2 ms on the card for some 50 card heads until Epic's engineer had them switch off skinning [O, forum 2691281]. Strands: 9.6 ms for one head, 42 for five on an RTX 4070 at 1080p, a hair seller's test [S]; 9 to 13 ms for one close MetaHuman with strand physics on an RTX 5080 (Rim3D, `docs/design/hair-physics.md`, pull request 421 [O]). Our own Unreal: 0.31 to 0.36 ms a MetaHuman at 3.5 m. 300 MetaHumans in a user's test: 72 a second, face curves cost more than skin [O, forum 2729288; machine not in the text].

**2 Best outside.** Our own man (ahead of our MetaHuman with all 32 judges in stills, 94,000 hairs, 10 ms very near) is the best I know of in a browser.
- **How Indiana Jones got there** [O slides; no code given out]: they began where we stand, 11 ms for two heads on a Series X. What helped: no triangles, a compute program draws each piece of strand itself; the strands of a head lie in random order, so a distant head simply draws fewer and thicker ones, with no second model; never more than 2,000 pieces in a tile of 64 x 64 pixels and 2 million in all. Their words: "Software rasterizer is the right choice for hair rendering"; hair that moves well still costs too much.
- **tuft-three** (britonbaker 52da7d7, 26 Dec 2026) [O README, `src/gpu/hair-draw.mjs`]: MIT, needs three.js 0.188 and WebGPU. Single hairs that move, with proper hair light and the same fewer-and-thicker trick, but drawn as thin triangles. A head with braids and 43,627 fine hairs: 120 a second (its cap) on an RTX 3080 Ti at 1280 x 800 [W].

Other useful parts: **threejs-hair-shader** (creategamecharacters f0d6cf0 [O]), MIT, card hair for our renderer and the newer one; **mesh-2-hair** (vibegameengine 7024f03 [O]), MIT, turns a sculpted head into strands or cards, in the browser; **Meta MHR** f03a9bf [O LICENSE: Apache-2.0], 7 detail levels, 72 face expressions; **google/GNM** 69a73d4 [O] Apache-2.0, head and since 21 December a body preview. Jolt has a strand simulation, "still in development" [O Hair.h].

**3 A player notices** hair that shimmers or changes when he steps closer, and dead eyes; at 3.1 m he will hardly tell 25,000 hairs from 94,000 (est.).

**4 How we close it: write it, in two steps.**
- *Now, in WebGL 2:* Epic's ladder. Nearest one: 50,000 to 60,000 hairs, in random order; next two or three: 25,000, thicker; the rest: cards fixed to the head; beyond 10 m a small mesh. Est. for our man 10 ms down to 5 to 6 with 55,000 hairs very near, and under 2 at 3.1 m with 25,000, where his head covers about a twentieth of the pixels; twenty card heads about 1 ms. 40 h. Memory: 60,000 hairs of 16 points about 15 MB.
- *The real cure:* draw strands by compute, as that game does. Est. about 2 ms for the dozen nearest (their PS5 figure, see above). **WebGL 2 has no compute programs, so this needs WebGPU or a program of our own.** WebGPU has the 32-bit atomic writes it rests on, and Chrome has had subgroups, which bring the last part of the speed, since February 2025 [O developer.chrome.com]. I found nobody who has done it in a browser. Est. 80 to 120 h.

**5 Smallest test.** Our man at four levels, eight people, his PC at 3440x1440, 8 hours. Pass: nearest under 4 ms at conversation distance; eight together under 6 ms; 12 of 16 judges miss the switch. If the move to WebGPU is being weighed, a second one: 65,000 strands of one head drawn by compute, no light, 20 hours. Pass: under 1.5 ms at conversation distance.

**6 How sure.** High that strands for a dozen people fit into about 2 ms on this class of card, since a sold game does it. Middle on our ladder's cost. Low that we reach the 2 ms in a browser: nobody has shown it.

**7 Not named by us.** Face curves on the processor: in that 300-person test they, not the skin, were the limit. Give far faces no expressions.

## B5. Faces that speak

**1 Unreal gives.** MetaHuman Animator from video, depth or sound; in 5.9 every step can be run by an AI agent or Python [O 5.9 notes]. From live sound it works in the editor, on the graphics card [O real-time animation page]; in a finished game it is "not yet directly supported", and for speech made by a machine Epic's staff advise writing one's own sound source in C++ against the real-time interface, Windows only (31 October 2025, about 5.7 [O, forum 2680349]). The 5.8 and 5.9 notes say nothing newer. So: possible in Unreal, but work, not a gift. Paid plugins do it too [S]. 5.8 adds a learned joint-only face rig that is cheaper on the processor [O]. No shipped game found whose faces are driven live from sound.

**2 Best outside.**
- **callable-lipsync** (callabledev 08a9b3c, 12 Dec 2026; npm and PyPI) [O LICENSE, NOTICE, README]: **Apache-2.0, models inside the package, no account.** Sound in, 51 ARKit weights out: lips, cheeks, brows, blinks, gaze, head. Both sizes together about 21 MB. Lips need 0.16 s of sound ahead, head turns in time with the words 0.64 s. In the browser, in its own thread, for each 40 ms of speech: 8 ms of one processor core with 0.16 s ahead, 6 ms with 0.64 s, the small one 2 ms [W]. Maker's own table [W]: closes the lips on p, b, m in 93 % (real people 92 %, NVIDIA's 96 to 98 %); overall error 0.68, where NVIDIA's Audio2Face scores 1.00 and so does a face that never moves. Trained on English. Its ready-made browser part fetches the model from a public server unless told otherwise: point it at our own files.
- **NVIDIA Audio2Face-3D**: tools MIT, weights NVIDIA Open Model License, "ready for commercial/non-commercial use" [O model card v3.0, 180 million values], but its runtime needs an NVIDIA card [O SDK]. Not for the RX 6700.
- **OpenFaceFX** (7333dc2) [O LICENSE: MIT]: from sound plus text, offline; for prepared lines.

**3 A player notices** lips that stay open on "b" and "m", and eyes that do not move while someone speaks.

**4 How we close it: take it.** callable-lipsync for live and prepared lines alike; our work is 51 face shapes on our people (MHR's 72 expressions mapped to them; the MakeHuman women the same). Est. 20 to 30 h. Adds 0.16 s (0.32 as delivered) to the 2.8 s before the first sound, nothing where the voice is ahead of its playing. No card time. One speaker takes 20 % of one core (small one 5 %), by the maker's figures.

**5 Smallest test.** Our man says ten lines of the game live, 8 hours. Pass: lips within 40 ms of the sound; closed on at least 90 % of p, b, m; no picture lost; the owner and 12 of 16 judges prefer it to today's loudness mouths.

**6 How sure.** High on terms, middle on speed on his processor and on the look: the maker's numbers, not mine.

**7 Not named by us.** Listening: the same model also moves the listener's face [W]. Our town needs that as much as talking.

## B6. Falling and being hit

**1 Unreal gives.** Ready in the 5.8 sample: joint motors that hold a pose, shoves and tackles that turn into a fall, get-ups chosen by how the body lies (18 get-up clips: from back, front and both sides into standing, crouching, walking, running or a roll [O names]; described also in forum 2838620 [O]). Here Unreal is ahead of anything ready outside, under the same "no AI" question. No shipped game found with a cost figure.

**2 Best outside.**
- **JoltPhysics.js 1.1.2** (jrouwe 9ff0665, 23 Dec 2026) [O `Examples/rig/powered_rig.html`]: MIT; every step reads a clip and calls `DriveToPoseUsingMotors`; a body and clips from Horizon Zero Dawn come with it under MIT [O Examples/assets/LICENSE]; test with them, do not ship them. A held-up, pushable body in the browser, as working sample code.
- **Box3D** (erincatto 804557e, 15 Dec 2026) [O `shared/human.c` 371 to 526]: MIT, C; a human with springs and motors in each joint. Rapier (475caa3, Apache-2.0) has joint motors and ragdoll tests by file name.
- **@hackbuild/humanoid 0.8.0** [O]: MIT code, a learned balance controller in the browser that steps to catch a shove; 102 MB, a robot's body, licence of the weights not opened. MimicKit (Apache-2.0 [O LICENSE]) trains such controllers, in NVIDIA's simulators.

**3 A player notices** a body that goes limp like a sack, and one that snaps upright.

**4 How we close it: take Jolt, write the change-over.** Hit: motors weak for 0.3 s, back to the clip. Fall: motors down to a tenth, then a get-up clip chosen by lying on front or back (CMU 113_08, 114_02, 114_11; Mixamo). Est. 30 to 40 h. Est. 0.1 to 0.2 ms a falling body (15 parts, in the browser; I found no published figure).

**5 Smallest test.** Jolt's sample with our man in place of theirs, shoved from four sides, 10 hours. Pass: no joint past its limit, nothing over 1 cm into the ground, walking again within 1.5 s after a light shove, under 0.3 ms.

**6 How sure.** High that the code works, middle on the get-ups.

**7 Not named by us.** The shove that does not fell: a man who takes one step back and stays up. It is the commonest contact in a street. By file names Epic's pack does not hold it (its shoves are called "ragdoll"); O3DE's set has a take called Pushes1, unseen.

## Found on the way, for the whole question

- Someone runs Epic's 5.8 sample inside a browser tab (WebAssembly and WebGPU), closed source; on a small Intel laptop at 1920x1011, 1.2 GB memory, no picture rate given for it [O, forum 2838620, 8 Oct 2026].
- MetaHuman in other engines: Epic's own pages disagree. The MetaHuman page says any engine; the content licence says acquired MetaHuman content is "UE-Only" (both quoted in the catalogue TMHSDigital/Free-Game-Dev-Assets 7731a93, read there on 13 Oct 2026; I did not open Epic's pages). We have decided; worth one reading at the source.
- three.js 0.188.0 is out (21 Dec 2026, npm).
- ArndRosemeier/Actors 225c6ed (MIT, 25 Dec 2026) [O README]: MakeHuman people in three.js that load all 2,548 CMU clips, three detail levels, clothes that follow the body. The nearest thing to our women's pipeline, working today.

## Could not open

Epic's Fab page for the sample; the sample itself (only its file names); the AnimGen lesson (empty without a browser); GDC talks; O3DE's clips; BONES-SEED's licence. Hugging Face slowed this machine down after about 100 quick files and sends some through a host this session refuses, so two 100STYLE files are missing (StartStop_FW, Old_FW). I found no frame-time figures for hair or people in any shipped Unreal game (Indiana Jones, which has them, is not Unreal), and no AMD figure for MotionBricks, NeDO or callable-lipsync.

## Sources

| Link | Date | Grade | Proves |
|---|---|---|---|
| github.com/JLPM22/MotionMatching 35fc8ee | 24 Apr 2026 | O | MIT; 5.0 min of clean recorded movement |
| huggingface.co/datasets/seu-zuxing/100STYLE-SOMA | 3 Dec 2026 | O | CC BY 4.0, 810 clips, 18.8 h, open download |
| huggingface.co/datasets/codepawl/100style-glb | 25 Dec 2026 | O | same data as GLB, 23 joints |
| github.com/una-dinosauria/cmu-mocap 09a07f5 | 2015 | O | terms, clip list, two-person takes |
| github.com/microsoft/Microsoft-Rocketbox 0943055 | 2 Oct 2022 | O | MIT; 471 clips |
| github.com/o3de/o3de c72d584 | 25 Dec 2026 | O | licence and names of the 22 takes |
| github.com/Mesh2Motion/mesh2motion-app 342da14 | 2026 | O | CC0 clips |
| github.com/ThiagoUriel/GASP-Refactored 4468c18 (fork of Anaylan's) | 2 Nov 2026 | O (names) | what Epic's 5.8 pack holds and lacks |
| github.com/realchrisparker/AnimBench ed17a7d | 9 Dec 2026 | O (README) | two people on one timeline in Unreal, usable by an agent |
| dev.epicgames.com, Unreal 5.9 release notes | read 27 Dec 2026 | O | animation framework Experimental; agents drive MetaHuman Animator; no cloth or hair news |
| dev.epicgames.com, Unreal 5.8 release notes | read 27 Dec 2026 | O | cloth production ready; MotionMatchMulti Experimental; crowds |
| dev.epicgames.com, Motion Matching; Game Animation Sample; ML Deformer | read 27 Dec 2026 | O | search modes; what the sample is; training needs |
| dev.epicgames.com/documentation/en-us/metahuman/platform-support-and-lod-specifications-for-metahumans | read 27 Dec 2026 | O | the table of levels, hairs and joints |
| dev.epicgames.com, MetaHuman Crowds in Unreal Engine | read 27 Dec 2026 | O | strands become cards in crowds |
| forums.unrealengine.com/t/2721152 | 10 May 2026 | O | motion matching 0.25 and 0.50 ms a person |
| forums.unrealengine.com/t/2887463 | 24 Dec 2026 | O | "no AI" question on the sample, unanswered |
| forums.unrealengine.com/t/2743773 | 14 Aug to 13 Oct 2026 | O | AnimGen: 5 min a style; fails to train on a Radeon |
| forums.unrealengine.com/t/2691281 | Nov to Dec 2025 | O | 50 card heads over 2 ms, and the cure |
| forums.unrealengine.com/t/2729288 | 1 Aug 2026 | O | 300 MetaHumans, face curves the limit |
| forums.unrealengine.com/t/2838620 | 8 Oct 2026 | O | the sample in a browser tab |
| forums.unrealengine.com/t/2837097 | 4 to 14 Oct 2026 | O | hooked wrists on MetaHumans, and the cure |
| github.com/TMHSDigital/Free-Game-Dev-Assets 7731a93 | 26 Dec 2026 | O | quotes of Fab, Epic, CMU, Mixamo terms |
| github.com/hackbuild/hackbuild-motion 2984981 | 6 Dec 2026 | O | motion matching in the browser, MIT |
| github.com/orangeduck/Motion-Matching 57b7250 | read 27 Dec 2026 | O | reference code MIT, data not |
| github.com/NVlabs/MotionBricks 54fc563 | 23 Oct 2026 | O | terms; 2.5 ms on RTX 4090 |
| github.com/takahirox/three-motionbricks b3e359c; repalash/three-motionbricks 0dfe192 | 31 Oct 2026 | O | browser speeds, no AMD |
| github.com/kevintngo/handcraft af2c578 | 16 Dec 2026 | O | 64 hand movements, MIT |
| github.com/gokayfem/conceptual-smooth-rigging 82c346f | 2026 | O | method for touches; no licence |
| github.com/scottstts/NeDO-Web-Sim c212dd2; wrong-nebula/tinyNeDO 4add69b; zhojyu/nedo c9134bf | Dec 2026 | O | live learned cloth, terms, speeds |
| github.com/Qwinty/lace-glove-webgpu f3c77ba | 23 Dec 2026 | O | recorded cloth in the browser |
| arXiv 2603.25580 (UNIC); arXiv 2612.02450 (RoCoCo, abstract) | 2026 | O | learned garment cost; two-person generation still a paper |
| github.com/callabledev/callable-lipsync 08a9b3c | 12 Dec 2026 | O, numbers W | live speech to face, terms, speed |
| huggingface.co/nvidia/Audio2Face-3D-v3.0; github.com/NVIDIA/Audio2Face-3D-SDK 1ca0f02 | 2025 | O | terms; NVIDIA card needed |
| github.com/jrouwe/JoltPhysics.js 9ff0665; JoltPhysics 71ce8f5 | Dec 2026 | O | powered body sample; hair unfinished |
| github.com/erincatto/box3d 804557e; dimforge/rapier 475caa3 | 15 Dec, 10 Oct 2026 | O | human with joint springs, MIT; motors, Apache-2.0 |
| github.com/facebookresearch/MHR f03a9bf; google/GNM 69a73d4 | Dec 2026 | O | Apache-2.0 bodies |
| Rim3D pull request 421, docs/design/hair-physics.md | 20 Nov 2026 | O | one strand head 9 to 13 ms on an RTX 5080 |
| advances.realtimerendering.com/s2025, "Strand-based hair and fur rendering in Indiana Jones and the Great Circle" (S. Kulikov, MachineGames), slides with notes | Aug 2025 | O | strands for all people at 60 a second, 1.95 ms on a PS5; how |
| github.com/britonbaker/tuft-three 52da7d7 | 26 Dec 2026 | O, numbers W | moving single hairs on WebGPU, MIT |
| developer.chrome.com, New in WebGPU 134 | 26 Feb 2025 | O | subgroups are in Chrome |
| dev.epicgames.com, Unreal 5.4 release notes | read 27 Dec 2026 | O | motion matching production ready, on all of Fortnite's characters |
| dev.epicgames.com, Real-Time Animation for MetaHumans; forums.unrealengine.com/t/2680349 | read 27 Dec 2026 | O | live sound to face: ready in the editor, by one's own C++ in a finished game |
| Search summaries for the games table, ML Deformer cost on consoles, AnimGen weights, strand test on RTX 4070 | 27 Dec 2026 | S | nothing by themselves |

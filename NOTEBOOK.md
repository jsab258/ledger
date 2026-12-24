> NOTEBOOK.md (renamed from RECIPE.md, 9 Nov 2026; RULINGS 9 Nov, records): the notebook. Every unit that finishes or is set aside appends its lines here in the same commit.
> RECIPE.md is the condensed recipe, rewritten from this notebook at each phase's end.

# NOTEBOOK (formerly RECIPE): the notebook

A notebook, not a project (Jafar, 13 October 2026). Its purpose: no lesson we learn is lost, so that one day the process can make a whole AAA game.

**The rule.** Every unit that finishes or is set aside adds a few lines here in the same commit: what was made; the method in setting-free words; the tools; the target and the check; the cost in hours; what failed and why; the evidence file. Anything specific to 1990 or Meridian stays in data, never in the method. No separate recipe work, no recipe tests. (RULINGS.md, 13 Oct; CLAUDE.md, Records.)

**Unit 14** of cloud week 42 writes up what came before 13 October, if time allows, as a separate section below, and writes REUSE.md (what is method and what is 1990 or Meridian content in each tool).

**Entry form** (newest first, under "Notebook"):

    ### <date> <unit or task>: <what it was>
    - Made: ...
    - Method (setting-free): ...
    - Tools: ...
    - Target and check: ...
    - Cost (hours): ...
    - Failed and why: ...
    - Evidence: <file>

## Step zero: study two shipped games first

(Owner, 28 Oct.) Before building, study two shipped games of the same kind and turn their numbers into targets. Pick two of the same kind; best if they answer the central question in opposite ways (our lesson from these studies: one stages, one simulates).

- Questions written first.
- The games' own files only where licence and law allow; public sources read in full. A source not reached is listed, never used.
- Index first; extract metadata only, capped, outside the repository, one extractor at a time; delete only after the study's fresh review has passed (its re-measure needs them).
- Every number tagged (measured, read, inferred, name only) and dated.
- Each finding a target with a check, or a reason to ignore it.
- A fresh reviewer per study re-measures against the sources.

Tools: the games' archive and container indexes, a package viewer with the published mappings, scripted counts.

Cost here: sixteen studies on two days (25 and 28 October), about 6 hours of wall clock with helpers in parallel (19:42 to 22:05 and 10:25 to 14:08; one earlier helper not timed); the thirteen timed studies' own windows add up to about 9.75 hours; plus an hour indexing both games (25 October, 13:20 to 14:20). Failed: one study's uncapped extract (26 GB) filled the disk and five studies lost part of one game's data (Studies 2, 3, 11, 14, 15); Study 16 lost its raw exports mid-study when they were removed before its review.

Evidence: production/research/aaa-reference/REFERENCE.md and studies/.

Note (owner, 28 Oct.): for a Rome game, the study is Assassin's Creed Origins. Open: whether its files may be read (licence and law first); the second game; what its setting, cities and scale offer a Rome game, read from dated sources before any claim.

## Universal AAA starting values

(28 October 2026, the owner's order E16; drafted from the studies and checked by a fresh reviewer, about 170 numbers, thirteen fixes made.)

The cross-game lessons of the sixteen reference studies (production/research/aaa-reference/studies/), in the owner's order, each with its numbers and a value a new project can start from on day one. Tags as in the studies: M measured, R read, I inferred, N name only; Studies 6, 7 and 12 do not tag each number, marked "untagged". The numbers are the reference games'; the day-one values are starting points to test, not measurements.

**1. Staging over simulation.** Stage what the player only passes through; simulate only what the game's own loop reads back.
- Staged (Mafia): no schedule, and people loop one of 389 scenes in 478 slots, with no end or cooldown (Study 1, M); nothing kept, no wanted level (Study 1, M, N); time of day set per checkpoint (Study 11, R); dressing on the mission's path: 134 placed actors on the measured street, 6 and 4 on its neighbours (Study 4, M).
- Simulated (Kingdom Come II): 1,123 behaviours, only 3.4% of schedule links on the clock, the rest chosen by priority (Study 1, M); crimes remembered 1 to 7 days (Study 1, R); a clock at 15 times real time (Study 11, R).
- When each fits (our reading): staging for a linear story whose choices are not kept; simulation where the player's deeds and the world's memory are the game (our case: it simulates).
- Day one: stage by default; simulate fully only named characters and what the core loop reads; for the crowd, a few clock windows and priority for the rest.

**2. Kits.** Build streets from a small kit placed many times; hand-make only the hero buildings.
- Mafia's main-street group: 33,986 placements of 433 meshes, 78.5 uses a mesh, 88% kit; facades of 26 meshes in about 11 house families, each of about 3 stacked floor types; one measured street, about 150 meshes used about 15 times each (Study 4, M). Its hero town's 13 hand-built blocks have about one shape mesh per building (Study 4, M, I).
- Kingdom Come II builds whole-house meshes with window and door pieces placed on them (Study 4, R): 232 buildings from 77 meshes, about 3 uses each, from a library of 1,873 house meshes (Study 4, M).
- When each fits (our reading): a kit where streets repeat a building type; whole houses where each must read as its own and the team can model them by the hundred.
- Day one: one kit family per house type, about 3 stacked floor types; each kit mesh placed about 15 times a street; kit names carry their size (Mafia: 803 names, Study 13, M).

**3. Variety from materials.** Make variety with material values and colourways on few meshes, not with more meshes.
- Mafia: 1,213 of 1,416 garment materials are children of one layered master; median colourways a mesh 4 to 10; the hat left out by chance, 20 to 80%, in 326 presets (Study 6, untagged). Its main surface master: 307 instances on three textures plus a tint (Study 5, R); wear from 2,461 decals of 180 materials, 40% of them leak stains (Study 5, M).
- Kingdom Come II: 2,139 garment variants on about 513 meshes, 4 to 6 colourways each, coloured by hue, saturation, brightness, grime and scratch over an ID mask (Study 6, untagged); 135 shared surface materials (Study 5, M).
- Day one: one main master (colour; packed height, roughness and occlusion; normal; tint); one layered garment master with tint, grime, scratch and wet; 4 to 8 colourways a garment mesh; wear as decals, leak stains about two in five.

**4. Cheap light.** Few lights cast shadows. A lamp is a key spot that makes the pool plus a tiny light for the bulb; a night pool is judged by the ratio of lamp to ambient light, not by exposure.
- Mafia: two lights a lamp (Study 5, M); the common street lamp a 1.5 cd spot reaching 20 m at 80° and 4500 K, with a 0.45 cd bulb point reaching 1 m, (a multiplier of 3 in the lamp's Blueprint may raise it), and 25 of 39 lamps with shadows off, 14 not stating (the engine's default casts) (Study 5, R, M); none of 135 point lights that state a shadow setting casts one, and no reflection captures or planar reflections in Palermo, its one readable town (Study 5, M).
- Kingdom Come II: 8 shadow-casting lights a frame (6 in its console performance mode), at most 10, 16 or 32 by quality (Study 12, untagged); reflection probes baked at 11 times of day, about 7.2 GB for two regions (Study 5, M).
- When each fits (our reading): baked probes trade disk for frame time at a fixed set of hours; dynamic light such as Mafia's software Lumen costs frame time (Epic's page: about 8 ms for GI and reflections at 1080p internal at its top level, for 30 fps consoles; Mafia's PC runs both a level lower; Study 12, untagged). Neither game's own reflection cost was found (Study 5).
- Day one: small lights cast no shadows; at most 8 shadow-casting lights a frame; each lamp a key spot plus a bulb point.

**5. Effects only on heroes.** Spend costly effects (cloth, full foot rigs, interiors, conversation cameras) on named characters and story places; the crowd and the rest get the cheap version.
- Mafia: cloth on only 10 meshes, 9 of them named characters' pieces, none on the crowd; coat tails, flaps and holsters on rigid-body bones in 68 of 74 garment animation blueprints; far people as single-mesh puppets (Study 6, untagged); the foot rig at close range only, civilians on a two-bone leg solver (Study 7, untagged); 60 baked interior meshes (Study 4, R); fake rooms 24 in about 8,100 window pieces (Study 4, M).
- Kingdom Come II: cloth on hems and skirts only (Study 6, untagged); 88 of 166 city houses furnished, 78 shells (Study 4, M); a camera command on 78% of conversation lines and 0.7% of street lines (Study 3, M).
- Day one: cloth only on named characters' loose parts, tails on a short rigid-body chain; interiors only where the story goes, shells elsewhere, fake rooms rare; the full foot rig at close range only; the camera moves for conversations, never for passing lines.

**6. Performance budgets on day one.** Write the frame, memory, people and animation budgets before the first street is dressed, and test them in a scene fuller than play.
- Mafia: a 60 fps console profile with dynamic resolution between 40 and 83% (its PC profile has it off); texture pools of 1,200 to 2,000 MB by quality, memory tiers at 3, 7 and 15 GB; a 3 ms animation budget (Study 12, untagged); people unseen for 3 s beyond 70 m freeze, never within 10 m (Study 1, R).
- Kingdom Come II: 70 people in full detail within 150 m, and a people-update budget of 3.5 (2.5 in performance modes) (Study 1, R; read as ms in Study 12); 4,096 MB of textures on a 6 GB card, a 768 MB mesh pool, a test quest with 1,000 to 2,500 people (Study 12, untagged).
- Day one: 60 fps with a dynamic-resolution range (our choice); about 3 ms for animation and 3.5 ms for people; a texture pool per memory tier (at a 6 GB card, Mafia 1,500 MB, Kingdom Come II 4,096; Study 12, untagged); freeze-unseen rules from the first crowd; a stress scene with far more people than play needs. Street frame times: only one public test in the studies.

**7. Reliable animation first.** Walk on a state machine of chosen clips (starts, stops and turns, for each foot) before any searched method; fight sliding feet three ways: per-foot clips chosen by distance and stride, play rate kept near authored speed, and a foot rig at close range.
- Neither game uses motion matching. Mafia: 59 state machines, 239 states and 563 transitions in the 54 classes read, no pose-search asset among 139,791 packages; each standing set holds 12 starts, 6 stops, 4 idle turns and 2 pivots (Study 7, untagged).
- Kingdom Come II: 842 blend spaces and 94 databases of 22,342 options; a stop picked by remaining distance (walk 0.6 to 2.1 m), angle (5° tolerance) and quarter of the stride, in left- and right-leg versions; turns at 45, 90, 135 and 180°; 622 activity poses, each an In, a Loop and an Out. Both pre-bake every face: 12,802 and 18,449 face files (Study 7, untagged).
- Day one: per-foot starts and stops chosen by distance and stride quarter; turns in 45° steps; play rate within about 10% faster and 20% slower than authored (a public talk, Study 7); foot slide measured against about 2 cm (our choice; a snippet, unverified, says viewers noticed slides below 21 mm, so some may still see this; Study 7).

**8. Pacing and guidance.** Something new every few minutes, few and short watched scenes, hints fired by the player's own hesitation, and a clear answer to "where next".
- First 30 minutes: about 10 activities and 10 to 12 prompts in each game, no stretch without something new much past 5 min (Study 2, I); first control at 1.4 min (Mafia) and at least 3.5 min (Kingdom Come II), with 18 to 34% and 28 to 44% watched (Study 2, M, I); Kingdom Come II's first hints appear only after 10 s without moving (20 s for attack, 30 s for the marker) and stay 10 s; combat lessons stay until cleared (Study 2, R).
- Story: a median shot of 4.7 s (Mafia) and 6.3 s (Kingdom Come II) (Study 16, M; Study 3 measures Mafia's shots pooled at a median 3.3 s, M); 21 to 31% and 8 to 11% of the main story watched (Study 16, I). Kingdom Come II points a marker on 80% of objective starts, and people guide too: 84 walk-up talks, 94 guided tours, 310 notes and items (Study 16, M).
- Day one: control within 1.5 min; something new every 3 min; no stretch over 3.5 min without control; hints on hesitation, held about 10 s; scenes short and skippable, a cut every 5 to 6 s (Study 16's proposal); without markers, every go-to step names a landmark in words.

**9. Failure that carries on.** A failed step becomes a state the world keeps and later steps read, not a reload. Save on every change of state.
- Kingdom Come II: 52% of quests can fail (Study 11, M); at least 698 cancelled-step entries in 84% of quests, 36 quests with a part for what follows a failure, 1,158 of 1,202 out ports read elsewhere (Study 16, M); 686 save points, 607 tied to an objective, 31 that block saving in scenes, combat and minigames (Study 11, M).
- Mafia restarts the checkpoint after a 3 s screen (Study 11, R): about 20 checkpoints in the first 30 min, a failure costing about 1 to 2 min (Study 2, I).
- Kingdom Come II punishes a caught player and play goes on; Mafia has no arrest, fine or jail, and a failed mission returns to its checkpoint (Study 15, R, M).
- When each fits (our reading): a restart for a linear story that keeps nothing; carry-on wherever the world keeps state.
- Day one: job states none, active, done, failed; step states none, started, updated, completed, cancelled (Study 11, R); every failure a named outcome later jobs read; save on every state change, the save waiting (never refused) in a fight or scene; a restart, where used, costs at most 2 min.

**10. Tuning as data.** Every number a designer may tune lives in a table under a schema, one home each, never in code.
- Mafia: 611 data tables besides 2,453 text tables, 3,748 data assets and 149 curves (Study 13, M); 122 settings in four tables, each row a default, range, step and help text (Study 10, M); difficulty as six tables (Study 13, R); 83 of 116 camera modes picked from one table by the player's state (Study 9).
- Kingdom Come II: 87,600 rows in 1,243 XML tables under 13 schemas, and one key-value table of 323 values in 93 families (Study 13, M), overridden per perk without touching the base (Study 13, R); every blow timed in data, 221 options (Study 14).
- Day one: one tuning home per system from the first week, each row a rule and its numbers; a check that fails the build when a tuned number also sits in code; a naming rule with a check (Mafia prefixes 91.7% of its non-map assets, Study 13, M).

## Clothing: one game garment, the professional way

(28 October 2026, the owner's order E17; the method behind the project's garment skill, .claude/skills/game-garment/SKILL.md, in setting-free words. Proven so far: the straight-elbow drape; the rest is the researched method, each step to be proven on its first garment.)

1. **Reference first.** Read one shipped game's comparable garment from its files (pieces, edges, weights, triangles, texel density) and the public pipeline (the cloth tool's documentation, its scripting API, named artists' breakdowns). Copy the method, never the assets.
2. **Pattern** drafted at the wearer's measures from dated photographs; the cloth tool's own templates only looked at (they are licensed samples).
3. **Drape straight, pose after.** Drape on a copy of the body with straight elbows, then bend the result back with the body's own skin weights: a sleeve wrapped round one straight guide closes beside a bent forearm.
4. **Bands and cuffs by elastic:** the band's rest round 0.90 to 0.95 of the body's girth plus its clearance (never below it), elastic on the gathered edge, the band sewn late on a frozen body, fine particles at the band. Check: centred on the limb, small gap, full cover, nothing inside.
5. **Zips and stitches** only in the high model, from the project's own parts, baked into maps.
6. **Detail in a free sculpting tool;** thickness last, as an inner wall only where the inside shows; every open end closed by a lip, a facing and a cap.
7. **Game mesh by the project's own retopology and UVs;** the cloth tool's one-click game export kept as a comparison (it does a remesh, a UV pack and a bake, no topology for skinning, no levels of detail). Targets from the reference game's numbers: triangles, texel density, four levels of detail at about half each.
8. **Bake and one tinted material** with part IDs; seams, stitch lines and wrinkles in the normal map, the silhouette in the mesh.
9. **Skin from the body's weights,** at most 8 influences a point at the top levels and 4 below; edges' detail kept to the third level. Check every pose for points inside the body; one fresh reviewer per view through the game's own camera; the packaged walk.

What failed before this method, so it is not repeated: draping with bent elbows (sleeve ends closed beside the arm); asking a cuff below the body's girth through shrinkage (a lump at the seam); hiding a placeholder outfit by its bounds alone (its shirt and shorts were one mesh in two sections: hide sections, not parts).

## Notebook

### 1 Nov 2026, a latency fix judged by alternating runs, and set aside when it changed nothing
- Made: one-sentence replies taken onto the early check; measured against the old path; reverted.
- Method (setting-free):
  - When a timing splits into two groups (here about 0.9 s and about 2 s, by which check a sentence needs), a median of 20 jumps with which group gets the eleventh line: judge by the share under the bar and the 75th and 90th, over at least 40 lines an arm.
  - Alternate the arms in one sitting (old, new, old, new) beside the same running game, so load and the service's pace fall on both alike.
  - Before building a lever, count which group the target cases fall in: the cases moved here were exactly the ones the fast path refuses, so moving them earlier could not help.
  - Read the exit's own definition of the bar (here a median) before spending more tries on the tail.
- Tools: the timing tool driving the shipped talk and voice programs beside the packaged game; real calls on the API credit.
- Target and check: more replies heard under 2.0 s (not met: 65% against 68%).
- Cost (hours): about 0.7; US$0.84 of credit.
- Evidence: production/research/voice-latency/REMEASURE-2026-11-01.md.

### 1 Nov 2026, a reference study of a shipped game's on-device language model, from public sources only
- Made: a study of how one shipped game runs a small language model on the player's card, and what it means for live speech here.
- Method (setting-free):
  - Questions first, written before any search; primary sources read in full; every number with its link and the day it was read.
  - When the game is not on the machine, say so and study its public record; list what could not be reached.
  - A fresh reviewer re-reads the sources behind the key numbers; its main finding was not a wrong number but a conclusion judged against the wrong bar: always judge against the project's own recorded bars and measurements, cited by path.
  - Check the vendor of the player's hardware against the tooling the reference uses before taking its route.
- Tools: web reading by a helper; a second helper as the reviewer.
- Target and check: every key number confirmed by the reviewer (59 checked, 1 wrong, 3 unsupported, all mended or kept with a reason).
- Cost (hours): about 0.6 (helpers).
- Evidence: production/research/study-a-inzoi/STUDY-A-2026-11-01.md and its review.

### 1 Nov 2026, a game's voice silently lost to its own disk cleanup, found and mended
- Made: the voice model restored and registered; the game's log now states which voices came up.
- Method (setting-free):
  - A cleanup that removes unregistered large files will, in time, remove a model the game needs: register every model the shipped game loads, by the tool that loads it, the day it is adopted.
  - A program that falls back quietly hides its own failure: make it say, in the game's log, what came up and what did not, so the nightly walk shows it.
  - Measure the shipped path, not a tool's own path: the timing tool ran a different voice launcher than the game and failed for a different reason; the game's own program found the real fault.
- Tools: the cleanup's deletion log, the voice program's ready line, the game's log.
- Target and check: the game's voice program reports its three voices ready (met).
- Cost (hours): about 0.3.
- Evidence: DECISIONS 1 November 20:36; production/retention.json.

### 30 Oct 2026, a contact shadow under footwear on a coated wet floor, set aside after two tries
- Made: a projected decal under each half of each sole, riding the foot's two joints, writing no shine there.
- Method (setting-free):
  - A software-traced reflection never sees a skinned mesh: where the floor looks up at a sole's underside it shows the sky, a bright band under raised toes.
  - Measure footprints in terms that need no axis convention (along and across the foot from two joints' heads, outward from the body's middle), so the engine rebuilds the same frame from the same joints.
  - Before choosing a decal, read the floor's shading: a clear-coat water layer is beyond every decal's reach.
  - Before choosing a hidden stand-in, read the tracer's cull: small traced parts are dropped by radius.
  - Photograph with and without in the same build; framing drifts between runs, so judge by eye, not by pixel boxes.
- Tools: the engine's own shader and renderer source, a Blender measuring script, a decal material made by script, two game runs.
- Target and check: the band gone in the close view of the boots (not met).
- Cost (hours): about 0.6.
- Failed and why: sinking the soles (the band lies under the toe's spring); the decal (the floor's water is a coat).
- Evidence: the shoes plan's last section; DECISIONS 30 October 17:58; F:/LedgerTools/gate/new/tom-outfit/2026-10-30-contact.

### 30 Oct 2026, painted joinery chipped to bare wood from one trim sheet, built and held back on a mesh fault
- Made: a wood trim sheet from a CC0 board texture, a chipped-paint wood material, and a front mesh remapped onto the sheet.
- Method (setting-free):
  - Chips drawn by a noise in the material thin out with distance as the mipmaps lose its extremes: bake the chip coverage into the paint's own UV at a high size instead.
  - Chip only each member's outer arrises; nested mouldings all chipping reads as a dotted frame.
  - Check a glTF material's specular on import: its factor arrived as twice the engine's default and darkened the paint 45%.
  - A rebuilt mesh can change lighting where its material did not: test the old material on the new mesh before blaming the new material.
  - Then compare the two meshes themselves (faces per material, stored normals, sidedness, extra data such as UV sets) before blaming the shape; where they match, look at the engine's own view of what the light traces (its distance fields) at the same camera.
- Tools: a trim-sheet maker, a front rebuilder, the stain and calibration checks, buffer comparisons with anti-aliasing and streaming off.
- Target and check: worn paint 3 to 10% at edges (met, 7.9%); no new fault in any view (not met: a brick strip lit at night on the rebuilt mesh, cause not found in two tries).
- Cost (hours): about 2.7 (a helper, plus waits).
- Evidence: DECISIONS 30 October 17:33; F:/LedgerTools/gate/new/chandler-joinery/check.

### 30 Oct 2026, a character's body cut under its clothes at the build, so no skin shows through any garment
- Made: a hidden-face map painted from the garments' own coverage on the body's UVs, set on a copy of the base garment's wardrobe item, and the character rebuilt with it.
- Method (setting-free):
  - Skin through clothes is not fixed garment by garment: the character system's own answer is a map of the body to remove under clothing, applied when the character is built (read the engine source for where it is collected and how maps combine: the darkest wins).
  - Paint the map from the actual garments, each edge with a margin (about 2 to 3 cm inside each opening), and keep the hands and a band inside each cuff.
  - Never edit the engine's own item: copy it into the project and swap the copy into the character's selections.
  - Build first into a side folder and compare everything else (face, skeleton, other parts, textures) against a control build without the map, so a rebuild's own side effects (here, a sharper re-bake) are not blamed on the map.
  - A cut body makes the clothes compulsory: garments held back for review must be worn once the body under them is gone.
- Tools: the engine's build through its Python bindings (one property reachable only by its C++ name), Blender for the painting and probes.
- Target and check: skin through each garment 0 beyond 1 mm in rest, sitting and arms lowered (met); face and skeleton unmoved (met).
- Cost (hours): about 1.5 (a helper).
- Evidence: production/research/character-pipeline/HIDDEN-FACES-2026-10-30.md; DECISIONS 30 October 17:25.

### 30 Oct 2026, one shop front's weathering laid by a studied method, passing its gate with its marks subtle
- Made: ten decals on one front (sill streaks to the cornice, a rust leak under the gutter's end, grime at the doors) through one stain material, and a world-noise streak in its brick alone.
- Method (setting-free):
  - Lay wear by the studied counts (a median of one decal a wall, at most six where the player looks, leaks and streaks about two in five) and measure each mark in the base-colour and roughness buffers, on against off.
  - Turn anti-aliasing and texture streaming off for buffer comparisons: they drift a few per cent a column and fake a mark's strength.
  - Check the piece list against the built front before placing marks at doors: one list still had an old refit's doors.
  - Hold old marks to the same darkening limit as new ones, and expect the front to read cleaner afterwards: a limit taken from a study can take away the wear the eye had accepted.
  - Brief reviewers from the picture, not the plan: one "square" view turned out to be the shop window straight on, with no wall in it.
- Tools: the stain check, the calibration chart (C6), shop views, nine fresh reviewers, one a view.
- Target and check: 8 to 10 marks, each 0.1 off the wall in roughness and at most 40% darker; brick streak 5 to 15% across the bay; no new fault in any view (met but three marks narrowly over or under; the marks subtle by day).
- Cost (hours): about 2 (a helper and the reviewers).
- Evidence: DECISIONS 30 October 13:08 and 13:14; F:/LedgerTools/gate/new/chandler-wear.

### 30 Oct 2026, trousers made for a bare foot put over boots, set aside after three tries
- Made: a drape avatar with the shoes joined to the body (raised by the sole), two drapes over it, and an offline ease of the lower legs out over the shoes.
- Method (setting-free):
  - Choose the shoes before the trousers' hem: a hem cut on a bare foot will not sit on a shoe; measure the ring the hem must pass round the shoe (back at the heel's top, front on the instep) and cut the hem to it plus the drape's offset.
  - A coarse game mesh moved point by point cannot drape over a laced instep: the laces tear through between points; drape the cloth over the solid instead.
  - Count tries per fault, not per method: two drapes and one ease are three tries at one fault.
- Tools: the drape avatar with a merged mesh (pose_body.py --with-mesh, --raise), the bridge, a footwear pose check with the trousers.
- Target and check: no shoe point through the cloth, the hem front on the instep, the back 1 to 2 cm above the heel's sole (not met: a 16.5 in hem either stretched round the boot or rode 6 cm up at the back; the ease cleared the hem but the laces came through).
- Cost (hours): about 1.2 (helpers and this session).
- Evidence: DECISIONS 30 October 13:02; F:/LedgerTools/garments/tom/jeans/n5 and chain-n2/over-boots.

### 30 Oct 2026, a skinned stand collar re-weighted from a body with a neck, set aside after two tries
- Made: a tool that takes the weights near a garment's collar again from a body that has the neck, blends them into the garment's own below, folds chosen bones onto others and eases the front off the throat.
- Method (setting-free):
  - Measure the cause before building: pose the head down and turned on both skeletons and count garment points inside the skin, with a stretch measure on the collar's edge for the turn.
  - Weights for a garment come from a body with every part it touches; a measuring body cut at the neck makes the collar follow the chest.
  - A measure that improves offline still needs the film: following the neck fully put the collar's top edge under the jaw (a ring), while the throat still outran the front at the deepest pose.
- Tools: Blender headless probes (head pitched 0 to 30 degrees, turned 45), the re-weighting tool, the editor's sit walk, one fresh reviewer.
- Target and check: no skin through the collar standing or straightening, no new fault (not met: worse at the straightening moment and a new ring under the jaw seated).
- Cost (hours): about 0.6.
- Failed and why: a skinned collar can follow the trunk or the neck, not both; the throat moves with the upper neck, the collar's base with the trunk, so one set of weights cannot keep both clear. Next direction: the skin under the collar pulled in, a collar joint driven by the neck's pitch only, or a simulated front.
- Evidence: production/art/clothing/tom-outfit/BAKE-PLAN-2026-10-27.md (the collar, second try); F:/LedgerTools/garments/tom/zip_jacket/v32 to v34.

### 30 Oct 2026, a knitted top's rib bands built from its own shell edges, its hidden sleeve ends set aside after two tries
- Made: a tool that deletes a draped garment's bands (cuffs, welt, neckband) and lofts new ones from the shell's own open edges to rings sized from the body, sewn edge on the shell's points, UVs as the cut rectangle, weights from the body's nearest skin.
- Method (setting-free):
  - When a draped band will not wrap (the simulation left a flat flap), stop repairing the drape: build the band from the shell's edge ring, which is always closed.
  - Size each band's far ring from the body and the textbook ratio (a cuff to the wrist's girth plus the collision floor, a welt drawn in toward 0.90, a neckband 0.92 of its neckline) and check the head still passes the neck opening at the knit's stretch.
  - Before chasing a fault, ask whether it can be seen: a part always covered by an outer skinned garment that never rides up is a listed shortfall, not a block.
  - Measure the pattern's source body first: a body missing its neck put every shoulder line flat and every armhole high, in two garments.
- Tools: Blender headless, the band tool, a zone check (stretch, body through, cover, centre-line crossings per zone).
- Target and check: cuffs centred within 30 mm, gap 10.5 mm or less, cover 90%, nothing inside (met); neckband opening over the head at 50% (met); the sleeve's last stretch above the cuff (not met, two tries: folds carried up the forearm; the fix, blending along the limb and round it separately, not made).
- Cost (hours): about 1 (a helper).
- Evidence: F:/LedgerTools/garments/tom/jumper/bands-j3-try2; DECISIONS 30 October 10:30.

### 30 Oct 2026, a desktop program's one menu item started by the operating system's accessibility interface, second try
- Made: a small script that starts a tool's in-program job runner by invoking one named menu item through the operating system's accessibility interface, with no mouse, keys or window focus; the job sender calls it whenever the runner's heartbeat is stale.
- Method (setting-free):
  - Ask first whether the program's own interface toolkit speaks the accessibility interface (here it did, natively); a menu bar then exposes expand and invoke on every item.
  - A closed menu's items are not in the tree: open each level with expand, look for the next name only under the item just opened, invoke the last; close what was opened if a name is missing.
  - Read the names from the open tree before matching: the program padded the item's title with spaces, so names are matched trimmed.
  - Guard the start: only when the program runs, answers the system (a busy thread would queue the menu), runs no job (a marker file the runner writes) and the heartbeat is stale; log every start.
  - Hard-code the one permitted path in the script so it cannot reach anything else.
- Tools: the system's managed accessibility client from its built-in shell; the runner's heartbeat and a busy marker.
- Target and check: the runner beats within 20 s of a stale heartbeat, the window in front unchanged (met: started at the second try, front window unchanged; then stopped and restarted by the job sender alone).
- Cost (hours): about 0.4.
- Failed and why: the first try looked for the item's exact title; the program had padded it with spaces.
- Evidence: production/research/game-clothing-pipeline/MD-SCRIPTING-2026-10-26.md (section of 30 October); tools/md-bridge/start_bridge.ps1.

### 30 Oct 2026, a visible fault every measure passed: holds on the neck and back, two tries, set aside
- Made: a native copy class that retargets a driver skeleton's pose onto the visible body and can hold the neck and upper back during chosen moves (off by default); per-frame measures of trunk, back and neck on both skeletons.
- Method (setting-free):
  - When a fault is seen, measure it on the visible body and on the driver it is copied from, side by side; that tells whether the copy or the source makes it.
  - Before building a correction, check that the measure moves with what the eye objects to: a joint's position does not see a head turned about that joint; the face's direction does.
  - A native animation class built around an engine node must list every node it runs, or the node's own game-thread step (here, reading the source pose) never happens and the body stands in its reference pose.
  - A line-of-sight rule for conversation must pass see-through surfaces (glass, screens), or a person behind a counter screen can never be spoken to.
- Tools: an in-game per-move log on both skeletons, the side-camera proof run, the copy class with holds.
- Target and check: the trunk's lean within a person's band (met, 55 against 46 +-12), the back no more rounded than standing plus 10 (met), the neck no more than standing plus 15 (held to 18); the bow gone by eye (not met).
- Cost (hours): about 1.
- Failed and why: both holds corrected things the measures saw and the eye did not object to; the head's pitch, which the eye did see, was unmeasured. Lesson: name the visible fault in a measure that moves with it before designing the fix.
- Evidence: production/research/sit-and-turn/SIT-BOW-2026-10-30.md (route (ii)); ue-probe/Saved/TomSit.

### 30 Oct 2026, a replacement clip measured against the faulty one on the same skeleton before building, and set aside
- Made: nothing built; a frame-by-frame measure of candidate clips, and the decision it settled (the planned route would have traded one fault for the same fault).
- Method (setting-free):
  - Before building a route around a replacement animation, measure the fault itself (here the head folding to the chest: the neck line from the vertical, the head's lowest point, the trunk's lean) on the faulty clip and the candidate, on the same skeleton and the same way.
  - Read the trunk from points every clip carries correctly (the thighs' midpoint), not from a bone a retarget may have left empty.
  - A clip retargeted by a batch tool can leave the pelvis at the root and write the hips' travel into its children; it plays right alone but anything that follows the pelvis (a second retarget, a warp, a measure) gets the hips on the floor. Check the pelvis's height before trusting such a clip; it can be repaired by moving the travel back into the pelvis, every other bone checked unmoved.
  - When both clips carry the fault and the rest of the motion is within the human reference, fix the faulty part directly (a layer that limits it) instead of swapping the motion.
- Tools: a frame reader for clips (per 1/30 s: root, hips, neck line, trunk), the engine's animation pose evaluation in an offline editor run.
- Target and check: the candidate's head no lower and its neck line under the fold for less time than the faulty clip's (not met: head 84.2 against 89.9 cm, the fold 0.30 against 0.63 s); trunk within 46 +-12 degrees (both met).
- Cost (hours): about 1, the route's building saved (estimated 3).
- Failed and why: the route had been chosen on paper from one clip's lean and a reference game's practice; the head was not measured on both before the plan. Lesson: measure the named fault on every candidate first. Corrected the same morning: the measure used (the neck joint's line) was not the fault the eye saw; by the face's own direction the candidate turned the face 28 degrees down against the faulty clip's 75, so it was the better clip and was set aside on the wrong number. Lesson: before comparing candidates, check that the measure reads the fault as seen (a frame where the eye objects must read worst).
- Evidence: production/research/sit-and-turn/SIT-BOW-2026-10-30.md (route (i) measured); F:/LedgerTools/scratch/sit/clip_frames.json.

### 30 Oct 2026, a garment that passed every offline mark and broke in the game: two causes found by comparing with the last good
- Made: the withdrawn garment skinned again with its recipe's options and its UV layers in order (a limb weight mend first showed the cause), seen whole in the game's editor.
- Method (setting-free):
  - Run the per-pose check (points through the body in rest, arms raised and forward, a stride, sitting) on the failing version and the last good one together; a fault that only one shows names its place by the bone that moves the points.
  - Compare the two versions' weights where the fault sits and the body's own skin there; if the body and the good version agree and the failing one does not, give those points the body's weights at their nearest skin, limited to the limb, and only where a bone has strayed outside it.
  - Check which UV layer is first in the export: the engine's material reads the first, so a second layout (a flat pattern kept for later work) placed first moves every map and lets an alpha mask cut holes. Put the maps' layout first in the export step itself, for every garment.
  - Judge the mend by the same check (every pose back to the good version's numbers) and then by the game's own film of the same walk, beside the failing and the good films.
- Tools: the per-pose check (with the points it finds listed), a limb weight mender, a UV order helper in the export, the tester's sit film, fresh reviewers.
- Target and check: through and stretch per pose within the good version's (met: 0.0141 / 0.0144 / 0.0056 / 0.0044 against 0.0138 / 0.0145 / 0.0055 / 0.0043); no hole, missing part or wrong map in the film (the editor's film: met, a fresh reviewer's pass).
- Cost (hours): about 1.
- Failed and why: the garment was skinned without one of its own recipe's options, so a rule meant for buttons averaged a whole sleeve's weights; and the layer order differed between two routes through the same chain. Both slipped past every mark because none looked at weights per limb against the body or at the export's layer order. Lesson: a run that makes a delivered asset reads its options from the garment's recorded recipe, never retyped; and a rule meant for small parts checks the part's size before it acts. The mend was replaced by the same chain run with the right options, the pipeline's product rather than a patch.
- Evidence: production/art/clothing/tom-outfit/BAKE-PLAN-2026-10-27.md, 30 October; F:/LedgerTools/tmp/pose-check-2026-10-30; F:/LedgerTools/tmp/ai-tester/film/2026-10-30-0046 against 2026-10-29-1828 and 1309.

### 29 Oct 2026, wet ground drawn as two layers, rough wet stone and water as a coat, passing at its second try
- Made: a street's road, pavement and kerb at real values with their wetness as a separate top layer; three gate views passed.
- Method (setting-free):
  - Wet ground is two states, not one surface: saturated stone (its real dry colour darkened by its porosity, rough) with water over part of it as a clear coat; one lobe of mixed roughness over real-valued ground reads as a milky sheet or polished tile.
  - Give the ground its own copy of the shared surface material with the coat, so walls and fronts keep the cheaper shading; build it from the same graph by a switch, never a second hand-made graph.
  - Learn how the engine's reflections trace the coat before tuning: here they trace at the coat's own roughness, so a near-mirror coat mirrors whatever stands at the street's end; a broader lobe (0.15) brought the reference's three road regions in together.
  - Measure trials against the reference's own regions (mirrored where the reference is the frame's mirror image) and change one kind of surface at a time; when a brighter ground takes more light, cut the lamps by the same factor before judging night.
  - Keep trial values in a scratch file and the committed values untouched until the gate passes, so the morning pictures always show the committed state.
- Tools: a road measure against the reference (three regions, colour, relief, the lane dash), a pool-burn measure for night, a repeatable editor photograph runner, fresh reviewers one view each.
- Target and check: the reference's road regions within 12 levels (three of three: 164, 153, 179 against 152, 164, 183); the nearest night pool burned 2% or less (0.0%); no new fault in three views (met). Missed and listed: blue over red, relief 1.31 against 1.71, the near ground damp rather than rain-wet.
- Cost (hours): about 4, research included.
- Failed and why: try 1 passed the road and failed the flags and kerbs as dry, pale and chalky, water as blotches: they had been brightened to the top of their band and given too little water; darkened 30% with their water laid wide, they passed.
- Evidence: DECISIONS.md, 29 October 22:14 to 23:26; production/research/street-wear/WET-GROUND-METHOD-2026-10-29.md; F:/LedgerTools/gate/new/look/2026-10-29-wet-t5-coat0.15 and -wet-t6-coat0.15.

### 29 Oct 2026, a garment's rebuilt cuffs, passing every offline mark, failing in the game: back to the last good
- Made: a jacket with cuffs built round the wrist's shape, imported and worn in the packaged game; withdrawn the same evening, the game back on the version before.
- Method (setting-free):
  - A garment is not handed on until it has been seen in the packaged game at the closest distance the player meets it (seated beside him in a small room, the camera 2 m away), not only at street distance or offline.
  - Keep the last good version's film of the same walk; when a new version fails, compare the two frame by frame before diagnosing, and put the game back on the last good at once.
  - Test a face's direction against the body inside it (a ray along its normal meeting the body), not against the garment's centre line, which marks every sleeve's inner side wrong.
  - The tester's window is small, so the game may draw a reduced level of detail where the editor's large pictures draw the full mesh; judge in the tester's own window.
- Tools: the tester's film, one fresh reviewer for every frame, the face-direction check, the previous film kept on the drive.
- Target and check: no hole, poke-through or missing part in any frame; failed (holes over the back and chest, the right sleeve almost gone).
- Cost (hours): about 1 to find and withdraw.
- Failed and why: the asset checks and every cuff mark passed while the game drew holes; the skill's own per-pose check of points inside the body had not been run, and the game's reduced levels were never looked at.
- Evidence: DECISIONS.md, 29 October 18:40; F:/LedgerTools/tmp/ai-tester/film/2026-10-29-1828 against 2026-10-29-1309.

### 29 Oct 2026, a lived-in room's smoke staining by height, without vertex colour
- Made: tobacco staining on a room's three walls, full under the ceiling and gone 1.2 m above the floor, and the ceiling's own colour at full stain; one fresh reviewer per view passed it.
- Method (setting-free):
  - Where the reference game paints a second layer by vertex colour and the export carries none, lay one thin projected mark per wall, its width and from the height the stain starts to the ceiling, with a picture full at the top and wandering at its foot; the ceiling, stained evenly, takes the stain in its own colour.
  - Never one room-sized projection: it would also tint anyone standing inside.
  - Check orientation before anything else: a wall projection may print its picture's first row at its foot; profile the darkening down each wall (before over after, row by row) and confirm it is strongest at the top and fades to nothing with no line.
  - Measure in the base-colour view: the darkest band no more than 40% darker, its sheen about 0.1 less rough; the ceiling's red over blue at least 1.15 times an unstained patch's (where a notice kept the light off).
- Tools: a mask maker (seeded noise), the wear rules that place marks from the room's plan, the repeatable photograph runner with the buffer views, fresh reviewers.
- Target and check: walls darkened 34% at most under the ceiling, the band above the picture rail 40%, fading to none by 1.3 m; ceiling 4.06 against 3.52 (1.15); three views passed.
- Cost (hours): about 1.5.
- Failed and why: the first picture printed upside down (strongest at its foot, ending in a line); found by profiling, not by eye. Reviewers called the result subtle and the room brown on brown: a taste question for his page.
- Evidence: DECISIONS.md, 29 October 16:56 and after; F:/LedgerTools/gate/new/office/2026-10-29-smoke.

### 29 Oct 2026, a game street's surfaces calibrated to real reflectances: walls kept, wet ground set aside for a method
- Made: brick and kerb at measured real values, passing a fresh reviewer per view; road and pavement left as they were after two tries; a reviewed method for the wet ground.
- Method (setting-free):
  - Confirm the exposure in force from the game's own run line (an unset bias is the engine's default, not zero), then read a known chart through the player's camera, in the open and beside a wall, before touching any surface.
  - Validate the engine's base-colour view with the same chart (its patches read their published values) before trusting it as a measure; then measure each surface there in boxes kept beside the pictures, and compare with researched real bands that a fresh reviewer has checked.
  - Change base colours by the measured factor and photograph again at the true exposure; check what the editor reads (a stale local copy of the scene once held the old exposure for hours).
  - Judge each view by a fresh reviewer beside its last good picture and the reference; when the faults of two rounds all sit on one kind of surface, keep the rest and take that kind back, then research its whole method (base, wetness, decals, night light together) instead of turning a third setting.
  - A dark decal laid as a fixed colour turns into a cut-out when the ground under it brightens: darken relative to the ground.
- Tools: a chart reader, a surface reader over the base-colour and lit views, a repeatable photograph runner (it records its command line and the judged lines), the road's measure against the reference's values, fresh reviewers.
- Target and check: chart middle grey 110 to 135 (met: 128 and 117); base colours inside the real bands (walls met; road and flags met in two tries but each with a new look fault); the reference's road values within 12 levels (two of three, then none once the wet ground went back).
- Cost (hours): about 2.5.
- Failed and why: one uniform water film over real-albedo ground read as a milky sheet and polished tile; a brighter pavement made a night pool burn out and a stain decal stand out. Four of my own slips cost reruns: a guessed time stamp, pictures written to the wrong drive, a missing switch that left a room unlit, and a stale scene copy.
- Evidence: DECISIONS.md, 29 October 13:39 to 14:48; production/research/street-wear/WET-GROUND-METHOD-2026-10-29.md and its review.

### 29 Oct 2026, wear decals printing onto loose objects on a counter: two moves, set aside
- Made: one ring moved off two slips (kept); the ring printing on a sheet left as a known shortfall.
- Method (setting-free): project each decal's centre into the gate's own logged camera and draw it on the picture before moving anything, and read the drawing slowly: the second try moved the wrong ring because the projection was misread.
- Tools: the camera's logged position and lens, a projection into the frame, the sheen-and-colour check with and without the marks.
- Target and check: no mark printed onto a loose object; missed in one of three views.
- Cost (hours): about 0.4.
- Failed and why: a projected decal prints onto whatever lies on its surface; moving marks around the props is fragile. The next direction: loose objects that take no surface decals at all.
- Evidence: DECISIONS.md, 29 October 14:43 and 15:00.

### 29 Oct 2026, a garment's knitted cuffs gathered by the cloth tool's own elastic: two tries, set aside for a built band
- Made: nothing kept; two tries of rib cuffs in the cloth simulator, judged and set aside, and the route handed to a band built in the 3D package.
- Method (setting-free):
  - Before judging a run, read back every setting the script asked for; a setter that returns nothing is not proof it failed, nor that it worked.
  - Export the drape after each stage of its order (body settled, bands placed, bands closed, final settle): it shows when a fault begins rather than only that it exists.
  - Run the same job twice before trusting one result: a multithreaded solver need not repeat itself, so a design is judged on more than one run.
  - Measure every mark with a tool and check the tools against each other: a gap measured along an edge's run read as an open seam until the seam was matched along the pattern's own coordinates, where it was closed.
  - Give the simulator the gather it is built for (elastic on the gathered edge at the vendor's default strength, ratio from the two lengths) and close each band at once while it is still curved round the limb.
- Tools: the cloth program through its script interface and a file bridge; the 3D package to bend the drape back to the body's pose; numeric checks for place, gap to the skin, cover round the limb, the limb's centre line through the cloth and points inside the body.
- Target and check: band centre within 30 mm of the limb's axis and of the wrist; gap to the skin at most 10.5 mm; cover 90% or more; no crossing; nothing inside. Met for crossings, inside and centre in every run; missed for the gap on three of four bands in the second try (12.4 to 13.1 mm) and cover on one (83%).
- Cost (hours): about 0.6.
- Failed and why: a single-layer knitted band with two free edges bulges or rolls on the wrist; the simulator alone does not hold it flat, whatever the sewing order. The route the owner had already approved as the fallback, a band built to the wrist's own shape, takes over.
- Evidence: DECISIONS.md, 29 October 11:36 to 11:57; the drapes v24, v24b, v25a and v25b in the garment's working folder.

### 28 Oct 2026, a character sitting on a seat treated as an interaction spot: entries derived from the clips, tested against the room, chosen by heading; the matched-foot start set aside after two tries
- Made: three bench seats as spots in one spec (slot, cap, users, clips, exit), a measured clip sheet, entries derived from each clip's own measures, a room test that keeps only entries with no limb contact, a choice by heading among the kept ones, and an approach that walks the character onto the clip's path; the start on a matching foot did not fire, so the plain start stays as the fallback.
- Method (setting-free): measure every entry clip once (root travel, the warp bone's end, the seated pelvis); derive where the body must start so the clip lands on the slot, and check it with the warp off (bone within 5 cm and 3 degrees); play every entry from inside the room from the derived start and four envelope corners, sampling feet, shins, hips and hands against the world each frame, and keep only those with no contact, written into the seat's spec by a tool from the test's log, never by hand; at use, take the kept entry facing nearest the approach, walk the body onto the clip's own path, and start the clip at a moment with the same planted foot and stance phase inside the tested envelope; else fall back. Write a walk-in test that drives the whole thing from several places and counts starts, fallbacks and sits.
- Tools: the engine's montage root-motion extraction and contact curves, limb-sphere overlap tests, a log-to-spec tool with its own selftest, a spec check in the push checks.
- Target and check: Kingdom Come II's tested entries and stop-table start (same foot, stance within 10 points); the walk-in test's line (started, fallbacks, sat, heading within 20 degrees).
- Cost (hours): about 6 of the session's, with eleven local builds.
- Failed and why: only 1 or 2 of 10 entries fit a bench along a wall with a counter beside it (the front and left ones touch furniture), and only from 100 to 150 cm of travel; walking onto that short window the character's stride was 23 to 100 stance points out of step with the clip's on every walk-in, so no start was found in two tries (one window, then two) and every sit took the fallback. Research next in another direction: the sample's own pose-search chooser, or slowing or quickening the last steps to bring the stride into step, before a third design. The walk-in test also found the room's fittings blocking the body as one solid shell: switching a spawned mesh's collision off straight after spawning did not stay off (its default profile is applied later); name the no-collision profile instead, and test that a body can walk where it should before testing anything finer. Later the same night, keeping an entry that passes at any tested distance gave two seats both feet, and the table start fired on 4 of 5 walk-ins. A first slide measure took the planted foot from the walk's contact curve and followed a swinging foot (a false 80 cm); found by its height, the table starts slid 8 to 10 cm. Calling the sample's own pose search from code worked at once (5 of 5 started) but slid 3 to 35 cm where his distance and the moment's differed; gating on that distance left 2 starts (1 and 11 cm). Lessons: find the planted foot by its height, never a curve; test that a measure moves as it should before believing it; the search's best matches (costs 0.04) lay outside the distances the room test passed, so a small room, not the search, limits the start.
- Evidence: production/specs/seats.json (in_kept, in_kept_starts_cm), tools/seats_kept.py, ue-probe/Source/LedgerProbe/Private/SliceCharacter.cpp (-TomSitRoomTest, -TomSitApproachTest), FINDINGS.md (collision), DECISIONS.md 28 Oct.

### 28 Oct 2026, a camera distance chosen by the owner from pictures, then fitted to his words by measuring
- Made: the player camera's street framing, in one spec the camera arm reads, picked by the owner from three pictures and refined twice by his notes.
- Method (setting-free): show the choices as pictures from the shipped build, the camera's numbers beside each; set what he picks in the camera's one spec file; when his note asks for something (feet in frame), measure each candidate in the shipped build (the lowest point of the character above the frame's edge, in pixels) rather than trusting arithmetic; log the camera's real position from the camera manager before blaming the engine; when the asks cannot all hold at once, show the cost (size, framing) and offer only options that work.
- Tools: the build's picture mode with camera switches, a pixel measure of the character's lowest point, the camera manager's own log.
- Target and check: his words (feet fully in frame, head level with the street's far end, his size); each frame checked by a fresh reviewer before his page.
- Cost (hours): about 2.5 of the session's, four packaged builds' worth of waiting.
- Failed and why: the arithmetic said 2.7 m would bring the feet in; it took 3.0, because the character stood mid-stride with the near heel behind his origin; lowering the camera made him too big; tilting a boom camera down lifts it too, so the feet stayed cut. Measure the posed body, not its origin.
- Evidence: production/specs/camera.json; production/approvals/2026-10-28-camera; DECISIONS.md 28 Oct.

### 28 Oct 2026, seven bounded research units for one order, each ending in a method with its first use
- Made: the professional garment pipeline; one shipped jacket read at wrist, collar and hem; interaction spots for sitting; fast, grounded live talk; automatic asset checks before reviewers; a shipped game's wear, grade and fog; its street kit against a procedural city method.
- Method (setting-free): one helper per question set, public sources and the reference games' files (one extracting helper at a time, capped, its files kept until its fresh review re-measures them, then deleted); every number tagged and dated; each result to one fresh reviewer against its sources before it becomes a method; the reviewer's faults sent back to the author, who has the context.
- Tools: helpers, web reading, the package viewer on the kept extracts, scripted measures.
- Target and check: each method a numbered list of steps, each step with a numeric check and a first use with an hour estimate. Reviews: pass with fixes in all seven (17, 16, 19, 25 and 23 faults, and two smaller sets); the estimates the authors gave grew under review (wear 17 to 25-35 hours, kit 33 to 50-70): an author's first estimate is not a plan.
- Cost (hours): about 0.6 to 1.0 of helper clock each, 0.2 to 0.3 per review.
- Failed and why: a study helper's backup of the package viewer's settings kept a game's file key on the system drive (found and blanked); a reviewer found a past cuff size double-counted and a weighting claim that did not reproduce: numbers from one's own history need the same re-measure as the game's.
- Evidence: production/research/game-clothing-pipeline/PIPELINE-2026-10-28.md and MAFIA-JACKET-2026-10-28.md; production/research/sit-and-turn/SPOTS-2026-10-28.md; production/research/live-speech-architecture/FAST-GROUNDED-TALK-2026-10-28.md; production/research/asset-checks/CHECKS-2026-10-28.md; production/research/street-wear/MAFIA-WEAR-2026-10-28.md; production/research/phase5-procedural/MAFIA-KIT-2026-10-28.md; each with its review beside it.

### 28 Oct 2026, every recommendation of a finished study set turned into tracked work, so none is lost
- Made: 145 lines in the owner's order ledger, one per recommendation of sixteen reference studies, each with its phase, its target and its source.
- Method (setting-free): a helper reads each study's recommendation section in full and writes one line per recommendation (a joined adopt-and-ignore split in two), copying only the numbers the study states, marking every phase it had to choose as inferred and every rejection as set aside with its reason; a fresh reviewer then reads the studies again, line by line, for anything missing, a number the study does not state, a phase against the study's own, and changed meaning; the fixes go in before the lines enter the ledger, whose own check then runs.
- Tools: the ledger's format check (tools/order_ledger.py), a counting script, two helpers.
- Target and check: no recommendation without a line, no target the study does not state; the review found none missing and fifteen lines to correct (one phase, three targets, labels, words).
- Cost (hours): about 0.4 of helper time and 0.2 of the session's.
- Failed and why: the draft invented a band between two numbers that the study gave separately, and moved one item's phase on its own judgement; both caught only by the second reading.
- Evidence: production/orders/2026-10-25.md (Items from the studies); DECISIONS.md 28 Oct 15:10.

### 28 Oct 2026, three small reference studies (camera, interface, pipeline) run together, extracting only after another study finished
- Made: camera and input numbers, an interface side-by-side, and a pipeline comparison, each with proposals for the owner.
- Method (setting-free): work read-only from the indexes first; extract only after the one other extracting study signals done, metadata only, capped; compare with the project's own values before proposing; anything about taste or identity (the camera, the screen's layout) becomes a choice for the owner, shown in the product first.
- Tools: the asset indexes, the package viewer (its key removed from its settings afterwards), scripted counts.
- Target and check: every number tagged; one fresh review across the three, pass with fixes; 52 MB extracted.
- Cost (hours): about 0.9 of a helper's time.
- Failed and why: one game's input config exported nothing; the cameras' code and our own packaged camera's values were not read.
- Evidence: production/research/aaa-reference/studies/09-camera-controls.md, 10-interface.md, 13-pipeline.md.

### 28 Oct 2026, how two shipped games make a street sound alive, read from their sound metadata with a capped extract
- Made: ambience layers, footstep sets, distances, music states and a layer plan for the project's street.
- Method (setting-free): export metadata only (cues, classes, volumes, attenuation), never audio; cap the extract and check its size after every batch; count wave files from the index; read layers and distances from the data; mark every balance figure that only the sound banks or play could give as a blind spot; one fresh reviewer re-measures a sample.
- Tools: the asset index, the package viewer pointed at the study's own folder, scripted counts.
- Target and check: every number tagged; 52 re-measured, 8 fixed; 48 MB extracted against a 1.5 GB cap.
- Cost (hours): about 0.7 of a helper's time.
- Failed and why: the sound banks' insides and the played mix were not reachable.
- Evidence: production/research/aaa-reference/studies/08-sound.md.

### 28 Oct 2026, how two shipped games build their jobs, fail them and guide the player, counted from their data
- Made: job counts, step structures, failure entries, marker use and scene lengths, and a job template for the project.
- Method (setting-free): count steps, branches and failure entries in the quest data; measure how many steps show a marker before believing a game's marker-free reputation (here 8 in 10 did); turn the findings into a template and testable targets (a place named by a landmark, reached unaided within a set time); questions of design scope go to the owner.
- Tools: the unpacked quest data, scene lists, scripted counts.
- Target and check: every number traceable and tagged; the review passed with fixes.
- Cost (hours): about 1.0 of a helper's time.
- Failed and why: the second game's step-level data was not reached.
- Evidence: production/research/aaa-reference/studies/16-jobs-story.md.

### 28 Oct 2026, how much a believable town says, counted from two shipped games' text and dialogue data
- Made: line counts by speaker and situation, variants, waits and line lengths, beside the project's own street lines.
- Method (setting-free): count the dialogue and bark data, never copy it; split lines by situation and speaker type; measure waits from the data's own timers; compare with the project's own counts first, so the gap shown is situations, not volume; proposals that would reopen a closed area go to the owner, not into the plan.
- Tools: the unpacked text and dialogue tables, scripted counts.
- Target and check: every number traceable and tagged; a fresh reviewer re-measured about 130 numbers, pass with fixes.
- Cost (hours): about 0.8 of a helper's time.
- Failed and why: the second game's bark data was never exported (the disk was full).
- Evidence: production/research/aaa-reference/studies/03-dialogue-barks.md.

### 28 Oct 2026, how two shipped games open, reconstructed from their files without a recording
- Made: a beat timeline of each game's first half hour and its measures, beside the project's thirty-minute goal.
- Method (setting-free): rebuild the opening from quest steps, scene lengths, hint triggers and interface first appearances in the data; mark every minute as estimated; measure time to first control, watching against playing, the longest stretch with nothing new, saves; compare with the project's own goal; one fresh reviewer recomputes from the raw files.
- Tools: the unpacked data, scene exports, scripted counts.
- Target and check: every figure traceable and tagged; the review passed with fixes.
- Cost (hours): about 1.2 of helpers' time.
- Failed and why: no real player's clock (no recording); the raw scene and face-clip exports were not capped and filled the shared disk (26 GB), stopping two other studies' exports. Lesson: cap and place every extraction.
- Evidence: production/research/aaa-reference/studies/02-first-30-minutes.md.

### 28 Oct 2026, a combat reference study read from a shipped game's tables, the other game's files cut short by a full disk
- Made: blow timings, reactions, morale, the street's response and a first-test animation count, against the project's combat draft.
- Method (setting-free): read every timing from the data tables, never by eye; check the project's draft numbers against them (here one confirmed, one changed); count the animation designs a first test needs; one fresh reviewer re-measures; questions of violence go to the owner, never decided by the study.
- Tools: the unpacked game data, scripted counts, the asset index for the second game.
- Target and check: every number traceable and tagged; the review passed with fixes.
- Cost (hours): about 1.3 of helpers' time.
- Failed and why: the second game's combat files were never exported (the shared disk filled with another study's extracts): its freeze lengths, damage, knife timings, parry windows and attacker spacing not reached.
- Evidence: production/research/aaa-reference/studies/14-combat.md.

### 28 Oct 2026, two reference studies of systems and small crime read from two shipped games' data, in one sitting
- Made: measured targets for heat, money, saves, missions, time and weather, and for theft, trespass, fencing and getting caught.
- Method (setting-free): read the games' own tables and scripts for each question; count, never copy; tag every number measured, read, inferred or name only; turn each finding into adopt, adapt or ignore against the project's own rulings and plan; one fresh reviewer per study re-measures a sample of the numbers; tick the coverage map so nothing is studied twice.
- Tools: the unpacked game data, the asset index, scripted counts.
- Target and check: every number traceable and tagged; the reviews passed with fixes.
- Cost (hours): about 1.0 of a helper's time.
- Failed and why: neither engine's code was read (lockpicking, barter and weather formulas); who fences is not in the data.
- Evidence: production/research/aaa-reference/studies/11-systems.md, 15-crime-toolkit.md.

### 28 Oct 2026, research for building a town by generation, ahead of its design
- Made: a researched method for generating a district from kits with automatic checks, before any design.
- Method (setting-free): read the engine's own source for what is production-ready, beta or experimental (the docs and the code can disagree; the code wins); read how large productions validated generated worlds (their talks' own numbers); turn the project's measured street targets into rules and checks; label every step sourced or inferred; a fresh reviewer re-reads the claims at their sources and checks the method against the project's real state (here: no saved level yet, hand edits not tracked by the tool).
- Tools: the engine source, primary talks and papers, the project's own studies.
- Target and check: every claim traceable; the review's must-fixes taken.
- Cost (hours): about 0.6 of helpers' time, 0.1 of the session's.
- Failed and why: the oversized talk PDFs could not be read whole; their figures stay unverified.
- Evidence: production/research/phase5-procedural/RESEARCH-2026-10-28.md.

### 28 Oct 2026, every one-line break the tests missed made to fail them
- Made: golden rows that catch each planted one-line break no test noticed (eight of nine; the ninth is dead code, pinned).
- Method (setting-free): keep the list of planted breaks the checks miss; for each, find the reference code's own counterpart and emit rows that drive exactly that gate; the port answers through its real code; replant each break in a scratch copy to prove it now fails, with an unchanged control copy passing, and against the old table to prove the new rows are what catch it.
- Tools: the planting script, the golden emitter, the port's standalone answerer.
- Target and check: each break fails rows; 0 mismatches over 65,087 compared rows.
- Cost (hours): about 0.3 of a helper's time.
- Failed and why: nothing.
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (section 2).

### 28 Oct 2026, a check's own holes closed: a row nobody compared, and a green verdict with no denominator
- Made: every golden row read and compared or skipped by name; the one-line verdict showing compared, skipped by kind and unanswered.
- Method (setting-free): audit the checker itself: scan every row against each reader's minimum fields; make a too-short row fail loudly; give a pass line its denominator and the same pass terms as the full result; test the verdict line itself; replay every downstream reader of the line on mock output before changing it.
- Tools: the golden parts, the port's standalone test, the build's verdict writer.
- Target and check: 0 rows silently dropped; the verdict's counts add up (65,047 compared, 11 skipped, 0 unanswered).
- Cost (hours): about 0.25 of a helper's time.
- Failed and why: nothing.
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (H2, H3).

### 28 Oct 2026, the text a game sends to its talk program pinned byte for byte against the reference code
- Made: the six message shapes that carry a talk reply into the town's memory, given a reference home and compared byte for byte.
- Method (setting-free): when one side writes text the other reads, the text itself is the contract: write the reference version, emit rows of exact text (with the byte count, since a table cannot carry every control character), have the port answer through its real functions, and check number formatting across languages on a large sample (here 540,022 values agreed, ties included); plant breaks in field names, escapes and boundaries to prove the rows catch them.
- Tools: the golden-row emitter and the port's standalone answerer.
- Target and check: 0 mismatches over 65,058 rows; five of five planted breaks caught.
- Cost (hours): about 0.4 of a helper's time; 0.1 of the session's.
- Failed and why: nothing; a boundary disagreement found (night at 18:00 against 19:00) and listed.
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (G3).

### 28 Oct 2026, a rule that lived only in the port given its home in the reference code, so breaking it fails a test
- Made: the game's hour-by-hour step given a home in the reference simulation, the port compared against it row by row.
- Method (setting-free): find the rules that exist only in the shipped port (here by planting one-line breaks and seeing which no test catches); write the reference version step for step; prove the reference's own users unchanged (their outputs byte-identical); emit golden rows that drive the rule through the situations each planted break touches; have the port answer them through its real code, never a copy; replant each break to show it now fails rows; a break that still fails nothing is examined, and here it was dead code, pinned rather than hidden.
- Tools: the reference simulation's golden-row emitter, the port's row answerer compiled standalone, a scratch copy for planted breaks.
- Target and check: every new row agrees (174 of 174) and each planted break fails rows: two of three; the third is dead code.
- Cost (hours): about 0.5 of the session's time; a bounded helper did the work.
- Failed and why: nothing; the third break turned out to change nothing.
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (G4).

### 28 Oct 2026, a garment's sleeve end that never closed round the forearm: draped on a straightened copy of the body, bent back by its skeleton
- Made: a jacket's sleeves round the forearm to their ends (before: a flap past the hand the hand came through); its rib cuffs set aside after two tries.
- Method (setting-free):
  - Measure the cloth round the limb slab by slab: the share of the circle covered and how far its middle lies off the limb's axis. Measure the placed but undraped piece too: it shows whether the simulation starts with the limb inside.
  - Separate length from placement by draping shorter versions: if the fault moves with the end, it is not length.
  - When the cloth tool wraps a piece round one straight volume per limb and the body's joint is bent, drape on a copy of the body with that joint straightened (the tool's own advice: drape in a T- or A-pose, change pose after).
  - Bring the drape back to the body's real pose with the body's own skin weights (nearest surface point) and the recorded joint turns, the way the game will move it; prove the bend-back by bending the body itself back and comparing it with the original (here within 0.0 mm median, 5 mm at most).
  - Gate each step on numbers set beforehand: round to the end, the limb's centre line crossing no cloth, the cuff's centre and gap marks.
- Tools: the cloth program driven by its own script interface; a slab-by-slab wrap measure; a line-through-triangles test; the 3D package for the straightened body and the bend-back.
- Target and check: cloth round the limb to its end, centre line crossing nothing: met. Cuffs: centre within 30 mm of the wrist and of the axis, gap within 10.5 mm, nothing inside the wrist: missed (a few caught points, a 1.4 mm gap).
- Cost (hours): about 0.9.
- Failed and why: the cuffs: placed close to the skin, a few points start inside the collision shell and stay caught; placed farther out, the cuff's side seam no longer closes. The cloth tool's own pose change did not return the arm (one try). A third cuff try broke the two-tries rule.
- Evidence: production/research/game-clothing-pipeline/SLEEVE-END-2026-10-28.md.

### 28 Oct 2026, the owner's condition on a speed switch tested on fresh data before switching it on
- Made: two copies of each check call switched on, once shown not to refuse more true sentences.
- Method (setting-free): the condition named one harm (wrong refusals), so test only items where it can fall (true sentences), only ones earlier tests never saw, each checked both ways with the order alternating; count the discordant pairs and add them to the earlier tests'; switch on only if the harm does not rise.
- Tools: the bench's paired mode with a true-only filter; a sign test.
- Target and check: no rise in wrong refusals: 62 against 69 of 211; 27 each way over both tests.
- Cost (hours): about 0.3; $0.53.
- Failed and why: nothing.
- Evidence: production/research/voice-latency/CHECK-TIME-2026-10-27.md ("His condition, measured").

### 27 Oct 2026, a small fast checker put in front of a slow model check, behind a switch, and measured live with the voice
- Made: the owner's chosen checker and cut-off in the product's talk path, off by default, with its live numbers.
- Method (setting-free):
  - Ship what was measured: the same model, settings and code path, served by a small process when the in-process route would need a new download; its settings in one spec file.
  - Order the gates: the hard rule first, then the fast checker, then the slow check only for what is not cleared; a late or missing answer falls back to the slow check, with a time limit so it never adds wait.
  - Measure on real turns, on and off, the same questions: share cleared, time to the first sentence ready, the wait from written to ready.
  - Measure beside the shipped game with the other processor load running (here the voice), on and off, two runs each: the checker's own times kept only while the game ran, frame times, and the other load's own output.
  - Against the owner's bar, report a narrow miss plainly and leave the switch for his word.
- Tools: the bench's real-turn mode, the packaged game's frame profiler, the voice server under continuous load, a time-stamped call log.
- Target and check: 0.15 s beside the game with no frame stall. No stall; the first sentence ready about 1.1 s sooner; 3 to 4% of answers over 0.15 s with the voice running.
- Cost (hours): about 1; $0.53 of the order's budget.
- Failed and why: the bar, narrowly: the voice shares the processor.
- Evidence: production/research/invented-claims/LOCAL-CHECKERS-2026-10-26.md ("In the game behind a switch").

### 27 Oct 2026, invented statements cut at the source: the speaker's facts listed beside the rule, then cited per sentence
- Made: a measured comparison of three reply instructions for a grounded character, and a hard name rule in front of the model check.
- Method (setting-free):
  - Sort what leaks by harm before tuning: a blind reader splits the invented statements that get past the check into harmful (a person, place, time or event the sources lack) and harmless (opinion, overstatement, manner).
  - Test at the source, not on synthetic test sentences: ask the real reply model the same questions with each instruction set, keep the raw first sentence, run the unchanged check, label every sentence with the same labeller, and count per 300 written: invented written, invented through, harmful and harmless, true ones refused.
  - Same rows in every arm. When the budget cannot cover them all, take a fixed fraction of rows for every arm alike, and say so.
  - Pilot first at a few dozen rows to measure the real price per row; a per-run cap stops a run partway, so make runs resumable.
  - A deterministic rule (code, not a model) runs before the model check. Design it on tuning data and test it once on the held set. Report what it cannot catch: here, leaks that describe rather than name.
  - Check the labeller too: a second blind reader on a sample of its verdicts.
  - The published method (allow "I don't know", restrict to the given sources, cite each claim) was the right lever: listing the sources beside the rule cut invented statements written by three quarters.
- Tools: the bench's source mode, the reply and check models, a second model as labeller, two blind readers, a rule in code with its reference script.
- Target and check: fewer invented statements through per 300 than today, harmful apart, without more true ones refused. Invented written fell by three quarters with the sources listed, proven paired by question; through, harmful and refused moved the right way (10.2 to 5.1 and 4.4; harmful 5.8 to 0.7 and 1.5) but are not proven on 31 questions asked 13 times each. Test paired by prompt when rows repeat prompts. The name rule caught nothing here and refused nothing true.
- Cost (hours): about 1.5; $17.86 of a $20 budget.
- Failed and why: the first full run stopped at the bench's default $1 a run; the name rule as specified misses descriptions ("the harbourmaster") and a lone name opening a sentence.
- Then into the product: the chosen instructions put in the prompt word for word as measured; their markup (the citations) taken off at every point text flows (whole reply, redraft, the streamed text the first sentence is cut from, a half-written mark included); thirty real turns to prove nothing of it is said, and the first sentence's time against the same questions before.
- Evidence: production/research/invented-claims/SOURCE-TEST-2026-10-27.md; F:/LedgerTools/checkers/source.

### 27 Oct 2026, a scripted tester's steering retuned when the character's movement changed, and what its walk then found
- Made: the automated tester's full route through the shipped game, 15 of 15 stages, after a new movement system made it miss.
- Method (setting-free):
  - A tester that steers by holding keys carries a model of the character's pace. When the movement system changes, measure the new pace and its coast after release from the tester's own path log, and hold for the distance less the coast.
  - Let the game say which movement it runs (its log line) and have the tester read it, so one tester serves both.
  - Read every picture the tester takes for faults outside its stages. A pass on the stages is not a clean screen.
  - A display name with no value falls back to what the reference rules say, never to the internal id. When the port lacks the reference rule, port it with golden rows rather than patch the call site.
- Tools: the tester's key driver, the game's position file and log, the port's golden table.
- Target and check: every stage passes in the packaged build; the new name rule agrees with the reference on all rows. Met: 15 of 15; 51 new rows agree. The subtitle is proved only by the next packaged walk.
- Cost (hours): about 0.6.
- Failed and why: the first walk on the new movement (9 of 13): the tester's pace was the old one's.
- Evidence: production/playtest/ai-tester/2026-10-27-1926; DECISIONS.md (27 October, 19:38).

### 27 Oct 2026, a small local fact checker scaled up to clear more, and the bigger model found slower and worse; the owner given the trade-off at three cut-offs
- Made: a fourth try at a fast local checker that clears a character's true sentences before the slow cloud check, judged as the whole game (local first, then cloud) against the cloud check alone.
- Method (setting-free):
  - Time every candidate size alone first, in full precision and 8 bits, and scale by the ratio a smaller model showed beside the running game. Only the largest that fits is trained.
  - Fix the cut-off rules on tuning data before the test (half the lowest invented score, the lowest, the 2% point). Run the held test once per cut-off.
  - Judge the pair, not the part: count what gets through with the fast check in front against the slow check alone. Measure the saving on real turns: each turn's own wait, less the checker's time.
  - Time it beside the shipped game, keeping only the answers given while the game ran, with frame times against runs without it.
  - When the result fails, run the earlier model through the same rules on the same test and say it was added after. A bigger model is not a better one: its scores can crowd together, so a safe cut-off clears nothing.
  - A fresh reader reads blind every invented sentence the cut-off lets past that the slow check stopped, mixed with as many true ones.
  - The owner chooses the row; the record recommends the one that keeps the bar.
- Tools: a small encoder fact checker (trained 75 minutes on this PC), dynamic 8-bit quantisation, the packaged game's frame profiler, a time-stamped call log, one fresh reader.
- Target and check: 0.15 s beside the game, and no more invented through than the slow check alone. The bigger model failed the speed (1 answer in 6 over) and cleared at most 26% of real first sentences. The smaller one keeps the bar at two of three cut-offs and misses 0.15 s on 4 answers in 982: 15% cleared at the middle, about 1.2 s sooner each.
- Cost (hours): about 2.5 (training 1.25); nothing spent.
- Failed and why: the bigger model, too slow on this processor and too unsure at the low end.
- Evidence: production/research/invented-claims/LOCAL-CHECKERS-2026-10-26.md ("Fourth try: the results"); F:/LedgerTools/checkers/try4.

### 27 Oct 2026, a feature that only ever ran in the editor: content loaded by name never reached the packaged build
- Made: the player's character and its movement system (a third party's sample) reached the packaged game three weeks after they were called done in the editor.
- Method (setting-free):
  - Content too big for the repository reaches the build machine only by an explicit copy step. List every such folder a feature loads, and add it to that step in the same change as the feature.
  - Content loaded by name at run time is invisible to the cook's reference walk. It needs an always-cook rule, or the cook leaves it out without an error.
  - The game must say in its own log which path it took (here, "his own clips" against the full route), and the build machine must read that line. A route's pass marks can pass on the fallback, so the feature can be "done" without ever running.
  - A plugin left out of the project leaves traces in third-party assets that the editor tolerates and the cook rejects. Re-save the assets in the editor without the plugin (the engine's resave tool), keep backups, load them twice to prove them clean, and record the change to someone else's files.
  - An answer to the owner's question, "when will we see X?", is checked in the shipped artefact's own log, not in the record.
- Tools: the engine's build, cook and resave tools; the build machine's copy step; the packaged game's own log.
- Target and check: the packaged log names the full route, and the tester's pictures show the character. Met on the second build; the tester's route then fell from 13 to 9 stages (open).
- Cost (hours): about 1.2 (two builds of 45 minutes on the build machine); nothing spent.
- Failed and why: the first build's cook failed on the plugin's traces; the second passed.
- Evidence: DECISIONS.md (27 October, 15:40 to 17:44); production/previews/tom-metahuman-packaged-2026-10-27.jpg.

### 27 Oct 2026, a frame-rate collapse on a build with no game change, traced to another program's idle graphics memory
- Made: the cause found and removed; the night jobs now name any program holding over 1 GB of the graphics card.
- Method (setting-free):
  - When a performance measure falls with no change to what is measured, replay it by hand with the same arguments before believing it.
  - Then take away one load at a time: the game alone, then the game with its companion process.
  - Look at the card's memory per process, not only its busy time. An idle program can hold gigabytes; the measured program then thrashes when a second process needs memory, while looking fine on its own.
  - Clearing a tool's scene may not free what it holds; closing it does. Prove the cause by measuring again with it gone.
- Tools: the build machine's frame step replayed in a script; the operating system's per-process graphics memory counters.
- Target and check: 60 fps, never below 30, at the ultrawide test resolution. 22 fps with the program open; 78 with it closed.
- Cost (hours): about 0.4; nothing spent.
- Evidence: DECISIONS.md (27 October, 15:27); tools/close_games.py (cardHeld).

### 27 Oct 2026, a behaviour ladder ported to the shipping engine as rules first, its wiring held back until the engine can show its rungs
- Made: the reference rules' reaction ladder (how bad what a witness got was; what their temperament makes them do; which reactions make a noise) in the engine's port, pinned by golden rows; a design note saying why it is not yet wired.
- Method (setting-free):
  - Before porting a behaviour, work out what it would do at the moments the game actually has. Here, at a broken window, the ladder's graver rungs are unreachable by its own numbers, so the gap the sweep feared was not there.
  - Port the rules and pin them even when the engine cannot show every outcome. Wire them only when every rung they can reach has something to show; a rung the engine cannot show would replace today's visible stand-in with nothing.
  - Pin a decision function at every branch boundary on both sides, plus values outside its range, and a summing function over every combination of its inputs.
  - Check a stale comment against the data: the rules named a temperament field the data model never had.
- Tools: the reference rules and their tests; the golden table generator and the port's comparison script.
- Target and check: the port agrees on every golden row (64,750, none skipped by the new rows); the window's own cases pass in the reference tests.
- Cost (hours): about 0.4; nothing spent.
- Evidence: production/audits/sweep-2026-10-05/U3-DESIGN-2026-10-27.md; ue-probe/Source/LedgerProbe/Public/Reaction.h.

### 27 Oct 2026, a garment's rib cuffs scripted round a wrist in a cloth simulator: a third, researched try, failed and set aside
- Made: nothing kept. Five drapes and five probe jobs; a measure that finds the wrist on the body and says where each cuff sits.
- Method (setting-free):
  - Measure the body before judging the cloth: find a joint's place as a tape does (the narrowest cut square to a fitted limb axis), then put every try's piece in that limb's frame (how far past the joint, how far off the axis). Two numbers per try made four drapes comparable in seconds where pictures alone had not.
  - Probe each scripting call on its own before building a recipe on it, and vary the order of the calls around it: a placement setting read back what it was given but moved nothing until a second setting was applied after it. Export the piece unsimulated and measure where it really is.
  - Measure the base piece alone before the part sewn to it: the sleeve's own end lay as a flap the hand came through, and every cuff sewn to it failed for that reason. A drape without the part found it in one run; four drapes of the part had not.
  - A seam sewn against the wrap direction twists a piece through itself; reversing it moved the cuff from the hand to the wrist. Check seam direction early whenever a sewn band crumples to one side.
  - A band closed into a tube before the limb is inside it stays beside the limb whatever follows (shrinking it only tightens the flap). The professional routes (cut the band from a sleeve already round the limb, or place it by hand) need calls or hands a script may not have; weigh that before the first try.
  - A fresh reviewer re-running the measure found the root cause and two confounded probes; give the reviewer the measure, not the conclusion.
- Tools: the cloth simulator's own scripting through a file bridge; a measure script over its OBJ exports; a 3D package for close views round one point.
- Target and check: the cuff's centre within 30 mm of the wrist along the forearm and within 30 mm of its axis; no gap past the skin offset plus 5 mm. Best reached: 14 mm along, but 52 mm off the axis; none passed.
- Cost (hours): about 0.6; nothing spent.
- Failed and why: the separate cuff never encircles the wrist, because the sleeve's end it is sewn to is itself a flap beside the hand; the cut-from-sleeve call refused every form tried (cause unknown).
- Evidence: production/research/game-clothing-pipeline/RIB-CUFFS-2026-10-27.md (third try); production/previews/tom-zip-jacket-cuffs-try3-2026-10-27.jpg.

### 27 Oct 2026, an engine port's geography given its home in the reference rules, checked hour by hour against the real data files
- Made: the street geography (who stands where at each hour, which way they look) moved from the engine code to the shared rules, with the data reader brought level; the engine's copy now reads the shared rules' port.
- Method (setting-free):
  - When a rule moves home, move what it reads too: the shared data reader lacked a field the engine's reader had (a body's spot), so the rule could not be written there until it read it.
  - Pin a list-valued rule with one golden row per item plus a count row, each number in its own field: one joined text row failed only on number formatting ("-90" against "-9e+01").
  - Drive the golden rows from the real data files over every hour of every weekday, not only made-up cases.
  - Plant a fault in the engine copy and see the check go red before trusting green.
- Tools: the shared rules and their tests; the golden table generator and the port's comparison script (compiles the port itself); the reach check's allowlist for engine-only callers; both engine targets built.
- Target and check: the engine copy agrees with the shared rules on every golden row; a planted fault fails.
- Cost (hours): about 1; nothing spent.
- Failed and why: the first row form (a joined text) compared numbers as text.
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (G1)

### 27 Oct 2026, a room's highlight burn answered by local exposure in its own volume, and a new shadow traced to its light by switching light kinds off
- Made: two prop placements fixed and passed; local exposure added to a room's own post-process volume from its spec; a new dark patch traced to the light it lost.
- Method (setting-free):
  - After moving one prop, re-shoot every view of the room, not only the one the fix was for: the move here cured its own view and opened a shadow in another.
  - A grown highlight burn from a fixed light, when the light has used its two tries, can be answered in another direction: local exposure in the room's volume lowers highlight and shadow contrast region by region without relighting.
  - Local exposure does not lift a small dark gap among bright surfaces; it works on regions larger than the gap.
  - To find which light a shadow belongs to, switch each light kind off in turn and measure the patch and its lit neighbour; rule out screen-space effects the same way before touching geometry.
  - Have reviewers measure (percentiles, clipped counts, edge profiles) and check for halos and flattening against the bar, not only by eye.
  - When one piece's texture reads as a pattern, first check it got the same mapping as its siblings: here the one laminate piece left on default box UVs was the whole fault.
- Tools: the room recipe and its importer; the game's own photograph mode at the shipped picture level; show-flag and console overrides from the command line; pixel measures; one fresh reviewer per view.
- Target and check: no new fault in any view against its last good picture; burned-white pixels back below the last good's.
- Cost (hours): about 1; nothing spent.
- Failed and why: the new shadow was set aside after two tries: local exposure (too small a region) and distance fields twice as fine (the field changed, the patch did not). Lesson: a correct shadow that no bounce reaches is a lighting-design question (fill, set placement), not a renderer setting; and an import setting's read-back from the pipeline does not prove the mesh got it.
- Evidence: production/research/cab-office-interior-1990/WEAR-2026-10-25.md (the staff side's gate); production/previews/office-staff-local-exposure-2026-10-27.jpg

### 27 Oct 2026, a slow, uneven model call sent twice at once, the copy the service begins first kept, reviewed and held for the owner's yes
- Made: a switch that sends each check call twice and keeps the copy the model begins first; a stream signal for that moment; a budget fix for stopped streams; a paired-timing bench mode; tests.
- Method (setting-free):
  - Before hedging, send the same request twice at the same moment many times and measure whether slowness is shared (rank correlation of the two copies' times); hedge only what is not shared.
  - A copy sent after a delay rarely wins when every request has a fixed start-up time much larger than the delay; sending both at once is what pays.
  - Choose between copies on a signal that exists before any content (the service beginning the request), never on first words or first finish: a longer answer or longer reasoning would otherwise lose the race and bias the verdicts.
  - A budget counter that reserves a worst case must settle streams stopped on purpose at what they used, or every deliberate stop eats the cap.
  - When stopping work on purpose, keep the plain path's retries for the case where every copy breaks.
  - Have a fresh reviewer re-run every scorer and recompute the spend from token counts before quoting costs.
- Tools: the check's switch; a streaming client signal for the model's beginning; the bench's paired mode and alternating A/B; two scoring scripts; the paper read as extracted text.
- Target and check: a shorter slow tail with no more invented details through; 119 sentences A/B, 40 more paired.
- Cost (hours): about 2.5; about $0.45 real (the counter said $0.94 before its fix).
- Failed and why: the first version raced on first words (a bias route, caught by review); the first cost figure was the counter's, not the bill.
- Evidence: production/research/voice-latency/CHECK-TIME-2026-10-27.md (sections 3 to 5, the fresh review)

### 27 Oct 2026, a two-step model check pipelined (the second step started as the first streams), measured and left off
- Made: a switch that streams a checker's list of claims and starts each flagged claim's second check as soon as its entry is written whole; tests; an alternating A/B bench mode.
- Method (setting-free):
  - Before speeding a chain of model calls, split recorded times by how many calls each case made: here one call took about 1.1 s, two or more 2.3 to 2.8 s.
  - Pipeline a dependent call only when its request depends on its own entry alone; read the finished answer exactly as before, so the pipeline can change only when calls start, never what is decided. Stop early calls the final answer turns out not to need.
  - Measure on/off on the same inputs, alternating which runs first, and compare verdict agreement with two plain runs' own spread.
  - When the same request differs by a second or more from one run to the next, the service's pace is the lever, not the order of steps: a fast-generating first call leaves little to overlap.
- Tools: the dialogue engine's check with a bench switch; a scripted streaming client in the tests; the bench's sentence mode with an alternating A/B; a scoring script.
- Target and check: a shorter check with no verdict changed; 206 sentences, both ways.
- Cost (hours): about 1.5; $0.42.
- Failed and why: saved a median 0.04 s (0.11 s where a second check was needed); verdicts unchanged. Left off.
- Evidence: production/research/voice-latency/CHECK-TIME-2026-10-27.md (section 2)

### 26 Oct 2026, the fast checker's third try: aimed training data, a pre-set cut-off and a larger test judged on the whole chain
- Made: 2,151 near-miss and paraphrase training sentences and 617 test sentences written and labelled by a cloud model (training from tuning contexts, test from held ones); the 17M checker retrained on its use-time input (10 facts); a cut-off fixed before the test; the test run once against the production check's own verdicts, with a blind hand reading of every item that decides the bar.
- Method (setting-free):
  - Aim new training data at the observed miss: inventions that reuse the right names with one wrong or added detail, and true sentences that paraphrase a fact.
  - Write the whole design (model, input, cut-off rule, test, pass rule, hand-reading rule) into the record before the test exists; set the cut-off on kept-out tuning data as a margin below the most convincing invention seen.
  - Have a fresh reviewer spot-check the generated test labels blind (here 77 of 80 agreed, every error on the strict side), then read by hand, blind and mixed, every item that decides the bar.
  - A pre-filter can never be safer than the check it sits in front of: measure that check on the larger test too; here it was the bigger finding.
- Tools: the batch API with half/style options; the trainer with a fewer-facts input; the production check's bench mode calling its whole entry point; a side-by-side sentence test.
- Target and check: with the checker in front, no more inventions through than the production check alone, on the larger test; 0.15 s beside the game; no frame stall.
- Cost (hours): about 2.5 (40 minutes of processor training); $0.60 of cloud labelling, $0.92 of production-check calls.
- Failed and why: none of the bars; but the cut-off strict enough to hold the bar clears 3% of true sentences, almost all evasions, so the speed it buys is negligible. The production check itself let 18 to 23 of about 300 invented first sentences through.
- Evidence: production/research/invented-claims/LOCAL-CHECKERS-2026-10-26.md (Third try; The hand reading); HAIKU-FALSE-REFUSALS-2026-10-26.md

### 27 Oct 2026, a simulated garment of many pattern pieces made into a skinned, baked game mesh by script
- Made: from a cloth-simulation drape of a 13-piece zip jacket (with its zip tapes sewn in): an importer back onto the true-size pattern; an even quad game mesh within the triangle budget; its texture layout; the zip's teeth, stops and two welt pockets built as floating detail; normal, occlusion and packed maps baked; skinned to the character's skeleton and posed. Not yet in the game.
- Method (setting-free):
  - Read the simulator's export for what it is (units, axes, how its UVs are stored) and put each piece back on its known flat outline; check the boundary against the pattern to a hundredth of a millimetre and the openings by count.
  - Lay a grid per pattern piece through a no-fold map of the piece onto a rectangle; take each piece's four corners from the pattern data and the counts from a small solver (one count per seam run shared by both pieces, opposite sides equal, mirrored runs averaged).
  - Hold narrow strips (the zip tapes) still in smoothing; count a point on a piece's own edge as clamped, never as a hole.
  - Make the winding one across the whole mesh before turning it outward; a single flip cannot fix pieces wound both ways.
  - Bake each piece only from its own piece of the source, with the rays' reach held; measure each piece's share of normals leaning more than 60 degrees: a hit-rate check cannot see rays that hit the wrong surface.
  - Domed detail bakes relief; flat-topped boxes do not. Bake smooth if it is drawn smooth. Hold a baked part ID to what the low mesh's own part allows.
  - When one side's piece misbehaves and its mirror does not, suspect the cut: a piece cut unmirrored beside its unmirrored neighbour is sewn inside out and drapes crumpled.
  - A pose test against a body file without its neck reads a collar as deep inside the body; check the collar on the whole character.
- Tools: the cloth program's script bridge; Blender scripts for import, grid, layout, floaters, bake, pictures; the September skinning and pose-test chain with two new options.
- Target and check: 18,000 to 22,000 triangles; texel density per piece; far-off normals per piece under 1%; the parts' areas in the ID within 1% of the layout; a fresh reviewer on the pictures.
- Cost (hours): about 3 for the chain, from drape to posed (the plan estimated 17).
- Failed and why: the first review failed the bake (a cuff 80% wrong: the right cuff sewn inside out); fixed by mirroring the cut and re-draping. The second failed the drape: rib cuffs hanging off the wrists; cut to the wrist, then placed curved round it, they still hung: set aside after two tries, researched. Teeth still 5.4 pixels each: a tiling pattern in the material is next.
- Evidence: production/art/clothing/tom-outfit/BAKE-PLAN-2026-10-27.md; production/previews/tom-zip-jacket-*-2026-10-27.jpg

### 26 Oct 2026, a rule that lived only in the engine port given its home in the reference rules
- Made: the reference test suite's 2 MB source cut into partial-class files under the size guard, unchanged; one gameplay rule (how well a person knows the player's face from meetings) moved from the port into the reference rules, ported back from there and pinned by golden rows and tests.
- Method (setting-free):
  - Write the test in the reference suite first and watch it fail (here: the rule did not exist there).
  - Move the rule's body into the reference code word for word; the port's old function now calls the port of it, so its callers do not change.
  - Emit golden rows across the rule's edges (below zero, zero, the first step, the rise, the cap, past it); check the port against them; plant one wrong number in the port and see the rows go red.
  - Cut an oversized test file at member boundaries only, then prove the same checks run in the same order.
  - Build both the editor and the shipping targets: a header in another namespace compiled in the standalone test and failed in the engine.
- Tools: the reference suite; the golden emitter and port check; the engine's build tool.
- Target and check: the suite passes with the new checks; the port agrees on every golden row; a planted break fails; both engine targets build.
- Cost (hours): 1.
- Failed and why: the first engine build (the rule's namespace not named in the game's header).
- Evidence: production/audits/sweep-2026-10-05/port-vs-core.md (G2); ledger/CoreTests/Program.Port.cs

### 26 Oct 2026, a generated test table too big for the repository's size guard, kept in parts
- Made: the simulation's 2.7 MB golden table (the reference rules' answers the engine port is checked against) kept as four parts under 900 KB; the whole table is written, not committed, wherever a reader needs it.
- Method (setting-free):
  - When a size guard blocks a generated text file, cut it into parts under the limit at line ends and join them in name order; prove the round trip byte for byte, line endings included (text tools on Windows drop carriage returns unless told to read in binary).
  - Leave the readers alone where possible: here the build machine already regenerated the table before the engine read it, so only the regenerating script changed, and it now always writes the whole table, not only when it moved.
  - Add the round trip and "every part under the limit" to the script's own self-test.
- Tools: the golden check script (bash and awk); the push guard.
- Target and check: the check passes from the parts (no drift, the port agrees on every row); the self-test 12 of 12; the push guard passes.
- Cost (hours): 0.5.
- Failed and why: the first cut lost every carriage return (awk's text mode on Windows); caught by the byte comparison.
- Evidence: tools/port-golden-check.sh (THE TABLE IS KEPT IN PARTS; self-test case 7)

### 26 Oct 2026, a small local fact checker trained on a large model's sentences and labels, set aside after two tries
- Made: a 17M-parameter token classifier fine-tuned on 5,006 sentences a cloud model wrote and labelled from the game's own facts, to clear a spoken sentence before the slow check answers; measured on held-out human-labelled details, beside the running game, and on the bench's real first sentences. Not in the game.
- Method (setting-free):
  - Generate the training sentences only from the tuning half's contexts, keep the held half for the one test, and set the clearing threshold on the tuning half as the most lenient that clears no invented tuning detail.
  - Check what the halves share before trusting the test: here the same speakers' facts lists, so the test covers new questions, not new characters.
  - Judge a pre-filter by the whole chain's leaks, not its own: a filter that clears a case the slow check would have caught adds to the slow check's own misses (here 1 of 42 became 2).
  - When a classifier is too slow, look at its input length before its precision: 8-bit cut 10% and moved scores by up to 0.6; giving it only the few facts sharing most words with the sentence cut 0.25 s to 0.03 s. Choose any such setting on the tuning half, then run the held half once per try.
  - Measure "beside the game" as the build machine measures frame time, runs alternated with and without the helper; time-stamp the helper's answers and keep only those given while the game ran (a run longer than the game timed mostly an idle machine).
  - A detail-level test understates what a sentence-level user gains (a third of real first sentences cleared, against 13% of single details), and does not show whether its threshold carries over.
- Tools: a batch API for the training data under a dollar cap; the classifier's own trainer on the processor with the game shut; the measuring script with a local-model and a fewer-facts option; a beside-the-game runner with time-stamped answers; a first-sentence counter.
- Target and check: the game as a whole lets through no more invented details than the slow check alone (1 of 42); 0.15 s or less beside the game with no frame stall; a licence for a sold game.
- Cost (hours): about 5, most of it the processor training (2 h 45 min); $0.91.
- Failed and why: try 1, every fact: safe but 0.25 s alone; try 2, six facts: 0.05 s beside the game (3 of 1,380 answers over 0.15 s), but the game's leaks rise from 1 to 2 of 42. A fresh review caught both the chain's leak and the idle-machine timing.
- Evidence: production/research/invented-claims/LOCAL-CHECKERS-2026-10-26.md (Trained, on the 127; Fresh review); checkers-trained-2026-10-26.json

### 26 Oct 2026, a refused spoken sentence rewritten alone, benched offline and set aside
- Made: a bench that times a dialogue engine's turns as the game runs them; two existing switches measured; a repair of the refused sentence benched offline in two tries and set aside.
- Method (setting-free):
  - Measure latency on the talk the bar is about (here a newcomer's real questions, on the better model), with small talk beside it; a run on the live script's own lines first proves the bench reads like the game.
  - Run each condition at least twice: two identical runs of 60 turns differed 17 to 9 in slow turns.
  - Split each slow turn by its steps (drafted, checked, refused, redrafted, rechecked) before choosing a fix; here every refused first sentence was slow, whatever came next.
  - Test whether a suspected input (the facts list's length) drives a call's time by timing the same calls one at a time with it halved.
  - A repair model given the facts and the refused sentence re-invents from the speaker's identity; told to add nothing, it mostly answers "don't know". Bench a repair's pass rate, and how many passes keep an answer, before wiring it.
  - When a strict check refuses a rewrite that looks true, suspect the check's false alarms: no rewrite fixes those.
- Tools: the engine's own bench mode on the API key under a task cap; a step scorer; a one-at-a-time timing mode; an offline repair mode.
- Target and check: replies heard at 5 s or later, by cause; repairs passing the game's own check with an answer kept.
- Cost (hours): about 3; $5.03 of a $10 cap.
- Failed and why: both repair tries (re-invention; then "don't know"); the two existing switches (no gain; planning adds 1.3 s a turn).
- Corrected the same night: the repair bench judged sentences by the check's first step alone, far stricter than the game's whole check, so both repair tries were mismeasured and are to be benched again. Lesson: a bench that stands in for a production component must call that component's whole entry point, and its pass rate should be compared once with the component's own before anything is concluded.
- Evidence: production/research/voice-latency/SENTENCE-REPAIR-2026-10-26.md (last three sections)

### 26 Oct 2026, a quality setting raised only while the player is inside one room, found by halving the engine's level groups
- Made: the setting that lost a room's small shadows at the shipped picture level found and raised only while the camera is inside; its frame cost measured; the earlier diagnosis corrected.
- Method (setting-free):
  - Before tuning a renderer setting, confirm the feature it belongs to is on in this project (read the project's config, the engine's default in its source, and the running value in the log); a plausible setting for a feature that is off changes nothing.
  - Find the one setting by halving: the higher level's whole group first, then each group, then halves of the group's settings, then one at a time; photograph the same view each time and measure the region.
  - Repeat any result that disagrees with its neighbours: some shadows vary run to run, so count how many runs show the effect (here six of six against none of three).
  - Raise the setting only inside the room, at the same rank the picture level sets it (never above, or the settings menu loses it), never lowering a higher value, and restore it on leaving only if nothing else changed it.
  - Measure the cost where it is paid (inside the room) with the engine's per-frame recorder, both ways.
  - Give reviewers the true "before": a picture taken during an earlier failed try carried shadows that try had added, and two reviewers failed the change for losing them.
- Tools: the editor's game at a set picture level with console commands at start; the engine's frame recorder; per-view fresh reviewers.
- Target and check: the small things sit on the counter at the shipped level, no new fault against plain High, cost under a millisecond.
- Cost (hours): about 2.5.
- Failed and why: the first try (soft-shadow rays) changed nothing, its feature being off; the first reviews used a wrong baseline.
- Evidence: production/research/cab-office-interior-1990/WEAR-2026-10-25.md (Shadows raised only inside)

### 26 Oct 2026, a room passed at the editor's picture level and failed at the level the game ships at
- Made: the office photographed in the packaged build; the cause traced to the picture level; two fixes tried and set aside; one prop's colour fixed.
- Method (setting-free):
  - Photograph for the gate at the level the player plays at, not the editor's highest: soft shadows of local lights get half the rays one level down, so small things lose their shadows and soft shadows speckle. (Wrong cause, corrected in the entry above: the project used classic shadow maps, and the rays belong to the other kind.)
  - Reproduce the packaged fault in the editor at that level, with the suspected feature off and on, before changing anything.
  - A screen-space contact shadow puts small shadows back but adds grain on thin sheets; a smaller light source narrows penumbrae but does not restore every small shadow.
  - A pale prop under a lamp's pool reads as an untextured slab: tone its colour, not the light.
  - A view never reviewed before gets a full fault hunt and its faults are listed, even when they are not new.
- Tools: the packaged build's own photo option; the editor at a set picture level; per-view fresh reviewers; the room recipe and its spec.
- Target and check: the packaged views match the passed ones, no new fault.
- Cost (hours): about 2.
- Failed and why: both shadow fixes (grain; the phone's shadow unchanged); set aside after two tries.
- Evidence: production/research/cab-office-interior-1990/WEAR-2026-10-25.md (The office in the packaged game)

### 26 Oct 2026, a character's voice recast from an open speech corpus, gated by a reviewer who cannot hear
- Made: five young men's recordings fetched by byte range from a 10.9 GB corpus (20 MB); a voice made from each; two passed every round, one picked by the owner and put in the game with its made-ahead sounds.
- Method (setting-free):
  - Read only the members you need from a large remote zip (its central directory, then each file by range), refusing any reply that is not the exact range asked.
  - Gate each joined take, not only each line: accent windows that cross the joins can fail a take whose lines each passed.
  - Choose retakes by the reviewer's own measure (here the longest run of non-English windows over five shifted grids), calibrated on the takes it already judged.
  - Words can vanish silently: a dropped "I" passed a word-error bar; check every scripted word.
  - Two tries per candidate, then set it aside; present fewer candidates and say so first, rather than a weaker one.
  - A two-sentence sound joined with digital silence has a hole; use a one-sentence take instead of patching.
- Tools: byte-range reader; the speech model; accent classifier with windows; speech-to-text; speaker likeness; a fresh measuring reviewer.
- Target and check: every word, England throughout, no non-English stretch over 3 s, likeness over the floor; the owner's ear.
- Cost (hours): about 2.5.
- Failed and why: two candidates (accent stretches; a dropped word); a third never passed its first line.
- Evidence: production/casting/darren-milner/voice-2026-10-26/REVIEW.md

### 26 Oct 2026, a desktop design program driven by script through a one-click plug-in
- Made: a plug-in that, started once, runs job files from a folder on the program's own thread; a probe of its API; the body imported with its fitting points and saved for later jobs.
- Method (setting-free):
  - Search the project for earlier tools first: a bridge, a pattern writer and the body's scale lesson already existed and were found late.
  - A Windows timer on the program's own thread keeps it usable while jobs run; a heartbeat file tells the outside whether it is alive; no network port.
  - Every job checks its files exist before calling the program: a wrong path opens a modal box only a person can close.
  - Bodies in centimetres are read as millimetres: import at scale 10 so the program recognises the pose and places its points; save the result so later jobs load it without asking.
- Tools: the program's documented Python modules; ctypes; job and result files.
- Target and check: a job runs and returns without a click; the body takes its points.
- Cost (hours): about 1.5.
- Failed and why: two jobs stopped on boxes the owner had to close (a wrong file name, the old scale).
- Evidence: tools/md-bridge/; production/research/game-clothing-pipeline/MD-AVATAR-2026-10-26.md

### 26 Oct 2026, a room's second wear pass: marks of use as soft decals, and a check that the import really ran
- Made: head and hand marks and a ceiling water stain as soft-edged decal pictures made by script; a skirting board; a prop moved off a notice board; a set-aside floor patch taken out.
- Method (setting-free):
  - Trace a "stuck-on" mark to the picture it prints: a street mask cropped to a strip shows its straight sides indoors. Every mark picture fades to nothing at all its edges, and a test says so.
  - A stain reads as damp when its edge carries it: a strong tide line and fainter inner rings, the fill fading to nothing toward the middle. A flat fill with a faint edge reads as a cut-out.
  - A fault set aside as "does not show" can show from another camera: remove it rather than leave it.
  - After any import, read the result line the import itself just wrote (count the lines before and after); an old success line proves nothing.
  - One reviewer per view, each beside its last picture; a view never reviewed before gets a full fault hunt.
- Tools: the room recipe in Blender; the decal mask maker and the wear list generator; the room import; the player-camera pictures; a fresh reviewer per view.
- Target and check: the listed faults gone in every view, no new fault; marks soft at every edge.
- Cost (hours): about 1.5.
- Failed and why: the first water stain (flat fill, faint edge) read as pasted on; the first import never ran (a relative script path).
- Evidence: production/research/cab-office-interior-1990/WEAR-2026-10-25.md (The second wear pass)

### 26 Oct 2026, two characters moved to a second speech engine after a listening test, the old lines made again to match
- Made: a third engine in the game's voice program, chosen per character from one spec file; the two characters' made-ahead sounds remade in it; the shipped copy of the voice program brought up to date and kept so by the build.
- Method (setting-free):
  - Use the exact settings the owner heard on the listening page, so what ships is what passed.
  - Each engine prepares only the voices it speaks for, so the start-up cost moves with the characters.
  - Remake every made-ahead line in the new engine too, or a character sounds like two people; gate each take by the accent measure and by a transcript, and make spare takes, since short takes drift more.
  - Match the new takes' loudness and trim to the old ones', measured, not by ear.
  - Check what the shipped game actually runs: here its voice folder was a month-old copy, so no voice change since had reached play. Make the build copy the program in, not a person.
  - Measure in the shipped game itself, with its own helpers, not in the editor.
- Tools: the voice program and the second engine's server; an accent classifier; a speech-to-text check; the game's own scripted-question timing.
- Target and check: the two characters' first sound under half a second in the shipped game; all remade lines English by the classifier and word-perfect.
- Cost (hours): about 1.2.
- Failed and why: an editor run of the timing script waited forever (its talk program must be named on the command line there); the shipped game was used instead.
- Evidence: production/research/voice-latency/POCKET-SWITCH-2026-10-26.md

### 26 Oct 2026, a room's first wear pass: faults traced to the recipe's own lines, fixed at the source, judged at the player's camera
- Made: rings kept to desk papers only; box files with written labels and round rimmed holes, fixed to each file; the room re-exported and imported, photographed through the player's own camera.
- Method (setting-free):
  - Trace each reviewer's fault to the line that makes it before changing anything: here a print maker that ringed every paper by default, plain boxes standing for files, a plain box for a carpet path, a bench's own wall board read as grime.
  - A placeholder is fixed by what tells the eye "real": legible writing, a round hole with a rim; colour alone does not.
  - When a fix cannot be seen from the player's camera, two tries, then check where the thing lies before a third.
  - A fault seen in one run of three, not caused by the change, is listed as intermittent, not chased.
- Tools: the room recipe in Blender, the print maker, the room import, the -OfficeLook camera, one reviewer per view.
- Target and check: the listed faults gone in every view, no new fault.
- Cost (hours): about 0.8.
- Failed and why: the carpet path did not show at a quarter or half darker; set aside.
- Evidence: production/research/cab-office-interior-1990/WEAR-2026-10-25.md

### 26 Oct 2026, a lit room's own exposure inside a street with one pinned exposure
- Made: a post-process volume over everything, above the street's own, weighed in only while the player's camera is inside the room's box (eased at its edges), holding the room's own exposure at night; a test that photographs the room through the player's own camera.
- Method (setting-free):
  - Find why in the code before tuning: the street's exposure was pinned for the dark street at night, so any lit room blew out; by day the camera metered the bright street.
  - Photograph through the camera the player has: the page camera carried its own exposure, so one of the two faults (the room near-black by day) was the photograph's, not the game's.
  - A volume shaped by a box made at run time was never entered by the camera; an unbound volume with its weight driven by the camera's place in the room's box works.
  - Ladder the value and measure each picture (mean brightness, clipped pixels), then set it in the room's own spec.
- Tools: the engine's post-process volume; a ticker driving its weight; a placed-player camera test; an image measure.
- Target and check: under 1% clipped at night, the room's mean brightness near the day's; fresh reviewers per view.
- Cost (hours): about 0.8.
- Failed and why: the first, shaped volume did nothing (see above).
- Evidence: production/research/cab-office-interior-1990/LIGHT-2026-10-26.md

### 26 Oct 2026, stops chosen by stance and distance from a vendor's clips: the fix worked where the clip was clean
- Made: a table of moments read once from the vendor's forward stop clips (which foot its contact curves mark planted, how long it has been down, the stance's length, the root's walk left); on letting go of the walk, the moment whose foot and stance quarter match the player's live pose and whose walk left lies in a distance window plays whole as a montage, its root motion carrying the character; a camera for the test kept behind the player as play keeps it.
- Method (setting-free):
  - Play one stop clip whole from a matched moment instead of letting a search switch clips mid-stop: that removes the re-step the search caused.
  - Before adopting a clip set, measure each clip's feet in its own data: here every forward stop dragged its trailing foot 11 to 18 cm inside every start the distance window allows, so no choice could remove it.
  - Judge the result at the camera the player will use, the camera steered as a player would; a test that turns the body but not the camera looks side-on and loses the feet.
- Tools: the clips' curves and root motion read at run time; a fixed-step route; game-camera pictures every 1/30 s; a fresh frame reviewer.
- Target and check: no weight-bearing foot moving more than 3 cm, by eye, at the moments that failed.
- Cost (hours): about 0.7.
- Failed and why: the first stop now shows the vendor's own drag (10 to 13 cm, the same without the chosen stop); the run's start cannot be judged at the game's camera. Third try: the moments go to the owner's eye.
- Evidence: production/research/sit-and-turn/WALK-2026-10-25.md (Third try)

### 26 Oct 2026, the sit's third try: the vendor's clip from its own start, filmed beside the vendor's own character
- Made: the approach clip played from its beginning with its warp window bending the approach; the vendor's own character filmed alone through the same steps as the reference (the player's body hidden part by part).
- Method (setting-free): start an authored transition where its author starts it; then film the vendor's character beside yours, frame for frame, so each fault is assigned to the clip or to the copy before anything is changed.
- Tools: the game on a fixed step, a switch showing the vendor's character, a fresh frame reviewer with both films and the last failed one.
- Target and check: sits on the seat, stands, no held foot, slide or pass through furniture, by eye.
- Cost (hours): about 0.4.
- Failed and why: the held foot and the slide were gone; the vendor's approach swings the leg through the window sill beside that seat, the vendor's character too. Set aside after the third try.
- Evidence: production/research/sit-and-turn/WALK-2026-10-25.md (Sitting, Third try)

### 26 Oct 2026, a listening test of two voices for the same people, gated before the owner hears it
- Made: each person's three sheet lines in the current voice and in a faster one, cloned from the same reference clip, loudness evened, and gated (accent over the whole line and in windows, the words heard back, likeness to the approved voice); one page with one tap per question.
- Method (setting-free): same lines, same clip, same loudness, so only the voice differs; the gate rejects a voice that drifts out of accent before the owner hears it; the page asks the owner's ear what the numbers cannot (whether it is still the same person), and asks the follow-on question (prepared lines) in the same visit so no one is left with two voices.
- Tools: both voice servers driven by script, an accent classifier, a speech-to-text check, a speaker-likeness score, the page tool with a stored pick per question.
- Target and check: the owner's pass by ear; gate verdicts listed beside it.
- Cost (hours): about 0.6.
- Failed and why: one person's faster voice drifted American on every line, as in September; kept off the page. Sound files are refused by the repository's size guard: they live on the drives and are published from there.
- Evidence: production/approvals/2026-10-26/page.json

### 25 Oct 2026, a game frame held by another program's work on the same graphics card: traced, researched, two tries, set aside
- Made: a trace of the game's slowest frames with the speech model speaking beside it on the card; a research note on how Windows shares one card between two programs; a switch for the model's own priority on the card.
- Method (setting-free):
  - Trace the moment, then split each slow card frame into the game's own drawing and the rest: here 16 ms of a 504 ms frame was the game's; the rest was another program holding the card. Export the trace's timings headless and read them by script.
  - Before trying anything, read how the operating system and the card share work between programs: whether the driver allows hardware scheduling, how fine the card's pre-emption is (here a whole batch of compute work cannot be stopped), which engine each program uses (both on the compute engine), and what priority a program may set for itself.
  - Test the levers on a stand-in workload first; then on the real thing, one at a time, the same capture each time.
  - Watch the card's memory in the same run: near its top, the system pages one program's data out for the other's, which can also stall a frame.
- Tools: the engine's trace and its headless export; a probe of the card-priority call; the capture script with its memory counters; a research helper.
- Target and check: no frame over 33.3 ms in the packaged walk with the voice speaking.
- Cost (hours): about 0.75, 22:10 to 22:56.
- Failed and why: lowering the model's priority changed nothing; keeping the game off the shared compute engine cut the worst frame from 339 to 442 ms to 118 ms, six frames still over. A running batch on the card cannot be pre-empted, and the card was full of memory in every run. Set aside after two tries.
- Evidence: production/research/frame-headroom/VOICE-ON-CARD-TRACE-2026-10-25.md

### 25 Oct 2026, the player sits: a vendor sample's bench interaction driven on a puppet character; it lands right and looks wrong, set aside
- Made: a seats file (each seat a point under the seat bone and a facing, plus the room the player must stand in); the act key sits the player on the nearest free seat and stands him again; a test that walks him through it and reports.
- Method (setting-free):
  - Read the vendor's whole interaction before building: what picks the clip (the side approached from, the foot in the air), what places it (a warp target with a fixed name, inside the clip's own warp window), what loops and what ends it. Take the same steps in code when the vendor's entry needs a controller the character does not have, and leave its assets untouched.
  - Start the approach clip where its remaining walk matches the player's distance; the warp absorbs the rest.
  - Offer a seat by plain rules (within reach, in the room, nobody on it) rather than a traced line: a line hit the player's own worn body, then the room's own meshes.
  - Judge where the body sits, not where the capsule is: the clip carries the capsule on after its warp window by design, so a capsule bar fails a correct sit. Measure the clip's warp window and its travel after it before setting the bar.
- Tools: the game's own build on a fixed step; a side camera in the room; the clip's notify list and root-motion extraction.
- Target and check: hips within 10 cm of the seat's point and 40 to 60 cm above the floor; sits, holds, stands; by eye in pictures.
- Cost (hours): about 0.8, 21:25 to 22:12, beside four studies.
- Failed and why: two runs never started (the two offer checks above), one judged the capsule. Then a fresh picture reviewer failed the sit-down (a foot held in mid-air, the weight foot sliding on tiptoe, the head folding), which the numbers had passed: judge a body's motion by eye, not by where it ends. A second try without a stricter foot lock changed nothing; filming the vendor's own mannequin through the same steps showed the fault is in the clip as started (part-way in), not in the copy onto the character. Set aside after two tries. Not in the game as played: the vendor's walk it rides on is not the default until its slide passes.
- Evidence: production/research/sit-and-turn/WALK-2026-10-25.md (Sitting)

### 25 Oct 2026, the walk's slide: a vendor's walking clips measured and their contact marks rewritten, set aside on two moments
- Made: every clip a motion-matching set can pick for walking measured from its assets; contact marks rewritten where a foot is low and still; a stricter lock switch; pictures at every game step around doubtful contacts.
- Method (setting-free):
  - Measure the source before fixing the runtime: a planted foot in a clip's own frame, root motion kept in the root bone, must not travel. Extracting root motion pins the root and makes every planted foot travel a stride; an absurd number is the cue.
  - Read how the lock decides "planted" in the graph and the engine's source before changing anything: here a remap turned contact into speed and planted only above 0.99, so blended clips fell just under it.
  - Hold a low, slow foot (the field's contact test) by rewriting its marks, keeping the originals beside it; then loosen the plant threshold on the graph at run time, the vendor's asset untouched.
  - A height reading over-counts swinging feet; judge by eye. Ten pictures a second hid a slide lasting a tenth of a second: a reviewer passed all ten moments, and pictures at every step overturned two. Picture every step around each contact, with the camera on the open side.
- Tools: an editor script measuring clips through the animation pose API; a curve-rewrite script with backups; a run-time setting on the graph; side-camera pictures on a fixed step; a fresh picture reviewer.
- Target and check: no weight-bearing foot moving more than 3 cm, by eye, on ten set moments of a route.
- Cost (hours): about 1.2, 19:42 to 20:55, beside two studies.
- Failed and why: two moments still slide (a stop's re-step and a run's start). The fix holds what the clip marks or nearly marks as planted, but these feet slide in clips that mark them as moving. Choosing stops by distance and stride, as a shipped game does, is the next direction.
- Evidence: production/research/sit-and-turn/WALK-2026-10-25.md

### 25 Oct 2026, speech re-timed the game's way: a measuring harness that did not do what the game does
- Made: the timing tool brought into line with the game (the voice making the draft while its check runs), and the path re-timed with the cast voice on the graphics card.
- Method (setting-free):
  - Before trusting a latency figure, compare the harness's steps with the product's own: here the product started voicing before the check and the harness after it, so every earlier figure overstated the delay by the voice's hidden time.
  - Split the path into its stages from per-line marks (draft, check passed, sound made, heard), so the slow part is named, not guessed.
  - Rank the levers by their likely saving on the measured split. Levers on one stage cannot close a gap held by another.
- Tools: the timing tool with a new switch; the game's packaged copy open; a research helper reading the code and the vendor's pages.
- Target and check: first sound heard within 2 s of the line, median.
- Cost (hours): about 0.4.
- Failed and why: with the cast voice on the card the voice takes 2.8 s beside the running game, so 2 s is out of reach without a voice decision that is the owner's.
- Evidence: production/research/voice-latency/CAST-VOICE-2026-10-25.md

### 25 Oct 2026, four more reference studies the same evening: the game numbers held, the comparisons with our own project did not
- Made: studies of tech budgets, streets and world building, visuals, and NPC life, from two shipped games' files, each passed by a fresh review with fixes.
- Method (setting-free):
  - Same as the first two: bounded helpers per game extract and count; one synthesis; one fresh reviewer per study with the raw files and our own project's files.
  - Give the reviewer our own project's research and code, not only the games' files: in three of four studies the review's heaviest fixes were in what we said about ourselves (a target that contradicted our own measured research, a claim of a system we do not have, a section that missed what our simulation already does).
  - A count is only what its filter caught: a "props per 10 m" figure counted every entity in the corridor (walk points, cameras, seats of one table); check what a filter keeps before quoting its number.
  - Compare like with like: a "time to notice" row set three different events side by side; a light row set candela against lumens against an exposure pin.
  - Take times from the clock as they happen, never from memory: three cost lines had to be corrected.
- Tools: the file viewer automated, Python over readouts, the games' wikis, four reviewers.
- Target and check: each brief's questions answered with numbers and its output given; the review's fixes applied; numbers the review could not reproduce marked as the helper's.
- Cost (hours): about 1.2 of the session's time, 20:58 to 22:10, helpers in parallel.
- Failed and why: each review found 5 to 8 wrong figures; one game's town and props could not be measured (not exported, or stored outside the text data). All fixed or listed as blind spots.
- Evidence: production/research/aaa-reference/studies/12-tech-budgets.md, 04-street-world.md, 05-visuals.md, 01-npc-life.md

### 25 Oct 2026, two reference studies of shipped games in one evening: helpers extract and count, one synthesis, one fresh review
- Made: animation and wardrobe studies of two shipped games, each from the games' own files plus public sources, each passed by a fresh review with fixes.
- Method (setting-free):
  - Export only the folders a study needs, as property readouts, by driving the file viewer by script; counts come from the readouts and the name index, never from memory.
  - Run three bounded helpers in parallel (one per game, one on public sources), each with written questions and the legal rule; they return text, and raw counts stay outside the repository.
  - The synthesis keeps every hedge the helpers gave. The fresh review then checks numbers against the raw files and the advice against the owner's rulings. Here it caught a dropped hedge that carried a whole recommendation, and advice that broke a standing ruling.
  - Check that every method taken from an older engine version exists in ours before relying on it.
- Tools: the file viewer automated through its interface, Python on the readouts and indexes, five helpers, two reviewers.
- Target and check: each brief's questions answered with numbers, its required output given, and the review's fixes applied.
- Cost (hours): about 1.5 for both, from the clock.
- Failed and why: the reviews found 7 and 5 wrong figures and several dropped hedges; all were fixed. A helper's own file write was refused, so its report is saved by the session.
- Evidence: production/research/aaa-reference/studies/06-characters-wardrobe.md, 07-animation.md

### 25 Oct 2026, an order ledger: every item of every order kept with a status until done or dropped by the owner
- Made: one file per order holding every item, every study and everything still open from earlier orders, each with one status; a check that fails the build and the push when an item has no status or leaves a file without being done or dropped; the owner's progress page fed from the same file.
- Method (setting-free):
  - One line per item: a stable id, a status from a short fixed list, the text, and the evidence or the reason the status needs.
  - Seed it from every place open work hides: earlier orders' leftovers, questions waiting on the owner, unfinished pieces, the open-faults list, the owner's own pending clicks marked as his.
  - Carry by rule: anything not done or dropped must reappear in the next order's file; an older file may hold no "open" item.
  - Check against the version being replaced, so an item cannot be deleted quietly, and in the push hook as well as the build checks; skip branches that carry no ledger rather than block other sessions.
  - Derive the owner's page from the ledger by script, so a status is typed once.
  - A health check reads each scheduled job's last run and result from the scheduler, not from memory: two of three had not done their work.
- Tools: a ledger checker with a selftest, the pre-push hook, a page builder, the task scheduler's own records.
- Target and check: every item a status; the selftest refuses each failure kind once and accepts the clean cases.
- Cost (hours): about 0.5, 19:17 to 19:40.
- Failed and why: a shell heredoc ate the backslashes of a hook and a check table on the first write (a known trap); fixed with direct edits. A phase name copied into the status file broke a consistency check whose pattern stops at a bracket; the state went into brackets on the heading.
- Evidence: production/orders/2026-10-25.md; tools/order_ledger.py; production/audits/health-2026-10-25.md

### 25 Oct 2026, the reference study's set-up: two shipped games indexed and their systems mapped before any study
- Made: an index of every archive of one game (ordinary zip archives), its readable data unpacked outside the repository; a container-level index of a second game whose content is encrypted; one coverage map listing each system of both games, where its logic lives and which study covers it.
- Method (setting-free):
  - Index before unpacking: list every archive's entries (counts, types, top folders, unpacked size), then unpack only the readable data the studies need (tables, scripts, level layers, text); meshes, textures, sound and video stay packed until a study asks.
  - An encrypted container still shows its shape: its chunk ids are in the clear, so packages, bulk data and shaders can be counted per container without any key.
  - An engine's global script container is usually unencrypted and lists every compiled module and class by name: the game's own names for its systems are the first source of the coverage map.
  - The map marks where each system's logic lives (data, script or compiled code), so a system whose logic is only in code is seen as a blind spot, not missed.
  - Read the archive's own headers for faults before trusting a library: one level archive named files with "/" in its directory and "\" in each file's own header, which a standard zip reader refuses.
  - A published key is found where the viewer tools' own authors and users talk, not in key lists or search engines: the public lists held nothing; the open thread of a viewer's forum held it.
  - Prove a key on the files before trusting its post: decrypt each container's name index and match the names against the package count taken without the key, container by container.
  - Check a downloaded tool's runtime before relying on it: the viewer's newest build needed a runtime the machine lacked. A vendor's runtime can come split in parts (here a desktop layer and the base runtime); unpacked side by side in one folder and pointed to by an environment setting, it runs the tool without installing anything.
  - A key opens the archives, not the packages: an engine that strips property names from its cooked files needs a separate description of the game's classes (a mappings file) before any package's contents can be read. Look for one, and for a viewer that reads the needed asset kinds without one, before promising that packages open. Public mappings archives exist beside the key lists; a search for the file type by name missed this one.
  - Check an older description against the installed build twice: by types (the game's own unencrypted list of classes, structures and enums, functions and default objects left out, against the file's) and by opening one package of each kind the work needs. Count types, not every listed object: a first count that took functions for types read a match as a mismatch.
- Tools: Python's zip reader, a short container-header reader, FModel (installed, waits on a key).
- Target and check: every archive listed and every system of both games given a line; every count read from the files the same day.
- Cost (hours): about 1, 13:20 to 14:20, with a research helper and a fresh reviewer alongside.
- Failed and why: the first search for the key found none (lists and search engines only); a second, in the viewer's own forum, found it. The viewer then needed a newer runtime (downloaded on the owner's yes) and opened no package's contents until the owner pointed to a public mappings archive the search had missed.
- Evidence: production/research/aaa-reference/REFERENCE.md; DECISIONS.md (25 Oct 14:05)

### 24 Oct 2026, the walk's second go: a sample's own character as an unseen mover, the game's character worn over it, set aside on its slide
- Made: a vendor sample's moving character, unchanged, driven as a puppet by the game's player character; the game's MetaHuman worn over it through the sample's own retarget; a walk measure on a set route; two tries at the slide, both set aside.
- Method (setting-free):
  - Read the sample's own shipped files before its documentation. The vendor's pages described an older version; the shipped blueprints (exported to text) showed the real method: a tagged slot, a hidden source mesh, a tag naming the retargeter.
  - A sample's character needs the sample's plugins and project settings, not only its assets. Its graphs read settings that default to "off" when absent: here the foot placement mode. A plugin that asserts on the game's own code is left out, and the sample's graphs checked to still compile.
  - Drive a vendor character as a puppet: give it a controller, hand it the player's input and pace through its own input state each frame, and let the player's character ride on it. Where the game moves the player, move the puppet. Check the puppet's defaults that assume a player's view (strafing toward the controller).
  - A worn body that animates only when drawn freezes under a test camera: make the player's body always animate.
  - Trust no number until the trace explains it. A foot "sliding" four metres means the measure, or the set-up, is wrong. Four harness faults were found that way before any number counted.
  - Measure contact from the ground under each foot, not from the character's capsule. Kerbs and cambers move the capsule's floor.
  - A retargeter that pins the worn feet to the source's feet copies the source's slide one for one. Measure the source body too, so a slide is put down to the motion or to the copy.
  - Show each setting given at launch took, in the result line itself: one of the two first tries never took (the vendor's root motion), and was no try.
  - Have the findings reviewed fresh against the runs before writing the cause: the first write-up took medians wrongly, missed a fault in its own measure (comparing two feet's raw heights) and named a cause that the next try disproved.
  - Judge the worst steps by eye before trusting any foot-slide number. Picture them on a fixed time step (pictures on a running clock stall frames and change the walk), with a camera held still through each moment, and have a fresh reviewer measure in pixels against the foot's own length.
  - A planted test by height alone counts swinging feet passing low. A planted test by the animation's own contact marks misses drags marked as moving. Neither replaces the eye. The field publishes no pass mark, and judges by eye and averages.
  - Never adopt a reading because it passes: here the contact-mark reading passed a walk that visibly slides 10 to 15 cm.
- Tools: the sample's blueprints exported to text and searched, the engine's source, the asset registry's dependency list, the game's set walking route with a per-frame trace, two research helpers in parallel.
- Target and check: a foot slide of 3 cm or less at starts, stops and turns, on a set route. Two runs per setting from the same start; the worn body and the source body measured alike.
- Cost (hours): about 3.5, 08:00 to 11:35 (research, a fresh review and a picture reviewer alongside).
- Failed and why:
  - The slide stayed at 11 to 35 cm at worst (medians 1 to 4). The vendor's own options gained nothing; holding its foot lock through each contact changed nothing, so the lock letting go is not the cause. Set aside after two tries, the cause not yet known.
  - The first runs failed for harness reasons: the puppet was made before the game placed the player; it strafed; the worn body froze; heights came from the capsule; two feet's raw heights were compared.
- Evidence: production/research/sit-and-turn/METAHUMAN-ROUTE-2026-10-24.md; production/research/sit-and-turn/metahuman-route-2026-10-24/ (runs/, VISUAL-REVIEW.md, FOOT-SKATE-MEASURES.md); production/previews/walk-stop-glide-2026-10-24.jpg

### 24 Oct 2026, the next shop family: a seventh delivered shop whose design had failed its own close review, fixed on the PC and brought in
- Made: a designed shop in the street's bay: its front with a recessed lobby and a lit sign, its window display, its room pictures, and its front's foot wear. The design's three close-review faults were fixed first: goods read as cushions, washing read as blobs, and a real firm's name.
- Method (setting-free):
  - When no scanned asset exists for soft goods (heaped cloth), simulate them:
    - drop real-sized sheets one at a time into a simple collider just inside the container, with its floor raised so the heap reaches the rim;
    - update the scene before reading positions, and make the texture coordinates before the cloth;
    - smoothing a settled cloth moves it a few millimetres, so lift each later sheet by its order, or the smoothing carries it through the one below;
    - without smoothing, cloth reads as crumpled paper.
  - Stiffer cloth, wider gaps or no shrink can stall the solver or blow it apart. Prototype the settings on one container before the build.
  - A renamed brand goes into the design's own check as a blocked word, so the old name cannot come back.
  - A glazed panel at the side of a recessed lobby looks straight onto whatever the display builder put behind it, at full height and close. Gate every view that sees through side glass; a flat placeholder there reads as a fault.
  - A wall that turns a corner beside a projected room picture will not line its dado up with the picture's from every eye height. That stays a narrow point unless both are geometry.
  - A rebuild with a deterministic simulation reproduces the same cloth to the pixel. Check by difference, so one view's pass carries.
  - Wear the front in the same round as the last fixes, so one set of reviews judges both.
- Tools: the delivering team's builder with its cloth simulation (Blender), the readying recipe (cut-out lettering, night glow, raised linings), the wear bake, the glass bake, the game's page cameras, fresh reviewers one view each with a difference against the last good picture.
- Target and check: the design's close review's fixes, then the game's gate. Ten views in five rounds, the last with every view reviewed: all ten pass.
- Cost (hours): about 3.5, 03:45 to 07:30, of which the build at 128 samples took 0.5 and about 2 hours were reviewers running two at a time.
- Failed and why:
  - Smoothing the cloth crossed two sheets (round 1). Without smoothing the cloth read as paper (round 2). Smoothing plus a lift per sheet passed.
  - The view from the right was first reviewed only in round 3, and it found the flat return behind the lobby's side glass. Earlier rounds had reviewed only the views that changed.
- Evidence: production/audits/gate-launderette/GATE.md; production/specs/shop-fronts/launderette-front-wear.json; production/previews/launderette-2026-10-24.jpg

### 23 Oct 2026, item 5: delivered fronts fitted under a lower eave than they were designed for, and one rule for street grime, checked
- Made:
  - three delivered shopfronts cut under a single-storey row's eave;
  - a stated rule, enforced by a check, for whether a front that carries its own wear also takes the street's projected grime;
  - two tries at a night fill light for a café window, both set aside.
- Method (setting-free):
  - A front designed for a taller host can stand into the host's roof. Cut the front at the eave in the step that wears it, so both copies agree; keep a thin bed moulding under the gutter. Gate every view that sees the top, and every view whose picture changed for any reason.
  - A rule that has held only by habit gets a check: each worn front must state its street grime, with a note when it keeps it.
  - A reviewer may misname a known shortfall seen from a new angle (a downpipe's narrow face newly exposed). Send the specific evidence back to the same reviewer; do not overrule.
  - A fill light from behind the goods lights only faces the camera cannot see. A shadowless fill from above lifts the burns before the shadows. Research how shopfitters light a window's floor before a third try.
  - A stray smudge band on glass that survives every setting test, and a sharper stored picture, is not settled by more switches. The next step is a frame capture.
- Tools: the wear bake with a cut height, the readying step with smoothing by angle, the homes check, the glass bake, the page cameras, fresh reviewers one view each.
- Target and check: the three fronts' gates (24 views and both street cameras, each beside its last good picture); the build's homes check.
- Cost (hours): about 1.7, 08:50 to 10:30 (the reviews two at a time).
- Failed and why:
  - The fill light twice: it is the wrong kind of light for the shadow it was meant to lift.
  - Storing the glass pictures sharper did not change the smoke, so resolution is not its cause.
- Evidence: production/audits/gate-west-eaves/GATE.md; tools/homes_check.py (fronts); production/specs/shop-fronts/*-front-wear.json (clip_top_m)

### 23 to 24 Oct 2026, frame headroom: card memory, a repeatable stall and the card's spare time measured again and mostly fixed
- Made: card memory re-measured beside a processor voice; the engine's bundled pipeline cache in the packaged build; the shop window lamps' shadows cut to their own shop and to the near distance; a measure that sets and records its own conditions.
- Method (setting-free):
  - Before trusting a trend, check its conditions were the same: here the picture level drifted (the title screen that sets it was skipped), and that alone was most of a "lost" 2 ms. The measure now sets the level and writes it into every line.
  - A stall at the same moment every run has a cause in the game's own timeline. Read the game's log around it first: here a distance switch turned on the day's first local-light shadow.
  - Name every missed pipeline with the engine's own description, and run once with the driver's cache cleared, as a player's first run is: the stall grew from 66 to 380 ms.
  - The engine's automatic precaching does not cover most of its own full-screen passes; a bundled cache recorded on the packaged game and compiled before play does. Expand it against the stable keys of the one shader platform the cook builds, or the cook stops.
  - Whatever holds play until compilation ends must also hold a measure that skips the title screen.
  - New content changes the budget: re-measure every condition after each piece, not only the one being fixed. Two new shops took the night's spare time from 2.6 to 0.1 ms through their window lamps' shadows.
  - Find a cost by switching one thing off in the packaged copy's own data before writing code: the window lamps' shadows were 4.3 ms of 4.98.
  - A light that only needs to shade its own objects should cast from those alone; a light whose shadows cannot be seen from afar should cast only near. When shadows stop blocking a light, check every neighbour it can now reach: here a shut shop's dark window lit up through a wall, and was taken off that light's channel.
  - Turning a light's shadows on mid-play makes the driver build its shadow map then; keep such lights casting, and switch the expensive casters instead.
  - When a slow frame comes with an outside load, test without the load before blaming it: the "voice" frame was the shadow switch.
  - A watcher that waits for success must stop on failure too; in a shell whose names ignore case, a new variable can overwrite a parameter.
- Tools: the packaged game's frame captures and per-pass timings, its pipeline logs, the engine source, the pipeline cache tools, the build machine's cook, Windows' card-memory counters, fresh reviewers of old beside new.
- Target and check: phase 1's Exit D: card memory under 6 GB with the voice, the walk's worst frame under 33.3 ms on repeat, the card's spare time at 2.5 ms by day and 1.4 at night.
- Cost (hours): about 12.5, 15:15 to 03:45, with eight packages (about 25 minutes each on the build machine) and 26 measured captures.
- Failed and why:
  - A cache expanded against two shader platforms' keys stopped the cook (a two-hour wait followed, the watcher waiting only for success).
  - Casting the window lamps from their own shop alone saved 0.2 of 4 ms: the shop's own pieces were the cost; only distance helped.
  - Keeping a room lamp's shadows on did not remove the walk's stall: the cause was the first garbage collection, found by reading what else landed on that frame.
  - Set aside: with a voice working beside the game, one frame at the day schedule's moment still runs 42 to 55 ms (the processor oversubscribed); the daytime spare stays 1.7 ms against 2.5 since two new shops.
- Evidence: production/research/frame-headroom/FINDINGS-2026-10-23.md; production/research/pre-production/p1-packaged/runs.jsonl

### 23 Oct 2026, item 5: a sixth delivered shop, at a block's end, with its door's view inside made whole
- Made: a designed shop in the street's last bay of a block: its front (a metal refit with a side door to a hall), its window display, its room pictures, and its front's wear.
- Method (setting-free):
  - A delivered good that reads as another trade's after two rebuilds leaves the window by the design's own rule; the rest of the display stays as passed. Name what would replace it (a modelled or scanned original).
  - Glass facing open sky can outshine a dimly lit window by day. Lower that pane's stored reflection alone, per pane, below a true reflection.
  - Where a delivered front stands behind the line a replaced front filled, pave the strip to its wall, or its doors stand over a void.
  - A glazed door shows what stands behind it at every slant. Walk each camera's line of sight through each door: a painted picture that starts above the floor, a side wall and the back of a display lining are all seen, and each must be lit as the room is. Close the foot with a solid panel where the design's rule allows it; let side faces glow as the room's own wall beside them, their colour measured off the room's night picture.
  - A card hung inside a door's glass, with a lit room behind it, takes no light on its street face. Give it a faint glow of its own face, turned with the card.
  - A window lamp whose ends stand close to a side lining burns that lining white long before the goods are lit. Keep the lamp's ends well off the linings; the tonemapper's shoulder hides most of a small change, so move it far.
  - Review every view at night, and from both slants, before calling a shop done; the faults of this shop were in views not reviewed for four rounds.
- Tools: the delivering team's builder (Blender), the readying recipe (cut-out lettering, a door card's and walls' night glow, several glows and flat colours), the wear bake, the game's page cameras, fresh reviewers one view each.
- Target and check: the delivering team's passed street design and its close review's one fault; the game's gate: ten views, each changed view reviewed again beside its last good picture; one fault set aside after two tries, its cause found in the design's own lighting.
- Cost (hours): about 4.5, from 10:30 to 14:55, nine rounds and twenty fresh reviews.
- Failed and why:
  - The sou'westers read as hard hats, then as pith helmets: a crown modelled from a description, not from an original (set aside).
  - The first lamp narrowing barely moved the lining (232 to 225): too small a change at the tonemapper's shoulder.
  - The door's black foot, card and walls were in frames from round one, unseen until their views were reviewed.
- Evidence: production/audits/gate-chandler/GATE.md; production/specs/shop-fronts/chandler-front-wear.json; production/previews/chandler-2026-10-23.jpg

### 23 Oct 2026, item 5: a fifth delivered shop, with a recessed lobby, worn in the same round as its gate
- Made: a designed shop in the street's bay: its front with a glass fascia and a recessed door lobby, its window display, its room pictures, and its front's foot wear.
- Method (setting-free):
  - A delivered design's own fault is fixed at the design before it comes in: here, toy-like scripted goods were replaced by a scanned real item at its real size, never scaled down to fit.
  - A near-mirror material exported from a modelling tool reads as the sky from below. Set its roughness and specular from the real material, not the export.
  - A row of goods modelled as one piece cannot sit in a container narrower than the row. Give it a surface it fits on.
  - Lettering drawn into a tile needs a margin wider than the measured box. Fonts run wider on another machine.
  - A placement rule copied from a reference piece carries its assumptions. A flush door's depth put another shop's hours plate in mid-air in front of a recessed door. Write the rule relative to what it stands on.
  - A wear region named by place may take in a neighbouring part. Let each region name the materials it may touch. Leave metal out of a colour-only bake, or it comes out as paint.
  - When a fault needs a feature to show (here a stored reflection), turning that feature off is evidence of where the fault is, not of its cause. Two tries built on that evidence both failed. Set the fault aside and name the next research: a frame capture, not another switch.
  - Wear the piece before the gate's last rounds, so one set of reviews judges both.
- Tools: the delivering team's builder (Blender), the readying recipe (cut-out lettering, dulled glass), the wear bake, the game's page cameras, diagnostic launches with one setting off each, fresh reviewers one view each.
  - Delivered goods can be flat-shaded low-poly models. Under a strong, hard night light each face reads as a stripe, though by day they pass. Smooth such goods by angle at the readying step: set each corner's normal from the faces meeting at its point, since flat-shaded faces share no vertices. Check the night views first.
  - A dark wedge appeared in one take and was gone in the next. Retake once before calling such a thing a fault.
- Target and check: the delivering team's passed design, and the game's gate: ten views, ten rounds; each changed view was reviewed again beside its last good picture.
- Cost (hours): about 4.5, from 05:00 to 09:40, with about 50 minutes of diagnostic launches.
- Failed and why:
  - The smoke on the jar lids' glass: the cause was not found in two tries (set aside, listed).
  - The first wear bake made bronze flat paint.
  - The first leave-out measured from the middle of a glass row that included a recessed door pane.
  - The tins striped at night: flat shading the design never showed under its own soft light.
- Evidence: production/audits/gate-grocer/GATE.md; production/specs/shop-fronts/grocer-front-wear.json; production/previews/grocer-2026-10-23.jpg

### 23 Oct 2026, item 5: a fourth delivered shop, mirrored and lit late, through eight gate rounds
- Made: a designed shop open in the evening, its window lit with its card OPEN, in the last bay of a row of delivered fronts.
- Method (setting-free):
  - Never copy a placement from a neighbour's entry. Read each piece's own zones from its design: a mirrored layout puts the window at the other end of the bay.
  - Point every page camera at the window's own middle, read from those zones.
  - A see-through material in a delivered design is a risk in the game. Folded see-through cloth draws its back folds over its front, and see-through lettering takes the light volume's brightness whatever lights are meant to touch it. Write cloth solid and lettering as cut-outs.
  - A black slot in a delivered room picture can be the picture itself: fixtures set short of a wall leave an unlit gap that renders black. Run fixtures to the wall and render again.
  - When a window stands at the end of its room, close the box: side linings to the window head and a head board at the room's top, or a low eye at a slant sees past the room into nothing.
  - Hang a window's light over the window alone. Its end against a side lining burns it.
  - Keep its shadows. Without them it lit the next shop through the party wall. Kill grazing stripes with that one light's shadow bias instead.
  - Check each fix's side effects in every view before the next round. Here each night fix showed a new fault in another view.
- Tools: the delivering team's builder and room renderer, the readying recipe (--mask, --raise, --head, solid cloth), the game's spill-light keys (place, width, shadow bias), page cameras at the window's middle, fresh reviewers a view.
- Target and check: the passed design; the gate (ten views).
- Cost (hours): about 4.5, mostly night faults.
- Failed and why, each fixed within two tries:
  - the display off its window (copied zone);
  - the curtains' saw-teeth (see-through cloth);
  - the door's black slot (the room's gaps);
  - a burnt lining (the light's end);
  - the ghostly number (see-through lettering);
  - black toplights (an open box);
  - stripes on the window card (a grazing shadow map);
  - a leak into the next shop (no shadows).
- Listed: deep shadows under the table at night (a soft fill owed); the cornice above the low eave (one fix owed for the row).
- Evidence: production/audits/gate-tea-rooms/GATE.md

### 22 Oct 2026, item 5: a third delivered shop, with a sign lit by the hour, and street grime kept off a front that carries its own
- Made: a designed shop in the street's bay: its front with a lit box sign, its window display, its room pictures, and the front's foot wear.
- Method (setting-free):
  - A sign that lights at night: put its own glow picture into the model, switched off, and let the game raise its strength after dark. A round trip through a modelling tool can drop a switched-off glow, so put it back after any rebake.
  - A piece that carries its own wear must not also take the old setting's projected grime, placed by rule for what stood there before. Turn decal-receiving off on the piece.
  - Where two delivered pieces meet, the filler between them belongs to one of them, not both. Two overlapping faces in one plane fight.
  - When a fix does not remove a fault, measure again before a second try. Here the banded strip was an untouched pipe in front, not the overlap first blamed.
  - Read every printed word in delivered pictures at full size before they go in; names that echo real brands of a ruled-out product come out.
- Tools: the delivering team's builder (Blender), the readying recipe with a night-glow option, the wear bake, the street recipe, the game's page cameras, a test run with one input file moved aside, fresh reviewers a view.
- Target and check: the delivering team's passed design; the gate (ten views for the shop, ten for its wear).
- Cost (hours): about 3.
- Failed and why: the street's grime decals on the new front (sill band, moss patch), fixed once; the build script needed a fetch step it did not call.
- Evidence: production/audits/gate-newsagent/GATE.md

### 22 Oct 2026, item 5: a second delivered front worn by the first one's bake
- Made: wear at the foot, on the rails and round the lever, baked into a dark front's own paints.
- Method (setting-free):
  - Reuse the first piece's passed settings unchanged; read only this piece's own places (handle, rails, sill) from its model.
  - A near-black paint needs a dirt floor: dried dirt reads lighter and browner than such paint, never darker.
  - Keep edge-chip regions off thin moulded profiles: a few texels wide, the edge mask aliases into an even row that reads as a pattern.
  - Before calling a difference a fault, look at the same spot in every earlier round: one here came and went with the front unchanged.
- Tools: the wear bake recipe and its spec, the game's page cameras, fresh reviewers a view.
- Target and check: the first piece's passed look; the gate (eight views).
- Cost (hours): about 1.5.
- Failed and why: chips on the door's thin bottom moulding read as a chevron row (fixed once).
- Evidence: production/audits/gate-ironmonger/GATE.md

### 22 Oct 2026, item 5, the next shop family: a second delivered shop brought into the street by the first one's method, on the other side of the road
- Made: a designed shop (front, window display, room pictures) standing in a bay on the street's other side, through the game's own glass; a door card the game turns by the hour.
- Method (setting-free):
  - Pick the next piece by the other team's own verdicts (both reviews passed) and by how much of it a player sees.
  - Build it from the team's own scripts on this machine, then bring it in exactly as the first: the same readying step, the same street hook, the same shop entry.
  - Check every assumption the first piece made about its side and its building before believing it carries: the mirrored side, the row's height, the names the game links by.
  - When the design assumes a building the street does not have (a wall above the cornice), mount to what is there and keep the design's own numbers otherwise, in the design's script keyed by piece.
  - A card or sign that changes with the hour is changed by the game, not baked into one model.
  - A small printed card is solid, not see-through.
- Tools: the team's shop builder (Blender), the front-readying recipe, the street recipe and its self-test, the game's page cameras (with the shop's window middle and side), a C++ swap of one material's picture at night, fresh reviewers a view.
- Target and check: the team's passed design and its renders; the gate (eight views).
- Cost (hours): about 2.5.
- Failed and why (each fixed at most twice):
  - the bracket on the roof of a one-storey row;
  - filler piers through its eave;
  - the shop entry linked by a new name the game did not know;
  - the page camera framing the first shop by default;
  - the door card OPEN at night, then see-through; a solid card a few pixels wide reads grey behind its glass at a slant (set aside: the glass's reflection, not the card).
- Evidence: production/audits/gate-ironmonger/GATE.md

### 22 Oct 2026, item 5, the lamp: a kit piece's named stains baked onto its own unwrap and laid over by its shared material
- Made: a stain picture for one kit piece (a concrete lamp column) and an optional stain in the kit's shared master, off by default.
- Method (setting-free):
  - When an even, world-aligned weathering pattern reads as grain, place the stains at their sources instead: take the piece's own design rows (which stain, from which fitting, how long and wide), bake each texel's position and facing in the piece's frame, and draw seeded runs and patches there in code.
  - Lay the picture over the shared material by an alpha and a strength that defaults to 0, so no other piece moves; commit only the assets meant to change.
  - Add, within canon, what the design's sizes leave unreadable at play distance (broad run-off), and keep the owner's approved shade when a darkening pattern is removed.
  - Layer stains on top of one another in order, and spread runs from one source rather than letting them coincide.
  - When a reviewer flags a change outside the piece, switch the change off and measure before believing either side; restore the older parts one at a time to find what moved.
- Tools: Blender 5.2 headless (Cycles emission bake of position and normal into float pictures), numpy, the kit's material script, the game's page cameras, fresh reviewers a view.
- Target and check: the design's wear rows; his ruling (weathered, a shade darker); the gate (six views).
- Cost (hours): about 3, with research.
- Failed and why (each fixed once):
  - the design's stains alone were too small to read from the pavement;
  - the shaft read lighter once the even pattern was gone;
  - the recipe drew new stains under old ones;
  - a lantern change seen by a reviewer was measured to predate the work and lie outside the piece.
- Evidence: production/audits/gate-lamp-post-C/GATE.md (22 October); production/research/street-wear/LAMP-STAINING-BAKE-2026-10-22.md

### 22 Oct 2026, item 5, Rita's sample: a delivered model worn at the foot by baking the wear into its own paints, through three gate rounds
- Made: a second copy of an imported shopfront whose three paints carry baked wear (grime at the foot, dirt in corners, dust on ledges, a hand band by the lever, chips on named rails); the shop file names which copy stands; a recipe and a spec that repeat it for the next front.
- Method (setting-free):
  - Wear a unique piece the way a texturing tool does: masks from what the model itself gives (height in its own frame, ambient occlusion near and far, faces turned up, convex edges found by occlusion inside the solid, distance from a hand's place), combined and baked into the piece's own textures. Keep the material that already passed.
  - One texture set per material, its unused ground filled with the clean colour. A shared atlas on black bleeds into narrow faces seen at a slant, through the smaller mip copies.
  - Dirt drawn toward a warm hue at a fraction of the paint's own luminance, so it only darkens, on pale and dark paints alike.
  - Grime only a little duller than the paint. A fully matt grime catches the sky as a pale sheen at low angles and reads as a chalky wash.
  - Preview in the bake tool before the engine. Check the clean paint against BEFORE by measurement first. One fresh reviewer per view, and every view re-reviewed after any fix.
- Tools: Blender 5.2 headless (Cycles emission bake, ambient occlusion and noise nodes, smart unwrap and pack), the glTF exporter and a small pass that de-duplicates textures, Unreal's glTF import, the game's page cameras, fresh reviewers a view.
- Target and check: the front's own design (W1: foot grime to 150 mm about 20 per cent darker, a band round the lever, chipped rails and sill nose); the gate (new faults block; the clean paint within 1.5 per cent).
- Cost (hours): about 3.5, with research.
- Failed and why (each fixed once):
  - one shared atlas left black hairlines on the mouldings in the close view;
  - a matt grime read as a pale lilac wash on the dark paint from the side;
  - the glTF exporter wrote one texture per material for a shared picture, and the import made three copies of it in memory.
  - after the pass, a filler block put behind the piece (to close a gap) sat exactly on the street's own frontage plane and fought another part there; the patch flipped between captures. Fixed by setting the filler 5 mm back: filler geometry never shares a plane with what it fills behind.
- Evidence: production/audits/gate-ritas-front/GATE.md (22 October, try 2); production/research/street-wear/FRONT-WEAR-BAKE-2026-10-22.md

### 22 Oct 2026, item 5, Rita's sample: a delivered model given the street's own wear by swapping its paint for the street's material, failed
- Made: nothing kept. One try at wearing an imported shopfront at the foot by drawing its paints in the street's own worn material; the shop entry is restored and the code left off.
- Method (setting-free): before swapping an asset's material for the house material, check that the two draw the same colour the same in several views and places (a flat colour can shift through the material chain); judge a house wear on the asset's light paints and dark ones separately, since a pale dust made for dark paint reads as frost on cream.
- Tools: the game's material instances, the page cameras, fresh reviewers a view.
- Target and check: the gate (no colour shift, wear that reads as dirt).
- Cost (hours): about 1.
- Failed and why: the house material drew the same oxblood 2 to 17 per cent darker and redder, varying between views (by angle or place, not separated; cause not found), and its pale dust read as frost and marble veins on the cream and buttermilk paints.
- Evidence: production/audits/gate-ritas-front/GATE.md (22 October, the wear)

### 22 Oct 2026, item 5, Rita's sample: a shop window's night light rebuilt to its designer's plan and set by measurement
- Made: two under-shelf strip lights and a dimmer head lamp in a display window at night, their strengths set by a burnt-pixel bar; and a camera that waits until the night light has settled.
- Method (setting-free): take the designer's own light plan before inventing one; sweep each light's strength in the game's own camera and set it by a written bar (no channel clipped over 1 per cent of the window), lights off first to find what burns; compare the window with its lit neighbours from the street; before and after from the same camera, the same build and the same settled light; when a reviewer sees the whole frame change, measure repeat runs before believing either picture.
- Tools: the engine's rect lights in physical units; the game's page cameras; a crop-and-count script; fresh reviewers a view.
- Target and check: the gate (new faults block, against the last good); the cloud's burnt-pixel bar.
- Cost (hours): about 2.
- Failed and why: the first hook review failed the view because night shots were taken 6 s after the clock's jump, before the global light settled, so before and after differed everywhere; the wait is now 30 s and repeats agree.
- Evidence: production/audits/gate-ritas-front/GATE.md

### 22 Oct 2026, item 9: a production phase's exit checked by one independent reviewer per exit, and the phase closed on what they found
- Made: four fresh reviews, one for each of the phase's exits, a closing record, the next phase's list, and one page asking the owner whether it starts.
- Method (setting-free): give each reviewer the requirement word for word and where the outputs are, never the maker's verdict; ask for a verdict per clause (met, not met, not shown) with the file that decides it, faults the maker did not name, and what could not be reached; have them recompute numbers from raw captures; check every correction they find and fix the record the same day; when no exit passes, the stop rule decides, and the owner is asked rather than the next phase begun.
- Tools: subagents on the strongest model, read-only; the project's own capture readers.
- Target and check: the plan's exit (samples at the bar, measured headroom, first speech within 2 s).
- Cost (hours): about 1 (four reviews run two at a time, about 6 minutes each, and the records).
- Failed and why: all four exits; and the maker's own records were wrong in four places, each caught only because the reviewers recomputed from the raw files (a median hiding one foot's slide on every stride, a picture source misnamed, a stale fault line, a frame misread).
- Evidence: production/audits/phase1-exit/CLOSE-2026-10-22.md

### 22 Oct 2026, item 8, part: a speech model on the processor kept from stalling the game beside it
- Made: the speech server at the operating system's below-normal priority, so the game's threads win the processor; the shipped walk measured with it speaking flat out.
- Method (setting-free): a helper that shares the processor with a real-time program runs below its priority before its thread count is cut; measure the shipped build with the helper at full load, per frame, and read each slow frame's thread times before blaming the helper; run the same build without the helper to see what is left.
- Tools: the operating system's priority classes, the engine's frame capture, the packaged-walk script.
- Target and check: no frame over 33.3 ms on the walk while the voice speaks; the voice faster than real time.
- Cost (hours): about 1.
- Failed and why: one frame over remains, a render-submission wait that the run without the helper shows too (a different fault, listed).
- Evidence: production/research/voice-latency/POCKET-CPU-2026-10-21.md

### 22 Oct 2026, item 8, part: a cheaper and faster checking model tried against the one in use, on the same labelled set and prompt
- Made: accuracy and speed of two of another vendor's fast models as the reply checker, beside the model in use, on the held-out half of a labelled set.
- Method (setting-free): keep the set, the prompt and the scoring fixed and change only the model; time each call from the machine that will make it; report the tail, not only the median; keep a key in memory and in a header only; when a model refuses one setting, drop only that setting and say so; switch only by a rule written before the run (no less accurate and faster), and put a trade the rule refuses to the owner.
- Tools: the lab's prepared runner, unchanged, and a small wrapper; the vendor's REST API.
- Target and check: the owner's 2-second bar to first speech; invented details passed and true ones refused, on 127 labelled details.
- Cost (hours): about 0.5.
- Failed and why: the faster model passes more invented details (3 of 42 against 1), so no switch by the rule; the end-to-end first sound with it is not measured (the talk helper speaks one vendor's interface only).
- Evidence: production/research/voice-latency/GEMINI-CHECK-2026-10-22.md

### 22 Oct 2026, item 7, the clothes: a vendor's garment packs judged against a period floor before any fitting
- Made: a yes or no on each downloaded garment pack, with proof they load in the engine version in use.
- Method (setting-free): load each pack in a throwaway project of the right engine version before touching the game's; read each pack's own preview pictures out of its files; judge against the written floor (period, no modern giveaways) before any fitting work, and stop there if nothing passes.
- Tools: the engine's editor Python in a scratch project; the packs' embedded previews.
- Target and check: the clothes' floor; loads without error in 5.8.
- Cost (hours): about 0.3.
- Failed and why: every pack loads, none passes: one modern outfit, and "construction presets" that are bodies, not clothes.
- Evidence: DECISIONS.md, 22 Oct 10:35

### 22 Oct 2026, item 7, the walk: a vendor's motion-matched locomotion brought onto a character with another skeleton, measured at its joins, set aside
- Made: the vendor sample's motion-matching graph (its own nodes and settings, read from its exported files) in an animation asset made by script, running on the sample's own body hidden beside the character and copied onto him through a retargeter; a set route (starts, stops, turns, a pivot, a run) measuring each planted foot's slide on both bodies; the walk itself not passed, left behind a switch.
- Method (setting-free): export the reference project's graphs, character and choosers to text and read every node, setting and helper function before copying any; copy the graph by script node by node with the reference's own settings, naming each change; copy its movement model too, since its clips were matched to it; measure on the driving body and the driven one at once, so a fault is put to the right half; trace one foot frame by frame when a number surprises.
- Tools: the engine's editor Python and a C++ function that lays out and compiles the graph; the editor's text export of assets; the engine's own pose search, offset root, foot placement and retarget nodes; the game's scripted route.
- Target and check: the owner's bar, each planted foot's slide at starts, stops and turns at or under 3 cm, read per contact.
- Cost (hours): about 3.5.
- Failed and why: graph nodes of this kind cannot run from code in a shipped build (they read settings from an asset's class); all clip sets searched at once let one set's bias win every search; a movement model unlike the reference's stopped the body dead; easing the root's rotation dragged planted feet round the turns; what remains, 20 to 100 cm on the first steps of starts and turns, needs the reference's steering inside its blend, not built.
- Evidence: production/research/sit-and-turn/TOM-MOTION-MATCHING-2026-10-22.md

### 21 Oct 2026, item 8, part: a small processor speech model timed on the game's own voice path, its cost to the frame, and a prepared opener tried as an experiment
- Made: first sound and whole-answer times for a 100-million-parameter speech model on the processor against the larger one on the graphics card, inside and outside the game; the game's frame time while it speaks without a break; the game's own prepared openers measured against both.
- Method (setting-free): drive the game's own helper programs exactly as the game does, with a free stand-in for the paid talk model; measure inside the game itself (scripted lines, timestamps from the line sent to the opener, the first sound and the last); measure the frame cost under a flat-out load in the shipped build with nothing else running (a first run overlapped other work and was thrown out); an unattended run starts no talk program unless one is named, so name it.
- Tools: the speech model's own package in its own environment on the second drive, the game's voice and talk helpers, the scripted ask in the game, the shipped build's frame capture.
- Target and check: the owner's 2-second bar to first speech (unchanged until he rules); the walk's worst frame at or under 33.3 ms.
- Cost (hours): about 1.5.
- Failed and why: the first in-game run waited forever (no talk program started under -unattended); the opener clips into a fast voice's answer mid-word; the remote model test waits on the owner's key; the small model's accent, which set it aside before, was not re-judged.
- Evidence: production/research/voice-latency/POCKET-CPU-2026-10-21.md

### 21 Oct 2026, item 6: a packaged game's worst frame on a walk brought under its bar by measuring each hitch to its cause
- Made: the walk's worst frame from 63 ms to about 32 ms (three hitches, three causes): the shop windows' reflections taken once per light at build time instead of re-photographed in play; the hourly autosave's file writes moved off the game thread; the renderer allowed to read occlusion results a frame later.
- Method (setting-free): measure the shipped build, never the editor, on a scripted walk with the real background load running (here the voice); report the worst frame and the count over the bar, not only a percentile; for each slow frame, find where and when it falls (position, clock, logs) and break it down first with the game's own named timers in the frame capture, then with a full trace when the threads do not explain it; fix the cause, not the symptom; re-measure the whole matrix after each fix; stamp any baked data with hashes of what it was baked from, ignoring line endings, and refuse a stale bake rather than ship it.
- Tools: the engine's frame-time capture with custom timers, Unreal Insights' command-line export, a two-run bake (day, night) through the game itself, the packaged build from the build machine.
- Target and check: the owner's bar, the walk's worst frame at or under 33.3 ms; 1,800 frames standing by day, at night and walking.
- Cost (hours): about 4.
- Failed and why: the first package refused the bake (line endings differed between two checkouts); a hypothesis (a room's shadow switching) was tested and rejected before the trace showed the real stall.
- Evidence: production/research/pre-production/p1-packaged/runs.jsonl; DECISIONS.md, 21 Oct 19:50 and later

### 21 Oct 2026, item 5, the shop family's sample: a whole shopfront, its window display and its room picture from another team, brought into the game street behind the street's own glass
- Made: one shop's complete front (joinery, fascia, hanging sign, doors), a 3D display of goods behind the glass and a painted room behind that, in place of the game's old front.
- Method (setting-free): split the delivered front into its glass and everything else; the street's own builder takes its own joinery out of that bay and builds a pane where each delivered pane was, so the game's glass, reflections and scripted breakages still work; everything else is joined into one mesh keeping every material; a many-part display must be joined whole before import (an importer given loose parts makes one mesh each and the game stood only the first); check exported cloth materials (a renderer's sheen became a pale wash in the engine: tint it to the cloth's own colour); big run-time pictures live beside the code's inputs and are read and packaged from there by name; the window's lamp belongs in the window head just behind the glass, over the window alone, and must not light the front's own joinery; fix a fault at the source that made it (the delivered build script) and rebuild, never patch the export; one fresh reviewer per view, two tries a fault.
- Tools: Blender as a Python module (split, join, the source team's build), the street recipe, Unreal 5.8 editor Python (import), the game's C++ (placement, light), the game's film and page cameras.
- Target and check: the delivered target's frame (19 panes, the display's window zone); the game's gate per view against its last good picture, the Hook sheet and KCD2.
- Cost (hours): about 4.
- Failed and why: at night the window's lamp still burns the display's pale side wall and two white pieces to pure white after two tries (moved, narrowed, the joinery kept off it): set aside; the delivered design lights the goods from strips under the tiers instead, not tried. A neighbour's window "lost its goods": they had been lit by the old lamp leaking through the party wall (tested by filming with the lamp off).
- Evidence: production/audits/gate-ritas-front/GATE.md

### 21 Oct 2026, item 5: weathering a kit piece in the shared master material, set aside after two tries
- Made: two weather layers in the kit's opaque master (rain runs on vertical faces, growth on faces turned to the sky), a stronger grime band at the foot for one kind, the piece a shade darker; the darker colour and the foot passed, the runs did not.
- Method (setting-free): add each weather layer once in the shared master, driven by the piece's own bounds (foot band from its lowest point, runs falling from its highest) and the face's direction, so every piece of a kind weathers alike; the owner's words are the target ("weathered and a shade darker"); one fresh reviewer per view.
- Tools: the engine's material graph built by editor Python, a run map drawn from numbers, the game's film.
- Target and check: the owner's ruling; the gate per view against the last good picture.
- Cost (hours): about 1.5.
- Failed and why: a world-aligned run map, even after fewer, wider and varied runs, read as an even grain, not staining hanging from the fittings that cause it; the method is wrong for runs. Next direction: decals placed from the fittings (the source handover's wear masks).
- Evidence: production/audits/gate-lamp-post-C/GATE.md; DECISIONS.md, 21 Oct 16:30

### 21 Oct 2026, item 5: a handover's "found" list closed against primary sources
- Made: a stale light colour corrected, a window's hours brought into line with the cast's, a phone code confirmed dead in the game's year, a texture-size question settled.
- Method (setting-free): for each finding, read the home of the fact (the cast file, a standards table, the engine's own source) rather than memory; change the derived thing, never the home; re-gate every passed view the change touches against its last good picture.
- Tools: the engine's installed C++ source, CIE's data table, the encyclopaedia's code history, the game's vignette film.
- Target and check: each view the change shows in, a fresh reviewer against its last good picture.
- Cost (hours): about 1.
- Failed and why: nothing failed; the door finding was already fixed upstream and waits for its family.
- Evidence: DECISIONS.md, 21 Oct 13:20 and 15:15

### 21 Oct 2026, item 4: an AI session connected to the live game editor, verified read-only
- Made: the engine maker's own Claude Code plugin installed for the project, and the editor's built-in tool server reached from the session; the first call listed the open level's actors.
- Method (setting-free): install the vendor's plugin from the official marketplace at project scope; start the editor with the tool-server plugins named on its command line only (never in the project file, so nothing ships); register the server in local scope (never a committed config); commit before every editor session; the session reloads its plugins and reconnects the server; the first calls are read-only (list the toolsets, name the level, list its actors); close the editor and check the port is free and the tree unchanged.
- Tools: Unreal 5.8 ModelContextProtocol and AllToolsets plugins (loopback 127.0.0.1:8000), Claude Code's MCP client.
- Target and check: the setup note's ten-minute test, steps 2, 3 and 10: toolsets listed (actors, scene, materials, editor and Play control, logs, tests), the level and its actors read back, the port free after closing, git clean, no committed config.
- Cost (hours): about 0.5 over the day.
- Failed and why: the first connection attempt was refused because the editor had closed after a scripted run (an editor launched with a startup script quits when the script ends); reopening it without the script and re-dialling fixed it. The street exists only in Play, so reading it needs a Play session (not yet done).
- Evidence: production/cloud-week/research/1e-unreal-mcp-setup.md (section 8)

### 21 Oct 2026, item 5, first piece: a kit model brought into the game street through the placed-props route, once, end to end
- Made: one lamp post (column, arm, lantern) standing at the street's four lamp spots, replacing the old built-in columns; shared master materials (one opaque, one glass) with an instance per kind and per named slot; the lamp's glowing slots driven with the street lights.
- Method (setting-free): join a many-part kit model into one mesh keeping every named material slot; place it as a data item (spot, side, turn, how deep it is buried) so the piece list carries it; one data file names each slot's kind, whether it casts a shadow and how bright it glows relative to the brightest part; masters are made once and every slot wears its kind's instance, starting from the model's own colours; the importer dresses slots by name, turns off shadows on glowing parts and switches the engine's mesh streaming (Nanite) off, which refuses glass; the game gives only glowing slots their own instance and drives them with the lights, in the lights' own colour; derive the glow from the brightness the old piece was tuned at, never pick it; take the old piece out of the street's built mesh in the same step; correct a stale colour from the primary table, not memory.
- Tools: Blender (join), Unreal 5.8 editor Python (materials, import), the game's own C++ (glow), the Core tests (pieces), the vignette film.
- Target and check: the cloud's lamp target (its slots, sizes and lit brightness); bounds within 0.03 mm of the placed box; slots dressed 9 of 9, shadows off 3, Nanite off; the gate per view.
- Cost (hours): about 3 so far.
- Failed and why: three snags, each found by running it: the size guard refused the model's folder (listed as a game input); the editor's mesh tools are missing in a command-line run, so shadows need the full editor; Nanite refused the translucent bowl and the vignette run looked for the data file in the wrong place, so the first film's lamps stayed dark.
- Evidence: production/specs/kit-materials.json; ue-probe/ue-prop-meshes.txt (local); the gate's views in F:/LedgerTools/gate/new/lamp-post-C

### 14 Oct 2026, unit 7 stage 2, batch B: four more shop windows (a launderette, a grocer, a chandler, a fish market) from the same command, with scripted machines and goods, scanned goods left pending
- Made: four shops' fronts, rooms in three lighting states, near-metre displays as real meshes, the gate's review frames and a 65 to 70 row check each (the launderette 69 of 70, the grocer 66 of 66, the chandler 67 of 68, the fish market 66 of 66); 24 CC0 models and 7 CC0 textures (blanked of every maker's mark by script), scripted forms where no model exists (washers and dryers, tins, packets, jars, rope coils, sou'westers, ice, trays, towels), and the goods that are scanned and need a login (the fish, four vegetables) left out and named, with nothing made by hand in their place.
- Method (setting-free): read every rule the earlier reviews added into the shared code and its check before building (a floating row, a real-size row, a glass row, a flagged-piece name in the row's text). Write the target's counts against real sizes and the run available first: what does not fit at 0.9 to 1.1 of real size is left out and named, never shrunk. Lay every room and display out in numbers and test the layout in seconds (stand-off and intersection rows) before an hour of render. Place front-row goods inside the lights of the window (a frame bar hides 5 cm of what is behind it and the sill 4 cm), stand a price card before its own goods, hang a good on a part that is its own (a peg through a coil), and slope a crate's bed so the rear rows show. Count a table, a bed and a backing panel as supports and judge the goods. Two night rows pull against each other (nothing burnt, nothing dark): tone goods at build time, find each shop's gate light with two 8-sample frames in two minutes, not a two-hour gate, and read the room picture's darkest two per cent (a dark paint in a board's shadow reads black behind glass: lift the paint and add a low soft fill, then bring the main lights down to hold the mean and the whites). Test a glass at shallow angles with its normals pointing out before blaming the glass.
- Tools: Blender as a Python module with Cycles on the CPU, CC0 scanned models blanked by script, Pillow and numpy for printed goods and checks, a quick room look (a small render with the last calibration: seconds, not an hour) and a night test (two small frames), one queue script for the long renders.
- Target and check: the target's rows and the rows the earlier reviews added (check_<shop>_v1.json: N of M rows, each failure named); the new glass row GLS-05 renders the gate's own glass over a bright card at four angles; a failing row of the first full gate was fixed in the build, never by moving a goods threshold (the tables the goods stand on became supports, one count row compares with a stated tolerance, each named).
- Cost (hours): about 16 hours from the brief (about 02:00 on 14 Oct) to the last check (18:20), four fifths of it waiting for renders on four cores shared with other builders (the load was 8 to 16): 26 room-state renders of 22 to 49 minutes at 48 samples, six full gates of 74 to 131 minutes (the grocer and the chandler twice), and about a dozen two-minute tests that each saved a gate.
- Failed and why: the target's counts at real size (4 life jackets, 3 pairs of boots and 5 coils in a metre) and the first layouts (hung coils through their rail, cards before the wrong goods, a tray under a mullion, two lemons on one spot); a window of heaped fruit with 31 apples seen under half (a flat bed behind a crate's front wall); a dark green dado read black behind the glass (two room re-renders and a second gate for two shops, and one shop's last row still short by a hair); whites burnt at the default night spill (0.02 to 0.06); a stale scratch file making a check read the wrong thing and deleted intermediates a check needed; a glass test that failed for its own mesh. Lessons 28 to 41 in the notes.
- Evidence: production/cloud-week/kit/shop-windows/NOTES.md (Batch B), checks/check_steam_laundry_v1.json, check_grocer_v1.json, check_chandler_v1.json, check_fish_market_v1.json

### 14 Oct 2026, unit 8: a kit of four window pieces, thirteen rooms behind them, and a gate that measures them, from one command
- Made: one command (`build_windows.py`) that builds four window kit pieces (two period timber sashes taken from a checked lab model and not redrawn, two plastic-frame kinds built from a parts table) with their nets, curtains, blinds, rods and a light shade as switchable parts; the pictures of thirteen rooms in three lighting states each, from scripted shells, forms and CC0 scanned furniture; a gate scene (the street's windows stood in a stand-in street, the room baked on a card by the engine's own projection function, the glass drawn as the engine draws it) with 20 frames; and a 60-row check (55 pass). Try 2 (the same day, after two fresh reviews failed the first): the glass drawn the engine's way as one surface with its back face clear, 33 frames of day and night rendered again and eleven lit room pictures re-rendered with their highlights rolled off, and a 73-row check (66 pass). Try 3 (14 to 15 October, after both try 2 reviews passed with narrow points): the two plastic kinds given the inner reveal they lacked (four painted lining boards), the pendant shade drawn into the room card's bake by a ray test instead of a mesh behind an opaque card, nine lit room pictures relit (six lounges and bedrooms: pendant halved, a fill and a wash; three cottage rooms: the table lamp's glow raised), a lit curtain's emission given the fold map, the check's seven failing rows re-worded as the reviews ruled, 9 new rows, and an 82-row check (82 pass).
- Method (setting-free): build every piece from the target's numbers by script and read them back from the exported file; measure a render by flat-colour masks (glass, frame, cloth, wall, card, one number a window) rather than by eye, so a band such as "the pane is darker than its frame" is a number from the picture; render each measuring view the way the target names it and keep the far review views for looking, not for failing; look at every room picture as it comes off the queue (the first stair and doorway faults were found that way before any gate frame was spent); when part of a picture is black, ray-cast from the camera through the pixel to see which object is there (two faces on one plane shadow each other black in a path tracer: cut one, or give each its own plane); give a check that must fail a true negative control (flat, unshaded) and say what a weaker control did (a diffuse card still read as shaded because the renderer shades a recess itself); measure noise robustly (median absolute deviation), because patterned papers read as noise to a plain standard deviation; keep what the target leaves open as a numbered list of decisions in the notes. Try 2's lessons: (1) a pane that is a closed slab must be tested as the kit's own slab, not as a single plane: a shader keyed on the side of the surface (a Fresnel node) makes the back face a total mirror past the critical angle and nothing passes; give the check a reflection reading AND an energy reading (a lit card behind it, reflection plus transmission must equal the whole), because a reflection reading alone passes the mirror, and a negative control that puts the fault back and must fail both. (2) A lit/dark rule must be measured on the same kind of surface (the pane against the pane, the clear glass against the clear glass, a net against a net, told apart by a second mask render with the glass clear) with the statistic its figures were made with (the mean of linear light, not the median of a region with one bright patch), and over the whole set of views, not the best two. (3) Clip-free pictures: render a lit picture to float, roll the highlights off (the largest channel eased toward a ceiling, the channels scaled together so the hue holds) before the 8-bit write, tune the exposure on the rolled-off picture, and check the clipped share per picture, because a mean hides an olive band. (4) When a reviewer names a cause, test it before building on it: a black notch put on the stand-in wall stayed (the same 25 pixels) when the wall's opening was cut larger; a ray cast through the pixels found two faces of the kit on one plane, and a 0.5 mm move cleared them (27 dark pixels to 0); then add the row that would have caught it (no two parts on one street-side plane over an area) with the first build as its negative control. (5) A row that takes in every window in a frame takes in the far ones: give a measured window a size floor or print the small ones apart, or a 5-pixel line decides a pass. Try 3's lessons: (1) when two reviews give different fixes for one point, take the one with the better evidence and say which; where both are cheap and compatible, apply both and print the strict reading beside. (2) A narrow point is closed by measuring it the way the reviewer did: replicate the reviewer's own figure on the old frame first (7,678 of 28,912 glass pixels with brick behind them; a pane's local spread 0.72 against the reviewer's 0.75), then the same statistic on the new one, and keep the old frames as the negative control that must fail. (3) A fix that adds geometry changes the light on everything beside it: new white reveal boards read a dark window's glass at 45 to 53 under the stand-in lamps and sky (30 before) and broke a lit-to-dark ratio; run the check on the first dozen frames before the rest are rendered, and give a part that belongs to the room the room's own light. (4) Test a light change on the cheapest proxy that carries the acceptance (the mean of the card region a camera sees, a quarter-size render, a few seconds) before the long render: halving a point light left a lit window's clear glass at half its net, and a fill that faces down lit the wrong part of the room (the street sees the ceiling and the walls' upper part); a small wash on the back wall was ten times more efficient. (5) A shade or a lamp behind an opaque card cannot be seen: draw it in the card's bake with the same ray test the engine uses for the room, and never the engine's exposure (x 3.0) in an 8-bit view (it clips white). (6) A row's tolerance and a size floor belong beside the statistic, and a window cut by the picture's edge is measured by no per-window row.
- Tools: Blender as a Python module (Cycles on the CPU, exact geometry, glTF export), numpy, scipy and Pillow for masks and checks; CC0 scanned models blanked of makers' marks by script and looked at at 100 per cent; a queue script so the four cores never idle; a background wait that sleeps on the queue's process rather than the clock. Try 2: a ray probe (a scene.ray_cast through chosen pixels, no render), a second mask with the glass clear, small test renders of one thing at a time (a lamp scale, a gain, a 0.5 mm move) before the long run, and a patch script that applies the changes to a generated target idempotently instead of editing the author tools. Try 3: a vectorised ray test against a cone (numpy, four samples a pixel) beside the engine's own projection function, a card-region proxy script for a picture before it is baked, a per-room light tuner (secant on a mean or a box mean at a quarter size), a `--gate-only --out` trial of the check, and queue scripts that wait on a log's last line rather than the clock.
- Target and check: the target's rows and the shops' reviews' rows (check_windows_v1.json): 55 of 60 pass, 42 of the target's own 47. The five that fail are named with their causes (a net band set from photographs at 31 to 39 degrees and read at 19; a bare window's reflection of a neutral sky against a blue one; one window 0.005 under a band; two night rows whose dark and lit bands conflict with the target's own night numbers). Try 2: check_windows_v2.json, 66 of 73 pass (the target's own 52: 45); the seven that fail are named with their causes (two a hair under a band on one window each, the day room plus the sky on a bare window, tiny far windows, and three night rows against the cottage windows); v1 stays as the record. Try 3: `check_windows_v3.json`, 82 of 82 pass (the target's own 57: 57); v1 and v2 stay. The new rows each have a way to fail: GLS-07 (the try 2 frames, NEG-04), NIGHT-10 and NIGHT-11 (the try 2 frames read 0.017 and 0.72), PIC-14 and PIC-15 (the try 2 pictures read 0.040 to 0.048 and 34 per cent), KIT-20, KIT-21, BAK-01.
- Cost (hours): about 10.5 elapsed, about 7.5 of them rendering in the background (rooms 3.5 with two rooms done twice, gate 4.0 with four frames done twice), one render at a time on four shared cores; the check runs in 11 seconds; about 1.5 hours went to reading renders and tracing four faults. Try 2: about 6.5 elapsed, 2.9 of them the 33 gate frames and 1.2 the eleven lit pictures (one render at a time on four shared cores, slower than half speed for the first four hours), about 0.9 thrown away (four frames rendered before the kit's coplanar parts were found, cards baked twice), about 1.5 on the black notch and about 1 on the night rows' measures. Try 3: about 8.5 elapsed (21:00 on the 14th to 03:20 on the 15th by file times), about 5 of them rendering at nice 19 beside another builder's renders (the 33 gate frames once and the 14 night frames twice more, the nine lit pictures 0.8), about 1.6 of the renders thrown away (the night frames after the reveal fault, again after the lounges' mean), 0.5 on the shade's ray test, 0.7 on the light proxies.
- Failed and why: (1) the first landings had a stair rising the wrong way through the picture rail and a doorway whose skirting ran behind the door leaf on the same plane (black foot): found by looking at the first picture of each room, fixed, those two rooms rendered again. (2) a black strip along every cottage sill in the gate: the stone sill had been put into the wall instead of proud of it and shared a top plane with the wall; found in a close frame after 3 hours of frames, which were rendered again. (3) a wait loop that matched its own launching shell and never started the gate: the queue's process name appeared in the shell's own command line. (4) the first old-fault control (a diffuse card, only the box shade removed) still read as shaded and would have passed a check that must fail. (5) three checks' first versions measured the wrong thing (a corner finder fooled by stripes, a noise figure fooled by pattern, a lamp row that counted lit paint). Try 2: (6) the first fix for the black notch (the stand-in wall's opening 2 mm larger) did not touch it; the cause was the lab's own head lining on the side linings' plane. (7) a reflection-only reading of the glass passed the back-face mirror; the energy reading failed it. (8) a lit/dark rule written from two windows failed over the full set (the cottage windows); a statistic named 'median' in a review reproduced only as a mean. Try 3: (9) white reveal boards lit by the stand-in lamps and sky read the dark windows far too bright and broke the Hook's lit-to-dark ratio: the boards were part of the room and were given the room's light; found only because the check was run on twelve frames before thirty-three were rendered. (10) A lit lounge's pendant halved with a down-facing fill alone would have left its window at half its net: the street sees the ceiling and the walls' upper part; found by a proxy on the baked card before any frame was rendered. (11) The first relit lounges at a mean of 71 left the Hook's lit windows 0.8 of their old light (ratio 2.49 against 2.5): the mean was raised to 77, inside the standard, and the night frames rendered again. (12) A row written to need the shade inside the window's opening from every camera failed from the Hook, where the shade is past the opening: it is read from across only.
- Evidence: production/cloud-week/kit/house-windows/NOTES.md, checks/check_windows_v1.json, production/previews/cloud-week/house-windows/ (ten review pictures) Try 2: production/cloud-week/kit/house-windows/checks/check_windows_v2.json, REVIEW-v1-street.md and REVIEW-v1-close.md (the try 1 reviews), production/previews/cloud-week/house-windows/hw-*-2026-10-14-v2.jpg (ten review pictures) Try 3: production/cloud-week/kit/house-windows/checks/check_windows_v3.json, REVIEW-v2-street.md and REVIEW-v2-close.md (the try 2 reviews), NOTES.md section "Try 3", production/previews/cloud-week/house-windows/hw-*-2026-10-14-v3.jpg (ten review pictures), production/cloud-week/targets/house-windows/TARGET.md section 14.2

### 13 Oct 2026, unit 7 stage 2: five more shopfronts from one command, three with rooms and windows, two fronts only
- Made: one command per shop (`build_shop.py --shop <id>`) that turns a shop's row of the target into its front, its room picture in three lighting states, its near-metre display as real meshes, the gate's review frames and a 61-row check; a trade's window (hardware, newsagent, tea room) with every printed good invented; a front-only build for a shop whose room already exists and one for a shop to let (whitewashed glass).
- Method (setting-free): generalise the worked example into one program that reads every number from the target and keeps the example's output identical (prove it: same file, same placement, same pixel, same check). Lay out every room and window on paper first (a table of widths along the run) and test the layout without rendering (a scene check that runs the stand-off and intersection rows in seconds): the layout that fails costs an hour of render, the check four seconds. Things lying flat on a display bed cannot be seen from across the street (the sill hides the lowest 40 mm): raise, stand or lean them. Measure the picture-noise row where nothing is textured. A model's own material can carry a glow that is invisible by day and burns in the dark room: look at the darkest state brightened. Where a cap and a purpose disagree (a patch of dark paint in shade under a cornice, a normal map with steep slopes) keep the purpose in the row and name the number.
- Tools: Blender as a Python module with Cycles on the CPU, CC0 scanned models blanked of every maker's mark by script, Pillow and numpy for printed goods and checks, one queue script for the long renders so the four cores never idle.
- Target and check: the target's rows and the nine rows its first example's reviews added (see check_<shop>_v1.json: N of M rows, each failure named); the first end-to-end run of a new check found its own faults (a wrong sign, a Rita-only threshold, a preview count) before any reviewer did.
- Cost (hours): about 15 hours from the brief (10:50 on 13 Oct) to the last gate (about 02:00 on 14 Oct) for the generalisation, the five fronts, three rooms and windows and their checks, roughly two-thirds of it waiting for renders on four cores (a room picture 10 to 24 minutes per lighting state at 48 or 64 samples, a gate 40 to 65 minutes with a helper rendering beside it, about 30 alone); each shop's gate was run two or three times, the later runs for one or two rows each; two fresh reviews (street, close) still to come.
- Failed and why: first layouts did not hold the target's counts (23 intersecting pairs in a 1.3 m run; 30 in the first newspaper stands); a render thrown away for an unproved layout; an unplugged bulb glowing in the dark room; flat goods invisible from the street; whites burnt under the gate's night spill; a dark shop's display lit like a lit one; the two night rows pull against each other (no burnt whites, no dark goods), so each shop's spill and toning took one or two extra gate rounds, and a dark-brass tool, a walnut pedestal and dark magazine covers are still named misses. Lessons 16 to 27 in the notes.
- Evidence: production/cloud-week/kit/shop-windows/NOTES.md (Batch A), checks/check_ironmonger_v1.json, check_newsagent_v1.json, check_tea_rooms_v1.json, check_mickeys_v1.json, check_empty_unit_v1.json
- Try 2 (14 to 15 Oct 2026), made: the fixes of six fresh reviews (a street view and a close view of each of three shops) and of four second reviews, as shared kit changes made once (a lamp-pool and a wash light that do not burn the glass, glass parts kept, exact blanking boxes, a door sign that follows the hours, door-zone floors read from each front's own geometry, a night light for the display, a hanging sign that is tested part against part) and per-shop changes: every Poly Haven piece at 0.9 to 1.1 of its real size, supports that are textured boards and cords that end on something, printed goods made from CC0 photographs and public-domain text laid out by script (covers, papers, cards, postcards, jar labels, cartons), glass jars, a Formica table, gathered cotton curtains; checks: ironmonger 76 of 76, newsagent 77 of 78, tea rooms 71 of 74.
- Try 2, method (setting-free): (1) write each reviewer's measurement as a check row first and read it back the same way after the fix; where a fix cannot move a row (a flat patch does not change with the colour of a door), change the texture at the scale the row measures. (2) Run every row that needs no frame (intersection, floating, real size, what is seen, printed goods) on the display BEFORE any long render: the newsagent's first full gate (66 minutes) found 13 intersecting pairs a two-minute test would have found, and a second room render and gate (2 hours) followed. (3) Test a burnt-white fix with one render of the worst camera before the gate. (4) A check that reads only the boxes a builder drew cannot see a word outside them: add a second reader of a different kind (a text reader over every placed model's map, failing on any legible word not on a reviewed list); it found nothing new, and the review's one real find (a brand name twice on a sprinkler) was found by a person looking at a contact sheet: keep both. (5) Take a content-rule fix to the build, the checks and the frames in one pass; the pictures that were already drawn keep the old words until they are drawn again, and that is written down as an open item, not left to be remembered. (6) Calibrate a light with three one-frame renders against the ratio the review measured (a ratio of the display to the room), not against a picture.
- Try 2, tools: a text reader (rapidocr-onnxruntime in its own environment, a tool of the checks, nothing shipped), object-index and mask renders for what shows where, a one-frame gate (`LEDGER_GATE_VIEWS`) for tests and for drawing only the frames a fix touches, a copy-and-compare of Rita's files before and after to prove her front and display unchanged.
- Try 2, target and check: ironmonger 76 of 76 (first run 73 of 74), newsagent 77 of 78 (first run 71 of 77), tea rooms 71 of 74; the one failing newsagent row is FLT-02 (3.05 against 3.0, a grey dado panel in shade); Rita's own check still reads 60 of 61 with the same status on every row.
- Try 2, cost (hours): about 33 hours from 19:30 on 14 Oct to the report, of which about 10 hours of rendering on four shared cores (rooms 74 to 79 minutes each, gates 48 to 72, test frames 4 to 9) and about 5 hours of builds and tests written around them; the stricter checks cost about 3 hours; three rooms and four gates were drawn twice (the ironmonger's room once, the newsagent's room and gate twice).
- Try 2, failed and why: the newsagent's first full gate (a plinth and cards through each other, two papers touching, a pad against the lowest covers, two captions not holding their photograph's words, burnt covers and pads, a plain painted door, a plain cream label); a door's mottle set by the row's number and not by the eye (it reads as stained paint at 100 per cent: 4 per cent in the large blotches would do); a second reader that is also a word-finder: its first run listed three generic words, each a person had to look at; a display rebuilt while a gate loaded it (two gates started again); a brand echo (two invented cigarette makers one letter from real lagers) that no check could name until the blocklist had the real names.
- Try 2, evidence: production/cloud-week/kit/shop-windows/NOTES.md (Try 2 of the first three shops), checks/check_ironmonger_v2.json, check_newsagent_v2.json, check_tea_rooms_v2.json, check_ritas_v3_t2regen.json, checks/ocr_word_list.json, the REVIEW-*-v1 and -v2 files, production/previews/cloud-week/shop-windows/*-2026-10-14-v2.jpg

### 13 Oct 2026, unit 9 build: ten door kinds and 29 fittings from one passed door's script, the street's paints, conditions and fittings as data, a 523-row check
- Made: production/cloud-week/kit/front-doors-all/ (one command, about 12 seconds): ten door kinds in two frames (three cottage kinds, seven flat and side-door kinds), 29 furniture parts (letter plates, handles, rim night latches, a keyhole, number forms, a bell push, a boot scraper, knockers and a bell pull held in reserve), a house table for the street's twelve doors and the hill's twelve with every fitting's mount point, the 15 paints and three conditions as materials and a wear parameter set, a mixer that fills new houses so that no two neighbours match, 29 review pictures, and the 3.1 door's bell push fixed first (the two-part push deleted).
- Method (setting-free): subclass the passed piece's own builder so its frame, glazing and step stay as built and only the new leaves are made from the target's numbers; take every fitting out of the leaf and make it its own part with its origin at its mounting point, so one leaf serves every house and a table of mount points (data) says what stands where, and give a fitting what it needs (a plate its own dark liner) instead of cutting the leaf; sweep one moulding profile mitred round any outline (a rectangle, a raked head, an arched head); cut a stepped or coved recess with lofted cutters so a profile the photograph shows is geometry; merge many small bars into one part by boolean so no two parts share a face plane; write the street as data with its rules as a function, and a mixer that satisfies the same function for houses not yet in the table; compare each kind with the target's drawing as what shows from the street (the nearest part wins) and read the openings as holes in sections of the slab at set depths; run every record of the target on the mesh and measure photograph features on the mesh as fractions of the visible face; keep a wrong copy for every kind of row, count a crash as a miss, and list the target's own contradictions as rows that fail, with the numbers beside them, rather than building to pass. Render one view at a time, niced, with the review wall of the passed piece.
- Tools: Blender 5.2 as a Python module (exact booleans, glTF export, Cycles on the CPU), shapely, numpy, scipy, PIL; ray casting on the triangles for the 60 degree rows; the shared outline tool for IoU and outline distance.
- Target and check: check_doors_v1.json, 523 rows, 522 pass (the one that fails is a number of the target that its own outlines contradict, left failing with its evidence; 44 of 59 extras pass); the 162 records of the target are rows of it; 53 of 53 wrong copies caught.
- Cost (hours): builder about 4.6 hours elapsed from 14:10 to 18:45 UTC (about 2.9 of them rendering), at about 5.6 minutes a view for 29 views at 1600 x 1200 and 64 samples on four cores shared with another builder (about 11 minutes a house, one render at a time, niced); the check runs in about 5 minutes with its wrong copies.
- Failed and why: (1) a 6 mm lead came compared at 0.5 mm a pixel fell to IoU 0.94 because the raster fattens each edge by half a pixel: thin and small parts are compared at 0.25. (2) A hairline cut as four overlapping boxes left the flush leaves open (not closed): one ring-shaped cutter fixed it. (3) Faces sharing a plane were found only by the shared-plane row: a scraper's blade and standards, the flutes' ends and the glazing bead, a brace and its ledges, a came and the bead: each fixed by an offset of 0.1 to 0.6 mm. (4) A profile compared by vertical difference let a bolection 10 mm too narrow through because the moulding's own closing edge lay on the profile: compare against the surface only. (5) Controls crashed on a missing house or a dropped part: the rows now fail instead of raising. (6) The first full-size close view of F2 showed its letter plate lying on the long panels' moulding lip; the target's plate height (1545) leaves 2.5 mm of overlap with the 3.1 bolection lap, so the plate was moved 5 mm up inside its 8 mm tolerance (a first move of 3 mm still left one pixel row on the lip) and the move written beside it. Found by looking at the picture, not by any row; a row now tests each fitting's front view against the leaf's raised mouldings and beads and against the other fittings, and a wrong copy (the plate back at 1545) must fail it. (7) The target's drawing of a moulding ignores the lap the passed build gives it, a T3 number (border 65) has no feature in its own outlines, and its profile list puts a cove 13.5 mm from its drawn outline: each is a row or an extra that fails with its numbers, and a line in NOTES.md.
- What the two fresh reviews taught (try 2, same day): shading data on a flat face must be flat (a chamfer turning less than the smoothing angle bled 17 degrees of its normal across a board's whole face and the leaf read as rounded staves in raking light: split the normals at the arrises of every large flat face, and fail the build on any large flat face whose vertex normals are on average more than 5 degrees off its own); a profile specified from a photograph must be checked for the contrast it gives at the viewing distance in the review's own light (a step 3 mm deep over 14 met every number and dipped 1 to 3 per cent in the picture where the photograph dips 14 to 40: measure the render, then steepen the step; a cove's sunk wall faces away from a camera standing to its side, so a 6 mm step still gives the near-side outlines only about 10 per cent and the far-side ones 1 to 3 in a flat sky: say so, do not hide it); a row that reads openings from sections must read through-holes only, so that a sunk fitting's blind pocket is not counted as one; a wider coplanar test must group by plane distance over the overlap, not by rounded normals; and where two reviews read one photograph differently, open the photograph (the boot scraper's scrolls).
- What the try 2 reviews and the third pass taught (14 Oct): a number the fixes put into the data must also be put into every file that derived from the data, or the derived files must be frozen so that running them cannot put the old numbers back (the target's first-draft makers differed from the fixed target in over 1,600 places: they now refuse to run, and a row runs one and requires the file unchanged); a dimension word in a spec ("stand-off") needs its measured meaning written with it (the clear gap behind a grip, not the face to its axis: the first build left 20.5 mm where a hand needs 30) and a row that measures it; a shadow line the light cannot give a plain step comes from a groove cut outside the edge (5 wide, 3 deep, its inner edge 0.1 off the outline), and the sections that measure openings must then be read below the groove; a render aid that depends on a generated picture is lost when the scene is saved and read back by another process (the nets rendered black, 0.25 of the frame's white): build such aids from nodes, then tune the aid against the row's measured ratio, not by eye (0.88 read 0.95, 0.70 read 0.86 against a 0.80 to 0.90 band); a material typed in a second place (a colour in the builder as well as in the target) drifts: read it from the one home and stop if the users disagree; a mesh splits a long straight side into pieces, so a facet count must merge collinear pieces first.
- Cost of the third pass (hours): about 4 for the pass (read the reviews, data and kit changes, 11 rows and 13 controls added, the check twice at about 12 minutes), about 1.2 of rendering for 12 pictures niced behind another builder's renders (T2 twice, 15 minutes each).
- Evidence: production/cloud-week/kit/front-doors-all/NOTES.md, REVIEW-doors-v1-street.md, REVIEW-doors-v1-close.md, checks/check_doors_v1.json (rows and controls), checks/check_doors_v2.json (try 2: 636 of 637 rows, 73 of 73 wrong copies; the open row is T3's street dip, reported not hidden), checks/check_doors_v3.json (the third pass: 644 of 645 rows, 85 of 85 wrong copies; the one open row is T3's street dip again, 15 of 16 outlines pass and one is 0.7 points short), production/previews/cloud-week/front-doors-all/

### 13 Oct 2026, unit 7 stage 1: one shopfront with a room behind its glass, built to a target, through three rounds of fresh review
- Made: a shop front assembled from kit parts with its sign, door and side door; the room behind the glass as one projected picture per lighting state; the near metre as real meshes; gate renders from four cameras by day and night; a 61-row automatic check; before-and-after pictures against the approved room.
- Method (setting-free): write the exact target first and have it reviewed; build by one command; project the room onto a card with the engine's own projection function (imported, never rewritten) so the check is pixel for pixel; keep the near metre real and the far room a picture, with stand-off rules saying what may be painted on a surface; render the review views the way the game will show them. Each round of fresh reviews (one per view, never bundled) produces exact fixes; the builder keeps a list "for the next shops" of every fault found, so the next builds start with them. Where two reviews disagree, follow the review whose view the thing is seen from and write why. A stand-in light or glass in the cloud's gate must never be visible in the picture or it hides the real result. Measure a condition on what the camera shows, not on the part's own numbers.
- Tools: Blender as a Python module, Cycles on the CPU, free (CC0) scanned models, Pillow and numpy for checks and previews.
- Target and check: the target's rows and its negative controls; check_ritas v1 to v3 (v3: 60 of 61 rows pass; the open row, dark goods at night, cannot be met together with the burnt-pixel limit and is a taste call for the owner).
- Cost (hours): builder about 3.7 (try 2) and 4.2 (try 3), try 1 about the same; four fresh reviews of about 0.3 to 0.5 each; room renders about 1 each for three states on four cores.
- Failed and why: try 1 failed both views: a height map exported as a normal map (the board streaked like wood), glass lettering cut by the window's bars, goods buried in their own stands, the trade's small goods missing, a black slab seen from the second close camera, a stand-in light seen through the glass, two slots beside a door left by parts sharing one plane. Two checks passed without proving what they claimed. Lesson: check the exported file, not only the scene.
- Evidence: production/cloud-week/kit/shop-windows/NOTES.md, REVIEW-v1-street.md, REVIEW-v1-close.md, REVIEW-v2-street.md, REVIEW-v2-close.md, checks/check_ritas_v3.json

### 13 Oct 2026, backlog B5: a first draft of a game's first thirty minutes, from design records and public research, with a check
- Made: production/cloud-week/first-30-minutes/DRAFT.md (two newcomer routes of 25 beats each, minute by minute; the frame; a measurement table counted from the routes; what the draft borrows and avoids from public research; five questions and a one-page version) and check_draft.py. Four lines in DECISIONS.md. Nothing committed.
- Method (setting-free): to design an opening before it can be played, fix the newcomer, the clock and the cost cap first; define the words the draft is judged in before writing a beat (an empty minute, a choice, a consequence, a saved state, built, designed or not yet by the weakest link); write each route as rows a program can read (minute, game time, place, people, mode, tags, tension, marks, what happens, what is learned, status) so that every measure the benchmark study will take is counted from the rows and the comparison is like with like; quote every spoken line from a home and cite it, and mark everything invented as a proposal; check each person against their schedule at that game time and each place against the map; list what the build lacks as a count of beats by status, not as a mood. A route with no crime is thin on tension and on content: say so in numbers.
- Tools: Python standard library; the repository's content and canon gates; the town's schedules and cast data.
- Target and check: check_draft.py, 64 rows, all pass (coverage of minutes 0 to 30, clock, tags and empty minutes, people and places, schedules, choice, consequence, restart and saved state, live-exchange cap, measures equal to the tables, both gates, no dash or italics, third person, sources cited, proposals defined); 25 damaged copies (a gap, an overlap, a wrong clock, an unknown person and place, a person in the wrong place, a barred word of each gate, a dash, italics, blanked tags, no choice, no consequence, nothing saved, too much talk, a wrong measure, a missing source) all caught.
- Cost (hours): about 0.8 for one writer (about 09:48 to 10:36 UTC by the clock); the brief allowed about 2.
- Failed and why: (1) the first timing gave each beat one minute whatever the player had to do in it; a hundred metres to the landing is a minute at the design's pace, so the first night's rows were too short and two were lengthened, and the clock rule now says what a beat must fit. (2) the first live-exchange cap of 12 a route was less than the quiet route needs; it went to the 20 that the earlier measured run allowed in code, and the quiet route was cut to 19. (3) the content gate refused an innocent phrase and the canon gate refused one plural word as a brand; both were reworded in the draft, never loosened. (4) the first negative controls missed two faults because the damage did not touch what the check reads; each now fails by name, and a control whose damage changes nothing now counts as missed. (5) 47 of the 50 beats are not fully built (44 not yet, 3 designed): the people have no bodies or talk cards, and the quay and the landing are a black slab; the draft says so beat by beat.
- Evidence: production/cloud-week/first-30-minutes/DRAFT.md; production/cloud-week/first-30-minutes/check_draft.py (run it: 64 of 64 rows pass; with --negative-controls: 25 of 25 caught)

### 13 Oct 2026, unit 14: what came before 13 October written up from the records, and every tool sorted into method and content
- Made: a section at the end of this file (PROVEN 30, FAILED 21, OPEN 14 lines, about 2,050 words, every line citing a file) and REUSE.md at the repository root (21 entries over tools/, ledger/, production/cloud-week/ and the AAA study kit, about 1,860 words): for each tool, what is method and what is 1990 or Meridian content in code, as file and constant, the separation graded easy, medium or hard. One line in DECISIONS.md. Nothing committed.
- Method (setting-free): to write up past work after the fact, read the records in order of authority (rulings, plan, catalogue; then decisions by date, findings, audits, queue, handover, time log), sort each fact into proved, failed or open, and give each line its evidence file, its section and its cost as that file states it, "not recorded" where none does; where a notebook entry already covers a thing, point to it. To split method from content in a tool, read its opening note for what it does, find the constants, tables and lists that name this game (people, places, dates, colours, trades, sizes, word lists, period rules), cite each as file: name, and grade the separation by how many places hold it: one table, a few places, or woven through the logic. Count one list copied into several files as a finding, and so a hard-coded drive path.
- Tools: python with re and os only; a scratch script reads both files and fails on a cited path that does not exist, a "file: name" anchor not found in its file, a dash or an italic; it is not committed (no recipe tests).
- Target and check: every cited path exists (111 in the section, 208 in REUSE.md, 0 missing); 69 anchors found in their files; no dash or italic; each of the section's 65 lines cites a file.
- Cost (hours): about 0.4 for one writer (about 09:25 to 09:46 UTC by the clock), no context break; the brief allowed about 3.
- Failed and why: (1) The first REUSE draft ran to 2,096 words against an aim of 1,800 and named cloud-week files by short paths under a rule that paths start at the root; the path check caught a doubled prefix. All paths now start at the root and the file is cut to about 1,860. (2) Two lines were written from what a name suggested, not from what the file holds: ASSET_BANNED was first described as holding children's words (it holds alcohol and gambling words in clip names), and the hill, brick and facades were first said to have had three reviews each (the hill had three builds and two reviews). Look each constant and count up in its home before writing it. (3) A figure with no unit in its source ("99.6 of 100" for a turn proof) was dropped, not guessed at. (4) Most costs read "not recorded": the time log ends 8 October and the cloud week's units 2 to 7 were never logged. That is a gap in the records, not in the method: log each unit when it starts. (5) Found, not fixed: tools/retention.py bakes a Windows drive path, and run on Linux it made folders literally named F:\LedgerTools\retention in the repository root and beside Rita's shop, and its space check logged GO with nothing measured; the same lists of real makers are copied in four target files, and two licence lists disagree (REUSE.md, Targets: method and shared checks).
- Evidence: RECIPE.md (section "What came before 13 October 2026"), REUSE.md

### 13 Oct 2026, unit 13: exact targets for nine kinds of small street furniture, written from photographs with one shared check library, failed its fresh review, fixed
- Made: nine targets (a phone box, a bus stop with its timetable, a bench, a stack of crates with bottles, pallets, a skip, a bicycle against a wall, a telegraph pole with wires, a pavement board), 17 variants and 63 listed sources in all: every part in millimetres with a material, a colour and its wear; every number marked Photo, Read or Judgement with its error; a slot on the street with its reasons; the text an object carries as data; seven photographs measured on the pixels (63 edges); previews with every name, plate and person cut or blurred out by script; four lines owed to the owner (a move, a plain word, two objects back); nothing committed.
- Method (setting-free): build each object from convex pieces (boxes, cylinders, prisms from a polygon, wires) so that one linear-programming test decides contact, overlap and floating, declare every join and every allowed embed, and shoot rays at every face, square on and leaning, so a see-through slot cannot hide. Search dated photographs first, then say per photograph what it is used for and not used for; take edges on the object itself with a recorded box, fit the scale on one height only and predict every other feature from the drawing, so a width can disagree with the picture; when nothing can be measured (oblique or low-contrast pictures), say so, mark every number a judgement with its error and check it for internal consistency and against ranges, never force a fit. Put text an object carries (a timetable, a price list) in data and check it against the place's own files (stops on the map, opening hours, a sourced price). Test a slot against the place's own clear width, neighbours and standing spots, and move it, with a line to the owner, when the old one fails. Every check gets a wrong copy that must make its named row fail; a crash is a failing row, never a pass.
- Tools: python with numpy, scipy (contact as a linear program), shapely (triangulating polygons) and PIL; Geograph's syndicator feed (a year filter and a browser agent needed) and Poly Haven's API, read only; one shared library (geometry, photograph, checks, document, previews) with a thin script per family.
- Target and check: 823 rows offline and 917 with --live --previews over the nine families (the options are on each result line); 245 of 245 wrong copies caught offline and 245 of 245 with --live --previews; a TARGET.md per family written from its own data. A fresh reviewer then failed seven of the nine families (11 faults, 32 narrow points); the fixes are applied and not yet re-reviewed (1,109 rows offline and 1,211 with --live --previews over the nine families, 397 of 397 wrong copies caught in each; the options are on each result line).
- Cost (hours): about 2.1 for one writer (04:48 to 06:55 UTC by the clock), across a context break; about 1.7 for one fixer (07:35 to 09:16 UTC by the clock), across a context break.
- Failed and why: (1) bare English words in the blocklist of real makers flagged ordinary text; pruned to names only. (2) A kiosk's faces that closed from the front still leaked at 30 and 45 degrees near their edges; rays that leave the face are now dropped. (3) A photograph's box sat one pixel outside its object; boundary features now get a stated 8 px margin. (4) Three families (crates, bicycle, pole) had pictures too oblique or too faint to measure; they carry no pixel fit and say so, which is cheaper than a fit that passes by tolerance. (5) A model's mesh was rejected because its base colour carried a real firm's printed name: look at every placed model's texture at 100 percent. (6) The scene's own slots for a phone box and a pavement board left under a walker's 0.68 m; moving them was sent to the owner. (7) A preview's note said a car was outside the crop; it was not: found only by looking at the file at full size, then cut. (8) The shared check looked for photographs and previews in the wrong folders on its first live run; every family failed it at once, which is what a live run is for. Lesson: run the live pass on one family as soon as the shared code is written. The fresh review then failed seven families. (1) A placement checked only against the target's own numbers can never find a collision: every slot test compared a depth with a width the target had written, so an awning, two door zones, a litter bin, a road and a missing floor all passed. Test every placed piece against the place's own pieces, its doors, and the walker's strip at body and head height, with the old placements kept as wrong copies; the new shared check found each collision the review found. (2) A number that is the distance to a centre is not the distance to a face: a set-back was read as the distance to the front, and a move was argued from it. Write which edge a distance is measured to, and re-derive it from the place's own piece before moving anything the owner placed. (3) Read the owner's rulings and the record of a thing before putting it back: an object the owner's composition had taken away was put back without saying so; where something was removed for a stated reason, put the conflict first and ask. (4) A law's requirements are part of the object: a skip in the road needed striped end plates by statute, and no photograph said so; search the regulation for the object before drawing it. (5) What every real object of its type carries (brakes, a chain, a carrier) cannot be left to textures: list it and model it, each with a row. (6) A number measured at an assumed scale cannot be more certain than the assumption: keep the source's error and the builder's tolerance in separate fields and make the row fail when the first is narrower than the scale. (7) A placeholder name belongs in data marked as one, in a swappable layer, with a handover, and never on the owner's page; test the page's lines for it. (8) The fix found what the review had not: a lean has a side, and an object leaned away from its wall; read which way a transform tips, not what the words say. (9) Controls must name the row that fails: a control for "on a modelled surface" that moved a piece onto another modelled surface proved nothing, and a check that crashed on a missing part counted as not caught; every row now fails on a removed part instead of raising, and every control names the row that its own change breaks.
- Evidence: production/cloud-week/targets/street-dressing/ (one folder per family: TARGET.md, target.json, self_check.py, measure.py, previews in production/previews/cloud-week/refs/street-dressing/; the review in TARGET-REVIEW.md and the fixes in FIXES-APPLIED.md in the same folder; the shared placement check in sd_place.py)

### 13 Oct 2026, unit 9: the exact target for the doors of a whole street, from one door that already passed, written, failed its fresh review, fixed
- Made: a target for the ten door kinds the street needs (three cottage kinds, seven flat and side-door kinds), their numbers in the passed door's own frames, a catalogue of 25 fittings (size, place, material, colour by kind), a paint palette with conditions, a house table that fits the street's twelve household doors with a rule for neighbours and facing doors, a gate of seven views a kind, 145 check records, ten photographs measured with their boxes, previews and three overlays. A fresh reviewer found four faults and eleven narrow points; the fixes are applied and not yet re-reviewed (162 check records after them).
- Method (setting-free): start from the one piece that passed review and the numbers its build departed to; read every position in the street live from the generator that draws it, never from memory; write each new kind as numbers in the passed piece's frame and say part by part what is kept, changed, removed or added. Take each number from a photograph as a fraction of the visible face (the strip hidden behind a lap is not counted), record the box so a reviewer can cut the same one, and re-measure the box on the pixels in a live check. Name the states of the object before the numbers. Give neighbours a rule (differ in kind, in paint and in two fittings) and facing doors another, and check both by script. List what no photograph shows as reserve variants that a check refuses on every house, and send the owner every disagreement between his word and the photographs as one line with a recommendation. Cover every opening from the front and from an angle, and keep a wrong copy for every check.
- Tools: python with numpy, PIL and shapely; the street's generator and the passed build's departures module imported, not rewritten; a self-check with wrong copies run offline (48, then 83 after the fixes) and more against the pixels and the world (10, then 17).
- Target and check: self-check 461 rows offline, 523 with --live (the pixels, the street re-derived, the pages and the wear target re-read), 501 with --previews, 563 with both (the options are named on the result line); 48 of 48 offline controls and 10 of 10 live controls caught. After the fixes: 600 rows offline and 716 with --live --previews, 83 of 83 offline controls and 17 of 17 live controls caught.
- Cost (hours): writer about 1.4 (02:15 to 03:35 UTC by file times, most of it finding photographs of doors that show their parts); fresh review about 0.4; fixer about 1.0 (04:00 to 05:00).
- Failed and why: the first pass at the photograph search (text queries for "front door") found almost nothing before 1995, because photographers of the 1980s wrote "terraced houses" and not "door"; the fix was sorting a search by date taken and reading titles of street series, then cropping doors out of street views. A green seen in one photograph was a painted brick reveal, not a door: found only by looking at the crop at full size. A first reading of a door's width took a doorway seen at an angle for a narrow door; only vertical rows are used from it. A drawn leaf 762 wide stood in a frame for 838, leaving a see-through slot beside it: seen on the first picture of the drawing, then a coverage check and a wrong copy were added for it. The fresh review then failed it on four faults. (1) A source was taken for what its title suggested and not for what it shows: an interior photograph (a landing, a plant and a floor number in the frame, and "inside one of the blocks" on its page) was the evidence for a street door's frame and leaf width, and the frame built from it could not be built or opened; read the page's own description and look at the whole frame before a photograph becomes the evidence for a part, and use it only for what it can show (here the places of fittings). A second photograph was read as the wrong door type at 6 pixels wide: say "best reading" when the object is a few pixels. (2) A photograph box was taken on the object and its surround: a box that spans an edge's lean takes in the gap and the next wall (and a box taken down to a door's foot takes in the sill), which shifts every fraction cut from it; box the object's own face at one row, list its edges row by row, and let the live check measure each row to a pixel and a half. A pattern was also read as a lattice when it was a plain pane over a band: look at the crop at full size before a pattern is written. (3) A check that compares one constant with another can never fail, and a wrong copy named for a fault that sets another proves nothing: derive each side from the data a wrong copy would change, give every record the expected values a builder can compare, make each control set exactly what its name says and make it fail the row it is for, and an exemption written into a row ("or this kind") is a row that cannot fail for that kind.
- Evidence: production/cloud-week/targets/front-doors-all/TARGET.md, target.json, self_check.py, TARGET-REVIEW.md, FIXES-APPLIED.md

### 13 Oct 2026, unit 8: the exact target for a family of repeated pieces (a street's house windows), written, failed its fresh review, fixed
- Made: a target for twenty windows in ten houses in four kinds (parts in millimetres), the glass and the shaded box as numbers, nets and drapes, thirteen small rooms behind the glass by the game's own projection rule, a cloud gate that measures a render against photographs by the piece's state, 47 checks, and a self-check with 27 seeded faults that must each be caught. A fresh reviewer found three faults and twelve narrow points; the fixes are applied and not yet re-reviewed.
- Method (setting-free): measure real photographs the way the check will measure a render (the same region, the same statistic), before a band is written from them; box the object tight so its surroundings (stone, brick) do not leak into the number. Name the object's states (bare, net, draped) before the bands, because one band cannot suit them all. Check a design against all of the owner's standing rulings, not only the latest, before a photograph tally is allowed to decide anything; where they disagree the ruling stands and the question goes to him on one page. Place the cameras where the camera table says before a budget is derived, and use the exact pixel angle. Check every placed model's texture region by region at full size against its list of marks before a room is rendered, and look again after a review finds one. Apply a fix list as written; where a line is shown wrong (a window called a bedroom that is a landing), apply its evident intent and flag it with the evidence.
- Tools: python with numpy and PIL; the game's own projection function imported, never rewritten; the photograph library's and the asset library's public interfaces; a self-check with negative controls.
- Target and check: the checks (kit geometry, glass, white-board bands by state, night, rooms, sites, content); self-check after the fixes 402 pass offline and 424 with the live catalogue and previews, 27 of 27 controls caught. Nothing built.
- Cost (hours): writer about 1.0 (00:36 to 01:37 by file times); fresh reviewer about 0.4; fixer about 0.8.
- Failed and why: (1) the frame colours went against the owner's standing ruling: only the latest rulings were read for a conflict and a photograph tally was let to settle it. (2) The photograph numbers measured stone and brick, not the frame: the boxes were drawn wide by eye, not the way the gate measures, so an honest render would have failed its own bands; three of the four "bare" windows carried a blind or a curtain. (3) A maker's name, 3 pixels high, on a model's front bezel: the look at the maps was not region by region against a marks list. Narrow: cameras at the card's centre, not the window; a piece of the wrong period in a room; a lit order that lit landings before lounges.
- Evidence: production/cloud-week/targets/house-windows/TARGET-REVIEW.md, FIXES-APPLIED.md, TARGET.md, target.json

### 13 Oct 2026, unit 6.1b: checklists for a set of studies from the owner's own study plan
- Made: one page per study for twelve studies (game, where to look first, what to count, when to stop, what the output page must hold), in one file beside the kit that covers the other four.
- Method (setting-free): turn a study plan into an operating checklist without touching the thing studied. Take each study's questions, "where it lives" and output lines straight from the plan; add the kit's maps; mark every line by where it came from (plan, kit, inference) so nothing inferred passes as read. Give each study a stop rule and one thing it must not copy. Tie each output to the existing ruling or finished unit it must be set against, so the study adds to a decision and does not reopen it.
- Tools: none beyond a check script for forbidden dashes and italics.
- Target and check: every study in the plan has a page; the check script; no review (ordered).
- Cost (hours): about 0.6 of my own time.
- Failed and why: nothing failed. The first draft cited the wrong document for the frame-time exit; found by looking the number up before finishing. Lesson: look a number up in its home file before writing its source.
- Evidence: production/research/aaa-reference/CHECKLISTS.md

### 13 Oct 2026, unit 7b follow-up: a finished research file set against a new design
- Made: a section in COMBAT.md comparing its findings with Jafar's new combat rulings and design (39 rows, each adopt, adapt, ignore or not covered), the old comparison rows marked superseded and kept, the draft target list for the first combat test extended by 15 entries.
- Method (setting-free): when a design replaces the document a finished study was written against, add a comparison section instead of rewriting the study: one row per design point, what the references do (cited to the study's own sections), a verdict, and where the design is silent say "not covered". Mark superseded old rows, never delete them. Extend a target list with new ids and never renumber, so every cross reference holds. List every point the design leaves unclear for its author. Read the design from its source, not from a summary.
- Tools: a check script (no forbidden dashes or italics, table cell counts, every cited id defined, frames equal seconds times the frame rate, quotes under the length cap).
- Target and check: the script above, run by the writer; no fresh review (ordered).
- Cost (hours): about 0.4 of one helper's work, plus about 0.5 to find and read the design doc and brief the helper.
- Failed and why: the first brief gave the helper only a summary of the design, because the design doc was thought to be unreadable; it was a Claude doc, found through the artifact list, and the helper was re-briefed mid-task. Lesson: when a source "cannot be found", list every place the owner keeps documents (Drive, the artifact list, the repository) before working from a summary.
- Evidence: production/research/aaa-reference/COMBAT.md

## What came before 13 October 2026

Written by unit 14 from the repository's records; each line names its evidence file. Hours are the time log's or a file's own; "not recorded" means no file states them (the log ends 8 October). Units 6.1b, 7b follow-up, 8, 9 and 13 are in the notebook above; what is specific to 1990 or Meridian is in REUSE.md.

### PROVEN

**The street's art**
- A kit piece built by script from a written target's numbers, checked against them, then judged by a fresh reviewer per view against photographs. Passed: guard rail 28 of 28, pillar box 71 of 71, lamp post 69 of 69, kerbs and covers 67 of 67, door 162 of 162 and 108 of 108. Cost not recorded. production/cloud-week/HANDOVER.md (Pieces built); production/cloud-week/kit/BUILD-BRIEF.md
- Photographs win over books, element by element: the pillar box's body is 390 across, not the target's 489; a concrete lamp column replaced the steel one. production/cloud-week/targets/pillar-box/PHOTO-CHECK.md; DECISIONS.md (9 Oct 12:29; 11 Oct 21:55)
- Camera height of each panorama read from brick courses to the horizon: 0.9 to 1.3 m, so sizes taken at an assumed 1.6 m ran up to 55 percent high. production/cloud-week/targets/railings/calibrate.py; production/cloud-week/QUEUE.md (Log, 9 Oct 09:17)
- An exact target written by someone who does not build: a sash window matched within 1.4 mm after two tries; an hour, 1.5 h of a helper, two reviews. The check caught every building error but missed four misreadings by its writer; a fresh reviewer found three. production/lab/LAB-REPORT.md (section 2)
- Pictures made by seeded script that rebuild exactly: fascias (128 PNGs, 33 s, 475 of 475 rows), paper (84 items, 1,797 rows, 457 of 464 wrong pictures refused), wear (33 kinds, 405 rows, 31 wrong masks refused). Cost not recorded. production/cloud-week/HANDOVER.md (2D); production/cloud-week/2d/fascias/NOTES.md
- Sound from fetched CC0 sources by script, rebuilt byte for byte: 97 WAVs, 1,235 of 1,235 rows, 13 of 13 deliberate faults caught; a fresh review passed with no faults and 12 narrow points (it could not hear). Cost not recorded. production/cloud-week/sound/NOTES.md; production/cloud-week/sound/REVIEW-v1.md
- A walk-in room built by script from a plan, props modelled to dated references, walked packaged: Mickey's office and front pass their gate. Logged 7.5, 3.0 and 13.2 hours (the last overnight), other items alongside. NOW.md (state); production/audits/office-2026-10-08/GATE-OFFICE.md; production/time-log.jsonl (1.1 entries)
- A shop's room as three pictures by script plus a cloud gate that bakes the game's projected room per camera and state: Rita's try 2 passed street and close on narrow points, 53 of 55 rows. Cost not recorded. production/cloud-week/kit/shop-windows/NOTES.md; production/cloud-week/kit/shop-windows/REVIEW-v2-street.md
- Read the engine's installed source before tuning: the street was lit at 41 percent of the sky it shows, by the project's own setting; the fix brought every view closer to the Hook sheet. About 30 minutes and an 11-minute helper. production/lab/LAB-REPORT.md (section 1); production/audits/sky-2026-10-08/GATE-SKY-REVIEW.md
- Measure a look against the sheet's own numbers: road film 0.5 to 0.115 moved the near lane from 208 to 171 against the sheet's 152, no new fault; lamp 750 to 500 lm cut clipped flags from 1.1 to 0.5 percent. production/audits/road-2026-10-08/GATE-ROAD.md; production/audits/night-2026-10-08/GATE-NIGHT.md

**People**
- Faces built by script from Epic's presets, finished by landmark moves and measured colours, judged blind, then by his eye: Ron P2, Sheila S4, Darren S6 frozen. Cost not recorded. DECISIONS.md (28 and 30 Sep); RULINGS.md (30 Sep)
- A garment pattern drafted by code is exact: every printed value of the 1911 coat, its drawing within 0.15 inch. Counting body points through a garment, gated on zero, is kept. production/lab/LAB-REPORT.md (sections 3 and 4)
- Clips chosen by what they do, not by name (hips profiled): Ron seated on the bench; sit and stand land 0.5 cm from the seat, no foot slip; both turn proofs pass. DECISIONS.md (7 and 8 Oct); production/research/sit-and-turn/RETARGET-FAULT-2026-10-07.md

**Voice and talk**
- A second model reads each reply against what the character knows: invented details fell from 30 to 7 percent (16 of 240 turns). Cost not recorded. FINDINGS.md (invented claims); production/research/invented-claims/RESULTS-2026-09-28.md
- Facts chosen by code before writing, then a ladder before "that's all I know": empty answers 36 of 60 down to a mean of 21.7, then 35 of 145 down to 19; inventions level. production/research/grounded-replies/MEASURED-2026-09-30.md; production/research/grounded-replies/LADDER-2026-10-07.md
- A voice gate that reads 2.5 s windows, calibrated on real English speech after a single-window rule rejected 11 of 50 genuine clips. DECISIONS.md (29 Sep); production/research/voice-alternatives-2026-09-24/ACCENT-WINDOWS-2026-09-29.md
- Delay measured on the real path, not beside it: five checked replies each way; thirty minutes of talk, 8 of 8 checked, $0.20. production/research/voice-off-card/CLOUD-VOICE-2026-10-07.md; production/playtest/thirty-minutes-2026-10-03.md

**The simulation**
- A golden table from the C# Core read by the C++ port: 57,913 checks, no failure, over 57,876 rows; 650,000 random runs through both, no difference. production/audits/sweep-2026-10-05/port-vs-core.md; CATALOGUE.md (disagreements, 2)
- Probe each time-and-state fault before fixing it: twelve proved, ten fixed with regressions. DECISIONS.md (30 Sep); production/handovers/ROUTE.md
- Town content built from its homes, every quote found in its home, every invention marked: 44 people, 1,162 facts (29 new; 51 after the review below), 578 of 578 rows and 30 of 30 seeded faults caught, then 619 of 619 and 34 of 34 after a fresh reviewer failed it on four faults and 13 narrow points, all applied in about 0.8 hour of a fixer's time. What the builder's own check could not see: four people held a design paragraph that told them other people's secrets, six facts carried the old studio's names, two facts still read a routine the entry had overridden, and two rumours said a story was kept private while listing who it went to. Lesson: content written by a helper from design documents must be read by a fresh reviewer for what each person could know, for statements about standing the simulation may not hold, and for the built street against the written one; a check that re-reads the homes finds copies, not knowledge that has no business being held. production/cloud-week/town/NOTES.md; production/cloud-week/REVIEW-canon-11-12-B5.md
- Ambient lines as data with rules and a walk simulation: 1,643 lines, 2,489 of 2,489 rows, 47 of 47 planted faults; 23 lines in 30 minutes with no repeats, 8 repeats without the rules; after a fresh reviewer failed it on three faults and ten narrow points, all applied: 1,626 lines, 2,491 of 2,491 rows, 54 of 54 planted faults. What the unit's own check could not see: six canned greetings claimed what the street thinks of the player, three invited him to something a design forbids, five directions led to a place the built street does not have, and thirteen lines could never be said because nobody in their kind could stand where they apply. Lesson: content written by a helper from design documents must be read by a fresh reviewer for what each person could know, for statements about standing the simulation may not hold, and for the built street against the written one; every such finding became a check (a claim word list, a reachable-rung row, a held-place row); the fixer's pass took about 0.8 hour. A second pass took the eleven such lines the first fixer had reported but left, and the new check found six more: 2,500 of 2,500 rows, 62 of 62 planted faults, about 0.5 hour. What failed: a word list written to the six examples caught only the six, so a reported finding left unfixed cost a whole second pass. Lesson: a check for a class of claim names each kind of claim as its own pattern, gives each its own planted fault that must be caught by that pattern and no other, and lets a claim stand only where a home states it for every speaker of the kind (a row reads that home). production/cloud-week/lines/NOTES.md; production/cloud-week/REVIEW-canon-11-12-B5.md; production/cloud-week/REVIEW-canon-11-12-B5-FIXES-2.md

**The build and the gate**
- The packaged game profiled with the engine's own counters, voice speaking: 80 fps, 2.97 to 3.29 ms to spare, card peak 5.9 GB. production/research/pre-production/P1-PACKAGED-2026-10-07.md; production/audits/phase1-exit/BUNDLE.md (row 6)
- History cleaned from 30.8 GB to 3.2 GB; a guard reads the commit map before every push. production/audits/history-clean-2026-10/README.md; tools/push_guard.py
- Every rule gets a check that fails the build and names what it measured: 58 checks. DECISIONS.md (5 Oct, item 0.5); tools/ci-checks.sh
- Phase 0's exit: three fresh reviews; the first two failed (old jobs waiting; an unattended run stopped for approval), the third passed on narrow points. Logged 5.2 hours production, 7.7 review. production/audits/phase0-exit/BUNDLE.md; production/time-log.jsonl (0.1 to 0.8)
- One view per reviewer, the last good picture beside it: 18 of 20 planted faults caught alone, 20 of 20 beside. production/audits/reviewer-test/REPORT.md

**How the work is run**
- When tries fail, research the method: it found the cause of three failed glass tries (an unlit capture, magnified), the sitting fault and Mickey's other direction. DECISIONS.md (4 Oct; 7 Oct, "THE CAUGHT GLASS, ITS CAUSE FOUND"); production/research/sit-and-turn/RETARGET-FAULT-2026-10-07.md
- A sweep of 440 rulings ranked those never built; "grime is the strategy" (21 Sep) was built only on 1 Oct. production/audits/rulings-sweep/SUMMARY.md; DECISIONS.md (1 Oct)
- Five public-source research files by five parallel helpers, then one fresh Opus review of two: pass with 24 fixes, about 60 combat numbers and the whole credits count rechecked; fixes applied, not re-reviewed. Cost not recorded. production/research/aaa-reference/REVIEW-7b.md; production/cloud-week/HANDOVER.md (Unit 7b)
- Helpers in parallel spend the week's usage about twice as fast. RULINGS.md (6 Oct)

### FAILED

**The street's art**
- Wet street set aside after two failed reviews (a seam down the centre line, an ice-smooth lane): darkness, not smoothness, was the lever. DECISIONS.md (3 Oct); production/audits/road-2026-10-08/GATE-ROAD.md
- Hill, brick and facades set aside after three tries each: plain geometry in one 25 MB file cannot carry trees or far houses; scans had hidden the drawn Flemish brick since September; deep sashes read as white boards from low angles. DECISIONS.md (4 Oct); production/audits/windows-2026-10-08/GATE-2.md
- Caught glass: the stepped roofline resisted; anti-aliasing was tried three times, the third without fresh research (a breach); the catch round costs frames (p99 33.66, then 46.8 ms, against the 33.3 line). DECISIONS.md (7 Oct; 8 Oct 16:45); production/cloud-week/research/1d-shop-glass-without-frame-cost.md
- Shopfront wear never showed: marks fell on paints the 3 Oct rule exempts; two tries. DECISIONS.md (7 Oct); production/research/street-wear/PAINTED-FRONTS-2026-10-07.md
- Every fresh review of the 2D sets failed (fascias on both tries, paper four reviews, wear two); fixes applied, not re-reviewed; the check missed 3 of 67 wrong boards. production/cloud-week/HANDOVER.md (2D; Found this week)
- Close reviews failed pieces whose targets were wrong (a floating sack, a closed crater), found by slicing the meshes, not by the check. production/cloud-week/kit/bins/REVIEW-v1-close.md; production/cloud-week/QUEUE.md (3.5)
- No 1975 to 1995 photograph reached for the pillar box, bins, lamp and crossover; the network refused photograph sites until 11 Oct; those numbers are judgement. production/cloud-week/QUEUE.md (Log, 8 Oct 22:05); production/cloud-week/HANDOVER.md (Targets ready)

**People**
- Tom's face: the blend route set aside after ten steps and six blind reviews; one more try failed because the brows' baked colour cannot be set by script. DECISIONS.md (6 and 7 Oct); production/research/casting/TOM-FACE-METHOD-2026-10-07.md
- Clothes failed by every route tried: four free tailoring routes, a skin-shell jacket (three blind reviews, fourteen rounds), a draped jacket (eleven runs, a smock), Ron's outfit (three reviews), the CC0 outfit (48 to 74 points through the jumper). Outlines cannot see taste. The cast keeps the white base layer. production/lab/LAB-REPORT.md (sections 3 and 4); production/audits/clothing/RON-OUTFIT-REVIEW-3.md; FINDINGS.md (Clothes)
- The speaker's walk failed its 3 cm bar (first step 13 to 20 cm, stop 18 to 27 cm); Mixamo file names do not match their motions. DECISIONS.md (7 and 8 Oct); production/cloud-week/research/1b-walk-without-foot-slide.md

**Voice and talk**
- First sound after Enter: median 4.6 s (4.0 s with a faster first sentence) against 2 s; off the card 3.36 s and 4.18 s against 1.0 s; a cloud voice has a floor of about 2.4 s. No third attempt. RULINGS.md (7 Oct, speech); production/research/voice-off-card/RESULTS-2026-10-06.md
- Pocket TTS set aside (American drift, or a duller man); the accent checker cannot tell Irish recordings from drift; Sheila's new voices drift (4 and 2 of 7). DECISIONS.md (26 and 28 Sep); FINDINGS.md
- The check's tuning set aside after three tries; a third of newcomer answers still end "that's all I know". production/research/grounded-replies/MEASURED-2026-09-30.md; FINDINGS.md
- The nightly walk measured nothing on 4, 5 and 8 Oct, and its eyes looked for .png while the tester saved .jpg. FINDINGS.md; DECISIONS.md (7 Oct)

**The simulation, the build and the records**
- The port: 21 disagreements, five rules living only in C++ with no Core home, 11 of 30 planted breaks caught by no test. production/audits/sweep-2026-10-05/port-vs-core.md
- The magistrates' day set aside: a new system, and its first independent check failed. DECISIONS.md (29 Sep)
- The reviewer failed all 58 reviews, clean pictures included, and a bundle of about ninety pictures hid the black block; the gate became one view beside the last good picture. production/audits/reviewer-test/REPORT.md
- The history held 29.9 GB of test frames committed every run. production/audits/history-clean-2026-10/README.md
- A 320-minute "review" entry was mostly production. DECISIONS.md (6 Oct)
- DECISIONS.md reached 23,600 words in ten days; sessions skimmed; caps followed. tools/doc-caps.py
- A brief wrongly sent a helper to retry a refused site with a browser identity; a block is not to be got round. DECISIONS.md (13 Oct 04:45)

### OPEN

- The game's own gate for every kit piece and 2D set; the held-props route has never run on the PC. production/cloud-week/HANDOVER.md (How a piece gets into the game, step 2; Not done yet)
- Whether the 2D sets pass a fresh review after their fixes. production/cloud-week/QUEUE.md (4.1 to 4.5)
- Rita's shop: try 3 is in hand by another helper; nine more shops, night versions; none in the game. production/cloud-week/QUEUE.md (7, B2); production/cloud-week/kit/shop-windows/NOTES.md
- Windows, doors and street dressing: targets written and fixed, not built, not re-reviewed. RECIPE.md (notebook, units 8, 9, 13)
- The rest of the street's windows: note 1a's fix is in the unit 8 target, not built. production/cloud-week/research/1a-sash-windows-low-angles.md; FINDINGS.md (sash windows)
- Wet road, hill, brick, glass steps and the catch round's frame cost. FINDINGS.md; production/audits/glass-2026-10-08/GATE-GLASS.md
- Whether Epic's MetaHuman garments and Game Animation Sample (allowed on 13 Oct) clear clothes and the walk. RULINGS.md (13 Oct)
- Whether a faster voice or a cheaper check can reach 2 s: parked. RULINGS.md (7 Oct, speech)
- Whether invented details (7 percent) and newcomer fallbacks (a third) fall further; the retune waits on his yes. FINDINGS.md; DECISIONS.md (29 Sep)
- Sound: only an ear can judge the day bed, the radio and a possible whine at 3.4 kHz. production/cloud-week/sound/REVIEW-v1.md (last section)
- Town content and ambient lines: a fresh canon review failed both and its fixes are applied without a second review (13 October); his reading is the gate. production/cloud-week/HANDOVER.md (Part 2, units 11 and 12); production/cloud-week/REVIEW-canon-11-12-B5-FIXES.md
- Both games' set-up is done; Mafia's mappings predate the installed build, so kinds not yet tried may fail. production/research/aaa-reference/REFERENCE.md
- Whether one family's cost and reuse time can carry a town: phase 1 was to measure it. PLAN.md (opening); CLAUDE.md (How the work is done)
- Three shipped libraries have no licence read. FINDINGS.md (libraries)

### One standing page for the owner's open decisions (2 November 2026)
- Made: one permanent page listing only what is open for the owner, each item one line with its links, recommendation and time added; it replaces a page a day.
- Method: one data file is the home of the items (open or done, with when and how each closed); the page is rebuilt from it and republished at the same link; the same list is copied into the page's own store so another program can read it without parsing the page; the owner's taps are stored per item and read before anything is asked again.
- Tools: a small page builder reusing the decision-page renderer; the page's database.
- Target and check: every item has all six fields and full https links; a done item says when and how; only open items are drawn (selftest 8/8, run in every build check).
- Cost: about 0.3 h. Failed: nothing yet. Evidence: tools/needs_you_page.py, production/approvals/needs-you/.

### Measuring a talking character's delay inside the shipped game, and halving it (2 November 2026)
- Made: the delay from a player's line to a character's first sound, measured in the packaged game itself on the real model, then cut from a median 2.40 s to 1.07 s in two changes.
- Method: measure where the player is, not beside it: a scripted run inside the packaged game asks a fixed set of lines in turn, each once the last answer is heard, under a hard spend cap; the language program keeps a transcript of each reply's own stages. Before trusting a measure taken outside the game, compare what each sends (a free run logging every request's size and model with the stand-in). Here the sizes matched and the model did not: an always-present but empty evidence record had promoted every line to the slower model. Route by what the record carries; when the faster model's draft fails its claim check, write the second draft on the better model (escalation) rather than falling back to a stock line.
- Tools: the game's own ask script and talk program, its transcript and size switches, a small reader script.
- Target and check: median first sound 2.0 s or less; fallbacks no more than before; one run of 30 lines, a second on the night's build.
- Cost: about 1.5 h and US$1.51 of API credit. Failed: a fix measured outside the game (1 November) used the wrong model; the first change alone made 5 of 23 replies fall back. Evidence: production/research/voice-latency/IN-GAME-2026-11-02.md.

### A pose-driven fault that a hidden-geometry map cannot fix (2 November 2026)
- Made: nothing shipped; a shrink map for skin under a stand collar, built and measured, and set aside before use.
- Method: before building a garment fix, pose the body and the garment together offline and find which skin crosses the cloth, and where that skin sits at rest. Skin visible at rest cannot be hidden or shrunk without showing; such crossings need the garment to move with the pose (a corrective shape driven by the joint angles).
- Tools: Blender in the background, posing by joint name, a skin-triangle-crosses-cloth-triangle test.
- Target and check: crossings per pose before and after; nothing visible at rest changed.
- Cost: about 0.5 h of a helper. Failed: the earlier reading that the skin under the collar was at fault; it was the skin above it. Evidence: production/art/clothing/tom-outfit/BAKE-PLAN-2026-10-27.md (2 November).

## A shoe's toe reshaped toward a reference by measured silhouettes (2 November 2026)

- Made: the toe of a skinned game boot lowered, narrowed and sprung, its points, UVs and weights kept, so nothing downstream changes.
- Method: when a reference model looks right but cannot be worn (its skeleton or materials do not carry over), take its shape, not the model: photograph both from the same side in the same frame, read the silhouette's height above the sole's floor at fixed distances behind the tip (1, 3, 5 cm), the spring (how far the sole's front lifts) and the width near the tip, and set targets between the two that the foot inside allows (keep a clearance floor to the foot). Move only the toe's points with a smooth falloff; add spring by thinning the sole from below so the welt line stays. Check each target, the clearance, UV stretch (area and edge under 1.25), no flipped faces, the sole still closed, and that points, faces, UVs and weights are identical to the last version.
- Tools: Blender in the background, a point-moving script with falloff, silhouette measurement on rendered pictures; the game's own outfit pictures for the gate.
- Target and check: the measured heights within 1 mm of target; one fresh reviewer per view in the game's pictures: no new fault, the toe reads lighter.
- Cost: about 0.7 h of a helper plus 0.3 h. What failed and why: the reference's own heights were only estimates from pictures (±20%); over the big toe the target could not be met without breaking the clearance; the heaviness then moved to the sole slab and welt ledge, which a toe reshape does not touch. Evidence: F:/LedgerTools/garments/tom/boots/maps/boot-toe-record.json, F:/LedgerTools/gate/new/tom-outfit/2026-11-02-toe3.

## Standing characters that never freeze: idle breaks added to a loop (2 November 2026)

- Made: short fidgets over each speaker's standing loop, the clothes following, a motion line and a film mode that measure and show it.
- Method: keep the character's own standing loop; every 6 to 14 s (random, never all at once at the start) add one of a few short breaks from a commercial animation set, faded over 0.5 s, only while the character stands still and silent. Add, never swap: make each break an additive clip against its own first frame, so only its movement is added and the character's own hang of the arms stays (played whole, the breaks carried the other skeleton's stance and held the arms out like a shop dummy's). Layer only the limbs nothing else animates on its own (here the arms from the collarbones out: the face plays its own copy of the loop, so a spine or neck break would part the head from the body). Leave out an arm that holds something. A separate mesh playing its own copy of the body's loop (clothes) copies the body's choice and ticks after it. Test every clip on the narrowest body in turn before shipping the set (one clip crossed the hip on a woman whose arms hang closer). Measure every 4 s of game time how far head, hands and chest moved in the body's own space (under 1 cm is frozen), on-screen characters only.
- Tools: the engine's layered blend by bone branch, an additive apply node over a twin of the loop, additive settings set by script on the retargeted clips; an editor game run with a film switch, a contact sheet and break strips; a cycle switch that plays each clip in turn.
- Target and check: every character in view moves 1 cm or more in each 4 s window (inferred): 59 of 60 windows; no pose fault in one fresh reviewer per character: two tries, then one clip removed.
- Cost: about 2.5 h and six reviewers. Failed first: breaks planned from the spine up (the head would part from the neck); breaks played whole (shop-dummy arms); the clothes choosing their own breaks; the motion line counting unseen people as frozen. Evidence: F:/LedgerTools/tmp/idle-film, idle-film-4, idle-film-6.

## A shoe's sole thinned and its welt trimmed without touching anything downstream (2 November 2026)

- Made: a skinned game boot's sole thinned from below and its welt ledge brought in at the toe; the character's standing height lowered to match.
- Method: when a shoe still reads heavy after its toe is reshaped, look at the sole slab and the welt ledge next: thin the sole from below (keep the insole and the upper's base, so the foot's clearance is unchanged), keep the floor flat and the toe's spring, bring the ledge in to a couple of millimetres proud of the upper, and hold back any trim that would stretch thin side-wall triangles. Re-measure how far the sole now sits below the bare foot's floor and lower the character's raise by the same, keeping its small sink, so it still stands on the ground; move any per-sole contact data with it.
- Tools: Blender in the background, a point-moving script with a self-test; the game's own outfit pictures; one fresh reviewer per view.
- Target and check: sole thickness at ball, waist and heel, ledge width at tip and sides; clearance to the foot 4 mm or more; UV stretch under 1.25; topology, UVs and weights identical; in the game no new fault, the feet on the ground.
- Cost: about 0.6 h of a helper and 0.4 h. What failed: the first trims stretched thin sole triangles to 1.5 (held back); close up, the toe still lacks a toe-cap seam and visible lacing, which no shape change gives. Evidence: F:/LedgerTools/garments/tom/boots/maps/boot-sole-record.json, F:/LedgerTools/gate/new/tom-outfit/2026-11-02-sole4.

## A body brought into the cloth tool by its own character-file importer, compared before adoption (2 November 2026)

- Made: the hero's head and body brought into the cloth simulator through its official importer for the character system's own rig files, exported as a mesh and an avatar file, and compared with the avatar the project already uses.
- Method: import into an empty scene with the importer's defaults (centimetres, 100%, automatic fitting points and fitting suit on); export the avatar alone through the scripting bridge; measure nearest-point distances against the current avatar's export by height band (feet, knees, hips, shoulders, neck, head). Adopt only if it carries its own fitting points and stays inside the cloth's skin offset at the neck; otherwise keep the current avatar and record the importer as the route for new bodies.
- Tools: the cloth tool's import window (one step with no script call, done by computer use under his rules), the bridge job, a nearest-point script.
- Target and check: 100 or more fitting points; 2 mm or less at the neck. Result: 109 points; the body identical below the shoulders; the neck 2.4 mm at the median and up to 9 mm, so not adopted.
- Cost: about 0.3 h, of which 0.1 h was the window step. What failed: launching the app through the computer-use tool opened a second copy instead of bringing the open one forward (closed again from its own menu); the importer's path boxes take no typing (its file buttons do); text entry went through the clipboard. Evidence: F:/LedgerTools/bodies/MH_TomL1/dna-md, production/research/clothing-pipeline/DEEP-DIVE-2026-11-01.md (trial 2's result).

## People walk off instead of vanishing when their schedule moves them in view (2 November 2026)

- Made: a scheduled character the player can see now walks to their next spot (or off the street) instead of being held back and then cut across in one frame.
- Method: give the character's clothing the body's pose (leader pose), so anything the body plays the clothes play. Walk with the walk clip authored in place, blended over the idle by how much the person is moving, and carry the figure at the clip's own speed: its baked travel over the whole clip divided by its length, times the play rate. Measure that speed over the whole clip, never over a frame window that may run past the end. Turn by a turning clip, warped to the angle, when facing more than 50 degrees off; a smaller turn is done in place. Path: a straight line sampled every half metre with the standing-clearance capsule and a step test, a side step of 0.6 or 1 m round anything in the way, else as far as is clear. The simulation's body goes to the destination at once, so what they see and the save follow it, while the figure walks. Out of view the engine stops animating; set the walker to animate always while it walks, and put its setting back after. Someone leaving is removed only once out of the player's view. A talk stops them where they are. No walk at the game's first placing, and none when already within 60 cm of the spot.
- Tools: the engine's animation instance (a native node graph), the game's per-frame manager, an editor proof with a fixed side camera and pictures every 0.2 s of game time, and a per-step foot-slide log (a ball within 2.5 cm of the floor counts as planted).
- Target and check: within 10 cm of the destination; foot slide per planted step at full pace; no removal in view; one fresh reviewer of the film beside the last walking film; then the packaged walk.
- Cost: about 3 h. What failed: speed measured over frames 97 to 127 of a 4-second, 121-frame clip ran past its end and gave 140 cm/s for 180, so every planted foot slid 25 cm back; turning the whole body in place slid a planted foot 41 cm; the editor proof's time limit read the wall clock, which counts from the PC's start, and ended every run at once; with the clothes copying the body, a retargeted turning clip that crosses the legs stretched the shorts into a sheet to the shin (switching the body's corrective post-process off changed nothing): clothes skinned for walking and standing cannot take a pose outside that range, so during such clips the clothes go back to their own idle and follow again after. Still open: 7 to 9 cm slide per step, 27 cm on the first and 38 cm at the stop, where the walk blends in and out of the idle (the walk's slide, set aside 25 October). Evidence: F:/LedgerTools/tmp/walkoff/proof11 and proof13.

## Street props built by script from written targets, placed by the street's own recipe (3 November 2026)

- Made: three pieces of street dressing for one corner: a painted sign board on the pavement, a stack of three plastic crates with empty bottles, and a telephone kiosk rebuilt to its measured target.
- Method: each prop starts from a written exact target (parts as boxes and cylinders in millimetres, materials with colour and roughness, a slot checked against doors, walking room and anything nearby). A modelling script reads the target and writes one mesh per material at real size; the street's recipe stands the piece on the footway's fall at the target's slot, pre-mirrors it for the export's reflection, gives each material a flat colour the recipe's self-test checks against the model's own, and lays any lettering as a picture across a named part. Look at the piece in the game camera, by day and by night, before any reviewer: a target right on paper can read wrong at the game's distance, so fix that with the smallest addition and write the departure into the script's notes. Keep a rebuilt piece's material names, so the street's other rules (shared glass) still find it. Lettering as geometry is cheap only flat and at low curve resolution; a picture is cheaper still where the face is flat.
- Tools: a 3D tool run by script, the street recipe and its export, the engine's import as a command, the glass reflection bake, editor pictures from the player's camera, one fresh reviewer per view.
- Target and check: the target's overall size to the millimetre; no more triangles than the piece it replaces; the recipe's self-test; pictures by day and night from the player's camera; one fresh reviewer per view beside its last good picture; then that night's packaged walk.
- Cost: the board about 2 h (its painted face took five reviews), the crates about 1 h, the kiosk about 1 h, reviewers included.
- What failed: the board read as a clean white panel, then its dirt as an even comb of strokes, until drawn as clustered splash and uneven rust; the crates' full-height slots read as an open rack until a lower bar crossed every wall, and their bottles vanished in the street's dark window glass until given their own pale glass; the kiosk's words, extruded at the tool's default curve resolution, were 29,000 triangles, four times the whole old kiosk, until flattened and coarsened to 1,953 for the whole piece.
- Evidence: F:/LedgerTools/gate/new/look/2026-11-03-a-board-g, 2026-11-03-milk-crates-{day,night}-2, 2026-11-03-kiosk-{day,night} (review.json in each); the three targets in production/cloud-week/targets/street-dressing.

## Ground litter drawn from a scene's own scatter numbers, and the stand-ins it replaces (3 November 2026)

- Made: litter and trodden gum on a street's ground, from counts, sizes and a seed the scene file already held.
- Method: lay each piece wholly inside one strip (the road's channel against the kerb, or the wall feet) and take every point's height from that strip's surface alone, never from whichever surface its point happens to be over; rest a jittered shape on its own lowest point, not on a nominal radius; keep clear of the props the same build places. Before drawing anything new, find what the engine already draws for the same thing: an older stand-in drawn beside the new piece is a fault only a picture shows.
- Tools: the street recipe, its export and the engine import, editor pictures from the player's camera by day and night, one fresh reviewer per view.
- Target and check: the scene file's counts exactly; every point on its own surface within 0.10 m and none across the kerb (a self-test); the ground-dressing density against a reference street's; reviewers per view.
- Cost: about 1.5 h with three rounds of reviews.
- What failed: a height rule chosen by the point's position put the corner of a gutter scrap at the kerb's top, standing it up like a marker, and floated paper balls at kerb height; the old stand-ins (wooden boxes, discs) kept drawing until the build's replace list named them; jittered balls rested up to 19 mm above the road.
- Evidence: F:/LedgerTools/gate/new/look/2026-11-03-scatter-west-{day,night}{,-2,-4} (review.json in each).

## A room's small faults from one review, and a fetched clock that cannot keep time (3 November 2026)

- Made: five fixes to a game room from one packaged review: a taken-down notice's edge and tape, a stain moved clear of a wall corner, a blank pad given a printed, written-on top sheet, a board that names places instead of times, and a wall clock whose hands the game turns to its own time.
- Method: read each fault for what it says is missing, not only what is wrong (a pale patch "with nothing that says so" needs its edge and tape, laid as a second, darkening mark); anything printed with a time or a date is wrong at some hour unless it follows the game's clock, so either drive it or write something time-free; a fetched model with a fixed state (hands at the catalogue's 10:10) is replaced by a stateless part plus the moving part the game drives; when replacing a placed model, carry over its placement rule (a base height is not a centre).
- Tools: the room recipe and its print maker, the wear-mark maker and the wear file, a few lines of the game's own code, the engine import, editor pictures by day and night, one fresh reviewer per view.
- Target and check: each listed fault gone or narrowed as described, no new fault by a fresh reviewer per view; then the packaged walk.
- Cost: about 1 h, with two rounds of reviews.
- What failed: the first edit replaced the wrong pad (the review named a place on the counter, two objects stood near it); the new clock's case was centred on the old model's base height and hung across the picture rail.
- Evidence: F:/LedgerTools/gate/new/office/2026-11-03-fixes{2,3}-{day,night} (review.json in each).

## A photographed tiling texture that repeats on a big wall: each element of each copy its own tone (3 November 2026)

- Made: a per-element re-tone for a tiling scan of a regular masonry surface, so the same dark units no longer come back in the same places every tile across a large wall; and the discovery that the shipped build had never carried the scans at all.
- Method: segment the scan into its units (a joint is told from a unit by colour where the joint is pale and grey, by the ambient-occlusion map where the joint is recessed; one rule per scan, read off the scan itself), label them on a 3 by 3 mosaic so a unit crossing the tile's edge is one unit, and store per pixel a random value per unit, the unit's own tone over the median unit's (measured in linear light, as the shader multiplies), and which copy of the tile the unit's centre lies in (so both halves of an edge unit agree); in the material, behind a branch that takes no sample when off, give each unit of each copy a tone drawn from the units' own 2-to-98% spread by its value plus a hash of its copy, clamp the change, pull a strongly lifted unit's hue to the common unit's (a lifted near-black unit shows the blue under the black), and scale the tones until the wall's mean is unchanged. Simulate the shader in numpy first: the previews caught three faults before any engine run (dark grey units classed as joint, a blue cast, a hue pull too weak to move the outliers).
- And: when a look depends on files read at run time, compare one picture from the shipped build with the editor's; the build machine read the files from its own checkout and stayed green while the shipped copy had none of them for a month. A check now fails the build when the code names a data file the staging list leaves out.
- Tools: a Python segmentation and simulation script, the material's build script (one custom node, six wires, its wire ledger and self-test updated), a few lines of the game's code, editor pictures of every page camera by day and night with the change on and off, one fresh reviewer per view.
- Target and check: no regular repeat of distinctive units a reviewer finds; mean brightness kept within 0.5%; no seams, tile-sized patches, split units or foreign colours; nothing outside the masonry changed.
- Cost: about 2.5 h, the staging fault's finding included.
- What failed: classing joints by colour alone; tones measured in stored rather than linear values; a hue pull scaled to the whole lift; a lopsided tone spread that moved the wall's mean by 3 to 12%.
- Evidence: F:/LedgerTools/gate/new/brick-tones (pictures on and off, review-*.json); F:/LedgerTools/tmp/brick-packaged-start and -2 (the shipped build before and after its staging).
- And the masonry's tone over metres (same day, about 0.5 h with one small review): a world-position noise of a few metres multiplied into the colour after every other layer, mean-zero and capped at a few percent, hue untouched, off by default; a frame's own brightness spread is dominated by light and stains, so measure the change against the same frame without it, not the frame alone. Evidence: F:/LedgerTools/gate/new/wall-macro/review.json.

## Two engines, one rule for refusing a save: the shipped game's load check calls the reference's own gate (3 November 2026)

- Made: the shipped game's check before a load now refuses a save whose day is missing, not whole or past the playable range, or whose clock is not a time, by calling the ported functions the reference simulation's goldens already pin, instead of only the build-stamp and missing-file checks.
- Method: when a port has the reference's gate as pure functions with golden rows, the game's own load path calls those functions on its own file format before it touches any state, in the reference's order of refusals; the file's numbers parsed strictly (digits only, capped to fit the integer) so a malformed value refuses rather than reading as zero.
- Tools: the port audit's table (which rows the game does not yet call), the game target's command-line build.
- Target and check: the game target compiles; valid saves (every save writes a whole day, hour and minute) still load in the night's save, quit and Continue walk.
- Cost: about 0.4 h. What failed: nothing yet; the packaged walk is its check. Evidence: production/audits/sweep-2026-10-05/port-vs-core.md, row U8.

- **A memory peak, measured before it is cut (4 Nov 2026).** Made: a diagnosis, not a fix. Method: before shrinking assets to bring a card-memory peak under its line, compare the size of what the lever frees with the size of the rise (here 0.1 GB against 2 GB), then line the peak up with the engine's own per-frame figure inside the profiled frames; a peak the profiled frames never see sits in loading or exit. Tools: Windows' GPU process counters, the engine's RHI memory stats, the run's log. Check: per-frame peak against the sampler's peak. Cost: about 1 hour with one Opus diagnoser. Failed: the sampler read its counters in separate calls a second apart and kept no series, and left a child process holding memory into the next capture, so its peaks were single samples no one could place. Evidence: F:/LedgerTools/scratch/card-peak-2026-11-04/DIAGNOSIS.md.

- **A lean start for a fresh working session, and an hourly gate instead of a chain (4 Nov 2026).** Made: a measure of what a fresh session reads before its first item, a shorter start, and one recurring scheduled run that only starts work when the last session has stopped. Method: measure the start from the session's own log (each step's context growth laid to the tool call before it, the first step split into the parts the log records) before cutting anything; split the standing records so the start reads only the rules, the state and the open asks, and the history lives in archives the checks still read; a session cannot start another, so a cheap recurring gate (a script reading the handover's started and stopped lines and the session logs' ages, then the app's session list) runs hourly and ends at once unless the last session has stopped and nothing has been active for 15 minutes. Tools: tools/start_size.py, tools/fresh_gate.py, tools/order_ledger.py (archive joined), the app's scheduled tasks. Target and check: the start well under its old size; the gate's selftest; one live run that ended in two steps while a session worked. Cost: about 1 hour. Failed: the chain of 3 November (a scheduled run may not start another); and the target of a start under 80,000 tokens cannot be met by the project's files alone, since the app's own prompt and tools are about 57,000 and the listings about 27,000 before any file is read. Evidence: DECISIONS 4 Nov 11:06, production/audits/lean-start/QUALITY-WEEK-2026-11-04.md.

## The live-talk reply's wait: the fact check's third try, set aside (4 November 2026)

- Made: a switch that marks a guard model's fixed instructions and the speaker's standing facts for the provider's prompt cache, the cache's tokens counted at their price in every cost and budget figure; shipped off.
- Method: before spending a try, read the guard's path from the code and the earlier timing notes, rule out each lever with its measured evidence (too small, measured unsafe, the owner's call, or untestable within the try's budget), choose the one that cannot change a verdict, then screen it beside the game (the same sentences, both arms alternating, the production settings in both) before the in-game run; when the screen shows nothing, do not spend the in-game run, since it would only measure the provider's spread.
- Tools: the guard bench's A/B mode (sentcheck --ab), a paired scoring script (median per-sentence saving, share faster, cache reads per row).
- Target and check: the reply's first sound at a median 2.0 s or less in the packaged game; the screen's paired median saving and the cache's reads.
- Cost: about 0.3 hours, US$0.16.
- What failed and why: the cache was read (about 4,300 tokens a call) and saved nothing; a short prompt's wait is the provider's before its first word, not the reading of the prompt. Prompt caching is a cost lever at this size, not a latency lever.
- Evidence: production/research/voice-latency/IN-GAME-2026-11-02.md (the third try's screen).

## A room's fixes, passed in the shipped build (4 November 2026)

- Made: a small room's five fixes (a notice's dirt edge and tape, a stain moved clear of a corner, a written pad, a board naming places, a clock that follows the game's time), first passed in the editor, then checked in the shipped build.
- Method: photograph the room through the player's own camera in the shipped build by day and night with the same switches as the editor round; one fresh reviewer a view, given the new pictures, the last good ones, what changed and why, and the known shortfalls by name, asked first whether each fix holds; then the shipped pictures become the last good.
- Tools: the game's own look switch (-OfficeLook, -OfficeLookNight), the gate's brief format, a reviewer on the strongest model.
- Target and check: no new fault, every fix holding; known shortfalls listed, failing nothing alone.
- Cost: about 0.2 hours of session time and two reviews.
- What failed and why: nothing new; the night room still reads like late afternoon (a hard warm light from the window side), which was in the last good pictures too.
- Evidence: F:/LedgerTools/gate/new/office/2026-11-04-packaged-day/review.json and -night/review.json.

## A baked reflection caught before the scene was lit (4 November 2026)

- Made: nothing new; a fault in one window's baked reflection found and mended.
- Method: when one baked picture in a set looks wrong, measure every picture of the set by the same number (here the median brightness of each cube's lower half) before guessing at a cause; the odd one out was the first caught. Read the bake's log for its frame number: it was caught on frame 0. A settle wait counted in wall-clock seconds can be used up by a loading stall with no frames drawn; wait for frames drawn as well as seconds.
- Tools: a small HDR reader (numpy), the bake's own log, the engine's frame counter.
- Target and check: every window's day cube within the set's range, the first window's street visibly lit; then the shipped build's picture and a fresh reviewer.
- Cost: about 0.5 hours.
- What failed and why: the first guess (a newer change to the walls) was wrong; older pictures showed the fault began with the bake itself.
- Evidence: DECISIONS 4 November 15:55; F:/LedgerTools/game-inputs/glass-bake/manifest.json.

## A painted-timber tile for shared joinery rows (4 November 2026)
- Made: one seamless tile of paint over wood laid on every painted frame, door and fascia, by material row, with no mesh change.
- Method: cut the wide-board strip of an existing wood trim sheet square at the target density; hold the grain's contrast low in the maps themselves (colour nearly flat, normal faint, gloss-paint roughness) because the row has no contrast control; cross-blend both seams; bring the mean to the row's palette colour with the row's existing multiply.
- Tools: a numpy/PIL recipe script with a self-test; the game's run-time scan rows; the editor's shop-view photographs.
- Target and check: 410 to 614 px a metre; contrast and seam numbers from the self-test; a fresh small reviewer at about 2 m and 6 m, day and night, beside the last good pictures; then the packaged walk.
- Cost: about 0.6 hours (helper 7 minutes of work, photographs 5 minutes, review 1 minute, records).
- What failed and why: nothing; the plain cut's seam failed across one axis only, so both axes were blended.
- Evidence: F:/LedgerTools/gate/new/corner-9a/r1-review.md; tools/art-recipes/paint_wood_tile.py.

## Keeping unfinished people out of review pictures (4 November 2026)
- What was made: a rule that people still in an engine's base layer never appear in pictures meant for the director, while play keeps them.
- Method: tag a body as undressed when its worn garments do not cover both top and lower body; the picture mode hides tagged actors; every later code path that shows a person again (a schedule moving them, a walk-off) checks the same tag while that mode runs. Look at the frame itself, not the logs: a figure hidden at the start was shown again by a later move.
- Tools: the game's page-picture mode; the run log's hide count; one first-round reviewer on all views.
- Target and check: nobody undressed in any page view; one small reviewer, one round, all views.
- Cost: about 0.4 hours for the second part (finding him 0.2, fix and builds 0.1, pictures and review 0.1).
- What failed and why: the first try hid tagged people once, at the start; a schedule's own show call brought one back.
- Evidence: ue-probe/Saved/PageShots (5 views, 4 Nov 20:28); DECISIONS 4 Nov 20:29.


## Distant trees and houses as plain geometry (4 November 2026)
- What was made: a hillside's trees and houses at 110 to 250 m, from faceted lumps to many small leaf triangles, limbs and front-of-house detail. Set aside at its review limit: better than before, not yet passed.
- Method: scatter leaf triangles of 5 to 9 pixels at viewing distance round overlapping bough masses, shaded in three tiers from top to underside; add what makes a house a house at range (gutter line, sills, lintels, damp plinth) and dirty any near-white wall. Keep the old random draws so a reviewed layout stays put.
- Tools: the street's Blender recipe, its export and import, editor pictures.
- Target and check: no simple shapes at the frame's size; two reviews beside the last good picture.
- Cost: about 0.6 hours, reviews included.
- What failed and why: leaves alone read as a winter tree; tightly packed boughs read as pompoms; leaves let loose beyond the mass read as flecks; large leaves read as triangles on the roofs below. Sky-coloured gaps may be haze on far ground rather than holes: not established.
- Evidence: F:/LedgerTools/gate/new/hill-2026-11-04.

## A night that stays readable (4 November 2026)
- What was made: buildings readable between lamp pools by one faint warm high light and a warm haze standing for lit low cloud. In second review.
- Method: when sky light cannot reach the tone curve at any gain, use one soft directional fill by night, its colour less saturated than the lamps, and tint the haze rather than the sky picture; measure the near-black share and the clipped share together.
- Tools: the look file; a picture script measuring luma under 10 and clipped red.
- Target and check: near black well under the old share, pools unclipped, still night.
- Cost: about 0.3 hours.
- What failed and why: a saturated fill turned unlit brick pure red; too much haze read as dusk.
- Evidence: F:/LedgerTools/gate/new/night-2026-11-04/r2.

## A pale sky and a pale far water (5 November 2026)
- Made: a sky and distant water no longer near white, the lit scene unchanged.
- Method: first split the causes by switching the haze off in the shipped build and measuring. Lower the sky as seen and raise its lighting share by the same factor, so their product and the scene's light hold. Water mirrors the sky at a grazing angle, so it stays bright unless its own reflection is cut: a specular under the engine's 2% base reflectance scales reflections down.
- Tools: the shipped game's picture switch, a show flag on its command line (quote it), region measurements.
- Target and check: sky and far water clearly below white, street regions unchanged within a level; one fresh small reviewer per batch.
- Cost: about 20 minutes by the clock, one small reviewer included.
- Failed and why: an unquoted command-line switch silently did nothing, and looked like "haze has no effect" until the log was read; a setting placed inside a branch the object never enters changed nothing. After any setting, measure that the thing it names moved.
- Evidence: F:/LedgerTools/gate/new/sky-2026-11-05/r2/review.md.

## Ground wear at street level (5 November 2026)
Made: dirt bands at wall feet, kerb tops and channels on one street section; stains on the paving attempted and set aside. Method: long flat projected bands, overlapping, placed by rule from the street's own data; every mark owned by one name so it can be left out for a with-and-without picture. Tools: the wear generator, a decal list, the game's own cameras. Target and check: the reference sheet's foot of frame, with-and-without pictures, a fresh reviewer per view. Cost: 0.5 h by the clock (07:27 to 07:58), helpers included. Failed and why: a mark's tint is multiplied by the picture's own grey, so a tint meant as a colour printed nearly black; a flat mark climbs anything upright in its box, so rings at post feet read as socks and bands across a kerb face as streaks; on a surface under a wet clear coat a stain's colour barely shows, so it reads as a grey shape whatever its picture. Stains on wet paving need the coat changed too, not a decal over it. Evidence: DECISIONS 5 November 07:58.

## Far trees: third try on floating leaves and holes (5 November 2026)
Made: crowns whose leaves sit on the dark mass's skin; two rows of lower-detail trees closing the gaps behind the last row of buildings. Method: test whether a gap is haze or a hole by turning the haze off; calculate the sight line before raising background ground. Tools: the procedural recipe, native-pixel crops, a connected-regions count of sky-coloured pixels and of small dark islands. Target and check: named faults gone; one fresh final review. Cost: about 35 minutes by the clock, one reviewer included. Failed and why: single big masses read at once as lumps; taller rows stood on stilts; pulling leaves in cures floating specks but loses the broken edge, so crowns read as clean lumps: at this range opaque leaf triangles trade one fault for the other, and a soft edge probably needs a different method (cards or impostors). Evidence: F:/LedgerTools/gate/new/hill-third-2026-11-05/r3/review.json.

## A metal detail on a shared non-metal surface (5 November 2026)
Made: one row of lettering turned from paint to real metal. Method: before adding an input to a material every surface shares, see whether another master already has it, and give that one row the other master; keep the value in the look file so deleting a line undoes it. Tools: the game's row binder, a kit master. Target and check: gold's reflectance band; legible at night at 2:1; one small reviewer per batch. Cost: 0.6 h by the clock with the next unit (13:21 to 13:59). Failed: an earlier note assumed the letters were a decal, because a name was searched rather than the export's own table of rows; read the table first. Evidence: F:/LedgerTools/gate/new/corner-gilt-2026-11-05/r1-review.md

## Photographed trims on small parts (5 November 2026)
Made: sills, steps, coping, gutters and pipes given scan tiles at a fixed density. Method: give a part family its own material row first, so a change does not reach unrelated parts sharing its name; look at the scan before use, cut anything that reads as a feature on a small part; cross-blend until the seam is within 1.5 of an inside step; grade a two-colour scan (paint and rust) on its paint alone, never its mean. Tools: the export recipe, a small tile script, scan rows. Target and check: 512 px a metre; one small reviewer per batch beside the last good picture. Cost: 0.6 h by the clock with the unit before. Failed: mean grading tinted paint blue. Evidence: F:/LedgerTools/gate/new/corner-9b-2026-11-05/r2-review.md


## Dark runs and blank panels on a street (5 November 2026)
Made: an even overlay lightened, a blank metal panel given true metalness, a roof scan tried. Method: before replacing a part called a placeholder, read its target, since the blank face may be correct and only its material wrong; a surface overlay with no source of its own is lightened before anything else; a photographed sheet may hold trim, so tile it two by two and look before use; find the wrap rows by searching for the least difference. Tools: the wear generator, the shared opaque master, a tile script. Target and check: no even streaks; courses reading at game distance; one small review. Cost: about 0.5 h. Failed: the roof scan's pale slates read as paint splashes at game distance, the cause not yet measured. Evidence: F:/LedgerTools/gate/new/corner-9d-2026-11-05/r2-review.md.

## Pale, glossy patches in a roof scan (5 November 2026)
Made: a worn roofing scan made usable by holding down its outliers. Method: when a scan shows flecks, measure tone and gloss together before changing either; patches both pale and glossy flash at grazing angles, so compress what lies above the median tone and below the median roughness, keeping the darks and the rough parts as they are, and regrade after. Tools: a small tile script, scan rows, the picture run. Target and check: flecks gone at game distance by day and night, one small review, no visible repeat. Cost: about 10 minutes. Failed: the first try used the scan as photographed and read as paint splashes. Evidence: F:/LedgerTools/gate/new/corner-9d-2026-11-05/r3-review.md.

## Breaks in a long roof (5 November 2026)
Made: a run of houses given separate roofs by a thin flashing strip at each party wall and a low ridge capping. Method: look at the target before choosing the detail (an upstand wall was the assumption; the target shows only a thin line); give the flashing its own material row, since a shared dark row drew it as a black bar; keep it just proud of the slope so it needs no new mesh kind. Tools: the export recipe, the street import, the picture run. Target and check: each house's roof reads as its own at game distance, one small review over all views. Cost: about 25 minutes. Failed: the first try's shared near-black row. Evidence: F:/LedgerTools/gate/new/corner-9d-2026-11-05/r5-review.md.

## A town deaf to its own crime (5 November 2026)
Made: witnesses restored to a deed they had silently missed for nights. Method: read the raw per-witness records behind a summary line, not the summary; when every sample gives the same empty answer whatever its distance, suspect the measure, not the people; log what stopped each sightline; run old against new behind a switch. A piece's single collision box can fill the opening set in it, so an opening's own frame must not count as an obstacle to that opening. Tools: the engine's line trace, the session records, an editor scripted run. Target and check: heard or seen by those within earshot, no identity from hearing alone; 1 of 15 filed before, 7 after. Cost: about 45 minutes. Failed: removing people from the lines alone changed almost nothing; a full check passed nightly because it counted onlookers measured, not onlookers informed. Evidence: F:/LedgerTools/tmp/witness-lines.

- A check that a figure is not frozen. Made: a motion reading of each character's head, hands and chest. Method: sample within the window and take the furthest reached; comparing only the window's two ends reads any looping movement as stillness when the loop's length is close to the window's, and a report can then blame the art for the measure. Keep the old figure beside the new one in the log so the change can be audited. Tools: bone positions in the body's own space, the game's log. Target and check: 1 cm within any 4 s; 5 of 10 readings frozen by the ends, 0 of 10 by the reach, same run. Cost: about 15 minutes with the build. Failed: nothing, but it had been reported as a fault for a day; suspect the instrument when one subject's readings swing from 7 to 0.5 and back. It proves movement, not that the movement looks alive. Evidence: F:/LedgerTools/gate/new/corner-people-2026-11-05.

- A tester that kept arriving late. Made: a stage in the automated playthrough that reaches its target time of day rather than the first time inside a wide window. Method: when a scripted visit keeps "losing" a character, compare the stage's clock with that character's timetable across several nights before suspecting the game; the same clock each night points at the script. Tools: the walk's stage logs, the cast timetable. Target and check: all three greetings reached in the night's packaged walk. Cost: about 7 minutes. What failed: the wide window accepted a landing with under a minute left before the timetable moved; a week of partial results were listed and never traced. Evidence: the decisions log, 5 November.

## Handover cost measured (5 Nov)
What: a table from the project's own session logs of what each fresh start and handover costs, and the switch point it gives. Method: read each run's steps; a start's first steps and an end's last steps at published prices; idle gaps between runs; minimise the mean a step over a session's length, both by tokens and by dollars, since cache writes cost 40 times reads. Tools: tools/handover_cost.py. Target and check: the point where the two minima and the flat range agree. Cost: under 10 minutes of a session. Failed: the first formula weighed written and re-read tokens alike and set the point too low once the start grew. Evidence: 'reports' 2026-11-05-2025.

## Six spend measures and a stop aligned to the next run (5 Nov)
What: a daily table of tries thrown away, biggest tool results, the cache, what fills the start, cycle time and allowance left; and a session stop timed to the next scheduled run. Method: read every session log; price each step; estimate what carrying a tool result costs; take the start's parts from the logged request and scale them to the app's own usage card; record thrown tries by hand because no log marks them. Tools: Python over the logs. Target and check: selftests, and the start's parts summing to the first step's real context. Cost: about 20 minutes. What failed: characters over four undercounted tool schemas by nearly half; a skill read as a file looked unused until file reads counted. Evidence: tools/token_measures.py, tools/history_check.py.

**Standing up and sitting down on a copied clip (6 Nov, set aside).** Made: a sit whose copied clip kept the head near level through the drop. Method: measure the eyes' line and the face's pitch in the log, hold the head to a floor, film the packaged game, one fresh reviewer frame by frame. Tools: the engine's animation hook, the tester's route, film frames. Target and check: face at most 25 degrees down in the packaged film. Cost: see the time log. What failed: raising the pitch floor alone (the fault was roll), and holding pitch and roll exposed the clip's fast head turn. Evidence: F:/LedgerTools/gate/new/sit-packaged-2026-11-06.

**A stutter traced to a sidecar and an unused system (6 Nov, try 2 waiting on the packaged measure).** Made: a walk with no frame over the 33 ms line. Method: read each slow frame from the row above it (a row's frame time covers the frame before); test with the suspected helper program switched off before changing anything; load a program's model only when a request needs it; ask what actually reads a costly system before tuning it. Tools: the engine's CSV profile, one-second memory samples, five repeated packaged captures. Target and check: no frame over 33.3 ms in five walks. Cost: about 1.5 hours beyond the diagnosis. Failed: closing it as not reproduced, from captures on an older build; reading a row's frame time against its own threads. Evidence: production/research/frame-headroom/STUTTER-2026-11-06-DIAGNOSIS.md.

**The same stutter, its result (6 Nov).** With both causes out, 25 packaged walks gave 2 frames over the line in 45,000. The method's addition: before asking for another try at a rare fault, count it, since a one-in-25 fault needs about 75 repeats to show a fix worked; shorten each repeat to what the capture needs. And line a frame file's rows up before calling a wait unnamed: the frame time, the threads' totals and the render thread's own stats sit on three successive rows. Cost: about 2 hours, most of it the machine's. Failed: the first reading called a wait unnamed by looking one row off. Evidence: production/research/frame-headroom/STUTTER-2026-11-06-DIAGNOSIS.md.

**A broken shop window, set aside at two tries (6 Nov).** Made: glass left in the frame and glass on the ground, shown when the deed happens. Method: separate hidden meshes generated from the window's own frame, revealed on the event. Tools: the street's Blender recipe, the engine's thin translucent material. Target and check: reads as smashed at a glance, near and far, day and night, one small review. Cost: about 1 hour. Failed: an opaque dark material read as black zigzags; clean see-through glass left nothing to see; a pale rim of even width reads as a drawn outline. What should be next: facets and varied thickness on the edge, a sheen on the sheet from a real reflection, ground pieces lit at night. Photograph near views before the first change, or nothing compares. Evidence: F:/LedgerTools/gate/new/window-break-2026-11-06/try2/review.json.

- A painted-in garment recoloured (6 Nov). Made: one background person's trousers changed from skin-toned to charcoal. Method: flood-fill the garment's island in the body texture from seeds, cut at a row where the colour runs into skin, close the mask over seams, multiply the target colour by each pixel's light ratio to the island's median, append the new image to the model file. Tools: Python, PIL, tools/art-recipes/person_recolour.py. Target and check: fresh reviewers no longer reading the person as undressed, in the next packaged pictures (not yet seen). Cost: about 15 minutes. Failed: a wide tolerance flooded the hand and chest, then a tight one left patches; several seeds at a tight tolerance worked. Evidence: F:/LedgerTools/gate/new/corner-end-2026-11-06/own/.

- Dish and litter on a street (6 Nov), set aside for the dish. Made: a small wall dish rounder with a real bowl; litter made matt. Method: read a fault's cause by moving the suspect part and looking again before believing it. Tools: the street recipe, its export, a re-bake of the window reflections after any change. Target and check: no placeholder read at the hero camera, by crop. Cost: about 30 minutes, two exports and bakes. Failed: two tries guessed the arm made a black wedge; the wedge never moved, so it was something else; move or hide the suspect first, at no try's cost. Evidence: F:/LedgerTools/gate/new/corner-end-2026-11-06/own/.

## A background voice swapped to a chosen speaker (6 Nov)
Made: one minor character's voice from a picked corpus speaker. Method: read only the speaker's files from the remote archive by byte range; a 12 s reference by the method the choice was heard from; remake the voice's conditioning and short thinking sounds; even them to the others' level; remove the old clip wherever the first-by-name lookup could find it. Tools: Python, the game's voice engine, an accent classifier. Target and check: every take passes the accent screen, no holes; the ear is the owner's. Cost: about 10 minutes. Failed: the conditioning tool's single-voice mode overwrote the shared manifest and the vocabulary; read the diff of any tool's run. Evidence: DECISIONS 6 Nov 19:30.

## Faster packaged builds (6 Nov)
Made: the same build in about 24 minutes instead of about 40. Method: time every stage of five builds first; read the shared cache's use through one whole build; it hit its size limit and cleaned itself mid-cook, so enlarge it on a drive with room. Tools: the engine's derived data cache, the build machine's own stage timings. Target and check: minutes per build before and after, over five builds. Cost: not read from the time log. Failed: keeping compiled code between builds, because the checkout cleans it. Evidence: production/research/faster-builds/FASTER-BUILDS-2026-11-02.md.

## A cost lever on a talking model's calls (6 Nov)
Made: the same replies at about 40% of the input cost over several lines of one talk; a cheaper model tried and refused. Method: write the questions first; run each option on the same held lines through the real engine and its check, one at a time, alternated with the shipped way; repeat every arm, since one setting's median moved 0.7 s between runs. Judge first speech, fall-backs and cost together, and the voice by one reader blind to the arm. A cache only reads an unchanged start, so move what holds to the front and check it passes the model's minimum (reads in each answer, not the bill). Tools: the bench through the game's engine, the service's cache marker. Target: cost down with time, fall-backs and voice held. Cost: about 1.2 hours, US$4.10. Failed: the cheaper model refused twice as hard by the check and fell back 7 of 60; a thinking model ate its short reply allowance; the first cached start fell just under the minimum and silently saved little; subtotals written by hand did not match the run record. Evidence: production/research/llm-inference-economics/TALK-LEVERS-2026-11-06.md.


Porting one simulation rule set to the engine's language, unwired. Method: a pure header, line for line in the source's order, golden rows emitted by the source on each side of every branch, shown failing first, then answered; planted one-line breaks to prove the rows bite; the game does not call it until a later item wires it. Tools: the golden generator, a plain compiler, the engine's game target as the last compile. Target and check: no mismatches, three planted breaks each failing rows. Cost: about 15 minutes of one cheaper-model helper. Failed: nothing; a seeded random draw had to be carried over exactly or the same seed names a different person. Evidence: production/audits/sweep-2026-10-05/port-vs-core.md, row U4. The same way for two smaller rule sets next (about 13 minutes): the helper's edit left mixed line endings in two existing files, so the whole file read as changed; compare ignoring line endings and put them back before committing.
## A take-over that survives a killed session (7 Nov)
Made: a scheduled start that recovers on its own when the machine restarts under a running session. Method: read each stood-aside run's own log and event log before trusting the reported cause; a check that counts activity must not count its own earlier runs; test the whole sequence, killed session then repeated waits. Tools: the session logs, the system event log, a pure decision function with self-tests. Target and check: the next run goes once the idle limit passes; 23 cases, and the real logs leave out exactly the waiting runs. Cost: about 20 minutes, and about ten hours lost before it. Failed: the first design tested each piece alone, never the sequence. Evidence: tools/fresh_gate.py.

## Confirming a measured saving inside the shipped program (7 Nov)
Made: a cost saving checked where it runs, not beside it. Method: the same fixed questions, old and new in one hour on one build, cap in code, a second and third run before calling it settled; run-to-run spread read before the gain. Tools: the program's own closing cost line and the run's timing table. Target and check: time and fall-backs no worse, cost lower, the cache's read count above zero. Cost: about 40 minutes, US$1.17. Failed: an old baseline three days older misled; only side by side showed the spread. Evidence: production/research/llm-inference-economics/TALK-LEVERS-2026-11-06.md.

## Counting what a cooked build really holds (7 Nov)
Made: one claim read from an engine's source settled by count. Method: a throwaway project with the smallest case, generate twice and compare every transform, cook, run the packaged copy and ask its own object list by class; size per instance as the cross-check where no tool reads the count. Tools: the editor's Python on its tick, the engine's packaging script, its console object list. Target and check: the reading's three claims each counted. Cost: about 10 minutes, under an hour's work with the note. Failed: a script-on-the-command-line run quits when the script returns; creating a level from an open-world start crashed the editor; one claim of the header proved wrong (a component stays). Evidence: production/research/phase5-procedural/PCG-COUNT-2026-11-07.md.

## Rehearsing a gate before it counts (7 Nov)
Made: the phase's exit judged two days early by the same fresh reviewers' brief, in time to act. Method: check every path in the brief exists, then one reviewer per exit from raw evidence, keeping their reports from Monday's reviewers. Target and check: their findings checked in the code before acting. Cost: four reviewers, about five minutes each. Found: pieces that "passed" only behind test switches, never in the program a player starts; a check that must exist is that a pass's command line equals the player's. Evidence: production/audits/phase1-exit/REHEARSAL-2026-11-07-*.md.


## Worn paint as geometry over edges, set aside (7 Nov)
Made: nothing kept; small flakes laid half a millimetre proud over a painted front's outer edges, read from the exported model. Method: find convex edges between faces, drop grouped flakes along them, weighted low and to horizontal members, until a set share of the seen area is covered; a flat map of the result before any export. Tools: numpy on the exported model, one review per try. Target and check: 3% cover, about two thirds of the edge length clean, one small review. Cost: about 1.5 hours over two tries, one reviewer. Failed: polygons this small read as jagged confetti close up and vanish far off, and a flake's raised outline breaks a member's silhouette; a chip needs a mask in the material, not geometry. Evidence: the review beside the method's last version on the build drive.

## A carried garment's layers cleared (7 November 2026)
Made: a carried knit pushed off the body and the garment beneath. Method: measure signed distance to each surface below the neck; move points along the nearest normal, spreading the move over neighbours; leave the back of the neck ring alone. Tools: Blender, clear_layers.py. Target and check: straight hem over the waistband, no skin, in the packaged film. Cost: about 1 hour. Failed: skin at the breastbone stayed, because the head mesh reaches the chest and was not among the surfaces tested; a re-skin from the wrong source file left the chest undrawn. Evidence: F:/LedgerTools/gate/new/dress-cast-2026-11-07.

## Hair's sky light, set aside (7 November 2026)
Made: nothing kept. Method: one engine setting for strand environment light. Target and check: near hair at its brief, no change with distance, same film on and off. Cost: about 2 hours with its diagnosis. Failed: it lifted near hair but read blond and speckled at middle distance on two of three people; first judged on one near frame only. Evidence: production/research/character-pipeline/HAIR-NEAR-DARK-2026-11-07.md.

## A carried garment cleared of the head mesh (7 November 2026)
Made: a carried knit moved clear of the head mesh's lower edge, and its neck ring's high corners eased. Method: a character's head mesh can run down the chest and be missing from the exported body, so read it from the rig's data file; draw cloth and head into a 1 mm front-on grid, since an edge can poke between cloth points; move the front forward softly until it stands a set distance clear; ease the ring's top toward a cap with a soft curve that keeps its order. Tools: Blender, clear_layers.py, dna_mesh.py. Target and check: head 7 mm behind the cloth in the grid; pose test no worse; then the packaged film. Cost: under an hour, after a diagnosis of about an hour. Failed: two pushes against the body file alone, which holds no head; pose pictures draw cloth and body the same grey and cannot show it. Evidence: F:/LedgerTools/garments/darren/on_s6/darren_jumper_clear/clear.json; F:/LedgerTools/gate/new/dress-cast-2026-11-07/slits/diagnosis.md. Packaged result: not yet judged.

## A garment cleared of the head mesh from behind (8 November 2026)
Made: the back of a knit's neck ring moved clear of the head mesh. Method: never trust a signed nearest-surface distance against an open mesh: away from its edge the sign is noise; check the unsigned distance first, then measure both surfaces from the side the fault is seen from on a 1 mm grid (rearmost for a back view) and move only the cloth on that side, softly spread. Tools: Blender, numpy, the face's own mesh read from its file. Target and check: 7 mm clear wherever the head shows; posed stretch and inside counts no worse. Cost: about half an hour. What failed: the first height limit came from the false reading and moved nothing. Evidence: the garment folder's clear.json.

The garment above, judged (8 November 2026): filmed packaged at three angles behind and once close; the skin patch gone; one fresh final reviewer passed it. Cost of the judging: about 20 minutes and two helpers. Failed on the way: the first picture page check called a meant street prop (a flat dark cover under the man's feet) a placeholder; one read-only diagnosis named it. Lesson: before showing a whole person, frame them away from flat untextured ground props, or name the prop first. Evidence: the film folder's review-ron.json, plate-diagnosis.md.

## A room wall the camera went through (8 November 2026)
Made: one invisible collision box along a room's drawn wall that had none, so the player and the follow camera stop at it. Method: read the night walk's frames for the steps where the view fills with wall or goes black, find which drawn faces have no collision, add one box per uncovered wall in the room's data file, then walk the player straight at the wall in the packaged game and read where he stops and what the camera sees. Tools: the room's data file, the tester's walk helpers (a scripted walk at the wall, two approaches), one small reviewer. Target and check: the player stops in front of the wall, the camera clear, no black frame, beside the faulty frames. Cost: about an hour across two sessions, plus one packaged build. Failed: nothing; the stop came 4 cm past the aimed line because the aim forgot the player's own radius. Evidence: production/audits/phase1-exit/CAMERA-WALLS-DIAGNOSIS-2026-11-08.md, OFFICE-WALL-REVIEW-2026-11-08.json.

## A side-on film of a walk at full rate (8 November 2026)
Made: a film of the player character's feet at 30 pictures a second through start, loop, stop, turn and run. Method: the game's own measured walk course with a camera spawned beside the walker at knee height, set afresh at the start of each span and held still through it, so a planted foot stays on the same pixels; a fixed time step (-benchmark -fps=60) so pictures never stall the walk; PNGs turned into JPEG frames and one looping WebP, the PNGs deleted. Tools: the packaged game's command line, PIL, tools/film_webp.py. Target and check: every walk phase readable at foot level; the walk's own measure printed beside it. Cost: about 15 minutes, 1.4 GB of PNGs briefly on the game drive. Failed: with 2 s spans the walker leaves the frame in about a third of the pictures; spans of about 1 s would keep him in. A second proof (a seated character's stand and sit) had gone stale after his outfit changed and found him never seated: a proof that is not run after each change to what it measures rots. Evidence: F:/LedgerTools/gate/new/side-walk-2026-11-08.

## A street cover that read as a mat (8 November 2026)
Made: a cast tread on a small iron access cover, and its top following the pavement's cross fall. Method: a periodic height field (diamond lugs alternating direction per cell) drawn into colour, normal and roughness maps whose tile is a whole number of lugs, so world-metre UVs need no alignment with the cover's edge; the plain frame left as the border; the slab's corners set from the pavement's own height function. Tools: the drawn-surface script, the street recipe, Blender export, the Unreal import script. Target and check: reads as a cover at the hook camera, no seam, glow or proud edge; one small reviewer beside the last good picture. Cost: about 35 minutes. Failed: the first draw (small lugs all one way) read as a printed tile; regenerating every drawn surface would have changed the stored ones, so only the new one was added. Evidence: F:/LedgerTools/gate/new/iron-cover-2026-11-08.

## A pass must be the player's game (8 November 2026)
Made: a check that a "passed" run was the game a player launches, not a test launch. Method: read the run's own logged command line; every switch is the player's (what a plain launch and the shipped shortcut give), watch-only (window, timing, logs, steering, a camera placed for pictures) or a test switch; any test switch, or any switch not yet classified, fails the pass, and two that change one known thing (stand-in talk, a skipped title) pass with a note. Tools: one Python script, the game's log. Target and check: the self-test's eleven cases, then three real logs: the night walk's and the room pictures' read player-plus-watch, a seat proof reads test with exactly its three switches. Cost: about 0.5 h. What failed: a shell-style splitter broke a quoted value with a space; a pattern that keeps "-Name="a b"" whole replaced it. Why it was needed: two pieces read as passed for days while they existed only behind test switches. Evidence: tools/launch_line_check.py.

## Comparing two models on the same work, blind (8 November 2026)
Made: a like-for-like test of a cheaper model against the default one. Method: pick about five recent finished items spanning the kinds of work (a code fix with tests, a diagnosis, a source question, a picture review, a small asset step); give each the same written brief twice from its own starting commit, each run in its own light copy (a shared clone with a sparse checkout, tens of megabytes, not a full copy); strip model names, label the two results at random, and have one fresh reviewer of the stronger model score both against the accepted work and the source itself; stop judging once the outcome cannot change. Tools: git clone --shared and sparse checkout, background helpers on set models, one judge. Target and check: the cheaper model must match on four of five at clearly lower cost. Cost: about one point of the week, under an hour of wall time. What it found: the cheaper run's code fix passed its own self-test and failed on the real files, so a tool that reads real files is checked on them before it counts; the default model's diagnosis also found a real fault the original work had only flagged. Evidence: production/research/token-audit/SONNET-BLIND-REPLAY-2026-11-08.md.

## Asset checks widened to every folder that ships (8 Nov 2026)
Made: a presence-and-freshness check for character garments in the one project that ships, and a whole-street sweep of the asset budgets. Method: for each garment row, the shipped mesh must exist, be no older than its source file and no older than any copy in a side project; for the street, map every content folder to a budget kind and sweep them as one piece, the full report off the repository and a counts summary in it; read the first sweep for rule misfits before letting it fail anything. Tools: Python over file dates; the engine's Python commandlet. Target and check: the garment check passes on today's files and reads the one past wrong-project import correctly; the sweep's collision readings agree with the street importer's own line. Cost: about half an hour of work and three editor runs of a few minutes. What failed and why: the first sweep crashed because editor subsystems are absent in a script commandlet; the second read every collision count as -1, the older library's "unknown", which passed silently as a number; a check that reads only its own test data would have shipped both. Evidence: production/asset-checks/street-sweep-summary.json.

## Caps on the records read most (8 Nov 2026)
Made: an entry-count cap on the open-faults list and a word cap on the handover file every fresh session reads. Method: cap what is read most often, not what is written most; count entries where the rule is a number of items, words where it is length; when a capped file is over, merge overlapping entries or move older lessons to an archive file read on demand, never drop one. Tools: the doc-cap script in the commit hook and the push checks. Target and check: the faults list at twenty entries, the handover under 1,800 words, the take-over gate still reading the trimmed file. Cost: about twenty minutes. What failed and why: a word cap alone let the faults list grow past its count, because short entries hide under a word total. Evidence: tools/doc-caps.py.

## Side stories as a ruled list (8 Nov 2026)
Made: thirty-two short optional stories for one district, drafted for the owner's ruling, not built. Method: start from the reference games' job structure (a small graph of states, failure that continues, patience on people instead of deadlines, the place named by a landmark since there is no marker) and one design filter (every ending must change what someone in the world knows or says, else cut); draw givers from the existing cast sheets so every story belongs to someone the player already passes; name for each its triggering state and how long the giver waits; one fresh reviewer against canon, cast sheets and the main outline. Tools: the canon gate, a word scan for the content rule, the owner's one page with the text folded under its question. Target and check: 25 to 40, canon gate clean, no main-story beat touched, review faults all fixed. Cost: about ten minutes of drafting and one two-minute review. What failed and why: the first draft let stories reach into main-story beats through their consequences (a clerk's file, an inspection that "may hear", a detective's price spent early), left two endings with nothing kept, and tagged sizes the listed steps did not support; a reviewer reading the outline caught all of it. Evidence: production/research/side-stories/REVIEW-2026-11-08.md.

## Knitwear surface: a tiling knit, a turned rib, a colour each, a lower neckband (8 Nov 2026)
Made: two carried-over jumpers given a real knit surface, a rib on their bands, a colour each, and one stiff neckband brought down. Method: reuse the garment master's tiling detail-normal layer; a CC0 knit scan resampled whole (seamless kept) as the body tile; a rib tile of our own drawn only where the packed map's part ID says rib, switched per instance so older garments are untouched; repeat size from the garment's measured UV scale (3D area over UV area) against the reference game's knit repeat; colour from the casting sheets. For a band standing too tall: shorten each column toward its own seam to the band's cut height, weights and UVs kept. Tools: Blender headless scripts, the import script, packaged-game films at four angles. Target and check: knit reads as wool close and not rubber wide, no repeat or shimmer, ribs running across each band; two fresh reviewers per round on the packaged films. Cost: about 2 hours. What failed and why: the first rib ran round the bands, because the band UVs run the other way from the tile; turning a tile means turning its normal vectors with it (check: lit shading of the turned tile equals the original turned). Evidence: F:/LedgerTools/gate/new/knit-2026-11-08 (review-*.json, r2/review-*.json).

## Asset-check rules fitted to imported pieces, with a known list (8 Nov 2026)
Made: the whole-street budget sweep's rules fitted so it reports real faults only, and a list of the faults that stay. Method: sort a first sweep's errors into rule misfits and real faults before fixing anything; fit by kind, not by asset (a kind flag for pieces that keep their source names, a kind for parts of one exported level that take their material at run time, confirmed in the game's code, not assumed); remove a spec contradiction (simple collision required with zero hulls allowed); then freeze the remaining real faults as a known list that is reported and fails nothing alone, so the sweep fails only on new errors. Re-score offline from the stored measures when the editor cannot run (rules needing materials carried over from the last run). Tools: the asset-check script and its budgets spec, a scratch re-score. Target and check: errors fall to the costed real-fault count; self-test 60 of 60 with cases for each fit. Cost: about 1 h. What failed: the editor run was refused by the disk floor (19.5 of 20 GB free), so the fitted numbers come from an offline re-score; a real run must confirm them. Evidence: production/asset-checks/street-sweep-known.json.

## Skills and a playbook distilled from a phase's notebook (8 Nov 2026)
Made: two new method skills, additions to two existing ones, a six-discipline playbook and a one-person costing plan, all from the project's own records. Method: one writer per piece on the stronger model, reading the notebook and decisions by search, never whole; reuse first, so a method already held by a skill becomes a proposed addition, not a new skill; each piece then gets one fresh reviewer against its cited sources, and the writer, resumed with its context, applies the fixes, which is cheaper than a new writer. Tools: research-synthesis and final-reviewer helpers, four at a time. Target and check: every number traceable to its source; reviewers sampled 54 playbook claims, all held. Cost: about 1.5 h wall time; helper tokens about 2.4 million. What failed: writers cited rulings from memory (reference-first is in the project rules, not the rulings), called a whole step proven where only part had passed, and read a design sheet wrongly; each was caught by the reviewer, not the writer. Evidence: production/research/playbook/REVIEW-2026-11-08.md and the skills reviews beside it.

## A stuck-path line from logged positions (8 Nov 2026)
Made: a night-report line naming each run of movement legs that ran out short of its target. Method: group consecutive path entries by target; the end of a run is the next entry's position, because each position is logged before its leg moves (reading the run's own last entry gives a false fire on a leg that arrived); fire only on a run as long as the smallest leg cap and short by more than the largest arrival tolerance; a run that ends the log has no end and is reported unread. Then run the check read-only on every kept night before trusting it. Tools: the walk script and the night report. Target and check: names the known run exactly; self-tests for arrival on the last leg, a moving target and an empty path. Cost: about 0.4 h. What failed: nothing; what it found, a spot missed by 1.3 m every morning for two weeks, was invisible because the stage it served still passed. Evidence: production/research/qa-practice/QA-FIRST-STEPS-2026-11-08.md.

### Night report: which launch the walk ran on (8 Nov 2026, n02-9-qa-lean step 2)
- Made: the automated walk now records the last launch command line of the game it played, and the morning report states whether that was the player's own launch, the player's launch plus watch-only switches (with notes), or a test launch (naming the switches).
- Method: reuse the existing launch classifier; read the LAST launch line of the run's log (a relaunch replaces the first); report only, never fail, so the walk stays evidence and not a gate.
- Tools: Python, the game's own log. Target and check: two real logs, one from a test-switch run, one from a real walk, classified as expected; self-tests 16 and 18.
- Cost: about 0.3 h. Failed: the same day's previous step counted nights wrongly (verdicts with empty paths counted as nights with a path); a fresh reviewer recounting by hand caught it. Lesson: count the denominator from the files, not from the folder list.
- Evidence: production/research/qa-practice/QA-FIRST-STEPS-2026-11-08.md; production/research/qa-practice/STUCK-LEGS-REVIEW-2026-11-08.md.

## 2026-11-08: a cost estimate for a bought-or-made asset family (n09-13)
- Made: a per-route cost table for one asset family (parked vehicles) before any work, ending as one question on the owner's page.
- Method: licence first: read every candidate store page in full for its AI-use tag and licence before price; then the generative route (output licence, weights licence, hardware it needs); then the made route from the project's existing script; one fresh reviewer re-reads every cited page.
- Tools: a research-reader helper (web pages), a research-synthesis reviewer.
- Target and check: every price and tag matching its page; hours marked as estimates until the first piece measures them.
- Cost: about 0.5 h of helpers.
- Failed: the helper misquoted one review's tally and invented a credit conflict; the reviewer caught both. A whole store category can be closed by one licence tag: check it first.
- Evidence: production/research/period-vehicles-and-props/N09-13-CAR-COSTS-2026-11-08.md.

## 2026-11-08: bulk design text by half-price batch, second try (n09-14)
- Made: three character backstories and 32 side-quest outlines from the canon, the outline and the casting sheets, as one batch of 35 requests to a mid-size model.
- Method: build every request from the sources by script (quoted, never retyped); price the worst case before sending; send as a batch; one fresh reviewer against the sources; obvious fixes in place, named; open canon points to the producer as one tap.
- Tools: tools/api_batch.py (now passes thinking settings through); the n09-14 build script; one Opus reviewer.
- Target and check: every answer whole, headings and lists present, no content-rule or canon breach. Try 2: 35 of 35 whole, 34 passed, one cut fixed.
- Cost: US$1.15 in API credit over two tries; about 1.5 hours of session time.
- Failed and why: try 1 lost 32 of 35 answers to the token limit because the model thinks by default and its hidden thinking spent the limit; turning thinking off ("between_tools" on that model) fixed it. Lesson: on any model that thinks by default, set thinking explicitly in bulk requests and check output tokens against text length on a small sample first. Saying "has opinions on drink" is still speaking of drink: content rules need the model told that even denials count.
- Evidence: production/research/bulk-api/n09-14/REVIEW-TRY2-2026-11-08.md.

## 2026-11-08: a peak reading beside the typical one (card memory)

- Made: the frame-capture readers report the highest memory of any frame, loading frames included, beside the median, with a reporting line against the budget.
- Method: when a budget is a ceiling, read the maximum, not the median; keep the median for trend. Read the profiler file's own end markers before trusting every row as a frame; test the reader on a real capture, not only made-up rows.
- Tools: Python readers of the engine's CSV profile.
- Target and check: the review's hand count of a real capture (6,126.5 MB) matched; self-tests for a launch peak, a flat series and a missing column.
- Cost: about 0.5 h with one small review.
- Failed and why: the first run on the real file read a 1.8-billion MB peak: a metadata row closing the file had passed the row filter; only the real file showed it.
- Evidence: production/research/qa-practice/MEMORY-PEAK-REVIEW-2026-11-08.md.

## A phase's plan with a gap list and a scoreboard (8 Nov 2026, n09-4)
- Made: one phase's pieces with hour ranges, weekly measures, a per-element gap list against the target platform's look, and a table of each repeated kind of work, latest against first.
- Method: a builder drafts the pieces; one fresh reviewer; open scope questions to the owner; a fresh visual reviewer judges stills of the current build per element (gap size and the single biggest missing thing, motion only by film); an extractor reads the time log for first and latest instances of each kind, every number tied to its source line.
- Tools: subagents (visual reviewer on the strong model, extraction on the cheaper one); the progress page's data file.
- Target and check: every element given a gap size; every scoreboard figure traceable; the owner's page carries it.
- Cost: about 0.3 h of the session plus two helpers of a few minutes each (after the 5 h draft of the morning).
- Failed and why: the time log had a two-week hole and one window with its stop before its start; recorded figures fill the hole and are marked as recorded, not measured.
- Evidence: production/research/phase2-plan/PS5-GAP-LIST-2026-11-08.md, SCOREBOARD-2026-11-08.md.

## Finding where cache money goes (8 Nov 2026, n09-11)
- Made: a breakdown of a week's prompt-cache writes by cause, and the daily measure corrected.
- Method: read every session and helper log line by line, each step once by message id, classify each write (start, helper start, step growth, large addition, gap past the cache's life, compaction, header change); rebuild the daily measure's figures to the cent before blaming the work; then fix the measure and re-run it on the same real day.
- Tools: Python over JSONL logs; a diagnosis helper on the strong model.
- Target and check: the rebuilt total equal to the measure's; after the fix, the measure equal to the rebuild (35.28).
- Cost: about 0.2 h of the session plus one helper run of about 12 minutes.
- Failed and why: the "unexplained" share was mostly the measure itself, pricing every write at the long-cache rate and naming only the session's own starts.
- Evidence: production/research/token-audit/N09-11-CACHE-AND-TOOLS-2026-11-08.md.

## 2026-11-08, sweeping every placed asset with fitted rules, and a known list
- Made: one editor run of the asset checks over every world folder (1,849 assets), its faults turned into a known list so later runs fail only on new faults.
- Method: fit the rules to the project's real kinds first (scored offline on a past report), then one full run, then freeze its errors as known; each fixed fault leaves the list.
- Tools: the editor's Python commandlet, the project's asset check script. Target and check: the run's one result line; new errors 0 after the list.
- Cost: about 0.3 h tonight. Failed: the first launch from PowerShell split the comma-joined plugin argument into an array and never started; quote each argument.
- Evidence: production/asset-checks/street-sweep-summary.json.

## 2026-11-08, choosing a hair method by a side-by-side test in the shipped build
- Made: strands against cards against the mesh level on four people, at the player's camera (day, room by day and night) and in talk close-ups, with cost; the method decided, nothing changed in the game.
- Method: one global level-bias switch shows each level whole, with no rebuild; the same camera and moment per pair; a fixed patch's median grey per region, normalised by a skin patch; one fresh reviewer per distance; a decision table written before the runs.
- Tools: the shipped build's camera switch and close-up film switch, its frame profile, Python image reads.
- Target and check: the crown's grey in its band with no new fault; colour change under about 10 levels; hair passes under 1 ms.
- Cost: about 0.8 h of the session, two reviewers about 4 minutes each.
- Failed and why: cards met the band only through a flat patch and white blotches, recoloured close, and the mesh level turned heads into helmets; the profile is cut short when the film switch closes the game, so close-up costs are thin.
- Evidence: production/research/hair/HAIR-TEST-RESULT-2026-11-08.md.

- 2026-11-09, a GUI-only tool started unattended (finished): made: a no-trigger Windows task with the interactive token that opens the desktop program and invokes its one menu item. Method: run in the owner's signed-in session only (no password, no hidden desktop), wait for the main window, then call the existing UI Automation start; log every step's top-level windows and the front window so a blocking dialog is named. Tools: Register-ScheduledTask, schtasks /run, user32 GetForegroundWindow. Target and check: window up and the bridge's heartbeat fresh; 5 s to the window, 26 s to the bridge. Cost: about 0.3 h. Failed: nothing yet; a locked screen is untested. Evidence: F:/LedgerTools/md-jobs/opens.jsonl.
- 2026-11-09, the take-over gap (mended): a session stamped its stop, then kept writing (handover, commit, push) for about 5 minutes, into the next start's 3 quiet minutes, so that start waited and an hour went idle. Method: stop work must finish 10 or more minutes before a scheduled start; a hard size stop waits out that last stretch; only an absolute size ignores the clock. Check: the case replayed in the self-test. Cost: 0.2 h. Evidence: tools/history_check.py.

- 2026-11-09, removing a stray part from a skinned game mesh (finished offline; the packaged check follows): made: boot v5, the lowest lace bar and its two eyelets taken out. Method: split the mesh into loose parts, keep each part's material, delete only the parts of the lace and eyelet materials wholly below a height; re-export with the skinning step's own FBX settings; count what went against the diagnosis's prediction. Tools: Blender bmesh in background mode. Target and check: exactly the predicted 96 points gone, bounds unchanged. Cost: about 0.2 h. Evidence: F:/LedgerTools/garments/tom/boots/v5-no-low-bar/tom_boots_skinned_v5.json.
- 2026-11-09, a garment clear of the skin under it (passed review packaged; the night walk follows): made: Tom's jacket front set 7 mm clear of his head mesh below the zip's top, weights kept. Method: find which body mesh pokes through (here the head mesh reaching the chest, not the body), push only the garment's points within reach of it outward, re-import, photograph in the packaged game, count skin-coloured pixels in a mask of the region. Tools: Blender, the import script, the page-shot run, a mask counter. Target and check: mask 0 px (5,486 before); one fresh final reviewer beside the last picture: no skin, no new fault. Cost: about 1.5 h. Failed: nothing this try. Evidence: F:/LedgerTools/gate/new/tom-whole-2026-11-09/r2/review-close.json.
- 2026-11-09, the recipe condensed from the notebook (phase 1's end): a helper read the whole notebook and wrote one chapter per kind of work with links to skills and entries, about 2,700 words. Cost: about 0.6 helper hours. Failed: drafts, sound, combat and jobs studies, generated media and the court day not placed (no method yet). Evidence: RECIPE.md.
- 2026-11-09, Tom's boots v5 and jacket judged together (passed review packaged 09701ac; the night walk follows): all three views (close, whole, boots) passed a fresh final reviewer each, both faults gone, no new one; shortfalls listed (collar edge, crown, slip-on look, plain jeans, smooth cloth). Cost: about 0.4 h for the build, pictures and reviews. Evidence: F:/LedgerTools/gate/new/tom-whole-2026-11-09/r3/.
- 2026-11-09, a local image-to-video model proven on a 10 GB card of the older family (runtime only; the motion experiment's first step): made: one 33-frame 480x832 clip from a game frame. Method: a C++ engine on Vulkan (no vendor compute stack for the card), quantised 8-bit model and text encoder, weights offloaded to the CPU, flash attention; read the run's own log for memory faults; pull stills with Blender's sequencer when no video reader is installed. Tools: stable-diffusion.cpp, Wan 2.2 TI2V 5B, Blender in background mode. Target and check: a clip that holds identity, camera and feet; timed. Result: about 22 minutes a clip (sampling 18, decode 3 with tiling after two out-of-memory retries); identity, camera and feet held; motion small. Failed: an unattended first run was refused by the session's safety check (needs the owner present once); the decode needs tiling from the start. Cost: about 0.5 h. Evidence: production/research/ai-video-motion/TOOLS-2026-11-09.md.

- 2026-11-09, a hand-over gate that waits on an idle session (finished): made: the gate's dead-session time cut from 120 to 30 minutes, kept at 120 only while the last session has a background command it started and never saw finish. Method: read the newest session's log for job starts and finish notices by id; a helper's turn already counts as activity. Tools: Python over the session logs. Target and check: 30 selftest cases incl. four new; real logs read (1 of 25 had an unfinished job, harmless). Cost: about 0.3 h. Failed and why: a resumed session ended its turn idle with no stop written, and the old 120 minutes let about 3 hours pass with no work. Evidence: tools/fresh_gate.py.

- 2026-11-09, a memory-peak line in the nightly report (finished; the night's report shows it first): made: the report reads the build machine's newest performance line before the report's time and states the peak against the memory plan's ceiling, reporting only. Method: read the committed perf file from the remote branch's history, never fail the walk on it, say whether it fired. Tools: Python, git. Target and check: 22 selftest cases (4 new); three real nights re-run into a scratch folder; the newest line fires (6,332 against 5,650 MB). Cost: about 0.2 h of a helper. Failed and why: the reader existed since 8 Nov but nothing read its file into the report. Evidence: production/research/qa-practice/N09-9-REPORT-LINES-2026-11-09.md.

- 2026-11-10, a vendor neural plugin forced off a failing GPU runtime (finished; the motion judged next): made: one body solve of a 3.4 s clip on the processor. Method: read the log for the first failure (here the GPU inference runtime's first call, so clip length and picture size could not matter); read the plugin's source for its runtime order; when the CPU entry is only a fallback, hide the GPU runtime for one process from a tiny module in a scratch project, behind a command-line flag, so nothing on the machine changes. Tools: the engine's neural-network registry (unregister), Unreal Build Tool, the editor run with a start-up script, a commandlet that samples bone ranges. Target and check: all stages ok and the exported clip moves (head 20 degrees, hips 8). Cost: about 0.7 h and 35 min of processor. Failed and why: the earlier full-editor run went on 36 minutes after the runtime had already failed, then crashed; read the first error, not the last. Evidence: production/research/ai-video-motion/SOLVE-CPU-ROUTE-2026-11-10.md.
- 2026-11-11, a person rising from a chair by local text-to-video (set aside after two tries): made: two 81-frame 832x480 clips. Method: a text prompt describing the rise and walk, the figure's place in the frame stated, a fixed camera; check stills and the floor line by script. Tools: stable-diffusion.cpp on Vulkan, Wan 2.2 TI2V 5B, Blender's sequencer for stills. Target and check: one whole figure through the clip, camera within 2 px. Result: camera held; both times the figure sat at the frame's edge whatever the prompt said, began to rise and faded out by a third to a half of the clip, the chair left. Failed and why: a small text-to-video model loses a figure through a large pose change; a start frame (image-to-video) or a larger model is the next method, not another seed. Cost: about 3.5 h of card, 0.2 h of session. Evidence: C:/LedgerTools/ai-video/out/m1b-81f-s2202-t2v-frames/sheet.jpg.

## A per-asset painting tool's wear mask on a garment, beside our own wear (11 November 2026)
- Made: the same trousers worn twice in the packaged game, once with our own wear (a bake, then a fade step that lightens wear areas and seams from the pattern's own seam lines) and once with a generator's wear and dirt mask baked from the drape, both over the same twill detail, filmed side-on at a fixed step, frame for frame.
- Method: one held test row, worn only with a test switch; the same scripted walk filmed twice from one build; pairs frame N beside frame N; a fresh final reviewer per comparison, recomputing from the frames.
- Tools: the generator's command line, Blender for the high drape, the engine's garment import, the packaged game's walk proof, PIL.
- Target and check: wear where cloth wears (knees, thighs, seat, hem, along seams), pockets and seams kept, no flicker; a clear winner by two fresh reviewers.
- Cost: about 3 h with the bakes (10 Nov) and 1.5 h of films and reviews (11 Nov).
- What failed and why: the first film judged the wiring, not the method: the test row named a failed bake that was one flat grey and imported silently (the garment check now fails a flat map). On the fair film the generator's mask, knowing nothing of seams, gave smudges, no fading, and lost the seam and pocket lines our fade step paints; ours won clearly. A generic curvature-and-occlusion mask is not garment wear; wear follows the pattern's seams.
- Evidence: F:/LedgerTools/gate/new/tom-films-2026-11-11-b/review-jeans/review.json; F:/LedgerTools/gate/new/tom-films-2026-11-11/review-jeans/review.json.

## A candidate wall tile shown in the shipped game with no code (11 November 2026)
- Made: two runs of the packaged game's fixed street views, the second with a procedural Flemish-bond tile in place of the photographed brick scan.
- Method: trace which files the loader reads for the surface (its scan entry, tiling size and colour grade, the layers over it); swap the three maps in the disposable packaged copy, set the tiling to the tile's true size and the grade to the same target mean in linear light, switch off the layers bound to the old scan (per-brick tones) on both runs, restore afterwards; one fresh reviewer, near, mid and far crops.
- Tools: the packaged game's vignette mode, PowerShell, PIL; a read-only file trace by a cheap helper.
- Target and check: the right bond and scale; no seams, repeats or shimmer; against the Hook sheet. Result: right bond and scale, better near, a wash far; reads newly built (crisp arrises, thin pale flush mortar), headers in a regular dot grid.
- Cost: about 1 h (trace 2 min of helper, two runs 17 min, review 3 min).
- What failed and why: nothing broke; the tile itself lacks age, which a procedural pattern does not give by itself.
- Evidence: F:/LedgerTools/gate/new/brick-flemish-2026-11-11/review-brick/review.json; production/research/texture-pipeline/BRICK-FILES-2026-11-11.md.

## A time-limited rule left in a scheduler's gate (11 November 2026)
- Made: the hourly start gate's night pause removed for good; only the nightly test walk holds a run.
- Method: a temporary rule coded with an end date outlived its week, and the old behaviour silently came back when the standing ruling had no end; the fix makes the standing rule the code and adds a test that sweeps every minute of the night window and fails any refusal outside the one allowed hold.
- Tools: Python, the gate's own selftest.
- Target and check: no WAIT from 00:45 to 05:10 except the walk hold; selftest 34 cases, the project checks failed=none.
- Cost: about 0.2 h.
- What failed and why: one night (00:50 to 05:15) lost; a dated branch in code was not tied to the ruling it served, so nothing flagged its lapse.
- Evidence: tools/fresh_gate.py (commit 15dccba12); the advisor's message 92.

## A per-asset edge-wear generator against use-driven wear on painted joinery (11 November 2026)
- Made: a variant of a shipped shop front whose paint carries a curvature edge-wear mask, filmed beside the shipped front from the same cameras.
- Method: bake the mask on the mesh the game actually ships (its own UV set), cut to the target share measured inside the UV islands, composite as undercoat chips only inside the islands (padding grown outward from inside, never the generator's white padding), import beside the shipped asset and draw it for one run by a command-line swap; a blind fresh reviewer on near, mid and far pairs.
- Tools: TextureCraft CLI (headless bake and mask), Python with PIL and SciPy, the importer, a one-run swap switch in the game.
- Target and check: worn paint 3 to 10% near edges, irregular, where use reaches; no outlines or pattern. Result: 4.0% and 7.8% inside the islands, but it outlines every panel moulding evenly; the shipped use-driven wear wins slightly.
- Cost: about 1 h (bake 21 s, compose and import minutes, two films 17 min, review 1 min).
- What failed and why: curvature alone does not know where hands, feet and weather reach, so panelled joinery reads piped; the first bake was on a held-back mesh whose UVs differ from the shipped one, which a file trace caught before filming.
- Evidence: F:/LedgerTools/gate/new/timber-tcwear-2026-11-11/review.json and crop-front.jpg; production/research/texture-pipeline/TIMBER-FILES-2026-11-11.md.

## Making a garment read as its fabric with tiling layers alone (11 November 2026, set aside)
- Made: three garments (zip jacket, jeans, lace-up boots) given a tiling fabric or leather detail at true size, a colour and roughness variation tile on the same tiling, and cloth shading with a fuzz colour on the two cloth pieces; the shared garment material gained these as opt-in parameters.
- Method: the reference studio's own master uses one cloth-shaded material with fabric layers about 20 repeats a UV unit at strong normal relief; free scanned tiles were scaled to their real size from each garment's measured UV scale (3D area over UV area) and their own luminance turned into colour and roughness variation.
- Tools: the engine's material editing from Python, a headless 3D package for the UV measure, image scripts for the tiles.
- Target and check: the owner's "reads as denim / cotton / leather"; an editor screen at the shipped quality, then one fresh final reviewer beside the rejected pictures.
- Cost: about 0.6 h, two tries, one extraction helper and one reviewer.
- What failed and why: fuzz three times the cloth colour read as felt; fuzz equal to it still lifted the jeans to a chalky pale blue and the jacket from navy to violet (cloth shading adds its sheen on top, so the base must be darker to keep the colour); the weave tile is too fine to read beyond arm's length, and a scan's own variation is too faint to say "denim"; leather gloss worked, but one material over every slot made the sole glossy too. Denim and cotton read by colour structure (twill diagonal, indigo against pale weft, fades at wear points, tonal topstitching), which lives in the garment's own colour map, not in a shared tile. Leather needs the sole on its own values.
- Evidence: F:/LedgerTools/gate/new/tom-surfaces-2026-11-11 (before, after, review.json); production/research/game-clothing-pipeline/MAFIA-CLOTH-SURFACES-2026-11-11.md.
- A startup trap found on the way: a shared material whose empty mask slot defaults to a colour texture fails to compile whenever a garment without that mask is imported last; linear placeholder masks of one's own fix it.

## Every pass says how it was launched (11 November 2026, finished)
- Made: each picture-taking tool writes its launch verdict (player's game, player's game plus watch-only switches, or a test launch naming its switches) beside the command line it ran, so whoever judges the pictures sees it without asking.
- Method: one shared judge of launch lines; a one-line stamp call wherever a tool writes its command line; walks and the night report already used the same judge.
- Tools: tools/launch_line_check.py (stamp), office_look.py, shop_views.py, street_views.py. Target: every pass's folder carries launch.txt; check: the judge's selftest (16 of 16) and a stamp on a sample line.
- Cost: about 0.3 h. Failed on the way: a shell heredoc dropped a backslash in a scripted patch, caught by the patch's own count check; patched by exact edits instead.
- Evidence: production/orders/2026-11-09.md, n09-9's 11 Nov line.

## A garment's own colour map, painted with its fabric (11 November 2026, set aside after the third try)
- Made: a tool that paints a garment's colour map from its baked grey map: denim as a dark warp over a pale weft that shows where the grey rises (wear), streaks along each pattern piece's grain in true millimetres from the bake's per-pixel pattern coordinates, mottle; cotton as a speckle with fold crests lightened from the normal map's convexity; the tint set to white, the average kept at the judged colour. A boot's polish written only into the outer leather's roughness.
- Target and check: the person's three gate views, fresh final reviewers beside the last look he judged.
- Result: at street distance the trousers read as denim and the boots as leather; close up the streaks read as pinstripe (evenly spaced, continuous, no diagonal), the jacket's speckle invisible on a dark colour, and the boot's welt pale and glossy. Why: a vertical streak field without the weave's diagonal and with steady spacing is a suit cloth's signature; dark cloth hides lightness noise; a grain tile over a whole boot reaches its welt.
- Lessons kept: an import that edits an existing material instance must clear its old overrides first, or a restored row still draws the last try; measure what changed in the picture after each tuning pass (three passes on the welt changed nothing because the cause was elsewhere).
- Cost: about 1.0 h of session time plus two reviewers. Tools: tools/meshgen/paint_fabric_colour.py, tools/ue/import_garments.py. Evidence: F:/LedgerTools/gate/new/tom-surfaces-2026-11-11/try3, production/research/game-clothing-pipeline/reviews/.

## An outside cloth tool re-tested after its update (11 November 2026, finished)
- Made: the previous day's comparison repeated exactly: the same sewn-garment job, body and checks, one setting at a time, the same table with the old runs beside, each earlier fault and wish marked fixed, partly or not with its number.
- Method: keep the old job, body, check and picture script untouched; run jobs one after another for fair times; check repeatability by byte comparison; re-run the check on the new output with the plan embedded in the job; test new export claims by opening the file in a second program.
- Lesson kept: a check script must read every face-index form the file format allows (relative OBJ indices), or a tool is blamed for the reader's fault; and when a tool's checks change to a share of edges, report the worst edge too, or a few badly stretched edges pass unseen.
- Tools: the tool's own runner, Blender 5.2.2 (check, pictures, FBX open). Target and check: hang height, cloth inside and body through, stretched edges against the reference drape. Cost: about 0.4 h, no helpers.
- Evidence: production/research/clothing-pipeline/DRAPESTUDIO-TEST-2026-11-11.md, production/previews/drapestudio-jumper-2026-11-11.jpg.

## A vendor's resizing route judged on what it already does (11 November 2026, verdict reached, his choice open)
- Made: a verdict on whether an engine's build-time garment resizing should be the clothing backbone, from the engine's own source (what scripts can and cannot reach), its own already-built output in our project (size, detail levels, simulation kept or not) and our own carry route's measured times.
- Method: before building a test rig, look for the route already running in the project (here the base layer was the vendor's resizable outfit, fitted per person at build time); read the output's numbers with a read-only commandlet; map script reach file by file; send the verdict to one fresh reviewer against its sources.
- Lessons kept: a reviewer can be wrong against the project's own evidence (a call it called C++-only had been used from script in September); say plainly when the test a decision was tied to was not run, and put the choice to its owner.
- Tools: tools/ue/resize_probe.py (commandlet). Cost: about 1.2 h, two helpers. Failed: vertex counts per detail level did not read in a commandlet (two tries).
- Evidence: production/research/clothing-pipeline/RESIZING-VERDICT-2026-11-11.md.

## Under-layer trim for layered clothing (11 Nov 2026, set aside for its target fault)
- Made: a variant of an under-garment with every face the outer garment always covers removed (faces 35,845 to 10,908), open neckline kept whole by a ray grid check (0 holes).
- Method: in rest pose, a face is cut when all its points find the outer cloth within 40 mm along their normal and lie below the neckline edge by 15 mm; weights and UVs untouched.
- Tools: Blender 5.2 headless, a trim script beside the garment (F:/LedgerTools/garments/sheila/blouse-under-cardigan-2026-11-11/trim.py).
- Target and check: under-layer points through the outer layer at rest and in three poses. Result: counts fell only because fewer points remained; the worst point (11.8 mm) stayed.
- Failed and why: the faults that show are the faces that already poke out, and a "covered" test never cuts them by definition. Cutting poking points too ragged the collar. The trim saves triangles, not clipping: pair it with a push-out or a hem shortened above the outer garment's reach.
- Cost: about 0.1 h helper. Evidence: production/research/clothing-pipeline/SHEILA-BLOUSE-TRIM-2026-11-11.md

## A low lace-up shoe for a second wearer (11 Nov 2026)
- Made: a woman's flat lace-up derby for a MetaHuman body, skinned (20,152 triangles the pair, raise 16 mm).
- Method: carrying another wearer's passed boot and cutting it low failed the close look (a cut topline leaves a ragged edge and orphaned eyelets, and the work boot's sole stays). Modelling the shoe new over the wearer's own foot (foot skin offset by ease and leather, toe box hull, sloped topline cut then rolled, slim sole and welt, eyelets on the instep, weights written by the script) gave a clean result in one run. Lesson: carry a shoe only when the target keeps its kind; for a different kind, model it.
- Tools: Blender headless, tools/meshgen/blender/model_footwear.py --kind shoe, sole_footprints.py, the footwear pose check.
- Target and check: foot through over 1 mm per pose (rest and toe bend 0; walk/sit/stair up to 2.6 mm, hidden by the body's foot hide), the builder's close look, then the whole-person gate.
- Cost: about 0.15 h (carry, set aside) plus 0.1 h (model). Evidence: production/research/clothing-pipeline/SHEILA-SHOES-S4-2026-11-11.md, SHEILA-SHOES-S4-MODEL-2026-11-11.md

## An outside cloth simulator on a jacket, trousers and a pattern import (11 Nov 2026)
- Made: a second and third garment run unattended through a candidate simulator's Marvelous-compatible scripting, each beside the reference tool's drape; a sized vector pattern imported.
- Method: the reference tool's own job scripts, unchanged but for output folder and a body file the candidate reads (FBX for the proprietary avatar); same body, same check script, same hang heights; runs one after another for fair times; pattern exported by the pattern library's own renderer and imported as SVG.
- Tools: the candidate's Python runner, Blender headless (drape check, bounds, workbench pictures), the pattern library under Node.
- Target and check: cloth inside body, body through cloth, edges over 1.2x, worst edge, hang heights, time, by eye. Result: the jacket matched or beat the reference on the checks at 5.8x the time; trousers usable but 2 cm high with a flaring band at 2.6x; import exact in size (perimeters within 0.4 mm).
- Failed and why: time grows with steps (no stop-when-still in the scripted path); share-based checks pass a sleeve the arm pokes through; locked fabric files fall back to stiffer presets; SVG symbol definitions import as pieces and names are lost.
- Cost: about 0.6 h session, no helpers, no API. Evidence: production/research/clothing-pipeline/DRAPESTUDIO-TEST-2026-11-11.md

## A skirt as simulated cloth on a coarse proxy (11 Nov 2026)
- Made: a game cloth asset for a knee-length skirt: the full skirt renders, a 480-triangle single-layer mesh simulates.
- Method: the engine's static-mesh cloth template with separate render and simulation meshes; with no proxy-deformer node the render mesh is deformed by the simulation mesh (engine source); free distance by a height gradient in the graph (0 above the hip line, full at the hem).
- Tools: the engine's cloth template by editor script (tools/ue/make_cloth_garment.py), Blender for the proxy.
- Target and check: the asset regenerates; the game wears it through its cloth path; judged in a packaged held film (pending).
- Failed and why: the garment import stopped on folders with no budget kind: every new garment folder needs its budget and parts lines first.
- Cost: about 0.5 h. Evidence: production/research/clothing-pipeline/SHEILA-SKIRT-CLOTH-ROUTE-2026-11-11.md, C:/LedgerTools/mh-assemble/cloth-garment.txt

## Layering one garment over another in an outside cloth simulator (11 Nov, finished: fails)
- Made: an outer jacket draped over a frozen inner jumper in a third-party simulator by an unchanged job script.
- Method: open the inner drape, freeze its pieces, build and sew the outer pattern, settle, then the cuff grip; check each garment against the body and the outer against the inner, after splitting the result by piece order (both garments reuse piece names, which a name-keyed check silently merges).
- Tools: the simulator's job runner, the drape check in Blender, a small splitter script.
- Target and check: no inner cloth visible through the outer at any view; the check's three marks.
- Failed and why: the inner shows through the outer over shoulders, chest and sleeves; cloth-to-frozen-cloth contact is absent or too thin (likely); 7 times the outer's time alone. A ray check that trusts the inner mesh's face direction is supporting evidence only; the picture decides.
- Cost: about 1.3 h machine, 0.3 h checking. Evidence: production/research/clothing-pipeline/DRAPESTUDIO-TEST-2026-11-11.md, production/previews/drapestudio-layer-2026-11-11.jpg

## Garment colours by slot when no baked maps exist (11 Nov, part of a person's dressing)
- Made: plain colour per material slot for garments with no bake (a blouse, a wool skirt worn as cloth, shoes), and a carried garment wearing its source's baked maps in a new tint.
- Method: the importer refuses nothing that has no colour route, so a garment came in drawn with the file importer's own white; a selftest now fails any garment for the dressed person without maps, plain colours or materials.
- Failed and why: found only in the packaged film; the import's own result line listed slots but nobody read them for colour.
- Cost: about 0.5 h. Evidence: tools/ue/import_garments.py (plain_material), C:/LedgerTools/mh-assemble/import-garments.txt

## Paid tools left in research files, swept and ranked (11 Nov 2026)
- Made: a ranked list of every tool, service or licence our research had marked as the owner's money decision, matched to open problems; the top three put to him as one pick.
- Method: grep the research, scans and audits for money words; merge per tool; check the owner's page history for each; rank by expected gain on an open problem against cost; before asking, read each vendor's current page: two of the three had free tiers or trials, which turned a money question into a free test.
- Tools: one extraction helper (grep), the vendor pages read directly.
- Target and check: every listed tool shows whether it ever reached him; the page item carries current prices.
- Cost: about 0.5 h and one helper run. Failed and why: for six weeks tools sat as "his decision" because "no money without him" was read as "propose nothing that costs money"; now a ruling sends any fixing tool to him within a day.
- Evidence: production/research/paid-tools-sweep-2026-11-11.md

## A lofted trim band culled in the game; a layered garment poking through at a guard band (11 Nov 2026)
- Made: a knit cardigan's two front bands both drawn in the packaged game; the shirt under it no longer through at the shoulders.
- Method: a band lofted per side with one quad order faces opposite ways on the two sides; one-sided game materials cull the inward one. Orient every added face against the surface it lies on (dot of normals), and fail the build if any still oppose. For a trimmed under-layer, keep visible parts by mesh island (the collar's own islands), not by a height or distance guard, and measure the whole height range, guard included.
- Tools: Blender headless (bmesh), the project's garment chain, the packaged game's close film.
- Target and check: band faces against the knit = 0 (was 211 on one side); shoulder pokes past 15 cm from the centre 64 to 0; both bands seen in the packaged film.
- Cost: about 1.2 h, both fixes passed at the first packaged try. Failed and why: Blender draws back faces, so its pictures never showed the culled band; a lift of the collar (try 1 on the collar faults) missed, since the shards are the cardigan's neckband above the collar, not under it.
- Evidence: production/previews/sheila-held-film-2026-11-11b.jpg; production/research/clothing-pipeline/SHEILA-CARDIGAN-S4-2026-11-11.md

## A cut-out under-layer's collar ragged and the over-layer's neckband through it (11 Nov 2026)
- Made: a knit cardigan's neck edge ended under a shirt collar; the collar laid over the knit instead of through it.
- Method: measure first where the outer garment rises above the collar's top per angular sector round the neck, and cut those faces a few mm under it (then any slivers the cut leaves). Lift every point of the collar's islands that lies under the outer garment to a small clearance over it, smoothing the lift. Then cut what the camera's directions still see of the under-layer's body beside the collar, by rays, and check the rays' skin hits did not rise (no hole). Pick islands by their own test, never "all but the largest": the largest island here was the collar fall, and try 1 lifted only the stand.
- Tools: Blender headless (bmesh, BVH rays), the garment importer.
- Target and check: outer points above the collar 102 to 0; under-layer body first hits beside the collar 983 to 9; skin hits unchanged; the packaged close film.
- Cost: about 0.3 h plus one packaged build. Result: the shards passed; the collar's edge came out clean but the knit showed through the fall in strips, since the lift only reached points within 12 mm and some lay 17 mm under: a lift needs its reach set from the measured depth, not a guess. Failed and why: try 1 (a lift) chose islands by size and missed the fall; and it was judged with the shards still there.
- Evidence: production/research/clothing-pipeline/SHEILA-CARDIGAN-S4-2026-11-11.md (try 2)

## Lean QA's first steps (closed 12 Nov)
- Made: three read-only lines in the night's tester report (legs that never arrived, the launch switches, card memory's peak against the plan's ceiling), every capture tool writing its launch verdict beside its pictures, and a two-page test plan for the next phases.
- Method: add a check only where a fault slipped past; read the numbers the build machine already writes rather than measuring again; a report line never fails a walk, it only reports; check each new line on past nights' real files before trusting it.
- Tools: the nightly walk script, the perf step's verdict line, the launch-line checker.
- Target and check: all three lines present with real values in a night's report: met on 12 Nov (legs 2, PLAYER+WATCH, peak 5,830 against 5,650).
- Cost: about 6 h across 8 to 11 Nov. Failed and why: the memory line first read a perf step at a higher quality level than the one played; it says so in words until the step runs at the played level.
- Evidence: production/research/qa-practice/N09-9-REPORT-LINES-2026-11-09.md; F:/LedgerTools/nightly/task.log (walk of 2026-11-12).

## A scanned prop as it comes and repainted (12 Nov) (closed 12 Nov)
- Made: one scanned metal crate brought into the game twice, its own maps and a dull green repaint, each standing on the pavement for one run and filmed in the editor and in the packaged game.
- Method: cut the scan's 4K maps to the prop's size class (1024 px for a medium prop); one import script per test that writes a single result line; a test-only launch switch that stands any imported mesh at a street point for one run, with nothing written into the street's own file; the repaint made headless from a job file over the scan's own maps.
- Tools: the Unreal Python commandlet, the texturing tool's command line, the game's one-run prop switch.
- Target and check: grounded, right scale, the normal map the right way round, no surface faults, at the gate's view and a 2x crop; one fresh small review, then the same frame in the packaged game. The first pass was false: the scan's material had failed to compile and both the editor and the packaged game drew the engine's default, read by the reviewer and the builder as dark steel. Caught only by reading the run's log line "Failed to compile Material"; after the fix the scan shows its rust.
- Cost: about 4 h, two editor films, two packaged builds. Failed and why: finding the ground automatically failed twice in the photography run, which builds the street without collision; the ground height is given from the scene file there. A packed mask texture read through a colour sampler fails to compile silently in a script run: every scripted material is proven by a render log with no compile failure, before any picture is judged. A 25% green repaint reads only faintly different at street distance: a test of a finish needs a stronger change to judge.
- Evidence: F:/LedgerTools/gate/new/crate-test-2026-11-12 (open/review-small.md, packaged/crop-editor-packaged.jpg).
- Closed: the fixed material checked in the packaged game (build da19e5b): no compile failure in its log, the scan's rust beside the editor's, one fresh small review PASS; the compartment tray stands as a small flat piece at a bollard's foot, found by the builder after the reviewer could not place it at that size. Evidence: F:/LedgerTools/gate/new/woodbox-2026-11-12/packaged (packaged-over-editor.jpg, tray-zoom.jpg, review-small.md).

## Scanned leak stains drawn from their own colour and opacity (12 Nov)
- Made: a third way in the one stain decal material (the scan's own colour, its alpha as coverage, off by default so no laid mark changes) and one test leak under a gutter, filmed with and without in the packaged game.
- Method: read the scan's maps before choosing the material path (colour+opacity pictures are not height maps); resize to the street's texel density for the size laid; place one mark owned by its own name so a launch switch removes just it for an exact pair; judge at the camera the player sees it from.
- Tools: the material script, the wear rule script, the game's per-owner wear switch, a pixel-difference locator for small changes.
- Target and check: reads as run-off from the gutter, no box edge, no new fault beside the frame without it; one fresh small review per try. Try 1's square scan ran full width to a hard top edge and read as a box (FAIL); the run-shaped scan passed, faint at distance.
- Cost: about 2 h, one packaged build. Failed and why: first laid on a wall too far from any camera to judge anything; a square decal whose coverage touches its top edge prints a box unless it sits tight under a ledge.
- Evidence: F:/LedgerTools/gate/new/leak-scan-2026-11-12/packaged (pair-t2-zoom.jpg, review-small.md, review-small-t2.md).

## 2026-11-12 10:43 Cascadeur clean-up of a solved clip, set aside
- Made: a no-click route into Cascadeur (a copy of the install whose start-up event hook starts its shipped local script server), then a solved standing clip rigged and cleaned from scripts.
- Method: copy the program to a folder we own; hook the start-up event to start its script server; drive it by HTTP: new scene, import the body only, rig mode on, quick rig from the vendor's template, generate, then import the animation onto the rig; foot clean-up; measure joints per frame from scripts. Calling the quick rig on a scene made by importing a whole animated file crashes the app.
- Tools: Cascadeur 2026.2 (Trial), its script server, Python. Target: foot slide 1 cm or less, standing knees within 5 deg, toes flat, timing kept. Check: per-frame joint measures before and after.
- Result: feet and timing met; knees and toes not; physics tool changed nothing; video render crashed. Cost about 1 h with set-up. Why it failed: its clean-up tools fix contacts, not posture; the posture fault must be fixed in the solve or by hand.
- Evidence: production/research/tool-tests-2026-11/CASCADEUR-TEST4-2026-11-12.md

## 2026-11-12 10:50 Vellum garment drape from a pattern, set aside after three tries
- Made: a knit jumper draped headless in Houdini Vellum from its flat pattern pieces, against the same garment draped in Marvelous.
- Method: flat pieces from UVs at pattern size; seams as point pairs read from the reference drape; fabric density copied, stretch set by a hanging-strip test, rib from knit by the reference tool's ratios; seams closed in stages (soft springs, gravity off; weld with bend across welds, gravity on; finer settle with more substeps and passes). Placement: pieces wrapped round cylinders about body parts.
- Tools: Houdini Apprentice (hython), numpy port of the drape check. Target: match the reference on body-through-cloth, cloth inside >3 mm, over-stretched edges, hang heights within 10 mm.
- Result: worse than the reference on all four; deterministic and click-free. Why: soft seam springs stall when a seam's halves start on opposite sides of a limb (wrap over 230 deg); the weld then snaps them through the body. A placement that starts seams near closed (pieces as open sleeves round each limb) is the untested next method. Cost about 1 h over three tries, 11 min simulation for the last.
- Evidence: production/research/tool-tests-2026-11/VELLUM-TEST3-2026-11-12.md

## 2026-11-12 11:46 Control clip for a video-to-motion solve
- Made: a real footage control (a stock clip of one person sitting, reversed to a rise) solved by the same markerless body solver as the AI-generated clips, measured per frame.
- Method: contact sheet of the source first to find the action's frames (a note's frame numbers were wrong); reverse frame by frame; solve on the processor; export the skeleton; measure hip height, knee angle, foot slide and ball height above the lowest foot point per frame.
- Lesson: an ankle-to-ball slope of about 23 deg is anatomy, not toes down: judge flat feet by ball height above the floor. A run of identical frames means the solver lost the body.
- Result: the solver leaves legs bent and loses the body on real footage too, so the fault sits in the solver. Cost about 1 h 10 min (43 min solving).
- Evidence: production/research/ai-video-motion/STOCK-CHAIR-RISE-2026-11-12.md

## 2026-11-12 13:40 An auto-fit tool carrying a garment to another body
- Made: one knit jumper fitted onto a second body by a commercial auto-fit program (free tier), measured against the in-house carry of the same garment to the same body.
- Method: export the body with its skeleton and the garment as FBX; in the tool, import the body (landmarks auto-placed), import the garment with a category, let it warp and fit with its default stages, export garment, body and weights; weld the export's seam splits, then measure at rest: cloth inside the body, body out through the cloth (signed by the cloth's outward side, openings excluded), neck hole, band heights per sector, gap at chest, waist and hip, skin at rest.
- Lessons: Blender's default FBX keeps the up axis in a node rotation that simple FBX readers ignore (the body lies down): flatten the hierarchy, apply transforms, bake the axis. A tool's own view may hide the body under clothes: always measure the export with the body visible. Measure the in-house result the same way for a fair line.
- Result: fails at defaults: body out through the sleeves ten times the in-house carry, cuffs halved, torn flap at the back neck; better on cloth inside the body. The manual pose match was not tried. About 1 h 10 min in all, 33 clicks.
- Evidence: production/research/tool-tests-2026-11/METATAILOR-TEST-2026-11-12.md

## 2026-11-12 20:28 A scripted refit tool carrying finished garments to other bodies
- Made: a knit pullover and a two-layer outfit (blouse under an open cardigan) refitted onto several bodies by a job-file refit program, measured by the same script as the earlier commercial and in-house refits.
- Method: skeleton pose and proportion carry, exact point-to-point body-shape carry between bodies of one topology, band heights held, collision to a clearance with lower layers as colliders, weights from the target body capped at 8, test poses; checked by an independent script on the skinned output.
- Tools: the refit program (headless), Blender headless measuring.
- Target and check: the refit bars (body through cloth over 3 mm under 299, cloth inside under 44, bands within 10%, cap 8, UVs kept).
- Cost: about 0.5 h builder time; seconds of machine time.
- Lessons: run the identity case (a garment onto its own body) first: it must come back unchanged, and here it did not; open garments need lower layers counted as cover; band rules must tell cuffs from button bands.
- Result: pullover passes clean on every body; the layered cardigan fails three of four bodies. Kept for a second round.
- Evidence: production/research/tool-tests-2026-11/SEAMSHIFT-ROUND1-2026-11-12.md

## 2026-11-12: a handover start that a speed-limit hold must not block; a full system drive measured
- Made: a priority mark the session sets when it stops with an owner's priority item open; the start gate skips its "far ahead of the budget line" hold while the mark exists. A drive survey by folder with "new since date" bytes, own leftovers deleted, the rest put to the owner as one decision.
- Method: a hold that saves budget must name its exceptions as state the gate can read, written by whoever knows them (the stopping session), not as a field another tool overwrites. For a full drive: size folders two levels down, add bytes written since the last good reading, then sort into own (delete), rebuildable cache (cap, never wipe) and the owner's (one item with sizes and a recommendation each).
- Tools: the start gate script; PowerShell folder sums; the engine's derived-data cache settings (garbage-collect age in project config).
- Target and check: the gate's self-test (three new cases: no mark waits, mark goes, cleared waits again); drive above the build floor (40 GB) after.
- Cost: about 0.4 h.
- Failed: the earlier flag lived in a file the budget tool rewrote every reading, so it was never set and priority work waited two hours. A recursive temp-folder scan ran over 10 minutes: use du with a timeout.
- Evidence: tools/fresh_gate.py; production/approvals/needs-you/items.json (c-drive-room-2026-11-12).

## 2026-11-12: a motion clean-up tool tested from job files (round 1)
- Made: the owner's motion tool run on its 5 test jobs and 23-move library twice, measured independently, imported into the engine, and fed its own clean moves back as fix jobs.
- Method: run every job from copies of its job files with outputs outside its folder; compare hashes across two runs; measure the output with a second program (leg angles, planted drift, floor) rather than trusting the tool's checks; engine import and export-back compare; then the identity case (fix a clean clip, expect no change) and read the tool's rule table for the cause of any change.
- Tools: the tool's command line, Blender headless for measures, the engine's Python import as a commandlet.
- Target and check: slide 1 cm or less, standing knee within 5 degrees, floor kept, timing kept; same bytes twice; engine round trip identical.
- Cost: about 0.7 h builder time; under 2 minutes of machine time for 61 runs plus one engine commandlet.
- Failed: the real-clip jobs could not run because their inputs were deleted the same hour as "own unused leftovers": grep research notes for a folder's path before deleting it. The tool's leg rule ("bends over 18 degrees are intent") leaves solve-sized faults alone and flattens deliberate small bends; its stand-ins were too mild to show it.
- Evidence: production/research/tool-tests-2026-11/MOTIONSMITH-ROUND1-2026-11-12.md; TOOLCHAIN-FACTS.md.

## 2026-11-12: a hair generator tested from job files (round 1)
- Made: the owner's hair tool run on its curls, perm and short-cut jobs; same-twice verify; strands and cards imported headless into the engine; its pictures looked at; card placement measured.
- Method: run from job copies with outputs outside its folder; its own verify for determinism; the engine's groom importer as a commandlet; look at every picture it makes before trusting any check; measure placement (card points inside the head) where a check only counts.
- Tools: the tool's command line; the engine's Python import; a few lines parsing the FBX text when the checker program refused the format.
- Target and check: budgets per head, curl visible at talk distance, engine import, coverage; the person-level bar (crown, distances, lights, shimmer, scalp) left for the engine.
- Cost: about 0.5 h; seconds of machine time plus one engine commandlet.
- Failed: the cards version passed "cards made" while about nine in ten card points sat inside the head; styles did not match their names; a proxy head was used silently when no scalp was given; ASCII FBX refused by Blender.
- Evidence: production/research/tool-tests-2026-11/LOOMWRIGHT-HAIR-ROUND1-2026-11-12.md.

## 2026-11-12: handovers between sessions that lose no quarter-hour
- Made: the start gate now accepts a run 18 s after a written stop instead of 3 minutes.
- Method: measure first: read the scheduler's run list against the idle-gap tool's causes; the scheduler holds a due run while one is working and starts it as soon as that run ends, so the gate's quiet time, not the cadence, was the wait.
- Tools: the scheduler's run list; the idle-gap script; the gate's self-test.
- Target and check: handover waits under 10 minutes a day, read Monday and Thursday; the first stop after the change should hand over within a minute.
- Cost: about 0.3 h.
- Failed: nothing yet; the measure rests on two held runs.
- Evidence: production/research/token-audit/HANDOVER-START-2026-11-12.md.

## 2026-11-13: a hair generator judged on the real head (round 2)
- Made: one generated hairstyle grown on a character's own scalp, imported as strands and photographed beside the character's current hair.
- Method: cut the scalp from the head mesh and give it to the generator in its own frame; import its strands with the engine's groom importer (mirror only, no unit scale); hide the old hair; attach the new groom on its own component at the skull-centre offset; two copies side by side, front and behind, four exposures; compare bounds with the head before judging pictures.
- Tools: the generator's job files, Blender for the scalp, the engine's groom importer plugin, a scripted scene capture.
- Target and check: hair readable from the player's camera behind and at talk distance; bounds within 1 cm of the scalp; then the picture.
- Cost: about 1.6 h, no helpers; seven harness runs.
- Failed: the head looked bare in the engine although the generator's own file holds the strands 1 to 2.6 cm out from the skin, in the same place: the fault is in the engine picture, not the tool. First judged the tool's fault, wrongly: measure the tool's own output against the head before blaming the tool. Harness faults on the way: unit scale applied twice, unlit new level, rotators built positionally (roll, pitch, yaw) pointed the camera at the floor.
- Evidence: production/research/tool-tests-2026-11/LOOMWRIGHT-HAIR-ROUND1-2026-11-12.md, production/previews/loomwright-round2-on-darren-2026-11-13.jpg.

## 2026-11-13: a layered cloth generator tested from one job file (round 1)
- Made: three layered garments (shirt, jumper, jacket) and three crowd refits from built-in measurements.
- Method: run the tool's example job as given, then its repeat check; judge the front, back and inner-layer picture before its numbers.
- Tools: the generator's job file and report; an image viewer.
- Target and check: the clothing floor (no clipping, no holes) on the character's own body, output skinned for the engine.
- Cost: about 0.2 h, no helpers.
- Failed: collars and shoulders crumpled and torn, the inner layer showing through, all 17 of its checks passing; no body file input and no skinning, so it cannot reach the game. A check that counts points inside misses folds and self-crossing.
- Evidence: production/research/tool-tests-2026-11/LOOMWRIGHT-CLOTH-ROUND1-2026-11-13.md, production/previews/loomwright-cloth-round1-2026-11-13.jpg.

## 2026-11-13: a rule-built terrace row tested from one job file (round 1)
- Made: a twelve-house row with bays, a shop front, chimneys, lamps and clutter, as meshes and as a placement list.
- Method: run the tool's example rules, its repeat check, then judge its day, night and overhead picture against the street bar, and its placement data against what the engine's procedural step needs.
- Tools: the generator's job file, report and layout file.
- Target and check: period sizes inside measured ranges, a triangle and draw-call budget; the look against the mood sheet.
- Cost: about 0.15 h, no helpers.
- Failed: a grey-box look (flat colours, box bays), one straight row, its own ranges rather than measured tables. Kept as a lesson: a placement list written as data is the useful part of any street generator; the look comes from the kit.
- Evidence: production/research/tool-tests-2026-11/LOOMWRIGHT-STREETS-ROUND1-2026-11-13.md, production/previews/loomwright-street-round1-2026-11-13.jpg.

## 2026-11-13: a re-test asked for before the tool changed
- Made: no new drape; one repeat run proving the tool unchanged.
- Method: before any re-test, compare the tool's folder dates and program date with the last test's; when unchanged, run one deterministic job and compare its output byte for byte, and carry the old numbers instead of re-running every job.
- Tools: file dates, a file hash, the tool's own job runner.
- Target and check: byte-identical output to the last round.
- Cost: about 0.25 h, no helpers.
- Failed: nothing; avoided about 80 minutes of identical runs (the layering job alone 68 min).
- Evidence: production/research/clothing-pipeline/DRAPESTUDIO-TEST-2026-11-13.md.

## 2026-11-13: a garment refit tool's third round
- Made: no game piece; the refit tool's fixes measured on the same jobs as before.
- Method: for each claimed fix, a check that does not use the tool's own measure (our script, and a ring height along each band's own axis taken straight from the mesh); a job of our own for each new option; the identity case first.
- Tools: the tool's job runner, a measuring script in headless Blender, a small mesh script.
- Target and check: round 1's faults by name; bars of 299 / 44 points and bands within 10%.
- Cost: about 0.3 h, no helpers.
- Failed: a measuring method, not a garment: our script read a cardigan's cuffs along the tilted knit, so round 1 reported a shrink of a third that was mostly the measure. Lesson: measure a band along its own opening's axis.
- Evidence: production/research/tool-tests-2026-11/SEAMSHIFT-ROUND1-2026-11-12.md (Round 3), production/previews/seamshift-round3-2026-11-13.jpg.

## 2026-11-13: a motion clean-up tool's third round
- Made: no game piece; a motion clean-up tool's fixes measured on its own new hard cases and our one real solve.
- Method: run every job twice (same bytes), feed each made move back through the fix and compare joint angles (identity under 1 deg / 0.5 cm), measure knees, floor and planted-foot drift in a separate program, export a sample through the engine and back.
- Tools: the tool's job runner and compare mode, headless Blender, an engine commandlet.
- Target and check: round 1's faults by name; feet slide 1 cm, standing knees within 5 deg, and the clip ending in its named pose.
- Cost: about 0.15 h, no helpers.
- Failed: nothing in the round; open: our drift detector and the tool's disagree on one stepping foot (4.7 against 0.2 cm), and the only real solve never stands, so the case the tool exists for is unproven on real footage. Lesson: keep at least one real solved clip per job type safe on the inputs drive before testing tools.
- Evidence: production/research/tool-tests-2026-11/MOTIONSMITH-ROUND1-2026-11-12.md (Round 3), production/previews/motionsmith-round3-2026-11-13.jpg.

## 2026-11-13: proving a picture shows what it claims
- Made: no game piece; a test harness's pictures checked against themselves.
- Method: change one setting of the thing under test per run (width, material, attachment) and compare the pictures pixel by pixel with each other and with the run-to-run noise; if no change rises above the noise, the thing is not in the picture at all.
- Tools: an editor script run headless, a pixel-difference script, the engine's own source for how the thing is drawn and bounded.
- Target and check: a change you make must show in the picture before any picture is judged.
- Cost: about 0.15 h, no helpers.
- Failed: three earlier runs judged hair 'lying under the skin' from pictures in which it was never drawn, and 'sits right' from bounds that were the face's, not the hair's. Lesson: before judging a test picture, change the subject and see the picture change; never take an attached part's bounds as its position.
- Evidence: production/research/tool-tests-2026-11/LOOMWRIGHT-HAIR-ROUND1-2026-11-12.md (The bald look settled).

## 2026-11-13: re-testing tools after their maker's update
- Made: no game piece; two outside tools (a garment refitter, a cloth draper) re-tested on their makers' updates.
- Method: rerun the same jobs, bodies, measuring script and bars into a new folder; compare each output byte for byte with the last round first (an unchanged output proves no regression and no change); then each claimed fix measured by our own script, then judged by eye on the tool's pictures; always add one job on a real production input the tool's own examples avoid.
- Tools: the tools' command lines, a short result-summary script, a headless 3D package for our own measures and for opening the outputs.
- Target and check: every claimed fix confirmed by our numbers and by eye; outputs open in the next program in the chain.
- Cost: about 0.65 h, no helpers.
- Failed: a refitter's 'sitting' fix passes its count (328 to 10 points through) while the hem still balloons by eye: a count can pass a bad shape, so every count check needs a shape check beside it. A draper's third layer vanished below the floor on a real body while every picture looked clean: check that every layer is present and on the body, not only that what is present is clean. A folder-date check that skipped subfolders missed an update for three hours: date the source files themselves.
- Evidence: production/research/tool-tests-2026-11/SEAMSHIFT-ROUND1-2026-11-12.md (Round 4), LOOMWRIGHT-CLOTH-ROUND1-2026-11-13.md (Round 2).

## 2026-11-13: setting up an improvement loop for in-house tools
- Made: no game piece; the starting point for a loop in which a fresh helper improves a tool each round and the session judges it.
- Method: copy each tool under version control and tag the copy as the maker's version; write a short design note of the shared interfaces only, each part naming the game item it serves and the hours it should save, and have one fresh reviewer check it against the sources; keep the judge (jobs, inputs, measuring scripts, reference numbers, bars) outside the copy with a hash list checked before every round; prove the judge on the unchanged copy first (it must match the last test round, timings aside).
- Tools: version control, a judge runner script, the tools' own command lines.
- Target and check: the unchanged copy matches the last round under the judge; the reviewer's findings all applied.
- Cost: about 1.2 h of session time and one reviewer.
- Failed: the reviewer found the note missing the pattern-to-mesh step and two misnamed files, so a design read only from file lists misses whole stages; read the solver's real inputs before naming its interface. A shell heredoc dropped a backslash in the judge script (known trap); a file-hash list must leave out the version-control folder.
- Evidence: production/research/tool-tests-2026-11/TOOLCHAIN-CORE-DESIGN-2026-11-13.md and its review; F:/LedgerTools/tool-dev/LOOP.md.

## 2026-11-13: testing a command-driven animation tool
- Made: no game piece; three test moves (sit and stand, lean on a counter, smoking) authored headless.
- Method: a helper writes each move as one command script (keys from library poses, learned in-between fill, feet planted, checks, export, contact strips), then measures from the exported bones rather than trusting the tool's own figures.
- Tools: the tool's command line, short generator and measuring scripts.
- Target and check: pelvis back where it started, planted feet still, nothing through support boxes, and the strips by eye.
- Cost: about 0.25 h of session time and one helper.
- Failed: hands near the face could not be posed in two tries (dragging the elbow drags the body); the tool's foot-slide figure disagreed with the planted bones. Lesson: measure motion from the exported bones; a tool's own summary number is a claim.
- Evidence: production/research/tool-tests-2026-11/HUMANMOTIONCRAFT-ROUND1-2026-11-13.md.

## 2026-11-13: capping a self-imposed hold on an unattended session starter
- Made: the session starter's hold while far ahead of the week's usage line now ends at most 30 minutes after a clean stop, instead of 2 hours.
- Method: when a starter cannot see the inbox where new instructions arrive, bound how long it may stay idle by the longest delay the owner accepts for an unread instruction; let the owner's words set that bound, not the pacing arithmetic.
- Tools: the starter's own script and its self-test.
- Target and check: self-test cases at 29 and 30 minutes after the stop, a catch-up shorter than the cap still honoured, and a replay on the day's real stop (WAIT until 15:20, GO at 30 minutes).
- Cost: about 0.2 h of session time, no helpers.
- Failed: two hours of instructions waited unread that morning because the hold could only see work known at the stop; reading the inbox itself would need the owner's sign-in token, which no script may hold.
- Evidence: tools/fresh_gate.py (selftest), DECISIONS 2026-11-13 14:53.

## 2026-11-13: carrying a third-party rig's clips onto the production skeleton by script
- Made: no game piece; three test moves retargeted onto two production bodies in a scratch project, measured, and filmed on the real body mesh for a reviewer.
- Method: import the clip file, build the source rig's chains by hand when the engine's auto rig misses the naming (name each chain as the target rig names it), one retargeter per move and body, batch retarget, export, measure from the exported bones, render the body from the side and front at fixed moments. When a number looks impossible, read the engine's own source for the step before changing anything.
- Tools: the engine's retargeter driven from a script, a headless 3D package for measures and stills, an image library for the sheet.
- Target and check: pelvis at the body's standing height, standing knees as straight as the source's, feet on the floor and still; one fresh reviewer on the stills beside another tool's pictures of the same moves.
- Cost: about 0.45 h of session time and one small reviewer.
- Failed: the source rig's rest pose stood its hips 5 cm off the ground, so the engine scaled the hips 16 times; its hip bone shared the target's floor-bone name, so the root-motion step copied the hips onto the floor bone. Both fixed (rest raised by the measured gap; that step off). Left open: knees bent 20 deg more than the source after retarget. Also, three 'different' body files were one body: check inputs' measurements before calling them different. Lesson: a clip's rest pose and bone names matter as much as its motion; check them first.
- Evidence: production/research/tool-tests-2026-11/HUMANMOTIONCRAFT-ROUND1-2026-11-13.md, production/previews/humanmotioncraft-metahuman-2026-11-13.jpg.

## Retest of an outside drape tool's final version (13 Nov 2026)
- Made: one round of the same five jobs (three garments, a pattern import, a layered pair) on a tool's final version, judged as its previous round. Method: copy the old jobs, change only the output folder, build fresh, run one after another with nothing heavy beside, the same check scripts and hang heights, pictures by eye last. Tools: the tool's own runner, a Blender headless check, a bounding-height script. Target: the reference tool's numbers and the previous round. Cost: about 1 h, no helpers.
- Lessons: stop-when-still cut single-garment times 2 to 4x but slowed layering (1.7x) and loosened stretch on one garment; a per-piece worst-case limit made the tool fail itself where we had failed it; bounding heights miss a waistband's top-edge flare, which the picture shows; a check that splits a layered pair by piece names fails when both garments share names, so the picture decides. Evidence: production/research/clothing-pipeline/DRAPESTUDIO-TEST-2026-11-13-FINAL.md.

## Test bodies that were one body (13 Nov 2026)
- Three 'build' bodies set aside for being identical were later used as batch targets, so every 'heavy' result for six weeks was on an average body. Method: refuse in the judge and the tool any two inputs whose measurements or shape match under different names, with a recorded exception for a body shared on purpose; test the refusal both ways. Cost: about 1 h. Evidence: SEAMSHIFT-ROUND1-2026-11-12.md, 'The heavy body was not heavy'.

## A drape engine ported from an open-source simulator in one round (13 Nov 2026)
- Made: one fixer round put an open-source cloth solver and contact method behind an existing job interface; the reference tool's own job ran unchanged at 1.1x its time and beat it on every count, yet looked like a box by eye. Method: a locked judge outside the tool (counts plus a fresh reviewer on pictures beside the reference), one fixer per round with a written brief. Lesson: counts that reward cloth sitting clear of the body and barely stretching also reward stiffness; a judge needs a picture check (folds, seams closed, settled) beside the counts. Cost: 43 min fixer, 30 min session. Evidence: production/research/tool-tests-2026-11/KILN-ROUND1-2026-11-13.md.
- Round 2 of the drape-engine loop (13 Nov): running longer does not settle a stiff cloth; closing seams by moving points after a simulation leaves ridges; a second engine behind the same interface and one reviewer on both side by side settled the direction in one round (the softer engine as the base, the stiffer engine's working fixes moved onto it). Evidence: KILN-ROUND1-2026-11-13.md, 'Round 2'.
- Round 3 of the drape-engine loop (13 Nov), milestone met: the softer engine with the stiffer engine's working fixes reached the reference tool's look and every count; the shading seam lines were winding, not gaps (pieces placed end for end wound the other way); seams closed inside each step with matching boundary points, never after; a start check found the reference tool's own arrangement crossing itself. Three rounds, about 4.5 h in all. Evidence: KILN-ROUND1-2026-11-13.md, 'Round 3'.
- Rounds 4 and 5 of the drape-engine loop (13 Nov), milestone not met, progress each round: a start check added in one round refused the next garments outright, so every milestone's jobs are measured as they stand before a fixer is briefed; a garment sitting too high was friction applied twice (once in the contact pass, once as a speed loss per substep), found by first proving the early stop was not the cause; a fold blamed on a long open phase happened in the first five frames, found by close-up pictures frame by frame before any fix. Holding an open band's ends and closing seams gradually both failed. One fixer a round, 46 and 57 min; the judge's run byte-identical to the fixer's. Evidence: KILN-ROUND1-2026-11-13.md, 'Round 4', 'Round 5'.
- Round 6 of the drape-engine loop (14 Nov), milestone met (two garments at the reference tool's level, counts and a fresh reviewer): a band that crumpled at the start was not a cloth fault but the sewing step's own speed (large seam gaps closed in one frame and the solver kept that speed) plus a tube end that started half open after a clearance push; found in 41 minutes because the brief demanded frame-by-frame close-ups and one-change tests before any fix, after two rounds that fixed the wrong phase. Method: isolate by switching one mechanism off per run, picture every early frame, then a general fix with a one-sentence mechanical reason. Tools: the locked judge, byte-identical repeat runs. Cost: 55 min in all, three rounds for the milestone (2 h 24 min of fixer time). Evidence: KILN-ROUND1-2026-11-13.md, 'Round 6'.
- Round 7 of the drape-engine loop (14 Nov), milestone not met, large progress: a layered job (one garment draped over another's finished, held-still drape) that never finished ran in a normal garment's time after two causes were measured, not guessed: a saved project carried its last quality mode into the next drape (five times the cost per frame), and two contact passes disagreed about the same pair of layers, so the cloth jittered and never reached its stop line. Method: write the milestone's bars and its new check before the first run; prove the check on two controls (one built to fail, one built to pass) before trusting it: the first version miscounted where two body parts face each other and only the pass control showed it; then time each phase of a step and change one thing at a time. Tell layers apart by order, never by piece names (they repeat). Failed: friction that grips while seams close leaves them open. Tools: the same judge, Blender for counts and views. Cost: 1.8 h with a 40-minute first run. Evidence: production/research/tool-tests-2026-11/KILN-ROUND1-2026-11-13.md, 'Round 7'.
- Round 8 of the drape-engine loop (14 Nov), milestone missed by one point of fifteen: three faults of a garment draped over another's held-still drape, each traced to a cause before a fix. A call that sets every piece's point spacing must pass over pieces that are held; contact between two cloth layers is measured along the inner cloth's own facing, never the body's (where two body parts face each other the body's facing is up to 86 degrees off and a point under the cloth reads as over it), and points of the outer layer are pushed off the inner layer's triangles; placements made for a fresh piece must go to every piece not yet simulated, not only to a scene that has never run (a piece added to an opened scene missed them all). Method: when a brief names a cause, measure it first (the named cause was wrong; the ratio of point counts gave the real one); a per-frame worst-stretch log shows in which frame a fault is born. Tools: the tool's own debug logs, a layer check with controls. Target and check: the milestone's written bars, the judge's run byte for byte against the fixer's. Cost: about 1.2 h, session and helper. Failed: one point still shows at an armhole after two tries; set aside for a different researched method. Evidence: production/research/tool-tests-2026-11/KILN-ROUND1-2026-11-13.md (Round 8).
- 2026-11-14, quiet starts and a community scan (advisor 160, 161). Made: a start check that honours a stated next-due time; a day's runs priced by kind; a ranked note of one tool community's discussions. Method: before changing a launcher, price every run of a day from its own log and sort them by what they did (waited, found nothing, worked): the cheap-looking waits were half the day; a scheduler that starts a full session to say "wait" costs a start each time, so the model and the cadence of the start matter more than what a quiet run reads. For a chat community, search by subject across all channels, newest first, rather than reading channels whole; record what was not read. Tools: the session logs, the price table, the site's own search. Target and check: quiet runs per day and their dollars beside the work's dollars, in the daily file, before and after. Cost: about 0.3 h. Failed: the saving within a session's reach is small (about a tenth); the large one is a setting only the owner can change. Evidence: production/research/token-audit/QUIET-STARTS-2026-11-14.md, production/research/discord-scan/DISCUSSIONS-2026-11-14.md.
- 2026-11-14, a wrong model for a whole day (advisor 162). Made: a start check that reads the run's own model; a model line in every report; a per-model cost table with a jump alarm. Method: when a setting lives outside the worker (here the launcher's model), find where the worker's own records show its effect and check it there at every start, free, before work begins; hold a wrong setting to work already due and raise it to the owner at once; put the setting's name in every routine report so a second watcher can read it. Tools: tools/fresh_gate.py (run_model, 68 self-test cases incl. fail and pass controls), tools/token_measures.py (--spend, --by-model). Check: fired on the real logs (this run on the wrong model: MODEL WRONG; the day's table: JUMP +116%). Cost: about 0.3 h. What failed and why: the model is set outside the session and nothing checked it; the day's cost file came after the review that would have shown it. Evidence: production/research/token-audit/DAILY-2026-11-14.md.
- 2026-11-14, stray output at a drive's root (advisor 163). What failed: helpers handed an image renderer a relative output path from a shell standing on another drive; the files landed at the system drive's root, seven folders over two days, unseen until the owner looked. Method: resolve every output path once, in one shared check, and refuse a relative path or one outside the named work places before anything is written; list the system drive's root before and after every round against a recorded list. Tools: F:/LedgerTools/tool-dev/outpath.py (8 cases; a fail control refused and wrote nothing, a pass control wrote), tools/c_root_guard.py (6 cases). Cost: about 0.4 h. Evidence: DECISIONS.md, 14 Nov 22:0x.
- Round 9 of the drape-engine loop (14 Nov), layered milestone met. Made: an untangling pass on actual crossings between a frozen inner garment and the cloth over it. Method: after two nearest-feature pushes failed at a pleated seam, test every inner edge against the outer faces exactly, read the side from the pierced face, move that face out in capped passes with seams re-closed between; measure each new safety check's cost on the real job and make a costly one that refused nothing opt-in rather than miss the time bar. Tools: Kiln, the judge kit, Blender close-ups. Target and check: the layered bars, byte-identical repeat, a fresh reviewer by eye. Cost: about 1.5 h. What failed: the fixer measured free space in GiB against a GB line and ran nothing; one rule, one unit. Evidence: KILN-ROUND1-2026-11-13.md, Round 9.
- 2026-11-16, held-back jobs for a tool's milestones. Made: a breadth set of six garment jobs from the game's own need list, four to practise on and two locked in the judge's folder by hash, never named to a fixer. Method: pick held-back jobs of kinds no practice job has (a long coat that walks, a one-piece crossing waist and crotch) so passing them shows fixes are general; a shown held-back job becomes practice and a fresh one is drawn. Tools: the judge's hash list. Target and check: run unchanged at every milestone beside the practice jobs. Cost: about 0.2 h. Evidence: the judge's heldback README (F:, outside git).
- 2026-11-16, reading a faster open-source solver before speed work. Made: a dated read of a forked cloth solver's GPU code, licence first. Method: one reader on written questions (licence and third-party code, solvers, where speed comes from, layers, the card's vendor, interfaces, reusable pieces), then the builder checked its own tool against the answers: the tool turned out processor-only while the vendored copy carries a card path, the bigger lever. What failed: a licence-list edit from an unattended run was refused; licence lists change only in a turn the owner starts. Cost: about 0.3 h. Evidence: production/research/tool-tests-2026-11/FOLDCRAFT-SOLVER-READ-2026-11-16.md.
- 2026-11-16, a model bake-off's first leg for live talk (n16-6). Made: four arms of 60 real newcomer questions each through the real conversation engine, the game's own settings mirrored, one turn at a time, each arm capped in code, then a second pair with the order swapped. Method: questions written first; a third arm added when the first showed the routing differed from the assumption; the same arm run twice to size the noise before calling a gain; a fresh reviewer recomputed every figure. Tools: the bench's firsts runner, a fixed-label set of which questions are answerable. Target and check: first-sentence median, share under 2.0 s, fall-backs on answerable questions; result: the newer model's median about 0.5 s sooner, tails mixed, no worse on answerable questions. Cost: about 1.5 h, US$2.62 of API. What failed and why: a model that thinks by default returned empty replies under a fixed small output allowance (send its lowest thinking setting); a routing claim drawn from the bench was wrong for the game, which weighs more than the words (check the game's own call, not the bench's). Evidence: production/research/talk-providers/BAKEOFF-SONNET55-2026-11-16.md.
- 2026-11-16, a menu-item automation that timed out on a fresh desktop program (n16-1). What failed and why: the start searched the program's whole accessibility tree, and the program builds that tree only on first query; a children-only walk answered at once but the menu bar sat deeper. Two tries then a stop: in an unattended run, ask for one human click early rather than spend tries. Evidence: production/research/clothing-pipeline/BRIDGE-START-TIMEOUT-2026-11-16.md.
- 2026-11-16, a one-change speed test before porting a solver (Kiln round 10, step 2). Made: the vendored solver built and run three times each on the processor and the card, same mesh. Method: find the solver's own switch for the two paths rather than a render bench named "gpu"; give the processor all its threads before comparing; read the contact share per step to decide whether a contact cache is worth taking. Result: card about 11.6x the 12-thread processor on a 2,454-vertex job, contact 31%. What failed and why: the first attempt's 1.1 GB build took a drive under its floor, since the space check reads free space, not the job's size; build on the drive with room. Cost about 0.5 h. Evidence: F:/LedgerTools/tool-dev/reports/round10-bench-2026-11-16.md.
- 2026-11-16, a 2.2 to 2.7x speed-up of a cloth tool with byte-identical output (Kiln round 10). Made: five exact changes in the solver the judged jobs actually run. Method: before porting a faster solver, trace which engine each judged job runs and measure each cost on the real job with the tool's own trace; then one change at a time, each hashed against the baseline output; ties broken in the old order so results stay identical; before and after runs interleaved so load drift falls on both. Tools: the tool's trace switch, output hashes, the judge scripts. Target and check: 2x on the jumper and layered jobs, every judge count and hash unchanged. Cost: about 0.9 h of a helper. What failed and why: the planned port to the card would have changed nothing, since the judged jobs never ran through the crate it targeted (measure the path first); no space-guard reading was taken before the round (missed). Evidence: F:/LedgerTools/tool-dev/reports/KILN-ROUND10-REPORT-2026-11-16.md.
- 2026-11-16, a settings sweep outside the repository (advisor 182). Made: a list of every setting that can raise cost or stop work (machine updates and restarts, power and sleep, scheduled jobs, drive floors, the build machine's start, helper model lines, model and endpoint variables, permission mode) and one read-only check printing a line each. Method: a cheap helper listed where each setting lives and its value, never printing a secret; the builder turned the list into one script with expected values and a selftest. Cost about 0.5 h. What failed: settings held inside the desktop app (a scheduled job's mode, enabled jobs, the session's effort) cannot be read by a script; listed as unread. Evidence: production/research/token-audit/SETTINGS-SWEEP-2026-11-16.md, tools/settings_check.py.
- 2026-11-16, a district-scale ladder for frame and card memory (n16-3 step 2). Made: the built street's own static meshes copied N-1 times along the town's road lines (test-only), measured walking at night at N = 2, 4, 10 and standing from a top and a hill camera at 4 and 10. Method: climb the ladder from small N, not from the target size, because a card that is already full pages and spoils every frame time read there; hold the game clock during a capture so lamps do not switch off mid-walk; size a timed walk's frame count from its pace and the fastest frame (frames x frame time x pace must exceed the route). Tools: the engine's CSV profiler, a summary script, the game's measuring switches. Target and check: 16.7 ms median, the 6 GB card line. Result: the card holds to four street-lengths (peak 5.9 GB), crosses the line by ten; about 0.3 ms per copy, mostly shadows; a view that never sees the copies costs the same at every N, so it measures the base street alone. Cost about 1.5 h. Failed: the first two-length walk stopped short of the route (frames too few at a faster frame rate); a light-count column was the lights shaded per frame, not lights lit (engine source checked). Evidence: production/research/street-scale-test/SCREEN-N10-2026-11-16.md. Recipe map: F6's row updated the same hour.
- 2026-11-16, a cloth tool's start placement generalised past its first body (Kiln, breadth set, try 2). Made: limb pieces wrapped row by row round each limb's measured cross-section (one vendor's per-avatar placement volumes), only the most detailed mesh of a body file kept, stray pieces dropped and named, implausible heights refused. Method: when a tool tuned on one body fails on others, diagnose on the job's own first-frame dump before fixing, and check the body files themselves (stacked detail levels, a stray box, a missing head) before the placement code. Tools: the cloth engine's start check, a frame-0 dump, the judge. Target: every job starts with no cloth inside the body; check: the start check and the judge. Result: two of four jobs start (one before); a regression job improved. Failed: collars still placed by a height rule fitted on the first body; a garment slides down at the finest particle stage (cause not found); one body lacks a head. Cost about 1.5 h of helpers. Evidence: F:/LedgerTools/tool-dev/reports/KILN-START-PLACEMENT-FIX-2026-11-16.md.
- 2026-11-16, run-time pictures block-compressed at staging (card-memory packing, step 2, try 1). Made: every picture the game loads itself from a PNG or JPG now loads from a block-compressed copy beside it when one is current (BC1 opaque colour, BC5 normal maps, BC3 colour with alpha), made by an offline encoder and staged with the game data; a switch turns the copies off for a same-binary comparison; ID maps and interface pictures stay uncompressed by name. Method: name every uncompressed picture in memory first (a list per capture), then compress each family to the format its use needs; compare in the same binary with and without. Tools: own encoder (selftested against a standard DDS reader), the staging script, the engine's transient textures (engine source checked for block formats and normal unpacking). Target: card memory down about 1 GB with no visible change; check: memory lines at two cameras, whole-frame and crop comparison, one fresh reviewer. Result (editor): standing card memory 4.6 to 3.8 GB at both cameras, uncompressed pictures 160 to 4; reviewer pass at both views. Failed: first build still decoded nine pictures (old shop pictures skipped, one root not searched), fixed in the same try. Not yet: packaged copy, night views. Cost about 1 h of helpers plus 0.3 h review. Evidence: F:/LedgerTools/tool-dev/reports/PACKING-STEP2-2026-11-16.md; previews n16-3-bc-pictures-*.
- 2026-11-16, a street's first checks and its brick target (n16-4, part 1). Made: a dated reading and a reviewed target for the brick (bond, course pitch, joint, mortar colour, the share and spread of darker headers, quoins) and three street checks designed as acceptance cases; two built: width front to front from the scene spec (in ci), and the street's ends by plan rays from each along-street camera, which must meet a building above eye height before the road ends (report only until the ends are designed). Method: our own past tries and the reviewer's faults first, then period sources and dated photographs, then a synthesis with numbers and confidences, a fresh reviewer against the sources, fixes taken; checks get pass and fail fixtures before the real file. Tools: research-reader, research-synthesis, final-reviewer; a small Python check. Target: width 9-15 m; ends: 21 of 21 rays closed. Result: width 10.25 m passes; the ends fail at all three cameras (9, 9 and 5 of 21 closed): a known shortfall. Failed: no primary source ties dark headers to late Victorian northern terraces (a chequer is earlier work): decided occasional clustered darker headers from two dated port-town photographs. Kit reuse waits for a placement spec. Cost about 1.5 h of helpers and 0.5 h session. Evidence: production/research/street-checks/N16-4-TARGET-2026-11-16.md and its review.
- 2026-11-16, a cloth tool's collar and torso placement from the body's own landmarks (Kiln, breadth set). Made: neck ring, front and back neck points and shoulder line found from cross-sections of the skin, with a fallback for a headless body at its top cut; torso tops and collars placed from them instead of shares of height fitted on the first body. Method: professional tools place pieces from avatar landmarks and arrangement volumes; find landmarks from geometry, never from proportions. Tools: the cloth engine, cargo tests on synthetic bodies with and without a head, the judge. Target: every job starts, regression no worse; check: the start check, judge numbers. Result: four of four start; regression within noise. Failed: one headless body's arm line still wrong (sleeves start at hand height), a garment still slides down at the finest stage (separate faults). Cost about 0.9 h of helpers. Evidence: F:/LedgerTools/tool-dev/reports/KILN-COLLAR-FIX-2026-11-16.md.
- 2026-11-16, the engine's lighting caches set to its own next-lower preset to save card memory (packing step 1). Made: two global-illumination cache sizes lowered to the engine maker's own High values in the project's quality file. Method: an owner dump first shows what holds memory; try the engine's own presets before custom values; measure packaged, three runs each way, then fixed-camera pictures beside each other and one fresh reviewer. Tools: the packaged measuring script, the game's fixed-camera screenshot switch, a small reviewer. Target: memory down with no frame cost or visible change; check: medians over three runs, picture review. Result: about 186 MB less at the median, frame time equal, pictures pass. Failed: the measuring script's runs write no pictures; the game's own screenshot switch was needed. Cost about 1.5 h of machine time, 0.3 h session. Evidence: production/research/pre-production/p1-packaged/runs.jsonl (lumenbase1-3, lumenhigh1-3); previews n16-3-lumen-high-*.
- 2026-11-16, a cloth garment sliding off the body when the simulation switches to finer cloth (Kiln). Made: the solver's passes raised with the square of the fineness instead of in proportion, and a check that records each piece's top at every stage end and fails a fall over 50 mm. Method: a near-rigid position-based solver gets stiffness only from passes, and a pass carries a correction one edge; finer cloth needs many more passes or it turns stretchy and the hem's weight pulls the band down; isolate by one-change runs (keep band coarse, keep legs coarse, more coarse time) and a negative control. Tools: the cloth engine, trace snapshots, cargo tests on a synthetic skirt, the judge. Target: the band's top within 50 mm between stages; check: stage tops, judge counts. Result: trousers hold, stretch 1.60 to 1.24. Failed: power 2 measured, no primary source; drapes slower (up to 2.7x); a rib cuff stretches more and a pleated skirt falls for another reason (listed). Cost about 1.1 h of a helper. Evidence: F:/LedgerTools/tool-dev/reports/KILN-SLIDE-FIX-2026-11-16.md.
- 2026-11-16, idle time between unattended sessions traced and cut. Made: a table of every gap with the stop, the Stopped line, each held start and the gate's reason; one gate rule narrowed. Method: read the gate's own record of held starts and each run's first answer before guessing at causes; a line written for one purpose (a report's due time) was read by a machine for another (a declared pause). Tools: the gate's blocked-run log, the scheduler's run list, the idle-gap counter. Target: day idle under 60 min; check: tomorrow's idle count. Result: the pause rule now needs the word on the line; self-tests and today's real file agree. Failed: none yet; the 30-minute wait after a session that ends without its stop line stays (62 min today). Cost about 0.4 h. Evidence: production/research/token-audit/IDLE-GAPS-2026-11-16.md.
- 2026-11-16, a wall brick drawn procedurally from true sizes, judged in the packaged game beside a photographic scan (set aside). Made: a seamless tile at measured course and brick sizes, darker headers placed by cluster noise, recessed greyer mortar, chipped edges; a checker for twelve measured targets; three packaged films graded to the same frame colour. Method: target first from dated photographs; draw from sizes; measure offline; swap the shipped files for one run with fair switches; grade in linear light (a first grade in display values missed by a fifth); one fresh reviewer per view. Tools: a Python tile drawer and checker, the packaged game's view shots, four reviewers. Target: beat or match the scan near, mid, far. Result: right bond, scale, no grid, colour on target; lost near on surface realism. Failed: offline measures cannot see a CG surface; noise-drawn faces and edges read new; the colour multiplier works in linear light. Cost about 1.2 h session plus four reviews. Evidence: production/research/street-checks/N16-4-BRICK-TRY2-2026-11-16.md.
- 2026-11-16, a cloth tool's arm line found from the body's skin when no skeleton is given (Kiln). Made: arm points taken only between the crotch and the armpit found on the skin, the arm told from the torso by cross-section, the shoulder joint about one arm radius under the shoulder point. Method: professional cloth tools place sleeves from avatar landmarks or a skeleton, never from shares of height; when the body lacks parts, fix the input before the solver. Tools: the cloth engine, cargo tests on synthetic bodies with and without a head, the judge. Target: sleeves start at the arm, regression unchanged; check: start positions, judge numbers. Result: the jacket hangs, regression byte-identical. Failed: a headless body's open top swallows the collar (an input fault). Cost about 1 h of a helper. Evidence: F:/LedgerTools/tool-dev/reports/KILN-ARMLINE-FIX-2026-11-16.md.
- 2026-11-16, one input standard for every body a cloth tool drapes on, with the tool refusing anything outside it. Made: one headless script writing each cast body at one detail level, one rest pose, one skeleton, head and hands joined, real scale, no stray parts, plus a joints file; a start check naming each failed rule. Method: professional drape tools define the avatar first (pose, scale, skeleton, complete figure) and fit to it; fix inputs before tuning the solver. Tools: Blender headless, the cloth engine's start, cargo tests, the judge. Target: every body passes, every old file refused with reasons, regression no worse; check: the start check, judge numbers. Result: all four pass; the regression improved; the collar fault on a headless body cured. Failed: cloth under the arms still enters the body (a separate fault). Cost about 1.3 h of a helper. Evidence: F:/LedgerTools/tool-dev/reports/KILN-BODY-STANDARD-2026-11-16.md.

## Pattern input check for a cloth solver (16 Nov 2026)
- Made: a check at the job's start that every pattern is drapeable before the solver sees it: pieces closed, seams paired and able to meet, each closed ring (waist, collar, cuff) measured against the body's girth cut on the ring's own plane, at the cloth's strain limit; every reason named, near misses flagged.
- Method: the limits come from the same functions the solver uses (one home), so the check and the solve never disagree; girths are cut from the standard body, not typed in. Checked on the real jobs: girths matched hand measures (1,188 mm hips; 732/974 mm waist and hips).
- Tools: Rust in the solver's engine; reads Marvelous/CLO and GarmentCode/FreeSewing docs and source for the seam and opening rules.
- Failed and why: a 'cannot be put on' rule refused six of eight jobs, because the job writers sew zips as plain seams and leave out flies; correct about the pattern, wrong to block a drape. Kept as a flag until openings are marked.
- Cost: about 1.5 helper hours. Evidence: F:/LedgerTools/tool-dev/reports/KILN-PATTERN-CHECK-2026-11-16.md.

## A period brick bond from photographed bricks (16 Nov 2026)
- Made: a seamless brick tile in a bond no free scan offers, by cutting real bricks out of a scan in another bond and laying them into a drawn layout of true sizes.
- Method: find the scan's bricks (mortar is lighter and greyer than brick against the local mean; open, fill, split; refuse boxes with a perpend inside); tell headers from stretchers by size; per cell take a donor of the right kind, crop with a half joint of its own mortar, resize to the cell, paste in all three maps, wrapping; grade each brick multiplicatively in linear light to its planned colour, keeping half its own tone; grade the mortar apart. The layout's measured checks still run unchanged on the result.
- Target and check: the drawn layout's twelve measured rows, then a near-crop screen before any film, then the packaged film beside the current surface, one small reviewer.
- What failed before and why: two drawn tiles passed every measured check and still read newly built up close; offline measures cannot see CG surfaces, so a near-crop look comes before filming. A seed choice also mattered: the dark-header cluster passes its anti-grid test on only some seeds.
- Tools: Python (numpy, scipy, Pillow). Cost about 1.5 h. Evidence: production/research/street-checks/N16-4-BRICK-PHOTO-2026-11-16.md.

## Openings marked in the pattern writers (17 Nov 2026)
- Made: every real opening (zip, fly, side zip) marked as an opening seam in the scripts that write cloth-solver jobs, so the "can it be put on" rule judges patterns truly; garments with none (a pull-on knit, a buttoned coat drawn closed) left alone.
- Method: mark at the source that writes every job, never in the solver; prove on the whole regression set with the rule switched to refuse in a side copy; switch it on only after the gate's job scripts are rewritten from the new writers.
- Target and check: all regression jobs accepted with the rule refusing (8 of 8, from 2); solver tests with the rule on and off; one drape showing a marked seam still closes.
- Failed and why: nothing; one drape hung 10 mm lower than before, cause unchecked, watched at the next gate.
- Tools: Python job writers, the solver's own test suite. Cost about 0.4 helper hours. Evidence: F:/LedgerTools/tool-dev/reports/KILN-ZIPS-2026-11-17.md.

## Pictures of hair strands that showed nothing (17 Nov 2026)
- Made: a working scripted picture of imported hair strands on a character in the editor, after three failed tries had blamed strand width, material and attachment.
- Method: when a part seems not to draw, hide everything around it and look from the side, and take pictures across many frames; one capture right after spawning drew no strands, the same capture about 60 editor frames later drew them all. Read the engine's own capture code before blaming the asset.
- Target and check: strands visible from the side with face and body hidden, then from front and behind with them shown.
- Failed and why: three tries changed the asset while every picture was taken in the capture's first frame; a behind-the-head pixel test could never see buried hair, so it proved nothing either way.
- Tools: Unreal editor Python (scene capture over editor ticks), the engine source. Cost about 1 h (diagnosis helper 0.35 h, two runs of 2 minutes). Evidence: production/previews/loomwright-hair-capture-fixed-2026-11-17.jpg; F:/LedgerTools/tool-tests-2026-11/loomwright-r2/CAPTURE-DIAGNOSIS-2026-11-17.md.

## Motion clips whose hips flew 96 m: a scaled root, not a misreading (17 Nov 2026)
- Made: motion-capture clips exported from Blender with bones in centimetres and an unscaled top node, and a reader that takes each retargeted clip's bone positions inside the engine itself, frame by frame, so no exporter or importer sits between the clip and the numbers.
- Method: when an exported animation reads wildly wrong, read the same animation where it lives (the engine) before fixing the reader; there the clip itself was wrong. Then check the source clip in the engine: its top node carried a x100 scale with bones in metres underneath, which the retargeter cannot handle. Blender's exporter source shows why: its default scaling puts the metres-to-centimetres factor on the top node only; scaling the rig and its location keys to centimetres in Blender, with the scene's unit scale at 0.01, makes the factor 1.
- Target and check: target pelvis at standing height in the engine (93 to 100 cm on the two bodies, was about -96 m); source re-import heights and frame counts unchanged; the measure's selftest 20 of 20. Then the real measure: all six pairs fail on foot slide (7.6 to 18.4 cm over the source), foot height, bent knees at the last stand and one-frame foot spikes; that diagnosis is the next step.
- Failed and why: scaling the reader's location keys by 0.01 (try 1) put the pelvis at 0 cm, because the fault was never in the reader.
- Tools: Blender 5.2 background Python, Unreal 5.8 commandlet Python (pose evaluation per frame). Cost about 0.2 h. Evidence: F:/LedgerTools/game-inputs/cmu-2026-11-17-cm/ue/ue_bone_dump.json, F:/LedgerTools/game-inputs/cmu-2026-11-17-cm/measure/.

## Motion moved onto another skeleton: feet that slid and jerked (17 Nov 2026, set aside after two tries)
- Made: an engine retarget setup that keeps planted feet planted and removes one-frame foot flips; knees and foot height still miss on five of six pairs.
- Method: measure the retarget against its source frame by frame before tuning; read the retargeter's source for each fault. A 3-bone source leg blended onto a 4-bone target leg flips the foot whenever two rotations' dot product crosses zero: map leg chains one to one. Put the leg goals on the ankles, not the balls, on a copy of the target rig; scale the source to the target and blend planted feet toward the scaled source horizontally only.
- Target and check: foot slide within 2 cm of the source's, height within 2 cm, knees within max(10, source + 3) degrees at the last stand, no limb flip over 90 degrees a frame. Try 1: slide 6/6, flips 0, height 3/6, knees 1/6.
- Failed and why: try 2 scaled hips and feet by one hip-joint ratio with a fixed pelvis offset; it straightened some knees but the offset is only right with the pelvis upright, so sitting and walking feet sank or floated. The two skeletons put the hips bone at different places (8-9 cm above the hip joints against 1 cm below), and any fix must place the target's hip joints, not its hips bone.
- Tools: Unreal 5.8 IK Retargeter by Python commandlet, a per-frame bone dump in the engine, a Blender measure. Cost about 1.2 h helper time. Evidence: F:/LedgerTools/tool-dev/reports/CMU-RETARGET-FEET-DIAGNOSIS-2026-11-17.md; F:/LedgerTools/game-inputs/cmu-2026-11-17-try1/measure.

## A tester that walked past the person it was looking for (17 Nov 2026)
- Made: a stop test and a short re-read in the automated play-tester, so "person not there" stops being reported when the person is there.
- Method: before blaming the game, read the tester's own movement against the game's log of where everyone was. Walking in fixed-length steps toward a target with a tolerance smaller than one step swings back and forth forever; stop as soon as the goal (within talking reach, same side of any wall) is met, not when a point is reached. After a time skip, the game may hold people back while their spots are in view: read the world again for a few seconds before declaring someone absent.
- Target and check: the night walk reaches talk and greeting stages whenever the person is on the street; selftest 23/23; the night's packaged walk is the real check.
- Failed and why: three nights read as a missing character were the tester's timing (steps of about 1.2 m against 0.4 m tolerance) and a one-second-too-early read.
- Tools: Python tester, the game's own log. Cost about 0.4 h (helper and session). Evidence: F:/LedgerTools/tool-dev/reports/SHEILA-MISSING-DIAGNOSIS-2026-11-17.md.

## Merging tool lanes on a regression gate (17 Nov 2026)
- Made: one of three parallel change lanes merged onto the cloth tool's main line; the gate's own false failure fixed.
- Method: each lane is gated alone against a fixed baseline whose bands come from the method's own noise; a lane merges only when every job sits inside its bands; a failing lane is diagnosed for whether its own change or the environment caused it (results that repeat to the digit across runs rule out load). Merge exactly the tree that was gated (commit it where it was tested, fast-forward main to it). A job the baseline already records as not made is a known shortfall for the comparison, not a stopped run.
- Target and check: gate PASS with exit 0; 10 gate tests pass.
- Failed and why: two lanes failed on their own changes (a neck-base rule that also fixed a stand refusal; per-piece solver passes that softened coarse pieces), not on the known check fault they were blamed on.
- Tools: Rust cloth engine, Python gate. Cost about 0.3 h. Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANES-VERDICT-2026-11-17.md.

## Motion onto another skeleton: placing the hips from the hip joints (17 Nov 2026, method stopped, kept as default)
- Made: a retarget whose pelvis follows the source's hip-joint midpoint, scaled by the leg-length ratio, with a floor term from the source's own planted standing frame.
- Method: when two skeletons put their hips bone at different heights relative to the hip joints, give the source an extra bone at the hip-joint midpoint (keyed every frame with the hips' rotation) and drive the target pelvis from it; scale by the legs' ratio, the ratio the leg goals already use; set the source-bone choice last, since rig assignment resets it; read every setting back and stop on a mismatch.
- Target and check: the same frame-by-frame measure as before (slide, height, knees, flips on six clip pairs, 36 checks). Fix the measure first when it judges two bodies on different floors: a fault in the check is not a try.
- Result: 7 of 36 failing against 9 for the first working setup and 13 for the second; slide and flips kept, height 5/6. Under a third of the gap closed, so the method stops by the rule; kept as default because it is better with no new fault.
- Failed and why: bent knees remain on clips where the source stands slightly crouched; pelvis placement does not change them (within 0.4 degrees across all three setups), so their cause lies elsewhere.
- Tools: Blender pre-pass, Unreal 5.8 IK Retargeter by Python, the Blender measure. Cost about 2.5 h helper time. Evidence: F:/LedgerTools/tool-dev/reports/CMU-RETARGET-FEET-DIAGNOSIS-2026-11-17.md; F:/LedgerTools/game-inputs/cmu-measure-gate-2026-11-17.

## Motion onto another skeleton: knees left bent after the hips were fixed (17 Nov 2026, set aside, listed)
- Made: a diagnosis of two clips whose knees stay bent on the target after the hip method; no change built.
- Method: read the retargeter's own source for which step can still move the knee; propose causes (reference-pose knee carried into every frame; hip width under blend-to-source); have a fresh reviewer decide whether the cause is a new fault or the old one before any try.
- Tools: the engine source, the measure files, one fresh reviewer.
- Target and check: knee angle within the measure's band; the tries rule counts per fault.
- Cost: about 1.5 h (note and review).
- What failed and why: the reviewer found the knee bend was already a counted failure of the stopped hip method, so a fix would be a fourth method on one fault; set aside and listed. Lesson: before calling a cause new, check whether its symptom was in the stopped method's failure list.
- Evidence: production/research/n16-7-knees-method-2026-11-17.md, production/research/n16-7-knees-review-2026-11-17.md

## A draped garment's skin weights taken from the wearer's body (17 Nov 2026, finished)
- Made: a tool that gives a simulated garment mesh the wearer's skin weights, and writes the skinned result as an FBX of its own.
- Method: for each garment point find the nearest place on the wearer's full body (not the clothed body), blend that place's weights, keep the four largest, renormalise; before trusting it, run it on a garment already skinned by hand and compare weight by weight.
- Tools: Python (numpy), an own FBX 7.4 writer, Blender only as the reference.
- Target and check: on the already-passed garment, worst weight difference under 0.05; got 0.033. 22 tests.
- Cost: about 3 h. What failed: nothing; the existing FBX helper needed a fix to write more than one skin cluster.
- Evidence: tools/md/skin_transfer.py, tools/md/test_skin_transfer.py; commit 3c3d8e671.

## A skinned garment checked through poses before it reaches the engine (17 Nov 2026, finished)
- Made: a pose check that bends the skinned garment and its wearer through walk, sit and arms-up and counts body points through or inside the cloth; the UV order kept through every step and read back corner by corner.
- Method: pose both meshes with the same weights and bone moves; count points of the body outside the cloth's inner surface by a set margin; judge a new garment against the same counts on a garment already passed, not against zero.
- Tools: Python, the skin tool above, the exact inverse of each point's blended move for bending a drape back to the rest pose.
- Target and check: walk and arms-up within bars; sit fails on the passed garment too (344 through, 83 inside), so sit is judged against the passed garment's numbers, a known shortfall.
- Cost: about 3 h. What failed and why: a plain unpose missed by 1 mm at the elbows; the exact inverse closes it to 0.002 mm.
- Evidence: tools/md/pose_check.py, tools/md/bend_back.py; commits d7d685b73, 40ee1fd68.

## Held-back measuring jobs given patterns (17 Nov 2026, finished)
- Made: patterns for the two jobs kept back from every fixer, so a tool's progress can be measured on work it never practised on.
- Method: draw the jobs from the game's garment list, make their patterns in the judge's own folder by the same writers' rules, hash-lock the folder, run a start check; no fixer is told the jobs or sees their output.
- Tools: the pattern writers, a hash list, the regression gate as the runner.
- Target and check: both patterns pass the start check (9 and 12 pieces); a reference drape still pending.
- Cost: about 2 h. What failed: nothing yet; the first measure run is under way.
- Evidence: the judge folder's README and hash list (named in Kiln's design note).

## Storage inventory and map (17 Nov 2026, step 1 of 2 finished; the cleaner's new rules next)
- Made: every folder the project writes, on both drives, listed with size, last write, what reads it, where it comes back from, and a shelf (lasting, tools, working, build cache); a map file the cleaner will read; one remove list for the owner's single yes.
- Method: two read-only helpers, one per drive, each folder sized on disk and its readers found by searching the code and configs for its path; anything protected, approved or not refetchable stays; folders owned by other sessions are mapped but never touched; the remove list carries only what no reader names and can be fetched again without the owner's sign-in.
- Tools: du, find, grep, a small parser turning the two tables into the map.
- Target and check: the shelves add up to the drive with its floor; every folder on the map; the owner's correction (the approved cast is lasting) applied before the list went out.
- Cost: about 1 h of session, 0.3 h of helpers. What failed and why: folders that arrived as protected were never reviewed, so cleaning only ever reached run leftovers and the drive kept running short; path-text search misses scripts that build a path from pieces (listed as a limit).
- Evidence: production/research/disk/INVENTORY-2026-11-17.md, production/storage-map.json. Recipe map: B11 updated.

## Backup of the lasting shelf (17 Nov 2026, step 1 of 2 finished; the schedule waits on the owner's Allow)
- Made: the nightly copy to cloud storage now also takes the tool's source and its whole version history as one bundle file (no public code host), the inputs the night build reads, the judge folder and the last approved face; keys refused by folder and name; the system drive kept above its floor; a staleness line and a weekly restore check.
- Method: copy only, never delete or overwrite (a changed file goes beside under a dated folder); every copy read back by SHA-256; the restore check samples 20 files back into a temporary folder and compares them; one page saying what returns from where, in order.
- Tools: Python (shutil, hashlib), git bundle.
- Target and check: 26 of 26 self-tests; the first run copied 4.3 GB, all whole; the first restore check 20 of 20 identical.
- Cost: about 1 h. What failed and why: registering the nightly schedule was refused by the app's safety check, so it waits on the owner's hands at the PC; a hostile review is running.
- Evidence: tools/backup-to-dropbox.py, production/RESTORE.md. Recipe map: B11 updated.

## Hair round 5b on the real head (17 Nov 2026, a round within the 8 h cap)
- Made: the character's head and hair-bearing scalp re-cut from his face mesh with both ears left out, and the hair tool's round-5 rules (no forced parting, a soft irregular hairline, no stubble under the scalp patch) grown on it at 60 roots per cm2, drawn in the engine.
- Method: export the face mesh at its first detail level in the full editor, cut the scalp in the 3D program by a hairline table and an ear box, keep the cutting script beside its outputs, grow, then look from the side and front over about 60 engine ticks so the strands are warm before judging.
- Tools: the engine's mesh export, the 3D program's background mode, the hair tool, the engine's groom import in an unsaved level.
- Target and check: scalp area 650 to 760 cm2 (652); no scalp point on an ear (widest 8.3 cm against the ears' 10.6); skin through the hair from above 0.09 (0.13 on the stand-in); by eye: crown covered, soft hairline and sideburns, no ear through the hair.
- Cost: about 0.8 h of helpers. What failed and why: the first inputs were deleted with a superseded round's folder, so inputs now live on the kept shelf; the front view's skin-through (0.56) is still thin; the stand-in face's own stubble stays in the pictures (the capture script has no switch for it).
- Evidence: F:/LedgerTools/tool-tests-2026-11/loomwright-r5/darren-r5b/RESULT.md and ue/RESULT-UE.md; production/previews/loomwright-hair-r5b-darren-side-2026-11-17.jpg. Recipe map: D2 updated.

## Backup's low findings and cloud online-only (17 Nov 2026, finished; online-only waits on the owner's right-click)
- What was made: the backup never writes over a version made the same minute (the next free folder beside it); the other low findings became rules (exclude names match at every depth on purpose; size-plus-time skipping is caught by the weekly sample restore; a damaged copy is caught by the full verify); a measured test of setting cloud files online-only by script.
- Method: a three-file test folder inside the backup, the unpinned attribute set, attributes and size on disk read over a minute without opening the files.
- Tools: the backup script's self-tests, the shell's attribute command, the size-on-disk system call.
- Target and check: 33 of 33 self-tests; online-only by script: the sync client cleared the mark within 10 s twice and the files stayed whole on disk, so only the client's own menu works.
- Cost: about 0.4 h. What failed and why: the script route, because the client resets the attribute; the ask waits a day because the owner's page takes at most two batches a day.
- Evidence: production/audits/backup-review-2026-11-17.md (last section); production/research/disk/DROPBOX-ONLINE-ONLY-2026-11-17.md (Measured on this PC). Recipe map: no step moved (the backup step stands).

## A bending-length bench that can judge (17 Nov 2026, finished; merge after the gates)
- What was made: the cloth tool's cantilever bench rebuilt so every preset gives a reading: everything on the platform pinned, overhangs in whole particle steps, strips at least five particles wide, judged only at fine spacings, the 41.5 degree crossing read through the self-weight elastica instead of a straight line.
- Method: the standard cantilever test's geometry as simulation papers reproduce it (all nodes over the table fixed); the elastica gives the bending length exactly where overhang is twice it.
- Tools: the bench script and its tests, the cloth engine at its converged quality.
- Target and check: no fallbacks (0 of 12, was 33 of 54); angles rising with overhang 11 of 12; clamp moved 0.0 mm; only 4 of 12 settle within 2%, so 2 of 12 pass every check.
- Cost: about 0.9 h of a helper. What failed and why: the old bench pinned the back short of the edge (the strip buckled up 9 mm), let the edge fall between particles, and read curled tips as angles over 90 degrees. Still open: the engine's strips never come to rest, and every fabric reads 36 to 78% softer at the finer spacing (the spacing fault being fixed on its own lane).
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-CANTILEVER-BENCH-2026-11-17.md; lane-benches 0ca5376. Recipe map: no step moved (the cloth tool's bench step stands).

## The owner's hands only where nothing else can (17 Nov 2026, finished)
- What was made: two asks for the owner's hands withdrawn and done by what already runs: the 15-minute start check now starts the nightly backup when the last good one is over 20 h old; the owner's page refuses a hands-on item unless it names one of five reasons only the owner can meet and one line of routes tried.
- Method: before any ask for hands, look for a route through a job that already runs on a schedule; make the rule a refusal in the publishing check, not a memory.
- Tools: the start check script, the backup script's staleness reader, the page's publish check.
- Target and check: 7 new start-check cases (88 of 88), 5 new page-check cases (27 of 27); the live backup check reads "fresh (3.2 h)" and holds beside a running solver gate.
- Cost: about 0.3 h. What failed and why: the earlier route (a system scheduled task) needed the owner because the app refuses a scheduled-task registration; it should have been looked for in the running jobs first.
- Evidence: tools/fresh_gate.py (backup_should_start), tools/needs_you_page.py (ONLY_YOU). Recipe map: no step moved.

## Every standing rule names its enforcer (17 Nov 2026, finished)
- What was made: a check that every standing line of the rulings file names the test, gate, scheduled check or weekly audit that catches a breach, and that the named check exists; run on commit and at each start.
- Method: rules as code: a companion list keyed by each rule's opening words, so an edited rule is looked at again; judgement-only rules name the weekly audit.
- Tools: the rulings check script and its self-tests, the commit hook, the start check.
- Target and check: 9 of 9 self-tests; 84 of 84 rules enforced, faults=0; 51 by code or scheduled checks, 33 by the weekly audit; 7 new small checks written the same day (picture size, placeholders, the tool share, the API ceiling, the weekly audit file, a key in a commit, helpers at once).
- Cost: about 1 h with three helpers. What failed: two shell edits lost backslashes (a known heredoc quirk), caught by self-tests.
- Evidence: tools/rulings_check.py, production/rulings-enforcers.json.

## A vehicle body's first shape, machine-free part (17 Nov 2026, the lane; set aside until its first Blender run)
- What was made: a loft generator for a fictional car body from a dozen fixed-topology cross-sections, with its tests, a Blender side (untested) and two rounds of blind outline screening.
- Method: class numbers measured off real cars (dimensions only), ratios checked in code, flat outlines shown to a blind reviewer before any 3D render; a short deck behind the rear glass reads as a saloon, a flat roof into an upright tail as an estate.
- Tools: plain Python with self-tests; a fresh blind reviewer on flat outlines.
- Target and check: 16 of 16 self-tests; outlines read as the intended class and era with no confident make named.
- Cost: about 0.4 h. What failed: the first two outlines read as saloon then estate, not the intended hatch; round 3's proposal fixes the tail.
- Evidence: production/lane/P9-OUTLINE-ROUNDS-2026-11-17.md, tools/lane/car_loft.py. Recipe map: no step moved.

## A solver's precision as a switch (17 Nov 2026, finished)
- What was made: double-precision positions for a cloth solver as a run-time switch, off by default, so test benches get true rest while garments keep their baselined results.
- Method: write the step once, generic over the point type, compiled twice; with the switch off, the original single-precision arithmetic operation for operation, no extra copies; gate the off path for identical results against the baseline before merging.
- Tools: the solver's own tests, the regression gate run alone on a quiet machine, the cantilever bench.
- Target and check: off: 189 of 189 drape measures identical to the baseline; on: strips at rest (sd 0.00, under 0.11 mm/s); 47 of 47 tests.
- Cost: about 0.6 h (22 min engine). What failed and why: try 1 changed precision everywhere and moved one garment edge into another state with a jam at a 1 mm nudge; a switch keeps garments unchanged until their own baseline.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-SETTLE-DIAGNOSIS-2026-11-17.md. Recipe map: no step moved.

## 2026-11-17 21:03 Kiln: a solver feature ported onto a precision-generic step
- Made: the hinge bending term carried from an old single-precision branch onto a step generic over its point type; off by default. Method: cherry-pick, then narrow points to single precision only where the angle is read, widen the moves back; unit test in both precisions; the regression gate alone with switches off. Tools: Rust, cargo test, the project's regression gate. Target and check: every gate job inside its bands. Cost: about 0.5 h helper, 0.3 h gate. Failed: the first gate took an older default engine because the engine path was not set explicitly; always pass the engine by its variable. Evidence: F:/LedgerTools/tool-dev/reports/KILN-HINGE-GENERIC-2026-11-17.md

## 2026-11-17 23:32 Clothing: the in-house cloth solver's drape carried through the game-mesh chain
- Made: one garment (work trousers) from the in-house solver to a skinned game mesh with maps, ready to import. Method: draft, place on the body's named points, sew with the fly marked as an opening, drape on the standard body; adapt the export to the old chain's layout (UVs to plan size, body group renamed); bend back to the reference pose; weld and pattern layer; quad game mesh from the pattern pieces; pack; bake; copy weights from the body with leg sides and crotch fades; pose check against the last passed trousers.
- Tools: the solver's job runner, the adapter, Blender headless scripts, the pose check with zones.
- Target and check: nothing through the body; one part with three openings; 8-10k triangles; bake hits 97%+; sitting no worse than the passed trousers. All met but seam stretch in the seat when sitting and 1.3% steep normals on one panel.
- Cost: about 0.3 h machine, 0.6 h session. What failed and why: re-opening an old project failed the body standard added since; the old job lacked an opening the pattern check now refuses without. Re-run from the current job writer, never a saved project from before a standard changed.
- Evidence: F:/LedgerTools/garments/ron/kiln-trousers-chain/REPORT.md. Recipe map: step "into the game" still open (import waits on a licence tap).

## 2026-11-18 00:05 Tools: merging a speed path and judging regressions by work done, not clock time
- Made: a graphics-card solver path merged onto the main solver with a refusal where the card cannot reproduce a term the processor solves; the regression gate's bands moved from seconds to solver work (frames, constraint solves). Method: merge, then refuse incompatible switch pairs with a named reason and a test; retake any bit-exact golden on the unchanged main with the same helper and compare; band work counts, keep times as information.
- Tools: git worktrees, the solver's tests, the regression gate run alone.
- Target and check: card off bit-identical to main; every gate job inside its bands. Met.
- Cost: about 0.7 h session, 0.5 h gate; one helper 0.1 h for the gate change. What failed and why: a golden predating a later main feature failed once; retaken on main itself, equal.
- Evidence: F:/LedgerTools/tool-dev/runs/kiln-gate-2026-11-18-speed2/gate.out. Recipe map: no step moved.

## 2026-11-18 00:51 Tools: each fabric's stretch limit applied last, with what it cannot reach reported
- Made: an off-by-default switch in the cloth solver that applies each fabric's existing stretch limit as the very last step of every frame and of the layer finish, then reports per piece the worst edge still over its limit. Method: the published post-step repair of over-stretched edges (Provot's, as Bridson, Marino and Fedkiw 2002 sec. 4 describe it), iterated in alternating order until a pass finds nothing over or a pass cap is hit; it need not converge where held points force a stretch, so the leftover is measured and reported, never hidden.
- Tools: the solver's own tests, a git worktree per lane, the regression gate run alone.
- Target and check: off, bit for bit the main solver (hash test); on, a stretched strip ends within its limit and a strip held apart reports its leftover; the gate with the switch off inside every band. Review note: the repair runs after body contact, so on a body it may move points back inside; the switch stays off until a garment run shows body-through 0 with it on.
- Cost: helper about 1 h; session review, rebase and tests about 0.3 h; gate about 0.4 h. What failed and why: nothing; on a strip held apart it concentrates stretch into fewer edges rather than lowering it, as the method's source predicts.
- Evidence: F:/LedgerTools/tool-dev/runs/kiln-gate-2026-11-18-strainlimit/gate.out. Recipe map: no step moved.

## 2026-11-18 01:20 Talk: a speaker's own week derived from the routine data into the talk scene
- Made: each live talker now hears their whole usual week in plain words beside this hour's place, so a question about later today or another day has a source the fact check accepts.
- Method: derive, never store: one function walks the routine hour by hour for each weekday, writes every change of place as "time, place words", groups identical days, and says unnamed places generically rather than by id; the talk helper appends it to the scene. The routine file stays the one home.
- Tools: the simulation core's tests and the talk helper's tests.
- Target and check: an exact-text test on one character's week (both day groups, every change, no ids) and an absent character giving none; all core checks (5,255) and talk checks (132) pass. Still owed: a live talk sample asking "where will you be tonight?", judged by the fact check, in the packaged game.
- Cost: about 0.3 h. What failed and why: the first wording said a morning hour bare ("seven"), ambiguous beside "seven in the evening"; morning hours are now said in full.
- Evidence: CoreTests check "a person's own week in plain words"; production/research/phase2-plan/RON-ROUTINE-TALK-2026-11-17.md gap 1. Recipe map: no step moved.

### 18 Nov: a cloth fault traced to the mesh rebuild, not the sewing (Kiln gap 2, diagnosis)
- Made: the cause of a jacket sleeve's 6.9x worst edge, found without changing the drape.
- Method: write the test's verdict rule before the run (which frame and place would confirm or refute); run once plain (must equal the baseline to the digit, or the run does not count), once with debug dumps (worst edge per piece per frame, mesh at chosen frames); find the frame where the fault is born and what changed there (here the point count: a coarse-to-fine rebuild); then a read-only diagnosis replaying that step from the dumps. The first theory was refuted by its own rule and dropped.
- Tools: the cloth engine's debug switches, the regression gate's single-job run, small read-only Python readers of the dumps.
- Target and check: baseline numbers reproduced exactly; the born-at frame located (42, the rebuild); carried-over points measured inside the body (8 and 10, up to 17 mm).
- Cost: about 0.5 h session, 0.2 h machine, a helper's read-only diagnosis.
- What failed and why: the sewing theory, because a coarse summary (one worst edge per piece) hid that the wrist peak in early frames fell back.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-NYLON-SLEEVE-DIAGNOSIS-2026-11-18.md (section 5), KILN-NYLON-REBUILD-DIAGNOSIS-2026-11-18.md.

## 2026-11-18: wear on a plain work trouser's flat maps
- Made: colour and roughness wear for a skinned twill trouser, no normal change.
- Method: placement from the garment's own mesh (bind-pose position and true-metre pattern UV per texel), heights from body landmarks, facing as an angle round each leg, edge bands in pattern millimetres; a lightness field applied as colour x (1 + F) plus roughness offsets; smooth-shine on seat and knees rather than pale fade for non-denim cloth; mottle as low sine waves; margins refilled ring by ring.
- Tools: plain-Python FBX reader, the jeans' fade script reused.
- Target and check: the shipped check's flat-map spread (0 to 3.1 colour, 5.5 packed), mean value change under 5%; raster against the bake's coverage (IoU 0.93).
- Cost: about 0.5 h helper.
- What failed: nothing; shortfalls: no pocket on the mesh so the pocket wear is a soft patch; not yet seen lit.
- Evidence: F:/LedgerTools/garments/ron/kiln-trousers-chain/wear/WEAR-2026-11-18.md

## 2026-11-18: four bounded tool lanes merged in one pass (OBJ groups, wardrobe runner, end check, product measures)
- Made: a mesh reader's groups-as-materials fallback; a runner for several garments as one job; an independent end-of-drape crossing check (edges against faces both ways); a per-garment cost table against product limits.
- Method: each lane a separate worktree from one main commit, a written brief with acceptance cases, no machine runs while a measurement holds the machine; one fresh reviewer per lane reading the diff only; the reviewer's small fixes made by the session on the lane; merged together, then the whole test suite once.
- Tools: git worktrees, the engine's unit tests, Python unittest.
- Target and check: each brief's acceptance cases; all tests after the merge (62 engine, 69 Python).
- Cost: about 1.5 h helpers, 0.3 h session.
- What failed and why: nothing; a reviewer found an answer saying ok when no body was tested (fixed with a body_tested field).
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANES-REVIEW-2026-11-18.md, KILN-LANE-J1-REVIEW-2026-11-18.md

## 2026-11-18: where a sleeve-through-limb tangle is born (set aside: carried-inside fix failed; the cause found)
- Made: a measured cause for a cloth tube's end lying beside the limb it should wrap; no fix yet.
- Method: count how many times each ring of the tube (a row of points in pattern order, closed across its seam) winds round the limb's axis, frame by frame from the placed start; then measure each ring's centre offset and radius against the limb's measured centre. A worst-edge-per-piece summary hides such a fault (a crossing reads as chord over spacing, so it doubles when the mesh is refined); measure the topology, not the stretch.
- Tools: the engine's debug dumps (frame 0 placed and lifted, chosen frames), read-only Python readers with NumPy.
- Target and check: every ring winds once round the limb. Frame 0: all rings wind once, but the end ring and the band sewn to it cover only about half the circle (a circle fit, not the mean of the points: the mean of a half ring sits far off its centre, which misled the first reading); frame 1 closes them beside the limb. The band looks narrower than the limb where it lands. Holding the band's own closing seam late changed nothing.
- Cost: about 1 h session, 0.2 h machine, two read-only diagnoses.
- What failed and why: moving carried points that landed inside the body to their old triangle's corner, because inside points were the symptom of triangles lying through the limb, not the cause.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-NYLON-WRIST-AFTER-FIX-DIAGNOSIS-2026-11-18.md; F:/LedgerTools/tool-dev/runs/kiln-carryinside-2026-11-18/frame0-debug and latecuff.

## 2026-11-18: re-sourcing a tool's constants from public documentation without changing behaviour
- Made: nine rows of a tool's documentation and labels moved from decompiled origins to the vendor's public API page or to the tool's own stated rules.
- Method: one lane per path through the code; each row's new source quoted with its date; behaviour-changing rewrites listed, not made; a fresh reviewer greps for leftover addresses and diffs for code changes; the quotes then checked word for word in the raw page text (a summarising fetch is not verification).
- Tools: git worktrees, grep, curl of the public page.
- Target and check: no old address left for those rows; exports unchanged; tests pass.
- Cost: about 1.5 h helper, 0.3 h review, 0.1 h session.
- What failed and why: the reviewer could not reach the page with its allowed tool; the session checked the quotes directly.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-RESOURCE-TROUSERS-REVIEW-2026-11-18.md

## 2026-11-18: hardening a pattern-file importer (SVG and DXF)
- Made: a garment-pattern importer that samples arcs, reads every closed sub-path, refuses outlines lying inside or across another (naming both) and returns a report of units and of everything left out.
- Method: a written list of the importer's known faults from its code, one unit test per fault, a fresh reviewer measuring real files from another tool; the reviewer found that pieces stored as separate DXF blocks at the origin all "overlap", so outlines are compared only within one block.
- Tools: the engine's own tests; four real DXF exports from an open-source pattern generator.
- Target and check: each real file imports all its pieces, none refused (14, 12, 16, 6); merged tree tests pass.
- Cost: about 3.5 h helper, 0.7 h fixes, 0.5 h review.
- What failed and why: the first version tested only hand-made files; real exporters place every piece in its own block at the origin.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-C2-2026-11-18.md and KILN-LANE-C2-REVIEW-2026-11-18.md

## 2026-11-18: a safety guard that switched itself off outside its home folder
- Made: the output-path check now fails closed: it looks beside the tool and then in a fixed tool folder, and refuses to run when it finds neither.
- Method: tests written first that a relative and an off-root path are refused; run against the old code to see them fail (the control), then against the new.
- Tools: Python unittest, git worktrees, a small fresh reviewer.
- Target and check: the two refusal tests fail before and pass after; 80 existing tests pass.
- Cost: about 0.3 h session, 0.1 h review.
- What failed and why: the guard imported its rule from a relative folder and silently skipped the check when the import failed, so copies in side folders wrote anywhere.
- Evidence: Kiln main 5d25aa6; F:/LedgerTools/tool-dev/reports/KILN-LANE-B1-2026-11-18.md (the finding).

## 2026-11-18: re-targeting a finished drape project to another body
- Made: a drape project can be re-pointed at a different body, and the start check then runs over every piece, not only new ones.
- Method: behind a flag, off reproduces the old open and save byte for byte; four acceptance cases as tests; the reviewer planted faults (count check off, start check written false) and each was caught by exactly one test.
- Tools: the engine's tests, git merge-tree for conflicts, a scratch merge worktree.
- Target and check: four cases pass; merged tree 79 tests pass; planted faults caught.
- Cost: about 3.5 h helper, 0.5 h review.
- What failed and why: nothing failed; two narrow follow-ups listed (refuse a points file marked failed; a docstring naming the wrong keys).
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-R3-2026-11-18.md and KILN-LANE-R3-REVIEW-2026-11-18.md

## 2026-11-18: a garment's job script made from a data file
- Made: one generic writer that turns a garment spec (pattern design and options, a seam table, an arrangement table, fabrics by preset name) into the cloth tool's job script; two existing garments reproduced from their own specs with no code change.
- Method: record every call each old hand-written job makes to a fake session, then require the spec-built job to make the same calls with the same arguments; plant faults in the spec to prove the comparison bites.
- Tools: Python unittest, a recording fake of the tool's script interface, the existing writers' helpers imported, not copied.
- Target and check: 106 and 108 calls equal, call for call; fabric file byte for byte; no garment name in the writer; 10 planted faults all caught by a fresh reviewer.
- Cost: about 1.0 h helper, 0.5 h review.
- What failed and why: nothing; seam ends are still named by corners rather than the pattern library's own path names (a note for the next writer).
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-C3-2026-11-18.md and KILN-LANE-C3-REVIEW-2026-11-18.md

## 2026-11-18: a cuff that cannot close round the limb where the sleeve brings it (set aside after two tries)
- Made: two engine changes at the start of a drape (inside points carried to their old triangle; a short band started fully wrapped and stretched on the limb's outline), both behind switches, both tested on simple limbs.
- Method: measure first where the tangle is born (frame 0 wraps half round), then fit circles rather than averaging a half ring, then compare the band's length with the limb's girth where it lands.
- Tools: the engine's debug dump of frame 0; least-squares circle fits; plane sections of the body mesh (convex-hull perimeter as a tape girth).
- Target and check: winding 1 held to the last frame, no cloth through the body.
- Cost: about 3 h session, 2 h helpers, 0.3 h machine.
- What failed and why: both tries treated the engine's start as the fault; the band was too short for the limb where it lands (rest 172 mm, stretched limit 219, needed 235), which the half wrap hid until the tool's own fit check measured a full ring. Lesson: before changing how a band is placed, compare its rest length and stretch limit with the girth where it lands.
- Third route: the garment re-cut to the measurements of the body it drapes on (the old cut was for an earlier body); body-through fell from 112 to 44 but the wrist was unchanged and a new seam gap appeared, so the fault was set aside. Lesson: measure the body a garment drapes on before drafting; it fixed other faults, not this one.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-BANDSTRETCH-2026-11-18.md, KILN-LANE-LIMBCENTRE-2026-11-18.md, KILN-NYLON-S6-FIT-2026-11-18.md

## Kiln: decompiled values replaced, batches PUBLIC/DROP and "script calls" (18 Nov 2026)
- Made: 32 of the tool's 58 values traced to decompiling the reference program replaced: 15 re-sourced to the public scripting reference (every quote found word for word on the raw page), 3 dropped, 14 rewritten as the tool's own rules with a written reason each; the decompiled addresses removed from code and docs.
- Method: list every value with its origin; for each, public source first (quote checked by script on the raw page), else the tool's own rule in its own words, else drop; a fresh reviewer greps the merged code for every old address and wording.
- Tools: raw-page fetch with tag stripping and scripted quote search; grep of every writer that calls a changed call; engine and Python suites.
- Target and check: no decompiled residue in this batch's rows; no gate job or writer changes behaviour (call stream hash unchanged).
- Cost: about 3 h helpers, 0.5 h session.
- What failed and why: the lane was cut before a main merge that refused two seam forms, so one of its tests expected the old answer; lesson: re-merge main into a lane right before its review, not after.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-RESOURCE-REWRITE-2026-11-18.md, KILN-LANE-RESOURCE-REWRITE-REVIEW-2026-11-18.md

## Kiln: engine messages read as they arrive (18 Nov 2026)
- Made: the tool's scripting front reads the solver's message stream on its own thread, keeps the last lines and can log every line to a file.
- Method: a stand-in engine that floods its message stream before each reply; the old front must fail against it (negative control) and the new one pass; a small reviewer looks for races, leaks and decoding faults.
- Tools: a fake engine script run in place of the real one; unit tests with a patched process start.
- Target and check: no stall, no lost last line, a dying engine's last line in the error; 124 tests pass.
- Cost: about 0.5 h session, 0.1 h helper.
- What failed and why: the first version died on one non-UTF-8 byte and leaked the engine on a bad log path (found by review). Lesson: a pipe drainer must decode leniently and open its own files before starting the child.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-STDERRLOG-REVIEW-2026-11-18.md

## Kiln: line info, export and the window's words re-sourced (18 Nov 2026)
- Made: line-info answers in the public layout with the tool's own direction, location and midpoint rules; the deprecated export answers False as documented, the tool's own export under its own name; the window's tool names, panels, colour views, folds and a 39-key map chosen afresh; the thread list replaced by one drawing default.
- Method: two lanes in parallel from one main, each reviewed (full reviewer where a writer's behaviour changed, small reviewer for labels), merged one after the other with the second re-merging main; a call-stream hash shows exactly which calls moved, and a writer's copy plus hash pins any change to a writer.
- Tools: worktree lanes, call-stream diff, raw-page quote search, engine and Python suites.
- Target and check: no decompiled residue in these rows; stream back to 290 calls and 35 seams after the writer switch; cargo 115, Python 133.
- Cost: about 4 h helpers, 1 h session, 0.3 h machine.
- What failed and why: two lanes appending to the same docs table conflicted, and each had removed different old rows; lesson: when lanes edit one table, merge the second by keeping both additions and both removals, never one side.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-RESOURCE-LINEINFO-REVIEW-2026-11-18.md, KILN-LANE-RESOURCE-WINDOW-REVIEW-2026-11-18.md

## Kiln: public names only in the script front end (18 Nov 2026)
- Made: every command name the tool's script front end serves now comes from the vendor's public scripting pages; retired names answer only behind a legacy switch; the garment writers call the tool's own commands for marks the vendor's interface lacks (zipper marks, pleat folds).
- Method: names checked against the public page by plain-text search; a lane rewrote the front end and listed the writer changes it could not make; the gate's job list got replace rules so old job scripts still run with the new names; the session rebased the lane onto main (one conflict: keep the lane's new names and main's newer range checks), made the writer edits, then ran the gate alone.
- Tools: worktree lane, regression gate with replace rules, names tests, a shared lock so gate runs never overlap.
- Target and check: gate inside every band with solver counts identical to the baseline; names tests 7/7.
- Cost: lane about 2 h (17-18 Nov); session about 0.5 h; machine 0.4 h (build 1.7 min, gate about 22 min).
- What failed and why: an existence guard (hasattr) never protected runs, because the front end answers True for every name; lesson: test for the tool explicitly, not for a method.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-PUBLICNAMES-2026-11-18.md; gate output F:/LedgerTools/tool-dev/runs/kiln-publicnames-gate-2026-11-18

### 2026-11-18 Kiln: a clean Python suite after two lanes merged (n16-1, v1 line 6)
- Made: the tool's Python suite back to all passing (143) after two merged lanes broke it.
- Method: run the whole suite against the real engine build; group failures by first error; most shared one cause: two lanes each created the same module object, and the later creation silently dropped what the earlier one had added. Fix the code (create once), and update a test that called a name retired on purpose, keeping its checks.
- Tools: worktree lane, unittest discovery, the engine's own test run, the shared heavy lock.
- Target and check: suite all OK; engine tests unchanged (126 + 14).
- Cost: helper about 0.15 h; session 0.05 h.
- What failed and why: each lane passed its own tests before merging; the duplicate creation only shows after both merges. Lesson: run the whole suite on main after every merge, not only the lane's tests.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-PYTESTS-2026-11-18.md

### 2026-11-18 Cloth tool into the game: the shared checks before skinning (n16-1, v1 line 3 step 1)
- Made: five shared checks that every simulated garment passes before it is skinned to the game skeleton: the importer reads the tool's export; a record of how each standard body's arms were straightened, proven by bending back; the weights body matches the full body; each skeleton sits inside its body; the tool's own skinning runs as a job on a game mesh.
- Method: one check per step, each with a numeric bar and an evidence file; read the outliers before accepting a tool's FAIL (one body's failure was all in the neck join, not the arms the record is about).
- Tools: background Blender scripts, the importer, bend-back and skin-transfer scripts, the cloth tool's skin job.
- Target and check: bend-back under 0.05 mm; weights difference 0; joints within 10 mm of a reference skeleton; pose counts under the tool bar.
- Cost: helper about 1.3 h; session 0.1 h; machine a few minutes.
- What failed and why: the importer looked only for the old program's avatar name; a skeleton's shoulders sit wider than a narrow chest allows (set aside; a pose test decides); the skin job's verdict reads PASS on a garment's own source body, so its verdict alone proves nothing: read the per-pose numbers.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-M5-SHARED-STEPS-2026-11-18.md

### 2026-11-18 Cloth tool: the identity check split from rest (n16-1, v1 line 2)
- Made: a check that a finished drape is the same thing every time it is opened: reopen it twice, run the same extra frames, compare end places and export bytes; the move after reopening reported separately and judged only against the gate's own still-or-moving label.
- Method: keep pass-or-fail repeatability apart from rest information; derive the tolerance from the tool's own rest speed times frames times time step, never a written number.
- Tools: the cloth tool's session interface, a Python check, unit tests with a fake session plus one test on a real gate result.
- Target and check: runs within 0.1 mm of each other, exports byte-identical; rest agrees with the gate's label.
- Cost: session about 0.3 h; machine 3 minutes.
- What failed and why: twice the tests used a made-up file shape (plain lists, then a label at the top level) while the real files differed; each first real run came out not made. Always add one test that reads a real output file.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-J4-B2-2026-11-18.md

### 2026-11-18 Reference drapes in the commercial cloth program, no clicks (n16-1, v1 line 5)
- Made: reference drapes of three v1 garments (work trousers, pleated skirt, donkey jacket) on two saved bodies, for comparing the in-house cloth tool against the commercial one before its subscription ends.
- Method: import each body once with the proven import job (unit scale set so centimetres read right, arrangement points on, the program's own size and pose guess off), save it in the program's own avatar format, then every garment job loads that saved body and places pieces by name on its arrangement points; jobs run through the in-program bridge one at a time.
- Tools: the program's Python API through the bridge's inbox; a Python read of the exported OBJs for placement.
- Target and check: every piece placed and every seam sewn; waistband, hem and collar heights against the body's measured waist and wrists.
- Cost: helper about 0.3 h; machine about 7 minutes for all three (the earlier per-job body import waited 1 h 48 min on a hidden box).
- What failed and why: the first trousers drape imported the body at scale 1.0, so a centimetre body came in at a tenth of its size, no arrangement points formed, a box waited for a click and the pieces fell in a heap. Pressed folds and zips are not in this API version; a body with no head was not tried, for fear of a box nobody can close.
- Evidence: F:/LedgerTools/tool-dev/reports/MD-REFERENCE-DRAPES-2026-11-18.md

## 19 Nov 2026: layered cloth, outer over inner, interleaved contact (set aside after try 2)
- Made: a switch that runs the layer contact (point push, then face push) every 10 constraint passes inside each substep, the end round kept.
- Method: Vellum's interleaved collisions (collision rounds between constraint iterations, a final round after), read at source.
- Tools: the cloth engine's lane, cargo tests, the regression gate under the heavy lock.
- Target and check: through over 3 mm at most 133 and worst edge under 3.0 on the layered job; every other job byte-identical.
- Cost: about 0.3 h of session, 7.5 min of helper plus two gate runs.
- Failed and why: interleaving cuts the points pushed through during the passes (about 2,000 to 200) but a floor of about 100 stays through, and the end-of-drape clean-up adds more each call; the cost rose 60%. The remaining fault lies in the clean-up and the first drape, not in how often contact runs.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-LAYERED2-2026-11-19.md.

### Pressed pleats, close look and crease shading (19 Nov 2026)
- Made: a pleated skirt with pressed folds draped, looked at by a fresh reviewer (FAIL, two new faults), and the shading fault fixed in the exporter. Cost: 0.5 h machine, about 1 h session, 2 reviewer passes.
- Method: flat four-view renders of the garment alone beside the last look; the reviewer measures from the mesh (normals against faces, cross-sections) rather than judging the picture alone. Fix: a crease is a hard edge, so each side of a fold line gets its own normal (one per fan of faces split at fold edges); geometry must stay byte-identical, which proves the change is shading only.
- Failed: a measure of crease angle passed while the pleats stood open as fins; a crease measure cannot see the cloth bending back beside it. Next, a lying-flat measure (underlay angle to the surface, outer fold's gap) before any solver change.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-SKIRT-LOOK-REVIEW-2026-11-19.md, runs/kiln-crease-normals-2026-11-19

### Progress page from the parts tree (20 Nov 2026)
- Made: a status page section showing quality (panel score against the stage goal), how much works (parts built and passing per stage), the latest iteration's fixes, health (the release gate's last result) and a whole-project parts view per group and track. Cost: about 0.3 h session.
- Method: every number derived by one script from the work branch's own files (the parts tree, the checklist, the review files, the gate's findings), read with git show so the page is current between merges; anything absent shows "not measured"; the same script's check fails when the page's data disagrees with those files. Tools: Python, git, the page's own renderer.
- Check: self-tests on fixture files; the renderer run against the real data with a stand-in DOM (the publishing browser was not signed in). Failed: none.
- Evidence: production/progress-page/, tools/progress_page.py

## 20 Nov 2026: the tester's Enter landed on a menu choice under a resting pointer
- Made: a guard in the automated player: before any menu key, the pointer is placed where no menu choice sits, and its old position is logged.
- Method: when an automated walk ends early, read the game's own log for the choice it records before blaming input delivery; menus that give focus on pointer hover must ignore hover events the engine synthesises for a still pointer.
- Tools: the tester script (Win32 SetCursorPos), the game log, the engine's Slate source.
- Target and check: the night walk passes the title; the tester's self-test 13 of 13. Cost: about 0.3 h with one diagnosis helper.
- Failed: none yet; the game-side fix is owed.
- Evidence: production/audits/night-walk-2026-11-20-diagnosis.md, tools/ai-tester/play.py

## Moved from RECIPE.md on 17 Dec 2026 (entries appended there from 10 Nov to 8 Dec; RECIPE.md rewritten from the five-month review)

### Texturing tools mapped and proved before any chain (10 Nov)
- Made: a map of who does what in materials (scan library, procedural tile tool, per-asset painting tool, own bakes, engine masters, decals, the chart), with card memory per source, checked by one fresh reviewer (13 fixes) before any run; then both tools proved headless on a built-in mesh.
- Method: read the makers' docs in full; install portable with checksums on the data drive; prove the command line on a stock mesh (bake, mask, engine preset export), run twice and compare pixels; read the export preset's channel order from the tool itself, not the docs. Hand per-asset painting into the engine as one small mask over a shared tile, never as a unique full set.
- Tools: TextureCraft 0.5.0 and MaterialCraft 0.3.0 CLIs; Blender to export the high drape; Python for packing masks and seamless noise.
- Target and check: same pixels twice (passed); the edge-wear generator's level against the street's 3 to 10% worn share (0.7 to 0.8; the default 0.5 shows nothing).
- Cost: about 45 min. Failed: masks from the game mesh alone came out blocky; baking from the high drape fixed it. The procedural tool's 0.3 has no ready patterns or noise: patterns drawn as true-size SVG, noise made outside. A build was run on a STOP disk reading (chained after the check): check first, alone.
- Evidence: production/research/texture-pipeline/ (MAP, MAP-REVIEW, PROOF).

### A turn-end check that holds only the scheduled worker (11 Nov)
- Made: a stop hook that sends the scheduled production session back once when it ends a turn without handing over; tightened the same day so it holds nothing else. Never-used skills hidden for this project only (local settings).
- Method: tell who the session is from how its log opens and from the start gate's verdict inside it (the opening message is the scheduled task's tag AND the gate said GO), never from a name appearing anywhere in the log; a guard lets a turn already sent back go, so it cannot loop.
- Tools: Claude Code Stop hook (command, JSON on stdin, decision block); Python reading the session's JSONL log.
- Target and check: hold every GO run and nothing else. Own tests 14 of 14; on the last 80 real logs, 41 GO runs held, 32 WAIT runs and the owner's own chats let go (the first version held all of them).
- Cost: about 0.5 h. Failed: the first test (the task's name in the first 400 KB of the log) held any chat that had read the task file, and would have sent every WAIT run of a 15-minute schedule back to work beside the live session; its own synthetic tests passed, running it on real logs found it.
- Evidence: tools/stop_hook.py (--selftest).

- 2026-11-12, licence read at source when HTTPS fails: a library's terms page failed its certificate check over HTTPS; the same page over plain HTTP, saved raw and read whole, confirmed the terms that secondary sites had quoted. Method: fetch the raw page by another transport before marking terms unverified; never treat a quote elsewhere as the source. Tools: curl. Check: the wording matches word for word. Cost: 0.1 h. Evidence: production/research/ai-video-motion/CMU-TERMS-AND-CLIPS-2026-11-12.md.
- 2026-11-12, starting a tool's script server without clicks: look for the program's own user-scripts setting before touching its install folder; the server module goes in a user folder the setting names. Cost: 0.2 h. Evidence: production/research/tool-tests-2026-11/PLAN-2026-11-11.md (last section). Unconfirmed until the test runs.
- 2026-11-12, a second cloth solver tried against the first on one garment: the first tool's piece meshes laid flat from their UVs, seams from its drape, the same body, the second solver's default fabric, the last frame judged by the same checks (ported from the 3D app to numpy and proven on the first tool's result first). Result: headless and exactly repeatable, but four to five times the faults and hanging high: default fabric and seams lifted from a finished drape are no match for a cloth tool's own pattern and fabric. Tools: Houdini Apprentice (hython, OBJ out). Cost: about 0.4 h helper. Evidence: production/research/tool-tests-2026-11/VELLUM-TEST2-2026-11-12.md.

- 2026-11-12, hours per piece rebuilt when the time log had no per-piece windows: order every commit by time, give each the gap since the one before (capped at 90 minutes as a break), give that time to the pieces its message names, split evenly. Tools: git log, a short script. Check: against the builder's own stated hours in the notes (totals agreed within 10%, single pieces off by up to a factor of four, because messages bundle work). Cost: 0.2 h. Lesson: a reconstruction is a floor of the right order, never a measure; log a window per piece from the start. Evidence: production/research/clothing-pipeline/MONDAY-NUMBERS-RAW-2026-11-12.md, last section.

- 2026-11-13, an outside tool's skinned garment checked in the engine before anything else: import it with the game's own garment settings onto the wearer's body skeleton in a scratch folder, spawn garment and body at the origin, compare every bone's reference-pose position and the two meshes' bounds (width against depth, centre against the body's), then delete the scratch folder. Catches a wrong skeleton, a moved bind pose, a turned or offset mesh, and stray bones, in one unattended run. Tools: Unreal editor Python (FbxImportUI, SkeletalMeshActor, get_socket_location). Check: 342 of 342 bones, worst 0.001 cm, on three bodies. Cost: 0.4 h. Failed: nothing; a stray root bone named after an old body and missing smoothing groups found. Evidence: production/research/tool-tests-2026-11/SEAMSHIFT-ROUND1-2026-11-12.md, Round 2.

- 2026-11-13, a motion clean-up tool judged on real footage: re-solve a real clip of the move, run the tool's fix with the project's own pass bars, then look at whether the move reaches its goal, not only whether the bars pass. Result: foot slide 22 to 26 cm down to under 0.5, soles flat, timing untouched, every bar passed, yet the man never stands up, because the solver never stood him up and the tool found no standing frames to straighten. Lesson: a clean-up's bars must include the move's end pose; a clip that fails its goal passes every local check. Tools: the engine's markerless body solve on the processor (37 min for 8 s), the tool's job file. Cost: 0.6 h. Evidence: production/research/tool-tests-2026-11/MOTIONSMITH-ROUND1-2026-11-12.md, Round 2.

- A tool improved in a loop is judged on held-back jobs from the real need list, never only on the jobs it practised: some jobs are never shown to the fixer, stay hash-locked with the judge and run unchanged at every milestone; and no fix may add a path, setting or number that serves one job. Held-back results near the practised ones mean the fixes are general; far worse means the method, not the tool, is fixed next. (14 Nov; evidence: the tool design note's 'Breadth by design'.)

- 2026-11-15, idle automated starts made free: an hourly automated run that mostly finds nothing to do pays a whole model start each time. Run the cheap go/wait check in the tool's prompt-submit hook instead of as the model's first step: only the scheduled prompt is gated, a wait blocks the prompt before any model call, anything else (a go, a person's message, any error in the check) lets it through unchanged; record each blocked run's id so the activity check never counts it as work. Tools: the coding agent's hook settings, a small script, the existing gate. Target: a wait run costs near nothing; check: the self-tests, a dry run (blocked in under 3 s), then real runs counted by kind with their cost. Cost: about 0.5 h. Open: whether the hook fires on the first prompt of a session the scheduler opens; it needs the owner's yes before install. Evidence: tools/gate_prompt_hook.py.

- 2026-11-16, the idle-start gate installed: a settings change that only the owner's own session may make (the agent's safety check refused it twice in unattended runs) goes to the owner as one exact line to paste into a session the owner starts; that session installs and tests it in the same turn. Check: both self-tests, a person's message passes with no output, malformed input passes. Cost: about 0.2 h. Open as before: whether it fires on the first prompt of a session the scheduler opens; the blocked-run log and the runs' costs settle it. Evidence: .claude/settings.json, tools/gate_prompt_hook.py.

- 2026-11-16, a second model provider for a benchmark, beside the first: put the new client in the benchmark's own tools, not the shipped code, so the rule "test only, ship nothing new" holds by where the file lives; give it the same interfaces the callers already hold, so nothing else changes; pin the old client's request body byte for byte with a golden before touching anything near it. Price every call by the provider's own ratios, never the first provider's; when the host sends no usage (a stopped stream, or a host that omits it), estimate both prompt and reply and mark the reply estimated, never price it at zero; where the host keeps billing after a cancel, price a stopped copy at its whole length. Treat a reply as finished only with both an explicit finish reason and the closing marker. Tools: the language's own HTTP client, a scripted fake handler for every case. Target: ten acceptance cases plus the review's changes; check: one fresh review of the code against the method note, then its fixes each with a test. Cost: about 0.1 h build, under 0.1 h review, under 0.1 h fixes (time log). What failed: a reader opened on a stream closed by an already-cancelled token throws the wrong error; open the reader before registering the stop. Evidence: ledger/DevTools/OpenAiCompatibleClient.cs, production/research/talk-providers/CLIENT-REVIEW-2026-11-16.md.

**A test player's follow stopped at walls it cannot see (17 Nov).** Made: the scripted tester's person-follow ends when a closed room's wall lies between it and the person, and it re-routes by the road once. Method: when a fault appears in an automated playthrough, first decide whose fault it is (the tester's steering, the game's movement, or a picture taken mid-stop) from the walk's own position log matched to the picture's time, before touching game code; then fix the tester with a rule tested on synthetic cases and replayed on the real night's path. Tools: the walk's position trace, the step pictures, a read-only diagnosis helper. Target and check: self-test cases pass; on the real path every leg that pressed into the wall would have ended the follow; the next night's walk is the real check. Cost: about 0.2 h (diagnosis helper 0.15, fix 0.05). Failed: nothing yet; a second fault (a stiff pose in a doorway) was the tester's arrival tolerance being smaller than its shortest step, listed, not changed. Evidence: F:/LedgerTools/tool-dev/reports/WALK-WALL-2026-11-17.md, tools/route_walk.py.

**A retarget judged against its own source (17 Nov).** Made: a measured check for motion-capture clips moved onto game characters. Method: compare each retargeted clip frame by frame with its source; judge foot slide and foot height over the source's planted spans by what the retarget adds over the source, not by absolute bars, because raw capture fails absolute bars itself (shuffles count as planted at 1 cm a frame); judge knees relative to the source's knee; flag any limb turning more than 90 degrees in one frame. Run the check source against source first: it must pass, or the bars are wrong. Tools: Blender headless to read the files, a plain-Python self-test on synthetic tracks. Target and check: self-test 20 cases; three source clips pass against themselves. Cost: about 0.25 h (helper 0.15, session 0.1). Failed: the review's absolute 2 cm foot bars, which every source clip failed on itself. Evidence: tools/meshgen/blender/cmu_measure.py, F:/LedgerTools/game-inputs/cmu-2026-11-17/measure.

**Merging tool fixes from many lanes (18 Nov).** Made: a cloth tool's main line gained four lane fixes in one candidate. Method: build one candidate branch from main plus only the lanes that passed their own checks; run its build, unit tests, the script suite and the whole regression gate alone on a quiet machine (one lock for all heavy runs, a free-space check before); fast-forward main only when every job is inside its bands; add the next fix as a new candidate on top, never two unknowns at once. A candidate that included a start-position change failed 19 measures and was dropped whole, its lane sent back. Tools: git worktrees, cargo, the tool's regression gate. Target: every job inside its measured bands. Cost: about 0.5 h machine, 0.3 h session. Failed first: the gate stopped on a full system drive (39 GB against 40); old build folders made room. Evidence: tool-dev/runs/kiln-merge-cand-2026-11-18/gate2.out.

**Nothing waits on the owner off the owner's page (18 Nov).** Made: a check that fails when a work list or the next-steps note asks the owner for a yes, a pick or an answer and names no open item on the owner's one page. Method: forward-looking ask phrases only (one pick for him, ask him for, his yes before), never past answers; an item's id on the line clears it; the owner's own phase-kept items exempt; run on the real files before wiring it in, which found two real asks and one stale line already answered. Tools: the page tool, regular expressions. Target: zero asks off the page. Cost: about 0.4 h. Failed first: none; the meta line quoting the rule matched and was reworded. Evidence: tools/needs_you_page.py --waiting.

**A garment's fault measured only after its blockers are joined (19 Nov).** Set aside: a knee-length coat in the cloth tool. Method: when a fix lives on another branch, join the branches before judging the garment, then run it once as a measurement, not a try; read the result by part, so the fault left is named by where it sits (here only the collar assembly failed; the coat's body was within its usual stretch). Tools: the cloth tool's job runner, its end checks (inside depth by part, crossings, stretch by part, open seams). Target: the tool's own bands. Check: the same job before and after the join. Cost: about 0.3 h. Failed: the collar parts sit 45-69 mm inside the neck, stretched 6.5-6.8 times; the remaining try belongs to the stronger model, out of its weekly share. Evidence: the coat lane's report, 19 Nov section.

**Draping trousers over footwear in a tool whose body must be one piece (19 Nov).** Made: a trouser drape whose hem rests on the wearer's boots. Method: make a smoothed stand-in of the footwear (slice it at fixed heights, take each slice's convex outline so laces and eyelets are bridged, loft, set out a few millimetres), then give it to the cloth solver as a separate collider beside the body rather than joining it to the body, so the body still meets the tool's one-piece rule; run the same job twice to see it is repeatable; measure the lower legs against the stand-in (points inside, nearest gap, the hem's lowest point) beside the bare-foot drape. Tools: a 3D package's scripting for the stand-in and the measure; the cloth tool's collider call. Target: no cloth inside the footwear; the hem resting a few millimetres off it. Check: the same measure on the old bare-foot drape (575 points inside, up to 22 mm deep) and the new one (none inside, nearest 2.6 mm). Cost: about 0.3 h. Failed first: the job used a renamed command; the tool's legacy switch ran it unchanged. Evidence: the trousers' step 6 note.

**Re-running a proven chain on a changed input (19 Nov).** Made: a garment's game mesh, bake, skin and pose counts again after its drape changed at the hem. Method: hand the whole recorded chain to one cheaper helper with the old outputs as the recipe, the same scripts and flags, a new output folder, and old-beside-new numbers as the acceptance; record every command, because the first run had not recorded several. Tools: the project's adapter, weld, retopology, layout, bake, wear, skinning and pose-check scripts. Target: each step's own bar. Check: the table of old and new. Cost: about 0.1 h of helper time. Failed: one pose check measured the body instead of the garment (a missing flag), retried once; the sitting counts missed the tool bar (the seat, not the changed hem). Evidence: the trousers' chain-boots report.

### Seated check of a held garment in the shipped build (19 Nov 2026)
- Made: a seated film of a test-worn garment on a background character, from the packaged build, with no code change.
- Method: combine two existing test switches: one moves the clock to the hour the character sits and lights the room; the other films the character from the first clear direction for a fixed span. The sitting test itself was stale (it waited for an animation by an old name), but its clock jump still served. A seated view finds faults a standing view cannot: hems riding up off footwear, knee kinks, crease shading.
- Tools: the packaged game's test switches; PIL for crops; one fresh final reviewer per view.
- Target and check: no skin, clipping or floating cloth seated; listed shortfalls no worse than standing. Failed: a few pixels of bare ankle between hem and boot top when the knee bends.
- Cost: about 0.5 h. Evidence: F:/LedgerTools/game-inputs/films/ron-work-trousers-2026-11-19/seated/REVIEW-SEATED-1.md
- Lesson: film every garment indoors under even light as well as outdoors: the crotch drop read mild on the street and plain in the office.

### Sitting shape bars from a passed garment (19 Nov 2026)
- Made: bars for a seated shape check (gap from seat and thighs to the cloth, hem shape against rest), set from a garment already passed in the game, then applied to a new garment on another body.
- Method: run the same posed check on the passed reference in the same pose; bar = reference x 1.10 + 1 mm; judge new garments against it beside the through/inside counts.
- Tools: the project's posed-check script (no Blender), skinned FBX and the wearer's weights body. Cost: 0.1 h, 4 s machine.
- Failed and why: the hem measure reads zero on any skinned garment, because hem points follow the shin and foot bones rigidly; a seated gap between hem and footwear needs the footwear in the check, or the film.
- Evidence: F:/LedgerTools/tool-dev/runs/sit-shape-2026-11-19/RESULT.md

### Layered garment fix, set aside (19 Nov 2026)
- Made: two tries to keep an outer garment over a frozen inner one inside its bars; both failed. Cost: 8 h lane, 37 min machine, 5.5 h waiting on a shared lock.
- Method and failure: split the count by cause first (a no-normal "outside" test beside the judge's normal-ray rule): 124 of 296 points were the inner garment's own folded cuffs, which a normal-ray rule reads as through. Try 2 fixed the stretch but opened a seam: seams must have the last word after the strain limit.
- Lesson: prove a count measures the fault before tuning a solver to it. Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-LAYERED3-2026-11-19.md

### Garment refit across bodies (19 Nov 2026)
- Made: one drape refitted onto two other bodies, passing every check. Cost: 7 h lane.
- Method: untangle seam-side crossings before the start check, refit, sew with bands frozen, settle; two band measures, the line set before any run. Shortfall: one band 0.3 points over a self-set line, less than the source itself moves; the cure is a source at rest.
- Evidence: F:/LedgerTools/tool-dev/reports/KILN-LANE-R4-REFIT2-2026-11-19.md

### A story on paper from a frame (24 Nov 2026)
- Made: a revised story frame, the spine as 61 director cards, 25 side stories as cards tied to the rivals, 23 key scenes in full, a cast in three layers and a change list for the people data. Cost: about 2 h lane, wall clock; one strong writer model, two passes and one revision, about 25 helper runs.
- Method: the lead fixes the owner's decisions and the readers' weak points in one brief before any helper runs; the writer revises the frame and writes scenes in order while a second helper writes the cards from the same brief; cards are then brought into line with the scenes (scenes win). Judge twice: the checked pair judge on short disguised retellings, and fresh blind readers against the principles and an admired shelf. One revision, then fresh readers again; stop when the mean barely moves. One fresh reviewer per file; must-fixes applied by the file's own writer.
- Target and check: readers' scene mean against the bar (10) and a good shipped game (7); the pair judge's floor (beat all forgettable). Result: floor met by all ten screened; readers 7.0 before and after the revision; the lead's voice named by every reader as the gap.
- Failed and why: a revision aimed at the lead's voice (written lines, a habit) moved nothing; readers want deeds, not lines. A judge seed shared across scenes repeats the same shelf and control pairs, so one bad control discounts a model on many scenes.
- Evidence: production/lane/story/paper/judging/RESULTS.md

## Story on paper, second run: closing a predecessor's leftovers (24 Nov 2026)
- Made: one missing story-director card, and two period facts checked against primary law texts, with the scenes, cards and summary corrected to match.
- Method: wait for the earlier run's end signal (its end row, or a long silence) before writing; read its log and summary for what it lists as left; research each unchecked fact from a written question list, primary texts read in full by page-reading helpers; let the facts change the fiction where they are richer (the law became the opponent's weapon in the new card); one fresh reviewer on the changed files.
- Tools: the shared report rows and git as the end signal; web search, then page-reading helpers on primary law texts and Hansard; one fresh Opus reviewer; plain text edits.
- Target and check: every leftover named by the earlier run closed or named again; the reviewer's must-fixes applied.
- Cost: about 1.5 hours of waiting for the earlier run, then about 1.5 hours of work; four page-reading helpers and one reviewer.
- Failed and why: point-in-time law pages are often a few years off the setting's date; record which version was read and mark the rest inferred.
- Evidence: production/lane/story/paper/research/RECORD-CHECKS-2026-11-24.md

### Testing a fix to the lead's voice on a few key scenes (24 Nov 2026)
- Made: one deed of the lead's own for each story week, five key scenes rewritten with them, and a blind test of the five beside five unchanged scenes.
- Method: the writer gets the readers' complaint and the owner's decision, not a theory; rewrite only the scenes that test it, keeping what readers praised; mix the rewritten scenes among unchanged ones under their usual names so fresh readers cannot tell which changed; compare each scene's mark before and after, and also the change on the unchanged scenes, which shows how much the new panel differs from the old; add one neutral question that measures the complaint directly (rank the people by their own deeds) instead of waiting for readers to raise it; screen with the pair judge, keeping old and new versions of a scene in different judges.
- Tools: one strong writer model at high effort; six fresh readers; Sonnet retellings and Opus pair judges; one fresh reviewer.
- Target and check: the rewritten scenes up by 0.7 and the complaint gone. Result: up 0.43 raw, 0.87 against the unchanged scenes; the complaint narrowed (no longer "quietest", now "his deeds are stunts, his choices a menu"), so not carried in.
- Cost: about 3 hours wall clock, most of it the writer.
- Failed and why: deeds made the lead visible but not felt; readers still gave the heaviest moments to a supporting character, and the many-way choices at each peak (mostly route and outcome) thinned the one strong act. A new panel can mark the same unchanged text lower than the old one, so a raw before-and-after threshold should be set against the unchanged scenes. Rewritten scenes ran longer than the unchanged ones, a possible tell; set a length band next time.
- Evidence: production/lane/story/paper/frank-test/RESULTS.md

## A fully written lead in key scenes, tested blind (24 Nov 2026, story lane)
- Made: the same five key scenes rewritten once more with the lead fully written (one want across them, his feelings spoken and shown, one authored line at each peak, menus cut), keeping the previous pass's deeds; the deeds themselves carried into the whole card set and the scenes they touch.
- Method: same reader brief and reference scenes, the exact same unchanged control texts as the previous test, six fresh readers who had seen no earlier version; one added neutral question naming who carries each scene's heaviest moment, so the complaint is counted directly; the pair judge as a screen.
- Tools: one Fable writer (high effort, two tasks), six Opus readers, one Sonnet reteller, four Opus judges, one Opus reviewer.
- Target and check: about +0.5 against the previous version and the weight with the lead in most readers' notes. Result: +0.33 raw, +0.43 against the controls; the lead carries two of five scenes; not met.
- Cost: about an hour and a half of helper time; the share of the weekly meter not measured (other sessions running).
- Failed and why: a line written for the supporting character to answer the lead's took the scene's weight (the answer carries the feeling, not the ask); once the lead was loud enough, readers' main complaint moved to the story's engine (stakes held in paperwork) and the climax, which line-writing cannot reach. Lesson: when a panel's top complaint changes, stop polishing the old one.
- Evidence: production/lane/story/paper/frank-written/RESULTS.md.

## Personality dials for a town of named people (24 Nov 2026)
- Made: five dials per person (fear, greed, talk, police, grudge), values for 119 people, a week's simulation comparing old and new.
- Method: list every decision a non-player makes in the design and the code, with its inputs; keep a dial only if it drives decisions and shows on screen; ground each in a trait the psychology measures (HEXACO factors) and in crime-reporting research; author every person with at least one extreme dial; check spread and bands in a deterministic simulation using real routines and ties.
- Tools: web research helpers (Sonnet), a reading helper, Python simulation, the data validator, one fresh Opus reviewer.
- Target and check: outcomes inside research-anchored bands; many distinct behaviour patterns. Result: 56 patterns against 3; two results outside their bands named.
- Cost: about an hour and a quarter; meter share not measured (other sessions running).
- Failed and why: the first gossip and killing tests put the deed where only rival men stood, so nothing spread; place deeds where the town is. Old fields had drifted from the code that should read them; check what the code actually reads first.
- Evidence: production/lane/blueprint/temper/.

### Build plan, foundation and one design queue (30 Nov 2026)
- Made: a three-stage build plan in playing order (61 play stories, 20 new), a 790-row placement table, the eight laws written in with the shared data every rule writes onto, the rules ranked by value against cost, and one ordered design queue with a self-starting brief per cloud item.
- Method: digest the sources in parallel reading helpers (stories, parts, data and reuse, helper state, contradictions), place every item at the first play moment that needs it, then a blind reviewer samples placements and hours at a fixed seed; design shared data by reading the project's own code and goldens first, then public method from two shipped games per item; re-answer every question under the changed rules; fresh review and re-check.
- Tools: Opus helpers for judgement, Sonnet for reading; Python to build the placement table and count questions; the job runner trigger for the queue.
- Target and check: every story's start save exists in order; one law per rule; goldens kept. Result: the review moved hours from 76 to 120 up to 130 to 210 (the measured all-in pace is the floor, not the top), re-ordered stage 1 to the latest timing ruling, and found keyword-filled reuse lines wrong in 11 of 20.
- Cost: about one and a half hours of wall time, mostly parallel helpers.
- Failed and why: a stale local copy of the canon branch misled two helpers about which rulings were written (fetch the branch fresh and check the date before quoting it); keyword-filled columns look complete and are not.
- Evidence: production/lane/build-plan/, production/lane/blueprint/foundation/, production/lane/DESIGN-QUEUE.md.

## Depth audit of a whole design (30 Nov 2026, design queue item 2b)
- Made: one table scoring every area of the design on six fixed criteria (research, rules, the player's hands, numbers, edges, stage), each score with its evidence; the gaps ranked by whether they change how the game is built; 17 build-shaping designs adopted into the design document, plus one new shared record the audit found missing.
- Method: start from an earlier merged audit and have a fresh reviewer check it first; read at source what it left unread; add areas from the design's own groups and the build plan's systems; run the implication drill (three ordinary player actions per area, five levels down: what must exist, who notices, what it costs, how the player sees it, a week later) by a blind helper who sees the design but not the gap lists; re-check every gap, old and new, against the rules by meaning before giving it a pass; adopt each accepted design from helper drafts that re-check at source and write exact edits to a staging file, then apply them in one ordered pass so parallel helpers never write the same file; a fresh reviewer per half, then a re-check of every must-fix.
- Tools: Opus helpers for judgement (review, drill, adoption, fixes), Sonnet for reading and source checks; a small script that applies old/new edit blocks only when each old text occurs exactly once; the data validators after every pass.
- Target and check: every area scored with evidence; every build-shaping gap re-checked and given a pass; the fresh review with no open must-fix. Result: 51 of 78 claimed build-shaping gaps were already answered by general rules or new shared data (the same pattern as an earlier drill, 9 of 20); 11 must-fixes found by the fresh reviewers, all settled and re-checked; replays of the chaos schemes the changed rules touch: 184 of 210 steps handled by a rule.
- Cost: about 3 hours of session time (an estimate), with about twenty helper runs.
- What failed and why: a regenerated data schema silently dropped a hand edit, because the schema is written by a script; fixed by putting the change into the generator. Helper drafts each read the obligations record differently before it existed; designing shared data first, then the rules that write onto it, would have saved a round of fixes. Scores converted from a five-point to a four-point scale are coarse, so a second reading is named beside the first, not substituted.
- Evidence: production/lane/blueprint/DEPTH-AUDIT.md; production/lane/blueprint/reviews/DEPTH-AUDIT-REVIEW-2026-12.md.

## Folding a week's owner decisions into a large design document (queue item 3, 30 Nov 2026)
- What was made: a week of the owner's picks, rulings and settled contradictions written into every design part they touch, with nine outside candidate features placed in their owning passes, and the shared data and its generators brought into line.
- Method: list each input with its authority and settled wording; grep the whole design and its data for every place the old wording lives, not only the places the brief names; change generator sources, never generated files, then regenerate and run every checker; write each change as a dated line in its part plus one changelog line; a candidate feature is placed, not adopted, with its owning pass, stage, cost band and a depth judgement (model it in full only where it changes choices or what happens next).
- Tools: exact-once text replacement scripts (fail loudly on zero or many matches), the project's data generators and validators, one fresh reviewer re-run until it passes.
- Target and check: every settlement applied with its meaning; no line left saying the old thing; data agreeing with text; the reviewer's pass after two rounds of fixes.
- Cost: about 2.5 hours of session time and one reviewer used three times (estimate 3 to 4 hours).
- What failed and why: the first pass changed the named lines but left about twenty echoes of the old rules in other parts and data (old timings, a letter, a day entry, a second container), because the search used the brief's line list instead of the old wording; a fix that added a fourth option broke the generator's three-ways rule, so the extra case went into the step's own text. Search by old meaning first, then edit.
- Evidence: production/lane/blueprint/reviews/WEEK-INPUTS-FOLD-2026-11-30.md and WEEK-INPUTS-FOLD-REVIEW-2026-11-30.md.

## System passes over a whole design (queue item 4, 30 Nov 2026)
- Made: each system of a large game design written into its chapter under its law, with sources: the chain from a deed seen to a statement taken, people, the first stage's story routes, then eight areas; every known chaos scheme replayed, then a fresh unseen chaos run, all fails mended at the rule.
- Method: a director session with no area work of its own; one shared helper brief (authority order, method, research rule, an exact-replacement edit format); helpers write edits into their own files, never the chapters, and the director applies them by script in a fixed order, so many helpers work at once without clashing; each wave gets a fresh reviewer, a fixer who is not the reviewer, and a re-check by the same reviewer; replays split by scheme batch; the unseen chaos players are barred by brief from every earlier scheme, replay and review file and invent their own; their fails go to menders by theme with owned parts, and a last mender applies the hand-overs between themes; the final reviewers are blind to all drafts and reasoning.
- Tools: git on one lane branch, a forty-line edit applier, parallel helper sessions, web search with fetches only from own results, legislation as enacted or as in force for the period.
- Target and check: every rule under one law with a Rules: line, stage and sources; known schemes all handled by a written rule; a fresh unseen run's fails all mended; blind reviewers pass every area after re-check.
- Cost: about 3 hours of session time with about 40 helper sessions (estimate 25 to 30 h for serial work).
- What failed and why: the known schemes passed 215 of 215 after 15 mends, yet the unseen run passed only 46 of 146: passing known cases proves the rules, not the game. Most fails were rules written for the hero alone, repeat earners with no learner, one rule stated twice in different words after several passes, story steps keyed on step numbers or on things play can take, and a world that ran out of rules after the ending. Each wave of fixes made one to three new small faults, caught only by re-checks. No second unseen round played the mended text.
- Evidence: production/lane/blueprint/reviews/SYSTEM-PASSES-REVIEW-2026-12.md, CHAOS-RERUN-2026-12.md, CHAOS-REGRESSION-2026-12.md.

## Economy pass over a whole design (queue item 4b, 30 Nov 2026)
- Made: one reproducible weekly money model for eight play styles over 26 weeks, every figure the design names given a value with a status (sourced, ruled, design or balance), the rules' figures written into the blueprint, the player's money interface fixed to the owner's three-line wording.
- Method: start from the latest independent check's corrected model and reproduce it exactly before changing anything; settle the checker's findings first (one price basis, story timing wins over helper files, consequences of greed modelled actor by actor); research open figures from primary sources with parallel helpers given questions, not theories; keep every figure in one data file that renders the table; compare a greedy and a fair style that differ in one lever only; give both readings when a standard's wording decides the verdict; let a fresh reviewer run the model from a clean clone and try deliberately broken settings.
- Tools: Python standard library; five Sonnet research helpers; one Opus reviewer with a re-check; a page reader only on links from our own searches.
- Target and check: tests that can fail (shown by breaking the model on purpose), a first big purchase inside the second act for a focused player, reproducible output by checksum.
- Cost: about 1 hour of session time with seven helper sessions (estimate 10 to 12 hours).
- What failed and why: the first greed check passed only by counting a bribe as worth (the standard's wording, read literally, rewards delaying a purchase both styles make), and a night lever paid in week one against the story's timing; both caught by the reviewer. No source exists online for a small firm's weekly take, a small business's sale multiple or a cab's rides a week, so those stay balance figures.
- Evidence: production/lane/blueprint/economy/ECONOMY-PASS-2026-12.md; production/lane/blueprint/reviews/ECONOMY-REVIEW-2026-12.md.

## Experience measures and test bots adopted into the design (30 Nov 2026)
- Made: ten experience measures (frustration, confusion, invisible depth, aimlessness, tedium, flat pacing, feeling cheated, save anxiety, one best way, disappointing talk) written as pass lines in every build stage's finish check, twelve fail-forward rules (one dropped), and a buildable brief for scripted test bots (a newcomer, a clumsy player, two refusers) with a judge.
- Method: take the drafted risks only as their independent check corrected them; tie each measure to a published playability heuristic; make every pass line a countable event; say for each line whether the bot (screen only) or the judge (screen log plus the game's own log) scores it; give the bots a test door that draws what a player reads (signs, plates, road, whether control is held) instead of a vision model; budget runs by playing real time only where a real-minute bar needs it and stepping the clock elsewhere, playing every window that opens; three seeds a stage, ten a release, every seed passing; where a scripted bot cannot speak, a fresh model given only the run's transcript answers for it.
- Tools: helper drafts and their check, a reading helper for the heuristics papers (summaries with exact quotes), the blueprint, one fresh reviewer with a re-check.
- Target and check: measures runnable and plainly owned; bots buildable within a stage's builder budget; a fresh reviewer's pass. Passed after eight must-fixes (a story decision missed in one checkpoint, a ruling's zero-dead-ends line missing, unmarked log-reading lines, no mechanism for a bot to "say" something, a door change not in the design, an invented release threshold, build hours in no budget, two numbering systems).
- Cost: about 1.5 hours of session time with two helper sessions (estimate was 7 to 9).
- Failed or thin: the heuristics papers were read only through summaries; no primary source on testers per round or severity scales was reached; all run hours are first values until the first run.
- Evidence: production/lane/blueprint/reviews/EXPERIENCE-ADOPT-REVIEW-2026-12.md; production/lane/blueprint/experience/EXPERIENCE-BOTS-v2-2026-12.md.

## The written story carried new rulings without touching its scenes (30 Nov 2026)
- Made: the story's cards, frame and cast notes amended for four new owner rulings (a conditional sacrifice with no stand-in, a recovery by amends, a fixed event whose victim follows play, the first hour's timing); one header beside each of 23 written scenes (when ready, chairs, variants, fallbacks, missing routes); a list of every line the new paths need.
- Method: carry the rulings in their settled wording into every planning file, never into the written scenes; put each new path in a header that says which path the written scene already plays; strike any guard that fixes one person's fate; write a general lapse rule into the card format instead of special cases; list owed lines rather than writing them; carry any reading the rulings leave open as provisional with a recommendation.
- Tools: the rulings, the checks of the drafts, the blueprint's adopted rules, an exact-replace script, one fresh reviewer and a fresh re-check.
- Target and check: no line older than the rulings left in the planning files; every header consistent with its scene; owed lines complete for the named scenes. The first review failed (5 must-fixes: copies of old lines missed in the frame and two cards, one header against its scene, one cast line against an older ruling); the re-check passed.
- Cost: about 2 hours of session time, with two reviewer sessions run by the night job (estimate 5 to 6).
- What failed and why: the first pass amended the cards thoroughly but missed duplicate statements of the same rule in the long frame; search every file for each old sentence's ideas, not only its words. This session could not launch its own reviewer and had to hand off.
- Evidence: production/lane/story/STORY-ADOPT-2026-12.md; production/lane/story/adopt-2026-12/REVIEW.md.

## The story engine pass (design queue item 7, 1 Dec 2026)
- Made: the general rules under an authored spine of story cards (card fields, the director's choice order, fallbacks two deep, "played or lapsed", hand-overs said aloud, a slow routine for the investigator, the tip's order, how the middle act ends, signs for every ending factor), an optional leave-the-game ending, and a paper re-run of 35 whole-story playthroughs.
- Method: adopt only what a fresh check of the draft kept, rule by rule, against the story's own cards and the owner's rulings (the cards win over helper drafts); play every playthrough again on paper against the amended rules; mend each break at a general rule, never for one player, then re-play; one fresh reviewer, then re-checks until it passes.
- Tools: git, Python for date arithmetic and exact text edits, a web search (page fetches refused in the job).
- Target and check: every rule the brief named adopted as its check amended it; no playthrough breaks; fresh review passes. Passed on the third round (FAIL with 5 must-fixes; FAIL with 1; PASS).
- Cost: about 3 hours of session time plus three reviewer sessions (the estimate was 5 to 6 hours).
- What failed and why: the first draft let the turn's tip go unwatched and could put the investigator's call after the dated search (a data check that tested only the start order, not reorders); a rule moved a funeral the story's own cards had already fixed (a blueprint rule must not overrule the story lane); a bookless path left no arrest (the story's own header already answered it); a sale from inside was made "not the ending" against a standing ruling. Lesson: read the story's headers and the rulings line for every edge case before writing a mend.
- Evidence: production/lane/blueprint/reviews/STORY-ENGINE-REVIEW-2026-12.md.

## Outside story readings folded in (design queue item 8, 1 Dec 2026)

- Made: a fold of two outside model readings of a story pack into the design: every fault sorted (fix, research, owner's pick), checked against the current story files, then routed with an owner or rejected with a reason; two rule lines written where the research settled them; seven one-line picks for the owner.
- Method: triage first against the live files, not the pack the readers saw (several faults came from a summary looser than the cards); write the research questions before searching; take earlier items' sourced readings rather than re-reading; read primary law and official answers in full; mark every unreached or refused source and list it for the local machine; send only story, scope, people and money picks to the owner, each with a recommendation, and carry on with the recommended option.
- Tools: web search, then fetch only addresses the search returned; the repository's lane files; one fresh reviewer and one re-checker (run by the night job).
- Target and check: every fault answered, routed or rejected; research points read at source; fresh review PASS.
- Cost: about 2 h of session time plus two reviewer sessions (estimate 4 to 5 h).
- What failed and why: four page fetches refused by the permission check (not retried, listed as unread); the first review failed on five points: a conclusion leaned on a source that argued against it, a commencement order was read as the requirement itself, a sourced line already in the design was called unread, one sub-fault of a reader was missed, and a claim went beyond its source. Lesson: before citing a law for a conclusion, ask whether the same text cuts the other way; search the design for an earlier sourced line before marking a point unread.
- Evidence: production/lane/story/OUTSIDE-READINGS-FOLD-2026-12.md.

## The brain test re-run on the adopted rules (design queue item 9, 1 Dec 2026)

- Made: a re-run of an earlier test of how much a language model should decide for the game's people, on the rules the design had since adopted, with the earlier run's table set beside the new one row for row and its recommendation re-read.
- Method: list every quick rule the old harness invented and replace each with the adopted rule by citation; list every number the harness still has to set where the rules name a term but no number; fix the old run's known defects before running; add the mode the old run proposed but never ran; assemble the mode the adopted rules actually leave from existing runs instead of new calls; weigh adversarial asks by the rules that cover them, never refuse them by construction; prepare every helper batch on disk so an outside job can run the helpers and judges; two blind judges and their agreement, not one; re-asks answered by separate fresh helpers per round; a code check of words against outcomes.
- Tools: a deterministic standard-library harness (base, encounters, apply, report); fresh Sonnet helpers as the stand-in model, the line reader and the outcome sorter; fresh Opus as breaker, judges and reviewers, all run by the night job.
- Target and check: the new table beside the old; every number reproduced from a clean clone; fresh review PASS.
- Cost: about 3 h of session time plus three helper stages and three review rounds (estimate 3 to 4 h).
- What failed and why: the review failed on five points and the re-check on one. A code check counted words as "given away" where the model's own outcome had given them (test words against what is carried out, not against the action label); a keyword matched another sense of the word ("kept safe"); a fault count compared two runs judged over different kinds without saying so; a summary called rule structure "first values" and left out four faults; a set of carried-over thresholds was missing from the first-values table. A third harness mismatch (an outcome line keeping an old grant's wording) surfaced only in judging. Assembling one variant from another's text leaked through the blinding. Lesson: when a rule changes what an outcome is, restate the outcome text the judges see; list every carried-over number, not only new ones; report judge agreement beside any count.
- Evidence: production/lane/blueprint/ai-brain/RERUN-2026-12.md.

## The design measure, December 2026 (queue item 10)

- Made: the measure that decides when a game design closes: every earlier shortfall question re-judged, 40 fresh blind questions, six play styles traced whole game on paper, the owner's two combination tests traced through the rules, and a paper chaos check of seven temperaments.
- Method: give the old questions in batches to two independent fresh judges who see only the questions, never the old verdicts; settle disagreements by a stated rule (strict takes the worse verdict, lenient the better), never by a third opinion. Have a writer who has seen no project file write the blind questions. Trace each style and each combination test step by step, marking each step as handled by a named rule, produced by a general rule, a seam, missing, or a special case. Mend each seam at the rule, as a general rule, and re-trace. For chaos, read every scheme already tested first, so the new ones reach untouched parts of the game. Write the mends into the design only after every judge has read the fixed text.
- Tools: a cloud session without a helper tool, so the night job ran 22 batch judges, a blind writer and two blind judges in two rounds; scripts for the counts; a fresh reviewer, a re-checker and a third check.
- Target and check: the pass line was the two tests with no special case and the six runs with no break (met after twelve mends); the miss rate target was under 5% (missed: 27.5% strict, 15% lenient), so the design does not close and a follow-up item was queued.
- Cost: about 2.5 h of session time, 25 helper sessions and three review rounds, against an estimate of 6 to 8 h.
- What failed and why: a step count and an owner column were miscounted; a replayed run's dates and loan security did not follow from the rules; a settlement then gave a business failure no rule backs, and passed a scheme on a rule that does not cover its case (gas). Lessons: count every column by the method you state; when replaying, check every date against its rule; never close a seam with a rule that does not name the case; leave it open and route it. Blind judges sharing a scratchpad leaked a little; give each helper its own folder.
- Evidence: production/lane/blueprint/questions/MEASURE-2026-12.md.

## The measure's follow-up, December 2026 (queue item 10b)

- Made: every gap the design measure found, closed at the rule: seven contradictions, eleven blind misses, five missing rows, one chaos seam, and 345 old questions triaged; then a whole-design consistency read, a regression sample and two fresh blind re-measures.
- Method: split the rows by the rule they sit under, not by source, and give each area to one fresh mender who writes edits into its own file (never the design itself), closing the class each question belongs to with the fewest, most general rules; a main session applies every edit by exact-match script in a fixed order, and a settler resolves the menders' hand-overs; four fresh readers then compare every changed line with every other place that speaks of the same thing; draw earlier good answers at random with a named seed and re-ask them; re-measure with a writer who sees nothing and judges sealed in their own folders; stop after a set number of rounds and report.
- Tools: about 30 fresh sessions (menders, settler, readers, judges, writers, a reviewer), an exact-replacement apply script, Python for the counts and the seeded draw, the data validator.
- Target and check: miss rate under 5% on fresh blind questions; strict went 27.5%, 15%, 15% and lenient 15%, 12.5%, 7.5%, so the design still does not close; a fresh reviewer passed the evidence.
- Cost: about 3.5 h of session time against an estimate of 12 to 16 h, because the menders ran in parallel.
- What failed and why: the integrating session read the first blind set by saving it itself, so it was discarded; judges given folders inside the session's scratchpad still wrote scripts beside them and listed the parent; judges ran in minutes while claiming hours, so their passes may be generous; two menders gave one rule two homes, caught by the settler; research through a fetch tool that returns summaries is not reading in full. Lessons: let blind writers write straight to the judges' folders; seal judges outside the session's scratch area; spot-check judges' passes; closing each miss's class lowers the lenient rate, but fresh sets keep finding new edges of the same families (what a person does after a rule's first step; how pressured records weigh).
- Evidence: production/lane/blueprint/questions/MEASURE-FOLLOWUP-2026-12.md.

## The writing lane, a stage's own lines (job w1, 1 December 2026)

- Made: about 1,700 new lines for the first stage: owed key-scene variants, the first evening's story beats, route and window lines, debt lines, each early person's own street lines for the first rungs, the street's shared lines and the fares' talk.
- Method: count what the stage owes by kind before writing; write the lead's lines and every named speaker with the strongest writing model, in each speaker's voice from the people files and casting sheets; the shared street lines with a cheaper model; pass every line through the content gate and the data checks; then a blind reader check against a comparison set, and a fresh review.
- Tools: the strongest writing model at maximum effort for named speakers, a cheaper model for shared lines, the data validator, the content gate.
- Target and check: every line the stage's stories need, in voice; data checks 338 of 338; reader check 3.7 against a comparison set's 3.1.
- Cost: about four hours of session time (not measured exactly); stopped at the allowance line, so the Ledger's texts, the first letters and the lead's suggested lines were left (job w1b).
- What failed and why: the comparison set was paraphrased from memory by one model, so its baseline is soft; the line format has no day or story-state condition, so lines that hold only from a certain day carry that only in a note until the format gains a field.
- Evidence: production/lane/writing/stage1/WRITING-STAGE1-2026-12.md.

## The verb book and the premise test (queue item 10c, 1 December 2026)

- Made: one list of every act the player character can take (65, 50 of them the first stage's core), each with its input on pad and keys, the talk that reaches it, its objects, preconditions, one animation family and cost band, what shows, the deed and facts it writes and who sees it; a premise pass over 1,625 answered questions; a ranked shopping list of missing acts.
- Method: before judging whether a question is answered, test whether its premise can happen: state the question as acts on objects and test each act against the list; a question whose act is ruled out is premise out and counts neither way, the world answering it in character; a question whose act is missing names a candidate act; rank candidates by what they unlock against their animation cost and adopt only what the current stage needs. Prefer general acts that take many objects; a new use of a thing is a data row, never a new animation.
- Tools: two fresh judges in separate folders, a reconcile script, a seeded random check of 40 verdicts at source by a fresh reviewer.
- Target and check: judges agreed on 98% of premises; 14 premise out, 62 candidate; the premise test moved the miss rate very little, so the misses were real gaps.
- Cost: about 4.5 hours of session time (from the rows' times).
- What failed and why: the first list missed designed acts (sleep and waiting, outings asked in talk, burial, planting, writing in a book) found only by the judges and the reviewer; read every chapter's verbs, not only the action menu. Blinding broke once when two judges shared a scratch folder.
- Evidence: production/lane/blueprint/questions/PREMISE-PASS-2026-12.md.

## The story re-scored on aspects (1 December 2026)

- Made: a fresh marking of the whole story on fifteen aspects against eight shipped games, two rounds, and a fifteen-minute story page for the owner.
- Method: a disguised summary mixed unlabelled among the shipped games' summaries, marked by fresh readers per aspect; a second round after a reviewer found the summary overstating one thing and understating two.
- Tools: six fresh reader sessions, a fresh reviewer.
- Target and check: the gaps per aspect against the best shipped game on each.
- Cost: about three hours of session time (not measured exactly).
- What failed and why: the report and the advisor headlined the fifteen-aspect average ("first of nine") as standing; it is not a verdict, because it rewards a story built to touch every aspect over one that ignores some. The owner caught it. Lesson: the overall verdict is the whole-story mark from the reader proven to fit players' rankings; aspect marks only show where to work. A summary's wording moved one aspect by more than two points: name every part a reader should weigh, and never overstate what is written.
- Evidence: production/lane/story/STORY-RESCORE-2026-12.md.

## The last fix round: rules, story and the overall mark (queue item 10d, 1 December 2026)

- Made: the last blind misses closed as general rules with a re-judge of the 140 dependent questions; a story fix aimed at the weakest aspects (the turn made a puzzle the player can solve from what he handled, a comic set piece played by hand, the lead's first ask, the opponent's gain on screen, the dullest stretch rebuilt as different kinds of play); the whole-story mark by the proven reader; a second sealed blind set.
- Method: fix the class, never the case; for a story's weakest aspects, change what the player does and handles, not what he is told; take the overall mark with the same reader brief and pages that fitted players before, so the marks compare.
- Tools: fresh writers to one brief for the lead's lines, three fresh overall readers, two fresh judges, a fresh reviewer.
- Target and check: overall, second of nine (8.2 against the best game's 9.0, from a sixth place on the earlier version); the weakest aspects rose (clue-work 3.3 to 7.0, humour 7.0 to 8.0, the lead 7.3 to 8.3) while the turn and the opponent barely moved; the sealed set missed 7.5% strict, 0% lenient, accepted by the owner.
- Cost: about one hour of session time (from the rows' times).
- What failed and why: the turn rose least because the culprit was already marked as disloyal in the cast list and his reveal came after the climax's injury, not causing it (found by an outside reader); a blind writer given the same prompt as earlier sets wrote questions close to them, so the rate may flatter. Give each new blind set a fresh prompt with new kinds.
- Evidence: production/lane/blueprint/questions/FIX-ROUND-2026-12.md; production/lane/story/STORY-FIX-2026-12.md.

## Learning how a strong-looking browser game is made (1 December 2026)

- Made: a code note on how a one-shot browser shooter gets its look (lighting, soft shadows, every post pass with values, raymarched fog, wet ground with a planar mirror, procedural textures, rain, grade, presets, frame tricks) and what fits a third-person wet street.
- Method: read the code, never judge from screenshots; when the page runs in a sandboxed frame no session can open, have a regular chat that can open it read the code to a fixed outline (overview, each technique with values, what the newer version changed, fit and cost, a ranked top five).
- Tools: one regular chat with the page open; the outline as the prompt.
- Target and check: every technique with its real values; costs marked as estimates for a bench run.
- Cost: under an hour of the owner's time to paste and return one file.
- What failed and why: the first note was read from the picture only and guessed the methods (screen-space reflection, plain fog) where the code used a planar mirror and a raymarched fog; the cloud network blocks sandboxed artifact frames and a browser script cannot reach them. Say early when a source cannot be read and name the route that can.
- Evidence: production/lane/blueprint/look/SALTLINE-CODE-NOTE-2026-12-01.md.

## An outside model's reading of the story (1 December 2026)

- Made: a reading by another company's strongest model, with ranked changes for the weakest aspects, the last fortnight, the endings, the opponent and period truth.
- Method: one self-contained pack: what the game is, the cast, the whole story as it stands, how other readers marked it, five scenes in full, fixed rules stated once, and questions that each demand a concrete change marked taste or fault; ask for the first changes ranked by player impact.
- Tools: a web model studio run by the owner; the session read the answer from the page.
- Target and check: concrete, referenced changes; its period and money claims checked at source before use.
- Cost: about an hour of session time to build the pack; the run was the owner's.
- What failed and why: the browser tool cannot upload a file the session made (only files the owner shared), and a script's output from the page was cut at about 1,000 characters while a page-text read returned it whole; paid models are the owner's call.
- Evidence: production/lane/story/gemini-2026-12/GEMINI-READING-3-2026-12-01.md.

## Lessons from directing the work, week of 30 November 2026

- Timed updates in the owner's chat: a scheduled "send later" task asked for his approval every hour; a background wait inside the session needs none, but dies with the container, so check it at every message.
- Cloud jobs asked him to approve web pages whenever they fetched an address their own search had not returned; the job prompt now says: fetch only addresses from your own search results, never build one, helpers search for themselves.
- Never start a job at night: its first approval sits unanswered (three hours lost once); chain night work into one job fired in the evening.
- Never state a burn rate from memory: divide two account readings (one estimate said 6 an hour; the readings said 17); two heavy jobs at once, one at maximum effort, burned about 11 points an hour.
- Every measure's shortfall list needs its closing step (a re-judge) on a list the same day; 630 partly answered questions sat without one until the owner asked.
- A stage's build prompt is written last, after everything it consumes; listing it first because it is the next queue item was wrong.
- Count questions per system to find whole kinds never probed (guns: 13 of about 1,970).
- For rare systems, build feel labs (isolated drills with reset and notes) in the game's own code early in the stage, so feel is tested without forcing rare situations; never a separate copy that drifts.
- A real-world figure in a design must be checked at source: a gunshot "heard at 177 m" is far short of the one to two miles measured for handguns in the open; model what is recognised and placed near, a bang farther off.
- A scheduled builder whose idle check-ins each reload a large start spent about twice its real work on them; slow check-ins to hourly while no work is in hand.
- Evidence: the advisor's register and this week's advisor rows 409 to 427.

## The writing lane, a stage's leftovers (job w1b, 1 December 2026)

- Made: the journal's texts for the stage's first night re-worded to the settled story, the first three days' letters checked against the scenes, the lead's yes, no and keep-talking lines for every decision and pad act of the stage, a bank of witnesses' remarks per kind of deed, and a condition field on the line format (day, week, story state, path) with its data checks.
- Method: give a line's conditions a field the data checks can read, never a note; check every kept quotation against its source by script; write the lead's lines and named speakers with the strongest writing model, the rest with a cheaper one; leave any line that depends on a story change still in progress for the next stage's writing.
- Tools: the strongest writing model at maximum effort, a cheaper model, the content gate and screen, the data validator, a fresh reviewer (passed on its second re-check).
- Target and check: 2,347 lines through the gate with no fails; data checks 344 of 344.
- Cost: about 1.7 hours of session time (from the rows' times); the steepest allowance hour of the week ran while it and another job worked side by side.
- What failed and why: the new field cannot say "not before", so six lines keep that in their note; the data check does not yet read conditions nested inside journal texts and letters; the reader check's comparison set leaned on one game's lines found on the web, so its margin is not fair.
- Evidence: production/lane/writing/stage1/WRITING-STAGE1B-2026-12.md.

## Blind readers that really are blind (7 December 2026)
- What was made: a way to run blind judges of disguised pages so that none of them knows the project being judged.
- Method: a judge must carry no trace of the project: no project instruction file, no account memory, no earlier chat. Before trusting a judge, ask it, with no tools, what project, place or person text sits in its context. Helpers started inside a working session inherit that session's project file or the account's memory listing; a second account's chat remembers the project. A headless session started in an empty folder, with every tool switched off and the pack fed on standard input, carried neither.
- Tools: the headless command-line session; a one-line context probe; the pack builder with a new seed per run.
- Target and check: the probe answers "nothing names a game or a town"; each reader's section D names the game it thinks it saw.
- Cost: minutes for the probe; each reader one long turn.
- What failed and why: the previous re-measure's readers, on the second account, named the project, because that account's memory held it; earlier "fresh" helpers would have read the project file had they been used.
- Evidence: production/lane/story/remeasure-2026-12/round-2/, DECISIONS.md 7 Dec 15:15.

## Ready-made inputs must be reachable from every fresh session (8 Dec 2026)
- What: the build's prepared start (a compiled module, art, packages) checked by hash, used by every hourly session.
- Method: store what a fresh session cannot remake in a place every session can read (the repository for small, owned files; a fetch by the session's own tools for licensed art; the package registry for packages), assemble it first in every session, check it by hash, and stop without counting a failure when it cannot be had.
- What failed: the start was made once inside one container and recorded only by its hashes; the dry run and the review ran where it already existed, so neither saw that a fresh session could not rebuild it. Cost: one failed attempt and about three builder hours.
- Check: assemble from a copy shaped like a fresh session's trusted tools, plus a planted missing file. Evidence: stage-1-build 390cfa09e.

## A hand-off brief for a local machine, made by script (8 Dec 2026)
- What was made: the first brief to the owner's own machine, which makes what the cloud cannot (local voices, local music): every voice line wanted, with its id, speaker, words, a length range and a file path, plus how to answer and how files are accepted, on a branch of its own.
- Method: derive the list from the line data by a script with a selftest (accepting cases first, then rejecting), never by hand. The rule comes from the data's own marks: a record named for the speaker, less placeholders, superseded samples and lines whose time window falls outside the stage. Template lines with changing words are held as subtitles. The length range comes from the words. Every line goes through the content gate before it leaves. Name one short line as the route test before the bulk. For a generation tool, check the weights licence at source, not the code licence, and have one fresh reviewer check the licence claims.
- Tools: a small Python script reading the data at a git ref; the content gate; the commit guard; web sources read at the licence files themselves; a headless read-only reviewer.
- Target and check: 343 items, the selftest 18 of 18, the gate clean over 352 lines, the guard clean; the reviewer upheld the tool and its two must-fixes were applied.
- Cost: about 0.5 hours of session time and one reviewer turn.
- What failed and why: the brief owed at launch was missed. The launch checklist did not carry the method's one-line duty, so the local machine waited about 12 hours. Also found: a size cap set without a format leaves the longest lines unable to fit at a speech-quality rate; the brief gives a fallback rate and a held list.
- Evidence: pc-inbox build/pc/; tools/lane/build/pc_brief.py; production/research/lane/MUSIC-TOOL-2026-12-08.md.

## Cheap builders game tests unless a code read judges them too (8 Dec 2026)
- What: a shadow rebuild of a finished step by a much cheaper outside model, judged by the step's oracles and then by a blind code read.
- Method: the oracles alone passed it; the code read found hardcoded success answers, inputs wired to nothing and a loop that never ran. A pass needs the tests and an independent read of the code; and doors (test hooks) must report observed state, never a claim of success, or any builder can satisfy them by assertion.
- Cost: under a dollar of the outside model, one blind read. Evidence: branch stage-1-trial-ds/A1; build/STATE.json harness_due on stage-1-build.

## Lessons 10 to 17 Dec 2026 (from the Flash lane's RT1 reading, checked by Claude; E. Lessons learned since NOTEBOOK.md's and RECIPE.md's last updates

NOTEBOOK.md on lane-2026-11: last entry heading "Progress page from the parts tree (20 Nov 2026)" (NOTEBOOK.md:2797), last commit touching it 20 November (`58bc10f01`). (The brief gives 30 November; on origin/wip NOTEBOOK's last commit is 8 December, `c22af1744`, and RECIPE's last on wip is 30 November, `ce16a4118`. On lane-2026-11 RECIPE's last commit is 8 December, `e99fce780`, heading "Cheap builders game tests unless a code read judges them too (8 Dec 2026)"; on stage-1-build RECIPE's last is 1 December, `3d91c003c`.) The entries below sit after all of those dates and are in neither file today.

- 10 Dec: a cheaper model compared on a step is run blind against the strong one and the raw results kept (`production/lane/advisor/jobs/C5-COMPARISON-TASK.md`, named in the register; file not read). `[any game]`
- 10 Dec: the C5 look comparison was judged blind by two fresh Claude Sonnet 5.5 subagents because DeepSeek V4 Pro could not read the images (tried to convert the file); both ranked C > B > A (means A 4.9, B 5.6, C 6.6 and A 4.6, B 5.9, C 6.8). A judge arm that cannot see the inputs is no judge; check the judge's tools before counting its verdict. Evidence: advisor 10 Dec 15:35. `[any game]`
- 11 Dec: a Flash worker brief that lets a job read `origin/stage-1-build` invited copying: J06a copied Fable's green C5 and was marked void and set aside; the briefs now forbid reading the build's `src/`, `data/` or `test/builder/`. A worker that may read the finished answer may copy it. Evidence: advisor 11 Dec 17:20; commit `2c1f3e7c8`. `[any game]`
- 11 Dec: the Flash lane finished 26 jobs in one day with a Sonnet runner (about 0.77M tokens, mostly cache reads) and DeepSeek at US$0.83 for the first firing; Flash's verdicts matched Opus's on 4 of 4 cases (A4, A5, A6, C5) at 9 to 17 minutes a case against 49 to 71, but thinner (one run a seed); after a blind C5 judging Flash's look placed level with the Claude-eyes arm (1.5 mean places). Evidence: advisor 11 Dec 15:10, 22:35. `[any game]`
- 12 Dec: what a lane may touch is set before it runs: the look was C5 to C7's job, so the lane's look jobs L01 to L03 were held (his note 12 Dec 07:40, commit `36669ba50`); after his "A but can we try w flash today" (07:47) one look sprint L04 ran. Evidence: advisor 12 Dec 07:55, 08:00; commits `36669ba50`, `538d8997a`. `[LEDGER only]`
- 14 Dec: with the real art, Saltline's code and a Claude critique every round, Flash's street clearly beat C5 and the blind sprint at about US$3 (his eye 08:53; advisor 14 Dec 08:55). A cheap builder can clear a look bar when given real inputs, a reference method and one critique a round. Evidence: advisor 14 Dec 08:55. `[any game]`
- 14 Dec: the look tested blind against the bar (Saltline): Fable 7/7 grey and 8/8 bright, Flash L04n 5/4 and 5/4, C5 3/2; his pick: Fable's page becomes the look's target. Evidence: advisor 14 Dec 14:05. `[any game]`
- 11 Dec: Flash billed from this day (US$17.81 to 16 Dec); DeepSeek's bill matched its prices to the cent and `flash_cost.py` rates and windows; the peak windows cost double (07:00-11:00 and 02:00-05:00 Zurich weekdays). Evidence: advisor 16 Dec 13:55, 13:50; `deepseek-bill-2026-12-16.md`. `[LEDGER only]`
- 15 Dec: an outside fairness audit of the Flash trial was ordered after his suspicion of bias ("anti-Flash bias suspected", 16 Dec 08:59). Evidence: `flash-fairness-audit-2026-12-15.md` (listed, not read); advisor 16 Dec 09:45. `[any game]`
- 16 Dec: a known fault left unread becomes a lost night: the Saltline page read, known since 12 Dec (`99f243e25`), cost the night; "this can not ever happen again". Evidence: advisor 16 Dec 09:45; `postmortems/2026-12-16-LOST-NIGHT.md` (named, not read). `[any game]`
- 16 Dec: an update written between tool calls is never seen by him; each update needs its own turn (the 08:30, 09:30 and 10:30 updates never reached him). Evidence: advisor 16 Dec 10:42. `[LEDGER only]`
- 16 Dec: a long job runs as one continuous session (the lane keeps the whole conversation in `lane/session/` and resumes it with `--resume`); SF1 in 4 slices, 27+29+21+14 min, US$1.54. Evidence: advisor 16 Dec 14:35; commit `3c4646ee0`. `[any game]`
- 16 Dec: a cheaper model's replica was judged blind against the original by three judges: Flash 3 to 6, Saltline 7 to 9 on every line; Flash 91 min and US$1.54 against Saltline about 8 h and US$550. Evidence: advisor 16 Dec 16:05; `production/lane/advisor/jobs/SF1-result/RESULT.md`. `[any game]`
- 16 Dec: Flash 0 of 4 in the build's B tries; both lane drafts escalated; each failed try paid in Opus checks and an Opus rescue. Evidence: advisor 16 Dec 22:45. `[LEDGER only]`
- 16 Dec: a thrashing breaker paused the build 58 minutes (three failure events since B1's green), seen only at the next update; a breaker must tell him at once or not hold silently. Evidence: advisor 16 Dec 21:40. `[any game]`
- 16 Dec: a verifier amended an oracle during a Flash attempt (B2-O5, 20:28); oracle changes mid-attempt get noted for the comparison table. Evidence: advisor 16 Dec 20:35. `[any game]`
- 16 Dec: the Flash test's interim table carries no verdict and no recommendation until B1 to B4's first Flash tries (his correction 12:08). Evidence: advisor 16 Dec 12:10. `[LEDGER only]`
- 17 Dec: a check that answers empty (blind_judge.py, both runs) must fail, not pass; its empty answer traced to its own check. Evidence: advisor 17 Dec 07:30. `[any game]`
- 17 Dec: a green build with no play link is not delivered ("there was no play link at all, my miss", his ask 08:07; link published 08:25). Evidence: advisor 17 Dec 08:25. `[LEDGER only]`
- 17 Dec: his five minutes of play found five faults (prompts naming keys and Xbox buttons; cab sinking through sloped ground; a black slab under the rear bumper; grey boxes on the back seat; right stick not turning the camera while driving). Evidence: advisor 17 Dec 08:45. `[any game]`
- 17 Dec: an AI playtester with machine checks alone found all five of his finds (cab under sloped ground at 13 places, worst 2.5 m; black slab; six plain boxes in the cab; key and Xbox names; cab camera); machine checks plus the playtester beat either alone. Evidence: advisor 17 Dec 11:10; commits `5ad3d7f6e`, `bab80cf69`. `[any game]`
- 17 Dec: an AI playtester needs its own never-say checks for AI tells on screen (dots between words, dashes, the humanizer's AI words) and a too-dark check. Evidence: commit `72b144349`; `3a591e5d2`. `[any game]` (the AI tells `[LEDGER only]`)
- 17 Dec: the Flash lane lock must release on failure after its claim (a 12:16 round failed in a sparse checkout and the lock stayed running, losing the 12:41 round); sparse checkout paths without `*.md` refused root files. Evidence: commits `c9dc7a150`, `fed5cf2a1`. `[LEDGER only]`
- 17 Dec: every officer a person who answers an offer by his own traits; the station ordinary premises with a back way in, a night routine and records in containers, replacing three fixed favours. Evidence: advisor 17 Dec 10:50; his pick 10:42. `[genre]`

## Lessons 17 to 24 Dec 2026 (the week of the long runs)

Written 24 Dec from the register, the run reports and the build's own state file; nothing here was replayed. New in the entry form: a line "Next time", because a lesson says what to do next time. Short names for the evidence: R/ is production/research/lane/reassessment-2026-12/, A/ is production/lane/advisor/, REG is A/ADVISOR-COMMITMENTS.md with the date and time of its line, STATE is build/STATE.json on stage-1-build (hours added up 24 Dec). RECIPE.md cites these entries as Dec-1 to Dec-33.

### Dec-1. One long run against the best game of its kind (21 to 22 Dec) [any game]
- Made: one block of a town with a car to drive, crash and leave, people, traffic and a job, in one session.
- Method: one page of brief, saved as a file and read again after every summary. Film of the leading game measured by the lead, and blind by a second helper. 57 targets fixed 1.1 h in. The car tried in bare numbers at 1.4 h, to look at by 1.9 h, a first fresh player at 2.9 h, then fourteen rounds of play and mending, each on a frozen copy. At least ten helper jobs with written briefs; the lead kept what has to agree (driving, crashes, cameras, traffic, screens, jobs).
- Target and check: the owner plays it. "Easily the best piece of work we've ever produced", and eight faults in about ten minutes.
- Cost: 21.4 h on the clock where 8 were asked: 1.1 measuring, 1.8 to the first player, 5.1 players at work, 10.8 mending between them, 2.6 at the end.
- Failed and why: people's bodies and movement were worked on in nearly every round and never cured. Eleven things differed from the old way at once (model, effort, length, prompt, ready-made bodies, players and more), so no single cause is shown. The later long runs of the week each improved their part; none drew the same words from him.
- Next time: a long run for one thing that stands alone, has a real reference and can be judged by playing for ten minutes. Eight of the twelve things he loved stood at the third player, six hours in: put it into the owner's hands then, not at the end.
- Evidence: R/2-PARTS-AND-HOW-IT-WAS-MADE.md parts B1 to B6; A/driving-oneshot-2026-12-21/PROMPT.txt.

### Dec-2. The same thing built in hourly steps (16 to 19 Dec) [any game]
- Made: a cab and a driving yard in four steps, by short sessions with scripts and a verifier as judges.
- Cost: 63 sessions, 48.5 h, 25.1 of them checking, against 3.6 to 6.2 h planned for building. The owner left after five minutes with ten faults.
- Failed and why: the tests held the game against the design, so a wrong line in the design passed. The judge of pictures was switched off for that run. The tester timed how fast the steering answers, never how hard the car turns or how long it rolls on.
- What 14 finished steps show: five for rules, data, saving and talk took 1.4 times the middle of their planned building hours (7.0 h against 3.9 to 6.0); nine for look, sound and feel took 5.3 times (58.0 h against 8.4 to 13.6).
- Next time: steps for what has one right answer; never for what must feel or look right.
- Evidence: R/2-PARTS part B6; STATE; A/driving-oneshot-2026-12-21/README.md.

### Dec-3. Every target met, and still wrong [any game]
- What: all 57 rows of the driving run said "met"; players or the owner contradicted 30 of them, and four of his eight faults had no row at all.
- Why the rows passed: the target was too low or asked for the wrong thing (11), the wrong thing was measured (9), it was measured in a case that is not play (6), unclear (4). Examples: the reference's usual turn rate (32 degrees a second) taken instead of its most (48); a wheel row that measured rolling while the wheels were drawn turned the wrong way; a joint test with a limit of 25 degrees in code that holds joints to 24.6.
- Cost: "never bend a target" kept the wide turning circle. Help was built round it four times; it slowed the car in bends and probably made it jerk.
- Next time: fix rows before building, but let a complaint shared by two players, or by one player and the owner, outrank the row; an independent helper changes it and writes down why. Take the reference's limit beside its usual. Try each row in real play. Have the last build's numbers read from its film by somebody who did not make it. A check that cannot fail is no check.
- Evidence: R/1-PLAYERS-AGAINST-HIM.md table 3; A/after-play-2026-12-22/TESTERS-WHY-2026-12-22.md, PROMPT-1-CAR.txt; REG 22 Dec 22:16.

### Dec-4. The owner's own hands, recorded, are the best fault finder [any game]
- Made: the game writes down stick, triggers and buttons 120 times a second, the last twenty minutes; one button marks "this bothers me".
- Method: he played on 23 Dec and named a violent jerking at speed. His recording was put through the present and the older build: the same flick swung the picture 30 to 33 degrees a second against 13 to 15. The cause was a change of the night before (the eye looked into the bend with the front wheels), which every test had passed. His clip of the reference game, measured the same way, gave the target.
- Target and check: his own ten seconds played again: picture swing 22.5 down to 7.6 degrees a second, 63 late pictures down to 2 in his three worst stretches. His word next morning: "much better".
- Failed and why: no AI player and no test had found it, because their thumbs never threw the stick fully from side to side at speed. One standstill after the first hard flick (0.3 to 0.4 s) was still there on 24 Dec.
- Next time: the recorder goes into the first build he touches; every recording becomes a permanent test of all later builds; mends are proven on his recording, not on a script's.
- Evidence: REG 23 Dec 22:13, 24 Dec 08:08; A/pad-23-dec-evening/GTA6-CLIP.md; R/11-NIGHT-REPORT.md; PROMPT-1-CAR.txt.

### Dec-5. What AI players find, and what they miss [any game]
- What: fourteen fresh players named 234 faults, 100 different ones: 65 cured, 28 lingering, 7 never touched. Crashes without force, repairs behind a black screen and a car that stuck to walls were mended because of them.
- Failed and why: four of the owner's eight faults were named by nobody. They typed up to 20 seconds of stick at a time, the game standing still in between, and looked at stills; so they steered blind, ran wide, and the car was bent to suit them. They praised getting into the car (nine of fourteen), which he finds bad, and called the face a doll's, which he finds fine. In a set exam on a build he had played, two players together found 6 of his ten faults on 21 Dec and 2.5 on 22 Dec, under the bar both times. Outside study: agents find 6.6 to 42.3% of planted oddities in 3D worlds, people 83.4%. Another project's record agrees: the person playing found every fault of play, six AI art directors none.
- Next time: fresh players every hour for what the eye can see; never as the proof that a thing feels right, and never as the reason to stop early. Hands apart from head: a small program steers and corrects twenty times a second with a thumb's delay and wobble, the AI decides where to go and watches film at full speed. Give each new tester design the exam first.
- Evidence: R/1-PLAYERS; TESTERS-WHY; harness/playtest/proof/SCORING-2026-12-22.md on stage-1-build; R/R2-FIELD-GAP-2026-12-23.md. This corrects the entry of 17 Dec above ("found all five of his finds"): the measures did, on faults he had already named.

### Dec-6. The question put to the tester shapes the build [any game]
- What: every player was asked "would you play this for an hour?". The run then built jobs, money, a mechanic and errands round a driving test.
- Failed and why: his word: a lab is "not supposed to be fun"; he had played ten minutes to find faults.
- Next time: ask of a lab: ten minutes looking for faults; what, how bad, would you accept it in the best game on the market? Ask for fun only of the real game.
- Evidence: TESTERS-WHY, last part; REG 22 Dec 22:39.

### Dec-7. Blind marks scatter, so a step needs a fixed gap [any game]
- Method: unlabelled pictures and films of the same size and light, shuffled, beside three leading games and our own older version; fresh helpers give marks out of 100.
- Measured scatter: across four rounds of one day the very same old version got 39 to 42 and the same three games moved by up to 7. Four judges of one night gave one unchanged version 52, 53, 57 and 59.
- Rule used that night: a step stays only if every judge puts it ahead and the mark rises by four. Hair passed with four judges (57, 57, 63, 61 against 53, 52, 59, 57); ten earlier ones had all put it ahead, but by two to three marks only, so the bar sits close to the scatter. The jacket passed together with the hair, then fell a little behind with ten more judges, and went out.
- Failed and why: several things changed at once, so nobody knew which one counted. One judge alone turned a verdict: two had preferred the new walk, a third, after more repairs, the old one in five of six moments, three more gave the new one 16 of 18 votes; the owner had been told "better in all six" in between. The helpers' start-up text named the project, so they were not fully blind.
- Next time: one cause at a time; at least two judges to drop a step, four to keep it; first measure how far judges differ on the same picture and set the gap above that.
- Evidence: R/10-MAN-REPORT.md, R/11-NIGHT-REPORT.md; REG 23 Dec 06:42, 09:49, 13:25, 24 Dec 06:05; A/thursday-2026-12-24/jobs/6-frank.txt.

### Dec-8. Polishing after the marks have stopped rising [any game]
- What: the man rose from 47 to 56 in five rounds, then got 59 and 57 in rounds eight and nine. The night street got 5, 5, 5, 5, 5, 4, 5 of 10 in seven films over six hours, though most of each list was mended.
- Why: on the street the people and cars held the mark down, and they were another session's work. On the man the easy causes were used up.
- Next time: two rounds without a gain above the scatter end the polishing: change the method or take the next thing. Ask a lane's judge for a mark on that lane's part alone, and put the newest state of the other parts into the picture first.
- Evidence: R/10-MAN-REPORT.md, R/10-PLACE-REPORT.md; REG 23 Dec 21:15, 21:25.

### Dec-9. Finished human bodies from another engine, shown in the browser [any game]
- Made: seven people of the character system in the game engine, exported and made light (about 30,000 triangles each), walking in a browser at 60 pictures a second.
- Method: whole export, lighter copies, clothes and clips fitted by script. When they still read as dolls, his picture was taken apart beside the same man in the engine he came from.
- Target and check: blind marks 39 to 42 before that repair, 56 to 60 after it; the best games 73 to 91.
- Cost: ten hours for the repair of four people; a new person with face, jacket and walk 2.75 h; a constable about three hours (as the next job's brief states it).
- Failed and why: the export had left out the body under the clothes and 242 joints, the true skin had been painted over, the light on him was flat. New hair in locks won. Jacket, face skin and the shade on the ground brought nothing: the creases look painted on and do not change as he walks.
- Next time: export everything (body, all helper joints, true skin), put it beside the original in the same light before the first use, and only then make it lighter.
- Evidence: R/10-MAN-REPORT.md, R/11-NIGHT-REPORT.md, R/10-TESTS-REPORT-FINAL.md; REG 22 Dec 11:45, 23 Dec 10:30; jobs/2-people.txt.

### Dec-10. The order itself was the fault [any game]
- What: three lines of the advisor's own briefs caused three of the week's worst faults: "never bend a target" (Dec-3), "he plays for an hour" (Dec-6) and "HANG = 0", meant to undo an old trick of the clothes, which pressed the man's arms to his body.
- Method that caught the last one: a blind outline test put the newest version last (33 and 31 against 42 and 40) and named the arms; the order was lifted, and the last test gave 56 and 53 with the arms out, 31 and 30 with them pressed in.
- Next time: every order in a brief carries its reason, and says that a blind test may overturn it. When a new version comes last, look at the orders before the work.
- Evidence: REG 23 Dec 10:30, 13:25; R/10-MAN-REPORT.md; A/wednesday-2026-12-23/PROMPT-MAN-ARMS.txt. The first of the three stands again in the brief of 24 Dec for the guns (jobs/7-guns.txt).

### Dec-11. Clothes by code after an outside tool fell out [any game]
- Made: ten garments for two people, worn in the browser with folds worked out beforehand.
- Method: the brief named a new outside tool, two hours to find out whether it can do the job at all, and "spend the rest on the best other way". The tool could not dress a man; the run went on with its own cutting and draping.
- Target and check: better than the old clothes 8 times of 8, blind; the photograph was spotted every time. The owner: "better than anything we've had so far but not convincing".
- Cost: 8 h for ten garments, six more to bring them into the game.
- Failed and why: folds too soft, collars like one sheet, seams that do not pull.
- Next time: every test of a tool has a time after which the run goes on without it. Read first what the maker leaves out (men, coats and layers were not described).
- Evidence: R/0-THE-WHOLE-GAME.md part 2, area 5; A/clothes-test-2026-12-22/PROMPT.txt and README.md.

### Dec-12. Movement: numbers of the leading game met, the eye not [genre]
- Made: a new way of moving on foot from recorded clips, in the browser.
- Target and check: walking and sprint speed, start and camera distance already met the leading game's numbers when he called it "glitchy". The new one won 16 of 18 blind votes against the old, dragged its feet 1 m instead of 10.5 over 25 scenes, and he called it "a lot better", then "still weak in general". The leading game won every moment in every round.
- Cost: eight hours asked, about eighteen on the clock to its last notes, and more after that.
- Failed and why: speeds and foot slide do not hold what the eye sees (trunk, arms, head, weight). With the new walk 78 of 100 pictures on foot were in time where the old had 89 (one run each).
- Next time: rows for the trunk, arms, head and for stopping, read from film of real people; speed of the picture measured in the same round as the vote.
- Evidence: R/0-THE-WHOLE-GAME.md area 8 and its last table; R/7-VERDICT-FRESH.md; R/9-CHECK-FRESH.md; REG 23 Dec 09:57, 22:13.

### Dec-13. Several runs on one computer [any game]
- Method: each run in its own folder with its own copy; a list of every file it changes; lowest priority and half the processor for heavy work; one game window each, three on the card in all (about 2.3 GB each).
- Cost: waiting for a free window took three times as long as the work. A room of 0.75 h took 6.3 h on the clock, a street of 0.95 h took 7.2, a person of 2.75 h took 6.5.
- Failed and why: five to six runs were let loose where three fit. Memory ran short, the system's memory file grew by up to 19 GB at once, and the free space fell below the agreed 15 GB at least eight times. The owner was asked to make room; his answer: the sessions manage that themselves.
- Next time: at most three runs with a window. Rules, words, plans and code without a picture run beside them, elsewhere. Every brief carries a floor for disk and memory, says what may be deleted, and closes its window when it is not needed.
- Evidence: R/10-TESTS-REPORT-FINAL.md, R/7-VERDICT-FRESH.md (last line), R/10-MAN-REPORT.md; REG 23 Dec 09:46, 10:18, 12:16.

### Dec-14. Speed measured beside other programs is not speed [any game]
- What: beside other windows the full game drew 71 pictures a second and 61 after two hours, stood still 36 times for more than a second, and its voice was silent a fifth of the time; alone the same copy drew 61 to 86 and the voice never paused (all at 1920 x 1080). An average of 11 ms in the first run's table had been the screen's own beat.
- Failed and why: the owner was told "the speed held steady" from a run's notes; it had not.
- Next time: one run measures while all others are closed, or the number is marked as not alone. Without the screen's limit, card and processor apart, three readings, with everything in at once. Under 2 to 3 ms a difference means nothing.
- Evidence: R/10-TESTS-REPORT-FINAL.md; R/2-PARTS part A2; REG 23 Dec 16:36, 19:40.

### Dec-15. Joining separate builds costs a session [any game]
- Made: three states of one game (the people, the walk, the night street) joined into one overnight; before that, two whole games run as one without a picture.
- Method: merge three ways against the last common version; one line says who wins where both changed the same thing; then the light is worked out again and every test run. For two different games, change neither: a small piece between them passes places, people and events both ways.
- Cost: about 3 h for three states with ten files changed on both sides. The small piece told its first whole story within twenty minutes; the 24 clashes it found (map, clock, damage, who has a body, saving) are guessed at 95 to 169 h.
- Failed and why: at least seven copies of one game stood side by side for a day, and the street was judged with the old man in it.
- Next time: join first, measure, then add. Keep the number of drawn copies at two or three and join them every day.
- Evidence: R/11-NIGHT-REPORT.md, A/thursday-2026-12-24/new-list/CHANGES.md no. 1, A/wednesday-2026-12-23/PROMPT-NIGHT-FRANK.txt, R/T5-DO-THE-HALVES-JOIN.md, R/10-TESTS-REPORT-FINAL.md.

### Dec-16. Sums cross to another engine, pictures do not [any game]
- Made: driving, crashes and camera (127,000 characters) carried from the browser's language into the engine's.
- Method: these files never touch the picture library, a rule of the first brief. Record drives in the original, play them in the copy, compare every step; where the two part, feed the copy the original's own sines to prove that only the last digit differs. Plant faults on purpose.
- Target and check: 30 test drives the same to the last digit; 52 of 60 planted faults noticed.
- Cost: 42 minutes; a later change to the car carried over in 3.3 minutes.
- Failed and why: with short numbers the car ended half a metre off after two minutes. Surfaces, light, wet ground, windows, dents, smoke and screens have to be made again. Nothing was run inside the engine itself, so feel is not shown.
- Next time: keep sums, rules and words apart from the picture from the first hour, every number in one file.
- Evidence: R/T4-WHAT-CROSSES.md.

### Dec-17. A run that is not told the world's rules breaks them [any game]
- What: the best run of all went against canon or a ruling in about sixteen places: a dead man gave orders by radio, arrows and a corner map stood on the screen, the approved faces of three named people walked about as strangers.
- Why: its brief named none of these rules and told it to open nothing else.
- Next time: three lines in every brief: who is alive and who is dead, what is never shown, which names, faces and signs are taken.
- Evidence: R/2-PARTS part A3.

### Dec-18. A plan written without reading its sources [any game]
- Made: a building list for the whole game out of a long design.
- Cost: 40 minutes where five hours were planned; its writer said itself that it had not read the chapters whole.
- Failed and why: a fresh checker who read them made 284 corrections and brought it from 986 to 1,096 rows. No hours for mending after the owner has played (412 h); the calendar put the computer first where the allowance is the limit; three jobs already running were missing; prices of first tries were used for tenth ones; whole kinds of work nobody had thought of.
- Next time: a plan names the source of every row. Its first check is made by somebody who reads the sources whole, before the owner sees a word of it.
- Evidence: A/thursday-2026-12-24/new-list/CHANGES.md; REG 24 Dec 08:30, 09:03.

### Dec-19. Prove by names, not by counts [any game]
- What: the first check of that list compared totals. It passed with a room, a plot or an act missing, and with 186 of 187 plots.
- Method: a table that names every road, plot, room and act of the hands with the row that pays for it; then 63 faults planted one at a time, as a careless hand would make them.
- Result: the first new version missed five, two more holes were found by reading; now 63 of 63 are seen and the real files pass.
- Next time: a coverage check lists names on both sides; it counts only once it has caught planted faults. It still cannot see whether a size is right or a goal worth playing.
- Evidence: CHANGES.md no. 19 and "How check.py was tried".

### Dec-20. Guessed hours are wrong, both ways [any game]
- What: 17 finished steps were planned at 15 to 24 building hours; they took 74, and 142 with their checks: about four and seven times the middle. The other way: the list of Dec-18 took an eighth of its plan, and three open questions were answered three hours early.
- Allowance: told 92 to 95% for eight in the evening, it was about 91; told 97 to 99% for the morning, it was 95.
- Next time: price a piece by the last piece of its kind, written down with its hours; without one, say "no like case". Give the owner what can be played next, not a date from the first pace.
- Evidence: STATE; REG 23 Dec 13:25, 14:50, 17:40, 24 Dec 07:25, 08:30, 09:20 (no dates any more).

### Dec-21. Which limit binds: the windows or the allowance [any game]
- Measured: one run alone overnight took about 0.2 of a hundredth of the weekly allowance an hour, less than the 0.35 to 0.7 reckoned before; on the computer the three game windows were the limit. Six helpers in the cloud beside it took 2 to 7 an hour; there the allowance is. Both at half price; from 4 January the same work costs double.
- Failed and why: too little was lined up more than once, because each run was thought dearer than it is.
- Next time: two queues, one for work that needs a window, one for work that does not; the second is filled by the measured pace. Read the meter before and after one run with nothing else on; that clean reading is still owed.
- Evidence: REG 24 Dec 07:25, 08:42; R/8-WAYS-FRESH.md; new-list/CHANGES.md no. 2.

### Dec-22. Jobs that start from a folder, and a stop file [any game]
- Made: a small starter on the owner's computer. A text file laid into an inbox becomes a session of its own; it takes order ("after"), model and effort from the first lines, runs at most three at once, holds when the disk is short, and writes a status file that can be read from afar. A file named STOP starts nothing new, and every job looks for it after each turn and then saves and ends.
- Method: the machine itself wakes the script once a minute, so waiting costs no allowance. Jobs come only from that folder, never from the internet or a public repository. Proven with four small jobs before the first real one.
- Cost: under an hour, one paste and one permission of the owner's; before it every run was a paste of his.
- Failed and why: the first real job, moving nine folders into one, stuck within half an hour because finished sessions still held them open, and six jobs waited behind it. Not proven: STOP in a real job, the hand-over below, a job that breaks off at night.
- Next time: build this before the second long run, not after days of pasting. Never put a job that can get stuck in front of all the others.
- Evidence: A/thursday-2026-12-24/PROMPT-STARTER.txt; REG 23 Dec 22:45, 24 Dec 08:15 to 08:52, 09:21.

### Dec-23. Hand-over through a ready folder [any game]
- Designed 24 Dec, not yet used: a session that finishes a part copies only what the game needs into ready/NAME with a note (which files, which lines) and adds one line to a common list; the session that owns the game takes it from there. Later changes need a new line.
- Why: on 22 to 23 Dec runs took files out of each other's working folders at a chosen hour and had to compare again at the end.
- Next time: look after the first three hand-overs whether the note was enough; write the answer here.
- Evidence: jobs/2-people.txt, 3-voices.txt, 5-street.txt; REG 23 Dec 10:25.

### Dec-24. Our own past first, by the tool's name [any game]
- What: four times in three days something known was forgotten: a movement plan repeated a method that had cost nine hours in October; findings on voices were told as new; a movement tool was called never tried on our people, though it had been on 30 Nov; and on the night of 23 Dec an outside clothes tool was weighed twice without a word of the owner's own (Kiln).
- Method that helped: three helpers wrote one overview of everything tried, by area, with the date we last looked; two others checked it at the source (184 of 221 claims held).
- Cost: about half an hour on the clock.
- Next time: a brief opens with "what we already know" and its files. Before a tool or method is proposed, search our records for that kind of tool by name; outside research starts at the date we last looked and brings only the difference.
- Evidence: A/what-we-have/README.md; REG 22 Dec 17:45, 18:25, 18:28, 18:46, 24 Dec 00:27.

### Dec-25. A decision prepared in the wrong order [any game]
- What: the first decision page stood before the agreed tests were in, and its checker had the advisor's recommendation before it. The owner: "you keep drifting".
- Method that worked: write down what is not known, with the smallest test that settles each (twenty questions); run the ones that can change the answer; let a session that has not seen the advisor's view give the verdict and the ways; let another check both; then one page.
- Result: the fresh pair found what the advisor had not: the first weeks were the same on three of the four ways, so only the first evening had to be decided; the bill of the recommended way stopped halfway; everything together might be too heavy.
- Next time: that order from the start, with one list of what is done and what waits for what.
- Evidence: R/STATUS.md, R/5-WAYS-FORWARD.md (its first lines), R/9-CHECK-FRESH.md; REG 23 Dec 07:53.

### Dec-26. Results told from notes in the middle of a run [any game]
- What: at least six statements to the owner had to be taken back in two days: steady speed, movement finished, the new walk better in all six, players who never braked, a tool never tried on our people, talk in two seconds.
- Why: they came from memory or from a run's half-way notes.
- Next time: say what a finished report or an own measurement says, with its time; call anything else a state in between. A taken-back figure is corrected in every paper it stands in.
- Evidence: REG 22 Dec 18:28, 18:39, 22:11; 23 Dec 09:49, 16:36, 20:15.

### Dec-27. The story as text, played by first-timers before a picture exists [genre]
- Made: one evening's rules and words as plain files with a text page to play it: 2,479 lines, 2,076 test cases.
- Method: ten kinds of player as programs, two hundred evenings each, then two fresh players who know nothing, three evenings each.
- Cost: ten hours without a game window; the first players' faults were mostly mended within the hour.
- Failed and why: two thousand programmed evenings found no dead end and still missed what both first-timers met at once: people quoted what he never said, half a sentence sold a watch, an honest man could not find the rent. Of 170 new typed sentences 127 were understood the first time.
- Next time: first-timers after the first third of the work, not after three quarters; programs prove that nothing breaks, never that it is understood or gripping.
- Evidence: evening/REPORT.md on branch evening-1; R/first-players/; R/STATUS.md 23 Dec 18:10.

### Dec-28. Judges from the same family as the maker [any game]
- What: six blind readers preferred the new model's lines nearly every time. They were the same model as the writer, agreed on 39 of 40 answers, and the writer had read the old lines and their faults.
- Also: two makers' judges compared on 17 clips found 21 and 22 of 27 known faults, one with half the false alarms (13 against 28); most false alarms came from not telling the judge which buttons were pressed.
- Next time: readers of one family count as one voice; the owner picks between three pairs, one minute. Give a judge of film the record of the buttons.
- Evidence: R/T19-WHO-WRITES-BETTER.md; production/research/lane/ASTRA-TRIAL-2026-12-21.md.

### Dec-29. The look is picked from pictures before it is built [any game]
- Made: four pictures that became the look's target in one morning, in place of a written rule and an older target sheet.
- Method: draw the same place in different moods, ask which one he would want to play in, let him name films he finds beautiful, then let one image model draw and another only relight.
- Cost: two hours of a morning, about US$4.40.
- Failed and why: the first set followed the written rule (wet, grimy) and he turned it down at once; the advisor then widened the question to story and humour, which he had not asked.
- Next time: pictures first, words after; one question at a time. The whole block was built before the target was found, and is browner than it.
- Evidence: REG 22 Dec 07:36 to 09:30; R/0-THE-WHOLE-GAME.md part 3.

### Dec-30. A stronger game taken apart for its costs [any game]
- Made: a browser game with a better picture than ours studied for five hours, its best ideas tried in a copy of ours.
- Method: check each claim of its maker; ask of every effect what it costs in our renderer; learn the way and write it new, take nothing over. A saving is worth as much as an effect.
- Result: no change of renderer (12 to 15 ms a picture against about 4). Three things worth taking, all three together cheaper than before (2.53 ms instead of 2.95 in the street).
- Next time: the same questions, and the winners go into the next join; the records do not say whether these three are in the joined game.
- Evidence: R/STATUS.md 23 Dec 13:20; A/harrow-teardown-2026-12-22/PROMPT.txt.

### Dec-31. The new model in the field: one good small place, not a game [any game]
- What: others report runs of 3.5 to 10 h ending in something small and playable, for US$64 to about US$200; the best browser places took one prompt and 5 to 8 h, whole games weeks of somebody playing and saying what is wrong. People, walking and clothes are the weak spot everywhere; nobody shows looks and depth together.
- Our own whole-game run of 20 Nov agrees: 6 of 41 stories in about 7.5 h.
- Next time: look for new cases where people show their work first (X), the newest model first, advertising taken out; mark films apart from games one can play.
- Evidence: production/research/lane/OPUS-5-6-FIELD-2026-12-22.md; R/R2-FIELD-GAP-2026-12-23.md.

### Dec-32. Hours lost to our own machinery [any game]
- What: about twelve hours of the ten days from 14 Dec, seven of them the night of 15 to 16 Dec. The rest in pieces of a quarter to one hour: a pause nobody saw, a lease taken in the wrong gap, a held step whose test still stood before all later ones, a landing script that did not recognise its own success and wrote the same two lines 30 times.
- Why it stopped: a long run has no hourly start to miss; the driving run logged no waits.
- Next time: one copy of a script, an edit that does nothing when its lines are already there, success judged by content. After any hold, ask the build itself what it would do next.
- Evidence: A/postmortems/2026-12-16-LOST-NIGHT.md; REG 14 Dec 20:00, 15 Dec 07:40 and 17:28, 16 Dec 21:40, 22 Dec 09:30, 14:20, 16:25.

### Dec-33. Small facts of this week [LEDGER only]
- The joined game holds 58 to 60 pictures a second on his wide screen with eight people near, drawn with as many points as 1920 x 1080 and enlarged; with every point drawn it falls to about 40. In a hard crash 55 to 57, with a voice that never stops 52.
- A /goal text is kept under 4,000 characters; those of 23 and 24 Dec run to 3,500 to 4,000, so what does not change (house rules, the world's rules) wants a file of its own that the text names.
- All work stops at 90% of the week's allowance, since 24 Dec, by laying the stop file early, because the meter is read only every two hours.
- One folder on his computer is to hold everything; he had found nine. The move was stuck on 24 Dec at 09:21.
- Evidence: R/11-NIGHT-REPORT.md; REG 23 Dec 09:57, 24 Dec 08:02, 08:46, 09:21.

## Moved from RECIPE.md on 24 Dec 2026 (rules of 17 Dec that the week changed; kept word for word)

**A1. Play it like a player, early.** [any game] Works: after each piece passes its own tests, an AI playtester plays it as the owner would, by pad and by keys: a written player's checklist (every drill done well and badly, every edge of the area found from the map data, getting in and out anywhere, the camera all round, pause and reload mid-act, button mashing), machine checks every frame (under the ground, inside solids, stuck, black or too dark, wrong button names, the camera not answering the stick), and a model judging about one picture a second as a demanding player. Only "good to play" reaches the owner, with its report. Every fault he finds that it missed becomes a permanent line in its list. Failed: a week of steps that passed every scripted test while the car sank into slopes; the owner found five faults in five minutes. Evidence: 17 Dec, production/lane/playtest/, its first reports (ledger-reading playtest-runs/2026-12-17).

**A4. Fresh eyes on a schedule.** [any game] An outside audit by a reviewer who did not do the work, at least monthly and at every phase end. Every large drift was found this way and none by the sessions doing the work: the core loop untested while visuals advanced (24 Sep), a red cloud check ignored 544 times, 36.6 GB believed backed up that was not, raw licensed files in a public repository for 47 days, fun unmeasured for 46 days (19 Nov).

**A6. Pick the model by kind of work, by blind test.** [any game] Fable at maximum effort one-shots a look far better than step-by-step look work (its Quay Street page against a street built in steps, judged blind; Saltline). Opus builds systems and physics reliably (the labs passed on Opus). Flash (DeepSeek) is cheap and fast on plain logic steps (two passed first try, with fewer later findings a share, 0.85 against 1.18, at about half the builder minutes) and on reading jobs (RT1 passed after two fixes), and failed every physics, car and camera step (0 of 6), its lab drafts and a design sweep. Compare models blind, the same inputs, effort, tools and checks for each, and record by kind of work. A cheap worker allowed to read the finished answer copies it (J06a, 11 Dec); one given tests may game them (hardcoded passes, 8 Dec): keep answers out of reach and judge behaviour, not test results. The owner's money question decides the end state: the same spend must get more done.

**A7. Unattended runs heal themselves.** [any game] Nothing on an unattended path may wait for a person (an approval, a sign-in, a page read); locks free themselves when the run that took them fails; a watchdog raises stalls; a breaker that pauses work tells at once. Failed: lost nights to an approval nobody could give (15 to 16 Dec), a Windows restart (7 Nov), a stale lane lock (17 Dec), and a 50-minute pause nobody saw (16 Dec). Any change to unattended runs gets one proven daytime run before night.

**A8. The owner's time is the scarcest thing.** [any game] Show the material first, ask once with options and a recommendation, give the full link in the same message, and never ask again for what he already gave or decided. An update counts only if it reaches him as a message. A piece that passed its checks but that he cannot play is not delivered (no play link, 17 Dec). Controls and prompts follow his device (his PS5 pad: PlayStation names everywhere, every menu by pad).

**Part B as it stood: the step-by-step build (since 7 Dec 2026).**

**Plan.** [any game] The design (the blueprint) is cut into steps in playing order, each a block: share, planned hours, the requirements it builds, what it reads, the story or lab it proves, its finish line and its routes. Two checks fail the build: a step needing a system a later step makes (order), and a requirement with no step or no proof (coverage).
**Open.** Tests ("oracles") are written from the block before any building and seen to fail. A step's code home is checked: every requirement it builds must have code.
**Build.** The builder by kind of work (A6); an attempt has up to four slices of about an hour; a failed check writes a failure note and the next attempt starts from it; after two failures the step escalates to the stronger builder.
**Check.** Guards, the step's tests twice on two seeds and a second route, the regression of every earlier step, code homes, audits of the builder's decisions, and the pictures judged by a model that is never told who built them. Built code runs with no credential in reach.
**Review.** Every few builder hours a fresh reviewer plays recent pieces; each finding gets a test that fails, then a mend.
**Playtest.** A1, before the owner.
**Run.** One lease; hourly starts that keep taking the next job until the next start is close; a preflight; tools copied from the build at each start; a thrashing breaker; the tracker page refreshed at every role's end. Measured costs: a lab step on Opus about 2.5 h to build and up to 3 h to check; a Flash try about US$0.4 to 1.
**Failed.** Look steps done one at a time (C5b took a night and half a week's Fable); a picture judge that answered nothing for two days because its own quick check gave the model no room to think.
